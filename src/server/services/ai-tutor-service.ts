import { AIProvider } from '../ai/provider';
import prisma from '@/lib/prisma';
import { z } from 'zod';

export class AITutorService {
  /**
   * Generates a beginner-friendly explanation for a topic.
   */
  async generateTopicExplanation(topicName: string, subjectName: string) {
    const prompt = `Explain the topic "${topicName}" from the subject "${subjectName}" in a beginner-friendly, conceptually clear manner. Include practical examples. Do not use unnecessary jargon.`;
    
    const systemInstruction = `You are an elite academic tutor. Your goal is to help a university student deeply understand concepts. Focus on clarity, intuition, and exam-readiness. Use markdown for formatting. Break down complex ideas.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }

  /**
   * Generates a Concept Map in Mermaid.js syntax.
   */
  async generateConceptMap(topicName: string) {
    const prompt = `Create a Mermaid.js flowchart (graph TD) illustrating the core concepts and their relationships for the topic: "${topicName}". Only output the valid Mermaid code wrapped in \`\`\`mermaid ... \`\`\`.`;
    
    const systemInstruction = `You are a visual learning expert. Generate accurate and logically structured Mermaid.js diagrams. Do not include HTML tags in node labels. Use quotes for node labels with special characters.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    
    // Extract mermaid block
    const match = response.text.match(/```mermaid\n([\s\S]*?)```/);
    return match ? match[1].trim() : response.text;
  }

  /**
   * Generates smart flashcards for active recall.
   */
  async generateFlashcards(topicName: string) {
    const prompt = `Generate 5 key flashcards for the topic: "${topicName}". Return them as a JSON array of objects with 'front' (question) and 'back' (answer).`;
    
    const systemInstruction = `You are a study aid generator. Output ONLY valid JSON. The format must be exactly: [{ "front": "...", "back": "..." }].`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    
    try {
      // Basic JSON extraction in case there's markdown wrapper
      const jsonStr = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(jsonStr) as Array<{front: string, back: string}>;
    } catch (e) {
      console.error("Failed to parse flashcards JSON", e);
      return [];
    }
  }

  /**
   * Generates a topic-specific quiz.
   */
  async generateQuiz(topicName: string) {
     const prompt = `Generate a 3-question multiple-choice quiz for the topic: "${topicName}". Return JSON array with 'question', 'options' (array of 4 strings), and 'correctIndex' (0-3).`;
    
     const systemInstruction = `You are a strict examiner. Generate conceptually deep questions, not just factual recall. Output ONLY valid JSON. Format: [{ "question": "...", "options": ["..."], "correctIndex": 0 }].`;
 
     const response = await AIProvider.generate(prompt, systemInstruction);
     
     try {
       const jsonStr = response.text.replace(/```json/g, '').replace(/```/g, '').trim();
       return JSON.parse(jsonStr) as Array<{question: string, options: string[], correctIndex: number}>;
     } catch (e) {
       console.error("Failed to parse quiz JSON", e);
       return [];
     }
  }
  /**
   * Generates a Formula Sheet / Quick Reference for a subject or unit.
   */
  async generateFormulaSheet(unitName: string, subjectName: string) {
    const prompt = `Generate a comprehensive formula sheet and quick reference guide for the unit "${unitName}" in the subject "${subjectName}". Include key equations, constants, and short definitions of variables. Format beautifully in Markdown.`;
    
    const systemInstruction = `You are a master of concise academic summaries. Focus on mathematical formulas, key algorithms, and fast facts. Use LaTeX for math if appropriate. Use markdown tables for comparisons.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }

  /**
   * Generates Smart Revision Notes.
   */
  async generateRevisionNotes(topicName: string) {
    const prompt = `Create last-minute "Smart Revision Notes" for the topic: "${topicName}". Highlight only the most crucial points needed to score marks in a university exam. Use bullet points and bold text for emphasis.`;
    
    const systemInstruction = `You are an exam preparation expert. Do not write long paragraphs. Your output must be highly scannable, dense with information, and focused on exam success.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }

  /**
   * Generates PYQ Analysis (Previous Year Questions).
   */
  async generatePYQAnalysis(subjectName: string, unitName: string) {
    const prompt = `Provide an analysis of the most frequently asked Previous Year Questions (PYQs) for the unit "${unitName}" in "${subjectName}". What concepts are tested repeatedly? Give 3 examples of typical exam questions.`;
    
    const systemInstruction = `You are a university examiner. You know exactly what topics are "high yield". Focus your analysis on concepts that carry maximum weightage and are repeatedly asked.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }

  /**
   * Generates Expected/Important Questions.
   */
  async generateImportantQuestions(topicName: string) {
    const prompt = `List the top 5 most important descriptive/analytical exam questions for the topic "${topicName}". Include a brief hint on how to answer each to score full marks.`;
    
    const systemInstruction = `You are helping a student secure an A+. Generate high-quality, university-level questions. Do not generate trivial questions. Focus on derivations, system design, or deep conceptual explanations depending on the topic.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }

  /**
   * Generates Viva/Lab Prep questions.
   */
  async generateVivaPrep(topicName: string) {
    const prompt = `Generate 5 common external examiner Viva/Lab questions for the topic "${topicName}", along with their crisp, 1-2 sentence ideal answers.`;
    
    const systemInstruction = `You are preparing a student for an oral examination (Viva). Questions should be conceptual, tricky, and practical. Answers must be confident and concise.`;

    const response = await AIProvider.generate(prompt, systemInstruction);
    return response.text;
  }
}

export const aiTutorService = new AITutorService();
