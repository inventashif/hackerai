/** @jest-environment node */
import {
  contentDisposition,
  isPathAllowed,
} from "@/lib/file-explorer/path-policy";

describe("sandbox path policy", () => {
  it("confines paths to roots, rejecting sibling prefixes and traversal", () => {
    const roots = ["/tmp", "/workspace"];
    expect(isPathAllowed("/tmp/a/b", roots)).toBe(true);
    expect(isPathAllowed("/workspace", roots)).toBe(true);
    expect(isPathAllowed("/tmpfoo/x", roots)).toBe(false);
    expect(isPathAllowed("/tmp/../etc/passwd", roots)).toBe(false);
    expect(isPathAllowed("/tmp/a\0b", roots)).toBe(false);
  });

  it("treats a / root as allow-all except NUL bytes", () => {
    expect(isPathAllowed("/etc/hosts", ["/"])).toBe(true);
    expect(isPathAllowed("/etc/\0", ["/"])).toBe(false);
  });

  it("builds header-safe Content-Disposition values", () => {
    const value = contentDisposition("attachment", 'a"b\r\nc ü(1).txt');
    expect(value).not.toMatch(/[\r\n]/);
    expect(value).toContain('filename="a_b__c _(1).txt"');
    expect(value).toContain(
      "filename*=UTF-8''a%22b%0D%0Ac%20%C3%BC%281%29.txt",
    );
    expect(() => new Headers({ "Content-Disposition": value })).not.toThrow();
  });
});
