import { act, fireEvent, render, screen } from "@testing-library/react";
import { OpenAIAccountsTab } from "../OpenAIAccountsTab";

const originalFetch = global.fetch;
const idle = { accounts: [], waiting: false };
function response(body: unknown, type = "application/json", status = 200) {
  return {
    ok: status === 200,
    status,
    headers: new Headers({ "content-type": type }),
    json: async () => {
      if (typeof body === "string")
        throw new SyntaxError("JSON.parse: unexpected character");
      return body;
    },
  };
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(window, "open").mockReturnValue(null);
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  global.fetch = originalFetch;
});

it("recovers from an HTML response while polling without repeating login", async () => {
  const pending = { ...idle, waiting: true };
  const api = jest
    .fn()
    .mockResolvedValueOnce(response(idle))
    .mockResolvedValueOnce(
      response({
        ...pending,
        url: "https://auth.openai.com/api/accounts/authorize?state=example",
      }),
    )
    .mockResolvedValueOnce(response(pending))
    .mockResolvedValueOnce(response("<html>", "text/html"))
    .mockResolvedValueOnce(response(pending))
    .mockResolvedValueOnce(response(idle));
  global.fetch = api;
  render(<OpenAIAccountsTab />);
  await act(async () => {
    await jest.advanceTimersByTimeAsync(0);
  });
  await act(async () => {
    fireEvent.click(screen.getByText("Continue with ChatGPT"));
  });
  await act(async () => {
    await jest.advanceTimersByTimeAsync(3700);
  });
  expect(screen.getByText("Open sign-in link")).toBeVisible();
  expect(screen.queryByRole("alert")).toBeNull();
  await act(async () => {
    await jest.advanceTimersByTimeAsync(2000);
  });
  expect(screen.getByText("Continue with ChatGPT")).toBeVisible();
  expect(api.mock.calls.map((call) => JSON.parse(call[1].body).action)).toEqual(
    ["status", "begin", "status", "finish", "status", "finish"],
  );
});

it("offers recovery for invalid JSON and explains expired owner sessions", async () => {
  const api = jest.fn().mockResolvedValue(response("truncated"));
  global.fetch = api;
  render(<OpenAIAccountsTab />);
  await act(async () => {
    await jest.advanceTimersByTimeAsync(11000);
  });
  expect(screen.getByRole("alert")).toHaveTextContent(
    "temporarily unavailable",
  );
  expect(screen.queryByText(/JSON.parse/)).toBeNull();
  api.mockResolvedValueOnce(response("expired", "text/html", 401));
  fireEvent.click(screen.getByText("Check status"));
  await act(async () => {
    await jest.advanceTimersByTimeAsync(0);
  });
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Sign in to Inventashif AI again",
  );
});
