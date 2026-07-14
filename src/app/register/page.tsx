import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { EmailAuthForm } from "@/components/auth/email-auth-form";
import { safeNextPath } from "@/lib/supabase/config";

export const metadata = { title: "Create account · GIAx" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const sp = await searchParams;
  const next = safeNextPath(sp.next);

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start your personalized exam-prep in under a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-primary hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <OAuthButtons next={next} />

      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        or sign up with email
        <span className="h-px flex-1 bg-border" />
      </div>

      <EmailAuthForm mode="signup" next={next} />

      <p className="mt-4 text-center text-xs text-muted-foreground">
        By continuing you agree to keep your study data on your own Supabase project.
      </p>
    </AuthShell>
  );
}
