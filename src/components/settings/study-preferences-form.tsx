"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { updateStudyPreferencesAction } from "@/app/academic/data-actions";
import type { StudyPreferences } from "@/server/services/academic-data";

export function StudyPreferencesForm({ initial }: { initial: StudyPreferences }) {
  const router = useRouter();
  const [dailyGoal, setDailyGoal] = useState(initial.dailyGoalMinutes);
  const [sessionLen, setSessionLen] = useState(initial.defaultSessionMinutes);
  const [examDate, setExamDate] = useState(initial.targetExamDate ?? "");
  const [weekStart, setWeekStart] = useState(initial.weekStart);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const res = await updateStudyPreferencesAction({
        daily_goal_minutes: dailyGoal,
        default_session_minutes: sessionLen,
        target_exam_date: examDate || null,
        week_start: weekStart,
      });
      setMsg(res.ok ? "Saved." : res.error ?? "Could not save.");
      if (res.ok) router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Daily study goal (minutes)</span>
          <input
            type="number"
            min={0}
            max={1440}
            value={dailyGoal}
            onChange={(e) => setDailyGoal(Number(e.target.value))}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Default session length (minutes)</span>
          <input
            type="number"
            min={5}
            max={240}
            value={sessionLen}
            onChange={(e) => setSessionLen(Number(e.target.value))}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Target exam date</span>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Week starts on</span>
          <select
            value={weekStart}
            onChange={(e) => setWeekStart(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            <option value="monday">Monday</option>
            <option value="sunday">Sunday</option>
          </select>
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-60"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save preferences
        </button>
        {msg && <span className="text-sm text-primary">{msg}</span>}
      </div>
    </div>
  );
}
