import { ConnectionsManager } from "@/components/settings/connections-manager";

export const metadata = { title: "Connections · Settings · GIAx" };

export default function ConnectionsSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Connections</h1>
        <p className="text-muted-foreground text-lg">Link Google, GitHub or Microsoft to your account.</p>
      </div>
      <ConnectionsManager />
    </div>
  );
}
