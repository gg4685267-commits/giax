# COGNITA — The GIAx Academic Operating System Design Language

> **Cognita** is an original design language for GIAx, an Academic Operating System for
> second‑year CSE students. It is not derived from Apple, Stripe, Linear, Vercel, Notion,
> Active Theory, or any other product. Its organizing idea is **Calm Cognition**: the
> interface should spend the student's working memory on *learning*, never on decoding the UI.
>
> Codename metaphor — **"A quiet desk under good daylight."** Surfaces behave like sheets of
> paper on a desk; depth is expressed through *light*, not heavy shadow; text is *ink*; the
> single accent is a *Signal* that only appears when it means something.

- **Status:** v1.0 — production spec
- **Audience:** engineering, design, QA
- **Implements against:** Next.js (App Router) + Tailwind v4 + CSS custom properties (OKLCH) already present in `src/app/globals.css`.

---

## 0. How to read this document

Every token in this spec is **semantic** (named by role, never by literal value). The literal
values live in one place — the `:root` token layer (Appendix A) — so a theme swap never touches
a component. Engineers build from Sections 2–4; QA verifies against the checklists in Section 9.

---

# 1. Design Philosophy

### 1.1 Vision
A student opens GIAx the night before an exam, stressed, on a mid‑range phone. Cognita's job is
to make the *next right action* obvious in under three seconds, and to make hard concepts feel
*handleable*. The product should read like a calm, expert tutor's desk — organized, quiet,
confident — not like a dashboard competing for attention.

### 1.2 Design Principles
1. **One decision per view.** Each screen has exactly one primary action. Everything else is
   subordinate (secondary buttons, quiet links). If two actions look equal, one is wrong.
2. **Ink over chrome.** Content (text, formulas, diagrams) is the loudest thing on screen.
   Containers recede: hairline borders, low‑contrast surfaces, minimal shadow.
3. **Signal is scarce.** The accent color ("Signal") is reserved for *the* action or *the*
   status that matters right now. If everything is highlighted, nothing is.
4. **Show the map, then the step.** Always locate the student in the hierarchy
   (Semester → Subject → Unit → Topic) before asking them to act.
5. **State is honest.** Loading, empty, and error states are designed first‑class, never an
   afterthought. A blank region must always explain itself.
6. **Progress is earned and visible.** Mastery, streaks, and confidence are *computed from real
   activity* and rendered as calm, legible indicators — never decorative fake numbers.

### 1.3 Motion Principles (summary; full system in §6)
Motion in Cognita is **diegetic** — it exists only to answer three questions:
*Where did this come from? Where did it go? What should I look at now?*
Motion never celebrates itself. Default budget: **≤ 240ms**, **transform/opacity only**.

### 1.4 Cognitive Load Rules
- **Chunk to 5±2.** Never present more than ~7 sibling choices without grouping.
- **Progressive disclosure.** Depth (derivations, edge cases, alternate explanations) is opt‑in,
  behind a clearly labeled expander — never dumped inline.
- **Consistent object grammar.** A "Topic" looks and behaves identically everywhere it appears
  (card, search result, plan item). Recognition beats recall.
- **One reading column.** Body text is capped at a comfortable measure (65–75 characters).
- **No mystery meat.** Every icon that carries meaning is paired with a text label or an
  `aria-label`; icons are never the sole carrier of an action.

### 1.5 Learning Psychology (baked into the system)
- **Spacing & retrieval.** Revision surfaces are driven by an SM‑2 schedule (already in the
  engine). The UI visualizes *when* to review, not just *what*.
- **Desirable difficulty.** Quizzes reveal the explanation only *after* an answer is committed,
  so retrieval happens before feedback.
- **Zeigarnik & momentum.** Partially‑complete work (a plan, a unit) shows a resumable
  "continue" affordance to exploit the open‑loop pull toward completion.
- **Confidence calibration.** The Confidence Meter (§7) separates *feeling* of mastery from
  *measured* accuracy, surfacing over/under‑confidence gaps.

