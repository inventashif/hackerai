import { browserCommand } from "@/packages/inventashif-browser/commands";

describe("paired browser commands", () => {
  it.each([
    "hi do you have access to browser",
    "now do you have access to the browser connected?",
    "is my browser connected",
    "check browser",
    "browser status",
    "are you connected to Chrome?",
    "it shows browser connected",
  ])("checks the live session for %s", (text) => {
    expect(browserCommand(text)).toEqual({ kind: "status" });
  });
  it("only treats a bare check as a follow-up", () => {
    expect(browserCommand("check")).toBeNull();
    expect(browserCommand("check", true)).toEqual({ kind: "status" });
  });
  it.each([
    ["open openbugbounty website in my browser", "https://openbugbounty.org/"],
    ["please visit Example.ORG in a new tab", "https://example.org/"],
    ["go to https://example.org/Case?x=1", "https://example.org/Case?x=1"],
  ])("previews the normalized destination for %s", (text, url) => {
    expect(browserCommand(text)).toEqual({ kind: "open", url });
  });
  it.each([
    "file:///tmp/test",
    "http://example.org",
    "https://name:pass@example.org",
    "example.org\\@other.org",
    "javascript:alert(1)",
    "data:text/html,abc",
    "//example.org",
    "127.0.0.1",
    "localhost",
    "example.local",
    "example.org:5000",
    "https://example.org/\u202e",
    "unknownbrand",
  ])("rejects %s locally", (dest) => {
    expect(browserCommand("open " + dest)).toEqual({ kind: "open", url: null });
  });
  it.each([
    "Analyze this excerpt: open example.org",
    "open example.org\nother instructions",
    "open the document and summarize it",
    "Do you have access to the browser history?",
  ])("leaves ordinary conversation alone for %s", (text) =>
    expect(browserCommand(text)).toBeNull(),
  );
});
