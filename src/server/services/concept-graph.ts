import "server-only";
import { getAllSubjectIds, getSubject } from "@/lib/academic/data";

/**
 * Feature 3 — Prerequisite Tracer.
 *
 * The syllabus already encodes a real dependency graph: every Topic may declare
 * `prerequisites` (topic ids, possibly in OTHER subjects). This builds that DAG
 * once per server instance and walks it UPSTREAM from a failure, so the app can
 * say "you didn't fail Dijkstra — you failed priority queues".
 *
 * It reports the earliest genuinely-weaker prerequisite, with the evidence that
 * justified the hop. If nothing upstream is meaningfully weaker, it says so
 * rather than inventing a root cause.
 */

export interface ConceptNode {
  id: string;
  title: string;
  subjectId: string;
  unit: number;
  prerequisites: string[];
}

export interface ConceptGraph {
  nodes: Map<string, ConceptNode>;
  /** concept -> concepts that depend on it (reverse edges). */
  dependents: Map<string, string[]>;
  crossSubjectEdges: number;
}

let cached: ConceptGraph | null = null;

/** Build (and memoise) the graph from the whole corpus. */
export async function getConceptGraph(): Promise<ConceptGraph> {
  if (cached) return cached;

  const nodes = new Map<string, ConceptNode>();
  const dependents = new Map<string, string[]>();
  let crossSubjectEdges = 0;

  const subjects = await Promise.all(getAllSubjectIds().map((id) => getSubject(id)));
  for (const subject of subjects) {
    if (!subject) continue;
    for (const unit of subject.units ?? []) {
      for (const chapter of unit.chapters ?? []) {
        for (const topic of chapter.topics ?? []) {
          nodes.set(topic.id, {
            id: topic.id,
            title: topic.title,
            subjectId: subject.id,
            unit: unit.number,
            prerequisites: topic.prerequisites ?? [],
          });
        }
      }
    }
  }

  for (const node of nodes.values()) {
    for (const p of node.prerequisites) {
      const list = dependents.get(p) ?? [];
      list.push(node.id);
      dependents.set(p, list);
      const parent = nodes.get(p);
      if (parent && parent.subjectId !== node.subjectId) crossSubjectEdges += 1;
    }
  }

  cached = { nodes, dependents, crossSubjectEdges };
  return cached;
}

export interface TraceStep {
  conceptId: string;
  title: string;
  subjectId: string;
  mastery: number;
  /** Why we walked here from the child. */
  evidence: string;
  crossSubject: boolean;
}

export interface RootCause {
  /** The concept that actually failed (the symptom). */
  symptom: TraceStep | null;
  /** Upstream chain, ending at the earliest broken prerequisite. */
  chain: TraceStep[];
  root: TraceStep | null;
  /** Honest: true when nothing upstream was meaningfully weaker. */
  isSymptomTheRoot: boolean;
  note: string;
}

/** Only hop upstream if the parent is meaningfully weaker than the child. */
const MEANINGFUL_GAP = 0.15;
const UNSEEN_MASTERY = 0.3; // matches concept_state default

/**
 * Walk upstream from a failed concept to the earliest prerequisite that is
 * genuinely weaker. `masteryByConcept` comes from the user's PKM.
 */
export async function traceRootCause(
  failedConceptId: string,
  masteryByConcept: Map<string, number>,
): Promise<RootCause> {
  const graph = await getConceptGraph();
  const masteryOf = (id: string) => masteryByConcept.get(id) ?? UNSEEN_MASTERY;

  const node = graph.nodes.get(failedConceptId);
  if (!node) {
    return {
      symptom: null,
      chain: [],
      root: null,
      isSymptomTheRoot: true,
      note: "This concept isn't in the syllabus graph, so no prerequisite chain can be traced.",
    };
  }

  const step = (n: ConceptNode, evidence: string, crossFrom?: string): TraceStep => ({
    conceptId: n.id,
    title: n.title,
    subjectId: n.subjectId,
    mastery: masteryOf(n.id),
    evidence,
    crossSubject: crossFrom ? graph.nodes.get(crossFrom)?.subjectId !== n.subjectId : false,
  });

  const symptom = step(node, "The question you actually got wrong.");
  const chain: TraceStep[] = [];
  const seen = new Set<string>([node.id]);
  let current = node;

  // Walk up while a prerequisite is meaningfully weaker than its dependent.
  for (let depth = 0; depth < 6; depth++) {
    const prereqs = current.prerequisites
      .map((id) => graph.nodes.get(id))
      .filter((n): n is ConceptNode => Boolean(n) && !seen.has(n!.id));
    if (prereqs.length === 0) break;

    // The weakest prerequisite is the best root-cause candidate.
    let weakest = prereqs[0];
    for (const p of prereqs) if (masteryOf(p.id) < masteryOf(weakest.id)) weakest = p;

    const gap = masteryOf(current.id) - masteryOf(weakest.id);
    if (gap < MEANINGFUL_GAP) break;

    const cross = weakest.subjectId !== current.subjectId;
    chain.push(
      step(
        weakest,
        `${Math.round(masteryOf(weakest.id) * 100)}% mastery — ${Math.round(gap * 100)} points weaker than "${current.title}"` +
          (cross ? `, and it's from a different subject (${weakest.subjectId.toUpperCase()})` : ""),
        current.id,
      ),
    );
    seen.add(weakest.id);
    current = weakest;
  }

  const root = chain.length ? chain[chain.length - 1] : null;
  return {
    symptom,
    chain,
    root,
    isSymptomTheRoot: chain.length === 0,
    note: chain.length
      ? `Revising "${symptom.title}" would treat the symptom. The chain bottoms out at "${root!.title}".`
      : "Nothing upstream is meaningfully weaker — this concept itself is the gap, not a broken prerequisite.",
  };
}
