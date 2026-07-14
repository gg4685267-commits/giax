import { Settings, User, Bell, Palette, Shield } from "lucide-react";
import Link from "next/link";

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navItems = [
    { name: "Profile", href: "/settings/profile", icon: User },
    { name: "Appearance", href: "/settings/appearance", icon: Palette },
    { name: "Notifications", href: "/settings/notifications", icon: Bell },
    { name: "Security", href: "/settings/security", icon: Shield },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-6 h-full">
      {/* Sidebar for settings */}
      <aside className="w-full md:w-64 shrink-0 space-y-2">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Settings className="w-6 h-6" /> Settings
        </h2>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent hover:text-accent-foreground text-sm font-medium transition-colors"
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main settings content area */}
      <main className="flex-1 bg-card rounded-xl border p-6 shadow-sm">
        {children}
      </main>
    </div>
  );
}
