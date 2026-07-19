"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  BookOpenCheck,
  BrainCircuit,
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
  PanelLeftClose,
  PanelLeftOpen,
  Zap,
  FileText,
  MessageSquareText,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { WorkspaceSwitcher } from "./workspace-switcher";
import { useSidebar } from "./sidebar-context";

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
      { name: "Academic OS",        href: "/academic",               icon: GraduationCap },
      { name: "Knowledge Universe", href: "/academic/universe",      icon: Orbit },
      { name: "RTU Syllabus",       href: "/academic/syllabus",      icon: BookOpenCheck },
      { name: "Study Plan",         href: "/academic/study-plan",    icon: BookOpen },
    ],
  },
  {
    label: "Practice",
    items: [
      { name: "Mock Tests",         href: "/academic/mock-tests",    icon: BrainCircuit },
      { name: "Quiz History",       href: "/academic/quiz-history",  icon: History },
      { name: "Exam Oracle",       href: "/academic/intelligence",  icon: Sparkles },
    ],
  },
  {
    label: "You",
    items: [
      { name: "Study Log",          href: "/academic/study-log",     icon: Timer },
      { name: "Goals",              href: "/academic/goals",         icon: Target },
      { name: "Saved",              href: "/academic/saved",         icon: Bookmark },
      { name: "Settings",           href: "/settings",               icon: Settings },
    ],
  },
];

// ─── Nav row (used in both expanded + collapsed states) ───────────────────────

