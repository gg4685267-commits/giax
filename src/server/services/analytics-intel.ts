import "server-only";
import { createClient } from "@/lib/supabase/server";
import { subjectCatalog } from "@/lib/academic/data/catalog";

/**
 * Analytics — every series here is computed from rows you actually generated.
 *
 * This replaces charts whose y-values were literals in the source file. The rule
 * enforced throughout: a series with no data renders as empty, never as a
 * plausible-looking curve. `hasData` is the switch the UI must respect.
 */

const DAY_MS = 86_400_000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

export interface DayPoint {
  date: string;
  label: string;
  minutes: number;
}

export interface AccuracyPoint {
  weekStart: string;
  label: string;
  accuracy: number;
  answers: number;
}

export interface SubjectBreakdown {
  subjectId: string;
  shortName: string;
  minutes: number;
  answers: number;
  accuracy: number | null;
  mastery: number | null;
}

export interface MasteryBucket {
  band: string;
  count: number;
}

export interface AnalyticsIntel {
  studyByDay: DayPoint[];
  accuracyTrend: AccuracyPoint[];
  subjects: SubjectBreakdown[];
  masteryDistribution: MasteryBucket[];
  totals: {
    minutes: number;
    sessions: number;
    answers: number;
    accuracy: number | null;
    activeDays: number;
    conceptsTouched: number;
  };
  hasStudyData: boolean;
  hasAnswerData: boolean;
}

const EMPTY: AnalyticsIntel = {
  studyByDay: [],
  accuracyTrend: [],
  subjects: [],
  masteryDistribution: [],
  totals: { minutes: 0, sessions: 0, answers: 0, accuracy: null, activeDays: 0, conceptsTouched: 0 },
  hasStudyData: false,
  hasAnswerData: false,
};

export async function getAnalyticsIntel(days = 14): Promise<AnalyticsIntel> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return EMPTY;

  const since = new Date(Date.now() - days * DAY_MS).toISOString();

  const [{ data: sessions }, { data: answers }, { data: states }] = await Promise.all([
    supabase
      .from("study_sessions")
      .select("subject_id, minutes, created_at")
      .gte("created_at", since)
      .limit(2000),
    supabase
      .from("responses")
      .select("subject_id, correct, created_at")
      .limit(5000),
    supabase.from("concept_state").select("subject_id, concept_id, mastery").limit(2000),
  ]);

  const s = sessions ?? [];
  const a = answers ?? [];
  const st = states ?? [];

  // ---- study minutes per calendar day (zero-filled: gaps are real information) ----
  const byDay = new Map<string, number>();
  for (const r of s) byDay.set(iso(new Date(r.created_at)), (byDay.get(iso(new Date(r.created_at))) ?? 0) + r.minutes);

  const studyByDay: DayPoint[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * DAY_MS);
    studyByDay.push({
      date: iso(d),
      label: d.toLocaleDateString(undefined, { weekday: "short" }),
      minutes: byDay.get(iso(d)) ?? 0,
    });
  }

  // ---- accuracy per ISO week, from real answers ----
  const byWeek = new Map<string, { hits: number; n: number }>();
  for (const r of a) {
    const d = new Date(r.created_at);
    const monday = new Date(d);
    monday.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const k = iso(monday);
    const cur = byWeek.get(k) ?? { hits: 0, n: 0 };
    cur.n += 1;
    if (r.correct) cur.hits += 1;
    byWeek.set(k, cur);
  }
  const accuracyTrend: AccuracyPoint[] = [...byWeek.entries()]
    .sort(([x], [y]) => x.localeCompare(y))
    .slice(-8)
    .map(([weekStart, v]) => ({
      weekStart,
      label: new Date(weekStart).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      accuracy: v.n ? (v.hits / v.n) * 100 : 0,
      answers: v.n,
    }));

  // ---- per-subject: effort, accuracy and mastery side by side ----
  const subjIds = new Set<string>([...s.map((x) => x.subject_id), ...a.map((x) => x.subject_id)]);
  const subjects: SubjectBreakdown[] = [...subjIds].map((id) => {
    const mins = s.filter((x) => x.subject_id === id).reduce((acc, x) => acc + x.minutes, 0);
    const ans = a.filter((x) => x.subject_id === id);
    const ms = st.filter((x) => x.subject_id === id);
    return {
      subjectId: id,
      shortName: subjectCatalog.find((c) => c.id === id)?.shortName ?? id.toUpperCase(),
      minutes: mins,
      answers: ans.length,
      accuracy: ans.length ? (ans.filter((x) => x.correct).length / ans.length) * 100 : null,
      mastery: ms.length ? (ms.reduce((acc, x) => acc + Number(x.mastery), 0) / ms.length) * 100 : null,
    };
  });
  subjects.sort((x, y) => y.minutes - x.minutes);

  // ---- mastery distribution across every concept the PKM knows ----
  const bands: [string, (m: number) => boolean][] = [
    ["0–20%", (m) => m < 0.2],
    ["20–40%", (m) => m >= 0.2 && m < 0.4],
    ["40–60%", (m) => m >= 0.4 && m < 0.6],
    ["60–80%", (m) => m >= 0.6 && m < 0.8],
    ["80–100%", (m) => m >= 0.8],
  ];
  const masteryDistribution: MasteryBucket[] = bands.map(([band, test]) => ({
    band,
    count: st.filter((x) => test(Number(x.mastery))).length,
  }));

  const totalMinutes = s.reduce((acc, x) => acc + x.minutes, 0);

  return {
    studyByDay,
    accuracyTrend,
    subjects,
    masteryDistribution,
    totals: {
      minutes: totalMinutes,
      sessions: s.length,
      answers: a.length,
      accuracy: a.length ? (a.filter((x) => x.correct).length / a.length) * 100 : null,
      activeDays: studyByDay.filter((d) => d.minutes > 0).length,
      conceptsTouched: st.length,
    },
    hasStudyData: s.length > 0,
    hasAnswerData: a.length > 0,
  };
}
