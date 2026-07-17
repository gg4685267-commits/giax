import { DashboardView, type DashboardMetrics } from "@/components/dashboard/dashboard-view";
import { getAnalyticsIntel } from "@/server/services/analytics-intel";
import { getSessionUser } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Dashboard · GIAx" };

/**
 * The dashboard is a SERVER component so the metric tiles read REAL rows.
 *
 * Study time, accuracy, active days and concept count live in Supabase
 * (analytics-intel); mastery/streak live in the client store and are read by the
 * presentational child after hydration. Splitting it this way is the only way to
 * show real study hours — a pure client page has no access to those rows. When
 * signed out or with no data, every number resolves to 0 / "—", never a
 * fabricated figure.
 */
export default async function AcademicDashboard() {
  let metrics: DashboardMetrics = {
    studyMinutes: 0,
    accuracy: null,
    answers: 0,
    activeDays: 0,
    conceptsTracked: 0,
    hasStudyData: false,
    hasAnswerData: false,
    signedIn: false,
  };
  let name: string | null = null;

  if (isSupabaseConfigured()) {
    const user = await getSessionUser();
    if (user) {
      const supabase = await createClient();
      const [a, { data: profile }] = await Promise.all([
        getAnalyticsIntel(14),
        supabase.from("profiles").select("preferred_name, full_name").eq("id", user.id).maybeSingle(),
      ]);

      metrics = {
        studyMinutes: a.totals.minutes,
        accuracy: a.totals.accuracy,
        answers: a.totals.answers,
        activeDays: a.totals.activeDays,
        conceptsTracked: a.totals.conceptsTouched,
        hasStudyData: a.hasStudyData,
        hasAnswerData: a.hasAnswerData,
        signedIn: true,
      };
      name =
        (profile?.preferred_name as string | null) ||
        ((profile?.full_name as string | null)?.split(/\s+/)[0] ?? null);
    }
  }

  return <DashboardView metrics={metrics} name={name} />;
}
