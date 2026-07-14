import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata = { title: "Something went wrong · GIAx" };

export default async function AuthErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const message =
    reason === "auth_callback"
      ? "We couldn't complete sign-in. The link may have expired — please try again."
      : "An unexpected error occurred.";

  return (
    <AuthShell
      title="Something went wrong"
      subtitle={message}
      footer={
        <Link href="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      }
    >
      <p className="text-sm text-muted-foreground">
        If this keeps happening, check that your provider is configured in the Supabase dashboard.
      </p>
    </AuthShell>
  );
}
