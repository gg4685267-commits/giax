/**
 * Exam-Readiness inference — runs the model trained by
 * `ml/train_readiness_model.py` entirely in the browser (zero backend).
 *
 * The Python pipeline standardizes features, fits a Ridge regressor for the
 * readiness score and a Logistic regressor for pass-probability, and exports
 * their standardized coefficients to `model-weights.ts`. Here we reproduce the
 * exact forward pass: standardize → linear combination → clamp / sigmoid.
 */
import { READINESS_MODEL } from "./model-weights";

export interface ReadinessFeatures {
  mastery: number; // 0..1
  quiz_accuracy: number; // 0..1
  coverage: number; // 0..1
  streak: number; // days
  days_to_exam: number; // days
  weak_ratio: number; // 0..1
  revisions: number; // count
  planned_hours: number; // hours
}

export interface FeatureContribution {
  feature: string;
  label: string;
  importance: number; // global model importance 0..1
  value: number; // raw live value
  impact: number; // signed contribution to THIS prediction (coef · z)
}

export type ReadinessBand = "At Risk" | "Needs Work" | "On Track" | "Exam Ready";

export interface ReadinessResult {
  score: number; // 0..100
  passProbability: number; // 0..1
  band: ReadinessBand;
  contributions: FeatureContribution[];
  metrics: Record<string, number | string | null>;
}

const LABELS: Record<string, string> = {
  mastery: "Syllabus Mastery",
  quiz_accuracy: "Quiz Accuracy",
  coverage: "Topic Coverage",
  streak: "Study Streak",
  days_to_exam: "Days to Exam",
  weak_ratio: "Weak-Topic Load",
  revisions: "Revision Depth",
  planned_hours: "Planned Hours",
};

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));

function bandFor(score: number): ReadinessBand {
  if (score >= 80) return "Exam Ready";
  if (score >= 60) return "On Track";
  if (score >= 40) return "Needs Work";
  return "At Risk";
}

export function predictReadiness(f: ReadinessFeatures): ReadinessResult {
  const m = READINESS_MODEL;
  const raw = [
    f.mastery,
    f.quiz_accuracy,
    f.coverage,
    f.streak,
    f.days_to_exam,
    f.weak_ratio,
    f.revisions,
    f.planned_hours,
  ];

  // Standardize with the training means/stds, then linear-combine.
  const z = raw.map((v, i) => (v - m.means[i]) / (m.stds[i] || 1));

  let score = m.score_intercept;
  let logit = m.pass_intercept;
  for (let i = 0; i < z.length; i++) {
    score += m.score_coef[i] * z[i];
    logit += m.pass_coef[i] * z[i];
  }
  score = clamp(score, 0, 100);

  const contributions: FeatureContribution[] = m.features.map((feature, i) => ({
    feature,
    label: LABELS[feature] ?? feature,
    importance: m.importances[i],
    value: raw[i],
    impact: m.score_coef[i] * z[i],
  }));

  return {
    score: Math.round(score),
    passProbability: sigmoid(logit),
    band: bandFor(score),
    contributions: contributions.sort((a, b) => b.importance - a.importance),
    metrics: m.metrics,
  };
}

/** Model provenance for the "how this works" UI. */
export const MODEL_INFO = {
  version: READINESS_MODEL.version,
  metrics: READINESS_MODEL.metrics,
};
