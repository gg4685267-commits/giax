import { Subject, Topic, Chapter, Unit } from '../types';
import { getSubjectBank, mergeBank } from './banks';

const loadSubjectBase = async (subjectId: string): Promise<Subject | null> => {
  switch (subjectId) {
    case 'data-structures':
    case 'ds':
    case 'dsa':
      return (await import('./subjects/data-structures')).dataStructures;
    case 'operating-systems':
    case 'os':
      return (await import('./subjects/operating-systems')).operatingSystems;
    case 'dbms':
      return (await import('./subjects/dbms')).dbms;
    case 'oop':
      return (await import('./subjects/oop')).oop;
    case 'discrete-math':
    case 'dm':
      return (await import('./subjects/discrete-math')).discreteMath;
    case 'daa':
      return (await import('./subjects/daa')).daa;
    case 'computer-organization':
    case 'co':
    case 'coa':
      return (await import('./subjects/computer-organization')).computerOrganization;
    case 'software-engineering':
    case 'se':
      return (await import('./subjects/software-engineering')).softwareEngineering;
    case 'computer-networks':
    case 'cn':
      return (await import('./subjects/computer-networks')).computerNetworks;
    case 'web-technologies':
    case 'wt':
      return (await import('./subjects/web-technologies')).webTechnologies;
    case 'python-programming':
    case 'python':
      return (await import('./subjects/python-programming')).pythonProgramming;
    case 'java-programming':
    case 'java':
      return (await import('./subjects/java-programming')).javaProgramming;
    case 'linux-fundamentals':
    case 'linux':
      return (await import('./subjects/linux-fundamentals')).linuxFundamentals;
    case 'aem':
      return (await import('./subjects/aem')).aem;
    case 'tc':
      return (await import('./subjects/tc')).tc;
    case 'mefa':
      return (await import('./subjects/mefa')).MEFA;
    case 'de':
      return (await import('./subjects/de')).de;
    default:
      return null;
  }
};

/**
 * Public loader: returns the subject enriched with its supplementary content
 * bank (extra quizzes, flashcards, PYQs, snippets, formulas) when one exists.
 */
export const getSubject = async (subjectId: string): Promise<Subject | null> => {
  const base = await loadSubjectBase(subjectId);
  if (!base) return null;
  const bank = await getSubjectBank(subjectId);
  return mergeBank(base, bank);
};

export const getAllSubjectIds = (): string[] => [
  'data-structures',
  'operating-systems',
  'dbms',
  'oop',
  'discrete-math',
  'daa',
  'computer-organization',
  'software-engineering',
  'computer-networks',
  'web-technologies',
  'python-programming',
  'java-programming',
  'linux-fundamentals',
  'aem',
  'tc',
  'mefa',
  'de'
];

export const getTopicById = async (
  topicId: string
): Promise<{ topic: Topic; subject: Subject; chapter: Chapter; unit: Unit } | null> => {
  const subjectIds = getAllSubjectIds();
  for (const sid of subjectIds) {
    const subject = await loadSubjectBase(sid);
    if (!subject) continue;
    for (const unit of subject.units) {
      for (const chapter of unit.chapters) {
        for (const topic of chapter.topics) {
          if (topic.id === topicId) {
            return { topic, subject, chapter, unit };
          }
        }
      }
    }
  }
  return null;
};

export const getUnitById = async (
  unitId: string
): Promise<{ unit: Unit; subject: Subject } | null> => {
  const subjectIds = getAllSubjectIds();
  for (const sid of subjectIds) {
    const subject = await loadSubjectBase(sid);
    if (!subject) continue;
    for (const unit of subject.units) {
      if (unit.id === unitId) {
        return { unit, subject };
      }
    }
  }
  return null;
};
