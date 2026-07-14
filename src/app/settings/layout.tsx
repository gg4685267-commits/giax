import { Settings } from "lucide-react";
import { SettingsNav } from "@/components/settings/settings-nav";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row gap-6 h-full">
      {/* Sidebar for settings */}
      <aside className="w-full md:w-64 shrink-0 space-y-2">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Settings className="w-6 h-6" /> Settings
        </h2>
        <SettingsNav />
      </aside>

      {/* Main settings content area */}
      <main className="flex-1 bg-card rounded-xl border p-6 shadow-sm">
        {children}
      </main>
    </div>
  );
}
