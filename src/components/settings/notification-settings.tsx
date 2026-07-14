"use client";

import { Switch } from "@/components/ui/switch";
import { useLocalPreference } from "@/hooks/use-local-preference";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const PREFS: { key: string; label: string; desc: string; default: boolean }[] = [
  { key: "notif-study-reminders", label: "Daily study reminders", desc: "A nudge to keep your streak alive.", default: true },
  { key: "notif-streak", label: "Streak at risk", desc: "Alert me before I lose my streak.", default: true },
  { key: "notif-exam-countdown", label: "Exam countdown", desc: "Milestones as exams approach.", default: true },
  { key: "notif-weekly-summary", label: "Weekly progress summary", desc: "A recap of mastery, quizzes and hours.", default: true },
  { key: "notif-achievements", label: "Achievements", desc: "Celebrate badges and milestones.", default: true },
  { key: "notif-review-due", label: "Spaced-repetition due", desc: "When topics are due for review (SM-2).", default: true },
  { key: "notif-sound", label: "Notification sound", desc: "Play a soft sound for in-app alerts.", default: false },
];

function Row({ pref }: { pref: (typeof PREFS)[number] }) {
  const [on, setOn] = useLocalPreference(pref.key, pref.default);
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-medium">{pref.label}</p>
        <p className="text-sm text-muted-foreground">{pref.desc}</p>
      </div>
      <Switch checked={on} onCheckedChange={setOn} aria-label={pref.label} />
    </div>
  );
}

export function NotificationSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>In-app notifications</CardTitle>
        <CardDescription>
          Choose what GIAx reminds you about. Preferences are saved to this device.
        </CardDescription>
      </CardHeader>
      <CardContent className="divide-y divide-border/60">
        {PREFS.map((p) => (
          <div key={p.key} className="py-4 first:pt-0 last:pb-0">
            <Row pref={p} />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
