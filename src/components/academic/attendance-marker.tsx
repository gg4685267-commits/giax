"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, X, CalendarOff, Briefcase, Loader2, Settings2 } from "lucide-react";
import { subjectCatalog } from "@/lib/academic/data/catalog";
import { markAttendanceAction, setAttendanceConfigAction } from "@/app/academic/records-actions";
import { PremiumCard } from "@/components/ui/premium-card";

const STATUSES = [
  { value: "present", label: "Present", icon: Check, tone: "border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10" },
  { value: "absent", label: "Absent", icon: X, tone: "border-red-500/50 text-red-500 hover:bg-red-500/10" },
  { value: "cancelled", label: "Cancelled", icon: CalendarOff, tone: "border-border text-muted-foreground hover:bg-accent" },
  { value: "duty_leave", label: "Duty leave", icon: Briefcase, tone: "border-sky-500/50 text-sky-500 hover:bg-sky-500/10" },
] as const;

/** Mark one class. Cancelled classes never count; duty leave counts as attended. */
export function AttendanceMarker({ subjectIds }: { subjectIds: string[] }) {
  const router = useRouter();
  const [subject, setSubject] = useState(subjectIds[0] ?? "dsa");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const [planned, setPlanned] = useState(60);
  const [required, setRequired] = useState(75);
  const [showCfg, setShowCfg] = useState(false);

  function mark(status: string) {
    startTransition(async () => {
      const res = await markAttendanceAction(subject, date, status);
      setMsg(res.ok ? `Marked ${status.replace("_", " ")} ✓` : res.error ?? "Failed");
      router.refresh();
    });
  }

  function saveCfg() {
    startTransition(async () => {
      const res = await setAttendanceConfigAction(subject, planned, required);
      setMsg(res.ok ? "Settings saved ✓" : res.error ?? "Failed");
      router.refresh();
    });
  }

  return (
    <PremiumCard className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Subject</span>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {subjectCatalog
              .filter((s) => subjectIds.includes(s.id))
              .map((s) => (
                <option key={s.id} value={s.id}>{s.shortName} — {s.name}</option>
              ))}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Class date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background px-3 py-2.5 text-sm outline-none focus:border-primary"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STATUSES.map((s) => (
          <button
            key={s.value}
            onClick={() => mark(s.value)}
            disabled={pending}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 ${s.tone}`}
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <s.icon className="h-4 w-4" />}
            {s.label}
          </button>
        ))}
      </div>

      <div className="space-y-3 border-t border-border/50 pt-3">
        <button
          onClick={() => setShowCfg((v) => !v)}
          className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <Settings2 className="h-4 w-4" /> Semester settings for this subject
        </button>
        {showCfg && (
          <div className="flex flex-wrap items-end gap-3">
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Total classes planned</span>
              <input
                type="number" min={0} max={400} value={planned}
                onChange={(e) => setPlanned(Number(e.target.value))}
                className="w-36 rounded-lg border border-border/70 bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </label>
            <label className="space-y-1">
              <span className="text-xs text-muted-foreground">Required %</span>
              <input
                type="number" min={0} max={100} value={required}
                onChange={(e) => setRequired(Number(e.target.value))}
                className="w-28 rounded-lg border border-border/70 bg-background px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </label>
            <button
              onClick={saveCfg}
              disabled={pending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-50"
            >
              Save
            </button>
            <p className="w-full text-xs text-muted-foreground">
              Planned total unlocks the end-of-semester projection and the &ldquo;can I still recover?&rdquo; maths.
            </p>
          </div>
        )}
        {msg && <p className="text-sm text-primary">{msg}</p>}
      </div>
    </PremiumCard>
  );
}
