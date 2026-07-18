"use client";

import { useMemo } from "react";

/**
 * The "Neural Gateway" background — a procedural synapse mesh that brightens
 * around the cursor.
 *
 * Two identical meshes are stacked: a dim base that is always visible (with a
 * very slow pulse) and a bright copy revealed only near the pointer by a radial
 * mask driven by --nx / --ny (set on the auth-scope root). That gives the
 * "synapses firing under the cursor" effect with zero per-node JS.
 *
 * The geometry is generated from a FIXED seed so the server and client produce
 * the identical mesh — a random layout would hydrate-mismatch. Pure SVG: no
 * external asset (CSP-safe), no WebGL, and the global reduced-motion rule stops
 * the pulse. It is pointer-events:none; the root captures the mouse.
 */

/** Deterministic PRNG (mulberry32) — same seed ⇒ same mesh on server and client. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 160;
const H = 100;

function useMesh() {
  return useMemo(() => {
    const rnd = mulberry32(20260718);
    const N = 48;
    const nodes = Array.from({ length: N }, () => ({
      x: rnd() * W,
      y: rnd() * H,
      r: 0.4 + rnd() * 0.6,
    }));
    const edges: [number, number][] = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (d < 26) edges.push([i, j]);
      }
    }
    return { nodes, edges };
  }, []);
}

function Mesh({ bright }: { bright: boolean }) {
  const { nodes, edges } = useMesh();
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      {edges.map(([a, b], i) => (
        <line
          key={i}
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke={bright ? "#818CF8" : "#6366F1"}
          strokeWidth={bright ? 0.22 : 0.14}
          strokeOpacity={bright ? 0.95 : 0.55}
        />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={bright ? n.r * 1.25 : n.r} fill={bright ? "#a5b4fc" : "#6366F1"} />
      ))}
    </svg>
  );
}

export function NeuralMesh() {
  return (
    <div aria-hidden className="neural-mesh pointer-events-none absolute inset-0 overflow-hidden">
      <div className="neural-base absolute inset-0">
        <Mesh bright={false} />
      </div>
      <div className="neural-lit absolute inset-0">
        <Mesh bright />
      </div>
    </div>
  );
}
