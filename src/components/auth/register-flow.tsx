"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Eye, EyeOff, AlertCircle, Check, ArrowLeft, ArrowRight, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  isSupabaseConfigured,
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY,
} from "@/lib/supabase/config";
import { PasswordStrength } from "@/components/auth/password-strength";
import { evaluatePassword } from "@/lib/auth/password";
import { usePwnedCheck } from "@/lib/auth/use-pwned-check";

/**
 * Five-step account creation.
 *
 * ARCHITECTURE NOTE — read before changing the submit path.
 *
 * 1. Where the answers go. Account creation returns no session until the
 *    account exists, and without a session RLS (correctly) rejects any write to
 *    profiles. A flow that collected five steps and then wrote to profiles at
 *    the end would silently discard everything the student typed. So every
 *    answer is held in local state and submitted ONCE as user metadata, and
 *    public.handle_new_user() maps that metadata into public.profiles at
 *    user-creation time. Do not "simplify" this into a post-signup write.
 *
 * 2. Why not supabase.auth.signUp(). The project has mailer_autoconfirm = false
 *    — a GoTrue platform setting the app cannot change from code — so signUp
 *    mails a confirmation link and returns no session, which is exactly the
 *    interruption this flow is meant not to have. The signup-direct Edge
 *    Function instead calls the admin API with email_confirm: true, creating an
 *    already-confirmed user and sending no mail. We then sign in normally, so
 *    the student lands in the app straight from "Create account".
 *
 *    If "Confirm email" is ever switched back on in the dashboard, this path
 *    keeps working: the account is created confirmed regardless.
 */

type Data = {
  email: string;
  password: string;
  fullName: string;
  preferredName: string;
  username: string;
  college: string;
  degree: string;
  branch: string;
  semester: string;
  year: string;
  rollNumber: string;
  learningGoals: string[];
  programmingLanguages: string[];
  interests: string[];
  careerGoal: string;
};

const EMPTY: Data = {
  email: "",
  password: "",
  fullName: "",
  preferredName: "",
  username: "",
  college: "Rajasthan Technical University",
  degree: "B.Tech",
  branch: "",
  semester: "",
  year: "",
  rollNumber: "",
  learningGoals: [],
  programmingLanguages: [],
  interests: [],
  careerGoal: "",
};

const BRANCHES = [
  "CSE - Artificial Intelligence",
  "Computer Science & Engineering",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Other",
];

const DEGREES = ["B.Tech", "M.Tech", "BCA", "MCA", "B.Sc", "M.Sc", "Diploma", "Other"];

const GOALS = [
  "Score higher in semester exams",
  "Actually understand, not memorise",
  "Build real projects",
  "Crack placements",
  "Prepare for GATE",
  "Fix weak fundamentals",
  "Stay consistent day to day",
];

const LANGUAGES = ["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL", "Go", "Rust", "Kotlin", "R"];

const INTERESTS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "App Development",
  "Data Science",
  "Cybersecurity",
  "Cloud & DevOps",
  "Competitive Programming",
  "Systems & OS",
  "Databases",
  "Networking",
  "Robotics",
];

const STEPS = ["Account", "You", "Studies", "Goals", "Review"] as const;

type UsernameState = "idle" | "checking" | "available" | "taken" | "invalid";

/* ── shared field primitives ─────────────────────────────────────────────── */

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-sm text-white outline-none transition-colors placeholder:text-[#8b849c] focus:border-[var(--auth-violet)] focus:ring-2 focus:ring-[var(--auth-violet)]/25 disabled:opacity-50";

function Field({
  label,
  htmlFor,
  hint,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="flex items-center gap-2 text-[13px] font-medium text-[#c9c4d6]">
        {label}
        {optional && <span className="text-[11px] font-normal text-[#8b849c]">optional</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-[#8b849c]">{hint}</p>}
    </div>
  );
}

function Chips({
  options,
  selected,
  onToggle,
  max,
  name,
}: {
  options: string[];
  selected: string[];
  onToggle: (v: string) => void;
  max?: number;
  name: string;
}) {
  const atMax = max !== undefined && selected.length >= max;
  return (
    <div role="group" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = selected.includes(o);
        const blocked = atMax && !on;
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            disabled={blocked}
            onClick={() => onToggle(o)}
            className={`rounded-full border px-3 py-1.5 text-[13px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] ${
              on
                ? "border-[var(--auth-violet)] bg-[var(--auth-violet)]/15 text-[var(--auth-violet-lit)]"
                : blocked
                  ? "cursor-not-allowed border-white/5 text-[#5c5670]"
                  : "border-white/10 text-[#a29db4] hover:border-white/25 hover:text-white"
            }`}
          >
            {on && <Check className="mr-1 inline h-3 w-3" aria-hidden="true" />}
            {o}
          </button>
        );
      })}
    </div>
  );
}

