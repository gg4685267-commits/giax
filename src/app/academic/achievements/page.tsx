"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ChevronRight, Trophy, Zap } from "lucide-react";
import { PremiumCard } from "@/components/ui/premium-card";
import { useAcademicStore, useHydrated, selectMasteredCount } from "@/store/academic-store";

interface Badge {
  id: string;
  icon: string;
  name: string;
  desc: string;
  earned: boolean;
  progress: number; // 0..1 toward earning
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
}

export default function AchievementsPage() {
  const hydrated = useHydrated();
  const streak = useAcademicStore((s) => s.streak.current);
  const longest = useAcademicStore((s) => s.streak.longest);
  const xp = useAcademicStore((s) => s.xp);
  const mocks = useAcademicStore((s) => s.mockResults);
  const progress = useAcademicStore((s) => s.progress);

  const badges: Badge[] = useMemo(() => {
    const s = hydrated ? streak : 0;
    const lng = hydrated ? longest : 0;
    const x = hydrated ? xp : 0;
    const m = hydrated ? mocks : [];
    const mastered = hydrated ? selectMasteredCount(progress) : 0;
    const perfect = m.some((r) => r.total > 0 && r.correct === r.total);
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    return [
      { id: "b1", icon: "⚡", name: "Momentum", desc: "Reach a 3-day streak", earned: lng >= 3, progress: clamp(s / 3), tier: "Bronze" },
      { id: "b2", icon: "🔥", name: "On Fire", desc: "Reach a 7-day streak", earned: lng >= 7, progress: clamp(s / 7), tier: "Silver" },
      { id: "b3", icon: "👑", name: "Consistency King", desc: "Reach a 14-day streak", earned: lng >= 14, progress: clamp(s / 14), tier: "Gold" },
      { id: "b4", icon: "🏆", name: "Legendary Focus", desc: "Reach a 30-day streak", earned: lng >= 30, progress: clamp(s / 30), tier: "Platinum" },
      { id: "b5", icon: "💯", name: "Century", desc: "Earn 100 XP", earned: x >= 100, progress: clamp(x / 100), tier: "Bronze" },
      { id: "b6", icon: "⚙️", name: "XP Machine", desc: "Earn 500 XP", earned: x >= 500, progress: clamp(x / 500), tier: "Gold" },
      { id: "b7", icon: "📝", name: "First Blood", desc: "Complete a mock test", earned: m.length >= 1, progress: clamp(m.length / 1), tier: "Bronze" },
      { id: "b8", icon: "🎯", name: "Test Veteran", desc: "Complete 10 mock tests", earned: m.length >= 10, progress: clamp(m.length / 10), tier: "Silver" },
      { id: "b9", icon: "✨", name: "Perfectionist", desc: "Score 100% on a mock test", earned: perfect, progress: perfect ? 1 : 0, tier: "Gold" },
      { id: "b10", icon: "📈", name: "Rising Scholar", desc: "Master 5 topics", earned: mastered >= 5, progress: clamp(mastered / 5), tier: "Bronze" },
      { id: "b11", icon: "⚔️", name: "Subject Slayer", desc: "Master 25 topics", earned: mastered >= 25, progress: clamp(mastered / 25), tier: "Gold" },
      { id: "b12", icon: "🧠", name: "Grandmaster", desc: "Master 60 topics", earned: mastered >= 60, progress: clamp(mastered / 60), tier: "Platinum" },
    ];
  }, [hydrated, streak, longest, xp, mocks, progress]);

  const earnedCount = badges.filter((b) => b.earned).length;

  return (
    <div className="animate-in-slide mx-auto h-full max-w-6xl space-y-8 overflow-y-auto p-6">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Link href="/academic" className="transition-colors hover:text-primary">Academic OS</Link>
          <ChevronRight className="h-4 w-4" /> <span>Achievements</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Achievements</h1>
            <p className="mt-1 text-muted-foreground">Earn badges by studying consistently and mastering topics.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-2 text-amber-600">
            <Trophy className="h-5 w-5" />
            <span className="font-bold tabular-nums">{earnedCount} / {badges.length}</span>
          </div>
        </div>
      </header>

      <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4">
        <Zap className="h-6 w-6 text-primary" />
        <div>
          <div className="font-semibold tabular-nums">{hydrated ? xp : 0} XP earned</div>
          <div className="text-xs text-muted-foreground">Longest streak: {hydrated ? longest : 0} days · {hydrated ? mocks.length : 0} tests taken</div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {badges.map((b) => (
          <PremiumCard key={b.id} className={`flex flex-col items-center gap-2 py-6 text-center transition ${b.earned ? "" : "opacity-70"}`}>
            <div className={`grid h-16 w-16 place-items-center rounded-2xl text-3xl ${b.earned ? "giax-glow bg-primary/15" : "bg-secondary grayscale"}`}>
              {b.icon}
            </div>
            <h3 className="font-bold">{b.name}</h3>
            <p className="text-xs text-muted-foreground">{b.desc}</p>
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${b.earned ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"}`}>{b.tier}</span>
            {!b.earned && (
              <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                <div className="h-1.5 rounded-full bg-primary/70" style={{ width: `${Math.round(b.progress * 100)}%` }} />
              </div>
            )}
          </PremiumCard>
        ))}
      </div>
    </div>
  );
}
