import { describe, it, expect, beforeEach, afterEach } from "@jest/globals";
import React from "react";
import { renderHook, act } from "@testing-library/react";
import {
  DataStreamProvider,
  useDataStream,
} from "@/app/components/DataStreamProvider";
import {
  AUTO_CONTINUE_PROMPT,
  useAutoContinue,
  MAX_AUTO_CONTINUES,
  MAX_SIGNALLESS_ERROR_CONTINUES,
} from "../useAutoContinue";
import type { UseAutoContinueParams } from "../useAutoContinue";

type DataStreamEntry = { type: string; data?: unknown; __chatId?: string };

function useTestHarness(params: UseAutoContinueParams) {
  const autoContinue = useAutoContinue(params);
  const { setDataStream, isAutoResuming, isAutoContinuing, autoContinueCount } =
    useDataStream();
  return {
    ...autoContinue,
    setDataStream,
    isAutoResuming,
    isAutoContinuing,
    autoContinueCount,
  };
}

function createWrapper() {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return React.createElement(DataStreamProvider, null, children);
  };
}

function buildParams(
  overrides: Partial<UseAutoContinueParams> = {},
): UseAutoContinueParams {
  return {
    chatId: "chat-1",
    status: "ready",
    chatMode: "agent",
    sendMessage: jest.fn(),
    hasManuallyStoppedRef: { current: false },
    todos: [],
    sandboxPreference: "e2b",
    agentPermissionMode: "full_access",
    selectedModel: "auto",
    ...overrides,
  };
}

function pushAutoContinue(
  result: { current: ReturnType<typeof useTestHarness> },
  previous: DataStreamEntry[] = [],
): DataStreamEntry[] {
  const updated = [...previous, { type: "data-auto-continue", data: {} }];
  act(() => {
    result.current.setDataStream(updated as any);
  });
  return updated;
}