function NavRow({
  item,
  active,
  collapsed,
}: {
  item: NavItem;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link
      href={item.href}
      title={collapsed ? item.name : undefined}
      aria-label={item.name}
      className={cn(
        // Base: flex row, smooth transitions
        "group relative flex items-center transition-all duration-150 rounded-r-lg",
        "outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-amber)]",
        // Spacing adapts: icon-only vs full row
        collapsed ? "justify-center px-0 py-2.5 mx-auto w-10 border-l-0 rounded-lg" : "px-3 py-2 gap-3 border-l-[3px]",
        // Active vs idle colours
        active
          ? "bg-[rgba(245,166,35,0.08)] text-[#F7F7F7] font-semibold border-[#F5A623]"
          : "text-muted-foreground border-transparent hover:bg-[rgba(255,255,255,0.04)] hover:scale-[1.02] hover:text-[#F7F7F7]",
      )}
    >
      <item.icon 
        className={cn("shrink-0", collapsed ? "h-5 w-5" : "h-4 w-4", active ? "text-[#F5A623]" : "")} 
        fill={active ? "currentColor" : "none"}
      />
      
      {/* Label — hidden when collapsed */}
      {!collapsed && (
        <span className="truncate text-body leading-none">{item.name}</span>
      )}

      {/* Collapsed tooltip — appears to the right of the icon rail */}
      {collapsed && (
        <span
          className={cn(
            "pointer-events-none absolute left-full ml-3 whitespace-nowrap",
            "rounded-md border border-border bg-popover px-2.5 py-1.5",
            "text-caption text-foreground shadow-lg",
            "opacity-0 scale-95 transition-all duration-150",
            "group-hover:opacity-100 group-hover:scale-100",
          )}
          aria-hidden="true"
        >
          {item.name}
          {/* Arrow pointing left */}
          <span className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-border" />
        </span>
      )}
    </Link>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebar();

  return (
    <motion.aside
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      transition={{ delay: 0.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "fixed left-4 top-4 bottom-4 hidden h-[calc(100vh-2rem)] flex-col",
        "border border-[rgba(255,255,255,0.08)] bg-sidebar/70 backdrop-blur-2xl rounded-3xl",
        "shadow-[0_8px_32px_rgba(0,0,0,0.5),0_1px_1px_rgba(255,255,255,0.05)_inset]",
        "z-[40]",
        "sidebar-rail",
        "py-6",
        collapsed ? "items-center px-2" : "px-4",
        "md:flex",
      )}
    >
      <div
        className={cn(
          "mb-6 flex items-center",
          collapsed ? "justify-center" : "px-2",
        )}
      >
        <div
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm"
          style={{ boxShadow: "0 0 20px rgba(245,166,35,0.3)" }}
        >
          <GraduationCap className="h-5 w-5" />
        </div>

        {!collapsed && (
          <div className="ml-3 overflow-hidden">
            <span className="block text-[15px] font-bold leading-none tracking-tight text-[#F7F7F7]">
              GIA<span className="text-primary">x</span>
            </span>
            <span className="block text-caption text-muted-foreground mt-0.5">
              Academic OS
            </span>
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="mb-5 px-2">
          <WorkspaceSwitcher />
        </div>
      )}

      <motion.nav 
        className="flex-1 space-y-5 overflow-y-auto overflow-x-visible" 
        aria-label="Main navigation"
        variants={{
          hidden: { opacity: 0 },
          show: {
            opacity: 1,
            transition: { staggerChildren: 0.03, delayChildren: 0.3 }
          }
        }}
        initial="hidden"
        animate="show"
      >
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-0.5">
            {!collapsed && (
              <motion.p variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }} className="px-3 pb-1.5 text-section-header">
                {group.label}
              </motion.p>
            )}
            {collapsed && <div className="pb-1 pt-3 flex justify-center"><span className="block h-px w-5 bg-border/60" /></div>}

            {group.items.map((item) => (
              <motion.div key={item.href} variants={{ hidden: { opacity: 0, x: -10 }, show: { opacity: 1, x: 0 } }}>
                <NavRow
                  item={item}
                  active={pathname === item.href}
                  collapsed={collapsed}
                />
              </motion.div>
            ))}
          </div>
        ))}
      </motion.nav>

      <div
        className={cn(
          "border-t border-border/50 pt-4 space-y-1",
          collapsed && "flex flex-col items-center",
        )}
      >

        <button
          onClick={toggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "group flex items-center rounded-lg transition-all duration-200",
            "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
            "outline-none focus-visible:ring-2 focus-visible:ring-ring",
            collapsed
              ? "justify-center px-0 py-2.5 mx-auto w-10"
              : "w-full gap-3 px-3 py-2",
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-[18px] w-[18px]" />
          ) : (
            <>
              <PanelLeftClose className="h-[18px] w-[18px]" />
              <span className="text-body leading-none">Collapse</span>
            </>
          )}
        </button>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className={cn("mt-auto flex flex-col p-3", collapsed ? "items-center" : "items-stretch")}>
        <div className="flex flex-col gap-1 border-t border-[rgba(255,255,255,0.06)] pt-3">
          <QuickActionItem icon={Zap} label="Start 5-min Quiz" collapsed={collapsed} />
          <QuickActionItem icon={FileText} label="Review Flashcards" collapsed={collapsed} />
          <QuickActionItem icon={MessageSquareText} label="Ask AI" collapsed={collapsed} />
        </div>
      </div>
    </motion.aside>
  );
}

// ─── Quick Action Item ───────────────────────────────────────────────────────

function QuickActionItem({
  icon: Icon,
  label,
  collapsed,
}: {
  icon: LucideIcon;
  label: string;
  collapsed: boolean;
}) {
  return (
    <button
      title={collapsed ? label : undefined}
      aria-label={label}
      className={cn(
        "group relative flex items-center rounded-lg transition-all duration-150 border-l-[3px] border-transparent",
        "outline-none focus-visible:ring-2 focus-visible:ring-[var(--dash-amber)]",
        collapsed ? "justify-center px-0 py-2.5 mx-auto w-10 border-l-0" : "px-3 py-2 gap-3",
        "text-muted-foreground hover:bg-[rgba(255,255,255,0.04)] hover:scale-[1.02] hover:text-[#F7F7F7]"
      )}
    >
      <Icon className={cn("shrink-0", collapsed ? "h-5 w-5" : "h-4 w-4")} />
      {!collapsed && <span className="truncate text-sm font-medium">{label}</span>}
    </button>
  );
}
