"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Play, Pause, Square, Plus, Loader2 } from "lucide-react";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { logStudySessionAction } from "@/app/academic/data-actions";
import { PremiumCard } from "@/components/ui/premium-card";

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function StudyTimer() {
  const router = useRouter();
  const [subject, setSubject] = useState(subjectCatalog[0]?.id ?? "dsa");
  const [topic, setTopic] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [saving, setSaving] = useState(false);
  const [quickMinutes, setQuickMinutes] = useState(25);
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      timer.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [running]);

  async function save(minutes: number) {
    if (minutes < 1) {
      setMsg("Study for at least a minute to log it.");
      return;
    }
    setSaving(true);
    setMsg(null);
    try {
      const res = await logStudySessionAction(subject, minutes, topic || undefined);
      if (res.ok) {
        setMsg(`Logged ${minutes} min. ✓`);
        setSeconds(0);
        setRunning(false);
        setTopic("");
        router.refresh();
      } else {
        setMsg(res.error ?? "Could not save.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <PremiumCard className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Subject</span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {subjectCatalog.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName} — {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Topic (optional)</span>
          <input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Binary search trees"
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border/50 bg-background/40 py-8">
        <div className="font-mono text-6xl font-bold tabular-nums tracking-tight">{fmt(seconds)}</div>
        <div className="flex items-center gap-3">
          {!running ? (
            <button
              onClick={() => setRunning(true)}
              className="flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110"
            >
              <Play className="h-4 w-4" /> Start
            </button>
          ) : (
            <button
              onClick={() => setRunning(false)}
              className="flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-semibold hover:bg-accent"
            >
              <Pause className="h-4 w-4" /> Pause
            </button>
          )}
          <button
            onClick={() => save(Math.round(seconds / 60))}
            disabled={saving || seconds < 60}
            className="flex items-center gap-2 rounded-xl border border-primary/40 px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/10 disabled:opacity-50"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Square className="h-4 w-4" />}
            Stop &amp; log
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-border/50 pt-4">
        <span className="text-sm text-muted-foreground">Or quick-log</span>
        <input
          type="number"
          min={1}
          max={600}
          value={quickMinutes}
          onChange={(e) => setQuickMinutes(Number(e.target.value))}
          className="w-20 rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary"
        />
        <span className="text-sm text-muted-foreground">min</span>
        <button
          onClick={() => save(quickMinutes)}
          disabled={saving}
          className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2 text-sm font-medium hover:bg-secondary/80 disabled:opacity-50"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
        {msg && <span className="text-sm text-primary">{msg}</span>}
      </div>
    </PremiumCard>
  );
}
