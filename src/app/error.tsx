"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

/**
 * Runtime error boundary — "Neural Overload".
 *
 * `error.tsx` must be a client component and receives `reset()` to retry the
 * failed segment without a full reload. The digest is shown (small, monospace)
 * so a real error can be matched to server logs — vague "something went wrong"
 * helps no one debug.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="void-scope">
      <div className="void-stars" aria-hidden />
      <div className="void-orb" aria-hidden />
      <div className="void-content">
        <p className="void-code">500</p>
        <h1 className="void-title">Neural Overload</h1>
        <p className="void-sub">
          Something short-circuited on our side. This is our fault, not yours — try again, and if it keeps happening,
          the reference below helps us trace it.
        </p>
        <div className="void-actions">
          <button type="button" onClick={reset} className="void-btn">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </button>
          <Link href="/academic" className="void-btn-ghost">
            Back to safety
          </Link>
        </div>
        {error.digest && <p className="void-digest">Reference: {error.digest}</p>}
      </div>
    </div>
  );
}
