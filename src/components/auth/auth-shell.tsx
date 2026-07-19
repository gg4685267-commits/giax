"use client";

import { useCallback, type ReactNode } from "react";
import Link from "next/link";
import { ShowcaseCarousel } from "@/components/auth/showcase-carousel";
import { NeuralMesh } from "@/components/auth/neural-mesh";

/**
 * The signed-out surface — the "Neural Gateway": a living synapse mesh behind a
 * glass card that tilts subtly toward the cursor.
 *
 * `.auth-scope` (see globals.css) redefines the theme tokens for this subtree
 * only. That is what keeps the violet confined to authentication — the signed-in
 * app keeps its own accent, and nothing outside this tree changes.
 *
 * The root captures the pointer and writes it to CSS vars: --nx/--ny light up
 * the mesh, --tx/--ty tilt the form. Both are gated on reduced-motion (a tilt
 * that snaps to the cursor is still motion), so those users get a still page.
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
  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--nx", `${px * 100}%`);
    el.style.setProperty("--ny", `${py * 100}%`);
    // Max ±3.2deg of tilt; rotateY follows x, rotateX opposes y.
    el.style.setProperty("--tx", `${(px - 0.5) * 6.4}deg`);
    el.style.setProperty("--ty", `${-(py - 0.5) * 6.4}deg`);
  }, []);

  return (
    <div onMouseMove={onMove} className="auth-scope relative min-h-screen w-full overflow-hidden">
      <NeuralMesh />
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
        {/* Left: identity + form — the "Cognitive Monolith", tilting to the cursor */}
        <div className={`auth-tilt relative mx-auto w-full ${wide ? "max-w-lg" : "max-w-[26rem]"} rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-3xl shadow-[0_16px_64px_rgba(0,0,0,0.6),0_1px_1px_rgba(255,255,255,0.1)_inset]`}>
          <Link
            href="/academic"
            className="mb-10 inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--auth-bg)]"
          >
            <span
              className="grid h-8 w-8 place-items-center rounded-lg text-[13px] font-bold text-white"
              style={{ background: "linear-gradient(135deg, #F5A623, #E74C3C)" }}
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
      <h1 className="text-[32px] font-semibold leading-[1.15] tracking-tight text-[#F7F7F7]" style={{ fontFamily: "var(--font-sans)" }}>
        GIA<span className="text-[var(--auth-violet-lit)]">X</span>
      </h1>
      <p className="mt-1.5 text-body font-medium text-[#c9c4d6]">
        Your Second Brain for Academics
      </p>
      <p className="mt-3 text-body text-[#a29db4]">
        One secure workspace for your syllabus, your practice, and an honest read on how ready you actually are.
      </p>
    </div>
  );
}
