import Link from "next/link";
import { Globe, Network, Search, ExternalLink, ArrowUpRight, Layers } from "lucide-react";
import {
  getGraphStats,
  getDomains,
  getChildren,
  searchConcepts,
  getConceptDetail,
  type KgConcept,
} from "@/server/services/knowledge-graph";
import { PremiumCard } from "@/components/ui/premium-card";

export const metadata = { title: "Knowledge Universe · GIAx" };

const compact = (n: number) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `${(n / 1_000).toFixed(1)}k` : `${n}`;

const LEVEL_TONE: Record<string, string> = {
  domain: "bg-primary/15 text-primary",
  field: "bg-sky-500/15 text-sky-500",
  subfield: "bg-violet-500/15 text-violet-500",
  topic: "bg-emerald-500/15 text-emerald-500",
  discipline: "bg-amber-500/15 text-amber-500",
};

function ConceptCard({ c }: { c: KgConcept }) {
  return (
    <Link
      href={`/academic/universe?id=${encodeURIComponent(c.id)}`}
      className="group flex flex-col gap-2 rounded-xl border border-border/60 bg-card p-4 transition-all hover:border-primary/40"
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
            LEVEL_TONE[c.level] ?? "bg-secondary text-muted-foreground"
          }`}
        >
          {c.level}
        </span>
        {c.worksCount > 0 && (
          <span className="shrink-0 text-[10px] tabular-nums text-muted-foreground">
            {compact(c.worksCount)} works
          </span>
        )}
      </div>
      <p className="font-semibold leading-snug group-hover:text-primary">{c.name}</p>
      {c.description && <p className="line-clamp-2 text-xs text-muted-foreground">{c.description}</p>}
    </Link>
  );
}

export default async function UniversePage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; q?: string }>;
}) {
  const { id, q } = await searchParams;
  const stats = await getGraphStats();

  /* ---------------- concept detail ---------------- */
  if (id) {
    const detail = await getConceptDetail(id);
    if (!detail) {
      return (
        <div className="mx-auto max-w-5xl p-2">
          <p className="text-muted-foreground">
            Concept not found.{" "}
            <Link href="/academic/universe" className="text-primary hover:underline">
              Back to the Universe
            </Link>
          </p>
        </div>
      );
    }
    const { concept, parents, children, siblings } = detail;

    return (
      <div className="mx-auto max-w-5xl space-y-8 p-2">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link href="/academic/universe" className="transition-colors hover:text-primary">
            Knowledge Universe
          </Link>
          {parents.map((p) => (
            <span key={p.id} className="flex items-center gap-2">
              <span>/</span>
              <Link href={`/academic/universe?id=${encodeURIComponent(p.id)}`} className="hover:text-primary">
                {p.name}
              </Link>
            </span>
          ))}
        </div>

        <header className="space-y-3">
          <span
            className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
              LEVEL_TONE[concept.level] ?? "bg-secondary"
            }`}
          >
            {concept.level} · {concept.source}
          </span>
          <h1 className="text-4xl font-bold tracking-tight">{concept.name}</h1>
          {concept.description && <p className="max-w-3xl text-muted-foreground">{concept.description}</p>}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {concept.worksCount > 0 && (
              <span>
                <strong className="tabular-nums text-foreground">{compact(concept.worksCount)}</strong> research works
              </span>
            )}
            {concept.citedByCount > 0 && (
              <span>
                <strong className="tabular-nums text-foreground">{compact(concept.citedByCount)}</strong> citations
              </span>
            )}
            {concept.wikipediaUrl && (
              <a
                href={concept.wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                Wikipedia <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {concept.wikidataId && (
              <a
                href={`https://www.wikidata.org/wiki/${concept.wikidataId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-primary hover:underline"
              >
                Wikidata <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </header>

        {concept.keywords && concept.keywords.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {concept.keywords.slice(0, 12).map((k) => (
              <span key={k} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground">
                {k}
              </span>
            ))}
          </div>
        )}

        {children.length > 0 && (
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Layers className="h-5 w-5" /> Narrows into ({children.length})
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {children.map((c) => (
                <ConceptCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        )}

        {siblings.length > 0 && (
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <Network className="h-5 w-5" /> Neighbouring fields
            </h2>
            <p className="text-sm text-muted-foreground">
              Concepts sharing a parent — where interdisciplinary links actually live.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {siblings.map((c) => (
                <ConceptCard key={c.id} c={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  /* ---------------- search ---------------- */
  if (q) {
    const results = await searchConcepts(q, 36);
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-2">
        <Link href="/academic/universe" className="text-sm text-muted-foreground hover:text-primary">
          ← Knowledge Universe
        </Link>
        <h1 className="text-3xl font-bold tracking-tight">
          {results.length} result{results.length === 1 ? "" : "s"} for &ldquo;{q}&rdquo;
        </h1>
        <form action="/academic/universe" className="flex gap-2">
          <input
            name="q"
            defaultValue={q}
            className="w-full max-w-md rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
          <button className="rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground">
            Search
          </button>
        </form>
        {results.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border/60 p-8 text-center text-muted-foreground">
            Nothing matched. Try a broader term — the graph indexes {compact(stats.concepts)} concepts.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <ConceptCard key={c.id} c={c} />
            ))}
          </div>
        )}
      </div>
    );
  }

  /* ---------------- root ---------------- */
  const domains = await getDomains();
  const domainChildren = await Promise.all(domains.map((d) => getChildren(d.id, 8)));

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-2">
      <header className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
          <Globe className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Knowledge Universe</h1>
          <p className="mt-1 text-muted-foreground">A real, ingested map of academic knowledge — not notes.</p>
        </div>
        <Link 
          href="/academic/universe-3d" 
          className="ml-auto flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <Network className="h-4 w-4" /> Open 3D Map
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Concepts", value: compact(stats.concepts) },
          { label: "Relationships", value: compact(stats.edges) },
          {
            label: "Disciplines (Wikidata)",
            value: compact(stats.bySource.find((s) => s.source === "wikidata")?.count ?? 0),
          },
          {
            label: "Research topics (OpenAlex)",
            value: compact(stats.byLevel.find((l) => l.level === "topic")?.count ?? 0),
          },
        ].map((s) => (
          <PremiumCard key={s.label} className="space-y-1">
            <p className="text-3xl font-bold tabular-nums">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </PremiumCard>
        ))}
      </div>

      <PremiumCard className="space-y-3">
        <form action="/academic/universe" className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              name="q"
              placeholder="Search the graph — graph theory, cryptography, neural networks…"
              className="w-full rounded-lg border border-border/70 bg-background py-2.5 pl-9 pr-3 text-sm outline-none focus:border-primary"
            />
          </div>
          <button className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110">
            Search
          </button>
        </form>
        <p className="text-xs text-muted-foreground">
          Ingested from OpenAlex (topic hierarchy with real publication volumes) and Wikidata (academic-discipline
          taxonomy). Every concept carries a real description and links back to its source.
        </p>
      </PremiumCard>

      <section className="space-y-6">
        <h2 className="flex items-center gap-2 text-lg font-semibold">
          <Network className="h-5 w-5" /> The four domains of knowledge
        </h2>
        {domains.map((d, i) => (
          <div key={d.id} className="space-y-3">
            <div className="flex items-baseline justify-between gap-3">
              <Link href={`/academic/universe?id=${encodeURIComponent(d.id)}`} className="group flex items-center gap-2">
                <h3 className="text-xl font-bold group-hover:text-primary">{d.name}</h3>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </Link>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {compact(d.worksCount)} works
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {domainChildren[i].map((c) => (
                <ConceptCard key={c.id} c={c} />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
