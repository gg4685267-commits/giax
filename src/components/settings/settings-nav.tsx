"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  User, Bell, Palette, Shield, GraduationCap, Globe, Link2, Database, Activity,
} from "lucide-react";

const GROUPS: { heading: string; items: { name: string; href: string; icon: typeof User }[] }[] = [
  {
    heading: "Account",
    items: [
      { name: "Profile", href: "/settings/profile", icon: User },
      { name: "Security", href: "/settings/security", icon: Shield },
      { name: "Connections", href: "/settings/connections", icon: Link2 },
    ],
  },
  {
    heading: "Preferences",
    items: [
      { name: "General", href: "/settings/general", icon: Globe },
      { name: "Appearance", href: "/settings/appearance", icon: Palette },
      { name: "Study", href: "/settings/study", icon: GraduationCap },
      { name: "Notifications", href: "/settings/notifications", icon: Bell },
    ],
  },
  {
    heading: "Data",
    items: [
      { name: "Activity", href: "/settings/activity", icon: Activity },
      { name: "Data & Privacy", href: "/settings/data", icon: Database },
    ],
  },
];

export function SettingsNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-5">
      {GROUPS.map((group) => (
        <div key={group.heading} className="space-y-1">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">
            {group.heading}
          </p>
          {group.items.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
