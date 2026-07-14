"use client";

import { ThemeSwitcher } from "./theme-switcher";
import { GlobalSearch } from "../global-search";
import { Notifications } from "../notifications";

export function Header() {

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background/80 px-6 backdrop-blur-md">
      <div className="flex flex-1 items-center gap-4">
        <GlobalSearch />
      </div>
      <div className="flex items-center gap-2">
        <ThemeSwitcher />
        <Notifications />
        <div className="flex items-center gap-2 pl-3 border-l border-border ml-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
            title="Gautam"
            aria-label="Gautam"
          >
            G
          </div>
          <span className="hidden text-sm font-medium sm:inline">Gautam</span>
        </div>
      </div>
    </header>
  );
}