### 1.6 Student Experience Principles
- **Exam‑day first.** Every feature answers "does this raise the score?" Defaults favor
  high‑yield, high‑weightage topics.
- **Mobile is the primary device**, not an afterthought. Touch targets ≥ 44px; thumb‑reachable
  primary actions.
- **Fast beats fancy.** A 60fps list on a ₹10k phone outranks any hero animation.
- **Forgiving.** Destructive actions are reversible or confirmed; progress autosaves.

---

# 2. Design Tokens

All tokens are semantic. Values are illustrative OKLCH; the canonical set is in Appendix A and
maps onto the existing `--background`, `--primary`, etc. variables.

### 2.1 Typography — the "Register" scale
A modular scale (ratio ≈ 1.20) tuned for reading dense academic prose.

| Token | Role | Size / Line | Weight | Notes |
|---|---|---|---|---|
| `--type-display` | Page hero number/score | 60 / 1.0 | 700 | tabular‑nums for scores |
| `--type-title` | Page title | 34 / 1.15 | 700 | one per view |
| `--type-heading` | Section heading | 22 / 1.25 | 600 | |
| `--type-subheading` | Card heading | 18 / 1.3 | 600 | |
| `--type-body` | Reading text | 16 / 1.6 | 400 | measure 65–75ch |
| `--type-body-strong` | Emphasis in body | 16 / 1.6 | 600 | |
| `--type-caption` | Metadata, labels | 13 / 1.4 | 500 | |
| `--type-overline` | Eyebrow/category | 11 / 1.3 | 700 | uppercase, +0.06em tracking |
| `--type-mono` | Code, formulas | 14 / 1.55 | 450 | Geist Mono; ligatures off in code |

Rules: **max one `--type-title` per view**; headings never skip levels; code and formulas
always use `--type-mono`.

### 2.2 Spacing — 4px base
`--space-0:0 · 1:4 · 2:8 · 3:12 · 4:16 · 5:24 · 6:32 · 7:48 · 8:64 · 9:96`.
Component internal padding uses 2–5; section rhythm uses 5–7. Never hand‑roll off‑grid values.

### 2.3 Grid
- App shell: fixed 256px rail (desktop) + fluid content.
- Content max‑width **`--measure-wide: 1120px`**; reading pages **`--measure-read: 720px`**.
- 12‑column fluid grid inside content, gutter `--space-5 (24)`; collapses to 4‑col on mobile.

### 2.4 Surface hierarchy (the "Paper" model)
Depth is luminance, not shadow. Four layers only:

| Token | Layer | Use |
|---|---|---|
| `--surface-bedrock` | app background | the desk |
| `--surface-leaf` | primary cards | a sheet of paper |
| `--surface-raised` | popovers, menus, active card | a lifted sheet |
| `--surface-overlay` | dialogs, sheets | a sheet held up to the light |

Each step **+3–5% luminance** (dark theme) or **−2–3%** (light theme) from the one below, plus a
**hairline border** (`--border-hairline`). Shadow is optional and *soft* (see 2.5).

### 2.5 Elevation & Depth system
Cognita uses a **2‑signal depth model**: (1) luminance step (primary), (2) hairline border
(always). Shadow is a *tertiary* cue used sparingly.

| Token | Shadow | When |
|---|---|---|
| `--elev-flat` | none | inline content, list rows |
| `--elev-rest` | `0 1px 2px oklch(0 0 0 / .06)` | resting cards |
| `--elev-lift` | `0 6px 20px oklch(0 0 0 / .10)` | hover / active card, popover |
| `--elev-float` | `0 16px 48px oklch(0 0 0 / .18)` | dialogs, sheets |

Never stack a heavy shadow on a high‑luminance surface — pick one dominant depth cue per element.

### 2.6 Semantic colors
Neutrals do the work; color is meaning.

