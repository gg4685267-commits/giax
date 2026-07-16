import { redirect } from "next/navigation";

/**
 * Academic OS is the entry point. next.config also redirects "/", but that rule
 * resolves outside the router — duplicating it here keeps the entry point intact
 * if that config is ever changed or bypassed.
 */
export default function RootPage() {
  redirect("/academic");
}
