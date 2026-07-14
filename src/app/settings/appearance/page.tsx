import { AppearanceControls } from "@/components/settings/appearance-controls";

export const metadata = { title: "Appearance · Settings · GIAx" };

export default function AppearanceSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Appearance</h1>
        <p className="text-muted-foreground text-lg">Make GIAx feel like yours.</p>
      </div>
      <AppearanceControls />
    </div>
  );
}