| Token | Meaning |
|---|---|
| `--ink-primary` | main text |
| `--ink-secondary` | supporting text |
| `--ink-tertiary` | placeholders, disabled |
| `--signal` | the single brand accent — primary action / active nav |
| `--signal-weak` | signal at 10–15% for tinted backgrounds |
| `--status-mastery` | verdant green — mastered |
| `--status-progress` | sky — in progress |
| `--status-review` | amber — due for revision |
| `--status-weak` | coral — weak topic / needs attention |
| `--status-locked` | slate — prerequisite not met |
| `--status-danger` | red — destructive / fail |

**Rule:** status colors are *never* used decoratively. `--signal` appears at most **twice** per
viewport (primary action + active location).

### 2.7 Icons
- One family, `lucide-react`, **1.75px stroke**, sized to the text baseline (16/20/24).
- Icons are decorative by default (`aria-hidden`) unless they are the sole content of a control,
  in which case they carry an `aria-label`.
- Status icons pair with status color *and* shape (✓ mastery, ◷ review, ! weak) so meaning
  survives color‑blindness.

### 2.8 Illustrations
Line‑based, single‑weight, monochrome + one Signal accent. Purpose: *explain*, never decorate —
used for empty states and concept diagrams. No stock 3D, no gradients meshes.

### 2.9 Charts
- Categorical palette derived from status tokens; sequential = luminance ramp of a single hue.
- Always labeled directly (no legend hunting) where space allows; axis text `--type-caption`.
- Respect `prefers-reduced-motion` (no entrance sweeps when set).

### 2.10 Motion tokens (see §6 for the language)
`--motion-instant:90ms · --motion-quick:160ms · --motion-settle:240ms · --motion-deliberate:360ms`.
Easings: `--ease-settle:cubic-bezier(.2,.8,.2,1)` (default),
`--ease-reveal:cubic-bezier(.16,1,.3,1)` (enter), `--ease-exit:cubic-bezier(.4,0,1,1)`.

### 2.11 Focus
`--focus-ring: 0 0 0 2px var(--surface-bedrock), 0 0 0 4px var(--signal)` — a 2px offset ring so
focus is visible on any surface. **Never remove focus outlines**; `:focus-visible` only.

### 2.12 Selection
Text selection uses `--signal-weak` background with `--ink-primary` text (AA guaranteed).

### 2.13 States (universal)
Every interactive element defines: `rest · hover · active · focus-visible · disabled · loading ·
selected`. Disabled = `--ink-tertiary` + `cursor:not-allowed` + `aria-disabled`, never removed
from the DOM (keeps layout stable).

### 2.14 Density
Two densities via a `data-density` attribute: `comfortable` (default, mobile & study) and
`compact` (data tables, trackers on desktop). Density changes spacing tokens only, never type.

### 2.15 Breakpoints
`sm:640 · md:768 · lg:1024 · xl:1280`. The 256px rail appears at `md`; below it becomes a bottom
tab bar + sheet nav.

### 2.16 Z‑index scale
`--z-base:0 · --z-sticky:10 · --z-rail:40 · --z-overlay:50 · --z-dialog:60 · --z-toast:70 ·
--z-max:100`. Never invent ad‑hoc z values.

### 2.17 Glass effects (restrained)
Glass is used **only** for the sticky action bar and the command palette — surfaces that float
*over scrolling content* and must stay legible. Recipe: `background: var(--surface-raised)/70;
backdrop-filter: blur(12px) saturate(1.1); border-top: 1px solid var(--border-hairline)`.
Never glass over text the user must read; never on mobile lists (GPU cost).

---

# 3. Component Standards

Each component is specified with: **Purpose · Anatomy · Variants · Sizes · States ·
Accessibility · Keyboard · Pointer · Touch · Responsive · Overflow · Loading · Error · Empty ·
Animation · Acceptance · QA.** Below are the load‑bearing components; all others follow the same
template.

### 3.1 Button
- **Purpose:** trigger one action.
- **Anatomy:** `[optional leading icon] label [optional trailing icon]`.
- **Variants:** `primary` (Signal fill), `secondary` (surface + hairline), `ghost` (text only),
  `danger` (destructive). Exactly one `primary` per view.