describe("useAutoContinue", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it.each(["timeout", "preemptive-timeout"])(
    "resumes saved %s progress when the stream signal was lost",
    (finishReason) => {
      const sendMessage = jest.fn();
      const initial = buildParams({
        status: "submitted",
        sendMessage,
        hasActiveStream: false,
      });
      const { rerender } = renderHook(
        (params: UseAutoContinueParams) => useTestHarness(params),
        { initialProps: initial, wrapper: createWrapper() },
      );
      const terminal = {
        ...initial,
        status: "ready" as const,
        latestAssistantMessageId: "assistant-current",
        terminalCheckpoint: {
          finishReason,
          finishedAt: Date.now() + 1000,
          assistantMessageId: "assistant-current",
        },
      };
      rerender(terminal);
      act(() => {
        jest.advanceTimersByTime(500);
      });
      expect(sendMessage).toHaveBeenCalledTimes(1);
      // Repeated reactive updates for the same checkpoint must not submit twice.
      rerender({
        ...terminal,
        terminalCheckpoint: { ...terminal.terminalCheckpoint },
      });
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(sendMessage).toHaveBeenCalledTimes(1);
    },
  );

  it("waits for the saved assistant snapshot and no active server run", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({ status: "submitted", sendMessage });
    const { rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    const terminal = {
      ...initial,
      status: "ready" as const,
      hasActiveStream: true,
      latestAssistantMessageId: "current",
      terminalCheckpoint: {
        finishReason: "timeout",
        finishedAt: Date.now() + 1000,
        assistantMessageId: "previous",
      },
    };
    rerender(terminal);
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
    rerender({ ...terminal, hasActiveStream: false });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
    rerender({
      ...terminal,
      hasActiveStream: false,
      terminalCheckpoint: {
        ...terminal.terminalCheckpoint,
        assistantMessageId: "current",
      },
    });
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });

  it.each([
    "stop",
    "budget-exhausted",
    "agent-run-spend-cap",
    "doom-loop",
    "error",
    "content-filter",
  ])("does not restart a saved %s finish", (finishReason) => {
    const sendMessage = jest.fn();
    const initial = buildParams({
      status: "submitted",
      sendMessage,
      hasActiveStream: false,
    });
    const { rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    rerender({
      ...initial,
      status: "ready",
      latestAssistantMessageId: "current",
      terminalCheckpoint: {
        finishReason,
        finishedAt: Date.now() + 1000,
        assistantMessageId: "current",
      },
    });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("does not resume historical timeout notices just by opening a chat", () => {
    const sendMessage = jest.fn();
    renderHook(
      () =>
        useTestHarness(
          buildParams({
            sendMessage,
            hasActiveStream: false,
            latestAssistantMessageId: "historical",
            terminalCheckpoint: {
              finishReason: "timeout",
              finishedAt: Date.now(),
              assistantMessageId: "historical",
            },
          }),
        ),
      { wrapper: createWrapper() },
    );
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("manual stop wins over a saved timeout checkpoint", () => {
    const sendMessage = jest.fn();
    const stop = { current: false };
    const initial = buildParams({
      status: "submitted",
      sendMessage,
      hasActiveStream: false,
      hasManuallyStoppedRef: stop,
    });
    const { rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    stop.current = true;
    rerender({
      ...initial,
      status: "ready",
      latestAssistantMessageId: "current",
      terminalCheckpoint: {
        finishReason: "timeout",
        finishedAt: Date.now() + 1000,
        assistantMessageId: "current",
      },
    });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("chains successive saved time slices, then stops on natural completion", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ sendMessage, hasActiveStream: false });
    const { rerender } = renderHook(
      (next: UseAutoContinueParams) => useTestHarness(next),
      { initialProps: params, wrapper: createWrapper() },
    );
    for (let turn = 0; turn < 4; turn++) {
      rerender({ ...params, status: "submitted" });
      const id = `assistant-${turn}`;
      rerender({
        ...params,
        status: "streaming",
        latestAssistantMessageId: id,
      });
      params = {
        ...params,
        status: "ready",
        latestAssistantMessageId: id,
        terminalCheckpoint: {
          assistantMessageId: id,
          finishReason: turn < 3 ? "timeout" : "stop",
          finishedAt: Date.now(),
        },
      };
      rerender(params);
      act(() => {
        jest.advanceTimersByTime(500);
      });
    }
    expect(sendMessage).toHaveBeenCalledTimes(3);
  });

  it.each(["stop", "budget-exhausted", "doom-loop"])(
    "a saved %s finish overrides signal-less error recovery",
    (finishReason) => {
      const sendMessage = jest.fn();
      const initial = buildParams({
        status: "submitted",
        sendMessage,
        hasActiveStream: false,
      });
      const { rerender } = renderHook(
        (params: UseAutoContinueParams) => useTestHarness(params),
        { initialProps: initial, wrapper: createWrapper() },
      );
      act(() => {
        jest.advanceTimersByTime(30_000);
      });
      rerender({
        ...initial,
        status: "error",
        latestAssistantMessageId: "current",
        terminalCheckpoint: {
          finishReason,
          finishedAt: Date.now(),
          assistantMessageId: "current",
        },
      });
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(sendMessage).not.toHaveBeenCalled();
    },
  );

  it("keeps an error-state checkpoint handoff queued through metadata rerenders", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({
      status: "submitted",
      sendMessage,
      hasActiveStream: false,
    });
    const { rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    const terminal = {
      ...initial,
      status: "error" as const,
      latestAssistantMessageId: "current",
      terminalCheckpoint: {
        finishReason: "timeout",
        finishedAt: Date.now(),
        assistantMessageId: "current",
      },
    };
    rerender(terminal);
    act(() => {
      jest.advanceTimersByTime(200);
    });
    rerender({
      ...terminal,
      terminalCheckpoint: { ...terminal.terminalCheckpoint },
    });
    act(() => {
      jest.advanceTimersByTime(300);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });

  it("does not reuse another chat's activity to retry an immediate failure", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({ status: "streaming", sendMessage });
    const { result, rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    act(() => {
      result.current.setDataStream([
        { type: "data-context-usage", data: {}, __chatId: "chat-1" },
      ] as any);
    });
    rerender({ ...initial, chatId: "chat-2", status: "ready" });
    rerender({ ...initial, chatId: "chat-2", status: "error" });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.isAutoResuming).toBe(false);
  });

  it("does not replay an old continuation signal after a manual reset", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({ status: "streaming", sendMessage });
    const { result, rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    const parts = pushAutoContinue(result);
    act(() => {
      result.current.resetAutoContinueCount();
    });
    act(() => {
      result.current.setDataStream([
        ...parts,
        { type: "data-context-usage", data: {} },
      ] as any);
    });
    rerender({ ...initial, status: "ready" });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("bounds consecutive signal-less error retries", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({ status: "submitted", sendMessage });
    const { rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    for (let i = 0; i <= MAX_SIGNALLESS_ERROR_CONTINUES; i++) {
      rerender({ ...initial, status: "submitted" });
      act(() => {
        jest.advanceTimersByTime(30_000);
      });
      rerender({ ...initial, status: "error" });
      act(() => {
        jest.advanceTimersByTime(500);
      });
    }
    expect(sendMessage).toHaveBeenCalledTimes(MAX_SIGNALLESS_ERROR_CONTINUES);
  });

  it("resets the continuation counter and cancels queued work on chat changes", () => {
    const sendMessage = jest.fn();
    const initial = buildParams({ sendMessage });
    const { result, rerender } = renderHook(
      (params: UseAutoContinueParams) => useTestHarness(params),
      { initialProps: initial, wrapper: createWrapper() },
    );
    pushAutoContinue(result);
    expect(result.current.autoContinueCount).toBe(1);
    rerender({ ...initial, chatId: "chat-2" });
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.autoContinueCount).toBe(0);
    expect(result.current.isAutoResuming).toBe(false);
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("still accepts a new signal after a manual reset and stream clear", () => {
    const sendMessage = jest.fn();
    const { result } = renderHook(
      () => useTestHarness(buildParams({ sendMessage })),
      { wrapper: createWrapper() },
    );
    pushAutoContinue(result);
    act(() => {
      result.current.resetAutoContinueCount();
    });
    act(() => {
      result.current.setDataStream([]);
    });
    pushAutoContinue(result);
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(result.current.autoContinueCount).toBe(1);
  });

  it("does not lose a queued handoff when trailing stream metadata arrives", () => {
    const sendMessage = jest.fn();
    const { result } = renderHook(
      () => useTestHarness(buildParams({ sendMessage })),
      { wrapper: createWrapper() },
    );
    const parts = pushAutoContinue(result);
    act(() => {
      jest.advanceTimersByTime(200);
    });
    act(() => {
      result.current.setDataStream([
        ...parts,
        { type: "data-context-usage", data: {} },
      ] as any);
    });
    act(() => {
      jest.advanceTimersByTime(500);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(result.current.autoContinueCount).toBe(1);
  });

  it("does not queue twice for duplicate signals before the handoff starts", () => {
    const sendMessage = jest.fn();
    const { result } = renderHook(
      () => useTestHarness(buildParams({ sendMessage })),
      { wrapper: createWrapper() },
    );
    const parts = pushAutoContinue(result);
    pushAutoContinue(result, parts);
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(result.current.autoContinueCount).toBe(1);
  });

  it("checks a late user stop again at dispatch time", () => {
    const sendMessage = jest.fn();
    const hasManuallyStoppedRef = { current: false };
    const { result } = renderHook(
      () => useTestHarness(buildParams({ sendMessage, hasManuallyStoppedRef })),
      { wrapper: createWrapper() },
    );
    pushAutoContinue(result);
    hasManuallyStoppedRef.current = true;
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it.each([{ chatMode: "ask" }, { status: "submitted" }])(
    "cancels a queued continuation when live state changes to %o",
    (override) => {
      const sendMessage = jest.fn();
      const { result, rerender } = renderHook(
        (params: UseAutoContinueParams) => useTestHarness(params),
        {
          initialProps: buildParams({ sendMessage }),
          wrapper: createWrapper(),
        },
      );
      pushAutoContinue(result);
      rerender(
        buildParams({
          sendMessage,
          ...override,
        } as Partial<UseAutoContinueParams>),
      );
      act(() => {
        jest.advanceTimersByTime(1000);
      });
      expect(sendMessage).not.toHaveBeenCalled();
    },
  );

  it("detects a fresh signal after the data stream is cleared", () => {
    const sendMessage = jest.fn();
    const { result } = renderHook(
      () => useTestHarness(buildParams({ sendMessage })),
      { wrapper: createWrapper() },
    );
    act(() => {
      result.current.setDataStream([
        { type: "data-context-usage", data: {} },
      ] as any);
    });
    act(() => {
      result.current.setDataStream([]);
    });
    pushAutoContinue(result);
    act(() => {
      jest.advanceTimersByTime(1000);
    });
    expect(sendMessage).toHaveBeenCalledTimes(1);
  });

  it("sets isAutoResuming to true when data-auto-continue arrives", () => {
    const params = buildParams({ status: "streaming" });
    const { result } = renderHook(() => useTestHarness(params), {
      wrapper: createWrapper(),
    });

    expect(result.current.isAutoResuming).toBe(false);

    pushAutoContinue(result);

    expect(result.current.isAutoResuming).toBe(true);
    expect(result.current.isAutoContinuing).toBe(true);
  });

  it("ignores data-auto-continue from another chat", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });
    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    act(() => {
      result.current.setDataStream([
        { type: "data-auto-continue", data: {}, __chatId: "other-chat" },
      ] as any);
    });

    expect(result.current.isAutoResuming).toBe(false);

    params = { ...params, status: "ready" };
    rerender(params);
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("sends message with full body when signal arrives during streaming then status becomes ready", () => {
    const sendMessage = jest.fn();
    const todos = [{ id: "1", content: "Test", status: "pending" as const }];
    let params = buildParams({
      status: "streaming",
      sendMessage,
      todos,
      sandboxPreference: "local-123",
      selectedModel: "hackerai-pro",
    });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);

    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(sendMessage).toHaveBeenCalledWith(
      {
        text: AUTO_CONTINUE_PROMPT,
        metadata: { isAutoContinue: true },
      },
      {
        body: {
          mode: "agent",
          isAutoContinue: true,
          todos,
          sandboxPreference: "local-123",
          agentPermissionMode: "full_access",
          selectedModel: "hackerai-pro",
        },
      },
    );
  });

  it("fires auto-continue when data-auto-continue arrives after status is already ready", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    params = { ...params, status: "ready" };
    rerender(params);

    pushAutoContinue(result);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(sendMessage).toHaveBeenCalledWith(
      {
        text: AUTO_CONTINUE_PROMPT,
        metadata: { isAutoContinue: true },
      },
      {
        body: expect.objectContaining({
          isAutoContinue: true,
          mode: "agent",
        }),
      },
    );
  });

  it.each([
    {
      label: "chatMode is not agent",
      override: { chatMode: "ask" },
    },
    {
      label: "hasManuallyStoppedRef is true",
      override: { hasManuallyStoppedRef: { current: true } },
    },
  ])("does not fire auto-continue when $label", ({ override }) => {
    const sendMessage = jest.fn();
    let params = buildParams({
      status: "streaming",
      sendMessage,
      ...override,
    });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);

    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("suppresses a delayed auto-continue signal after manual stop", () => {
    const sendMessage = jest.fn();
    const hasManuallyStoppedRef = { current: false };
    let params = buildParams({
      status: "streaming",
      sendMessage,
      hasManuallyStoppedRef,
    });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    act(() => {
      hasManuallyStoppedRef.current = true;
    });
    pushAutoContinue(result);

    params = { ...params, status: "ready" };
    rerender(params);
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.isAutoResuming).toBe(false);
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("stops firing after MAX_AUTO_CONTINUES and resets isAutoResuming", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });
    let stream: DataStreamEntry[] = [];

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    for (let i = 0; i < MAX_AUTO_CONTINUES; i++) {
      params = { ...params, status: "streaming" };
      rerender(params);

      stream = pushAutoContinue(result, stream);

      params = { ...params, status: "ready" };
      rerender(params);

      act(() => {
        jest.advanceTimersByTime(500);
      });
    }

    expect(sendMessage).toHaveBeenCalledTimes(MAX_AUTO_CONTINUES);

    params = { ...params, status: "streaming" };
    rerender(params);

    stream = pushAutoContinue(result, stream);

    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).toHaveBeenCalledTimes(MAX_AUTO_CONTINUES);
    expect(result.current.isAutoResuming).toBe(false);
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("increments autoContinueCount in context after each auto-continue", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });
    let stream: DataStreamEntry[] = [];

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    expect(result.current.autoContinueCount).toBe(0);

    for (let i = 1; i <= 3; i++) {
      params = { ...params, status: "streaming" };
      rerender(params);

      stream = pushAutoContinue(result, stream);

      params = { ...params, status: "ready" };
      rerender(params);

      act(() => {
        jest.advanceTimersByTime(500);
      });

      expect(result.current.autoContinueCount).toBe(i);
    }
  });

  it("resets autoContinueCount to 0 via resetAutoContinueCount", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);

    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(result.current.autoContinueCount).toBe(1);
    expect(result.current.isAutoContinuing).toBe(true);

    act(() => {
      result.current.resetAutoContinueCount();
    });

    expect(result.current.autoContinueCount).toBe(0);
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("cancels a scheduled continuation when manual submission resets it", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);
    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      result.current.resetAutoContinueCount();
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("cancels a scheduled continuation when the chat unmounts", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender, unmount } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);
    params = { ...params, status: "ready" };
    rerender(params);
    unmount();

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("keeps automatic continuation active until the follow-up run settles", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);

    params = { ...params, status: "ready" };
    rerender(params);
    act(() => {
      jest.advanceTimersByTime(500);
    });

    params = { ...params, status: "submitted" };
    rerender(params);
    expect(result.current.isAutoContinuing).toBe(true);

    params = { ...params, status: "streaming" };
    rerender(params);
    expect(result.current.isAutoContinuing).toBe(true);

    params = { ...params, status: "ready" };
    rerender(params);
    act(() => {
      jest.advanceTimersByTime(249);
    });
    expect(result.current.isAutoContinuing).toBe(true);

    act(() => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current.isAutoContinuing).toBe(false);
  });

  it("chains on error when a pending auto-continue signal exists", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);
    expect(result.current.isAutoContinuing).toBe(true);

    // The stream broke AFTER the server signaled: the work is unfinished,
    // so the error must chain instead of dropping the pending signal.
    params = { ...params, status: "error" };
    rerender(params);

    expect(result.current.isAutoContinuing).toBe(true);
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).toHaveBeenCalledTimes(1);
    expect(sendMessage).toHaveBeenCalledWith(
      { text: AUTO_CONTINUE_PROMPT, metadata: { isAutoContinue: true } },
      expect.objectContaining({
        body: expect.objectContaining({ isAutoContinue: true }),
      }),
    );
  });

  it("clears automatic continuation on error when no signal exists and the run showed no activity", () => {
    const sendMessage = jest.fn();
    let params = buildParams({ status: "streaming", sendMessage });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    // No signal pushed, no stream activity, run never reached "submitted":
    // nothing proves unfinished work, so the error clears instead of chaining.
    params = { ...params, status: "error" };
    rerender(params);

    expect(result.current.isAutoContinuing).toBe(false);
    expect(result.current.isAutoResuming).toBe(false);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("resets isAutoResuming to false when status transitions to streaming", () => {
    let params = buildParams({ status: "streaming" });

    const { result, rerender } = renderHook(
      (p: UseAutoContinueParams) => useTestHarness(p),
      { initialProps: params, wrapper: createWrapper() },
    );

    pushAutoContinue(result);
    expect(result.current.isAutoResuming).toBe(true);

    params = { ...params, status: "ready" };
    rerender(params);

    act(() => {
      jest.advanceTimersByTime(500);
    });

    params = { ...params, status: "streaming" };
    rerender(params);

    expect(result.current.isAutoResuming).toBe(false);
  });
});
