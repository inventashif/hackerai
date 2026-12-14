import { internalMutation, mutation, query } from "./_generated/server";
import type { MutationCtx, QueryCtx } from "./_generated/server";
import { makeFunctionReference } from "convex/server";
import { ConvexError, v } from "convex/values";
import { validateServiceKey } from "./lib/utils";

const auth = { serviceKey: v.string() };
const terminal = new Set(["done", "failed", "cancelled"]);
const connectionFresh = (device: { last_seen: number; background?: boolean }) =>
  device.last_seen > 0 &&
  Date.now() - device.last_seen < (device.background ? 150_000 : 30_000);

function normalizeDestination(raw: string | undefined) {
  let url: URL;
  try {
    url = new URL(raw ?? "");
  } catch {
    throw new ConvexError("Provide a valid HTTPS link.");
  }
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.href.length > 2000
  )
    throw new ConvexError(
      "Provide an HTTPS link without embedded credentials.",
    );
  return url.href;
}
async function deviceByToken(ctx: QueryCtx, tokenHash: string) {
  const device = await ctx.db
    .query("browser_devices")
    .withIndex("by_token", (q) => q.eq("token_hash", tokenHash))
    .unique();
  if (!device || device.revoked || device.expires_at <= Date.now())
    throw new ConvexError("Browser credential expired or revoked");
  return device;
}
async function clean(ctx: MutationCtx) {
  const rows = await ctx.db
    .query("browser_commands")
    .withIndex("by_purge", (q) => q.lt("purge_at", Date.now()))
    .take(10);
  for (const row of rows) await ctx.db.delete(row._id);
}
async function chatActive(ctx: QueryCtx, chatId: string, userId: string) {
  const chat = await ctx.db
    .query("chats")
    .withIndex("by_chat_id", (q) => q.eq("id", chatId))
    .first();
  return !!chat && chat.user_id === userId && !chat.canceled_at;
}

