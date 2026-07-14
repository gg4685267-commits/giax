"use client";

import * as React from "react";
import { FileText, Briefcase, BookOpen, User, Settings, Beaker, FunctionSquare, LayoutTemplate, MessageSquare, Award } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

export function GlobalSearch() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-flex h-9 w-full items-center justify-start rounded-md border border-input bg-transparent px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 sm:pr-12 md:w-64 lg:w-80 relative"
      >
        <span className="hidden lg:inline-flex text-muted-foreground">Search AI OS...</span>
        <span className="inline-flex lg:hidden text-muted-foreground">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex text-muted-foreground">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Platform Tools">
            <CommandItem onSelect={() => runCommand(() => router.push('/resume'))}>
              <FileText className="mr-2 h-4 w-4" />
              <span>Resume Analyzer</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/interview'))}>
              <User className="mr-2 h-4 w-4" />
              <span>AI Mock Interview</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/learning/hub'))}>
              <BookOpen className="mr-2 h-4 w-4" />
              <span>Learning Hub</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/learning/achievements'))}>
              <Award className="mr-2 h-4 w-4" />
              <span>Achievements</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/career/jobs/tracker'))}>
              <Briefcase className="mr-2 h-4 w-4" />
              <span>Job Tracker</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/career/portfolio'))}>
              <LayoutTemplate className="mr-2 h-4 w-4" />
              <span>Portfolio Builder</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Academic Resources">
            <CommandItem onSelect={() => runCommand(() => router.push('/academic/resources/pyq'))}>
              <FileText className="mr-2 h-4 w-4" />
              <span>PYQ Explorer</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/academic/resources/formulas'))}>
              <FunctionSquare className="mr-2 h-4 w-4" />
              <span>Formula Repository</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/academic/resources/labs'))}>
              <Beaker className="mr-2 h-4 w-4" />
              <span>Lab Explorer</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => router.push('/academic/resources/viva'))}>
              <MessageSquare className="mr-2 h-4 w-4" />
              <span>Viva Module</span>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => runCommand(() => router.push('/settings'))}>
              <Settings className="mr-2 h-4 w-4" />
              <span>System Settings</span>
              <CommandShortcut>⌘S</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
