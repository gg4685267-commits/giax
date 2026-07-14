"use client";

import { useEffect } from "react";
import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { AccentPicker } from "@/components/accent-picker";
import { Switch } from "@/components/ui/switch";
import { useLocalPreference } from "@/hooks/use-local-preference";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const THEMES = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

export function AppearanceControls() {
  const { theme, setTheme } = useTheme();
  const [reduceMotion, setReduceMotion, mHydrated] = useLocalPreference<boolean>("giax-reduce-motion", false);
  const [compact, setCompact, cHydrated] = useLocalPreference<boolean>("giax-compact", false);

  // Apply the document-level preferences whenever they change.
  useEffect(() => {
    if (mHydrated) document.documentElement.dataset.motion = reduceMotion ? "reduced" : "";
  }, [reduceMotion, mHydrated]);
  useEffect(() => {
    if (cHydrated) document.documentElement.dataset.density = compact ? "compact" : "";
  }, [compact, cHydrated]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Choose light, dark, or match your system.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="inline-flex rounded-xl border border-border/70 bg-background/50 p-1">
            {THEMES.map((t) => {
              const Icon = t.icon;
              const active = theme === t.value;
              return (
                <button
                  key={t.value}
                  onClick={() => setTheme(t.value)}
                  className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {t.label}
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accent colour</CardTitle>
          <CardDescription>
            Recolours the whole app — buttons, active navigation, the brand icon and links.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AccentPicker />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Interface</CardTitle>
          <CardDescription>Fine-tune motion and density to your taste.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Reduce motion</p>
              <p className="text-sm text-muted-foreground">Turn off animations and transitions.</p>
            </div>
            <Switch checked={reduceMotion} onCheckedChange={setReduceMotion} aria-label="Reduce motion" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Compact density</p>
              <p className="text-sm text-muted-foreground">Tighter spacing to fit more on screen.</p>
            </div>
            <Switch checked={compact} onCheckedChange={setCompact} aria-label="Compact density" />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
