import "server-only";
import { createClient } from "@/lib/supabase/server";

/**
 * GitHub panel data.
 *
 * Reads GitHub's PUBLIC REST API keyed by profiles.github_username and caches
 * the result in public.github_cache.
 *
 * Why public API and not the OAuth token: Supabase hands back provider_token
 * only at the OAuth exchange and never persists or refreshes it, so a
 * token-backed panel would silently rot on revoke/expiry and would mean storing
 * a live credential to read data that is public regardless.
 *
 * The cost of that choice, stated plainly rather than hidden: 60 requests/hour
 * per IP (shared on serverless), no private repositories, and no contribution
 * heatmap — the contributions calendar is GraphQL-only and needs auth. The
 * activity strip below is built from real public events, and is labelled as
 * public events rather than dressed up as a contributions graph.
 */

const TTL_MS = 60 * 60 * 1000; // one refresh per hour; well inside the 60/hr budget
const API = "https://api.github.com";

/** GitHub's own rule; also the guard that stops a handle reaching a URL. */
const HANDLE_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  url: string;
  pushedAt: string;
  isFork: boolean;
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  htmlUrl: string;
};

export type GitHubIntel = {
  profile: GitHubProfile;
  repos: GitHubRepo[];
  /** Bytes-weighted share per language across public repos. */
  languages: { name: string; count: number; percent: number }[];
  totals: { stars: number; forks: number; repos: number };
  /** Public push events per day, newest last. GitHub retains ~90 days. */
  activity: { date: string; count: number }[];
  fetchedAt: string;
  stale: boolean;
};

export type GitHubState =
  | { status: "no-username" }
  | { status: "error"; username: string; message: string }
  | { status: "ok"; data: GitHubIntel };

type RawUser = Record<string, unknown>;

