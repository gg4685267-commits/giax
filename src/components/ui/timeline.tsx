import * as React from "react";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  title: string;
  description?: string;
  date?: string;
  isActive?: boolean;
  icon?: React.ReactNode;
}

export function Timeline({ items, className }: { items: TimelineItemProps[], className?: string }) {
  return (
    <div className={cn("relative space-y-4 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-muted-foreground/20 before:to-transparent", className)}>
      {items.map((item, index) => (
        <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          <div className="flex items-center justify-center w-10 h-10 rounded-full border border-background bg-muted text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
            {item.icon || (
              <div className={cn("w-2 h-2 rounded-full", item.isActive ? "bg-primary" : "bg-muted-foreground/30")} />
            )}
          </div>
          <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border bg-card shadow-sm">
            <div className="flex items-center justify-between space-x-2 mb-1">
              <div className="font-bold text-foreground">{item.title}</div>
              {item.date && <time className="font-mono text-xs font-medium text-primary">{item.date}</time>}
            </div>
            {item.description && <div className="text-sm text-muted-foreground">{item.description}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
