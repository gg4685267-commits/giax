"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Compass,
  Video,
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
  Briefcase,
  Settings,
  GraduationCap,
  TrendingUp,
  Sparkles,
  ClipboardCheck,
  Award,
  Trophy,
  Orbit,
  Timer,
  Target,
  Bookmark,
  History,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { WorkspaceSwitcher } from "./workspace-switcher";

interface NavItem {
  name: string;
  href: string;
  icon: LucideIcon;
}

/** Features grouped into selectable sections so they're easy to scan and pick. */
const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Learn",
    items: [
      { name: "Academic OS", href: "/academic", icon: GraduationCap },
      { name: "Knowledge Universe", href: "/academic/universe", icon: Orbit },
      { name: "RTU Syllabus", href: "/academic/syllabus", icon: BookOpenCheck },
      { name: "Study Plan", href: "/academic/study-plan", icon: BookOpen },
    ],
  },
  {
    label: "Practice",
    items: [
      { name: "Mock Tests", href: "/academic/mock-tests", icon: BrainCircuit },
      { name: "Quiz History", href: "/academic/quiz-history", icon: History },
      { name: "Readiness AI", href: "/academic/intelligence", icon: Sparkles },
    ],
  },
  {
    label: "Study",
    items: [
      { name: "Study Log", href: "/academic/study-log", icon: Timer },
      { name: "Goals", href: "/academic/goals", icon: Target },
      { name: "Saved", href: "/academic/saved", icon: Bookmark },
    ],
  },
  {
    label: "Track",
    items: [
      { name: "Grades & GPA", href: "/academic/grades", icon: Award },
      { name: "Attendance", href: "/academic/attendance", icon: ClipboardCheck },
      { name: "Achievements", href: "/academic/achievements", icon: Trophy },
      { name: "Analytics", href: "/analytics", icon: TrendingUp },
    ],
  },
  {
    label: "Career",
    items: [
      { name: "Career Hub", href: "/career", icon: Compass },
      { name: "Resume Builder", href: "/resume", icon: FileText },
      { name: "Interview Prep", href: "/interview", icon: Video },
      { name: "Job Tracker", href: "/jobs", icon: Briefcase },
    ],
  },
];

function NavRow({ item, active }: { item: NavItem; active: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "group relative flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-accent text-primary"
          : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
      )}
    >
      {active && <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" aria-hidden="true" />}
      <item.icon
        className={cn(
          "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
          active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
        )}
        aria-hidden="true"
      />
      <span className="truncate">{item.name}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col border-r border-border/60 bg-card/70 px-4 py-6 backdrop-blur-xl md:flex">
      <div className="mb-6 flex items-center px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
          <GraduationCap className="h-6 w-6" />
        </div>
        <span className="ml-3 text-xl font-bold tracking-tight">GIAx OS</span>
      </div>

      <div className="mb-5 px-2">
        <WorkspaceSwitcher />
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto pr-1">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
              {group.label}
            </p>
            {group.items.map((item) => (
              <NavRow key={item.href} item={item} active={pathname === item.href} />
            ))}
          </div>
        ))}
      </nav>

      <div className="mt-auto border-t border-border/50 pt-4">
        <NavRow item={{ name: "Settings", href: "/settings", icon: Settings }} active={pathname === "/settings"} />
      </div>
    </aside>
  );
}
