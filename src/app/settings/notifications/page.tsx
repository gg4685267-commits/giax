import { NotificationSettings } from "@/components/settings/notification-settings";

export const metadata = { title: "Notifications · Settings · GIAx" };

export default function NotificationsSettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground text-lg">Control what you hear from GIAx.</p>
      </div>
      <NotificationSettings />
    </div>
  );
}