export const createPair = mutation({
  args: { ...auth, userId: v.string(), codeHash: v.string(), name: v.string() },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    if (!/^[a-f0-9]{64}$/.test(args.codeHash))
      throw new Error("Invalid pairing code");
    const old = await ctx.db
      .query("browser_pairings")
      .withIndex("by_user", (q) => q.eq("user_id", args.userId))
      .collect();
    for (const row of old) await ctx.db.delete(row._id);
    return ctx.db.insert("browser_pairings", {
      user_id: args.userId,
      code_hash: args.codeHash,
      name: args.name.slice(0, 80),
      expires_at: Date.now() + 300_000,
    });
  },
});
export const pendingPairId = query({
  args: { ...auth, userId: v.string() },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const row = await ctx.db
      .query("browser_pairings")
      .withIndex("by_user", (q) => q.eq("user_id", args.userId))
      .unique();
    return row && row.expires_at > Date.now() ? row._id : null;
  },
});
export const redeem = mutation({
  args: {
    ...auth,
    codeHash: v.string(),
    tokenHash: v.string(),
    shortCode: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const pair = args.shortCode
      ? await ctx.db
          .query("browser_pairings")
          .withIndex("by_user", (q) => q.eq("user_id", "user_personal_local"))
          .unique()
      : await ctx.db
          .query("browser_pairings")
          .withIndex("by_code", (q) => q.eq("code_hash", args.codeHash))
          .unique();
    if (!pair || pair.expires_at <= Date.now())
      throw new Error("Invalid or expired pairing code");
    if (args.shortCode && pair.code_hash !== args.codeHash) {
      const failures = (pair.failed_attempts ?? 0) + 1;
      if (failures >= 5) await ctx.db.delete(pair._id);
      else await ctx.db.patch(pair._id, { failed_attempts: failures });
      return null; // Returning commits the attempt counter; throwing would roll it back.
    }
    const devices = await ctx.db
      .query("browser_devices")
      .withIndex("by_user", (q) => q.eq("user_id", pair.user_id))
      .collect();
    if (
      devices.filter((d) => !d.revoked && d.expires_at > Date.now()).length >= 5
    )
      throw new Error("Revoke an old browser first (maximum five)");
    await ctx.db.delete(pair._id);
    const expiresAt = Date.now() + 30 * 86400_000;
    const id = await ctx.db.insert("browser_devices", {
      user_id: pair.user_id,
      token_hash: args.tokenHash,
      name: pair.name,
      expires_at: expiresAt,
      last_seen: 0,
      enabled: false,
      revoked: false,
    });
    return { id, name: pair.name, expiresAt };
  },
});
export const listDevices = query({
  args: { ...auth, userId: v.string() },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    return (
      await ctx.db
        .query("browser_devices")
        .withIndex("by_user", (q) => q.eq("user_id", args.userId))
        .collect()
    )
      .filter((d) => !d.revoked && d.expires_at > Date.now())
      .map((d) => ({
        id: d._id,
        name: d.name,
        expiresAt: d.expires_at,
        online: d.enabled && connectionFresh(d),
        connection: !d.last_seen
          ? "never_connected"
          : !d.enabled
            ? "paused"
            : connectionFresh(d)
              ? "recent_heartbeat"
              : "stale",
        lastSeenUtc: d.last_seen ? new Date(d.last_seen).toISOString() : null,
        capabilities: {
          reviewedPageText: true,
          openYouTube: !!d.youtube,
          reviewedNavigation: !!d.reviewed_navigation,
          screenshots: false,
          clickOrType: false,
          arbitraryNavigation: false,
        },
        lastSeen: d.last_seen,
      }));
  },
});
export const revoke = mutation({
  args: { ...auth, userId: v.string(), deviceId: v.id("browser_devices") },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const device = await ctx.db.get(args.deviceId);
    if (!device || device.user_id !== args.userId)
      throw new Error("Browser not found");
    await ctx.db.patch(device._id, { revoked: true, enabled: false });
    const commands = await ctx.db
      .query("browser_commands")
      .withIndex("by_device", (q) => q.eq("device_id", device._id))
      .collect();
    for (const command of commands) {
      if (!terminal.has(command.state))
        await ctx.db.patch(command._id, {
          state: "cancelled",
          error: "Browser revoked",
        });
    }
  },
});

