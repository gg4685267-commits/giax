// @ts-nocheck
import { SubjectDataset } from '../../../../src/types/academic-engine';

export const TechCommDataset: SubjectDataset = {
  id: "4CS1-02",
  title: "Technical Communication",
  semester: 4,
  branch: "Common",
  type: "Core",
  credits: 2,
  description: "Comprehensive guide to Technical Communication covering listening, speaking, reading, writing, and advanced professional communication skills.",
  units: [
    {
      id: "u1",
      unitNumber: 1,
      title: "Introduction to Technical Communication",
      description: "Basics of communication, technical vs general communication.",
      topics: [
        {
          id: "u1-t1",
          title: "Fundamentals of Communication",
          content: `
# Fundamentals of Communication
Communication is the process of exchanging information, ideas, thoughts, feelings, and emotions through speech, signals, writing, or behavior. 
In a technical context, it emphasizes clarity, precision, and objectivity.

## Process of Communication
1. **Sender**: The originator of the message.
2. **Encoding**: Converting the idea into a communicable message.
3. **Message**: The actual content to be shared.
4. **Channel**: The medium of transmission (e.g., email, voice).
5. **Receiver**: The person to whom the message is directed.
6. **Decoding**: Interpreting the message.
7. **Feedback**: The receiver's response to the sender.

## General vs Technical Communication
*   **General Communication**: Conversational, subjective, uses colloquial language, broad audience.
*   **Technical Communication**: Objective, structured, uses specific jargon, targeted at a specific audience for a specific purpose.
          `,
          examples: [
            "A manual for a washing machine (Technical)",
            "A letter to a friend about a vacation (General)"
          ],
          mcqs: [
            {
              question: "Which of the following is a characteristic of technical communication?",
              options: ["Subjective", "Conversational", "Objective", "Poetic"],
              correctAnswer: 2,
              explanation: "Technical communication relies on facts and objective presentation rather than personal feelings."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the difference between general and technical communication?",
              answer: "General communication is casual and subjective, while technical communication is formal, objective, and serves a specific practical purpose."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Explain the communication process with a suitable block diagram.",
              marks: 5
            }
          ]
        }
      ]
    },
    {
      id: "u2",
      unitNumber: 2,
      title: "Introduction to Tech Comm (listening, speaking, linguistic ability)",
      description: "Focus on listening skills, speaking skills, and linguistic abilities required for professionals.",
      topics: [
        {
          id: "u2-t1",
          title: "Listening and Speaking Skills",
          content: `
# Listening and Speaking Skills

## Listening Skills
Listening is an active process of receiving and interpreting spoken language.
*   **Types of Listening**: Active, passive, evaluative, appreciative.
*   **Barriers to Listening**: Physical (noise), psychological (prejudice), linguistic (jargon), physiological (fatigue).
*   **Improving Listening**: Maintain eye contact, avoid interrupting, paraphrase, and ask clarifying questions.

## Speaking Skills
Speaking effectively involves articulation, pitch, tone, and pacing.
*   **Phonetics**: Study of speech sounds.
*   **Intonation**: Variation in spoken pitch indicating emotion or grammar.
*   **Presentations**: Requires clear structure (introduction, body, conclusion), visual aids, and audience engagement.
          `,
          examples: [
            "Active listening during a client requirement gathering session.",
            "Using proper intonation to emphasize key points in a technical presentation."
          ],
          mcqs: [
            {
              question: "Which type of listening involves critical analysis of the message?",
              options: ["Appreciative", "Evaluative", "Passive", "Empathetic"],
              correctAnswer: 1,
              explanation: "Evaluative listening involves analyzing and judging the message."
            }
          ],
          vivaQuestions: [
            {
              question: "What are the common barriers to effective listening?",
              answer: "Physical noise, psychological biases, language barriers, and lack of interest or fatigue."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Discuss the importance of active listening for an engineer. How can one overcome listening barriers?",
              marks: 8
            }
          ]
        }
      ]
    },
    {
      id: "u3",
      unitNumber: 3,
      title: "Comprehension of Tech Materials & Info Design",
      description: "Reading comprehension strategies and principles of information design.",
      topics: [
        {
          id: "u3-t1",
          title: "Technical Reading and Information Design",
          content: `
# Comprehension and Information Design

## Technical Reading
Reading technical documents requires specific strategies:
*   **Skimming**: Rapid reading to get the general overview or main idea.
*   **Scanning**: Rapid reading to find specific facts or keywords.
*   **Intensive Reading**: Detailed reading for complete understanding.

## Information Design
Information design is the practice of presenting information in a way that fosters efficient and effective understanding.
*   **Principles**: Clarity, consistency, visual hierarchy, alignment.
*   **Visual Aids**: Graphs, charts, tables, diagrams.
*   **Document Structuring**: Using headings, bullet points, white space, and clear fonts to enhance readability.
          `,
          examples: [
            "Skimming an abstract of a research paper.",
            "Using a pie chart to show market share distribution in a report."
          ],
          mcqs: [
            {
              question: "Reading quickly to find a specific date or name is called:",
              options: ["Skimming", "Scanning", "Intensive reading", "Extensive reading"],
              correctAnswer: 1,
              explanation: "Scanning is used to locate specific details within a text."
            }
          ],
          vivaQuestions: [
            {
              question: "Why is white space important in information design?",
              answer: "White space prevents visual clutter, guides the reader's eye, and makes the document easier to read and understand."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "What is information design? Explain the role of visual aids in technical documents.",
              marks: 6
            }
          ]
        }
      ]
    },
    {
      id: "u4",
      unitNumber: 4,
      title: "Tech Writing, Grammar, Editing (Resume, Email, Minutes)",
      description: "Fundamentals of technical writing, grammar rules, and standard formats.",
      topics: [
        {
          id: "u4-t1",
          title: "Writing Resumes, Emails, and Minutes",
          content: `
# Technical Writing and Editing

## Grammar and Editing
Clear writing requires correct grammar. Focus on:
*   Subject-verb agreement
*   Active vs Passive voice (Active is generally preferred for clarity)
*   Punctuation and spelling
*   Editing: Proofreading for clarity, conciseness, and tone.

## Standard Formats
*   **Resume**: Summary of skills, education, and experience. Formats include chronological, functional, and hybrid.
*   **Emails**: Professional tone, clear subject line, concise body, professional sign-off.
*   **Minutes of Meeting (MoM)**: Official record of a meeting. Includes date, attendees, agenda items discussed, decisions made, and action items with owners.
          `,
          examples: [
            "Active Voice: 'The engineer fixed the bug.' vs Passive Voice: 'The bug was fixed by the engineer.'",
            "Email Subject: 'Action Required: Approval for Project X Phase 2'"
          ],
          mcqs: [
            {
              question: "Which of the following is essential in the Minutes of a Meeting?",
              options: ["Personal opinions", "Action items and owners", "Detailed jokes told", "Irrelevant discussions"],
              correctAnswer: 1,
              explanation: "Minutes must clearly state action items and who is responsible for them."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the difference between a chronological and a functional resume?",
              answer: "A chronological resume lists work experience in reverse chronological order, while a functional resume focuses on skills and abilities rather than chronological work history."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Draft a sample email to your manager requesting a one-week leave for medical reasons.",
              marks: 5
            }
          ]
        }
      ]
    },
    {
      id: "u5",
      unitNumber: 5,
      title: "Advanced Tech Writing (Reports, Proposals, Articles)",
      description: "Complex technical documents including reports, proposals, and articles.",
      topics: [
        {
          id: "u5-t1",
          title: "Reports, Proposals, and Articles",
          content: `
# Advanced Technical Writing

## Technical Reports
A formal document detailing the results of an investigation, project, or research.
*   **Structure**: Title page, Abstract/Executive Summary, Introduction, Methodology, Results, Discussion, Conclusion, References, Appendices.
*   **Types**: Progress reports, feasibility reports, incident reports.

## Technical Proposals
A persuasive document requesting funding, approval, or resources for a project.
*   **Structure**: Objective, problem statement, proposed solution, methodology, budget, timeline, conclusion.

## Technical Articles/Research Papers
Written to share new findings or insights with a wider academic or professional audience.
*   Follows standard formats (e.g., IEEE, APA) for citations and structuring.
*   Requires rigorous peer review and strict adherence to factual accuracy.
          `,
          examples: [
            "A feasibility report on transitioning the company's servers to the cloud.",
            "A grant proposal requesting funding for AI research."
          ],
          mcqs: [
            {
              question: "Which section of a formal report provides a brief overview of the entire document for busy executives?",
              options: ["Methodology", "Executive Summary", "Appendices", "References"],
              correctAnswer: 1,
              explanation: "The Executive Summary encapsulates the entire report, allowing readers to grasp the main points quickly without reading the whole document."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the primary purpose of a technical proposal?",
              answer: "To persuade a stakeholder or sponsor to approve, fund, or support a proposed project or solution."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Outline the standard structure of a formal technical report.",
              marks: 7
            }
          ]
        }
      ]
    }
  ]
};
