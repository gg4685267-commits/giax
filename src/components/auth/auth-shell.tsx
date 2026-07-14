import type { ReactNode } from "react";
import { GraduationCap, Sparkles, Target, BookOpen } from "lucide-react";

const FEATURES = [
  { icon: BookOpen, title: "RTU Sem-3, verbatim", desc: "Full syllabus, real PYQs, formulas, labs & viva — structured per unit." },
  { icon: Target, title: "Exam-Readiness AI", desc: "A trained model scores how ready you are and what to revise next." },
  { icon: Sparkles, title: "Mock tests & spaced repetition", desc: "SM-2 review, dynamic mastery, streaks and grade analytics." },
];

/**
 * Split-screen auth surface: a focused login/register card on the left, and a
 * calm, developer-portal style preview on the right. Fully responsive — the
 * preview drops below the card on small screens.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* subtle tech grid + accent glows */}
      <div aria-hidden className="auth-grid pointer-events-none absolute inset-0 opacity-[0.35]" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--primary) 30%, transparent), transparent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-[-6rem] h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklch, var(--primary) 22%, transparent), transparent)" }}
      />

      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-10 px-6 py-10 lg:grid-cols-2 lg:gap-16">
        {/* Left: auth card */}
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_28px_-6px_var(--primary)]">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              GIA<span className="text-primary">x</span>
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>

          <div className="mt-8 rounded-2xl border border-border/60 bg-card/60 p-6 shadow-xl backdrop-blur-md">
            {children}
          </div>

          {footer && <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>}
        </div>

        {/* Right: preview / featured content */}
        <aside className="hidden lg:block">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-3 py-1 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Your personal academic &amp; tech vault
            </span>
          </div>
          <div className="space-y-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group flex items-start gap-4 rounded-2xl border border-border/50 bg-card/40 p-5 backdrop-blur-md transition-all hover:border-primary/40 hover:bg-card/60"
              >
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
