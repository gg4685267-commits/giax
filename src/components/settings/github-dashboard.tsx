import Link from "next/link";
import { Star, GitFork, Users, BookMarked, ExternalLink, AlertCircle, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import type { GitHubState } from "@/server/services/github-intel";

/** lucide-react dropped its brand icons, so the mark is drawn here. */
const GithubMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-1.87c-3.06.67-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.61-1.22-1.61-1-.68.08-.67.08-.67 1.1.08 1.68 1.13 1.68 1.13.98 1.68 2.57 1.2 3.2.92.1-.71.38-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.51.22 2.63.11 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.58 5.15-5.03 5.42.4.34.75 1.01.75 2.04v3.03c0 .3.2.64.76.53A11 11 0 0 0 12 1Z" />
  </svg>
);

/**
 * The GitHub panel.
 *
 * Renders only what GitHub actually returned. An account with no public repos
 * shows zero repos and says so — it does not borrow numbers from anywhere or
 * fill the space with a sample project.
 */

// A colour per language, matching GitHub's own so the bar reads the way the
// student expects. Anything unlisted falls back to neutral rather than being
// assigned a colour that implies a language we do not know.
const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Java: "#b07219",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Go: "#00ADD8",
  Rust: "#dea584",
  Kotlin: "#A97BFF",
  Swift: "#F05138",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Shell: "#89e051",
  Dart: "#00B4AB",
  R: "#198CE7",
  Jupyter: "#DA5B0B",
  "Jupyter Notebook": "#DA5B0B",
};
const colorFor = (l: string) => LANG_COLOR[l] ?? "#8b949e";

const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));

function relative(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.round(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
}

function Shell({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle className="flex items-center gap-2">
            <GithubMark className="h-4 w-4" />
            GitHub
          </CardTitle>
          <CardDescription>Your public GitHub activity, pulled straight from GitHub.</CardDescription>
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function GitHubDashboard({ state }: { state: GitHubState }) {
  if (state.status === "no-username") {
    return (
      <Shell>
        <div className="rounded-xl border border-dashed border-border/60 p-8 text-center">
          <GithubMark className="mx-auto mb-3 h-7 w-7 opacity-40" />
          <p className="text-sm text-muted-foreground">
            No GitHub account linked yet. Sign in with GitHub, or add your username under{" "}
            <Link href="/settings/profile" className="font-medium text-primary hover:underline">
              Profile
            </Link>
            , and your real repositories and activity appear here.
          </p>
        </div>
      </Shell>
    );
  }

  if (state.status === "error") {
    return (
      <Shell>
        <p className="flex items-start gap-2 rounded-xl border border-dashed border-border/60 p-6 text-sm text-muted-foreground">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
          <span>{state.message}</span>
        </p>
      </Shell>
    );
  }

  const { profile: p, repos, languages, totals, activity, fetchedAt, stale } = state.data;
  const topRepos = repos.slice(0, 6);
  const maxDay = activity.reduce((a, d) => Math.max(a, d.count), 0);

  const stats = [
    { label: "Repositories", value: fmt(totals.repos), icon: BookMarked },
    { label: "Stars earned", value: fmt(totals.stars), icon: Star },
    { label: "Forks", value: fmt(totals.forks), icon: GitFork },
    { label: "Followers", value: fmt(p.followers), icon: Users },
  ];

  return (
    <Shell
      action={
        <span className="flex items-center gap-1.5 whitespace-nowrap text-[11px] text-muted-foreground">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {stale ? "GitHub unreachable — showing last fetch" : `updated ${relative(fetchedAt)}`}
        </span>
      }
    >
      <div className="space-y-6">
        {/* identity */}
        <div className="flex items-start gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element -- avatars.githubusercontent.com is not in next.config images; a plain img avoids widening the remote-image allowlist for one 48px avatar. */}
          <img
            src={p.avatarUrl}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-full border border-border/60"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <h3 className="font-semibold">{p.name ?? p.login}</h3>
              <a
                href={p.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                @{p.login}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
            {p.bio && <p className="mt-1 text-sm text-muted-foreground">{p.bio}</p>}
            <p className="mt-1 text-xs text-muted-foreground">
              {[p.company, p.location, `joined ${new Date(p.createdAt).getFullYear()}`]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
        </div>

        {/* stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border/60 p-3">
              <div className="mb-1 flex items-center gap-1.5 text-muted-foreground">
                <s.icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="text-[11px]">{s.label}</span>
              </div>
              <p className="text-xl font-bold tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        {/* languages */}
        {languages.length > 0 ? (
          <section>
            <h4 className="mb-2 text-sm font-semibold">Languages you actually write</h4>
            <p className="mb-2.5 text-xs text-muted-foreground">
              Share of your public, non-forked repositories by primary language.
            </p>
            <div className="mb-2.5 flex h-2 overflow-hidden rounded-full bg-secondary">
              {languages.map((l) => (
                <span
                  key={l.name}
                  style={{ width: `${l.percent}%`, background: colorFor(l.name) }}
                  title={`${l.name} — ${l.count} repo${l.count === 1 ? "" : "s"}`}
                />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
              {languages.slice(0, 8).map((l) => (
                <li key={l.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full" style={{ background: colorFor(l.name) }} />
                  {l.name}
                  <span className="tabular-nums opacity-60">{l.percent.toFixed(0)}%</span>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="text-xs text-muted-foreground">
            No language data — none of your public repositories have a detected primary language yet.
          </p>
        )}

        {/* activity */}
        <section>
          <h4 className="mb-1 text-sm font-semibold">Recent push activity</h4>
          <p className="mb-2.5 text-xs text-muted-foreground">
            Commits per day from your public push events. This is GitHub&rsquo;s public event feed (roughly the
            last 90 days), not the contributions calendar — that one needs a GitHub token and private access.
          </p>
          {activity.length > 0 ? (
            <div className="flex items-end gap-[3px]" style={{ height: 48 }}>
              {activity.map((d) => (
                <span
                  key={d.date}
                  title={`${d.date} — ${d.count} commit${d.count === 1 ? "" : "s"}`}
                  className="flex-1 rounded-sm bg-primary/70"
                  style={{ height: `${maxDay ? Math.max(8, (d.count / maxDay) * 100) : 0}%` }}
                />
              ))}
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-border/60 p-4 text-xs text-muted-foreground">
              No public push events in GitHub&rsquo;s retention window.
            </p>
          )}
        </section>

        {/* repos */}
        <section>
          <h4 className="mb-2.5 text-sm font-semibold">
            Top repositories{repos.length > topRepos.length && (
              <span className="ml-1.5 font-normal text-muted-foreground">
                showing {topRepos.length} of {repos.length}
              </span>
            )}
          </h4>
          {topRepos.length > 0 ? (
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {topRepos.map((r) => (
                <li key={r.name}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-xl border border-border/60 p-3.5 transition-colors hover:border-primary/50"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="truncate text-sm font-medium text-primary">{r.name}</span>
                      {r.stars > 0 && (
                        <span className="flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
                          <Star className="h-3 w-3" aria-hidden="true" />
                          {fmt(r.stars)}
                        </span>
                      )}
                    </div>
                    {r.description && (
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.description}</p>
                    )}
                    {r.language && (
                      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span className="h-2 w-2 rounded-full" style={{ background: colorFor(r.language) }} />
                        {r.language}
                      </p>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-xl border border-dashed border-border/60 p-4 text-xs text-muted-foreground">
              This account has no public repositories yet.
            </p>
          )}
        </section>
      </div>
    </Shell>
  );
}
