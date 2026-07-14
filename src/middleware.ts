import { NextResponse } from "next/server";

/**
 * GIAx runs as a single-user, local-first personal Academic OS (Gautam).
 * There is no multi-tenant auth gate — every route is reachable directly.
 * This middleware is an intentional passthrough (kept so the file convention
 * remains explicit); the empty matcher means it never actually executes.
 */
export function middleware() {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
