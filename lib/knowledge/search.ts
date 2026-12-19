import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

/**
 * Bundled hunt knowledge base (see knowledge/README.md).
 *
 * Markdown collections shipped with the app and searched on demand by the
 * search_knowledge / load_knowledge tools. Loaded lazily on first use and
 * cached for the life of the server process; the corpus is a few MB of
 * markdown, so an in-memory scan is fast enough and needs no index service.
 */

export const KNOWLEDGE_COLLECTIONS = [
  "gap-skills",
  "portswigger",
  "hacktricks",
  "writeups",
  "methodology",
] as const;

export type KnowledgeCollection = (typeof KNOWLEDGE_COLLECTIONS)[number];

interface KnowledgeDoc {
  /** Path relative to knowledge/, e.g. "gap-skills/supabase.md". */
  relativePath: string;
  collection: string;
  title: string;
  content: string;
  lowerContent: string;
  lowerTitle: string;
}

export interface KnowledgeSearchHit {
  path: string;
  collection: string;
  title: string;
  score: number;
  excerpt: string;
}

const MAX_EXCERPT_CHARS = 1800;
const MAX_LOAD_CHARS = 24000;

let cachedDocs: KnowledgeDoc[] | null = null;

function knowledgeRoot(): string {
  return path.join(process.cwd(), "knowledge");
}

function collectMarkdownFiles(dir: string, out: string[]): void {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry);
    let stats;
    try {
      stats = statSync(full);
    } catch {
      continue;
    }
    if (stats.isDirectory()) {
      collectMarkdownFiles(full, out);
    } else if (entry.toLowerCase().endsWith(".md")) {
      out.push(full);
    }
  }
}

function extractTitle(content: string, relativePath: string): string {
  const heading = content.match(/^#\s+(.+)$/m);
  if (heading) return heading[1].trim();
  return path.basename(relativePath, ".md").replace(/[-_]/g, " ");
}

function loadDocs(): KnowledgeDoc[] {
  if (cachedDocs) return cachedDocs;
  const root = knowledgeRoot();
  const files: string[] = [];
  collectMarkdownFiles(root, files);
  const docs: KnowledgeDoc[] = [];
  for (const file of files) {
    const relativePath = path.relative(root, file).split(path.sep).join("/");
    if (relativePath === "README.md") continue;
    let content: string;
    try {
      content = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const title = extractTitle(content, relativePath);
    docs.push({
      relativePath,
      collection: relativePath.split("/")[0],
      title,
      content,
      lowerContent: content.toLowerCase(),
      lowerTitle: title.toLowerCase(),
    });
  }
  cachedDocs = docs;
  return docs;
}

/** Test hook: drop the in-memory corpus so the next call re-reads disk. */
export function resetKnowledgeCacheForTests(): void {
  cachedDocs = null;
}

export function knowledgeDocCount(): number {
  return loadDocs().length;
}

function tokenize(query: string): string[] {
  return Array.from(
    new Set(
      query
        .toLowerCase()
        .split(/[^a-z0-9+#.-]+/)
        .map((term) => term.replace(/^[.-]+|[.-]+$/g, ""))
        .filter((term) => term.length >= 3),
    ),
  );
}

function countOccurrences(haystack: string, needle: string, cap: number): number {
  let count = 0;
  let index = haystack.indexOf(needle);
  while (index !== -1 && count < cap) {
    count += 1;
    index = haystack.indexOf(needle, index + needle.length);
  }
  return count;
}

function bestExcerpt(doc: KnowledgeDoc, terms: string[]): string {
  // Split on markdown headings and return the section with the most term
  // hits, so the model gets the relevant checklist, not the file preamble.
  const sections = doc.content.split(/(?=^#{1,3}\s)/m).filter(Boolean);
  let best = sections[0] ?? doc.content;
  let bestScore = -1;
  for (const section of sections) {
    const lower = section.toLowerCase();
    let score = 0;
    for (const term of terms) {
      score += countOccurrences(lower, term, 5);
    }
    if (score > bestScore) {
      bestScore = score;
      best = section;
    }
  }
  const trimmed = best.trim();
  return trimmed.length > MAX_EXCERPT_CHARS
    ? `${trimmed.slice(0, MAX_EXCERPT_CHARS)}\n…[truncated — load_knowledge "${doc.relativePath}" for the full topic]`
    : trimmed;
}

export function searchKnowledge(
  query: string,
  options: { collection?: string; limit?: number } = {},
): KnowledgeSearchHit[] {
  const terms = tokenize(query);
  if (terms.length === 0) return [];
  const limit = Math.min(Math.max(options.limit ?? 6, 1), 12);
  const phrase = query.trim().toLowerCase();

  const scored: { doc: KnowledgeDoc; score: number }[] = [];
  for (const doc of loadDocs()) {
    if (options.collection && doc.collection !== options.collection) continue;
    let score = 0;
    let matchedTerms = 0;
    for (const term of terms) {
      const titleHits = countOccurrences(doc.lowerTitle, term, 3);
      const pathHits = countOccurrences(
        doc.relativePath.toLowerCase(),
        term,
        3,
      );
      const bodyHits = countOccurrences(doc.lowerContent, term, 20);
      if (titleHits + pathHits + bodyHits > 0) matchedTerms += 1;
      score += titleHits * 8 + pathHits * 6 + Math.min(bodyHits, 10);
    }
    if (matchedTerms === 0) continue;
    // Prefer documents matching more of the query, then exact phrases.
    score += matchedTerms * 10;
    if (phrase.length >= 6 && doc.lowerContent.includes(phrase)) score += 25;
    if (phrase.length >= 6 && doc.lowerTitle.includes(phrase)) score += 40;
    scored.push({ doc, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(({ doc, score }) => ({
    path: doc.relativePath,
    collection: doc.collection,
    title: doc.title,
    score,
    excerpt: bestExcerpt(doc, terms),
  }));
}

export function loadKnowledgeTopic(
  topic: string,
): { path: string; title: string; content: string; truncated: boolean } | null {
  const wanted = topic.trim().replace(/^\.?\//, "").toLowerCase();
  if (!wanted || wanted.includes("..")) return null;
  const docs = loadDocs();

  const exact = docs.find(
    (doc) => doc.relativePath.toLowerCase() === wanted,
  );
  const byBasename = docs.filter(
    (doc) =>
      path.basename(doc.relativePath, ".md").toLowerCase() ===
      wanted.replace(/\.md$/, ""),
  );
  const doc = exact ?? (byBasename.length === 1 ? byBasename[0] : undefined);
  if (!doc) return null;

  const truncated = doc.content.length > MAX_LOAD_CHARS;
  return {
    path: doc.relativePath,
    title: doc.title,
    content: truncated
      ? `${doc.content.slice(0, MAX_LOAD_CHARS)}\n…[truncated at ${MAX_LOAD_CHARS} chars]`
      : doc.content,
    truncated,
  };
}

export function listKnowledgeTopics(
  collection?: string,
): { path: string; title: string }[] {
  return loadDocs()
    .filter((doc) => !collection || doc.collection === collection)
    .map((doc) => ({ path: doc.relativePath, title: doc.title }))
    .sort((a, b) => a.path.localeCompare(b.path));
}
