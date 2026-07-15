# GIAx v2 — Architecture Spec (Personal Knowledge Model)

Scope: the 8 advanced features. Single user (Gautam, RTU CSE-AI Sem-3).
Optimised for **deep understanding**, incremental migration, AI advisory-only.
Stack-agnostic spec; current impl target = Next.js 16 + Supabase (RLS) + Vercel.

---

## 0. The spine

One model, four surfaces. Every feature reads/writes the **Personal Knowledge
Model (PKM)** — a per-concept state vector updated by atomic response events.

```
responses (atomic events)
   └─► concept_state      (mastery, stability/decay, calibration)
   └─► misconception_state (which wrong-model, how strong, decaying)
        └─► concept_edges  (prereq DAG) ──► root-cause tracing
             └─► forecast ──► scheduler ──► Focus / Mission Control / Studio / Gym
```

Design rule: **nothing derives state from a page.** Pages are projections of the PKM.

---

## A. DATA MODEL

### A.1 Corpus tables (shared, not per-user — no RLS needed, read-only to client)

**`concepts`** — nodes of the knowledge graph
| field | type | notes |
|---|---|---|
| id | text PK | `dsa.bst.traversal` (stable slug) |
| subject_id | text | `dsa`, `os`, `cn`, `dm`, `daa` … |
| unit | int | RTU unit number |
| title | text | "BST traversal" |
| kind | text | `concept` \| `skill` \| `formula` |
| exam_weight | numeric | mined from `pyq_patterns` (0..1) |
| difficulty | numeric | 1..5 prior |

**`concept_edges`** — the prerequisite DAG (the cross-subject differentiator)
| field | type | notes |
|---|---|---|
| from_concept | text FK→concepts | prerequisite |
| to_concept | text FK→concepts | dependent |
| relation | text | `prereq` \| `related` \| `applies_to` |
| strength | numeric | 0..1 confidence in the link |
PK `(from_concept, to_concept, relation)`. Must remain acyclic for `prereq`.

**`misconceptions`** — catalogue of *wrong mental models*
| field | type |
|---|---|
| id | text PK — `dsa.bst.confuses-inorder-with-preorder` |
| concept_id | text FK→concepts |
| label | text |
| explanation | text |
| repair_hint | text |

**`question_options`** — distractor → misconception tagging (the unlock for Feature 1)
| field | type |
|---|---|
| question_id | text |
| option_index | int |
| misconception_id | text FK→misconceptions, nullable |
PK `(question_id, option_index)`.

**`pyq_patterns`** — mined from the real OCR'd PYQ corpus
| field | type |
|---|---|
| id | uuid PK |
| subject_id | text |
| unit | int |
| archetype | text — "prove/derive", "trace algorithm", "compare", "numerical" |
| frequency | int — appearances across years |
| avg_marks | numeric |
| years | int[] |

### A.2 Per-user tables (RLS: `auth.uid() = user_id`)

**`responses`** — THE atomic event. Everything derives from this.
| field | type | notes |
|---|---|---|
| id | uuid PK | |
| user_id | uuid FK auth.users | RLS key |
| question_id | text | |
| concept_id | text FK→concepts | denormalised for fast rollups |
| subject_id | text | denormalised |
| chosen_index | int | |
| correct | boolean | |
| confidence | smallint | 0=guess,1=unsure,2=fairly,3=certain |
| misconception_id | text null | resolved via `question_options` |
| latency_ms | int | thinking time |
| paper_id | uuid null | groups an exam attempt |
| created_at | timestamptz | time-of-day signal |

