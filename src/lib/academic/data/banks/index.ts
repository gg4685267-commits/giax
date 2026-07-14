import type { Subject } from "../../types";

/**
 * Supplementary content banks — large additional quiz/flashcard/PYQ/code/formula
 * sets generated per subject. They are merged into the base subject by
 * `getSubject`, so every feature (mock tests, flashcards, PYQ explorer, search)
 * gets richer automatically. Loaded lazily and defensively: a missing or broken
 * bank simply yields the base subject unchanged.
 */
export interface ContentBank {
  quiz?: unknown[];
  flashcards?: unknown[];
  pyqs?: unknown[];
  snippets?: unknown[];
  formulas?: unknown[];
}

export async function getSubjectBank(subjectId: string): Promise<ContentBank | null> {
  try {
    switch (subjectId) {
      case "dsa":
      case "data-structures":
      case "ds":
        return (await import("./dsa")).dsaBank as ContentBank;
      case "os":
      case "operating-systems":
        return (await import("./os")).osBank as ContentBank;
      case "dbms":
        return (await import("./dbms")).dbmsBank as ContentBank;
      case "oop":
        return (await import("./oop")).oopBank as ContentBank;
      case "dm":
      case "discrete-math":
        return (await import("./dm")).dmBank as ContentBank;
      case "daa":
        return (await import("./daa")).daaBank as ContentBank;
      case "coa":
      case "co":
      case "computer-organization":
        return (await import("./coa")).coaBank as ContentBank;
      case "se":
      case "software-engineering":
        return (await import("./se")).seBank as ContentBank;
      case "cn":
      case "computer-networks":
        return (await import("./cn")).cnBank as ContentBank;
      case "wt":
      case "web-technologies":
        return (await import("./wt")).wtBank as ContentBank;
      case "python":
      case "python-programming":
        return (await import("./python")).pythonBank as ContentBank;
      case "java":
      case "java-programming":
        return (await import("./java")).javaBank as ContentBank;
      case "linux":
      case "linux-fundamentals":
        return (await import("./linux")).linuxBank as ContentBank;
      default:
        return null;
    }
  } catch {
    return null;
  }
}

export function mergeBank(subject: Subject, bank: ContentBank | null): Subject {
  if (!bank) return subject;
  return {
    ...subject,
    quizBank: [...(subject.quizBank ?? []), ...((bank.quiz as Subject["quizBank"]) ?? [])],
    flashcards: [...(subject.flashcards ?? []), ...((bank.flashcards as Subject["flashcards"]) ?? [])],
    pyqs: [...(subject.pyqs ?? []), ...((bank.pyqs as Subject["pyqs"]) ?? [])],
    codeSnippets: [...(subject.codeSnippets ?? []), ...((bank.snippets as Subject["codeSnippets"]) ?? [])],
    formulas: [...(subject.formulas ?? []), ...((bank.formulas as Subject["formulas"]) ?? [])],
  };
}
