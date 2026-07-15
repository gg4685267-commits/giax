"use client";

import { ThemeSwitcher } from "./theme-switcher";
import { GlobalSearch } from "../global-search";
import { Notifications } from "../notifications";
import { UserMenu } from "./user-menu";

export function Header() {

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b bg-background px-6">
      <div className="flex flex-1 items-center gap-4">
        <GlobalSearch />
      </div>
      <div className="flex items-center gap-2">
        <ThemeSwitcher />
        <Notifications />
        <div className="flex items-center gap-2 pl-3 border-l border-border ml-2">
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
