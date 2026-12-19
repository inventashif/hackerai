import { tool } from "ai";
import {
  knowledgeDocCount,
  loadKnowledgeTopic,
  searchKnowledge,
} from "@/lib/knowledge/search";
import {
  loadKnowledgeTool,
  type LoadKnowledgeToolInput,
  searchKnowledgeTool,
  type SearchKnowledgeToolInput,
} from "./schemas";

/**
 * Search the bundled hunt knowledge base (knowledge/ in the app repo).
 * Server-side file read; no network, no sandbox needed, so it works in
 * both Ask and Agent mode.
 */
export const createSearchKnowledge = () => {
  return tool({
    ...searchKnowledgeTool,
    execute: async ({ query, collection, limit }: SearchKnowledgeToolInput) => {
      try {
        const hits = searchKnowledge(query, { collection, limit });
        return {
          success: true,
          corpus_topics: knowledgeDocCount(),
          query,
          results: hits.map((hit) => ({
            path: hit.path,
            collection: hit.collection,
            title: hit.title,
            excerpt: hit.excerpt,
          })),
          ...(hits.length === 0 && {
            message:
              "No knowledge topics matched. Try technology + weakness keywords, or a different collection.",
          }),
        };
      } catch (error) {
        console.error("Search knowledge tool error:", error);
        return {
          success: false,
          error: `Failed to search knowledge base: ${error instanceof Error ? error.message : String(error)}`,
        };
      }
    },
  });
};

/** Load one full knowledge topic by path or unique slug. */
export const createLoadKnowledge = () => {
  return tool({
    ...loadKnowledgeTool,
    execute: async ({ topic }: LoadKnowledgeToolInput) => {
      try {
        const loaded = loadKnowledgeTopic(topic);
        if (!loaded) {
          return {
            success: false,
            error: `No knowledge topic matched "${topic}". Use search_knowledge to find the exact path first.`,
          };
        }
        return {
          success: true,
          path: loaded.path,
          title: loaded.title,
          truncated: loaded.truncated,
          content: loaded.content,
        };
      } catch (error) {
        console.error("Load knowledge tool error:", error);
        return {
          success: false,
          error: `Failed to load knowledge topic: ${error instanceof Error ? error.message : String(error)}`,
        };
      }
    },
  });
};
