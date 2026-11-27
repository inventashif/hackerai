import path from "node:path";
import { isPersonalMode } from "@/lib/auth/personal-mode";

/** Shared path policy for the /api/sandbox/{file,files,upload} routes. */
export function allowedRoots(): string[] {
  const roots = ["/tmp", "/home/user", "/workspace", "/app/workspace"];
  if (process.env.LOCAL_STORAGE_DIR) roots.push(process.env.LOCAL_STORAGE_DIR);
  if (isPersonalMode()) {
    if (process.env.HOME) roots.push(process.env.HOME);
    roots.push(process.cwd(), "/");
  }
  return roots.map((root) => path.resolve(root));
}

export function isPathAllowed(
  requested: string,
  roots: string[] = allowedRoots(),
): boolean {
  if (requested.includes("\0")) return false;
  const resolved = path.resolve(requested);
  // Personal mode includes "/", which allows any absolute path.
  return roots.some(
    (root) =>
      root === path.sep ||
      resolved === root ||
      resolved.startsWith(root + path.sep),
  );
}

export function corsHeaders(methods: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };
}

/** RFC 6266 Content-Disposition that is safe for any filename (quotes, CR/LF, non-ASCII). */
export function contentDisposition(
  type: "inline" | "attachment",
  filename: string,
): string {
  const fallback = filename.replace(/[^\x20-\x7e]|["\\]/g, "_");
  const encoded = encodeURIComponent(filename).replace(
    /['()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `${type}; filename="${fallback}"; filename*=UTF-8''${encoded}`;
}
