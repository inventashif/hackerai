import { hasUnparsedToolCall } from "../unparsed-tool-call";

describe("hasUnparsedToolCall", () => {
  it.each([
    '<｜DSML｜invoke name="run_terminal_cmd">',
    '<||DSML||invoke name="run_terminal_cmd">',
    '< | DSML | invoke name="run_terminal_cmd">',
  ])("detects raw tool markup: %s", (text) => {
    expect(hasUnparsedToolCall(`Checking the file. ${text}`)).toBe(true);
  });

  it.each([
    "I finished the requested work.",
    "DSML tool calls use an invoke element.",
    "<｜DSML｜tool_calls></｜DSML｜tool_calls>",
  ])("leaves normal text alone: %s", (text) => {
    expect(hasUnparsedToolCall(text)).toBe(false);
  });
});
