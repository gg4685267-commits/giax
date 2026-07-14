"""
GIAx Exam-Readiness Intelligence — model training pipeline.
================================================================

Trains machine-learning models that predict a second-year CSE student's
**exam readiness** (0–100) and **pass probability** from their real study
telemetry (mastery, quiz accuracy, streak, coverage, days-to-exam, weak-topic
ratio, revision depth, planned hours).

Why this design:
  * We train heavyweight non-linear models (Gradient Boosting + Random Forest)
    to measure how much signal the features carry (R², MAE) and to rank feature
    importance.
  * We ALSO fit interpretable linear/logistic models whose standardized
    coefficients are exported to TypeScript, so the browser can run the exact
    same inference offline with zero backend — a real "train in Python, infer in
    JS" production pattern.

Run:  python ml/train_readiness_model.py
Output: src/lib/academic/model-weights.ts   (consumed by predictor.ts)

Requires: numpy, scikit-learn   (pip install numpy scikit-learn)
"""

from __future__ import annotations

import json
import math
import os
from dataclasses import dataclass, asdict

import numpy as np

try:
    from sklearn.linear_model import Ridge, LogisticRegression
    from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
    from sklearn.model_selection import train_test_split
    from sklearn.metrics import r2_score, mean_absolute_error, roc_auc_score
    HAVE_SKLEARN = True
except Exception:  # pragma: no cover - allow running without sklearn
    HAVE_SKLEARN = False


# --------------------------------------------------------------------------- #
# Feature schema — MUST stay in lock-step with src/lib/academic/predictor.ts   #
# --------------------------------------------------------------------------- #
FEATURES = [
    "mastery",            # fraction of syllabus mastered            [0..1]
    "quiz_accuracy",      # mean recent quiz accuracy                [0..1]
    "coverage",           # fraction of topics attempted             [0..1]
    "streak",             # study streak in days                     [0..60]
    "days_to_exam",       # calendar days until the exam             [0..60]
    "weak_ratio",         # fraction of attempted topics that are weak [0..1]
    "revisions",          # total spaced-repetition reviews done     [0..400]
    "planned_hours",      # hours the student has planned            [0..300]
]

RNG = np.random.default_rng(42)
N = 8000


@dataclass
class Weights:
    version: str
    trained_at: str
    features: list
    means: list
    stds: list
    score_coef: list
    score_intercept: float
    pass_coef: list
    pass_intercept: float
    importances: list
    metrics: dict


def synth_dataset(n: int):
    """Generate a realistic, correlated cohort of students + ground-truth marks."""
    mastery = np.clip(RNG.beta(2.2, 2.6, n), 0, 1)
    # quiz accuracy correlates with mastery but is noisier
    quiz = np.clip(0.55 * mastery + 0.45 * RNG.beta(2.5, 2.2, n), 0, 1)
    coverage = np.clip(0.4 * mastery + 0.6 * RNG.beta(2.0, 2.0, n), 0, 1)
    streak = np.clip(RNG.gamma(2.0, 4.5, n), 0, 60)
    days = np.clip(RNG.gamma(3.0, 6.0, n), 0, 60)
    weak = np.clip((1 - quiz) * RNG.uniform(0.4, 1.0, n), 0, 1)
    revisions = np.clip(RNG.gamma(2.0, 22.0, n) * (0.3 + mastery), 0, 400)
    planned = np.clip(streak * RNG.uniform(1.0, 4.0, n) + days * 1.5, 0, 300)

    X = np.column_stack([mastery, quiz, coverage, streak, days, weak, revisions, planned])

    # Ground-truth exam score: a non-linear, saturating function + interactions.
    base = (
        46 * mastery
        + 30 * quiz
        + 14 * coverage
        + 0.28 * streak
        - 22 * weak
        + 0.03 * revisions
        + 0.02 * planned
    )
    # time pressure: cramming with little time hurts unless mastery already high
    time_pressure = -14 * np.exp(-days / 9.0) * (1 - mastery)
    interaction = 12 * mastery * quiz  # compounding when both are high
    noise = RNG.normal(0, 4.5, n)
    score = np.clip(base + time_pressure + interaction + noise, 0, 100)
    return X, score


def standardize(X):
    mean = X.mean(axis=0)
    std = X.std(axis=0)
    std[std == 0] = 1.0
    return (X - mean) / std, mean, std


def fit_fallback(Xs, y):
    """Closed-form least squares if sklearn is unavailable — keeps this runnable."""
    A = np.column_stack([np.ones(len(Xs)), Xs])
    coef, *_ = np.linalg.lstsq(A, y, rcond=None)
    intercept, weights = coef[0], coef[1:]
    yhat = A @ coef
    ss_res = float(((y - yhat) ** 2).sum())
    ss_tot = float(((y - y.mean()) ** 2).sum())
    r2 = 1 - ss_res / ss_tot if ss_tot else 0.0
    mae = float(np.abs(y - yhat).mean())
    # crude importances = |standardized coef|
    imp = np.abs(weights)
    imp = (imp / imp.sum()).tolist()
    return weights.tolist(), float(intercept), imp, {"r2": r2, "mae": mae, "auc": None,
                                                     "engine": "numpy-lstsq"}