- **Sizes:** `sm 32` · `md 40` (default) · `lg 48`. Touch: min hit area 44px even for `sm`.
- **States:** rest/hover(+4% lum)/active(scale .98)/focus‑visible(ring)/disabled/loading(spinner
  replaces leading icon, label stays, width locked to prevent reflow).
- **A11y:** real `<button>`; `aria-busy` when loading; icon‑only buttons require `aria-label`.
- **Keyboard:** Enter/Space activate; focusable; visible focus ring.
- **Pointer:** whole surface clickable; cursor pointer; no drag.
- **Touch:** 44px min; no hover‑only affordance.
- **Responsive:** primary action becomes full‑width in the mobile sticky bar.
- **Overflow:** label truncates with ellipsis after 1 line; never wraps in `sm`.
- **Loading/Error/Empty:** loading per above; a failed action returns focus to the button and
  surfaces a toast.
- **Animation:** `--motion-instant` on press (scale), color `--motion-quick`.
- **Acceptance:** contrast ≥ 4.5:1 label; disabled ≥ 3:1; keyboard operable; no layout shift on
  loading.

### 3.2 Card (Leaf)
- **Purpose:** group one coherent object (a subject, a topic, a mission).
- **Anatomy:** container(`--surface-leaf`, `--radius-lg`, hairline) → optional header → body →
  optional footer/actions.
- **Variants:** `static`, `interactive` (whole card is a link — hover lift), `stat` (single KPI),
  `gradient` (subtle Signal wash for the one hero card).
- **States:** interactive cards get hover `--elev-lift` + −2px translateY; focus ring on the
  wrapping link.
- **A11y:** if the whole card is clickable, it is a single `<a>`/`<button>`; nested actions use
  `stopPropagation` and their own labels.
- **Responsive:** 3‑up → 2‑up → 1‑up across `lg/md/sm`.
- **Overflow:** body scrolls internally only in fixed‑height contexts; otherwise grows.
- **Empty:** stat cards show `—` with a caption, never `0` when data is simply absent.
- **Animation:** entrance `fade+rise 12px` staggered ≤ 40ms/item, capped at 400ms total.
- **QA:** one primary action max; hover state has a non‑color cue (elevation/translate).

### 3.3 Navigation Rail / Bottom Tabs
- **Purpose:** move between top‑level workspaces; show current location.
- **Anatomy:** brand → workspace switcher → nav items (icon+label) → settings pinned bottom.
- **States:** active item = `--signal` text + `--signal-weak` pill; `aria-current="page"`.
- **Keyboard:** Tab order top→bottom; arrow‑key roving optional.
- **Responsive:** rail at `md+`; below `md` becomes a 5‑item bottom tab bar (thumb zone) with a
  "More" sheet for overflow.
- **Acceptance:** the active route is always visually and programmatically indicated; **no rail
  link may point to a non‑existent route** (broken‑route gate).

### 3.4 Input / Field
- Label always present (visible or `aria-label`), 44px target, error text tied via
  `aria-describedby`, `aria-invalid` on error, helper text `--type-caption`.
- States: rest/focus(ring)/filled/error(coral border+message)/disabled.

### 3.5 Dialog & Sheet
- Focus trap, `Esc` closes, focus returns to invoker, backdrop `--surface-bedrock/60`,
  `role="dialog"` + `aria-modal`, `--elev-float`. Sheet = mobile‑origin dialog that slides from
  the edge it will return to.

### 3.6 Toast
- Non‑blocking, `role="status"` (polite) / `role="alert"` (errors), auto‑dismiss ≥ 5s, pauses on
  hover/focus, max 3 stacked, `--z-toast`.

### 3.7 Command Palette (⌘K)
- Global search over the curriculum (subjects, topics, formulas, PYQs, labs). `role="dialog"`,
  arrow‑key navigation, type‑ahead, empty state explains scope. Glass surface allowed.

