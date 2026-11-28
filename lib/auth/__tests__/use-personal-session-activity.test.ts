import { act, renderHook } from "@testing-library/react";
import { usePersonalSessionActivity } from "../use-personal-session-activity";

describe("personal session activity", () => {
  const originalFetch = global.fetch;
  let fetchMock: jest.Mock;
  beforeEach(() => {
    jest.useFakeTimers();
    fetchMock = jest.fn().mockResolvedValue({ ok: true });
    global.fetch = fetchMock;
    jest.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  });
  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
    jest.useRealTimers();
  });
  it("renews on navigation and throttled interaction, never an idle interval", async () => {
    renderHook(() => usePersonalSessionActivity(true));
    await act(async () => {});
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await act(async () => {
      jest.advanceTimersByTime(10 * 60_000);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await act(async () => {
      window.dispatchEvent(new Event("keydown"));
      jest.advanceTimersByTime(0);
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    await act(async () => {
      for (let i = 0; i < 10; i++)
        window.dispatchEvent(new Event("pointerdown"));
      jest.advanceTimersByTime(60_000);
    });
    expect(fetchMock).toHaveBeenCalledTimes(3);
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/auth/session",
      expect.objectContaining({ method: "POST", credentials: "include" }),
    );
  });
  it("does nothing for anonymous users and cleans up pending activity", async () => {
    const { rerender, unmount } = renderHook(
      (enabled) => usePersonalSessionActivity(enabled),
      { initialProps: false },
    );
    expect(fetchMock).not.toHaveBeenCalled();
    rerender(true);
    await act(async () => {});
    window.dispatchEvent(new Event("scroll"));
    unmount();
    await act(async () => {
      jest.advanceTimersByTime(60_000);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("does not keep hidden tabs alive and resumes pending activity on return", async () => {
    jest.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
    renderHook(() => usePersonalSessionActivity(true));
    await act(async () => {
      jest.advanceTimersByTime(60_000);
    });
    expect(fetchMock).not.toHaveBeenCalled();
    jest.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
    await act(async () => {
      document.dispatchEvent(new Event("visibilitychange"));
      jest.advanceTimersByTime(0);
    });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("flushes pending interaction before browser close without renewing on idle close", async () => {
    renderHook(() => usePersonalSessionActivity(true));
    await act(async () => {});
    window.dispatchEvent(new Event("pagehide"));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await act(async () => {
      window.dispatchEvent(new Event("keydown"));
      window.dispatchEvent(new Event("pagehide"));
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/auth/session",
      expect.objectContaining({ keepalive: true }),
    );
  });
});
