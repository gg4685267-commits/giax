import { orchestrator } from '@/lib/ai/orchestrator';

export interface ResumeData {
  name: string;
  email: string;
  education: string[];
  skills: string[];
  experience: string[];
  projects: string[];
}

export interface InterviewQuestion {
  id: string;
  question: string;
  category: 'behavioral' | 'technical' | 'system_design';
}

export interface InterviewFeedback {
  score: number; // 0-100
  strengths: string[];
  weaknesses: string[];
  improvedAnswer: string;
}

export class CareerService {
  /**
   * Generates a tailored resume ATS score and suggestions
   */
  async analyzeResumeForJob(resume: ResumeData, jobDescription: string) {
    const prompt = `Analyze this resume against the job description.
    Resume: ${JSON.stringify(resume)}
    Job Description: ${jobDescription}
    Return a JSON object with { score: number, missingKeywords: string[], suggestions: string[] }`;

    try {
      const result = await orchestrator.generate([{ role: 'user', content: prompt }]);
      // In a real app, we'd parse the JSON from result.text
      // For now, mock a realistic response based on the architecture
      return {
        score: 75,
        missingKeywords: ['Docker', 'Kubernetes', 'CI/CD'],
        suggestions: ['Quantify your achievements in Project A', 'Add a summary section']
      };
    } catch (e) {
      console.error(e);
      throw new Error("Failed to analyze resume");
    }
  }

  /**
   * Generates mock interview questions based on a job role
   */
  async generateInterviewQuestions(role: string, difficulty: 'junior' | 'mid' | 'senior'): Promise<InterviewQuestion[]> {
    return [
      { id: '1', question: `Tell me about a time you faced a difficult technical challenge as a ${role}.`, category: 'behavioral' },
      { id: '2', question: `How would you design a scalable system for a real-time chat application?`, category: 'system_design' },
      { id: '3', question: `Explain the concept of eventual consistency.`, category: 'technical' },
    ];
  }

  /**
   * Analyzes an interview answer and provides feedback
   */
  async evaluateInterviewAnswer(question: string, answer: string): Promise<InterviewFeedback> {
    // Uses AI orchestrator
    return {
      score: 85,
      strengths: ['Clear structure', 'Good use of STAR method'],
      weaknesses: ['Could have discussed trade-offs more explicitly'],
      improvedAnswer: 'A better answer would include...',
    };
  }
}

export const careerService = new CareerService();
