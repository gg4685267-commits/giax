/**
 * Password policy for GIAx.
 *
 * Deliberately honest about its limits. Everything here is computable offline,
 * in the browser, with no network call:
 *   - length / character-class composition
 *   - a bundled list of the passwords that actually get guessed first
 *   - personal-information reuse (your own name, email, handle, college)
 *   - keyboard walks, runs, and single-character padding
 *
 * What it does NOT do is tell you whether a password has appeared in a real
 * breach corpus. That requires a k-anonymity lookup against HaveIBeenPwned,
 * which Supabase performs server-side when "Leaked password protection" is
 * enabled in Auth → Policies. This module reports that as an unknown rather
 * than implying a check it never ran — see `breachCheck` in PasswordVerdict.
 */

export const MIN_LENGTH = 12;
export const MAX_LENGTH = 72; // bcrypt truncates beyond 72 bytes; refuse rather than silently cut.

/**
 * The passwords that get tried first. Sourced from the perennial top entries of
 * public breach compilations (rockyou / SecLists "10-million-password-list"),
 * plus the terms specific to this product and its users — a student at RTU
 * reaching for a "clever" password reaches for these.
 *
 * A full breach corpus cannot ship in a JS bundle. This list exists to reject
 * the guessable head of the distribution instantly and offline; the long tail is
 * what the HIBP check above is for.
 */
const COMMON_PASSWORDS = new Set([
  "123456", "password", "123456789", "12345678", "12345", "qwerty", "1234567",
  "111111", "1234567890", "123123", "abc123", "1234", "password1", "iloveyou",
  "000000", "qwerty123", "zaq12wsx", "dragon", "sunshine", "princess", "letmein",
  "654321", "monkey", "27653", "1qaz2wsx", "123321", "qwertyuiop", "superman",
  "asdfghjkl", "trustno1", "welcome", "admin", "login", "master", "hello",
  "freedom", "whatever", "qazwsx", "football", "baseball", "starwars", "computer",
  "michael", "shadow", "jesus", "ninja", "mustang", "password123", "123qwe",
  "changeme", "secret", "summer", "winter", "spring", "autumn", "google",
  "facebook", "internet", "samsung", "android", "iphone", "windows", "linux",
  "root", "toor", "test", "guest", "user", "demo", "temp", "pass", "passw0rd",
  "p@ssword", "p@ssw0rd", "qwerty1234", "asdf1234", "zxcvbnm", "1q2w3e4r",
  "1q2w3e4r5t", "q1w2e3r4", "aaaaaa", "abcdef", "abcd1234", "letmein123",
  "welcome123", "admin123", "root123", "test123", "hello123", "love123",
  "india123", "bharat", "namaste", "cricket", "sachin", "dhoni", "kohli",
  "chennai", "mumbai", "delhi", "bangalore", "jaipur", "rajasthan", "kota",
  // Product- and context-specific: the "clever" choices for this exact app.
  "giax", "giax123", "giaxos", "academic", "student", "college", "university",
  "engineer", "engineering", "btech", "computer1", "semester", "exam", "study",
  "rtu", "rtu123", "rtujaipur", "cseai", "csestudent", "topper", "toppergiax",
]);

/** Rows used to detect straight keyboard walks such as "qwertyui" or "asdfgh". */
const KEYBOARD_ROWS = [
  "`1234567890-=",
  "qwertyuiop[]\\",
  "asdfghjkl;'",
  "zxcvbnm,./",
];

const SEQUENCES = ["abcdefghijklmnopqrstuvwxyz", "0123456789"];

export type Strength = "unusable" | "weak" | "fair" | "strong" | "excellent";

export type PasswordRule = {
  id: string;
  label: string;
  passed: boolean;
};

export type PasswordVerdict = {
  rules: PasswordRule[];
  /** 0–100. Composition earns most of it; predictability takes it away. */
  score: number;
  strength: Strength;
  /** True only when every hard rule passes — this gates the submit button. */
  acceptable: boolean;
  /** Human-readable reasons it is guessable. Empty when nothing was detected. */
  warnings: string[];
  /**
   * Honest status of the breach-corpus check, which this module cannot perform.
   * "server" means Supabase will reject a breached password at signUp time.
   */
  breachCheck: "server" | "disabled";
  /** Rough offline-cracking estimate, for intuition rather than precision. */
  crackTime: string;
};

