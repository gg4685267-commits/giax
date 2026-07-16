import "server-only";
import { createClient } from "@/lib/supabase/server";

/**
 * Knowledge Universe — a real, ingested global knowledge graph.
 *
 * Nodes and edges are INGESTED from open academic sources (OpenAlex's topic
 * hierarchy + Wikidata's academic-discipline taxonomy), fetched server-side by
 * Postgres itself via the `http` extension. Nothing here is hand-written filler:
 * every concept carries a real description, and OpenAlex nodes carry real
 * research volume (works_count) — which is what makes "importance" measurable
 * rather than asserted.
 *
 * The graph is reference corpus: read-only to the app, RLS-readable to any
 * signed-in user.
 */

export interface KgConcept {
  id: string;
  source: string;
  name: string;
  level: string;
  description: string | null;
  keywords: string[] | null;
  wikidataId: string | null;
  wikipediaUrl: string | null;
  worksCount: number;
  citedByCount: number;
}

export interface KgStats {
  concepts: number;
  edges: number;
  byLevel: { level: string; count: number }[];
  bySource: { source: string; count: number }[];
}

function toConcept(r: {
  id: string; source: string; name: string; level: string;
  description: string | null; keywords: string[] | null;
  wikidata_id: string | null; wikipedia_url: string | null;
  works_count: number | null; cited_by_count: number | null;
}): KgConcept {
  return {
    id: r.id,
    source: r.source,
    name: r.name,
    level: r.level,
    description: r.description,
    keywords: r.keywords,
    wikidataId: r.wikidata_id,
    wikipediaUrl: r.wikipedia_url,
    worksCount: Number(r.works_count ?? 0),
    citedByCount: Number(r.cited_by_count ?? 0),
  };
}

const SELECT =
  "id, source, name, level, description, keywords, wikidata_id, wikipedia_url, works_count, cited_by_count";

/** Headline counts for the Universe landing view. */
export async function getGraphStats(): Promise<KgStats> {
  const supabase = await createClient();
  const [{ count: concepts }, { count: edges }, { data: levels }, { data: sources }] =
    await Promise.all([
      supabase.from("kg_concepts").select("*", { count: "exact", head: true }),
      supabase.from("kg_edges").select("*", { count: "exact", head: true }),
      supabase.from("kg_concepts").select("level").limit(20000),
      supabase.from("kg_concepts").select("source").limit(20000),
    ]);

  const tally = <T extends string>(rows: { [k: string]: unknown }[] | null, key: string) => {
    const m = new Map<T, number>();
    for (const r of rows ?? []) {
      const v = r[key] as T;
      m.set(v, (m.get(v) ?? 0) + 1);
    }
    return [...m.entries()].map(([k, count]) => ({ k, count })).sort((a, b) => b.count - a.count);
  };

  return {
    concepts: concepts ?? 0,
    edges: edges ?? 0,
    byLevel: tally(levels, "level").map(({ k, count }) => ({ level: String(k), count })),
    bySource: tally(sources, "source").map(({ k, count }) => ({ source: String(k), count })),
  };
}

/** The 4 OpenAlex domains — the roots of the academic tree. */
export async function getDomains(): Promise<KgConcept[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("kg_concepts")
    .select(SELECT)
    .eq("level", "domain")
    .order("works_count", { ascending: false });
  return (data ?? []).map(toConcept);
}

/** Direct children of a node (edges point child -> parent). */
export async function getChildren(parentId: string, limit = 60): Promise<KgConcept[]> {
  const supabase = await createClient();
  const { data: edges } = await supabase
    .from("kg_edges")
    .select("from_id")
    .eq("to_id", parentId)
    .eq("relation", "parent")
    .limit(limit);
  const ids = (edges ?? []).map((e) => e.from_id);
  if (ids.length === 0) return [];

  const { data } = await supabase
    .from("kg_concepts")
    .select(SELECT)
    .in("id", ids)
    .order("works_count", { ascending: false });
  return (data ?? []).map(toConcept);
}

/** Fuzzy concept search across the whole graph (trigram index). */
export async function searchConcepts(query: string, limit = 25): Promise<KgConcept[]> {
  const q = query.trim().slice(0, 80);
  if (q.length < 2) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("kg_concepts")
    .select(SELECT)
    .ilike("name", `%${q}%`)
    .order("works_count", { ascending: false })
    .limit(limit);
  return (data ?? []).map(toConcept);
}

export interface ConceptDetail {
  concept: KgConcept;
  parents: KgConcept[];
  children: KgConcept[];
  /** Nodes sharing a parent — the interdisciplinary neighbourhood. */
  siblings: KgConcept[];
}

export async function getConceptDetail(id: string): Promise<ConceptDetail | null> {
  const supabase = await createClient();
  const { data: node } = await supabase.from("kg_concepts").select(SELECT).eq("id", id).maybeSingle();
  if (!node) return null;

  const { data: up } = await supabase.from("kg_edges").select("to_id").eq("from_id", id).limit(20);
  const parentIds = (up ?? []).map((e) => e.to_id);

  const [parents, children, siblings] = await Promise.all([
    parentIds.length
      ? supabase.from("kg_concepts").select(SELECT).in("id", parentIds).then((r) => (r.data ?? []).map(toConcept))
      : Promise.resolve([]),
    getChildren(id, 24),
    (async () => {
      if (parentIds.length === 0) return [];
      const { data: sibEdges } = await supabase
        .from("kg_edges")
        .select("from_id")
        .in("to_id", parentIds)
        .eq("relation", "parent")
        .limit(200);
      const ids = [...new Set((sibEdges ?? []).map((e) => e.from_id))].filter((x) => x !== id).slice(0, 12);
      if (ids.length === 0) return [];
      const { data } = await supabase
        .from("kg_concepts")
        .select(SELECT)
        .in("id", ids)
        .order("works_count", { ascending: false });
      return (data ?? []).map(toConcept);
    })(),
  ]);

  return { concept: toConcept(node), parents, children, siblings };
}

/**
 * Bridge: find where an RTU syllabus topic sits in the GLOBAL graph.
 * This is what turns a local syllabus line into a research context — and is
 * computed live rather than stored, so it never goes stale.
 */
export async function relatedToSyllabusTopic(topicTitle: string, limit = 6): Promise<KgConcept[]> {
  return searchConcepts(topicTitle, limit);
}
