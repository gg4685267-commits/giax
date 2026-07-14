import { DataControls } from "@/components/settings/data-controls";

export const metadata = { title: "Data & Privacy · Settings · GIAx" };

export default function DataSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Data &amp; Privacy</h1>
        <p className="text-muted-foreground text-lg">Export or delete everything GIAx stores about you.</p>
      </div>
      <DataControls />
    </div>
  );
}