**`concept_state`** — materialised PKM (one row per concept you've touched)
| field | type | notes |
|---|---|---|
| user_id | uuid | PK part |
| concept_id | text | PK part |
| mastery | numeric | 0..1 |
| stability | numeric | days until ~50% recall (decay) |
| last_seen_at | timestamptz | |
| reps | int | |
| lapses | int | |
| brier | numeric | running calibration error |
| updated_at | timestamptz | |
PK `(user_id, concept_id)`.

**`misconception_state`**
| field | type |
|---|---|
| user_id, misconception_id | PK |
| hits | int |
| last_hit_at | timestamptz |
| strength | numeric — decayed hit density |
| resolved | boolean |

**`energy_checkins`** — mood/energy (opt-out-able)
`id, user_id, mood smallint(1..5), energy smallint(1..5), note text, created_at`

**`exam_papers`**
`id, user_id, subject_id, blueprint jsonb, created_at, submitted_at, score, total`

**`autopsies`**
`id, user_id, paper_id FK, findings jsonb, plan jsonb, created_at`

**`readiness_snapshots`** — lets us calibrate *our own* predictions
`id, user_id, subject_id, exam_date, predicted, ci_low, ci_high, actual numeric null, created_at`

### A.3 Example records

```json
// responses — one tap, maximum signal
{
  "id": "9f1c…", "user_id": "889a…",
  "question_id": "dsa-q-142", "concept_id": "dsa.bst.traversal", "subject_id": "dsa",
  "chosen_index": 2, "correct": false, "confidence": 3,
  "misconception_id": "dsa.bst.confuses-inorder-with-preorder",
  "latency_ms": 8400, "paper_id": null, "created_at": "2026-07-14T23:41:02Z"
}
```
> `correct=false` + `confidence=3` ⇒ **CONFIDENTLY WRONG** — the highest-priority state in the system.

```json
// concept_state — the PKM vector
{ "user_id":"889a…","concept_id":"dsa.bst.traversal",
  "mastery":0.42,"stability":3.1,"reps":7,"lapses":3,"brier":0.31,
  "last_seen_at":"2026-07-14T23:41:02Z" }

// concept_edges — cross-subject root cause
{ "from_concept":"ds.heap.priority-queue","to_concept":"daa.graph.dijkstra",
  "relation":"prereq","strength":0.9 }

// autopsies — marks → misconception → root cause → dated repair
{ "paper_id":"a11e…",
  "findings":[{"marks_lost":6,"misconception_id":"dsa.bst.confuses-inorder-with-preorder",
               "root_concept":"dsa.tree.recursion-order","confidence":0.78}],
  "plan":[{"concept_id":"dsa.tree.recursion-order","when":"2026-07-15","minutes":25}] }
```

---

## B. BACKEND / API

All routes require an authenticated session; **RLS is the real authority** (defence in depth — never trust the route alone). All bodies zod-validated; all mutations rate-limited (`enforceRateLimit`). Current impl = Next.js server actions; REST shown for stack-agnosticism.

| # | Feature | Method / Path | Request | Response | Validation |
|---|---|---|---|---|---|
| 1 | Misconceptions | `POST /api/responses` | `{question_id, concept_id, chosen_index, correct, confidence, latency_ms, paper_id?}` | `{ok, misconception_id?, state_delta}` | confidence 0–3; latency 0–600000; ids ≤64 |
| 1 | | `GET /api/pkm/misconceptions?subject=` | — | `[{misconception_id,label,strength,hits,root_concept}]` | subject ∈ catalogue |
| 2 | Calibration | `GET /api/pkm/calibration?window=90d` | — | `{brier, bins:[{confidence,accuracy,n}], quadrants:{cw,ur,uw,cr}}` | window ≤ 365d |
| 3 | Prereq trace | `GET /api/pkm/trace?concept=` | — | `{root:[{concept_id,title,mastery,evidence,confidence}]}` | concept exists |
| 4 | Forecast | `GET /api/forecast?date=&subject=` | — | `[{concept_id, mastery_now, mastery_at_date, at_risk}]` | date ≤ +365d |
| 5 | Scheduler | `GET /api/schedule/next?minutes=` | — | `{concept_id, why, window, alternatives[]}` | minutes 5–240 |
| 5 | Check-in | `POST /api/checkins` | `{mood,energy,note?}` | `{ok}` | 1–5; note ≤200 |
| 6 | Exam sim | `POST /api/exam/generate` | `{subject_id, minutes, units?[]}` | `{paper_id, blueprint, questions[]}` | minutes 15–240 |
| 7 | Autopsy | `POST /api/exam/:id/submit` | `{responses[]}` | `{score, autopsy_id, findings[], plan[]}` | paper owned by caller |
| 8 | Readiness | `GET /api/readiness?subject=&date=` | — | `{estimate, ci_low, ci_high, drivers[], caveat}` | — |

**Never** exposed: any endpoint that writes a grade, or that returns a readiness *verdict* (your constraint — `estimate + interval + drivers` only).

---

## C. FRONTEND & UX — four surfaces, one spine

```
AppShell
├── ModeSwitcher            (Focus | Mission Control | Studio | Gym)  ← the anti-clutter device
├── FocusSurface            props:{next:NextAction}  state:{dismissed}
│   ├── NextActionCard      "Fix: confidently wrong on BST traversal · 25 min"
│   │                       interactions: Start | Snooze | Why this?
│   └── DailyGoalRing       props:{todayMinutes, goal}
├── MissionControl
│   ├── ReadinessGauge      props:{estimate, ci}  ← shows the INTERVAL, never a verdict
│   ├── ForecastChart       props:{series[], examDate}  interactions: date scrub
│   ├── CalibrationQuadrant props:{quadrants}  interactions: click → drill into set
│   └── MisconceptionTable  props:{rows[]}  interactions: sort, resolve, trace
├── Studio
│   ├── ConceptGraph        props:{nodes,edges,state}  interactions: zoom, focus, path-highlight
│   └── TracePanel          props:{trace[]}  "you didn't fail Dijkstra → you failed priority queues"
└── Gym
    ├── PaperRunner         props:{paper}  state:{index, answers, timeLeft}
    │   └── QuestionCard    + ConfidenceTap (0–3)   ← the whole of Feature 2 is this one control
    └── AutopsyReport       props:{findings, plan}  interactions: Approve plan (AI never auto-applies)
```

**States (every data component):** `loading` → skeleton (never spinner-on-empty-layout); `empty` → explains *what to do to generate this data* (a cold PKM is the default state, not an error); `error` → generic message + retry, details server-side only.

---

## D. LOGIC & ALGORITHMS (high-level)

```
# 1. Mastery update — Elo-ish, confidence-weighted
on response r:
  expected = mastery(concept)
  surprise = (r.correct ? 1 : 0) - expected
  weight   = 0.15 * confidence_multiplier(r.confidence)   # certain+wrong hurts most
  mastery += weight * surprise
  if !r.correct and r.confidence >= 2: mastery -= 0.05    # penalise false certainty

# 2. Calibration — Brier + reliability bins
brier = mean( (p_i - o_i)^2 )   # p from confidence→prob map, o = correct
quadrant(r) = r.correct
   ? (r.confidence>=2 ? CONFIDENT_RIGHT : UNSURE_RIGHT)
   : (r.confidence>=2 ? CONFIDENTLY_WRONG : UNSURE_WRONG)
priority = CONFIDENTLY_WRONG > UNSURE_RIGHT > UNSURE_WRONG > CONFIDENT_RIGHT
# rationale: fragile-but-right decays fastest; confidently-wrong never self-corrects

# 3. Decay / stability (FSRS-like, fitted per concept)
retention(t) = exp(-t / stability)
on successful review: stability *= (1 + 0.6*(1-retention_at_review))  # spacing effect
on lapse:             stability  = max(0.5, stability * 0.4)

# 4. Forecast to exam date
mastery_at(date) = mastery * retention(days_until(date))
at_risk = mastery_at(exam) < 0.6 AND exam_weight > 0.3

# 5. Prereq root-cause trace (reverse DAG walk)
trace(failed_concept):
  frontier = prereqs(failed_concept)
  rank by (low mastery) * (edge.strength) * (evidence: shared misconceptions)
  recurse upstream while parent.mastery < child.mastery - 0.15
  return earliest broken node + evidence

# 6. Chronotype
accuracy_by_hour = smooth(group(responses, hour(created_at)) → mean(correct))
sharp_windows    = top-2 contiguous hour bands, min n=30 responses
fatigue_slope    = regress(accuracy ~ minutes_into_session)
schedule: hard/at-risk concepts → sharp_windows; light review → elsewhere
# blend with energy_checkins when present; degrade gracefully when not

# 7. PYQ mining
archetype   = cluster(question_text embeddings) → label
weight(unit)= Σ marks(unit) / Σ marks(paper), averaged over years
blueprint   = sample questions matching real unit-weight + archetype mix
              biased toward at_risk concepts (adaptive)

# 8. Honest readiness
estimate = Σ_c ( mastery_at(exam, c) * exam_weight(c) ) / Σ_c exam_weight(c)
CI       = bootstrap over concept-level uncertainty (n_responses, brier)
drivers  = top ±contributors
# Store to readiness_snapshots; when real marks arrive, backfill `actual`
# → we calibrate OUR OWN predictor against reality. This is what the synthetic
#   Ridge model could never do.
```

---

## E. REFACTOR PATH (strangler-fig, site stays usable)

**Invariant:** never delete a surface until its replacement carries its traffic.

| Stage | Action | Risk control |
|---|---|---|
| 0 | Add corpus tables + `responses` + `concept_state`. Nothing reads them. | Pure addition; zero user-visible change |
| 1 | **Dual-write**: existing Mock Tests also emit `responses` (+ ConfidenceTap). Old `quiz_attempts` keeps working. | Both paths live; flag `pkm.capture` |
| 2 | Tag distractors → `question_options` (LLM-assisted, **human-approved**). Start with DSA+OS only. | Corpus work is incremental per subject |
| 3 | Ship **Calibration + Misconceptions** read-only in Mission Control. | Additive; flag `pkm.insights` |
| 4 | Ship **Forecast + Scheduler**; Study Plan reads PKM behind flag `plan.v2`; old plan is fallback. | A/B against old plan |
| 5 | Ship **Exam Simulator + Autopsy**; Mock Tests becomes an entry point into Gym. | Old mock route redirects |
| 6 | Replace Readiness AI with Honest Readiness; **delete `model-weights.ts` + `ml/train_readiness_model.py`**. | Only after snapshots show calibration |
| 7 | **Delete**: `/career/*`, `/resume`, `/interview`, `/jobs`, `/canvas`, `/academic/universe`, `/learning/*`. Collapse 4 nav surfaces → sidebar + ⌘K. | Redirect old routes; keep git history |

Order matters: **capture data before building insight before deleting the old thing.**

---

## PHASE 4 — QUALITY, PERFORMANCE, SECURITY

### 4.1 Performance
- **Cache:** corpus tables (`concepts`, `concept_edges`, `misconceptions`, `pyq_patterns`) are immutable per deploy → cache aggressively (`unstable_cache` / ISR). Per-user PKM is dynamic — never cache across users.
- **Materialise, don't recompute:** `concept_state` is written on each response; Mission Control reads one indexed query, not a scan of `responses`.
- **Rendering:** corpus/content pages → static/ISR. PKM surfaces → dynamic (already forced by the nonce-CSP). Graph + charts → `next/dynamic` lazy (three/echarts are the heavy deps).
- **Indexes:** `responses(user_id, created_at desc)`, `responses(user_id, concept_id)`, `concept_state(user_id, mastery)`.
- **Metrics:** p95 action latency; `responses` write success rate; **prediction calibration** (readiness `predicted` vs `actual`) — the only metric that proves the product works; % of plan items you actually complete.

### 4.2 Security & privacy
- **Sensitive:** `energy_checkins` (mood) > `responses` (a map of your weaknesses) > grades > profile. Mood is the most sensitive thing in the system.
- **Protection:** RLS owner-only on every per-user table (already the pattern); corpus tables read-only; no service_role key in the app; server actions validated + rate-limited; error text never echoes upstream detail.
- **Student control (all four, non-negotiable for this data):**
  - **Export** — extend the existing `/settings/data` export to the new tables.
  - **Delete** — existing `delete_current_user()` RPC already cascades (new tables must use `on delete cascade`).
  - **Granular opt-out** — `profiles.telemetry_flags jsonb`: `{timing, errors, confidence, mood}`. Turning **mood** off must degrade the scheduler gracefully, not break it.
  - **Retention** — auto-purge raw `responses` older than N months while keeping `concept_state` (insight without indefinite raw history).
- **AI boundaries (your rules, enforced in code not prose):** readiness returns `{estimate, ci, drivers}` — no verdict field exists; scheduler writes only `proposed_plan` requiring approval; the Socratic explainer is prompt-constrained and never returns submittable prose. Untrusted content stays fenced (`src/server/ai/guard.ts`).

### 4.3 Rollout
- **MVP slice (2 weeks):** Features **1 + 2 + 7** — ConfidenceTap on existing mock tests → `responses` → Calibration quadrant + Misconception table + Autopsy. Smallest thing that produces the "you are confidently wrong about X" moment. Requires only DSA distractor tagging.
- **Flags:** `pkm.capture`, `pkm.insights`, `plan.v2`, `gym.simulator`, `readiness.honest` (row in `profiles.feature_flags jsonb`).
- **A/B (n=1, so use time-slicing):** alternate weeks old-plan vs `plan.v2`; compare next-week retention on scheduled concepts. Honest caveat: **n=1 means this is directional, not significant.**
- **Feedback loop:** one question after each autopsy — *"did this root cause feel right?"* → stored as label → improves the tracer. That's your training signal, and unlike the synthetic model, it's real.

---

## Honest limits
- The concept graph + distractor tagging is **real curation work**. The system is only as good as that corpus. There is no shortcut, and an LLM pass must be human-approved.
- n=1 means every "model" here is a personal heuristic, not science. Calibrating predictions against your real marks is the only defensible validation — hence `readiness_snapshots`.
- Mood data is high-cost/low-yield early. Ship it last, keep it optional.
