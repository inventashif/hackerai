/** Detect provider text that attempted a DSML tool call without a structured call. */
export function hasUnparsedToolCall(text: string): boolean {
  return /<\s*[|｜]{1,2}\s*DSML\s*[|｜]{1,2}\s*invoke\s+name\s*=/i.test(text);
}
