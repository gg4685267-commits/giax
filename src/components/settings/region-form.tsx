"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { updateStudyPreferencesAction } from "@/app/academic/data-actions";
import type { StudyPreferences } from "@/server/services/academic-data";

const LANGUAGES = [
  ["en", "English"], ["hi", "हिन्दी (Hindi)"], ["bn", "বাংলা (Bengali)"], ["ta", "தமிழ் (Tamil)"],
  ["te", "తెలుగు (Telugu)"], ["mr", "मराठी (Marathi)"], ["gu", "ગુજરાતી (Gujarati)"], ["kn", "ಕನ್ನಡ (Kannada)"],
  ["ml", "മലയാളം (Malayalam)"], ["pa", "ਪੰਜਾਬੀ (Punjabi)"], ["ur", "اردو (Urdu)"], ["es", "Español"],
  ["fr", "Français"], ["de", "Deutsch"], ["pt", "Português"], ["it", "Italiano"], ["ru", "Русский"],
  ["zh", "中文"], ["ja", "日本語"], ["ko", "한국어"], ["ar", "العربية"], ["tr", "Türkçe"], ["vi", "Tiếng Việt"],
  ["id", "Bahasa Indonesia"],
] as const;

const TIMEZONES = [
  "Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Asia/Tokyo", "Europe/London", "Europe/Berlin",
  "Europe/Paris", "America/New_York", "America/Chicago", "America/Los_Angeles", "Australia/Sydney", "UTC",
];

const DATE_FORMATS = ["DD MMM YYYY", "MM/DD/YYYY", "YYYY-MM-DD", "DD/MM/YYYY"];

export function RegionForm({ initial }: { initial: StudyPreferences }) {
  const router = useRouter();
  const [locale, setLocale] = useState(initial.locale);
  const [timezone, setTimezone] = useState(initial.timezone);
  const [dateFormat, setDateFormat] = useState(initial.dateFormat);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const res = await updateStudyPreferencesAction({
        locale,
        timezone,
        date_format: dateFormat,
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
          <span className="text-sm font-medium">Language</span>
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {LANGUAGES.map(([code, label]) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Time zone</span>
          <select
            value={timezone}
            onChange={(e) => setTimezone(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5">
          <span className="text-sm font-medium">Date format</span>
          <select
            value={dateFormat}
            onChange={(e) => setDateFormat(e.target.value)}
            className="w-full rounded-lg border border-border/70 bg-background/60 px-3 py-2.5 text-sm outline-none focus:border-primary"
          >
            {DATE_FORMATS.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:brightness-110 disabled:opacity-60"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save
        </button>
        {msg && <span className="text-sm text-primary">{msg}</span>}
      </div>
      <p className="text-xs text-muted-foreground">
        Your language &amp; region preference is saved to your account. Full UI translation is on the roadmap.
      </p>
    </div>
  );
}
