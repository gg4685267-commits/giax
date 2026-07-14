/**
 * GIAx Academic OS — core domain model.
 *
 * The curriculum is modelled as a strict hierarchy:
 *   Semester → Branch → Subject → Unit → Chapter → Topic
 *
 * Subject content files live in `src/lib/academic/data/subjects/*` and are
 * lazy-loaded through the registry in `src/lib/academic/data/index.ts` so the
 * heavy datasets never land in the shared bundle. Lightweight metadata used by
 * dashboards and navigation lives in `catalog.ts`.
 */

export type Semester = 3 | 4;

export type Branch = "CSE" | "IT" | "AIML" | "DS" | "ECE";

/** 1 = introductory … 5 = advanced/expert. */
export type Difficulty = 1 | 2 | 3 | 4 | 5;

/** 1 = rarely examined … 5 = guaranteed exam question. */
export type ExamImportance = 1 | 2 | 3 | 4 | 5;

export type TopicStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "NEEDS_REVIEW"
  | "MASTERED";

export interface KnowledgeExpansion {
  officialSyllabus: string;
  deepExplanation: string;
  simpleExplanation: string;
  advancedExplanation: string;
  realWorldExamples: any[];
  visualExplanationHints: any[];
  memoryTricks: any[];
  conceptMaps: any[];
  dependencyGraph: any[];
  learningObjectives: any[];
  difficultyLevel: Difficulty;
  estimatedStudyTime: number;
  revisionStrategy: string;
  examStrategy: string;
  pyqMapping: string[];
  weightage: number;
  frequentlyAskedQuestions: any[];
  commonMistakes: any[];
  typicalMisconceptions: any[];
  formulaSheet?: any[];
  algorithmSheet?: any[];
  flowcharts?: any[];
  comparisonTables?: any[];
  diagrams?: any[];
  codeSnippets?: any[];
  codeWalkthroughs?: any[];
  dryRuns?: any[];
  timeComplexity?: string;
  spaceComplexity?: string;
  interviewImportance?: number;
  placementRelevance?: number;
  aiMlRelevance?: number;
  industryRelevance?: number;
  projectsUsingTopic?: any[];
  miniProjects?: any[];
  assignments?: any[];
  labs?: any[];
  labWalkthroughs?: any[];
  labVivaQuestions?: any[];
  labMistakes?: any[];
  codingChallenges?: any[];
  mcqs?: any[];
  subjectiveQuestions?: any[];
  numericals?: any[];
  oneMarkQuestions?: any[];
  twoMarkQuestions?: any[];
  fiveMarkQuestions?: any[];
  tenMarkQuestions?: any[];
  flashcards?: any[];
  activeRecallQuestions?: any[];
  spacedRepetitionCards?: any[];
  revisionCheckpoints?: any[];
  blankSheetRecallExercises?: any[];
  mindMaps?: any[];
  summarySheets?: any[];
  onePageRevisionNotes?: any[];
  examNightRevisionSheet?: any[];
  topperNotes?: any[];
  facultyTips?: any[];
  resourceRecommendations?: any[];
  books?: any[];
  referenceBooks?: any[];
  nptelLinks?: any[];
  mitOcwLinks?: any[];
  iitResources?: any[];
  documentation?: any[];
  officialReferences?: any[];
}

export interface AcademicIntelligence {
  difficultyPrediction: any;
  failureProbability: any;
  averageStudyTime: any;
  expectedMarks: any;
  weightagePrediction: any;
  topicDependency: any;
  conceptConfidence: any;
  weakTopicDetection: any;
  masteryScore: any;
  revisionInterval: any;
  retentionScore: any;
  placementScore: any;
  interviewScore: any;
  learningPriority: any;
  careerMapping: any[];
}

export interface Topic {
  /** Globally unique. Convention: `<subjectId>-u<unit>-c<chapter>-t<n>`. */
  id: string;
  title: string;
  /** What the student should be able to do after studying this topic. */
  objectives?: string[];
  /** Topic ids (possibly from other subjects) that should be studied first. */
  prerequisites?: string[];
  difficulty?: Difficulty;
  importance?: ExamImportance;
  /** Realistic focused-study estimate, in minutes. */
  estMinutes?: number;
  /** Condensed revision notes — each entry is one bullet. */
  notes?: string[];
  /** Mistakes students repeatedly make in exams/labs for this topic. */
  commonMistakes?: string[];
  examTips?: string[];
  knowledge?: KnowledgeExpansion;
  intelligence?: AcademicIntelligence;
}

export interface Chapter {
  id: string;
  title: string;
  topics: Topic[];
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  /** Percentage weightage of the end-semester paper. */
  weightage: number;
  /** Unit-level learning outcomes. */
  outcomes: string[];
  chapters: Chapter[];
}

export interface Formula {
  id: string;
  title?: string;
  name?: string; // allow name as fallback
  /** Plain-text/unicode expression, e.g. "TAT = CT − AT". */
  expression: string;
  description: string;
  unitNumber: number;
  tags: string[];
}