### 3.8 Progress indicators
- **Bar:** `role="progressbar"` with `aria-valuenow/min/max`; fill = `--signal` or status color.
- **Ring:** see §7.3 (Mastery Ring) — same a11y contract.

*(Table, Tabs, Accordion, Tooltip, Badge, Avatar, Select, Popover follow the identical template;
they already exist in `src/components/ui` and should be audited against these criteria.)*

---

# 4. Motion Language — **"Focus Flow"**

An original, three‑verb motion system. Every animation is one of:

1. **Settle** — an element arrives at rest (enter): `fade + rise 8–12px`, `--motion-settle`,
   `--ease-reveal`. Used for cards, panels, results.
2. **Guide** — the user's eye is led from cause to effect (shared‑element / directional):
   the outgoing view exits toward, and the incoming enters from, the semantic direction of travel
   (forward = right→left; back = left→right; drill‑in = scale‑up from the tapped element).
3. **Pulse** — a *status* asks for attention exactly once (weak topic, due revision):
   a single 1.0→1.06→1.0 scale + opacity breathe, then stops. Never loops more than 2×.

**Laws of Focus Flow**
- Only `transform` and `opacity` animate (compositor‑only; no layout thrash).
- Nothing animates longer than `--motion-deliberate (360ms)`.
- Stagger is capped so a list never takes > 400ms to fully appear.
- Motion has *meaning or it's cut*. Decorative loops are banned.
- `prefers-reduced-motion: reduce` ⇒ all Settle/Guide collapse to a ≤ 80ms opacity fade; Pulse is
  removed entirely and replaced by a static ring/badge.

---

# 5. Academic Interaction Language

Original, learning‑specific interactions. Each turns invisible academic structure into something
a student can *see and manipulate*.

### 7.1 Concept Dependency Constellation
A force‑lite graph of a subject's topics where **edges are prerequisites** (from
`topic.prerequisites`). Mastered nodes glow `--status-mastery`; locked nodes are dim
`--status-locked` until their prerequisites are mastered. Tapping a node reveals its objectives
and a "study now" action. *Teaches the student the order of learning.*

### 7.2 Revision Timeline (SM‑2 curve)
A horizontal time ribbon showing each topic's **next review date** from the SM‑2 state. Cards
slide left as time passes; a "due today" band is highlighted `--status-review`. Completing a
review animates the card *forward* along the ribbon (Guide) to its next interval — the student
literally sees spacing expand as memory strengthens.

### 7.3 Topic Mastery Ring
A radial indicator (`role="progressbar"`) around a topic. The arc fills with `--status-mastery`
as mastery rises; the remaining arc is neutral. The ring **breathes once (Pulse)** when mastery
crosses a threshold (e.g., 80%). Center shows the percent in `--type-mono` tabular figures.

### 7.4 Weak‑Topic Indicator
A coral dot + `!` glyph on any topic whose measured quiz accuracy trails its self‑reported
confidence or falls below threshold. It **Pulses once** on first appearance, then rests as a
static badge. Aggregated into a "Focus Five" list — the five highest‑leverage weak topics.

### 7.5 Study Mission Card
The atomic unit of the daily plan: one card = one day's high‑yield batch (from the study‑plan
engine). Shows topics, total minutes, importance stars, and a single "Start mission" action.
Completing it collapses the card with a Settle‑exit and advances a streak.

### 7.6 Exam Preparation Timeline (countdown)
A calm countdown ribbon from *today* to *exam day*, segmented into "learn / revise / mock"
phases, with the syllabus‑coverage percentage tracking beneath it. Turns time pressure into a
plan, not panic.

### 7.7 Learning Confidence Meter
A dual‑track meter comparing **felt confidence** (student slider) vs **measured accuracy** (quiz
data). The gap is the teaching moment: over‑confidence (coral) or under‑confidence (sky) is named
explicitly with one suggested next action.

### 7.8 Memory Retention Curve
A per‑topic forgetting curve (Ebbinghaus‑style) that decays over time and *jumps back up* on each
review — visualizing why spaced revision beats cramming. Driven by SM‑2 interval + last‑review
timestamp.

