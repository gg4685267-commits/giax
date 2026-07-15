import { DataControls } from "@/components/settings/data-controls";
import { TelemetryControls } from "@/components/settings/telemetry-controls";
import { getTelemetryFlags } from "@/server/services/academic-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata = { title: "Data & Privacy · Settings · GIAx" };

export default async function DataSettingsPage() {
  const flags = isSupabaseConfigured()
    ? await getTelemetryFlags()
    : { timing: true, errors: true, confidence: true, mood: false };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Data &amp; Privacy</h1>
        <p className="text-muted-foreground text-lg">
          Control what GIAx learns from you — and take it all with you, or delete it.
        </p>
      </div>
      <TelemetryControls initial={flags} />
      <DataControls />
    </div>
  );
}