/** Personal details a password must not simply restate. */
export type PersonalContext = {
  email?: string;
  fullName?: string;
  username?: string;
  college?: string;
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    // Undo the substitutions people believe make a password strong.
    .replace(/[@4]/g, "a")
    .replace(/[3]/g, "e")
    .replace(/[1!|]/g, "i")
    .replace(/[0]/g, "o")
    .replace(/[$5]/g, "s")
    .replace(/[7]/g, "t");

/** Strip trailing/leading digits and symbols so "password2024!" reduces to "password". */
const stripPadding = (s: string) => s.replace(/[^a-z]+$/i, "").replace(/^[^a-z]+/i, "");

function hasKeyboardWalk(pw: string): boolean {
  const lower = pw.toLowerCase();
  for (const row of KEYBOARD_ROWS) {
    for (let i = 0; i + 4 <= row.length; i++) {
      const run = row.slice(i, i + 4);
      if (lower.includes(run) || lower.includes([...run].reverse().join(""))) return true;
    }
  }
  return false;
}

function hasSequence(pw: string): boolean {
  const lower = pw.toLowerCase();
  for (const seq of SEQUENCES) {
    for (let i = 0; i + 4 <= seq.length; i++) {
      const run = seq.slice(i, i + 4);
      if (lower.includes(run) || lower.includes([...run].reverse().join(""))) return true;
    }
  }
  return false;
}

/** "aaaaaa" or "abababab" — high length, near-zero entropy. */
function hasRepetition(pw: string): boolean {
  if (/(.)\1{2,}/.test(pw)) return true;
  for (let unit = 1; unit <= 4; unit++) {
    if (pw.length >= unit * 3) {
      const chunk = pw.slice(0, unit);
      if (chunk.repeat(Math.ceil(pw.length / unit)).slice(0, pw.length) === pw) return true;
    }
  }
  return false;
}

/**
 * Reduce a password to the forms an attacker's rule engine would try.
 *
 * Order matters and cuts both ways: leet-substituting first turns the "123!" in
 * "P@ssw0rd123!" into letters, after which padding can no longer be stripped;
 * stripping first loses nothing but leaves "p@ssw0rd" un-normalized. Both orders
 * are therefore generated, and the password is guessable if ANY form matches.
 */
function candidateForms(pw: string): string[] {
  const lower = pw.toLowerCase();
  return [
    lower,
    normalize(lower),
    stripPadding(lower),
    normalize(stripPadding(lower)),
    stripPadding(normalize(lower)),
  ];
}

/**
 * Entries at least this long are also matched as substrings — "password" buried
 * in a longer string is still the part an attacker guesses. Shorter entries
 * ("test", "pass", "love") must match exactly, or they would fire on the
 * innocent letter runs inside real passphrases.
 */
const SUBSTRING_MIN = 5;

function isDictionaryWord(pw: string): boolean {
  const forms = candidateForms(pw);

  for (const form of forms) {
    if (form.length >= 4 && COMMON_PASSWORDS.has(form)) return true;
  }
  for (const entry of COMMON_PASSWORDS) {
    if (entry.length < SUBSTRING_MIN) continue;
    if (forms.some((f) => f.includes(entry))) return true;
  }
  return false;
}

/** Tokens from personal details that are long enough to matter. */
function personalTokens(ctx: PersonalContext): string[] {
  const raw: string[] = [];
  if (ctx.email) raw.push(ctx.email.split("@")[0] ?? "");
  if (ctx.fullName) raw.push(...ctx.fullName.split(/\s+/));
  if (ctx.username) raw.push(ctx.username);
  if (ctx.college) raw.push(...ctx.college.split(/\s+/));
  return raw
    .map((t) => normalize(t.trim()))
    .filter((t) => t.length >= 4);
}

/** Search-space estimate against an offline attacker at ~10^11 guesses/sec. */
function estimateCrackTime(pw: string, penalized: boolean): string {
  if (!pw) return "instantly";
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
  if (pool === 0) return "instantly";

  // A password matching a known pattern is not searched by brute force at all;
  // reporting its raw search space would be a lie.
  if (penalized) return "instantly (it is on a guessing list)";

  const guesses = Math.pow(pool, pw.length) / 2;
  const seconds = guesses / 1e11;

  if (seconds < 1) return "instantly";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3_600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86_400) return `${Math.round(seconds / 3_600)} hours`;
  if (seconds < 2_592_000) return `${Math.round(seconds / 86_400)} days`;
  if (seconds < 31_536_000) return `${Math.round(seconds / 2_592_000)} months`;
  const years = seconds / 31_536_000;
  if (years < 1_000) return `${Math.round(years)} years`;
  if (years < 1e6) return `${Math.round(years / 1_000)}k years`;
  if (years < 1e9) return `${Math.round(years / 1e6)} million years`;
  return "centuries";
}

