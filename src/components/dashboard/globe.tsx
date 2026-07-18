"use client";

import { useState } from "react";

/**
 * Hero visual for the dashboard.
 *
 * Renders a real cinematic image if one exists at `public/earth-hologram.png`,
 * and otherwise falls back to a self-contained CSS/SVG "Earth hologram".
 *
 * WHY BOTH: the photoreal 8K/Octane render some briefs ask for cannot be
 * produced from code — CSS/SVG is vector graphics (no volumetric glow, caustics,
 * ambient occlusion, film grain, depth of field), and there is no image tool in
 * this environment. The honest path to that look is to generate the image with a
 * text-to-image model and drop it into /public; this component then shows it
 * with no further changes. Same-origin /public files are allowed by the CSP
 * (external image hosts are not), so a local file "just works".
 *
 * Until that file exists the CSS hologram renders — no WebGL (a render loop never
 * lets the page idle), no external asset, reduced-motion honoured by the global
 * rule.
 */
export default function Globe() {
  // Start optimistic-hidden: the <img> is invisible until it either loads (show
  // it, hide the fallback) or errors (file absent → keep the CSS hologram). This
  // avoids a broken-image flash when no file has been added yet.
  const [state, setState] = useState<"trying" | "ok" | "absent">("trying");

  return (
    <div className="dash-holo" aria-hidden>
      <div className="dash-holo-glow" />

      {/* eslint-disable-next-line @next/next/no-img-element -- a user-supplied
          /public render; next/image's optimizer is unnecessary and would need
          config. Plain img with an onError fallback is the whole feature. */}
      <img
        src="/earth-hologram.png"
        alt=""
        onLoad={() => setState("ok")}
        onError={() => setState("absent")}
        className={
          state === "ok"
            ? "absolute inset-0 h-full w-full object-contain drop-shadow-[0_0_45px_rgba(99,230,255,0.28)]"
            : "hidden"
        }
      />

      {state !== "ok" && <CssHologram />}
    </div>
  );
}

/**
 * The fallback — a projector pedestal casting a cone of light up into a gridded,
 * rotating globe ringed by orbital arcs. Two SVG layers plus the CSS globe share
 * one 300×300 space (globe centred at 150,120 r100), so everything aligns.
 */
function CssHologram() {
  return (
    <>
      {/* BEHIND the globe: reflective floor, pedestal, light cone, beams */}
      <svg className="dash-holo-back" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="holoCone" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#63e6ff" stopOpacity="0.5" />
            <stop offset="60%" stopColor="#63e6ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#63e6ff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="holoDisc" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#1b2634" />
            <stop offset="70%" stopColor="#0c1220" />
            <stop offset="100%" stopColor="#060910" />
          </radialGradient>
          <linearGradient id="holoBeam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#63e6ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#63e6ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="150" cy="286" rx="96" ry="12" fill="#63e6ff" opacity="0.08" />
        <path className="dash-holo-cone" d="M126 262 L174 262 L232 150 L68 150 Z" fill="url(#holoCone)" />
        {[110, 135, 165, 190].map((x) => (
          <rect key={x} x={x} y="150" width="1.4" height="112" fill="url(#holoBeam)" opacity="0.5" />
        ))}
        <ellipse cx="150" cy="276" rx="74" ry="15" fill="url(#holoDisc)" stroke="#63e6ff" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="150" cy="270" rx="58" ry="12" fill="#0a1018" stroke="#63e6ff" strokeOpacity="0.25" strokeWidth="1" />
        <ellipse cx="150" cy="264" rx="40" ry="8.5" fill="#0e1622" stroke="#63e6ff" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="150" cy="262" rx="24" ry="5" fill="#63e6ff" opacity="0.22" />
      </svg>

      <div className="dash-holo-globe">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <circle cx="50" cy="50" r="49" fill="none" stroke="#63e6ff" strokeOpacity="0.5" strokeWidth="0.6" />
          {[10, 22, 34].map((rx) => (
            <ellipse key={rx} cx="50" cy="50" rx={rx} ry="49" fill="none" stroke="#63e6ff" strokeOpacity="0.16" strokeWidth="0.5" />
          ))}
          <line x1="50" y1="1" x2="50" y2="99" stroke="#63e6ff" strokeOpacity="0.18" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="dash-holo-scan" />

      <svg className="dash-holo-front" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">
        <g className="dash-orbit-spin">
          <ellipse cx="150" cy="120" rx="128" ry="34" fill="none" stroke="#63e6ff" strokeOpacity="0.28" strokeWidth="1" transform="rotate(-18 150 120)" />
          <circle cx="278" cy="120" r="3" fill="#63e6ff" transform="rotate(-18 150 120)" />
        </g>
        <g className="dash-orbit-spin-rev">
          <ellipse cx="150" cy="120" rx="118" ry="30" fill="none" stroke="#7c5cff" strokeOpacity="0.3" strokeWidth="1" transform="rotate(22 150 120)" />
          <circle cx="32" cy="120" r="2.6" fill="#ff9b3d" transform="rotate(22 150 120)" />
        </g>
      </svg>
    </>
  );
}
