import Link from "next/link";
import { ShieldCheck, Mail, Clock } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SecurityControls } from "@/components/settings/security-controls";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata = { title: "Security · Settings · GIAx" };

function fmt(iso: string | undefined): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return "—";
  }
}

export default async function SecuritySettingsPage() {
  let email: string | null = null;
  let provider = "email";
  let lastSignIn: string | undefined;
  let createdAt: string | undefined;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (user) {
      email = user.email ?? null;
      provider = (user.app_metadata?.provider as string) || "email";
      lastSignIn = user.last_sign_in_at ?? undefined;
      createdAt = user.created_at;
    }
  }

  if (!email) {
    return (
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Security</h1>
          <p className="text-muted-foreground text-lg">Manage how you sign in.</p>
        </div>
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            <ShieldCheck className="mx-auto mb-3 h-8 w-8 opacity-50" />
            <p>
              You&apos;re not signed in.{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Sign in
              </Link>{" "}
              to manage security.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Security</h1>
        <p className="text-muted-foreground text-lg">Manage how you sign in and stay protected.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>Your sign-in identity and activity.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium">{email}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Sign-in method</p>
              <p className="text-sm font-medium capitalize">{provider}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Last sign-in</p>
              <p className="text-sm font-medium">{fmt(lastSignIn)}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Member since</p>
              <p className="text-sm font-medium">{fmt(createdAt)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {provider === "email" ? (
        <SecurityControls />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Password</CardTitle>
            <CardDescription>
              You sign in with {provider}. Manage your password with that provider.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="rounded-xl border border-border/70 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent"
              >
                Sign out
              </button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
