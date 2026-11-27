import { mutation } from "./_generated/server";
import { v } from "convex/values";
import { validateServiceKey } from "./lib/utils";
import {
  MAX_AUTO_CONTINUES,
  MAX_SIGNALLESS_ERROR_CONTINUES,
} from "../lib/chat/auto-continue";

/**
 * Server-side continuation state so agent runs keep going after the browser
 * closes. Lifecycle per chat:
 *
 *   user turn starts      -> running   (counters reset)
 *   segment ends, resumable -> pending (a continuation is owed)
 *   browser or worker POSTs isAutoContinue -> claimed (exactly one wins)
 *   segment ends, final / user Stop -> done
 *
 * The browser normally claims within a second. The VM worker only takes
 * pending rows older than a grace period, so it acts when no browser did.
 * A running/claimed row that never finished (function killed before
 * onFinish) is re-pended after STALE_MS, at most MAX_SIGNALLESS_ERROR_CONTINUES
 * times in a row.
 */
const STALE_MS = 8 * 60_000;

const bodyValidator = v.any();

export const beginTurn = mutation({
  args: {
    serviceKey: v.string(),
    chatId: v.string(),
    userId: v.string(),
    isAgent: v.boolean(),
    isAutoContinue: v.boolean(),
    claimedBy: v.string(),
    body: bodyValidator,
  },
  returns: v.object({ ok: v.boolean(), reason: v.optional(v.string()) }),
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const now = Date.now();
    const row = await ctx.db
      .query("agent_continuations")
      .withIndex("by_chat_id", (q) => q.eq("chat_id", args.chatId))
      .unique();
    if (row && row.user_id !== args.userId)
      return { ok: false, reason: "forbidden" };

    if (!args.isAgent) {
      // Any non-agent turn ends an owed continuation.
      if (row && row.state !== "done")
        await ctx.db.patch(row._id, { state: "done", updated_at: now });
      return { ok: true };
    }

    if (!args.isAutoContinue) {
      const fresh = {
        state: "running" as const,
        body: args.body,
        continues: 0,
        error_continues: 0,
        pending_since: undefined,
        claimed_by: args.claimedBy,
        updated_at: now,
      };
      if (row) await ctx.db.patch(row._id, fresh);
      else
        await ctx.db.insert("agent_continuations", {
          chat_id: args.chatId,
          user_id: args.userId,
          ...fresh,
        });
      return { ok: true };
    }

    // Auto-continue: only a pending row can be claimed, and only once.
    if (!row) {
      // Run started before this feature existed; adopt it.
      await ctx.db.insert("agent_continuations", {
        chat_id: args.chatId,
        user_id: args.userId,
        state: "claimed",
        body: args.body,
        continues: 1,
        error_continues: 0,
        claimed_by: args.claimedBy,
        updated_at: now,
      });
      return { ok: true };
    }
    if (row.state !== "pending") return { ok: false, reason: "not_pending" };
    const chat = await ctx.db
      .query("chats")
      .withIndex("by_chat_id", (q) => q.eq("id", args.chatId))
      .first();
    if (
      chat?.canceled_at !== undefined &&
      chat.canceled_at >= (row.pending_since ?? 0)
    ) {
      await ctx.db.patch(row._id, { state: "done", updated_at: now });
      return { ok: false, reason: "canceled" };
    }
    if (row.continues >= MAX_AUTO_CONTINUES) {
      await ctx.db.patch(row._id, { state: "done", updated_at: now });
      return { ok: false, reason: "cap" };
    }
    await ctx.db.patch(row._id, {
      state: "claimed",
      continues: row.continues + 1,
      claimed_by: args.claimedBy,
      updated_at: now,
    });
    return { ok: true };
  },
});

export const finishTurn = mutation({
  args: {
    serviceKey: v.string(),
    chatId: v.string(),
    resumable: v.boolean(),
  },
  returns: v.null(),
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const row = await ctx.db
      .query("agent_continuations")
      .withIndex("by_chat_id", (q) => q.eq("chat_id", args.chatId))
      .unique();
    if (!row || row.state === "done") return null;
    const now = Date.now();
    await ctx.db.patch(
      row._id,
      args.resumable
        ? {
            state: "pending",
            pending_since: now,
            // A clean server signal proves progress: reset the error streak.
            error_continues: 0,
            updated_at: now,
          }
        : { state: "done", updated_at: now },
    );
    return null;
  },
});

/**
 * Returns continuations the worker should send now: pending longer than
 * graceMs. Also re-pends stale running/claimed rows whose segment died
 * without finishing, up to the signal-less error cap.
 */
export const takeDue = mutation({
  args: {
    serviceKey: v.string(),
    graceMs: v.number(),
    limit: v.optional(v.number()),
  },
  returns: v.array(v.object({ chatId: v.string(), body: bodyValidator })),
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const now = Date.now();
    const limit = Math.min(Math.max(args.limit ?? 10, 1), 50);

    for (const state of ["running", "claimed"] as const) {
      const stale = await ctx.db
        .query("agent_continuations")
        .withIndex("by_state_updated", (q) =>
          q.eq("state", state).lt("updated_at", now - STALE_MS),
        )
        .take(limit);
      for (const row of stale) {
        const chat = await ctx.db
          .query("chats")
          .withIndex("by_chat_id", (q) => q.eq("id", row.chat_id))
          .first();
        if (chat?.active_stream_id !== undefined) {
          // Still streaming somewhere: refresh instead of double-running.
          await ctx.db.patch(row._id, { updated_at: now });
          continue;
        }
        await ctx.db.patch(
          row._id,
          row.error_continues >= MAX_SIGNALLESS_ERROR_CONTINUES || !chat
            ? { state: "done", updated_at: now }
            : {
                state: "pending",
                pending_since: now - args.graceMs,
                error_continues: row.error_continues + 1,
                updated_at: now,
              },
        );
      }
    }

    const due = await ctx.db
      .query("agent_continuations")
      .withIndex("by_state_updated", (q) =>
        q.eq("state", "pending").lte("updated_at", now),
      )
      .take(limit * 4);
    return due
      .filter((row) => (row.pending_since ?? now) <= now - args.graceMs)
      .slice(0, limit)
      .map((row) => ({ chatId: row.chat_id, body: row.body }));
  },
});