/* ── flow ────────────────────────────────────────────────────────────────── */

export function RegisterFlow({ next = "/academic" }: { next?: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(EMPTY);
  const [reveal, setReveal] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uname, setUname] = useState<UsernameState>("idle");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((p) => ({ ...p, [k]: v }));

  const toggle = (k: "learningGoals" | "programmingLanguages" | "interests", v: string, max?: number) =>
    setD((p) => {
      const cur = p[k];
      if (cur.includes(v)) return { ...p, [k]: cur.filter((x) => x !== v) };
      if (max !== undefined && cur.length >= max) return p;
      return { ...p, [k]: [...cur, v] };
    });

  // Move focus to the new step's heading so the flow is followable without a
  // mouse and announced by screen readers.
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  /* username availability — debounced, against the RLS-safe RPC */
  const checkUsername = useCallback(async (candidate: string) => {
    const c = candidate.trim().toLowerCase();
    if (!c) return setUname("idle");
    if (!/^[a-z][a-z0-9_]{2,19}$/.test(c)) return setUname("invalid");
    if (!isSupabaseConfigured()) return setUname("idle");

    setUname("checking");
    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("username_available", { candidate: c });
      if (error) return setUname("idle"); // Never block signup on a failed check.
      setUname(data ? "available" : "taken");
    } catch {
      setUname("idle");
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => void checkUsername(d.username), 450);
    return () => clearTimeout(t);
  }, [d.username, checkUsername]);

  /* per-step gating */
  const pwVerdict = evaluatePassword(d.password, {
    email: d.email,
    fullName: d.fullName,
    username: d.username,
    college: d.college,
  });

  // Only look up a password that already clears the local rules. A breach hit
  // blocks step 0; "unknown" (HIBP unreachable) deliberately does NOT — the
  // Edge Function runs the same check and is the authority.
  const { result: breach, checking: breachChecking } = usePwnedCheck(d.password, pwVerdict.acceptable);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim());

  const canAdvance = (() => {
    switch (step) {
      case 0:
        return emailOk && pwVerdict.acceptable && breach.status !== "breached";
      case 1:
        return d.fullName.trim().length >= 2 && (uname === "available" || d.username.trim() === "");
      case 2:
        return d.branch !== "" && d.semester !== "";
      case 3:
        return d.learningGoals.length > 0;
      default:
        return true;
    }
  })();

  async function submit() {
    setError(null);
    if (!isSupabaseConfigured()) {
      setError("Account creation is not configured on this deployment yet.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();

      // Keys here are read by handle_new_user() and allow-listed by the Edge
      // Function; renaming one silently drops that answer.
      const metadata = {
        full_name: d.fullName.trim(),
        preferred_name: d.preferredName.trim() || d.fullName.trim().split(/\s+/)[0] || "",
        username: d.username.trim().toLowerCase(),
        college: d.college.trim(),
        degree: d.degree,
        branch: d.branch,
        semester: d.semester,
        year: d.year,
        roll_number: d.rollNumber.trim(),
        learning_goals: d.learningGoals,
        programming_languages: d.programmingLanguages,
        interests: d.interests,
        career_goal: d.careerGoal.trim(),
        signup_step: "5",
      };

      const res = await fetch(`${SUPABASE_URL}/functions/v1/signup-direct`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: SUPABASE_PUBLISHABLE_KEY,
          Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ email: d.email.trim(), password: d.password, metadata }),
      });

      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !body.ok) {
        setError(body.error ?? "Could not create the account. Please try again.");
        setSubmitting(false);
        return;
      }

      // The account is created already confirmed, so this signs in immediately
      // and lands the student in the app — no inbox round-trip.
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: d.email.trim(),
        password: d.password,
      });

      if (signInError) {
        // The account exists; only the automatic sign-in failed. Say exactly
        // that rather than implying the registration was lost.
        setError("Your account was created, but signing you in failed. Try signing in from the login page.");
        setSubmitting(false);
        return;
      }

      router.push(next);
      router.refresh();
    } catch {
      setError("Could not reach the sign-up service. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <div>
      {/* progress */}
      <div className="mb-7">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#8b849c]">
            Step {step + 1} of {STEPS.length}
          </span>
          <span className="text-[11px] font-medium text-[var(--auth-violet-lit)]">{STEPS[step]}</span>
        </div>
        <div
          className="flex gap-1.5"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-label="Sign-up progress"
        >
          {STEPS.map((s, i) => (
            <span
              key={s}
              className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                i <= step ? "bg-[var(--auth-violet)]" : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </div>

      <div key={step} className="auth-slide-enter space-y-5">
        {/* ── 0. Account ─────────────────────────────────────────────────── */}
        {step === 0 && (
          <>
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-white outline-none">
              Create your account
            </h2>
            <Field label="Email" htmlFor="r-email">
              <input
                id="r-email"
                type="email"
                autoComplete="email"
                value={d.email}
                onChange={(e) => set("email", e.target.value)}
                className={inputCls}
                placeholder="you@example.com"
              />
            </Field>
            <Field label="Password" htmlFor="r-password">
              <div className="relative">
                <input
                  id="r-password"
                  type={reveal ? "text" : "password"}
                  autoComplete="new-password"
                  value={d.password}
                  onChange={(e) => set("password", e.target.value)}
                  className={`${inputCls} pr-11`}
                  placeholder="At least 12 characters"
                />
                <button
                  type="button"
                  onClick={() => setReveal((r) => !r)}
                  aria-label={reveal ? "Hide password" : "Show password"}
                  aria-pressed={reveal}
                  className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-[#8b849c] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)]"
                >
                  {reveal ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>
            <PasswordStrength
              password={d.password}
              context={{ email: d.email, fullName: d.fullName, username: d.username, college: d.college }}
              breach={breach}
              checking={breachChecking}
            />
          </>
        )}

        {/* ── 1. Identity ────────────────────────────────────────────────── */}
        {step === 1 && (
          <>
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-white outline-none">
              What should we call you?
            </h2>
            <Field label="Full name" htmlFor="r-name">
              <input
                id="r-name"
                autoComplete="name"
                value={d.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                className={inputCls}
                placeholder="Gautam Garg"
              />
            </Field>
            <Field label="Preferred name" htmlFor="r-pref" optional hint="What GIAx calls you day to day.">
              <input
                id="r-pref"
                value={d.preferredName}
                onChange={(e) => set("preferredName", e.target.value)}
                className={inputCls}
                placeholder={d.fullName.trim().split(/\s+/)[0] || "Gautam"}
              />
            </Field>
            <Field
              label="Username"
              htmlFor="r-user"
              optional
              hint="3–20 characters: letters, numbers and underscores, starting with a letter."
            >
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-[#8b849c]">
                  @
                </span>
                <input
                  id="r-user"
                  value={d.username}
                  onChange={(e) => set("username", e.target.value.replace(/\s/g, ""))}
                  className={`${inputCls} pl-8 pr-11`}
                  placeholder="gautam"
                  aria-describedby="r-user-state"
                />
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2">
                  {uname === "checking" && <Loader2 className="h-4 w-4 animate-spin text-[#8b849c]" />}
                  {uname === "available" && <Check className="h-4 w-4 text-emerald-400" />}
                  {(uname === "taken" || uname === "invalid") && <X className="h-4 w-4 text-red-400" />}
                </span>
              </div>
              <p id="r-user-state" role="status" className="min-h-[1rem] text-xs">
                {uname === "available" && <span className="text-emerald-400">@{d.username} is available.</span>}
                {uname === "taken" && <span className="text-red-400">That username is taken.</span>}
                {uname === "invalid" && (
                  <span className="text-red-400">Letters, numbers and underscores only — must start with a letter.</span>
                )}
              </p>
            </Field>
          </>
        )}

        {/* ── 2. Studies ─────────────────────────────────────────────────── */}
        {step === 2 && (
          <>
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-white outline-none">
              Where are you studying?
            </h2>
            <p className="text-sm text-[#a29db4]">
              This decides which syllabus GIAx loads — get it right and every page is about your course.
            </p>
            <Field label="College or university" htmlFor="r-college">
              <input
                id="r-college"
                value={d.college}
                onChange={(e) => set("college", e.target.value)}
                className={inputCls}
              />
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Degree" htmlFor="r-degree">
                <select id="r-degree" value={d.degree} onChange={(e) => set("degree", e.target.value)} className={inputCls}>
                  {DEGREES.map((x) => (
                    <option key={x} value={x} className="bg-[#0c0a12]">
                      {x}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Semester" htmlFor="r-sem">
                <select id="r-sem" value={d.semester} onChange={(e) => set("semester", e.target.value)} className={inputCls}>
                  <option value="" className="bg-[#0c0a12]">
                    Select…
                  </option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={String(n)} className="bg-[#0c0a12]">
                      Semester {n}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Branch" htmlFor="r-branch">
              <select id="r-branch" value={d.branch} onChange={(e) => set("branch", e.target.value)} className={inputCls}>
                <option value="" className="bg-[#0c0a12]">
                  Select…
                </option>
                {BRANCHES.map((x) => (
                  <option key={x} value={x} className="bg-[#0c0a12]">
                    {x}
                  </option>
                ))}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Year" htmlFor="r-year" optional>
                <select id="r-year" value={d.year} onChange={(e) => set("year", e.target.value)} className={inputCls}>
                  <option value="" className="bg-[#0c0a12]">
                    Select…
                  </option>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={String(n)} className="bg-[#0c0a12]">
                      Year {n}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Roll number" htmlFor="r-roll" optional>
                <input
                  id="r-roll"
                  value={d.rollNumber}
                  onChange={(e) => set("rollNumber", e.target.value)}
                  className={inputCls}
                  placeholder="23ESKCA001"
                />
              </Field>
            </div>
          </>
        )}

        {/* ── 3. Goals ───────────────────────────────────────────────────── */}
        {step === 3 && (
          <>
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-white outline-none">
              What are you here to do?
            </h2>
            <p className="text-sm text-[#a29db4]">
              GIAx weighs what it shows you against these. You can change them any time.
            </p>
            <Field label="Your goals" htmlFor="r-goals" hint="Pick at least one.">
              <div id="r-goals">
                <Chips
                  name="Learning goals"
                  options={GOALS}
                  selected={d.learningGoals}
                  onToggle={(v) => toggle("learningGoals", v)}
                />
              </div>
            </Field>
            <Field label="Languages you write" htmlFor="r-langs" optional>
              <div id="r-langs">
                <Chips
                  name="Programming languages"
                  options={LANGUAGES}
                  selected={d.programmingLanguages}
                  onToggle={(v) => toggle("programmingLanguages", v)}
                />
              </div>
            </Field>
            <Field label="Interests" htmlFor="r-int" optional hint="Up to five.">
              <div id="r-int">
                <Chips
                  name="Interests"
                  options={INTERESTS}
                  selected={d.interests}
                  onToggle={(v) => toggle("interests", v, 5)}
                  max={5}
                />
              </div>
            </Field>
            <Field label="Where you want to end up" htmlFor="r-career" optional>
              <input
                id="r-career"
                value={d.careerGoal}
                onChange={(e) => set("careerGoal", e.target.value)}
                className={inputCls}
                placeholder="Machine Learning Engineer"
              />
            </Field>
          </>
        )}

        {/* ── 4. Review ──────────────────────────────────────────────────── */}
        {step === 4 && (
          <>
            <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-white outline-none">
              Check this over
            </h2>
            <p className="text-sm text-[#a29db4]">
              Create the account and you go straight in — no email to confirm. All of this stays editable in
              Settings → Profile.
            </p>
            <dl className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] text-sm">
              {[
                ["Email", d.email],
                ["Name", d.fullName + (d.preferredName ? ` (${d.preferredName})` : "")],
                ["Username", d.username ? `@${d.username}` : "—"],
                ["College", d.college],
                ["Course", [d.degree, d.branch].filter(Boolean).join(" · ")],
                ["Semester", d.semester ? `Semester ${d.semester}${d.year ? ` · Year ${d.year}` : ""}` : "—"],
                ["Roll number", d.rollNumber || "—"],
                ["Goals", d.learningGoals.join(", ") || "—"],
                ["Languages", d.programmingLanguages.join(", ") || "—"],
                ["Interests", d.interests.join(", ") || "—"],
                ["Career goal", d.careerGoal || "—"],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4 px-4 py-2.5">
                  <dt className="w-28 shrink-0 text-[#8b849c]">{k}</dt>
                  <dd className="min-w-0 flex-1 break-words text-[#e8e5f0]">{v || "—"}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs leading-relaxed text-[#8b849c]">
              Creating an account means you accept that GIAx stores the above to run your workspace. Your data stays
              yours — row-level security means no other account can read it.
            </p>
          </>
        )}

        {error && (
          <p role="alert" className="flex items-start gap-2 text-sm text-red-400">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}

        {/* nav */}
        <div className="flex items-center gap-3 pt-1">
          {step > 0 && (
            <button
              type="button"
              onClick={() => {
                setError(null);
                setStep((s) => s - 1);
              }}
              disabled={submitting}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-[#c9c4d6] transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
          )}

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canAdvance}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--auth-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.7)] transition-all hover:bg-[#7c4ff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-40 active:scale-[0.99]"
            >
              Continue
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--auth-violet)] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(139,92,246,0.7)] transition-all hover:bg-[#7c4ff0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--auth-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--auth-bg)] disabled:cursor-not-allowed disabled:opacity-60 active:scale-[0.99]"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
              {submitting ? "Creating account…" : "Create account"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
