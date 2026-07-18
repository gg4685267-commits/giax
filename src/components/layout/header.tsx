"use client";

import { ThemeSwitcher } from "./theme-switcher";
import { GlobalSearch } from "../global-search";
import { Notifications } from "../notifications";
import { UserMenu } from "./user-menu";

/**
 * Top app bar — z-float (30) per the z-index hierarchy.
 * Sits above cards/panels (z-card 20) but below modals (z-modal 40).
 * Height: var(--header-height, 64px).
 *
 * The header spans the full main column (sidebar already offsets it via
 * .main-offset on the parent div in AppChrome).
 */
export function Header() {
  return (
    <header
      className="sticky top-0 flex w-full items-center justify-between border-b border-border/60 bg-background/95 backdrop-blur-sm px-6"
      style={{
        height: "var(--header-height, 64px)",
        zIndex: "var(--z-float, 30)",
      }}
    >
      {/* Left: search */}
      <div className="flex flex-1 items-center gap-4">
        <GlobalSearch />
      </div>

      {/* Right: controls */}
      <div className="flex items-center" style={{ gap: "var(--space-xs, 4px)" }}>
        <ThemeSwitcher />
        <Notifications />
        <div
          className="flex items-center border-l border-border"
          style={{ gap: "var(--space-xs, 4px)", paddingLeft: "var(--space-md, 16px)", marginLeft: "var(--space-sm, 8px)" }}
        >
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
