/**
 * Stand-in for Next's `server-only` package under vitest.
 *
 * The real package exists to BREAK THE BUILD if a server module is ever pulled
 * into a client bundle. That guard is a build-time concern with no runtime
 * behaviour, so tests map it here instead of stripping the import from the
 * modules it protects — the protection stays real in the app.
 */
export {};
