"use client";

import { useState, useTransition } from "react";
import { X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { updateProfile } from "./actions";

/**
 * Every field the sign-up flow collects is editable here.
 *
 * Anything a student is asked for at registration must be changeable
 * afterwards; a question you can answer once and never correct is a trap. The
 * shape below therefore mirrors the five sign-up steps.
 */
export interface ProfileFormData {
  fullName?: string | null;
  preferredName?: string | null;
  username?: string | null;
  phone?: string | null;
  countryCode?: string | null;
  college?: string | null;
  degree?: string | null;
  branch?: string | null;
  semester?: number | null;
  year?: number | null;
  rollNumber?: string | null;
  studentId?: string | null;
  graduationYear?: number | null;
  gpa?: number | null;
  careerGoal?: string | null;
  githubUsername?: string | null;
  linkedinUrl?: string | null;
  portfolioUrl?: string | null;
  learningGoals?: string[] | null;
  programmingLanguages?: string[] | null;
  skills?: string[] | null;
  interests?: string[] | null;
}

const DEGREES = ["B.Tech", "M.Tech", "BCA", "MCA", "B.Sc", "M.Sc", "Diploma", "Other"];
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

function Field({
  label,
  htmlFor,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

/**
 * Free-form tag editor. Serialises to a comma-separated hidden input so the
 * whole form stays a plain <form action={serverAction}> and keeps working
 * without client JS having to assemble a payload.
 */
function TagEditor({
  name,
  label,
  initial,
  placeholder,
  suggestions = [],
}: {
  name: string;
  label: string;
  initial: string[];
  placeholder: string;
  suggestions?: string[];
}) {
  const [tags, setTags] = useState<string[]>(initial);
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const v = raw.trim();
    // Commas are the serialisation delimiter, so a tag may not contain one.
    if (!v || v.includes(",") || tags.includes(v) || tags.length >= 24) return;
    setTags((t) => [...t, v]);
    setDraft("");
  };

  const unused = suggestions.filter((s) => !tags.includes(s));

  return (
    <div className="space-y-2">
      <label htmlFor={`${name}-input`} className="text-sm font-medium">
        {label}
      </label>
      <input type="hidden" name={name} value={tags.join(",")} />

      {tags.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t}>
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs">
                {t}
                <button
                  type="button"
                  onClick={() => setTags((cur) => cur.filter((x) => x !== t))}
                  aria-label={`Remove ${t}`}
                  className="rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="flex gap-2">
        <Input
          id={`${name}-input`}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            // Enter must not submit the whole form while composing a tag.
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add(draft);
            }
          }}
          placeholder={placeholder}
        />
        <Button type="button" variant="outline" size="icon" onClick={() => add(draft)} aria-label={`Add to ${label}`}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {unused.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {unused.slice(0, 8).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => add(s)}
              className="rounded-full border border-dashed border-border/70 px-2 py-0.5 text-[11px] text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProfileForm({ initialData: d }: { initialData: ProfileFormData }) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
      try {
        const result = await updateProfile(formData);
        // The action reports refusals via result.error — a taken username, a
        // failed write. Surfacing only the happy path would tell the student
        // their edit saved when it did not.
        if (result.success) toast.success("Profile saved.");
        else toast.error(result.error ?? "Could not save your profile.");
      } catch {
        toast.error("Could not reach the server. Try again.");
      }
    });
  }

  return (
    <form action={handleSubmit} className="space-y-8">
      {/* identity */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">You</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" htmlFor="fullName">
            <Input id="fullName" name="fullName" placeholder="Gautam Garg" defaultValue={d.fullName ?? ""} />
          </Field>
          <Field label="Preferred name" htmlFor="preferredName" hint="What GIAx calls you day to day.">
            <Input id="preferredName" name="preferredName" placeholder="Gautam" defaultValue={d.preferredName ?? ""} />
          </Field>
          <Field label="Username" htmlFor="username" hint="3–20 characters, starting with a letter.">
            <Input id="username" name="username" placeholder="gautam" defaultValue={d.username ?? ""} />
          </Field>
          <div className="grid grid-cols-[5rem_1fr] gap-2">
            <Field label="Code" htmlFor="countryCode">
              <Input id="countryCode" name="countryCode" placeholder="+91" defaultValue={d.countryCode ?? "+91"} />
            </Field>
            <Field label="Phone" htmlFor="phone">
              <Input id="phone" name="phone" inputMode="tel" placeholder="9876543210" defaultValue={d.phone ?? ""} />
            </Field>
          </div>
        </div>
      </section>

      {/* studies */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Studies</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="College or university" htmlFor="college">
            <Input
              id="college"
              name="college"
              placeholder="Rajasthan Technical University"
              defaultValue={d.college ?? ""}
            />
          </Field>
          <Field label="Degree" htmlFor="degree">
            <select
              id="degree"
              name="degree"
              defaultValue={d.degree ?? ""}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="">Select…</option>
              {DEGREES.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Branch" htmlFor="branch">
            <select
              id="branch"
              name="branch"
              defaultValue={d.branch ?? ""}
              className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <option value="">Select…</option>
              {BRANCHES.map((x) => (
                <option key={x} value={x}>
                  {x}
                </option>
              ))}
              {/* A branch typed at sign-up that is not in this list must survive
                  a save here rather than be silently reset to empty. */}
              {d.branch && !BRANCHES.includes(d.branch) && <option value={d.branch}>{d.branch}</option>}
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Semester" htmlFor="semester">
              <select
                id="semester"
                name="semester"
                defaultValue={d.semester ? String(d.semester) : ""}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="">—</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Year" htmlFor="year">
              <select
                id="year"
                name="year"
                defaultValue={d.year ? String(d.year) : ""}
                className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <option value="">—</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Roll number" htmlFor="rollNumber">
            <Input id="rollNumber" name="rollNumber" placeholder="23ESKCA001" defaultValue={d.rollNumber ?? ""} />
          </Field>
          <Field label="Student ID" htmlFor="studentId">
            <Input id="studentId" name="studentId" defaultValue={d.studentId ?? ""} />
          </Field>
          <Field label="Graduation year" htmlFor="graduationYear" hint="The year you finish — not your year of study.">
            <Input
              id="graduationYear"
              name="graduationYear"
              type="number"
              placeholder="2027"
              defaultValue={d.graduationYear ?? ""}
            />
          </Field>
          <Field label="Current GPA" htmlFor="gpa">
            <Input id="gpa" name="gpa" type="number" step="0.01" placeholder="8.4" defaultValue={d.gpa ?? ""} />
          </Field>
        </div>
      </section>

      {/* goals */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Goals &amp; skills</h3>
        <TagEditor
          name="learningGoals"
          label="What you're here to do"
          initial={d.learningGoals ?? []}
          placeholder="Add a goal and press Enter"
          suggestions={[
            "Score higher in semester exams",
            "Actually understand, not memorise",
            "Build real projects",
            "Crack placements",
            "Prepare for GATE",
            "Fix weak fundamentals",
          ]}
        />
        <TagEditor
          name="programmingLanguages"
          label="Languages you write"
          initial={d.programmingLanguages ?? []}
          placeholder="Add a language and press Enter"
          suggestions={["Python", "C", "C++", "Java", "JavaScript", "TypeScript", "SQL", "Go"]}
        />
        <TagEditor
          name="skills"
          label="Skills"
          initial={d.skills ?? []}
          placeholder="Add a skill and press Enter"
          suggestions={["DSA", "DBMS", "Operating Systems", "Networking", "Git", "Linux"]}
        />
        <TagEditor
          name="interests"
          label="Interests"
          initial={d.interests ?? []}
          placeholder="Add an interest and press Enter"
          suggestions={[
            "Artificial Intelligence",
            "Machine Learning",
            "Web Development",
            "Data Science",
            "Cybersecurity",
            "Competitive Programming",
          ]}
        />
        <Field label="Where you want to end up" htmlFor="careerGoal">
          <Input
            id="careerGoal"
            name="careerGoal"
            placeholder="Machine Learning Engineer"
            defaultValue={d.careerGoal ?? ""}
          />
        </Field>
      </section>

      {/* links */}
      <section className="space-y-4">
        <h3 className="text-sm font-semibold text-muted-foreground">Links</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="GitHub username" htmlFor="githubUsername" hint="Drives the GitHub panel below.">
            <Input
              id="githubUsername"
              name="githubUsername"
              placeholder="gautamgarg45"
              defaultValue={d.githubUsername ?? ""}
            />
          </Field>
          <Field label="LinkedIn URL" htmlFor="linkedinUrl">
            <Input
              id="linkedinUrl"
              name="linkedinUrl"
              type="url"
              placeholder="https://linkedin.com/in/…"
              defaultValue={d.linkedinUrl ?? ""}
            />
          </Field>
          <Field label="Portfolio URL" htmlFor="portfolioUrl">
            <Input
              id="portfolioUrl"
              name="portfolioUrl"
              type="url"
              placeholder="https://…"
              defaultValue={d.portfolioUrl ?? ""}
            />
          </Field>
        </div>
      </section>

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving…" : "Save changes"}
        </Button>
      </div>
    </form>
  );
}