async function gh(path: string): Promise<unknown> {
  const res = await fetch(`${API}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "GIAx",
    },
    // Cached in Postgres instead — Next's fetch cache would not survive a cold
    // start, which is exactly when the rate limit matters.
    cache: "no-store",
  });

  if (res.status === 404) throw new Error("NOT_FOUND");
  if (res.status === 403 || res.status === 429) {
    const remaining = res.headers.get("x-ratelimit-remaining");
    throw new Error(remaining === "0" ? "RATE_LIMITED" : "FORBIDDEN");
  }
  if (!res.ok) throw new Error(`HTTP_${res.status}`);
  return res.json();
}

function shapeProfile(u: RawUser): GitHubProfile {
  const s = (k: string) => (typeof u[k] === "string" && u[k] ? (u[k] as string) : null);
  const n = (k: string) => (typeof u[k] === "number" ? (u[k] as number) : 0);
  return {
    login: s("login") ?? "",
    name: s("name"),
    avatarUrl: s("avatar_url") ?? "",
    bio: s("bio"),
    company: s("company"),
    blog: s("blog"),
    location: s("location"),
    publicRepos: n("public_repos"),
    followers: n("followers"),
    following: n("following"),
    createdAt: s("created_at") ?? "",
    htmlUrl: s("html_url") ?? "",
  };
}

async function fetchFresh(username: string): Promise<GitHubIntel> {
  const [userRaw, reposRaw, eventsRaw] = await Promise.all([
    gh(`/users/${username}`),
    gh(`/users/${username}/repos?per_page=100&sort=pushed`),
    // Events can 404 for some accounts; an empty strip must not sink the panel.
    gh(`/users/${username}/events/public?per_page=100`).catch(() => []),
  ]);

  const profile = shapeProfile(userRaw as RawUser);

  const repoList = Array.isArray(reposRaw) ? (reposRaw as RawUser[]) : [];
  const repos: GitHubRepo[] = repoList.map((r) => ({
    name: String(r.name ?? ""),
    description: typeof r.description === "string" ? r.description : null,
    language: typeof r.language === "string" ? r.language : null,
    stars: typeof r.stargazers_count === "number" ? r.stargazers_count : 0,
    forks: typeof r.forks_count === "number" ? r.forks_count : 0,
    url: String(r.html_url ?? ""),
    pushedAt: String(r.pushed_at ?? ""),
    isFork: Boolean(r.fork),
  }));

  // Language share counts repositories, not bytes: the bytes endpoint costs one
  // request per repo, which would blow the whole hourly budget on a single load.
  // Forks are excluded — they describe someone else's choices, not yours.
  const counts = new Map<string, number>();
  for (const r of repos) {
    if (r.isFork || !r.language) continue;
    counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  }
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const languages = [...counts.entries()]
    .map(([name, count]) => ({ name, count, percent: total ? (count / total) * 100 : 0 }))
    .sort((a, b) => b.count - a.count);

  const byDay = new Map<string, number>();
  if (Array.isArray(eventsRaw)) {
    for (const e of eventsRaw as RawUser[]) {
      if (e.type !== "PushEvent") continue;
      const at = typeof e.created_at === "string" ? e.created_at.slice(0, 10) : null;
      if (!at) continue;
      const commits =
        typeof e.payload === "object" && e.payload && Array.isArray((e.payload as RawUser).commits)
          ? ((e.payload as RawUser).commits as unknown[]).length
          : 1;
      byDay.set(at, (byDay.get(at) ?? 0) + commits);
    }
  }
  const activity = [...byDay.entries()]
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return {
    profile,
    repos: repos.filter((r) => !r.isFork).sort((a, b) => b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt)),
    languages,
    totals: {
      stars: repos.reduce((a, r) => a + (r.isFork ? 0 : r.stars), 0),
      forks: repos.reduce((a, r) => a + (r.isFork ? 0 : r.forks), 0),
      repos: repos.filter((r) => !r.isFork).length,
    },
    activity,
    fetchedAt: new Date().toISOString(),
    stale: false,
  };
}

const friendly = (code: string, username: string) =>
  code === "NOT_FOUND"
    ? `GitHub has no user called “${username}”.`
    : code === "RATE_LIMITED"
      ? "GitHub's hourly rate limit is used up. This refreshes on the hour."
      : "GitHub could not be reached just now.";

/**
 * Returns the panel state for the signed-in student. Never throws: the panel is
 * a supporting surface and must not be able to take the page down.
 */
export async function getGitHubIntel(opts: { force?: boolean } = {}): Promise<GitHubState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "no-username" };

  const { data: profile } = await supabase
    .from("profiles")
    .select("github_username")
    .eq("id", user.id)
    .maybeSingle();

  const username = (profile?.github_username ?? "").trim();
  if (!username) return { status: "no-username" };
  if (!HANDLE_RE.test(username)) {
    return { status: "error", username, message: `“${username}” is not a valid GitHub username.` };
  }

  const { data: cached } = await supabase
    .from("github_cache")
    .select("payload, fetched_at, username, error")
    .eq("user_id", user.id)
    .maybeSingle();

  const fresh =
    cached &&
    cached.username === username &&
    Date.now() - new Date(cached.fetched_at).getTime() < TTL_MS;

  if (fresh && !opts.force) {
    if (cached.error) return { status: "error", username, message: cached.error };
    return { status: "ok", data: { ...(cached.payload as unknown as GitHubIntel), stale: false } };
  }

  try {
    const data = await fetchFresh(username);
    await supabase
      .from("github_cache")
      .upsert({ user_id: user.id, username, payload: data as never, fetched_at: new Date().toISOString(), error: null });
    return { status: "ok", data };
  } catch (e) {
    const message = friendly(e instanceof Error ? e.message : "", username);

    // Rather than show nothing when GitHub is rate-limited, serve the last good
    // payload and mark it stale so the UI can say how old it is.
    if (cached?.payload && cached.username === username && !cached.error) {
      return { status: "ok", data: { ...(cached.payload as unknown as GitHubIntel), stale: true } };
    }

    await supabase
      .from("github_cache")
      .upsert({ user_id: user.id, username, payload: {} as never, fetched_at: new Date().toISOString(), error: message });
    return { status: "error", username, message };
  }
}
