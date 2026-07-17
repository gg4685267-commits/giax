/**
 * The hero globe — pure CSS/SVG, no WebGL.
 *
 * A dotted "surface" scrolls inside a spherically-shaded circle, which reads as
 * a slowly rotating planet. Chosen over a three.js version deliberately: a
 * continuous WebGL render loop keeps the page from ever going idle (it pegs a
 * core and drains mobile battery), whereas this renders once and animates via
 * compositor-only CSS. It is self-contained (no textures the CSP would block),
 * works on every device, and the global reduced-motion rule stops the spin for
 * free — so no client hooks are needed.
 */
export default function Globe() {
  return (
    <div className="relative h-full w-full" aria-hidden>
      <div className="dash-orbit-ring dash-orbit-spin" />
      <div className="dash-globe" />
    </div>
  );
}
