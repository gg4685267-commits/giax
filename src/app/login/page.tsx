import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { EmailAuthForm } from "@/components/auth/email-auth-form";
import { safeNextPath } from "@/lib/supabase/config";

export const metadata = { title: "Sign in · GIAx" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectedFrom?: string; next?: string }>;
}) {
  const sp = await searchParams;
  const next = safeNextPath(sp.next ?? sp.redirectedFrom);

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to your academic operating system."
      footer={
        <>
          New to GIAx?{" "}
          <Link href="/register" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <OAuthButtons next={next} />

      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or continue with email
        <span className="h-px flex-1 bg-border" />
      </div>

      <EmailAuthForm mode="signin" next={next} />
    </AuthShell>
  );
}