export interface CodeSnippet {
  id: string;
  title: string;
  language: string; // relax from literal union
  code: string;
  explanation: string;
  topicId?: string;
}

export interface PYQ {
  id: string;
  question?: string;
  q?: string; // fallback
  /** Exam years in which this (or a near-identical) question appeared. */
  years?: number[];
  year?: number[]; // fallback
  marks: number;
  unitNumber: number;
  topicId?: string;
  /** Marked by faculty/toppers as must-prepare. */
  important: boolean;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  question?: string;
  q?: string; // fallback
  options: string[];
  /** Index into `options`. */
  answerIndex?: number;
  correctAnswer?: string; // fallback
  explanation: string;
  topicId: string;
  difficulty: Difficulty;
}

export interface Flashcard {
  id?: string;
  front: string;
  back: string;
  topicId?: string;
}

export interface LabExercise {
  id: string;
  title: string;
  objective: string;
  tasks: string[];
  difficulty: Difficulty;
  estMinutes: number;
  vivaFollowUps: string[];
}

export interface VivaQuestion {
  id?: string;
  question?: string;
  q?: string; // fallback
  answer?: string;
  a?: string; // fallback
}

export interface SubjectMeta {
  /** Short slug, also the prefix of every topic id (e.g. `dsa`). */
  id: string;
  code: string;
  name: string;
  shortName: string;
  semester: Semester;
  credits: number;
  /** Branches whose curriculum includes this subject. */
  branches: Branch[];
  /** Tailwind text-* colour token used for accents, e.g. "text-sky-500". */
  color: string;
  description: string;
  tags: string[];
  hasLab: boolean;
  /** Denormalised counts — verified against the dataset by unit tests. */
  unitCount: number;
  topicCount: number;
}

export interface Subject extends SubjectMeta {
  units: Unit[];
  formulas: Formula[];
  codeSnippets: CodeSnippet[];
  pyqs: PYQ[];
  quizBank: QuizQuestion[];
  flashcards: Flashcard[];
  labs: LabExercise[];
  viva: VivaQuestion[];
  /**
   * Recommended learning sequence: topic ids in the order a student should
   * study them (a topological order of the prerequisite graph).
   */
  roadmap: string[];
}

/* ------------------------------------------------------------------ */
/* Derived/utility types shared by the engine, store and UI            */
/* ------------------------------------------------------------------ */

export interface TopicProgress {
  status: TopicStatus;
  /** ISO timestamps. */
  lastReviewedAt?: string;
  nextReviewAt?: string;
  /** SM-2 state. */
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  /** Rolling record of quiz accuracy for weak-topic detection (0–1). */
  quizAccuracy: number[];
}

export interface AttendanceRecord {
  attended: number;
  held: number;
}

export interface InternalMark {
  id: string;
  subjectId: string;
  label: string;
  scored: number;
  max: number;
}

export type AssignmentStatus = "PENDING" | "IN_PROGRESS" | "SUBMITTED" | "GRADED";

export interface Assignment {
  id: string;
  subjectId: string;
  title: string;
  /** YYYY-MM-DD */
  dueDate: string;
  status: AssignmentStatus;
}

export type PlannerTaskType = "STUDY" | "REVISE" | "PRACTICE" | "LAB" | "ASSIGNMENT";

export interface PlannerTask {
  id: string;
  /** YYYY-MM-DD */
  date: string;
  title: string;
  type: PlannerTaskType;
  subjectId?: string;
  topicId?: string;
  estMinutes: number;
  done: boolean;
}

export interface ExamEntry {
  id: string;
  subjectId: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
}

export interface TimetableSlot {
  id: string;
  /** 0 = Monday … 5 = Saturday. */
  day: number;
  subjectId: string;
  start: string; // "HH:MM"
  end: string; // "HH:MM"
  room?: string;
  kind: "LECTURE" | "LAB" | "TUTORIAL";
}

export interface MockTestResult {
  id: string;
  /** ISO timestamp. */
  takenAt: string;
  subjectIds: string[];
  totalQuestions: number;
  correct: number;
  durationSeconds: number;
  /** Per-topic tally used by weak-topic detection. */
  perTopic: Record<string, { correct: number; total: number }>;
}

export interface FlashcardState {
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  /** YYYY-MM-DD the card becomes due again. */
  due: string;
}

export interface CompletedSemester {
  id: string;
  label: string;
  sgpa: number;
  credits: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Ordered tier for display grouping. */
  tier: "BRONZE" | "SILVER" | "GOLD" | "PLATINUM";
}

export interface WeakTopic {
  topicId: string;
  subjectId: string;
  title: string;
  /** 0–100; higher = weaker, i.e. needs more attention. */
  weakness: number;
  reasons: string[];
}

export interface GradeBand {
  grade: string;
  points: number;
  minPercent: number;
}
