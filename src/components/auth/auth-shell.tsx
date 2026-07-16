import type { ReactNode } from "react";
import Link from "next/link";
import { ShowcaseCarousel } from "@/components/auth/showcase-carousel";

/**
 * The signed-out surface: form on the left, showcase on the right.
 *
 * `.auth-scope` (see globals.css) redefines the theme tokens for this subtree
 * only. That is what keeps the violet confined to authentication — the signed-in
 * app keeps its own accent, and nothing outside this tree changes.
 *
 * On narrow screens the showcase is dropped rather than stacked: on a phone it
 * would push the form below the fold, and the form is the reason for the page.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  wide = false,
}: {
  /** Omit on /login, where <AuthHero/> is the page's heading instead. */
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  /** Widens the form column for the multi-step flow. */
  wide?: boolean;
}) {
  return (
    <div className="auth-scope relative min-h-screen w-full overflow-hidden">
      <div aria-hidden className="auth-grid pointer-events-none absolute inset-0 opacity-25" />
      <div
        aria-hidden
        className="auth-aurora pointer-events-none absolute -left-48 -top-48 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(closest-side, rgba(139,92,246,0.30), transparent)" }}
      />
      <div
        aria-hidden
        className="auth-aurora pointer-events-none absolute -bottom-56 right-[-10rem] h-[32rem] w-[32rem] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(closest-side, rgba(109,40,217,0.24), transparent)" }}
      />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1180px] grid-cols-1 gap-12 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-20 lg:px-10">
        {/* Left: identity + form */}
        <div className={`mx-auto w-full ${wide ? "max-w-lg" : "max-w-[26rem]"}`}>
          <Link
            href="/academic"
            className="mb-10 inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--auth-bg)]"
          >
            <span
              className="grid h-8 w-8 place-items-center rounded-lg text-[13px] font-bold text-white"
              style={{ background: "linear-gradient(135deg, #a78bfa, #7c3aed)" }}
            >
              G
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-white">
              GIA<span className="text-[var(--auth-violet-lit)]">X</span>
            </span>
          </Link>

          {title && (
            <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-white">{title}</h1>
          )}
          {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-[#a29db4]">{subtitle}</p>}

          <div className={title ? "mt-8" : ""}>{children}</div>

          {footer && <div className="mt-8 text-center text-sm text-[#a29db4]">{footer}</div>}
        </div>

        {/* Right: showcase. Hidden below lg — see the note above. */}
        <aside className="hidden lg:block">
          <div className="relative h-[30rem] overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] p-10 backdrop-blur-sm">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(167,139,250,0.5), transparent)" }}
            />
            <ShowcaseCarousel />
          </div>
        </aside>
      </div>
    </div>
  );
}

/**
 * The product statement, shown above the sign-in form. Separated from AuthShell
 * so the multi-step register flow can omit it — by step 3 the student has read
 * it and it becomes noise.
 */
export function AuthHero() {
  return (
    <div className="mb-8">
      <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight text-white">
        GIA<span className="text-[var(--auth-violet-lit)]">X</span>
      </h1>
      <p className="mt-1.5 text-[15px] font-medium text-[#c9c4d6]">
        Academic Intelligence Operating System
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-[#a29db4]">
        One secure workspace for your syllabus, your practice, and an honest read on how ready you actually are.
      </p>
    </div>
  );
}
