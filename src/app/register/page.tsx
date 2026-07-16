import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { OAuthButtons } from "@/components/auth/oauth-buttons";
import { RegisterFlow } from "@/components/auth/register-flow";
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
      wide
      title="Set up your workspace"
      subtitle="Five short steps. Everything you answer shapes what GIAx shows you."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href={`/login${next !== "/academic" ? `?next=${encodeURIComponent(next)}` : ""}`}
            className="rounded font-medium text-[var(--auth-violet-lit)] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
          >
            Sign in
          </Link>
        </>
      }
    >
      <OAuthButtons next={next} />

      <div className="my-6 flex items-center gap-3 text-xs text-[#6f6980]">
        <span className="h-px flex-1 bg-white/10" />
        or set it up with email
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <RegisterFlow next={next} />
    </AuthShell>
  );
}