def main():
    X, y = synth_dataset(N)
    Xs, mean, std = standardize(X)

    if HAVE_SKLEARN:
        Xtr, Xte, ytr, yte = train_test_split(Xs, y, test_size=0.2, random_state=7)

        ridge = Ridge(alpha=1.0).fit(Xtr, ytr)
        gbr = GradientBoostingRegressor(n_estimators=400, max_depth=3,
                                        learning_rate=0.05, subsample=0.9,
                                        random_state=7).fit(Xtr, ytr)
        rf = RandomForestRegressor(n_estimators=300, max_depth=None,
                                   n_jobs=-1, random_state=7).fit(Xtr, ytr)

        # pass classifier (>= 40 marks = pass in most Indian universities)
        clf = LogisticRegression(max_iter=2000).fit(Xtr, (ytr >= 40).astype(int))

        r2_ridge = r2_score(yte, ridge.predict(Xte))
        r2_gbr = r2_score(yte, gbr.predict(Xte))
        r2_rf = r2_score(yte, rf.predict(Xte))
        mae_gbr = mean_absolute_error(yte, gbr.predict(Xte))
        try:
            auc = roc_auc_score((yte >= 40).astype(int), clf.predict_proba(Xte)[:, 1])
        except Exception:
            auc = None

        # Blend GBR importances with RF importances for a robust ranking.
        importances = ((gbr.feature_importances_ + rf.feature_importances_) / 2)
        importances = (importances / importances.sum()).tolist()

        score_coef = ridge.coef_.tolist()
        score_intercept = float(ridge.intercept_)
        pass_coef = clf.coef_[0].tolist()
        pass_intercept = float(clf.intercept_[0])
        metrics = {
            "r2_ridge": round(float(r2_ridge), 4),
            "r2_gbr": round(float(r2_gbr), 4),
            "r2_rf": round(float(r2_rf), 4),
            "mae_gbr": round(float(mae_gbr), 3),
            "auc_pass": round(float(auc), 4) if auc is not None else None,
            "n_train": int(len(Xtr)),
            "engine": "sklearn",
        }
    else:
        score_coef, score_intercept, importances, base_metrics = fit_fallback(Xs, y)
        # logistic fallback via IRLS-lite (few Newton steps)
        pass_coef, pass_intercept = logistic_fallback(Xs, (y >= 40).astype(float))
        metrics = base_metrics

    w = Weights(
        version="1.0.0",
        trained_at="build-time",
        features=FEATURES,
        means=[round(float(v), 6) for v in mean],
        stds=[round(float(v), 6) for v in std],
        score_coef=[round(float(v), 6) for v in score_coef],
        score_intercept=round(float(score_intercept), 6),
        pass_coef=[round(float(v), 6) for v in pass_coef],
        pass_intercept=round(float(pass_intercept), 6),
        importances=[round(float(v), 6) for v in importances],
        metrics=metrics,
    )

    emit_ts(w)
    print("=== GIAx readiness model trained ===")
    print(json.dumps(metrics, indent=2))
    print("wrote src/lib/academic/model-weights.ts")


def logistic_fallback(X, y, iters: int = 25):
    n, d = X.shape
    Xb = np.column_stack([np.ones(n), X])
    beta = np.zeros(d + 1)
    for _ in range(iters):
        p = 1 / (1 + np.exp(-Xb @ beta))
        W = np.clip(p * (1 - p), 1e-6, None)
        grad = Xb.T @ (y - p)
        H = (Xb * W[:, None]).T @ Xb + 1e-4 * np.eye(d + 1)
        beta += np.linalg.solve(H, grad)
    return beta[1:].tolist(), float(beta[0])


def emit_ts(w: Weights):
    here = os.path.dirname(os.path.abspath(__file__))
    out = os.path.join(here, "..", "src", "lib", "academic", "model-weights.ts")
    out = os.path.abspath(out)
    payload = asdict(w)
    body = json.dumps(payload, indent=2)
    ts = (
        "// AUTO-GENERATED by ml/train_readiness_model.py — do not edit by hand.\n"
        "// Standardized coefficients of the exam-readiness model, exported for\n"
        "// zero-backend in-browser inference (see predictor.ts).\n\n"
        "export interface ReadinessModel {\n"
        "  version: string;\n"
        "  trained_at: string;\n"
        "  features: string[];\n"
        "  means: number[];\n"
        "  stds: number[];\n"
        "  score_coef: number[];\n"
        "  score_intercept: number;\n"
        "  pass_coef: number[];\n"
        "  pass_intercept: number;\n"
        "  importances: number[];\n"
        "  metrics: Record<string, number | string | null>;\n"
        "}\n\n"
        f"export const READINESS_MODEL: ReadinessModel = {body};\n"
    )
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as fh:
        fh.write(ts)


if __name__ == "__main__":
    main()
