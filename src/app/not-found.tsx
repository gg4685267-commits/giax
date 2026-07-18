import Link from "next/link";

export const metadata = { title: "Lost in the Void · GIAx" };

/**
 * 404 — "Lost in the Void".
 *
 * Self-contained: the `.void-scope` styling depends on no theme token, so it
 * reads correctly in light or dark and needs no external asset. Rendered inside
 * the app chrome, so the sidebar/nav stay available — the student is never
 * stranded.
 */
export default function NotFound() {
  return (
    <div className="void-scope">
      <div className="void-stars" aria-hidden />
      <div className="void-orb" aria-hidden />
      <div className="void-content">
        <p className="void-code">404</p>
        <h1 className="void-title">Lost in the Void</h1>
        <p className="void-sub">
          This page drifted somewhere the map doesn&rsquo;t reach — a broken link, a moved page, or a typo in the
          address.
        </p>
        <div className="void-actions">
          <Link href="/academic" className="void-btn">
            Beam me back
          </Link>
          <Link href="/academic/syllabus" className="void-btn-ghost">
            Open the syllabus
          </Link>
        </div>
      </div>
    </div>
  );
}