export function evaluatePassword(
  password: string,
  ctx: PersonalContext = {},
  opts: { breachProtectionEnabled?: boolean } = {},
): PasswordVerdict {
  const pw = password ?? "";

  const rules: PasswordRule[] = [
    { id: "length", label: `At least ${MIN_LENGTH} characters`, passed: pw.length >= MIN_LENGTH },
    { id: "upper", label: "One uppercase letter", passed: /[A-Z]/.test(pw) },
    { id: "lower", label: "One lowercase letter", passed: /[a-z]/.test(pw) },
    { id: "number", label: "One number", passed: /[0-9]/.test(pw) },
    { id: "symbol", label: "One symbol", passed: /[^A-Za-z0-9]/.test(pw) },
  ];

  const warnings: string[] = [];
  const n = normalize(pw);

  if (pw.length > MAX_LENGTH) {
    warnings.push(`Longer than ${MAX_LENGTH} characters — the extra characters would be ignored.`);
  }
  if (pw && isDictionaryWord(pw)) {
    warnings.push("This is one of the first passwords an attacker tries.");
  }
  for (const token of personalTokens(ctx)) {
    if (n.includes(token)) {
      warnings.push("Contains your own details — the first thing someone targeting you would guess.");
      break;
    }
  }
  if (pw.length >= 6 && hasKeyboardWalk(pw)) warnings.push("Contains a straight run across the keyboard.");
  if (pw.length >= 6 && hasSequence(pw)) warnings.push("Contains a predictable sequence like “abcd” or “1234”.");
  if (pw.length >= 6 && hasRepetition(pw)) warnings.push("Repeats a short pattern, so it is far weaker than its length suggests.");
  if (pw && /^[0-9]+$/.test(pw)) warnings.push("Digits only — this falls in seconds.");

  const passedCount = rules.filter((r) => r.passed).length;
  const penalized = warnings.length > 0;

  // Composition builds the score; length beyond the floor adds to it; anything
  // predictable takes most of it back — length alone must never read "strong".
  let score = passedCount * 12; // ≤ 60
  score += Math.min(25, Math.max(0, pw.length - MIN_LENGTH) * 2);
  const uniqueRatio = pw.length ? new Set(pw).size / pw.length : 0;
  score += Math.round(uniqueRatio * 15);
  if (penalized) score = Math.min(score, 25);
  if (pw.length > MAX_LENGTH) score = Math.min(score, 40);
  score = Math.max(0, Math.min(100, score));

  const hardRulesPass = rules.every((r) => r.passed);
  const acceptable = hardRulesPass && !penalized && pw.length <= MAX_LENGTH;

  let strength: Strength;
  if (!pw.length) strength = "unusable";
  else if (!acceptable) strength = score >= 25 ? "weak" : "unusable";
  else if (score >= 88) strength = "excellent";
  else if (score >= 70) strength = "strong";
  else strength = "fair";

  return {
    rules,
    score,
    strength,
    acceptable,
    warnings,
    breachCheck: opts.breachProtectionEnabled ? "server" : "disabled",
    crackTime: estimateCrackTime(pw, penalized),
  };
}

export const STRENGTH_META: Record<Strength, { label: string; tone: string; bar: string }> = {
  unusable: { label: "Too weak", tone: "text-red-400", bar: "bg-red-500" },
  weak: { label: "Weak", tone: "text-red-400", bar: "bg-red-500" },
  fair: { label: "Fair", tone: "text-amber-400", bar: "bg-amber-500" },
  strong: { label: "Strong", tone: "text-emerald-400", bar: "bg-emerald-500" },
  excellent: { label: "Excellent", tone: "text-emerald-300", bar: "bg-emerald-400" },
};
