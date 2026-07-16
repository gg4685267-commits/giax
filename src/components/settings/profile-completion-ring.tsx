import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Profile completeness, as a ring.
 *
 * The percentage is NOT computed here — it comes from public.profile_completion()
 * in Postgres, so this component cannot drift from whatever other surfaces
 * report. It renders the number it was handed and names the fields still
 * missing; when nothing is missing it says so rather than inventing more work.
 */
export function ProfileCompletionRing({
  percent,
  missing,
}: {
  percent: number;
  missing: { label: string; href: string }[];
}) {
  const pct = Math.max(0, Math.min(100, Math.round(percent)));
  const R = 34;
  const C = 2 * Math.PI * R;
  const complete = pct >= 100;

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
      <div className="relative h-24 w-24 shrink-0">
        <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90" aria-hidden="true">
          <circle cx="40" cy="40" r={R} fill="none" strokeWidth="7" className="stroke-secondary" />
          <circle
            cx="40"
            cy="40"
            r={R}
            fill="none"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C - (pct / 100) * C}
            className={complete ? "stroke-emerald-500" : "stroke-primary"}
            style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.16,1,0.3,1)" }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="text-xl font-bold tabular-nums">{pct}%</span>
        </div>
        <span className="sr-only">Your profile is {pct} percent complete.</span>
      </div>

      <div className="min-w-0 flex-1">
        {complete ? (
          <p className="text-sm text-muted-foreground">
            Your profile is complete. Everything GIAx personalises against is filled in.
          </p>
        ) : (
          <>
            <p className="mb-2.5 text-sm text-muted-foreground">
              {missing.length === 1
                ? "One detail left — it sharpens what GIAx shows you."
                : `${missing.length} details left. Each one sharpens what GIAx shows you.`}
            </p>
            <ul className="flex flex-wrap gap-2">
              {missing.map((m) => (
                <li key={m.label}>
                  <Link
                    href={m.href}
                    className="inline-flex items-center gap-1 rounded-full border border-border/70 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {m.label}
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
