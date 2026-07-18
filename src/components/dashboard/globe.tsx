/**
 * Holographic Earth projection — pure SVG/CSS, no WebGL, no external image.
 *
 * A projector pedestal casts a cone of light up into a gridded, slowly rotating
 * globe ringed by orbital arcs. Chosen over both a three.js Earth (a WebGL loop
 * never lets the page idle and drains mobile battery) and a stock render (the
 * CSP blocks external image hosts, and provenance/licensing is unknown). This
 * renders on every device and the global reduced-motion rule stills it for free.
 *
 * The two SVG layers and the CSS globe share one 300×300 coordinate space; the
 * globe is centred at (150,120) with radius 100 (see .dash-holo-globe in
 * globals.css), so meridians, orbits and pedestal all line up.
 */
export default function Globe() {
  return (
    <div className="dash-holo" aria-hidden>
      <div className="dash-holo-glow" />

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

        {/* reflective floor */}
        <ellipse cx="150" cy="286" rx="96" ry="12" fill="#63e6ff" opacity="0.08" />

        {/* light cone from pedestal up into the globe */}
        <path className="dash-holo-cone" d="M126 262 L174 262 L232 150 L68 150 Z" fill="url(#holoCone)" />

        {/* thin vertical beams */}
        {[110, 135, 165, 190].map((x) => (
          <rect key={x} x={x} y="150" width="1.4" height="112" fill="url(#holoBeam)" opacity="0.5" />
        ))}

        {/* projector pedestal — stacked perspective discs */}
        <ellipse cx="150" cy="276" rx="74" ry="15" fill="url(#holoDisc)" stroke="#63e6ff" strokeOpacity="0.35" strokeWidth="1" />
        <ellipse cx="150" cy="270" rx="58" ry="12" fill="#0a1018" stroke="#63e6ff" strokeOpacity="0.25" strokeWidth="1" />
        <ellipse cx="150" cy="264" rx="40" ry="8.5" fill="#0e1622" stroke="#63e6ff" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="150" cy="262" rx="24" ry="5" fill="#63e6ff" opacity="0.22" />
      </svg>

      {/* THE GLOBE (CSS) + its meridian grid (SVG, auto-aligned to the globe box) */}
      <div className="dash-holo-globe">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          {/* rim */}
          <circle cx="50" cy="50" r="49" fill="none" stroke="#63e6ff" strokeOpacity="0.5" strokeWidth="0.6" />
          {/* meridians — ellipses of shrinking width read as longitude lines */}
          {[10, 22, 34].map((rx) => (
            <ellipse key={rx} cx="50" cy="50" rx={rx} ry="49" fill="none" stroke="#63e6ff" strokeOpacity="0.16" strokeWidth="0.5" />
          ))}
          <line x1="50" y1="1" x2="50" y2="99" stroke="#63e6ff" strokeOpacity="0.18" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="dash-holo-scan" />

      {/* IN FRONT: orbital arcs with satellites */}
      <svg className="dash-holo-front" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid meet">
        <g className="dash-orbit-spin">
          <ellipse cx="150" cy="120" rx="128" ry="34" fill="none" stroke="#63e6ff" strokeOpacity="0.28" strokeWidth="1"
            transform="rotate(-18 150 120)" />
          <circle cx="278" cy="120" r="3" fill="#63e6ff" transform="rotate(-18 150 120)">
          </circle>
        </g>
        <g className="dash-orbit-spin-rev">
          <ellipse cx="150" cy="120" rx="118" ry="30" fill="none" stroke="#7c5cff" strokeOpacity="0.3" strokeWidth="1"
            transform="rotate(22 150 120)" />
          <circle cx="32" cy="120" r="2.6" fill="#ff9b3d" transform="rotate(22 150 120)" />
        </g>
      </svg>
    </div>
  );
}
