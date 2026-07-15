"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { updateTelemetryFlagsAction } from "@/app/academic/data-actions";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export interface TelemetryFlags {
  timing: boolean;
  errors: boolean;
  confidence: boolean;
  mood: boolean;
}

const SIGNALS: { key: keyof TelemetryFlags; label: string; desc: string; impact: string }[] = [
  {
    key: "timing",
    label: "Study timing & session behaviour",
    desc: "When you study, how long, and how accuracy changes by time of day.",
    impact: "Off = no fatigue/chronotype-aware scheduling.",
  },
  {
    key: "errors",
    label: "Error & misconception patterns",
    desc: "Which wrong option you picked, and the wrong mental model behind it.",
    impact: "Off = no Study Autopsy and no misconception tracing.",
  },
  {
    key: "confidence",
    label: "Confidence self-ratings",
    desc: "How sure you were on each answer.",
    impact: "Off = we can't detect 'confidently wrong' — the most dangerous state.",
  },
  {
    key: "mood",
    label: "Mood / energy check-ins",
    desc: "Optional daily mood + energy. The most sensitive data GIAx holds.",
    impact: "Off by default. Everything else degrades gracefully without it.",
  },
];

export function TelemetryControls({ initial }: { initial: TelemetryFlags }) {
  const router = useRouter();
  const [flags, setFlags] = useState<TelemetryFlags>(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function toggle(key: keyof TelemetryFlags, value: boolean) {
    const next = { ...flags, [key]: value };
    setFlags(next);
    setSaving(true);
    setMsg(null);
    try {
      const res = await updateTelemetryFlagsAction(next);
      setMsg(res.ok ? "Saved." : "Could not save.");
      if (res.ok) router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>What GIAx may learn from you</CardTitle>
        <CardDescription>
          These signals power the Personal Knowledge Model. Turning one off stops collection and degrades the
          related feature — it never silently keeps recording.
        </CardDescription>
      </CardHeader>
      <CardContent className="divide-y divide-border/60">
        {SIGNALS.map((s) => (
          <div key={s.key} className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div>
              <p className="text-sm font-medium">{s.label}</p>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
              <p className="mt-0.5 text-xs text-muted-foreground/80">{s.impact}</p>
            </div>
            <Switch
              checked={flags[s.key]}
              onCheckedChange={(v) => toggle(s.key, v)}
              disabled={saving}
              aria-label={s.label}
            />
          </div>
        ))}
        {msg && <p className="pt-3 text-sm text-primary">{msg}</p>}
      </CardContent>
    </Card>
  );
}
