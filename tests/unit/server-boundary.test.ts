import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Security invariant: a `"use client"` component must never *value-import* a
 * server-only module (the AI orchestrator, providers, or a `server-only`
 * service), because that would drag secret-reading code into the browser
 * bundle. Client code may only reach the AI layer through a `"use server"`
 * action (files ending in `-actions`). Type-only imports are erased and allowed.
 *
 * This test fails the build the moment that boundary is broken again.
 */

const SRC = join(process.cwd(), "src");

// Value-import specifiers that must never appear in a client component.
const FORBIDDEN = [
  /@\/lib\/ai\/orchestrator/,
  /@\/lib\/ai\/pipeline/,
  /@\/lib\/ai-manager/,
  /@\/lib\/ai\/providers/,
  /@\/server\/ai\//,
  // Any @/server/... EXCEPT server-action modules (…-actions) and pure type modules (…-types).
  /@\/server\/(?!.*(?:-actions|-types))/,
];

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry)) out.push(full);
  }
  return out;
}

function isClientComponent(src: string): boolean {
  // "use client" must be the first statement (allow a leading comment/blank).
  const head = src.slice(0, 200);
  return /^\s*(?:\/\*[\s\S]*?\*\/\s*|\/\/[^\n]*\n\s*)*["']use client["']/.test(head);
}

describe("server/client boundary", () => {
  const files = walk(SRC);

  it("no 'use client' file value-imports a server-only AI module", () => {
    const violations: string[] = [];

    for (const file of files) {
      const src = readFileSync(file, "utf8");
      if (!isClientComponent(src)) continue;

      // Match value imports only (skip `import type …`).
      const importRe = /import\s+(?!type\b)[^;]*?from\s+["']([^"']+)["']/g;
      let m: RegExpExecArray | null;
      while ((m = importRe.exec(src))) {
        const spec = m[1];
        if (FORBIDDEN.some((re) => re.test(spec))) {
          violations.push(`${file.replace(SRC, "src")} -> ${spec}`);
        }
      }
    }

    expect(violations, `Client components leaking server modules:\n${violations.join("\n")}`).toEqual([]);
  });
});
