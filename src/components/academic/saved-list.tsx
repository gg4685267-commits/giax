"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bookmark, X } from "lucide-react";
import { toggleSavedItemAction } from "@/app/academic/data-actions";

export interface SavedItem {
  id: string;
  kind: string;
  ref_id: string;
  title: string | null;
  created_at: string;
}

const KIND_LABEL: Record<string, string> = {
  subject: "Subject",
  topic: "Topic",
  formula: "Formula",
  pyq: "PYQ",
  lab: "Lab",
};

export function SavedList({ items }: { items: SavedItem[] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function unsave(it: SavedItem) {
    startTransition(async () => {
      await toggleSavedItemAction(it.kind, it.ref_id, it.title ?? it.ref_id);
      router.refresh();
    });
  }

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border/60 p-10 text-center text-muted-foreground">
        <Bookmark className="mx-auto mb-3 h-8 w-8 opacity-50" />
        <p>Nothing saved yet. Bookmark topics, formulas and PYQs to find them here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2" aria-busy={pending}>
      {items.map((it) => (
        <div key={it.id} className="flex items-center gap-3 rounded-xl border border-border/60 bg-card/50 p-4">
          <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
            {KIND_LABEL[it.kind] ?? it.kind}
          </span>
          <p className="flex-1 truncate font-medium">{it.title ?? it.ref_id}</p>
          <button
            onClick={() => unsave(it)}
            aria-label="Remove bookmark"
            className="text-muted-foreground transition-colors hover:text-destructive"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