**Shared contract:** every one of these is keyboard‑operable, has a text/table fallback
(screen‑reader users get the same data as a list), and respects reduced motion.

---

# 6. Accessibility (WCAG 2.2 AA — target AAA on text)

- **Contrast:** body text ≥ 7:1 (AAA) where feasible, never below 4.5:1; large text & UI ≥ 3:1;
  status colors validated in both themes.
- **Focus‑visible:** the 2‑px offset Signal ring on every focusable element; `:focus-visible`
  only so mouse users aren't distracted, keyboard users are never lost.
- **Keyboard navigation:** every interaction reachable and operable by keyboard; logical tab
  order; skip‑to‑content link; no keyboard traps (dialogs trap intentionally and release on Esc).
- **Screen readers:** semantic HTML first; ARIA only to fill gaps; live regions for async results
  (`role="status"`/`alert`); each academic viz has an equivalent data table/list.
- **Reduced motion:** `prefers-reduced-motion` honored globally (Focus Flow degrades to fades;
  Pulse removed).
- **High contrast / forced colors:** `forced-colors` media respected — borders and focus rings use
  system colors; never rely on color alone (status = color + icon + text).
- **Touch targets:** ≥ 44×44px with ≥ 8px spacing; primary action in the thumb zone on mobile.
- **Content:** target ≥ WCAG 2.2 AA success criteria including 2.4.11 focus‑not‑obscured and
  2.5.8 target size.

---

# 7. Performance

- **CSS‑first motion.** Prefer CSS transitions/animations; use JS (Framer Motion) only for
  orchestration (shared‑element, stagger, gesture). Animate only `transform`/`opacity`.
- **Core Web Vitals budget:** LCP < 2.0s (mid‑phone/3G‑fast), INP < 200ms, CLS < 0.05.
- **No layout shift:** reserve space for async content (skeletons match final dimensions);
  loading buttons lock width.
- **Code‑split heavy data:** curriculum datasets are dynamically imported per subject (already
  the pattern in `data/index.ts`); charts/graphs lazy‑load below the fold.
- **List virtualization** for any list > ~50 rows (PYQ explorer, flashcard decks, search).
- **Every animation must justify itself** against §4's laws or it is removed.

---

# 8. Documentation & Implementation Guide

**Context.** GIAx is an Academic OS for 2nd‑year CSE. Cognita governs all UI. It maps onto the
existing Tailwind v4 + OKLCH token layer; adopting it is *additive* (new semantic tokens alias
existing ones).

**Goals.** Calm, fast, accessible, learning‑effective UI with a unique identity.

**Adoption order (migration).**
1. Land the token layer (Appendix A) in `globals.css` as semantic aliases over existing vars.
   *No visual change yet* — this is a safe, non‑breaking step.
2. Point components at semantic tokens (`--ink-primary` instead of raw `--foreground`) file by
   file; audit each against §3's template.
3. Replace ad‑hoc motion with the three Focus‑Flow verbs; add the global reduced‑motion guard.
4. Introduce academic interactions (§5) as they are built, each with its data‑table fallback.
5. Run the QA checklist (§9) per screen before marking a route "done."

**Content standards.** Sentence case for UI; Title Case only for proper nouns and page titles;
numbers use tabular figures; never fabricate a metric — a score/streak/percentage must be
computed from real student data or shown as `—`.

**Anti‑patterns (banned).**
- More than one primary action per view.
- Signal/status color used decoratively.
- Icon‑only controls without `aria-label`.
- Looping/idle "ambient" animation; motion that animates `width/height/top/left`.
- Hardcoded scores, streaks, or progress.
- Removing focus outlines.
- Glass over body copy; glass on mobile lists.
- Two heavy depth cues on one element.

---

# 9. QA Checklist (per screen)

