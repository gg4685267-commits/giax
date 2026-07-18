"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { SidebarProvider } from "./sidebar-context";

const AUTH_ROUTE = /^\/(login|register|forgot-password|reset-password|auth|error)(\/|$)/;

/**
 * Decides whether to render the full app shell (sidebar + header + floating
 * widgets) or a bare full-screen surface. Auth/landing routes render bare so
 * the login experience is clean and full-bleed; everything else gets the shell.
 *
 * Layout grid spec:
 *   - Sidebar:       260px fixed (collapses to 72px icon rail)
 *   - Main column:   flex-1, offset by sidebar width via .main-offset CSS class
 *   - Header:        z-float (30), full width of the main column, sticky top-0
 *   - Main content:  p-lg (24px) padding, max-width 1400px centred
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
    // SidebarProvider must wrap both the sidebar (which toggles state)
    // and AppChrome's main column (which reads --sidebar-current-width from the
    // CSS var set by SidebarContext's useEffect on <html>).
    <SidebarProvider>
      {sidebar}

      {/*
       * Main column — full height, flex column so the header is sticky
       * and the <main> scrolls independently.
       *
       * .main-offset reads --sidebar-current-width (set on <html> by
       * SidebarContext) and applies it as padding-left with a CSS transition
       * that matches the sidebar's own transition (280ms ease).
       *
       * On small screens (<md) the sidebar is hidden so we zero the offset.
       */}
      <div className="flex w-full flex-col min-h-screen md:main-offset">
        {header}

        {/*
         * Page content area.
         * - overflow-auto: allows page-level scrolling without sidebar scroll
         * - p-lg: 24px padding (matches grid gutter)
         * - flex-1: fills all remaining height below the header
         */}
        <main className="flex-1 overflow-auto" style={{ padding: "var(--space-lg, 24px)" }}>
          {children}
        </main>
      </div>

      {extras}
    </SidebarProvider>
  );
}
