import Link from "next/link";
import { AuthShell, AuthHero } from "@/components/auth/auth-shell";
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
    // No title/subtitle: <AuthHero/> below is this page's heading. A separate
    // "Welcome back" above it put the word GIAX on screen three times.
    <AuthShell
      footer={
        <>
          New here?{" "}
          <Link
            href={`/register${next !== "/academic" ? `?next=${encodeURIComponent(next)}` : ""}`}
            className="rounded font-medium text-[var(--auth-violet-lit)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
          >
            Create an account
          </Link>
        </>
      }
    >
      <AuthHero />

      <OAuthButtons next={next} />

      <div className="my-6 flex items-center gap-3 text-xs text-[#8b849c]">
        <span className="h-px flex-1 bg-white/10" />
        or continue with email
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <EmailAuthForm next={next} />
    </AuthShell>
  );
}