export const enqueue = mutation({
  args: {
    ...auth,
    userId: v.string(),
    chatId: v.string(),
    deviceId: v.id("browser_devices"),
    callId: v.string(),
    kind: v.optional(
      v.union(
        v.literal("open_youtube"),
        v.literal("open_link"),
        v.literal("agent"),
      ),
    ),
    operation: v.optional(v.string()),
    payload: v.optional(v.string()),
    destination: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    await clean(ctx);
    if (!(await chatActive(ctx, args.chatId, args.userId)))
      throw new ConvexError(
        "Chat stopped or unavailable. Send a new message in Agent mode.",
      );
    const device = await ctx.db.get(args.deviceId);
    if (
      !device ||
      device.user_id !== args.userId ||
      device.revoked ||
      device.expires_at <= Date.now()
    )
      throw new ConvexError(
        "This pairing is unavailable or expired. Select a current device from browser_status or pair again.",
      );
    if (!connectionFresh(device) || !device.enabled)
      throw new ConvexError(
        "Chrome has not confirmed it is listening. Open the extension popup and click Check connection, or Resume listening if paused.",
      );
    if (args.kind === "open_youtube" && !device.youtube)
      throw new ConvexError(
        "Opening YouTube is supported, but is not enabled on this device. Turn on Allow the Agent to open YouTube in a new tab in the extension and wait for confirmation.",
      );
    if (args.kind === "open_link" && !device.reviewed_navigation)
      throw new ConvexError(
        "Update the Chrome extension from /browser and check the connection to request links.",
      );
    if (args.kind !== "open_link" && args.destination !== undefined)
      throw new ConvexError("Only a link request can specify a destination.");
    if (
      args.kind === "agent" &&
      (!args.operation ||
        !/^[a-z_]{2,40}$/.test(args.operation) ||
        (args.payload !== undefined && args.payload.length > 24000))
    )
      throw new ConvexError("Invalid browser operation.");
    if (args.kind !== "agent" && args.operation !== undefined)
      throw new ConvexError("Only an agent request can specify an operation.");
    const destination =
      args.kind === "open_link"
        ? normalizeDestination(args.destination)
        : undefined;
    const existing = await ctx.db
      .query("browser_commands")
      .withIndex("by_call", (q) =>
        q.eq("chat_id", args.chatId).eq("call_id", args.callId),
      )
      .unique();
    if (existing) {
      if (
        existing.device_id !== device._id ||
        existing.kind !== args.kind ||
        existing.destination !== destination ||
        existing.operation !== args.operation
      )
        throw new Error("Conflicting browser command ID");
      return existing._id;
    }
    const outstanding = await ctx.db
      .query("browser_commands")
      .withIndex("by_device", (q) => q.eq("device_id", device._id))
      .collect();
    if (
      outstanding.filter(
        (c) => !terminal.has(c.state) && c.expires_at > Date.now(),
      ).length >= 10
    )
      throw new ConvexError(
        "Browser queue full. Cancel old requests or wait for them to finish.",
      );
    const id = await ctx.db.insert("browser_commands", {
      device_id: device._id,
      user_id: args.userId,
      chat_id: args.chatId,
      call_id: args.callId,
      ...(args.kind && { kind: args.kind }),
      ...(args.operation && { operation: args.operation }),
      ...(args.payload !== undefined && { payload: args.payload }),
      ...(destination && { destination }),
      state: "queued",
      expires_at: Date.now() + 90_000,
      purge_at: Date.now() + 3600_000,
    });
    await ctx.scheduler.runAfter(
      3600_000,
      makeFunctionReference<"mutation">("browserBridge:purgeCommand"),
      { id },
    );
    return id;
  },
});

export const purgeCommand = internalMutation({
  args: { id: v.id("browser_commands") },
  handler: async (ctx, { id }) => {
    const request = await ctx.db.get(id);
    if (request && request.purge_at <= Date.now()) await ctx.db.delete(id);
  },
});

export const poll = mutation({
  args: {
    ...auth,
    tokenHash: v.string(),
    enabled: v.boolean(),
    background: v.optional(v.boolean()),
    youtube: v.optional(v.boolean()),
    reviewedNavigation: v.optional(v.boolean()),
    mode: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const device = await deviceByToken(ctx, args.tokenHash);
    await clean(ctx);
    await ctx.db.patch(device._id, {
      last_seen: Date.now(),
      enabled: args.enabled,
      background: !!args.background,
      youtube: !!args.background && !!args.youtube,
      reviewed_navigation: !!args.reviewedNavigation,
    });
    const commands = await ctx.db
      .query("browser_commands")
      .withIndex("by_device", (q) => q.eq("device_id", device._id))
      .collect();
    let claimed = null;
    let next = null;
    for (const command of commands) {
      if (terminal.has(command.state)) continue;
      if (
        !args.enabled ||
        (command.kind === "open_youtube" &&
          (!args.background || !args.youtube)) ||
        (command.kind === "open_link" && !args.reviewedNavigation) ||
        command.expires_at <= Date.now() ||
        !(await chatActive(ctx, command.chat_id, command.user_id))
      ) {
        await ctx.db.patch(command._id, {
          state: "cancelled",
          error:
            "Stopped, disconnected or expired. A claimed action may already have executed; inspect before retrying.",
        });
      } else if (command.state === "claimed") claimed = command;
      else if (!next) next = command;
    }
    // Record the panel's permission mode on the command so dispatch can tell
    // whether the user already granted Full access for this chat.
    if (args.mode !== undefined) {
      for (const command of [claimed, next]) {
        if (command && command.kind === "agent" && command.mode === undefined)
          await ctx.db.patch(command._id, { mode: args.mode });
      }
    }
    // An open popup can recover the same read request after being closed.
    // Delivery itself never captures or shares any content.
    const request = claimed ?? next;
    if (!args.enabled || !request) return { command: null };
    if (!claimed) await ctx.db.patch(request._id, { state: "claimed" });
    return {
      command: {
        id: request._id,
        expiresAt: request.expires_at,
        ...(request.kind && { kind: request.kind }),
        ...(request.operation && { operation: request.operation }),
        ...(request.payload && { payload: request.payload }),
        ...(request.destination && { destination: request.destination }),
      },
    };
  },
});

