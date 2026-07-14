// @ts-nocheck
import { Subject } from '../../types';

export const tc: Subject = {
  id: "tc",
  name: "Technical Communication",
  code: "TC-301",
  semester: 3,
  credits: 2,
  description: "Comprehensive guide to Technical Communication, covering resume writing, technical reports, emails, reading technical texts, and job applications.",
  units: [
    {
      id: "unit-1",
      title: "Fundamentals of Technical Communication",
      description: "Basics, process, barriers, and principles of effective technical communication.",
      chapters: [
        {
          id: "chapter-1-1",
          title: "Introduction to Communication",
          description: "Understanding the communication process and identifying barriers.",
          topics: [
            {
              id: "topic-1-1-1",
              title: "Process and Elements of Communication",
              description: "The cycle of communication, sender, receiver, message, channel, and feedback.",
              knowledge: {
                officialSyllabus: "Communication Process, Elements (Sender, Message, Channel, Receiver, Feedback).",
                deepExplanation: "Communication is a dynamic process involving the transmission of information from a sender to a receiver. It requires a shared understanding of symbols or language. The process is not linear but circular, heavily relying on feedback to ensure the message was interpreted correctly. In technical contexts, noise (disturbances in the channel) can severely impact the accuracy of data transmission, whether it's network latency in digital communication or jargon in verbal communication.",
                simpleExplanation: "Communication is how we share ideas. Someone sends a message, it travels through a medium (like email or speech), someone receives it, and they reply to confirm they understood.",
                advancedExplanation: "The Shannon-Weaver model of communication introduces the concept of entropy and redundancy in information theory. In technical communication, maximizing signal-to-noise ratio involves using precise terminology, structured formatting, and standardized protocols to minimize ambiguity and cognitive load on the receiver.",
                realWorldExamples: ["Sending a server downtime alert to the dev team.", "A project manager detailing sprint goals in a stand-up meeting."],
                visualExplanationHints: ["A flowchart showing Sender -> Encoding -> Channel -> Decoding -> Receiver -> Feedback loop."],
                memoryTricks: ["SMCRF: Sender, Message, Channel, Receiver, Feedback."],
                conceptMaps: {
                  title: "Communication Process",
                  nodes: ["Sender", "Message", "Channel", "Receiver", "Feedback", "Noise"],
                  edges: [
                    { source: "Sender", target: "Message", label: "encodes" },
                    { source: "Message", target: "Channel", label: "travels via" },
                    { source: "Channel", target: "Receiver", label: "reaches" },
                    { source: "Receiver", target: "Feedback", label: "provides" },
                    { source: "Feedback", target: "Sender", label: "returns to" }
                  ]
                },
                dependencyGraph: [],
                learningObjectives: ["Define the communication process.", "Identify the key elements of communication.", "Explain the role of feedback."],
                difficultyLevel: 1,
                estimatedStudyTime: 30,
                revisionStrategy: "Draw the communication cycle from memory and label all parts.",
                examStrategy: "Always emphasize 'Feedback' as the element that makes communication a two-way process.",
                pyqMapping: ["Define the communication process with a neat diagram.", "What is the role of feedback in technical communication?"],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "Is communication a one-way process?", a: "No, it is a two-way process completed by feedback." }
                ],
                commonMistakes: ["Forgetting to include 'Noise' in the communication model."],
                typicalMisconceptions: ["Assuming that sending a message means communication has occurred; it only occurs if understood."]
              },
              intelligence: {
                difficultyPrediction: 10,
                failureProbability: 5,
                averageStudyTime: 30,
                expectedMarks: 4,
                weightagePrediction: 5,
                topicDependency: [],
                conceptConfidence: 95,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 90,
                placementScore: 20,
                interviewScore: 30,
                learningPriority: 1,
                careerMapping: ["Business Analyst", "Project Manager"]
              }
            },
            {
              id: "topic-1-1-2",
              title: "The 7 Cs of Communication",
              description: "Principles of effective communication: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.",
              knowledge: {
                officialSyllabus: "7 Cs of Communication and Barriers to Communication.",
                deepExplanation: "The 7 Cs provide a checklist for ensuring that communication is effective and professional. Clear (unambiguous language), Concise (no unnecessary words), Concrete (specific facts and figures), Correct (grammar and accuracy), Coherent (logical flow), Complete (all necessary information included), and Courteous (polite tone). Applying these principles in technical writing, such as API documentation or bug reports, reduces friction and enhances operational efficiency.",
                simpleExplanation: "To communicate well, be clear, short, specific, accurate, logical, thorough, and polite.",
                advancedExplanation: "In automated systems and DevOps, the 7 Cs map to incident response communication. A 'Complete' and 'Concrete' incident report includes timestamped logs, exact error codes, and step-by-step reproduction instructions, completely removing ambiguity for the debugging engineer.",
                realWorldExamples: ["Writing a bug report with exact steps to reproduce (Concrete/Complete).", "Refactoring a long email into bullet points (Concise/Clear)."],
                visualExplanationHints: ["A hexagon or 7-pointed star with each 'C' explained with a short keyword."],
                memoryTricks: ["The 7 Cs: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous."],
                conceptMaps: {
                  title: "7 Cs of Communication",
                  nodes: ["Effective Communication", "Clear", "Concise", "Concrete", "Correct", "Coherent", "Complete", "Courteous"],
                  edges: [
                    { source: "Effective Communication", target: "Clear", label: "requires" }
                  ]
                },
                dependencyGraph: ["topic-1-1-1"],
                learningObjectives: ["Memorize the 7 Cs.", "Apply the 7 Cs to evaluate a technical document."],
                difficultyLevel: 2,
                estimatedStudyTime: 40,
                revisionStrategy: "Take a poorly written email and rewrite it applying all 7 Cs.",
                examStrategy: "Use examples to explain each 'C' rather than just defining them.",
                pyqMapping: ["Elucidate the 7 Cs of effective communication with examples.", "How does conciseness improve technical writing?"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Are the 7 Cs applicable to oral communication?", a: "Yes, they apply to both written and spoken communication." }
                ],
                commonMistakes: ["Confusing 'Concrete' with 'Clear'. Concrete refers to specifics and data, clear refers to understanding."],
                typicalMisconceptions: ["Being concise means being abrupt. False, it means using no more words than necessary while remaining polite (Courteous)."]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 10,
                averageStudyTime: 40,
                expectedMarks: 8,
                weightagePrediction: 15,
                topicDependency: ["topic-1-1-1"],
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 5,
                retentionScore: 85,
                placementScore: 70,
                interviewScore: 80,
                learningPriority: 2,
                careerMapping: ["Technical Writer", "Software Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Forms of Technical Communication",
      description: "Technical reports, emails, memos, and proposals.",
      chapters: [
        {
          id: "chapter-2-1",
          title: "Technical Reports",
          description: "Structure and writing of technical reports.",
          topics: [
            {
              id: "topic-2-1-1",
              title: "Structure of Technical Reports",
              description: "Title page, abstract, introduction, methodology, results, conclusion, and references.",
              knowledge: {
                officialSyllabus: "Technical Reports: Types, Structure, and Formatting.",
                deepExplanation: "A technical report is a formal document designed to convey technical information in a clear, easily accessible format. Its structure is standardized to allow readers (managers, engineers, stakeholders) to quickly find the information they need. The Abstract/Executive Summary provides a high-level overview. The Introduction sets the context and objectives. Methodology details the approach, while Results and Discussion analyze the findings. A rigid structure ensures reproducibility and logical flow.",
                simpleExplanation: "A technical report is a formal document explaining a project or research. It has a specific order: summary, intro, how you did it, what you found, and conclusion.",
                advancedExplanation: "Modern technical reporting often uses Markdown or LaTeX to enforce structural consistency. Utilizing tools like Jupyter Notebooks allows for 'executable reports' where the data, methodology (code), and results are integrated into a single, reproducible artifact.",
                realWorldExamples: ["A post-mortem report after a server outage.", "An end-of-semester project report."],
                visualExplanationHints: ["A block diagram showing the sections of a report from top to bottom."],
                memoryTricks: ["IMRAD: Introduction, Methods, Results, and Discussion."],
                conceptMaps: {
                  title: "Technical Report Structure",
                  nodes: ["Title Page", "Abstract", "Table of Contents", "Introduction", "Body/Methods", "Results", "Conclusions", "References"],
                  edges: []
                },
                dependencyGraph: ["topic-1-1-2"],
                learningObjectives: ["Identify the standard sections of a technical report.", "Write an effective abstract.", "Understand the purpose of an executive summary."],
                difficultyLevel: 3,
                estimatedStudyTime: 60,
                revisionStrategy: "Analyze an existing technical report and identify its sections.",
                examStrategy: "Memorize the IMRAD format and explain the purpose of each section.",
                pyqMapping: ["Describe the standard structure of a formal technical report.", "What is the difference between an abstract and an executive summary?"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "Is the abstract written first?", a: "No, it is usually written last, as it summarizes the entire completed report." }
                ],
                commonMistakes: ["Putting new information in the conclusion.", "Making the abstract too long."],
                typicalMisconceptions: ["A report is just an essay. False, it is highly structured with headings, subheadings, and specific sections."]
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 15,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 20,
                topicDependency: ["topic-1-1-2"],
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 10,
                retentionScore: 80,
                placementScore: 50,
                interviewScore: 40,
                learningPriority: 3,
                careerMapping: ["Research Scientist", "Data Analyst"]
              }
            }
          ]
        },
        {
          id: "chapter-2-2",
          title: "Routine Business Correspondence",
          description: "Writing effective emails, memos, and professional letters.",
          topics: [
            {
              id: "topic-2-2-1",
              title: "Email Etiquette and Structure",
              description: "Subject lines, salutations, body, sign-offs, and professional tone.",
              knowledge: {
                officialSyllabus: "Email writing, Memos, and Business Letters.",
                deepExplanation: "Email remains the primary asynchronous communication tool in business. Effective email writing requires a clear, actionable subject line. The 'Bottom Line Up Front' (BLUF) principle dictates that the core message or request should appear in the first few sentences. Proper etiquette involves appropriate salutations, avoiding all-caps (which implies shouting), using bullet points for readability, and clear sign-offs with contact information.",
                simpleExplanation: "Write emails that are short and to the point. Use a clear subject line, state your purpose early, use bullet points, and end politely.",
                advancedExplanation: "In enterprise environments, emails often serve as legal documentation and audit trails. Therefore, precision in language and tone is critical. Furthermore, understanding the nuances of CC (carbon copy) and BCC (blind carbon copy) is essential for managing information flow and stakeholder visibility without violating privacy.",
                realWorldExamples: ["Sending a status update to a client.", "Requesting a code review from a colleague."],
                visualExplanationHints: ["An anatomy of a good email: Subject, Salutation, Opening, Body, Call to Action, Closing, Signature."],
                memoryTricks: ["BLUF: Bottom Line Up Front."],
                conceptMaps: {
                  title: "Email Structure",
                  nodes: ["Subject Line", "Salutation", "BLUF", "Body/Details", "Call to Action", "Sign-off"],
                  edges: []
                },
                dependencyGraph: ["topic-1-1-2"],
                learningObjectives: ["Write a professional email.", "Apply the BLUF principle.", "Understand CC and BCC usage."],
                difficultyLevel: 2,
                estimatedStudyTime: 30,
                revisionStrategy: "Draft 3 different emails: a request, an apology, and a status update.",
                examStrategy: "When asked to draft an email in the exam, always include 'To', 'CC', 'Subject', and an 'Attachment' indicator if needed.",
                pyqMapping: ["Draft an email to your manager requesting a week's leave.", "Explain the importance of a subject line in an email."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "How long should an email be?", a: "As concise as possible. If it requires scrolling multiple times, it should probably be a meeting or a report." }
                ],
                commonMistakes: ["Leaving the subject line blank.", "Hitting 'Reply All' unnecessarily."],
                typicalMisconceptions: ["Emails are informal. False, workplace emails represent you professionally and legally."]
              },
              intelligence: {
                difficultyPrediction: 15,
                failureProbability: 5,
                averageStudyTime: 30,
                expectedMarks: 8,
                weightagePrediction: 15,
                topicDependency: ["topic-1-1-2"],
                conceptConfidence: 95,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 90,
                placementScore: 90,
                interviewScore: 80,
                learningPriority: 1,
                careerMapping: ["All Software Roles", "Product Manager"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Professional Communication",
      description: "Resume writing, job applications, and interview preparation.",
      chapters: [
        {
          id: "chapter-3-1",
          title: "Career Planning and Applications",
          description: "Creating effective resumes, CVs, and cover letters.",
          topics: [
            {
              id: "topic-3-1-1",
              title: "Resume and CV Writing",
              description: "Differences between Resume and CV, formatting, sections, and ATS optimization.",
              knowledge: {
                officialSyllabus: "Resume Writing, CV, Biodata, Formatting.",
                deepExplanation: "A Resume is a concise, customizable summary of skills and experience typically 1-2 pages long, used primarily for industry jobs. A CV (Curriculum Vitae) is a comprehensive document detailing academic background, research, and publications, used in academia. Modern resume writing focuses on ATS (Applicant Tracking System) optimization. This involves using standard formatting, predictable headings, and incorporating keywords from the job description. Action verbs and quantifiable achievements (e.g., 'Increased efficiency by 20%') are crucial for impact.",
                simpleExplanation: "A resume is a 1-page summary of your skills and jobs to get an interview. Use strong verbs, numbers to show your impact, and make it easy for computer systems to read.",
                advancedExplanation: "In the tech industry, a resume is parsed by heuristic algorithms. Using non-standard fonts, complex tables, or multi-column layouts can break the ATS parser, resulting in an automatic rejection. Furthermore, the XYZ formula by Google ('Accomplished [X] as measured by [Y], by doing [Z]') is the gold standard for bullet points.",
                realWorldExamples: ["A one-page software engineering resume highlighting projects and LeetCode ratings.", "An academic CV applying for a Ph.D. program."],
                visualExplanationHints: ["Side-by-side comparison of a bad resume (cluttered, paragraphs) vs. a good resume (bullet points, clear sections)."],
                memoryTricks: ["XYZ Formula: Accomplished X, measured by Y, by doing Z."],
                conceptMaps: {
                  title: "Resume vs CV",
                  nodes: ["Resume", "CV", "1-2 Pages", "Customized", "Industry", "Comprehensive", "Academic/Research"],
                  edges: [
                    { source: "Resume", target: "1-2 Pages", label: "length" },
                    { source: "Resume", target: "Industry", label: "used in" },
                    { source: "CV", target: "Comprehensive", label: "length" },
                    { source: "CV", target: "Academic/Research", label: "used in" }
                  ]
                },
                dependencyGraph: ["topic-2-2-1"],
                learningObjectives: ["Differentiate between a Resume, CV, and Biodata.", "Write ATS-friendly resume bullet points using the XYZ formula.", "Structure a professional resume."],
                difficultyLevel: 2,
                estimatedStudyTime: 50,
                revisionStrategy: "Draft your own resume using LaTeX or a standard Word template.",
                examStrategy: "If asked to draft a resume, include dummy contact info, an objective/summary, education, skills, and projects.",
                pyqMapping: ["What are the key differences between a CV and a Resume?", "Draft a resume applying for the post of a Software Developer."],
                weightage: 20,
                frequentlyAskedQuestions: [
                  { q: "Should I include a photo on my resume?", a: "In countries like the US or UK, no, to avoid bias. In some European or Asian countries, it may be standard. For standard tech roles, avoid photos." }
                ],
                commonMistakes: ["Using paragraphs instead of bullet points.", "Focusing on duties instead of achievements.", "Including 'References available upon request' (it's assumed)."],
                typicalMisconceptions: ["A resume should list everything you've ever done. False, it should be tailored to the specific job."]
              },
              intelligence: {
                difficultyPrediction: 10,
                failureProbability: 2,
                averageStudyTime: 50,
                expectedMarks: 15,
                weightagePrediction: 25,
                topicDependency: [],
                conceptConfidence: 98,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 30,
                retentionScore: 95,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 1,
                careerMapping: ["All Careers"]
              }
            },
            {
              id: "topic-3-1-2",
              title: "Job Applications and Cover Letters",
              description: "Writing persuasive cover letters and completing job applications.",
              knowledge: {
                officialSyllabus: "Cover Letters, Job Application Letters.",
                deepExplanation: "A cover letter accompanies a resume and provides a narrative connection between the applicant's experience and the company's needs. It should not repeat the resume; instead, it expands on a specific relevant project or trait. Structurally, it includes a formal header, a hook in the introduction, a body paragraph detailing value alignment, and a closing call to action. In technical fields, a cover letter might also explain a gap in employment or highlight open-source contributions.",
                simpleExplanation: "A cover letter is a one-page letter explaining WHY you are the perfect fit for the job and the company. It tells a story that your resume can't.",
                advancedExplanation: "Cold-emailing a hiring manager with a tailored cover letter (or a 'Pain Letter' identifying a specific problem the company faces and how you can solve it) drastically increases interview conversion rates compared to generic portal submissions.",
                realWorldExamples: ["A cover letter explaining a transition from Mechanical Engineering to Data Science.", "A short, punchy email cover letter to a startup founder."],
                visualExplanationHints: ["A 3-paragraph structure block diagram: Intro (Hook), Body (Value Proposition), Conclusion (Call to Action)."],
                memoryTricks: ["Cover Letter structure: Hook, Pitch, Close."],
                conceptMaps: {
                  title: "Cover Letter Structure",
                  nodes: ["Header", "Salutation", "Opening (Hook)", "Body (Value)", "Closing (CTA)", "Sign-off"],
                  edges: []
                },
                dependencyGraph: ["topic-3-1-1"],
                learningObjectives: ["Write a tailored cover letter.", "Align personal skills with a job description."],
                difficultyLevel: 3,
                estimatedStudyTime: 40,
                revisionStrategy: "Find a job posting online and write a customized 3-paragraph cover letter for it.",
                examStrategy: "Always follow the formal business letter format (Sender's Address, Date, Receiver's Address, Subject, Salutation).",
                pyqMapping: ["Draft a job application letter along with a cover letter for the position of a Systems Engineer."],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "Are cover letters still necessary?", a: "While some companies don't read them, a well-written cover letter can be the tie-breaker between you and a candidate with a similar resume." }
                ],
                commonMistakes: ["Summarizing the resume verbatim.", "Using a generic 'To Whom It May Concern'.", "Making it all about 'what I want' instead of 'how I can help the company'."],
                typicalMisconceptions: ["A cover letter should be very long. False, it should be concise, ideally under 300 words."]
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 10,
                averageStudyTime: 40,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: ["topic-3-1-1"],
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 88,
                placementScore: 80,
                interviewScore: 50,
                learningPriority: 2,
                careerMapping: ["All Careers"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Technical Reading and Writing Strategies",
      description: "Reading technical texts, summarizing, and paraphrasing.",
      chapters: [
        {
          id: "chapter-4-1",
          title: "Technical Reading Comprehension",
          description: "Techniques for extracting information from complex technical texts.",
          topics: [
            {
              id: "topic-4-1-1",
              title: "Reading Technical Texts",
              description: "Skimming, scanning, deep reading, and understanding technical jargon.",
              knowledge: {
                officialSyllabus: "Reading Technical Texts, Skimming, Scanning.",
                deepExplanation: "Technical reading is active, goal-oriented reading. Engineers read manuals, API docs, research papers, and RFCs. Techniques like 'Skimming' (getting the main idea) and 'Scanning' (looking for specific data like a parameter type) are essential for efficiency. Deep reading is used when implementing a complex algorithm. SQ3R (Survey, Question, Read, Recite, Review) is a proven framework for retaining complex technical information.",
                simpleExplanation: "You don't read an API documentation like a novel. You skim to understand what it does, scan to find the exact function you need, and read deeply to understand the inputs and outputs.",
                advancedExplanation: "When reviewing academic papers or technical RFCs (Request for Comments), experts often read out of order: Abstract -> Conclusion -> Figures/Diagrams -> Methodology. This non-linear approach builds a mental framework before diving into dense mathematical or architectural details.",
                realWorldExamples: ["Scanning an AWS documentation page to find the exact IAM policy JSON.", "Skimming a whitepaper on a new consensus algorithm."],
                visualExplanationHints: ["A visual showing an eye moving down a page quickly (skimming) vs. zigzagging to find a keyword (scanning)."],
                memoryTricks: ["SQ3R: Survey, Question, Read, Recite, Review."],
                conceptMaps: {
                  title: "Reading Strategies",
                  nodes: ["Technical Reading", "Skimming (Main Idea)", "Scanning (Specific Info)", "Intensive (Deep Understanding)"],
                  edges: []
                },
                dependencyGraph: [],
                learningObjectives: ["Distinguish between skimming and scanning.", "Apply the SQ3R method.", "Efficiently navigate technical documentation."],
                difficultyLevel: 2,
                estimatedStudyTime: 30,
                revisionStrategy: "Take a page of unfamiliar technical documentation and give yourself 10 seconds to find a specific term (Scanning practice).",
                examStrategy: "Provide clear examples distinguishing skimming (e.g., reading headings) and scanning (e.g., looking up a phone number).",
                pyqMapping: ["Differentiate between skimming and scanning with appropriate examples.", "Discuss strategies for effectively reading a technical manual."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Is it bad to skip sections when reading technical text?", a: "No, technical texts are modular. Skipping irrelevant sections is a highly effective strategy." }
                ],
                commonMistakes: ["Trying to read an entire 500-page manual cover-to-cover.", "Not utilizing the index or table of contents."],
                typicalMisconceptions: ["Speed reading is always the best approach. False, speed reading is terrible for deep technical comprehension or mathematical proofs."]
              },
              intelligence: {
                difficultyPrediction: 15,
                failureProbability: 5,
                averageStudyTime: 30,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: [],
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 85,
                placementScore: 40,
                interviewScore: 30,
                learningPriority: 3,
                careerMapping: ["Software Engineer", "Systems Architect"]
              }
            },
            {
              id: "topic-4-1-2",
              title: "Summarizing and Paraphrasing",
              description: "Condensing information and restating without plagiarism.",
              knowledge: {
                officialSyllabus: "Paraphrasing, Summarizing, Précis Writing.",
                deepExplanation: "Summarizing involves condensing a text to its core ideas (usually 1/3rd or 1/4th of the original length) while maintaining the original tone. Paraphrasing is rewriting a specific section in your own words, usually at a similar length to the original, primarily to clarify complex jargon or integrate it seamlessly into your own writing. Both require a deep understanding of the source text. In précis writing, strict adherence to the original logical structure and a specific word count limit are mandated. Proper attribution is critical to avoid plagiarism.",
                simpleExplanation: "Summarizing is giving the short version of a long text. Paraphrasing is taking a sentence or paragraph and explaining it in your own words.",
                advancedExplanation: "In academic research or patent drafting, paraphrasing must be accompanied by rigorous citation. Automated plagiarism detection tools (like Turnitin) use string-matching and semantic analysis. True paraphrasing requires synthesizing the concept, not just substituting synonyms (which is known as 'patchwriting' and is considered a form of plagiarism).",
                realWorldExamples: ["Writing an executive summary of a 50-page financial report.", "Paraphrasing a complex StackOverflow explanation as comments in your code."],
                visualExplanationHints: ["A funnel showing a large document becoming a small summary.", "A 'Translate' icon showing complex text becoming simple text (Paraphrasing)."],
                memoryTricks: ["Summary = Shorten. Paraphrase = Put in your own words."],
                conceptMaps: {
                  title: "Condensing Text",
                  nodes: ["Source Text", "Summary (Shorter, Main Ideas)", "Paraphrase (Same Length, Own Words)", "Précis (Strict Ratio, Preserves Structure)"],
                  edges: []
                },
                dependencyGraph: ["topic-4-1-1"],
                learningObjectives: ["Write a précis of a given passage.", "Paraphrase a technical paragraph.", "Understand how to avoid plagiarism."],
                difficultyLevel: 4,
                estimatedStudyTime: 60,
                revisionStrategy: "Read a news article and write a 3-sentence summary. Then take one paragraph and rewrite it completely in your own words.",
                examStrategy: "For précis writing, count the words, identify the core theme, and write a title. Stick strictly to 1/3rd length.",
                pyqMapping: ["Write a précis of the following passage and provide a suitable title.", "What is the difference between summarizing and paraphrasing?"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "Does paraphrasing require a citation?", a: "Yes, if the idea is not common knowledge, you must cite the original source even if you changed the words." }
                ],
                commonMistakes: ["Adding personal opinions to a summary.", "Just using a thesaurus to swap words while paraphrasing (Patchwriting)."],
                typicalMisconceptions: ["Summarizing is just picking the first and last sentence of every paragraph. False, it requires synthesizing the whole idea."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 20,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: ["topic-4-1-1"],
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 30,
                interviewScore: 20,
                learningPriority: 2,
                careerMapping: ["Technical Writer", "Researcher"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-5",
      title: "Grammar and Mechanics in Technical Writing",
      description: "Punctuation, abbreviations, and avoiding common errors.",
      chapters: [
        {
          id: "chapter-5-1",
          title: "Mechanics of Writing",
          description: "Ensuring precision and clarity through grammar.",
          topics: [
            {
              id: "topic-5-1-1",
              title: "Punctuation and Stylistics",
              description: "Correct usage of commas, semicolons, colons, and capitalization in technical documents.",
              knowledge: {
                officialSyllabus: "Mechanics of writing: Punctuation, Abbreviations, Capitalization.",
                deepExplanation: "Punctuation in technical writing isn't just about grammar; it's about logic and disambiguation. A misplaced comma can alter the meaning of a technical requirement or a legal contract. The semicolon joins independent but related clauses, reducing sentence fragmentation. Colons are used to introduce lists or code blocks. Acronyms (pronounced as words, like NASA) and Initialisms (pronounced letter-by-letter, like API) must be expanded on first use.",
                simpleExplanation: "Punctuation helps the reader know when to pause, stop, or expect a list. In technical writing, being exact with punctuation prevents expensive misunderstandings.",
                advancedExplanation: "Consider the 'Oxford Comma' in requirement specifications. 'The system supports JSON, XML, and YAML' is unambiguous. Without the Oxford comma ('JSON, XML and YAML'), a parser or a developer might interpret 'XML and YAML' as a single bundled data structure. Precision is non-negotiable.",
                realWorldExamples: ["Using a colon before a bulleted list of API endpoints.", "Expanding 'DOM (Document Object Model)' on first use in a manual."],
                visualExplanationHints: ["Examples of sentences with and without commas changing the meaning entirely."],
                memoryTricks: ["Semicolon = Super Comma (connects two full sentences)."],
                conceptMaps: {
                  title: "Technical Punctuation",
                  nodes: ["Punctuation", "Comma (Pause/List)", "Semicolon (Join sentences)", "Colon (Introduce list)", "Hyphen (Compound words)"],
                  edges: []
                },
                dependencyGraph: [],
                learningObjectives: ["Correctly use semicolons and colons.", "Understand the rules for defining abbreviations.", "Apply the Oxford comma for clarity."],
                difficultyLevel: 2,
                estimatedStudyTime: 30,
                revisionStrategy: "Take a block of unpunctuated text and add the correct punctuation.",
                examStrategy: "Be prepared to correct grammatically incorrect sentences in the exam. Focus on subject-verb agreement and punctuation.",
                pyqMapping: ["Punctuate the following paragraph correctly.", "Explain the rules for using abbreviations in technical reports."],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "Do I always need to expand an abbreviation?", a: "Yes, on its very first use in the document, unless it is universally known like 'HTML' or 'USB' (though expanding is still safer)." }
                ],
                commonMistakes: ["Using a comma splice (joining two full sentences with just a comma).", "Capitalizing random words for emphasis."],
                typicalMisconceptions: ["Grammar doesn't matter as long as the technical content is right. False, poor grammar destroys credibility and causes confusion."]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 10,
                averageStudyTime: 30,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: [],
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 10,
                retentionScore: 80,
                placementScore: 60,
                interviewScore: 50,
                learningPriority: 3,
                careerMapping: ["Technical Writer", "Quality Assurance"]
              }
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      name: "The 7 Cs of Communication",
      equation: "Clear + Concise + Concrete + Correct + Coherent + Complete + Courteous",
      variables: [
        { name: "Clear", description: "Unambiguous language" },
        { name: "Concise", description: "Brief and to the point" }
      ],
      useCase: "Evaluating any professional communication."
    },
    {
      name: "XYZ Resume Formula (Google)",
      equation: "Accomplished [X] as measured by [Y], by doing [Z].",
      variables: [
        { name: "X", description: "The achievement or impact" },
        { name: "Y", description: "The metric or number proving the impact" },
        { name: "Z", description: "The action or technical skill used" }
      ],
      useCase: "Writing high-impact resume bullet points."
    }
  ],
  codeSnippets: [
    {
      title: "Markdown Technical Report Template",
      code: "# Title\n\n## Abstract\nBrief summary.\n\n## Introduction\nContext and problem.\n\n## Methodology\nHow it was solved.\n\n## Results\nData and findings.\n\n## Conclusion\nFinal thoughts.\n",
      language: "markdown",
      explanation: "Standard IMRAD structure represented in Markdown for GitHub or documentation sites."
    },
    {
      title: "Professional Email Template",
      code: "Subject: Request for Code Review: Authentication Module\n\nHi [Name],\n\nI have completed the initial implementation of the OAuth2 authentication module. (BLUF)\n\nKey changes:\n- Added JWT token generation.\n- Secured the /api/user endpoints.\n\nCould you please review PR #123 by EOD Thursday?\n\nThanks,\n[Your Name]",
      language: "text",
      explanation: "A standard, concise business email utilizing the BLUF (Bottom Line Up Front) principle."
    }
  ],
  pyqs: [
    {
      years: [2022],
      q: "Draft a resume for the position of a Data Scientist at a multinational company.",
      marks: 10,
      topicId: "topic-3-1-1",
      solution: "Ensure a 1-2 page format. Include Header (Contact info), Objective/Summary, Education, Technical Skills (Python, SQL, ML), Projects (using the XYZ formula), and Experience."
    },
    {
      years: [2021],
      q: "Discuss the 7 Cs of effective communication in detail.",
      marks: 8,
      topicId: "topic-1-1-2",
      solution: "List and explain Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous with one technical example for each."
    }
  ],
  quizBank: [
    {
      q: "Which of the following is NOT one of the 7 Cs of communication?",
      options: ["Clear", "Concise", "Complex", "Concrete"],
      answerIndex: 0,
      explanation: "The 7 Cs are Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous."
    },
    {
      q: "What does 'ATS' stand for in the context of job applications?",
      options: ["Automated Tracking System", "Applicant Tracking System", "Application Transfer System", "Applied Technical Skills"],
      answerIndex: 0,
      explanation: "Applicant Tracking Systems automatically scan and filter resumes based on keywords."
    },
    {
      q: "What is the primary purpose of an Executive Summary in a technical report?",
      options: ["To list references", "To provide a highly detailed methodological breakdown", "To allow busy stakeholders to grasp the main findings quickly", "To serve as a cover page"],
      answerIndex: 0,
      explanation: "An executive summary provides a high-level overview for decision-makers who may not read the entire report."
    }
  ],
  flashcards: [
    { id: "fc-1", topicId: "tc-u1-c1-t1", front: "What is the 'BLUF' principle in email writing?", back: "Bottom Line Up Front. State the purpose or request of the email in the very first sentence." },
    { id: "fc-2", topicId: "tc-u1-c1-t1", front: "What is the difference between a Resume and a CV?", back: "A Resume is a short (1-2 page) summary for industry jobs. A CV is a comprehensive document listing all academic and research history." },
    { id: "fc-3", topicId: "tc-u1-c1-t1", front: "What does the SQ3R reading strategy stand for?", back: "Survey, Question, Read, Recite, Review." },
    { id: "fc-4", topicId: "tc-u1-c1-t1", front: "What is Patchwriting?", back: "A form of plagiarism where one simply replaces words with synonyms without changing the sentence structure or synthesizing the idea." }
  ],
  labs: [],
  viva: [
    { id: "viva-5", q: "Why should you use bullet points instead of paragraphs in a resume?", a: "Bullet points make the document scannable. Recruiters spend only 6-10 seconds on a resume, and paragraphs are too dense to parse quickly." },
    { id: "viva-6", q: "What happens if your technical report lacks a 'Methodology' section?", a: "The report loses credibility because the results cannot be verified or reproduced by others." }
  ],
  roadmap: ['tc-u1-c1-t1']
};
