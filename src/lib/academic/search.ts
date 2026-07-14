"use server";

import { getAllSubjectIds, getSubject } from './data/index';
import { enforceRateLimit } from '@/server/ratelimit';

export interface SearchResult {
  type: 'subject' | 'topic' | 'formula' | 'pyq' | 'lab';
  id: string;
  title: string;
  subtitle: string;
  subjectId: string;
}

export async function searchAcademicKnowledge(query: string): Promise<SearchResult[]> {
  if (!query || query.trim().length < 2) return [];
  await enforceRateLimit("compute", 60);

  // Cap the query length: this runs substring scans across the whole corpus,
  // so an unbounded query is a cheap CPU-DoS lever (OWASP A04).
  const q = query.toLowerCase().slice(0, 100);
  const results: SearchResult[] = [];
  const subjectIds = getAllSubjectIds();

  for (const id of subjectIds) {
    const subject = await getSubject(id);
    if (!subject) continue;

    // Search subject name
    if (subject.name.toLowerCase().includes(q) || subject.code.toLowerCase().includes(q)) {
      results.push({
        type: 'subject',
        id: subject.id,
        title: subject.name,
        subtitle: `Course Code: ${subject.code}`,
        subjectId: subject.id
      });
    }

    // Search Topics
    for (const unit of subject.units) {
      for (const chapter of unit.chapters) {
        for (const topic of chapter.topics) {
          let match = false;
          
          if (topic.title.toLowerCase().includes(q)) match = true;
          else if (topic.objectives?.some(obj => obj.toLowerCase().includes(q))) match = true;
          else if (topic.knowledge) {
             const k = topic.knowledge;
             if (
               k.deepExplanation?.toLowerCase().includes(q) ||
               k.simpleExplanation?.toLowerCase().includes(q) ||
               (k.conceptMaps && k.conceptMaps.some(cm => cm.toLowerCase().includes(q))) ||
               (k.frequentlyAskedQuestions && k.frequentlyAskedQuestions.some(faq => faq.q.toLowerCase().includes(q))) ||
               (k.interviewImportance && q.includes('interview'))
             ) {
               match = true;
             }
          }

          if (match) {
            results.push({
              type: 'topic',
              id: topic.id,
              title: topic.title,
              subtitle: `Topic in ${subject.name} - Unit ${unit.number}`,
              subjectId: subject.id
            });
          }
        }
      }
    }

    // Search Formulas
    for (const formula of subject.formulas || []) {
      if (formula.title?.toLowerCase().includes(q) || formula.description?.toLowerCase().includes(q) || formula.name?.toLowerCase().includes(q)) {
        results.push({
          type: 'formula',
          id: formula.id,
          title: formula.title || formula.name || "Formula",
          subtitle: `Formula in ${subject.name}`,
          subjectId: subject.id
        });
      }
    }

    // Search PYQs
    for (const pyq of subject.pyqs || []) {
      const pyqQuestion = pyq.question || pyq.q || "";
      if (pyqQuestion.toLowerCase().includes(q)) {
        results.push({
          type: 'pyq',
          id: pyq.id,
          title: `PYQ: ${pyqQuestion.substring(0, 50)}...`,
          subtitle: `Previous Year Question - ${subject.name}`,
          subjectId: subject.id
        });
      }
    }
    
    // Search Labs
    for (const lab of subject.labs || []) {
      if (lab.title.toLowerCase().includes(q) || lab.objective.toLowerCase().includes(q)) {
        results.push({
          type: 'lab',
          id: lab.id,
          title: lab.title,
          subtitle: `Lab Exercise in ${subject.name}`,
          subjectId: subject.id
        });
      }
    }
  }

  // Cap at 20 results for UI performance
  return results.slice(0, 20);
}