- [ ] Exactly one primary action; Signal appears ≤ 2× in the viewport.
- [ ] All text ≥ 4.5:1 (body ≥ 7:1 where feasible), verified in light **and** dark.
- [ ] Every interactive element is keyboard‑operable with a visible focus ring.
- [ ] Loading, empty, and error states exist and explain themselves.
- [ ] No layout shift on data load (CLS < 0.05); skeletons match final size.
- [ ] `prefers-reduced-motion` degrades all motion to fades; no Pulse loops.
- [ ] Status conveyed by color **and** icon/text (color‑blind safe).
- [ ] Touch targets ≥ 44px; primary action thumb‑reachable on mobile.
- [ ] No rail/nav link points to a non‑existent route.
- [ ] Any metric shown is computed from real data or renders `—`.
- [ ] Motion animates only transform/opacity, ≤ 360ms.
- [ ] Academic visualizations have a screen‑reader data equivalent.

---

## Appendix A — Semantic token layer (drop‑in, non‑breaking)

```css
/* Cognita semantic tokens — alias the existing OKLCH vars in globals.css.
   Adopting this file changes nothing visually; it gives components stable,
   role-named handles so a future re-theme touches only these lines. */
:root {
  /* ink */
  --ink-primary: var(--foreground);
  --ink-secondary: var(--muted-foreground);
  --ink-tertiary: color-mix(in oklch, var(--muted-foreground) 60%, transparent);

  /* signal + surfaces */
  --signal: var(--primary);
  --signal-weak: color-mix(in oklch, var(--primary) 12%, transparent);
  --surface-bedrock: var(--background);
  --surface-leaf: var(--card);
  --surface-raised: color-mix(in oklch, var(--card) 92%, white 8%);
  --surface-overlay: var(--popover);
  --border-hairline: var(--border);

  /* status */
  --status-mastery: oklch(0.72 0.17 152);
  --status-progress: oklch(0.70 0.15 240);
  --status-review: oklch(0.80 0.16 85);
  --status-weak: oklch(0.68 0.20 25);
  --status-locked: var(--muted-foreground);
  --status-danger: var(--destructive);

  /* elevation */
  --elev-rest: 0 1px 2px oklch(0 0 0 / .06);
  --elev-lift: 0 6px 20px oklch(0 0 0 / .10);
  --elev-float: 0 16px 48px oklch(0 0 0 / .18);

  /* motion */
  --motion-instant: 90ms;  --motion-quick: 160ms;
  --motion-settle: 240ms;  --motion-deliberate: 360ms;
  --ease-settle: cubic-bezier(.2,.8,.2,1);
  --ease-reveal: cubic-bezier(.16,1,.3,1);
  --ease-exit:   cubic-bezier(.4,0,1,1);

  /* focus + measure + z */
  --focus-ring: 0 0 0 2px var(--surface-bedrock), 0 0 0 4px var(--signal);
  --measure-read: 720px; --measure-wide: 1120px;
  --z-sticky:10; --z-rail:40; --z-overlay:50; --z-dialog:60; --z-toast:70;
}

@media (prefers-reduced-motion: reduce) {
  :root { --motion-instant:0ms; --motion-quick:80ms; --motion-settle:80ms; --motion-deliberate:80ms; }
}
```

## Appendix B — Focus Flow utilities (CSS)

```css
@keyframes cognita-settle { from { opacity:0; transform: translateY(10px); } to { opacity:1; transform:none; } }
@keyframes cognita-pulse  { 0%,100% { transform: scale(1); } 50% { transform: scale(1.06); } }

.cognita-settle { animation: cognita-settle var(--motion-settle) var(--ease-reveal) both; }
.cognita-pulse  { animation: cognita-pulse var(--motion-quick) var(--ease-settle) 2; }
:where(a,button,[tabindex]):focus-visible { outline: none; box-shadow: var(--focus-ring); border-radius: 8px; }

@media (prefers-reduced-motion: reduce) {
  .cognita-settle { animation: none; }
  .cognita-pulse  { animation: none; }
}
```

---

*Cognita v1.0 — an original design language for the GIAx Academic Operating System. Build calm.
Teach with every pixel.*
