"use client";

import * as React from "react";
import { ChevronsUpDown, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WorkspaceSwitcher() {
  const [open, setOpen] = React.useState(false);
  const value = "personal";

  return (
    <div className="flex items-center space-x-2">
      <Button
        variant="outline"
        role="combobox"
        aria-expanded={open}
        className="w-[200px] justify-between h-9"
        onClick={() => setOpen(!open)}
      >
        <div className="flex items-center gap-2">
          <Folder className="h-4 w-4" />
          <span className="truncate">{value === "personal" ? "Personal Workspace" : "University Workspace"}</span>
        </div>
        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
      </Button>
    </div>
  );
}
