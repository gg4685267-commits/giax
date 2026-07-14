"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const AUTH_ROUTE = /^\/(login|register|forgot-password|reset-password|auth|error)(\/|$)/;

/**
 * Decides whether to render the full app shell (sidebar + header + floating
 * widgets) or a bare full-screen surface. Auth/landing routes render bare so
 * the login experience is clean and full-bleed; everything else gets the shell.
 */
export function AppChrome({
  children,
  sidebar,
  header,
  extras,
}: {
  children: ReactNode;
  sidebar: ReactNode;
  header: ReactNode;
  extras: ReactNode;
}) {
  const pathname = usePathname();

  if (AUTH_ROUTE.test(pathname)) {
    return <>{children}</>;
  }

  return (
    <>
      {sidebar}
      <div className="flex w-full flex-col md:pl-64 min-h-screen">
        {header}
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
      {extras}
    </>
  );
}