export const deviceCommand = mutation({
  args: {
    ...auth,
    tokenHash: v.string(),
    commandId: v.id("browser_commands"),
    action: v.union(
      v.literal("check"),
      v.literal("result"),
      v.literal("dispatch"),
    ),
    result: v.optional(v.string()),
    error: v.optional(v.string()),
    destination: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const device = await deviceByToken(ctx, args.tokenHash);
    const command = await ctx.db.get(args.commandId);
    if (!command || command.device_id !== device._id)
      throw new Error("Command unavailable");
    if (terminal.has(command.state)) return { allowed: false, accepted: true };
    if (
      !device.enabled ||
      command.expires_at <= Date.now() ||
      !(await chatActive(ctx, command.chat_id, command.user_id))
    ) {
      await ctx.db.patch(command._id, {
        state: "cancelled",
        error: "Command stopped or expired",
      });
      return { allowed: false, accepted: true };
    }
    if (command.state !== "claimed") throw new Error("Command not claimed");
    if (args.action === "dispatch") {
      if (command.kind === "agent") {
        // Agent browser actions run automatically only under Full access.
        // In the other modes the user approves the exact action first, and
        // the extension sends the approval as the dispatch destination.
        const fullAccess = command.mode === "task";
        if (args.destination !== undefined && args.destination !== "approved")
          return { allowed: false, accepted: false };
        if (!fullAccess && args.destination !== "approved")
          return { allowed: false, accepted: false };
        if (command.dispatched) return { allowed: false, accepted: false };
        await ctx.db.patch(command._id, { dispatched: true });
        return { allowed: true, accepted: true };
      }
      const canOpen =
        command.kind === "open_youtube"
          ? device.youtube && args.destination === undefined
          : command.kind === "open_link" &&
            device.reviewed_navigation &&
            command.destination !== undefined &&
            command.destination === args.destination;
      if (!canOpen || command.dispatched)
        return { allowed: false, accepted: false };
      await ctx.db.patch(command._id, { dispatched: true });
    }
    if (args.action === "result") {
      if (
        command.kind &&
        command.kind !== "agent" &&
        !args.error &&
        (!command.dispatched || args.result !== "opened")
      )
        throw new Error("Unconfirmed browser action");
      if ((args.result?.length ?? 0) > 16000)
        throw new Error("Browser result too large");
      await ctx.db.patch(command._id, {
        state: args.error ? "failed" : "done",
        result: args.result,
        error: args.error?.slice(0, 500),
      });
    }
    return { allowed: true, accepted: true };
  },
});
export const commandStatus = query({
  args: { ...auth, userId: v.string(), commandId: v.id("browser_commands") },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const command = await ctx.db.get(args.commandId);
    if (!command || command.user_id !== args.userId)
      throw new Error("Command unavailable");
    return {
      state: command.state,
      result: command.result,
      error: command.error,
    };
  },
});
export const cancel = mutation({
  args: { ...auth, userId: v.string(), commandId: v.id("browser_commands") },
  handler: async (ctx, args) => {
    validateServiceKey(args.serviceKey);
    const command = await ctx.db.get(args.commandId);
    if (command?.user_id === args.userId && !terminal.has(command.state))
      await ctx.db.patch(command._id, {
        state: "cancelled",
        error: "Agent stopped waiting; inspect browser before retrying",
      });
  },
});
