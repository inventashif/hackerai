import {
  knowledgeDocCount,
  listKnowledgeTopics,
  loadKnowledgeTopic,
  searchKnowledge,
} from "../search";

describe("bundled knowledge base", () => {
  it("loads the shipped corpus", () => {
    expect(knowledgeDocCount()).toBeGreaterThan(300);
  });

  it("finds gap-skill topics by technology + weakness", () => {
    const hits = searchKnowledge("supabase row level security");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].path).toBe("gap-skills/supabase.md");
    expect(hits[0].excerpt.length).toBeGreaterThan(50);
  });

  it("finds portswigger topics and respects collection filter", () => {
    const hits = searchKnowledge("jwt jku header", {
      collection: "portswigger",
    });
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every((hit) => hit.collection === "portswigger")).toBe(true);
  });

  it("loads a topic by path and by unique slug", () => {
    const byPath = loadKnowledgeTopic("gap-skills/supabase.md");
    expect(byPath?.title.toLowerCase()).toContain("supabase");
    const bySlug = loadKnowledgeTopic("supabase");
    expect(bySlug?.path).toBe("gap-skills/supabase.md");
  });

  it("rejects traversal and unknown topics", () => {
    expect(loadKnowledgeTopic("../package.json")).toBeNull();
    expect(loadKnowledgeTopic("no-such-topic-xyz")).toBeNull();
  });

  it("lists topics per collection", () => {
    const gapSkills = listKnowledgeTopics("gap-skills");
    expect(gapSkills.length).toBeGreaterThanOrEqual(35);
  });
});
