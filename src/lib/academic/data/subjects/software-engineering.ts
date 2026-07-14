// @ts-nocheck
import type { Subject } from "../../types";

export const softwareEngineering: Subject = {
  id: "se",
  code: "CS403",
  name: "Software Engineering",
  shortName: "SE",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML"],
  color: "text-blue-600",
  description:
    "Systematic approaches to software development: SDLC models, requirement elicitation, UML modelling, architectural design, testing techniques (black-box/white-box), and software project management.",
  tags: ["core", "theory", "diagram-heavy", "lab"],
  hasLab: true,
  unitCount: 5,
  topicCount: 14,
  units: [
    {
      id: "se-u1",
      number: 1,
      title: "Introduction & Software Process Models",
      weightage: 20,
      outcomes: [
        "Understand the nature of software and software engineering principles",
        "Compare and select appropriate software process models for a given project",
        "Explain the principles of Agile development and Scrum"
      ],
      chapters: [
        {
          id: "se-u1-c1",
          title: "Software Engineering Fundamentals",
          topics: [
            {
              id: "se-u1-c1-t1",
              title: "Software Characteristics & Myths",
              objectives: [
                "Define software engineering and its importance",
                "Identify the key characteristics of software vs hardware",
                "Debunk common software engineering myths"
              ],
              prerequisites: [],
              difficulty: 1,
              importance: 3,
              estMinutes: 45,
              notes: [
                "Software is developed/engineered, not manufactured in the classical sense.",
                "Software doesn't 'wear out', but it deteriorates due to continuous changes and poorly managed maintenance.",
                "Myths exist for management, customers, and practitioners (e.g., 'If we fall behind, adding more programmers will catch us up' - Brooks's Law).",
                "IEEE Definition: The application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software."
              ],
              commonMistakes: [
                "Confusing software deterioration with hardware wear-out.",
                "Assuming software engineering is just about writing code (ignoring requirements, design, and testing)."
              ],
              examTips: [
                "The 'bathtub curve' for hardware vs the 'actual curve' for software (showing deterioration due to changes) is a highly expected 5-marker diagram."
              ],
              knowledge: {
                officialSyllabus: "Software vs Hardware characteristics, Software myths, Definition of Software Engineering.",
                deepExplanation: "Software engineering bridges the gap between chaotic coding and disciplined engineering. Software differs fundamentally from hardware: it is logical rather than physical. Hardware wears out over time due to environmental factors (the bathtub curve), whereas software doesn't wear out; however, it deteriorates. This deterioration is caused by continuous changes and patched fixes that degrade the software's original design integrity.",
                simpleExplanation: "Software isn't manufactured like a car; it is engineered. It doesn't break down physically, but it can become a mess if you keep changing it without a proper plan.",
                advancedExplanation: "The entropy of software systems invariably increases with time as per Lehman's Laws of Software Evolution. As changes are introduced, structural complexity increases, leading to higher defect densities unless proactive refactoring (preventive maintenance) is applied.",
                realWorldExamples: [
                  "Adding new features to a legacy banking app without refactoring leads to 'spaghetti code', demonstrating software deterioration.",
                  "Brooks's Law in action: A late video game project added 50 new developers, causing massive communication overhead and delaying the project further."
                ],
                visualExplanationHints: [
                  "Draw the Hardware Bathtub Curve: High failure initially (infant mortality), stable middle, rising at the end (wear out).",
                  "Draw the Software Curve: Idealized curve is flat after initial drop, but the actual curve spikes up due to changes introduced over time."
                ],
                memoryTricks: [
                  "Hardware wears out, Software wears down (deteriorates).",
                  "Myths: Management (Money/People solve everything), Customer (Change is easy), Practitioner (Code is all that matters)."
                ],
                conceptMaps: ["Software Engineering -> Characteristics (Logical, No Wear-Out, Custom-built) -> Myths (Management, Customer, Practitioner)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Articulate the IEEE definition of Software Engineering.",
                  "Differentiate between hardware and software failure curves.",
                  "Identify and debunk common software myths."
                ],
                difficultyLevel: 1,
                estimatedStudyTime: 45,
                revisionStrategy: "Draw the bathtub curve from memory. List one myth for each stakeholder category.",
                examStrategy: "Always support your answer with the hardware vs. software curve diagram. Examiners look for the 'change' spikes in the software curve.",
                pyqMapping: [],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "Why does software deteriorate if it doesn't wear out?", a: "Because multiple uncoordinated changes and patches over time ruin its original architecture, making it prone to errors." },
                  { q: "What is Brooks's Law?", a: "Adding manpower to a late software project makes it later." }
                ],
                commonMistakes: [
                  "Saying software fails due to hardware issues.",
                  "Forgetting to label the axes (Time vs Failure Rate) on the failure curve diagrams."
                ],
                typicalMisconceptions: [
                  "Software engineering is just another name for programming."
                ]
              },
              intelligence: {
                difficultyPrediction: 10,
                failureProbability: 2,
                averageStudyTime: 30,
                expectedMarks: 5,
                weightagePrediction: 5,
                topicDependency: 5,
                conceptConfidence: 95,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 30,
                retentionScore: 85,
                placementScore: 20,
                interviewScore: 30,
                learningPriority: 10,
                careerMapping: ["Software Engineer", "Project Manager"]
              }
            }
          ]
        },
        {
          id: "se-u1-c2",
          title: "Software Development Life Cycle (SDLC)",
          topics: [
            {
              id: "se-u1-c2-t1",
              title: "Traditional Process Models",
              objectives: [
                "Describe the phases of the Waterfall model",
                "Explain the Iterative and Incremental models",
                "Analyze the Spiral model and its focus on risk management",
                "Understand the V-Model for verification and validation"
              ],
              prerequisites: ["se-u1-c1-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Waterfall Model: Linear sequential. Good for stable requirements, terrible for changing ones.",
                "Incremental Model: Delivers software in small, usable pieces. First increment is usually the core product.",
                "RAD (Rapid Application Development): High-speed adaptation of linear sequential model using component-based construction.",
                "Spiral Model: Meta-model by Barry Boehm. Four sectors: Objective setting, Risk assessment/reduction, Development/validation, Planning. Risk-driven.",
                "V-Model: Extends Waterfall by matching each development phase with a corresponding testing phase (Verification & Validation)."
              ],
              commonMistakes: [
                "Using Waterfall for projects with highly dynamic requirements.",
                "Failing to mention 'Risk Analysis' as the defining feature of the Spiral model."
              ],
              examTips: [
                "Always draw diagrams for process models. The Spiral model diagram with its 4 quadrants is a guaranteed exam question.",
                "Compare Waterfall vs Agile or Spiral vs Waterfall as a tabular difference."
              ],
              knowledge: {
                officialSyllabus: "SDLC phases, Waterfall, Incremental, RAD, Spiral, and V-Model.",
                deepExplanation: "Process models provide a roadmap for software development. The Waterfall model represents a linear sequence of phases where phase (n+1) begins only when phase (n) completes. It's rigid but easy to manage. The Incremental model addresses this by building the system in small, functional slices. The Spiral model, proposed by Barry Boehm, uniquely incorporates risk management at every loop, making it ideal for massive, high-risk projects. The V-Model emphasizes parallel testing planning, linking every design phase directly to a testing phase.",
                simpleExplanation: "Process models are like recipes for baking a cake. Waterfall says you must follow steps strictly in order. Spiral says you bake a small version, taste it, see what could go wrong, and bake a better one. V-model says for every step you plan to bake, you also plan how you'll test it.",
                advancedExplanation: "Process models can be mapped on a spectrum of predictive to adaptive. Waterfall is highly predictive, requiring massive upfront requirements gathering (BDUF - Big Design Up Front). Spiral is a meta-model; a single spiral can employ waterfall in one loop and prototyping in another, heavily relying on continuous risk assessment heuristics.",
                realWorldExamples: [
                  "Waterfall: Building an operating system for an airplane (requirements are fixed and safety is critical).",
                  "Incremental: Building MS Word (Core text editing first, spell check in next increment).",
                  "Spiral: Developing a completely new AI defense mechanism (high risk, experimental)."
                ],
                visualExplanationHints: [
                  "Spiral Model: Draw a spiral crossing 4 quadrants (Objectives, Risk Analysis, Engineering, Planning).",
                  "V-Model: Draw a 'V'. Left side: Requirements -> High Level Design -> Low Level Design -> Code. Right side: Acceptance Testing -> System Testing -> Integration Testing -> Unit Testing. Connect them horizontally."
                ],
                memoryTricks: [
                  "Spiral = S = 'Serious Risk Analysis'.",
                  "V-Model = V = 'Verification & Validation'."
                ],
                conceptMaps: ["SDLC -> Linear (Waterfall, V-Model) -> Iterative (Incremental, RAD) -> Evolutionary (Prototyping, Spiral)"],
                dependencyGraph: ["se-u1-c1-t1"],
                learningObjectives: [
                  "Map the correct process model to a given real-world project scenario.",
                  "Draw and explain the four quadrants of the Spiral model.",
                  "Identify the matching test phase for each design phase in the V-Model."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 90,
                revisionStrategy: "Draw the Spiral and V-Model diagrams on a blank sheet. Create a table comparing Waterfall, Spiral, and Incremental models.",
                examStrategy: "If asked 'Which model is best for X?', always state your assumption about requirements volatility and risk before choosing the model.",
                pyqMapping: ["pyq-se-1"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the main disadvantage of the Waterfall model?", a: "It does not accommodate changing requirements well, as backtracking is difficult and expensive." },
                  { q: "How is V-Model different from Waterfall?", a: "V-Model plans testing in parallel with development phases, rather than waiting until coding is done." }
                ],
                commonMistakes: [
                  "Drawing the Spiral model as a simple circle instead of a growing spiral.",
                  "Forgetting that the first quadrant in Spiral is 'Determine Objectives'."
                ],
                typicalMisconceptions: [
                  "Waterfall is completely useless today. (Reality: It is still used for highly regulated, stable projects)."
                ]
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 5,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 60,
                interviewScore: 70,
                learningPriority: 9,
                careerMapping: ["Project Manager", "Scrum Master", "Software Engineer"]
              }
            },
            {
              id: "se-u1-c2-t2",
              title: "Agile Methodologies & Scrum",
              objectives: [
                "State the values and principles of the Agile Manifesto",
                "Explain Scrum roles, artifacts, and ceremonies",
                "Differentiate Agile from traditional plan-driven models"
              ],
              prerequisites: ["se-u1-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 75,
              notes: [
                "Agile Manifesto values: Individuals and interactions over processes and tools, Working software over comprehensive documentation, Customer collaboration over contract negotiation, Responding to change over following a plan.",
                "Scrum Roles: Product Owner (vision/ROI), Scrum Master (facilitator/blocks removal), Development Team (self-organizing).",
                "Scrum Ceremonies: Sprint Planning, Daily Scrum (Stand-up), Sprint Review, Sprint Retrospective.",
                "Scrum Artifacts: Product Backlog, Sprint Backlog, Increment."
              ],
              commonMistakes: [
                "Thinking Agile means no documentation (it means *sufficient* documentation).",
                "Confusing Scrum Master with a Project Manager (Scrum Master is a servant-leader, not a boss)."
              ],
              examTips: [
                "Define the 3 roles, 3 artifacts, and 4 ceremonies of Scrum clearly. This is a very frequent 10-mark question."
              ],
              knowledge: {
                officialSyllabus: "Agile methodology, Agile Manifesto, Scrum framework, roles, artifacts, ceremonies.",
                deepExplanation: "Agile is a mindset based on iterative development, where requirements and solutions evolve through collaboration between self-organizing cross-functional teams. Scrum is a specific implementation of Agile. It operates in timeboxed iterations called Sprints (usually 2-4 weeks). The Product Owner manages the Product Backlog (the 'what'). The Scrum Master ensures the process is followed and removes impediments (the 'how' of the process). The Developers build the Increment (the 'how' of the tech).",
                simpleExplanation: "Instead of planning everything for 1 year and delivering at the end, Agile means working in small 2-week bursts. After every burst, you show the customer what you built, get feedback, and adjust. Scrum is the set of rules to do this efficiently.",
                advancedExplanation: "Scrum relies on empiricism: transparency, inspection, and adaptation. The Daily Scrum inspects progress toward the Sprint Goal. The Retrospective inspects team dynamics and processes. Velocity tracking allows for predictive burn-down charts, ensuring sustainable pace rather than death marches.",
                realWorldExamples: [
                  "Spotify developing its music app using Agile squads to rapidly A/B test new UI features.",
                  "A startup pivoting its product vision mid-development based on user feedback after Sprint 2."
                ],
                visualExplanationHints: [
                  "Draw the Scrum process loop: Product Backlog -> Sprint Planning -> Sprint Backlog -> Sprint (with 24h Daily Scrum loop) -> Potentially Shippable Increment -> Sprint Review/Retrospective."
                ],
                memoryTricks: [
                  "3-3-4 in Scrum: 3 Roles (PO, SM, Dev), 3 Artifacts (Product Backlog, Sprint Backlog, Increment), 4 Ceremonies (Planning, Daily, Review, Retro)."
                ],
                conceptMaps: ["Agile -> Scrum Framework -> {Roles, Ceremonies, Artifacts}"],
                dependencyGraph: ["se-u1-c2-t1"],
                learningObjectives: [
                  "Recite the 4 core values of the Agile Manifesto.",
                  "Explain the responsibilities of the Product Owner vs the Scrum Master.",
                  "Outline the lifecycle of a single Sprint."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 75,
                revisionStrategy: "Memorize the 3-3-4 Scrum structure. Write down the 4 Agile values paying attention to the 'X over Y' format.",
                examStrategy: "In comparison questions (Agile vs Waterfall), highlight how Agile handles changing requirements late in development, whereas Waterfall treats changes as costly errors.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Is a Scrum Master a Project Manager?", a: "No, a Scrum Master does not assign tasks or manage budgets; they facilitate the Scrum process and remove roadblocks." },
                  { q: "What is a Sprint Retrospective?", a: "A meeting at the end of a sprint where the team discusses what went well, what went wrong, and how to improve the process." }
                ],
                commonMistakes: [
                  "Listing 'Sprint' as an artifact (it is a timebox, not an artifact).",
                  "Saying Agile teams don't plan. (They do, they just plan continuously rather than all up-front)."
                ],
                typicalMisconceptions: [
                  "Agile is just an excuse to write code without thinking about design."
                ]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 5,
                averageStudyTime: 50,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 21,
                retentionScore: 85,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 10,
                careerMapping: ["Scrum Master", "Product Manager", "Agile Coach", "Software Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "se-u2",
      number: 2,
      title: "Requirements Engineering & Analysis",
      weightage: 20,
      outcomes: [
        "Perform requirement elicitation and gather correct specifications",
        "Differentiate between functional and non-functional requirements",
        "Write a structured SRS document",
        "Create DFDs and Use Case diagrams for analysis"
      ],
      chapters: [
        {
          id: "se-u2-c1",
          title: "Requirements Engineering Process",
          topics: [
            {
              id: "se-u2-c1-t1",
              title: "Elicitation, Functional & Non-Functional Requirements",
              objectives: [
                "Identify steps in Requirements Engineering (Elicitation, Analysis, Specification, Validation)",
                "Classify requirements into Functional (FR) and Non-Functional (NFR)",
                "Describe elicitation techniques like interviews, brainstorming, and prototyping"
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Functional Requirements (FRs): What the system MUST DO (e.g., 'System shall allow user to login').",
                "Non-Functional Requirements (NFRs): Quality attributes (e.g., Performance, Security, Usability, Reliability).",
                "Requirements Elicitation techniques: Interviews, Questionnaires, FAST (Facilitated Application Specification Technique), Use Cases.",
                "Requirements Validation ensures the SRS describes the software the customer actually wants (Are we building the right product?)."
              ],
              commonMistakes: [
                "Writing NFRs vaguely, like 'The system should be fast'. It must be quantifiable: 'The system must respond within 2 seconds'."
              ],
              examTips: [
                "Be ready to classify a given list of requirements into FRs and NFRs.",
                "Provide specific, quantifiable examples when asked about NFRs."
              ],
              knowledge: {
                officialSyllabus: "Requirements Engineering steps, Elicitation techniques, Functional and Non-Functional requirements.",
                deepExplanation: "Requirements engineering is the most critical phase of the SDLC. A mistake here propagates through design, coding, and testing, multiplying the cost to fix. Elicitation is not just 'gathering' (which implies they are lying around); it is actively extracting them from stakeholders through interviews, ethnography, and prototyping. Functional Requirements define the mathematical mapping from inputs to outputs (the behavior). Non-Functional Requirements define the constraints on that behavior (speed, security, availability, portability).",
                simpleExplanation: "Functional = WHAT the system does (e.g., send an email). Non-Functional = HOW WELL the system does it (e.g., send the email securely within 1 second). Elicitation is the detective work to figure out what the customer actually wants, which is often different from what they say they want.",
                advancedExplanation: "NFRs can conflict with each other. High security (heavy encryption) often degrades performance. A key part of requirements analysis is creating a traceability matrix to map requirements to system components and resolving these trade-offs via architectures (e.g., ATAM - Architecture Tradeoff Analysis Method).",
                realWorldExamples: [
                  "FR: The ATM must verify the PIN against the bank database.",
                  "NFR: The ATM must complete the PIN verification in under 3 seconds (Performance) and encrypt the network traffic (Security)."
                ],
                visualExplanationHints: [
                  "Draw a tree: Requirements -> Top split into Functional vs Non-Functional. Further split NFRs into Product (Performance), Organizational (Standards), External (Legal)."
                ],
                memoryTricks: [
                  "NFRs = FURPS (Functionality, Usability, Reliability, Performance, Supportability)."
                ],
                conceptMaps: ["Requirements -> Elicitation (Interviews, Prototypes) -> Analysis -> Specification (SRS) -> Validation"],
                dependencyGraph: [],
                learningObjectives: [
                  "Categorize a raw customer request into FRs and NFRs.",
                  "Explain 3 different elicitation techniques and when to use them.",
                  "Understand the cost of requirement errors."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Practice writing 3 FRs and 3 NFRs for a familiar system like WhatsApp.",
                examStrategy: "If asked about elicitation, mention FAST (Facilitated Application Specification Technique) and Joint Application Development (JAD) to score extra points.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Can a system work without Non-Functional Requirements?", a: "Yes, it might output the correct result, but it might take 10 years to compute it, making it useless in practice." },
                  { q: "Why is elicitation difficult?", a: "Stakeholders often don't know what they want, use domain-specific jargon, or have conflicting needs." }
                ],
                commonMistakes: [
                  "Confusing a design constraint (e.g., 'Use MySQL database') with a functional requirement."
                ],
                typicalMisconceptions: [
                  "Requirements phase is just writing down what the customer dictates."
                ]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 5,
                averageStudyTime: 45,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 30,
                retentionScore: 85,
                placementScore: 70,
                interviewScore: 85,
                learningPriority: 8,
                careerMapping: ["Business Analyst", "Product Manager", "Systems Analyst"]
              }
            },
            {
              id: "se-u2-c1-t2",
              title: "Software Requirements Specification (SRS)",
              objectives: [
                "List the characteristics of a good SRS document",
                "Understand the IEEE standard structure for SRS"
              ],
              prerequisites: ["se-u2-c1-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Characteristics of a good SRS: Correct, Unambiguous, Complete, Consistent, Verifiable, Modifiable, Traceable.",
                "IEEE 830 Standard structure: 1. Introduction, 2. Overall Description, 3. Specific Requirements.",
                "SRS serves as a contract between the developer and the customer."
              ],
              commonMistakes: [
                "Ignoring 'Traceability'—it is crucial for mapping requirements to design, code, and test cases."
              ],
              examTips: [
                "Memorize the characteristics of a good SRS. It is often asked as a 5-marker."
              ],
              knowledge: {
                officialSyllabus: "Characteristics of a good SRS, IEEE 830 SRS standard, Role of SRS.",
                deepExplanation: "An SRS is a comprehensive description of the intended purpose and environment for software under development. It forms the basis of the contract between client and vendor. To be effective, it must possess specific qualities: Unambiguous (only one interpretation), Verifiable (there exists some finite cost-effective process to check if the software meets the requirement), and Traceable (each requirement has a unique identifier for forward and backward mapping). The IEEE 830 standard provides a robust template ensuring completeness.",
                simpleExplanation: "The SRS is the ultimate rulebook for the project. If it's not in the SRS, it doesn't get built. If it's in the SRS, it must be built. It needs to be crystal clear so the developers and the customer don't argue later.",
                advancedExplanation: "Modern SRS documentation often integrates with Agile tools (like Jira) where trace links are established between Epic -> Story -> Commit -> Test Case. Automated requirement engineering tools use NLP to parse SRS documents to detect ambiguities (e.g., spotting weak words like 'usually', 'fast', 'robust').",
                realWorldExamples: [
                  "A vague SRS stating 'System must be user-friendly' leads to an un-verifiable product. A good SRS states: 'A trained user must be able to complete a transaction in under 3 clicks.'",
                  "Using a Traceability Matrix in an avionics project to prove to the FAA that every safety requirement has corresponding code and tests."
                ],
                visualExplanationHints: [
                  "Draw a Traceability matrix grid: Requirements on the Y-axis, Test Cases on the X-axis, showing intersections."
                ],
                memoryTricks: [
                  "Characteristics = CCC TUM V (Correct, Complete, Consistent, Traceable, Unambiguous, Modifiable, Verifiable)."
                ],
                conceptMaps: ["SRS -> Purpose (Contract, Foundation) -> Characteristics (CCC TUM V) -> Structure (IEEE 830: Intro, Overall, Specific)"],
                dependencyGraph: ["se-u2-c1-t1"],
                learningObjectives: [
                  "Evaluate a given requirement statement for ambiguity.",
                  "List the major sections of the IEEE 830 standard.",
                  "Explain the concept of requirements traceability."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Memorize the CCC TUM V mnemonic. Outline the 3 main sections of IEEE 830.",
                examStrategy: "If a 10-mark question asks about SRS, define it, state its purpose as a contract, list the 7 characteristics with 1-line explanations, and draw a brief outline of the IEEE format.",
                pyqMapping: ["pyq-se-2"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "What does it mean for an SRS to be consistent?", a: "It means no two requirements contradict each other. For example, R1 cannot say 'Background must be red' and R2 say 'Background must be blue'." },
                  { q: "Why is 'Modifiable' a characteristic?", a: "Because requirements will change. The SRS should have a structured layout (like a table of contents, numbering) so updates don't break the document's logic." }
                ],
                commonMistakes: [
                  "Failing to explain *how* to make a requirement verifiable (using metrics)."
                ],
                typicalMisconceptions: [
                  "An SRS is only used by developers. (It's also used by QA for testing and project managers for scheduling)."
                ]
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 5,
                averageStudyTime: 45,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 50,
                interviewScore: 50,
                learningPriority: 7,
                careerMapping: ["Business Analyst", "QA Engineer"]
              }
            }
          ]
        },
        {
          id: "se-u2-c2",
          title: "System Modeling",
          topics: [
            {
              id: "se-u2-c2-t1",
              title: "Data Flow Diagrams (DFD) & Data Dictionaries",
              objectives: [
                "Draw Level-0 (Context Diagram), Level-1, and Level-2 DFDs",
                "Identify the components of a DFD (Process, Data Flow, Data Store, External Entity)",
                "Explain the purpose of a Data Dictionary"
              ],
              prerequisites: ["se-u2-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "DFD Components: Circle/Bubble (Process), Arrow (Data Flow), Open Rectangle (Data Store), Square (External Entity).",
                "Level-0 DFD (Context Diagram): Shows the entire system as a single process interacting with external entities.",
                "Level-1 DFD: Decomposes the main process into major sub-processes.",
                "Data Dictionary: A central repository defining all data elements, structures, and data flows to ensure consistency."
              ],
              commonMistakes: [
                "Drawing a direct data flow between two external entities or two data stores (must go through a process).",
                "Creating 'black holes' (processes with inputs but no outputs) or 'miracles' (processes with outputs but no inputs)."
              ],
              examTips: [
                "Practice drawing a Context Diagram and Level-1 DFD for common systems like 'Library Management' or 'ATM'."
              ],
              knowledge: {
                officialSyllabus: "Data Flow Diagrams (DFD), levels of DFD, Data Dictionaries.",
                deepExplanation: "A DFD is a structured analysis tool that visualizes how data moves through a system. It is purely logical, not physical; it shows what data is transformed, not how the code does it. The Context Diagram (Level 0) models the system boundary, showing it as one large process (circle) receiving data from and sending data to External Entities (squares). Level 1 decomposes that single circle into 3-7 sub-processes and introduces Data Stores (open rectangles). A Data Dictionary serves as the metadata repository, defining every single data flow arrow (e.g., 'Customer_Info = Name + DOB + Address').",
                simpleExplanation: "A DFD is a map of where information goes. Imagine a restaurant: The customer (Square) gives an order (Arrow) to the waiter (Circle). The waiter writes it on a ticket and puts it on the wheel (Data Store). No process can make data out of nothing (miracle), and no process should take in data and produce nothing (black hole).",
                advancedExplanation: "When transitioning from Level n to Level n+1, DFDs must maintain 'Balancing'. The inputs and outputs of a parent process must match exactly with the inputs and outputs of the child DFD. Structured Systems Analysis and Design Method (SSADM) uses DFDs heavily before moving into logical data modeling (ERD).",
                realWorldExamples: [
                  "DFD for an E-commerce system: Customer (Entity) sends 'Order Details' to 'Process Order' (Process), which stores 'Invoice' in 'Sales DB' (Data Store).",
                  "Using a Data Dictionary in a large enterprise to ensure that 'Client_ID' means exactly the same 9-digit alphanumeric format across 50 different microservices."
                ],
                visualExplanationHints: [
                  "Level 0: One central bubble, multiple squares around it, bidirectional arrows.",
                  "Level 1: 3-4 bubbles inside, data stores introduced, same external squares as Level 0."
                ],
                memoryTricks: [
                  "Symbols: Circle = Action, Square = Person/Outside, Open Rectangle = File/Database, Arrow = Data moving.",
                  "Errors to avoid: Miracle (no input, has output), Black Hole (has input, no output), Gray Hole (input doesn't match output)."
                ],
                conceptMaps: ["System Modeling -> DFD Components -> DFD Levels (0,1,2) -> Data Dictionary"],
                dependencyGraph: ["se-u2-c1-t1"],
                learningObjectives: [
                  "Identify correct and incorrect DFD connections.",
                  "Decompose a Level-0 DFD into a balanced Level-1 DFD.",
                  "Write a Data Dictionary entry using standard notation (e.g., + for AND, [] for OR)."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Draw the Level-0 and Level-1 DFD for an ATM system. Verify the rules (no direct entity-to-entity flows).",
                examStrategy: "Always explicitly state 'Context Diagram' for Level 0. Ensure balancing (same external flows in Level 0 and Level 1) to get full marks on drawing questions.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Can an external entity communicate directly with a data store?", a: "No. All data entering or leaving the system must pass through a process." },
                  { q: "What is balancing in DFD?", a: "Ensuring that the external inputs and outputs of a parent process remain exactly the same when that process is decomposed into a lower-level DFD." }
                ],
                commonMistakes: [
                  "Showing control flow (like loops or if-conditions) in a DFD. DFDs show data flow, not control logic (that's for flowcharts)."
                ],
                typicalMisconceptions: [
                  "DFDs and Flowcharts are the same thing."
                ]
              },
              intelligence: {
                difficultyPrediction: 40,
                failureProbability: 15,
                averageStudyTime: 75,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 40,
                interviewScore: 30,
                learningPriority: 8,
                careerMapping: ["Systems Analyst", "Database Designer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "se-u3",
      number: 3,
      title: "Software Design",
      weightage: 20,
      outcomes: [
        "Understand design concepts like coupling, cohesion, and abstraction",
        "Map requirements to software architecture",
        "Design systems using UML diagrams (Class, Sequence, State)",
        "Apply basic design patterns"
      ],
      chapters: [
        {
          id: "se-u3-c1",
          title: "Design Concepts & Principles",
          topics: [
            {
              id: "se-u3-c1-t1",
              title: "Coupling & Cohesion",
              objectives: [
                "Define modularity, coupling, and cohesion",
                "List and rank the types of coupling and cohesion",
                "Explain why 'High Cohesion and Low Coupling' is the golden rule"
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 5,
              estMinutes: 75,
              notes: [
                "Cohesion: The degree to which elements within a single module are related. Goal = HIGH cohesion.",
                "Types of Cohesion (Worst to Best): Coincidental, Logical, Temporal, Procedural, Communicational, Sequential, Functional.",
                "Coupling: The degree of interdependence between different modules. Goal = LOW coupling.",
                "Types of Coupling (Worst to Best): Content, Common, Control, Stamp, Data.",
                "High cohesion and low coupling make a system easier to maintain, test, and understand."
              ],
              commonMistakes: [
                "Confusing coupling (between modules) with cohesion (inside a module).",
                "Forgetting the order of coupling/cohesion types."
              ],
              examTips: [
                "The 'Types of Coupling' and 'Types of Cohesion' with examples are evergreen 10-mark questions.",
                "Use the mnemonic 'Content Common Control Stamp Data' to remember coupling types."
              ],
              knowledge: {
                officialSyllabus: "Design principles, Modularity, Cohesion and its types, Coupling and its types.",
                deepExplanation: "Software architecture aims to break complex systems into manageable modules. Cohesion measures the internal strength of a module—how closely the operations inside it relate to a single purpose. Functional cohesion (the best) means the module performs exactly one well-defined task. Coupling measures the external dependence between modules. Content coupling (the worst) occurs when one module directly modifies the internal data or code of another. Data coupling (the best) occurs when modules communicate entirely through parameters containing only simple data.",
                simpleExplanation: "Cohesion is about focus: A 'Swiss Army Knife' has low cohesion (does many random things), while a 'Scalpel' has high cohesion (does one thing perfectly). Coupling is about tangled wires: If changing one part of the code breaks 5 other parts, you have high coupling. You want high cohesion (focused modules) and low coupling (independent modules).",
                advancedExplanation: "In microservices architecture, the principle of 'Low Coupling, High Cohesion' is paramount. Microservices achieve low coupling via REST/gRPC APIs (data coupling) rather than sharing a database (common coupling). Domain-Driven Design (DDD) uses Bounded Contexts to maximize cohesion within a domain model while minimizing coupling between different domains.",
                realWorldExamples: [
                  "High Cohesion: A `MathUtils` class that only contains mathematical functions like `sin()`, `cos()`.",
                  "Low Cohesion: A `Misc` class containing `calculateTax()`, `printDocument()`, and `connectToDB()`.",
                  "Common Coupling (Bad): Global variables used by 10 different functions. If one changes it unexpectedly, all others fail."
                ],
                visualExplanationHints: [
                  "Draw two circles (modules). Dots inside represent functions. Lines connecting dots *inside* a circle represent Cohesion. Lines connecting dots *between* the two circles represent Coupling."
                ],
                memoryTricks: [
                  "Coupling types (Worst to Best): Content -> Common -> Control -> Stamp -> Data (Mnemonic: 'Crazy Cats Can Steal Data').",
                  "Cohesion types (Worst to Best): Coincidental -> Logical -> Temporal -> Procedural -> Communicational -> Sequential -> Functional (Mnemonic: 'Crazy Loggers Temporarily Produce Complicated Sequential Functions')."
                ],
                conceptMaps: ["Modularity -> {Cohesion (Internal, Maximize), Coupling (External, Minimize)}"],
                dependencyGraph: [],
                learningObjectives: [
                  "Define Cohesion and Coupling and explain their inverse relationship.",
                  "Rank the types of coupling from least desirable to most desirable with examples.",
                  "Evaluate a given code snippet and identify its level of cohesion and coupling."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 75,
                revisionStrategy: "Write out the two mnemonics for coupling and cohesion scales. Create one code example for 'Data Coupling' and one for 'Common Coupling'.",
                examStrategy: "For a 10-marker, define both, draw the 'modules with dots' diagram, list the types in order, and explicitly state 'High Cohesion and Low Coupling is the golden rule of design' in the conclusion.",
                pyqMapping: ["pyq-se-3"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is stamp coupling?", a: "It happens when modules pass a composite data structure (like an entire object or record) to each other, but the receiving module only uses a part of it." },
                  { q: "Why is coincidental cohesion bad?", a: "Because elements are grouped together randomly (like a 'Utils' class where functions have zero relationship). Changing one part often inadvertently affects others." }
                ],
                commonMistakes: [
                  "Swapping the definitions of coupling and cohesion in pressure situations."
                ],
                typicalMisconceptions: [
                  "Zero coupling is the ultimate goal. (Reality: Zero coupling means modules don't communicate at all, which means the system does nothing. You want *low* coupling, not zero)."
                ]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 5,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 75,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 10,
                careerMapping: ["Software Architect", "Backend Developer"]
              }
            },
            {
              id: "se-u3-c1-t2",
              title: "Architectural Design",
              objectives: [
                "Explain the role of software architecture",
                "Describe common architectural styles (Data-centered, Data-flow, Call and Return, Object-Oriented, Layered)"
              ],
              prerequisites: ["se-u3-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 60,
              notes: [
                "Architecture defines the overall structure of the software, elements, and their relationships.",
                "Data-centered (Repository): Central database accessed by independent clients.",
                "Data-flow (Pipe and Filter): Series of transformations on data streams (e.g., UNIX shell commands).",
                "Layered: System organized hierarchically, each layer provides services to the one above it (e.g., OSI model)."
              ],
              commonMistakes: [
                "Equating architecture with detailed design. Architecture is macroscopic; detailed design is microscopic."
              ],
              examTips: [
                "Draw block diagrams for architectural styles. Visuals fetch marks."
              ],
              knowledge: {
                officialSyllabus: "Software Architecture concepts, Architectural styles: Data-centered, Data-flow, Layered, Call and Return.",
                deepExplanation: "Software architecture is the macro-level structural design of the system. It represents the earliest design decisions, which are the hardest to change later. A 'style' is a pattern that defines the types of components and connectors used. 'Data-centered' revolves around a central repository (blackboard/database) where components communicate via data changes. 'Data-flow' (Pipe and Filter) connects independent transformational processes via streams. 'Layered' separates concerns hierarchically, enforcing the rule that layer N can only communicate with layer N-1.",
                simpleExplanation: "Architecture is the blueprint of a house, deciding where the plumbing and walls go. A layered architecture is like an onion; you can only touch the layer right beneath you. Pipe and filter is like an assembly line; each worker does one small job and passes the product to the next.",
                advancedExplanation: "Modern architectures like Microservices and Event-Driven architecture evolved from these classic styles. Microservices combine object-oriented and data-centered styles in distributed networks. Concurrency, fault-tolerance, and scalability heavily depend on the chosen architectural style. E.g., Pipe and Filter allows easy parallelization.",
                realWorldExamples: [
                  "Pipe and Filter: Linux command line `cat file.txt | grep 'error' | sort`. Each command is a filter, the `|` is the pipe.",
                  "Layered: Traditional web apps (Presentation Layer -> Business Logic Layer -> Data Access Layer -> Database).",
                  "Data-centered: A shared Git repository accessed by multiple developers independently."
                ],
                visualExplanationHints: [
                  "Pipe & Filter: Draw sequential boxes connected by arrows.",
                  "Layered: Draw stacked rectangles (like a cake).",
                  "Data-centered: Draw a large central database cylinder surrounded by client nodes pointing to it."
                ],
                memoryTricks: [
                  "Layered = Cake.",
                  "Data-flow = Factory Assembly Line.",
                  "Data-centered = Hub and Spoke."
                ],
                conceptMaps: ["Architecture Styles -> {Data-centered (Repo), Data-flow (Pipe/Filter), Call & Return (Main/Subprogram), Layered (OSI)}"],
                dependencyGraph: ["se-u3-c1-t1"],
                learningObjectives: [
                  "Differentiate between software architecture and detailed code design.",
                  "Identify the correct architectural style for a given scenario.",
                  "Draw block diagrams for the 4 major architectural styles."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Draw the diagrams for Pipe/Filter and Layered. Know 1 advantage and 1 disadvantage for each style.",
                examStrategy: "Questions usually ask to 'Explain 3 architectural styles'. Start with the definition of the style, draw the diagram, give a real-world example, and list pros/cons.",
                pyqMapping: [],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "What is the main advantage of Layered architecture?", a: "Separation of concerns. You can replace the entire database layer (e.g., switch from MySQL to PostgreSQL) without affecting the UI layer." }
                ],
                commonMistakes: [
                  "Confusing 'Architecture' with 'Process Models' (like Waterfall)."
                ],
                typicalMisconceptions: [
                  "You can only use one architectural style per system. (Reality: Large systems use heterogeneous architectures; e.g., Layered overall, but Pipe/Filter inside a specific data processing module)."
                ]
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 5,
                averageStudyTime: 40,
                expectedMarks: 5,
                weightagePrediction: 5,
                topicDependency: 5,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 70,
                interviewScore: 85,
                learningPriority: 8,
                careerMapping: ["Software Architect", "Systems Designer"]
              }
            }
          ]
        },
        {
          id: "se-u3-c2",
          title: "Object-Oriented Design & UML",
          topics: [
            {
              id: "se-u3-c2-t1",
              title: "UML Diagrams (Class, Use Case, Sequence)",
              objectives: [
                "Identify structural and behavioral UML diagrams",
                "Draw Class diagrams showing relationships (association, aggregation, composition, inheritance)",
                "Draw Use Case and Sequence diagrams for given scenarios"
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Use Case Diagram: Shows actors, use cases, and their relationships (include, extend). Models system boundary.",
                "Class Diagram: Structural diagram. Shows classes, attributes, methods, and relationships. 'Composition' (solid diamond) implies strong ownership, 'Aggregation' (hollow diamond) implies weak ownership.",
                "Sequence Diagram: Behavioral diagram showing object interactions arranged in time sequence. Uses lifelines and messages."
              ],
              commonMistakes: [
                "Using <<include>> and <<extend>> incorrectly in Use Cases (include = mandatory step, extend = optional step).",
                "Drawing arrows the wrong way in inheritance (arrow points FROM child TO parent)."
              ],
              examTips: [
                "Practice drawing UML diagrams for a 'Hospital Management System' or 'Online Shopping System'.",
                "Always label relationships and multiplicities (1..*) in Class diagrams."
              ],
              knowledge: {
                officialSyllabus: "Unified Modeling Language (UML), Use Case diagrams, Class diagrams, Sequence diagrams.",
                deepExplanation: "UML provides a standardized visual language to specify, construct, and document software artifacts. Use Case Diagrams (Behavioral) capture functional requirements from an actor's perspective, representing external interactions. Class Diagrams (Structural) represent the static object-oriented blueprint, detailing classes, attributes, operations, and precise relations (Inheritance, Aggregation, Composition, Association). Sequence Diagrams (Behavioral) map the dynamic, chronological flow of messages between object lifelines to accomplish a specific Use Case.",
                simpleExplanation: "Use Case Diagram: Who uses the system and what do they do? Class Diagram: What are the main 'nouns' in the code and how are they connected? Sequence Diagram: What is the step-by-step chat between these nouns to get a job done?",
                advancedExplanation: "Understanding the difference between Aggregation and Composition is crucial. Composition (solid diamond) means a strict 'part-of' relationship where the child's lifecycle is bound to the parent (e.g., House and Room—destroy the house, the rooms vanish). Aggregation (hollow diamond) is a 'has-a' relationship where the child can exist independently (e.g., University and Professor—destroy the university, the professor still exists).",
                realWorldExamples: [
                  "Use Case: An 'ATM Customer' (Actor) uses 'Withdraw Cash' (Use Case), which <<includes>> 'Verify PIN'.",
                  "Sequence Diagram: Showing the login process: UI -> AuthController -> DB -> AuthController -> UI."
                ],
                visualExplanationHints: [
                  "Inheritance: Hollow triangle pointing to parent.",
                  "Composition: Solid black diamond on the parent side.",
                  "Sequence: Vertical dotted lines (lifelines), horizontal arrows (messages), tall thin boxes on lifelines (activation bars)."
                ],
                memoryTricks: [
                  "Include = I = Inevitable (Mandatory). Extend = E = Extra (Optional).",
                  "Composition = Concrete (solid diamond, cannot separate). Aggregation = Air (hollow diamond, can separate)."
                ],
                conceptMaps: ["UML -> Structural (Class, Object, Component) -> Behavioral (Use Case, Sequence, State Chart)"],
                dependencyGraph: ["se-u3-c1-t1"],
                learningObjectives: [
                  "Correctly apply <<include>> and <<extend>> stereotypes in Use Case diagrams.",
                  "Draw a class diagram distinguishing between aggregation and composition.",
                  "Map a Use Case scenario into a Sequence diagram with lifelines and messages."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Pick one scenario (e.g., 'Booking a flight') and draw all three diagrams for it. Compare the structural vs behavioral aspects.",
                examStrategy: "In Class diagrams, always add visibility modifiers (+ public, - private) and multiplicities (1, 1..*, 0..1). This shows mastery.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Which way does the arrow point in inheritance?", a: "The arrow points from the Child class to the Parent class." },
                  { q: "What is an Actor in a Use Case diagram?", a: "An entity external to the system that interacts with it. It can be a human user, a hardware device, or another software system." }
                ],
                commonMistakes: [
                  "Drawing data flow arrows in a Sequence diagram instead of message/method calls.",
                  "Putting technical implementation details inside Use Case ovals (Use Cases should be business goals)."
                ],
                typicalMisconceptions: [
                  "UML is outdated. (While formal UML is used less in Agile, sketching Class and Sequence diagrams on whiteboards is ubiquitous in engineering interviews and design docs)."
                ]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 15,
                averageStudyTime: 75,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 80,
                interviewScore: 90,
                learningPriority: 9,
                careerMapping: ["Software Engineer", "Systems Analyst"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "se-u4",
      number: 4,
      title: "Software Testing & Quality Assurance",
      weightage: 20,
      outcomes: [
        "Differentiate between Verification and Validation",
        "Apply Black-Box and White-Box testing techniques",
        "Calculate Cyclomatic Complexity",
        "Understand levels of testing (Unit, Integration, System, Acceptance)"
      ],
      chapters: [
        {
          id: "se-u4-c1",
          title: "Testing Fundamentals & Levels",
          topics: [
            {
              id: "se-u4-c1-t1",
              title: "Verification vs Validation & Testing Levels",
              objectives: [
                "Distinguish between Verification and Validation",
                "Describe Unit, Integration, System, and Acceptance Testing",
                "Explain Alpha and Beta testing"
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Verification: Are we building the product right? (Reviews, Walkthroughs, Inspections).",
                "Validation: Are we building the right product? (Actual execution, Testing).",
                "Unit Testing: Tests individual components/functions (often done by developers).",
                "Integration Testing: Top-down (needs stubs) or Bottom-up (needs drivers). Tests interfaces.",
                "System Testing: Tests the fully integrated system against SRS.",
                "Acceptance Testing: Alpha (at developer's site by users) vs Beta (at user's site by users)."
              ],
              commonMistakes: [
                "Swapping the definitions of Verification and Validation.",
                "Confusing Stubs (dummy sub-components for top-down) with Drivers (dummy main programs for bottom-up)."
              ],
              examTips: [
                "Boehm's famous quotes for V&V are essential to write down.",
                "A difference table for Alpha vs Beta testing is highly scoring."
              ],
              knowledge: {
                officialSyllabus: "Testing concepts, Verification and Validation, Levels of testing: Unit, Integration, System, Acceptance (Alpha, Beta).",
                deepExplanation: "Software testing is the process of executing a program with the intent of finding errors. Boehm's definitions are standard: Verification ensures the software correctly implements a specific function (done via static analysis, code reviews without running code). Validation ensures the software meets customer needs (done via dynamic execution). Testing occurs in a hierarchy (V-Model): Unit testing validates micro-logic. Integration testing uncovers interface defects using Top-Down (requires Stubs to simulate missing lower-level modules) or Bottom-Up (requires Drivers to simulate missing upper-level control programs). System testing verifies the whole system against SRS, and Acceptance testing is the final client sign-off.",
                simpleExplanation: "Verification = Checking the blueprint to see if you built the house right. Validation = Letting the buyer walk in to see if it's the right house for them. Unit testing = checking a single brick. Integration testing = checking if the wall holds together. System testing = checking the whole house. Acceptance testing = buyer inspects it.",
                advancedExplanation: "In CI/CD pipelines, Unit and Integration tests form the base of the 'Testing Pyramid'. They run on every commit. UI/System tests are at the top, being slower and brittle. Modern integration testing utilizes Mocking frameworks (like Mockito) rather than traditional hardcoded stubs/drivers to simulate microservice dependencies.",
                realWorldExamples: [
                  "Verification: A senior dev reviewing a junior's pull request on GitHub.",
                  "Top-Down Integration: Testing the UI menu first, clicking a button that calls a 'Stub' which just returns 'Success' because the real database logic isn't written yet.",
                  "Beta Testing: Google releasing an 'Early Access' beta of a new Android version to millions of users to find obscure hardware bugs."
                ],
                visualExplanationHints: [
                  "Draw the Testing V-Model: Requirements -> Acceptance, Design -> System, Architecture -> Integration, Code -> Unit.",
                  "Draw Top-Down (Main -> Stubs) and Bottom-Up (Drivers -> Modules)."
                ],
                memoryTricks: [
                  "V&V: VERification = Write (reviews), VALidation = Run (testing).",
                  "Stubs vs Drivers: Stubs are sub (below). Drivers drive from above."
                ],
                conceptMaps: ["Testing Levels -> Unit -> Integration (Top-Down, Bottom-Up) -> System -> Acceptance (Alpha, Beta)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Correctly quote the definitions for Verification and Validation.",
                  "Explain when to use a Stub versus a Driver.",
                  "Differentiate between Alpha and Beta testing environments."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Create two comparison tables: 1) Verification vs Validation. 2) Alpha vs Beta testing.",
                examStrategy: "If asked about Integration testing, you MUST mention Stubs and Drivers. Draw small tree diagrams showing dummy modules.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Can we skip unit testing and go straight to system testing?", a: "No. Finding a bug in system testing makes it exponentially harder to pinpoint which component caused it. Unit testing isolates bugs immediately." }
                ],
                commonMistakes: [
                  "Thinking Beta testing is done by developers. (It is done by end-users in their own environment)."
                ],
                typicalMisconceptions: [
                  "Testing proves there are no bugs. (Reality: Testing can only show the presence of bugs, not their absence - Dijkstra)."
                ]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 5,
                averageStudyTime: 40,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 85,
                placementScore: 70,
                interviewScore: 80,
                learningPriority: 8,
                careerMapping: ["QA Engineer", "Software Tester", "SDET"]
              }
            }
          ]
        },
        {
          id: "se-u4-c2",
          title: "Testing Techniques",
          topics: [
            {
              id: "se-u4-c2-t1",
              title: "Black-Box Testing",
              objectives: [
                "Define Black-Box testing",
                "Apply Equivalence Partitioning and Boundary Value Analysis (BVA)",
                "Generate test cases using BVA"
              ],
              prerequisites: ["se-u4-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 75,
              notes: [
                "Black-Box Testing: Focuses on functional requirements without knowing internal code.",
                "Equivalence Partitioning: Divides input domain into valid and invalid classes. Test one representative from each.",
                "Boundary Value Analysis: Errors often occur at boundaries. For a range [a, b], test a, a+1, b-1, b, and sometimes a-1, b+1."
              ],
              commonMistakes: [
                "In BVA, testing only inside the boundary and forgetting the just-outside invalid values (a-1, b+1)."
              ],
              examTips: [
                "Expect a numerical question: 'Given age must be between 18 and 60, design test cases using BVA'."
              ],
              knowledge: {
                officialSyllabus: "Black-box testing, Equivalence Partitioning, Boundary Value Analysis (BVA).",
                deepExplanation: "Black-Box (Behavioral) Testing treats the software as an opaque box; testers input data, observe outputs, and compare to specifications. It cannot detect hidden dead code. To avoid the impossible task of exhaustive testing, we use techniques to reduce test cases. Equivalence Partitioning groups inputs into classes (valid and invalid) where the system is expected to behave identically, meaning testing one value from a class tests the whole class. Boundary Value Analysis (BVA) is an extension of this, focusing on the edges of these partitions, because off-by-one errors (e.g., using `<` instead of `<=`) are the most common programming mistakes.",
                simpleExplanation: "If an app accepts passwords of 6 to 10 characters, you don't test 6, 7, 8, 9, 10. You test a 'Valid' length (like 8), an 'Invalid short' (like 4), and an 'Invalid long' (like 15). That's Equivalence Partitioning. BVA says 'bugs hide at the edges', so specifically test 5, 6, 10, and 11.",
                advancedExplanation: "Advanced BVA for multiple variables uses robustness testing and worst-case testing, where multiple boundary conditions are tested simultaneously. Combinatorial testing (like pairwise testing using orthogonal arrays) is used when parameters interact, drastically reducing the Cartesian product of test cases while maintaining high coverage.",
                realWorldExamples: [
                  "A banking field takes a transfer amount $1 to $10,000. Test cases: 0 (Invalid), 1 (Valid Edge), 5000 (Valid Partition), 10000 (Valid Edge), 10001 (Invalid Edge)."
                ],
                visualExplanationHints: [
                  "Draw a number line. Mark the valid range with brackets. Circle the exact boundary values and the points immediately inside and outside."
                ],
                memoryTricks: [
                  "BVA = Boundary Value Analysis = Focus on the 'fences' (min-1, min, min+1, max-1, max, max+1)."
                ],
                conceptMaps: ["Black Box Testing -> Techniques -> {Equivalence Partitioning, Boundary Value Analysis, Decision Tables}"],
                dependencyGraph: ["se-u4-c1-t1"],
                learningObjectives: [
                  "Design an optimal set of test cases using Equivalence Partitioning for a given input spec.",
                  "Apply BVA rules to find exact boundary test values.",
                  "Explain why Black-Box testing cannot guarantee 100% bug detection."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 75,
                revisionStrategy: "Take a real-world scenario (e.g., 'Username must be 3-15 chars, alphanumeric'). Write down all BVA and EP test cases.",
                examStrategy: "For BVA numericals, clearly write down the valid and invalid classes first, then list the specific boundary test values. Format your answer in a 'Test Case Table'.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Why do we test values just outside the boundary?", a: "To catch 'off-by-one' errors. If a programmer wrote 'if (x < 100)' instead of 'if (x <= 100)', testing 100 and 101 will immediately expose the bug." }
                ],
                commonMistakes: [
                  "Forgetting to create test cases for invalid inputs.",
                  "Testing randomly (e.g., 20, 50, 70) instead of using the mathematical bounds."
                ],
                typicalMisconceptions: [
                  "Black box testing requires knowing how to code. (Reality: It relies purely on the Requirements Spec)."
                ]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 5,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 75,
                interviewScore: 80,
                learningPriority: 9,
                careerMapping: ["QA Engineer", "Automation Tester"]
              }
            },
            {
              id: "se-u4-c2-t2",
              title: "White-Box Testing & Cyclomatic Complexity",
              objectives: [
                "Define White-Box testing and its types (Statement, Branch, Path coverage)",
                "Draw a Control Flow Graph (CFG) from source code",
                "Calculate McCabe's Cyclomatic Complexity"
              ],
              prerequisites: ["se-u4-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 90,
              notes: [
                "White-Box Testing: Requires knowledge of internal logic/code (Glass-box testing).",
                "Basis Path Testing: Ensures every independent path through the code is executed at least once.",
                "Cyclomatic Complexity (V(G)): A quantitative measure of logical complexity. Defines the upper bound of independent paths.",
                "Formulas for V(G): 1. V(G) = Edges - Nodes + 2. 2. V(G) = Predicate Nodes (conditions) + 1. 3. V(G) = Regions in CFG."
              ],
              commonMistakes: [
                "Miscounting the number of predicate nodes (e.g., an 'if (A && B)' counts as TWO predicate nodes).",
                "Forgetting the outer region when counting regions for V(G)."
              ],
              examTips: [
                "Calculating Cyclomatic Complexity for a small pseudo-code is the most common 10-mark numerical in SE.",
                "Always show all 3 formulas yielding the same V(G) result to guarantee full marks."
              ],
              knowledge: {
                officialSyllabus: "White-box testing, Control Flow Graph, Basis Path Testing, McCabe's Cyclomatic Complexity.",
                deepExplanation: "White-Box Testing (Structural Testing) investigates the internal logic of the code. The goal is logical coverage: Statement Coverage (execute all lines), Branch Coverage (execute true/false on all conditions), and Path Coverage (execute all possible routes). Basis Path Testing identifies a foundational set of independent paths using a Control Flow Graph (CFG). McCabe's Cyclomatic Complexity V(G) mathematically determines the exact number of these independent paths, providing the minimum number of test cases needed to achieve full branch coverage. It also acts as a code quality metric: V(G) > 10 implies highly complex, error-prone code.",
                simpleExplanation: "White-box testing is looking inside the machine. Instead of guessing inputs, you look at the `if` and `while` loops and design inputs to trigger every single branch. Cyclomatic complexity is just a mathematical formula to tell you exactly how many test cases you need to cover every path.",
                advancedExplanation: "In static code analysis (using tools like SonarQube), Cyclomatic Complexity is a primary metric. A method with V(G) = 25 is a prime candidate for refactoring (extract method). Note that compound predicates `if (a && b)` contain a hidden branch due to short-circuit evaluation, thus generating two predicate nodes in the CFG.",
                realWorldExamples: [
                  "Unit testing an encryption algorithm by forcing inputs that trigger the 'fallback' conditional branches inside the code.",
                  "A CI pipeline failing a build because a newly committed function has a Cyclomatic Complexity of 15 (exceeding the company limit of 10)."
                ],
                visualExplanationHints: [
                  "CFG Drawing: Sequential statements = 1 Node. `if` = 1 Node branching into 2 edges. `while` = 1 Node with a loop-back edge."
                ],
                memoryTricks: [
                  "Formulas for V(G):",
                  "1. V(G) = E - N + 2",
                  "2. V(G) = P + 1 (P = conditional statements like if, while, for)",
                  "3. V(G) = R (Total regions, including the infinite space outside the graph)"
                ],
                conceptMaps: ["White Box Testing -> Control Flow Graph -> Cyclomatic Complexity -> Basis Paths"],
                dependencyGraph: ["se-u4-c1-t1"],
                learningObjectives: [
                  "Convert a block of code into a valid Control Flow Graph.",
                  "Calculate V(G) using Edges/Nodes, Predicate Nodes, and Regions.",
                  "List the independent paths derived from the CFG."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 90,
                revisionStrategy: "Take a simple code snippet with an `if-else` inside a `while` loop. Draw the CFG and calculate V(G) using all 3 formulas.",
                examStrategy: "For V(G) numericals: 1) Write the code with line numbers. 2) Draw the CFG using line numbers as nodes. 3) Apply all 3 formulas. 4) List the independent paths. This structure guarantees 10/10.",
                pyqMapping: ["pyq-se-4"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is an independent path?", a: "A path through the code that introduces at least one new set of processing statements or a new condition not traversed in previous paths." },
                  { q: "Do switch statements count as predicate nodes?", a: "Yes, a switch statement with N cases equates to N-1 predicate nodes." }
                ],
                commonMistakes: [
                  "Forgetting the '+2' in E - N + 2.",
                  "Failing to connect the branches of an `if-else` back to a single convergence node before the function ends."
                ],
                typicalMisconceptions: [
                  "100% Statement Coverage implies 100% Branch Coverage. (False: An `if` without an `else` might have 100% statement coverage but misses testing the false condition)."
                ]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 25,
                averageStudyTime: 80,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 5,
                conceptConfidence: 65,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 5,
                retentionScore: 60,
                placementScore: 85,
                interviewScore: 85,
                learningPriority: 10,
                careerMapping: ["SDET", "Software Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "se-u5",
      number: 5,
      title: "Project Management & Maintenance",
      weightage: 20,
      outcomes: [
        "Estimate software cost and effort using COCOMO",
        "Create project schedules using CPM/PERT",
        "Identify and manage software risks",
        "Understand software maintenance types and Re-engineering"
      ],
      chapters: [
        {
          id: "se-u5-c1",
          title: "Estimation & Scheduling",
          topics: [
            {
              id: "se-u5-c1-t1",
              title: "COCOMO Model",
              objectives: [
                "Explain the need for empirical estimation models",
                "Describe the three modes of Basic COCOMO (Organic, Semi-detached, Embedded)",
                "Calculate Effort and Development Time using COCOMO equations"
              ],
              prerequisites: [],
              difficulty: 4,
              importance: 5,
              estMinutes: 80,
              notes: [
                "COCOMO (Constructive Cost Model) by Barry Boehm uses Lines of Code (KLOC) to estimate Effort and Time.",
                "Organic: Small team, familiar environment, simple project.",
                "Semi-detached: Medium team, mixed experience, intermediate project.",
                "Embedded: Strict constraints, complex hardware/software interfaces.",
                "Equations: Effort (E) = a * (KLOC)^b [Person-Months], Time (Tdev) = c * (E)^d [Months]."
              ],
              commonMistakes: [
                "Forgetting to convert LOC to KLOC (Kilo Lines of Code) before plugging into the formula.",
                "Mixing up the constants (a, b, c, d) for the three modes."
              ],
              examTips: [
                "Memorize the constants for Basic COCOMO.",
                "A 10-mark numerical is almost certain: Given LOC, calculate Effort, Time, and Staffing size."
              ],
              knowledge: {
                officialSyllabus: "Software Cost Estimation, Empirical Models, Basic COCOMO, Organic, Semi-detached, Embedded models.",
                deepExplanation: "Accurate estimation is the hardest part of software project management. COCOMO (Constructive Cost Model), developed by Barry Boehm, correlates project size (measured in Kilo Lines of Code, KLOC) to the effort and schedule required. It categorizes projects by complexity: Organic (simple, small team, well-understood), Semi-detached (medium complexity/team), and Embedded (highly constrained, innovative, hardware-dependent). The model uses non-linear exponential equations because as code size increases, communication overhead grows exponentially.",
                simpleExplanation: "COCOMO is a math formula to predict how much money and time a software project will cost. If you know roughly how many lines of code it will take, you plug that into the formula. 'Organic' is like building a simple doghouse. 'Embedded' is like writing code for a Mars rover.",
                advancedExplanation: "Basic COCOMO is good for rough estimates, but Intermediate COCOMO introduces Cost Drivers (EAF - Effort Adjustment Factors) like 'Required Software Reliability' or 'Analyst Capability', which multiply the base effort. Advanced (Detailed) COCOMO calculates effort for each phase of the SDLC separately. In modern Agile contexts, COCOMO is less relevant for timeboxing but highly relevant for contract bidding (using Function Points instead of LOC).",
                realWorldExamples: [
                  "Estimating a payroll system rewrite (Organic): 30,000 LOC. Effort = 2.4 * (30)^1.05 = ~85 Person-Months.",
                  "NASA flight control software (Embedded): Small LOC but massive complexity constants leading to massive effort estimates."
                ],
                visualExplanationHints: [
                  "Create a 3x5 table for the constants. Rows: Organic, Semi-detached, Embedded. Columns: a, b, c, d."
                ],
                memoryTricks: [
                  "Constants for 'a': 2.4 (Organic), 3.0 (Semi), 3.6 (Embedded). Notice it increases by 0.6.",
                  "Constants for 'b': 1.05, 1.12, 1.20.",
                  "Constants for 'c': 2.5 for all.",
                  "Constants for 'd': 0.38, 0.35, 0.32. Notice it decreases by 0.03."
                ],
                conceptMaps: ["COCOMO -> Project Modes (Organic, Semi, Embedded) -> Equations (Effort, Time, Staff)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Classify a project description into the correct COCOMO mode.",
                  "Apply the COCOMO formulas to calculate Effort, Time, and Average Staff Size.",
                  "Explain the limitations of using LOC as an estimation metric."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 80,
                revisionStrategy: "Memorize the constant table. Solve 3 numerical problems ensuring you convert LOC to KLOC first.",
                examStrategy: "Show all steps: 1) Identify mode, 2) Write constants, 3) Write formula, 4) Substitute, 5) Give answer with units (Person-Months and Months). Also calculate Average Staff Size = Effort / Time.",
                pyqMapping: ["pyq-se-5"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is Person-Months?", a: "A unit of effort. 10 Person-Months means the work can be done by 1 person in 10 months, or theoretically by 10 people in 1 month (ignoring Brooks's Law)." },
                  { q: "Why does the 'd' constant decrease for Embedded?", a: "Because highly complex projects cannot be compressed in time simply by adding more people; the schedule is inelastic." }
                ],
                commonMistakes: [
                  "Plugging 50000 directly into KLOC instead of 50.",
                  "Confusing the formulas for Effort and Time (Effort uses 'a' and 'b', Time uses 'c' and 'd')."
                ],
                typicalMisconceptions: [
                  "COCOMO provides exact costs. (Reality: Basic COCOMO is an order-of-magnitude estimate, often off by +/- 20%)."
                ]
              },
              intelligence: {
                difficultyPrediction: 70,
                failureProbability: 20,
                averageStudyTime: 75,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 5,
                conceptConfidence: 60,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 5,
                retentionScore: 65,
                placementScore: 30,
                interviewScore: 20,
                learningPriority: 10,
                careerMapping: ["Project Manager", "Software Estimator"]
              }
            },
            {
              id: "se-u5-c1-t2",
              title: "Risk Management & Maintenance",
              objectives: [
                "Identify Risk Management steps (RMMM plan)",
                "Differentiate types of software maintenance (Corrective, Adaptive, Perfective, Preventive)",
                "Explain Software Re-engineering and Reverse Engineering"
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Risk Management: Identification, Projection (probability/impact), Mitigation, Monitoring, and Management (RMMM).",
                "Maintenance consumes 60-70% of total lifecycle cost.",
                "Corrective: Fixing bugs. Adaptive: Porting to new OS/hardware. Perfective: Adding new features (most expensive). Preventive: Refactoring to prevent future decay.",
                "Reverse Engineering: Analyzing an existing system to create representations at a higher level of abstraction (Code to Design)."
              ],
              commonMistakes: [
                "Confusing Adaptive maintenance (changing environment) with Perfective maintenance (enhancing functionality).",
                "Thinking Reverse Engineering modifies the system (it only analyzes it)."
              ],
              examTips: [
                "Lehman's Laws of software evolution are great filler points for maintenance answers."
              ],
              knowledge: {
                officialSyllabus: "Software Risks, RMMM plan, Maintenance types, Software Re-engineering, Reverse Engineering.",
                deepExplanation: "Software engineering doesn't end at deployment; in fact, the majority of the cost lies in Maintenance. Maintenance is categorized into four types: Corrective (fixing defects), Adaptive (coping with changing environments like OS upgrades), Perfective (enhancing functionality per user requests - highest cost), and Preventive (refactoring code to prevent structural decay). When a system decays beyond repair, Re-engineering is required. This involves Reverse Engineering (analyzing code to extract design/SRS) followed by Forward Engineering (rebuilding it with modern architecture). Risk management is the proactive identification of potential failures (Risk Projection) and establishing an RMMM (Risk Mitigation, Monitoring, and Management) plan.",
                simpleExplanation: "Maintenance is like owning a car. Corrective = fixing a flat tire. Adaptive = putting on snow tires for winter. Perfective = installing a better stereo. Preventive = changing the oil. If the car is too old, you Reverse Engineer it (study how it was built) and Re-engineer it (build a modern version of it).",
                advancedExplanation: "Legacy system migration heavily relies on automated reverse engineering tools that generate UML from source code. The RMMM plan is a core artifact in mature organizations (CMMI level 3+), utilizing expected value calculations (Risk Exposure = Probability x Impact Cost) to prioritize risk mitigation budgets.",
                realWorldExamples: [
                  "Adaptive Maintenance: Updating an iOS app from 32-bit to 64-bit because Apple mandated it.",
                  "Perfective Maintenance: Adding a 'Dark Mode' to a web application.",
                  "Risk Mitigation: Identifying 'Key developer leaving' as a risk and mitigating it via mandatory pair programming."
                ],
                visualExplanationHints: [
                  "Draw a pie chart of Maintenance costs: Perfective takes up >50%, followed by Adaptive, then Corrective, then Preventive."
                ],
                memoryTricks: [
                  "Types of Maintenance: CAPP (Corrective, Adaptive, Perfective, Preventive).",
                  "Risk = RMMM (Mitigation, Monitoring, Management)."
                ],
                conceptMaps: ["Post-Deployment -> Maintenance (CAPP) -> Re-engineering (Reverse Engineering -> Redesign -> Forward Engineering)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Classify a given scenario into the correct maintenance type.",
                  "Describe the lifecycle of Software Re-engineering.",
                  "Outline the components of an RMMM plan."
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Memorize the CAPP mnemonic and write one example for each.",
                examStrategy: "If asked about Re-engineering, always draw a cycle: Code -> Reverse Engineer -> Design/Specs -> Forward Engineer -> New Code.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Is Reverse Engineering illegal?", a: "In software engineering, it refers to analyzing your own legacy code to understand it, which is essential, not stealing a competitor's code." },
                  { q: "Why is Perfective maintenance the most expensive?", a: "Because user demands constantly grow, and adding new features to an existing complex system requires extensive regression testing." }
                ],
                commonMistakes: [
                  "Equating Reverse Engineering with hacking."
                ],
                typicalMisconceptions: [
                  "Maintenance only means fixing bugs. (Reality: Bug fixing is just one small part; adding features and porting take most of the effort)."
                ]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 5,
                averageStudyTime: 40,
                expectedMarks: 5,
                weightagePrediction: 5,
                topicDependency: 5,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 30,
                retentionScore: 80,
                placementScore: 40,
                interviewScore: 50,
                learningPriority: 7,
                careerMapping: ["Project Manager", "Maintenance Engineer", "Systems Analyst"]
              }
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      id: "f-cocomo-effort",
      title: "COCOMO Effort",
      expression: "E = a * (KLOC)^b",
      description: "Calculates total effort required in Person-Months based on Kilo Lines of Code.",
      unitNumber: 5,
      tags: ["estimation", "project-management", "numerical"]
    },
    {
      id: "f-cocomo-time",
      title: "COCOMO Development Time",
      expression: "Tdev = c * (E)^d",
      description: "Calculates development time in Months based on the estimated Effort.",
      unitNumber: 5,
      tags: ["estimation", "project-management", "numerical"]
    },
    {
      id: "f-cyclomatic-nodes-edges",
      title: "Cyclomatic Complexity (Nodes & Edges)",
      expression: "V(G) = E - N + 2",
      description: "Calculates complexity using number of Edges (E) and Nodes (N) in a Control Flow Graph.",
      unitNumber: 4,
      tags: ["testing", "white-box", "numerical"]
    },
    {
      id: "f-cyclomatic-predicates",
      title: "Cyclomatic Complexity (Predicates)",
      expression: "V(G) = P + 1",
      description: "Calculates complexity using the number of Predicate (condition) nodes P.",
      unitNumber: 4,
      tags: ["testing", "white-box", "numerical", "shortcut"]
    }
  ],
  codeSnippets: [
    {
      id: "cs-cfg-example",
      title: "Code for Cyclomatic Complexity",
      language: "c",
      code: "void findMax(int a, int b, int c) {\n    int max = a;\n    if (b > max) {\n        max = b;\n    }\n    if (c > max) {\n        max = c;\n    }\n    printf(\"Max is %d\", max);\n}",
      explanation: "This snippet has 2 if-statements (predicate nodes). Thus, P = 2. Cyclomatic Complexity V(G) = P + 1 = 3.",
      topicId: "se-u4-c2-t2"
    }
  ],
  pyqs: [
    {
      id: "pyq-se-1",
      question: "Explain the Spiral Model with a neat diagram. How does it incorporate risk management?",
      years: [2018, 2020, 2022],
      marks: 10,
      unitNumber: 1,
      topicId: "se-u1-c2-t1",
      important: true,
      hint: "Draw the 4-quadrant diagram. Emphasize the second quadrant (Risk Analysis)."
    },
    {
      id: "pyq-se-2",
      question: "What is Software Requirements Specification (SRS)? Discuss the characteristics of a good SRS document.",
      years: [2017, 2019, 2021],
      marks: 10,
      unitNumber: 2,
      topicId: "se-u2-c1-t2",
      important: true
    },
    {
      id: "pyq-se-3",
      question: "Explain the different types of coupling and cohesion in software design.",
      years: [2018, 2021, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "se-u3-c1-t1",
      important: true,
      hint: "Define both. List types from worst to best. Emphasize 'High Cohesion, Low Coupling'."
    },
    {
      id: "pyq-se-4",
      question: "Draw the Control Flow Graph for the given code and calculate its Cyclomatic Complexity.",
      years: [2019, 2020, 2022],
      marks: 10,
      unitNumber: 4,
      topicId: "se-u4-c2-t2",
      important: true,
      hint: "Convert code to nodes/edges. Apply V(G) = E - N + 2."
    },
    {
      id: "pyq-se-5",
      question: "Assume a software project is estimated to have 32,000 lines of code. Calculate the Effort and Development Time using Basic COCOMO for the 'Organic' mode.",
      years: [2017, 2021, 2023],
      marks: 10,
      unitNumber: 5,
      topicId: "se-u5-c1-t1",
      important: true,
      hint: "Convert LOC to KLOC = 32. Use organic constants a=2.4, b=1.05, c=2.5, d=0.38."
    }
  ],
  quizBank: [
    {
      id: "q-se-1",
      question: "Which phase of the SDLC is known to have the highest cost associated with fixing an error?",
      options: ["Requirements Analysis", "Design", "Coding", "Maintenance"],
      answerIndex: 3,
      explanation: "Errors found in the maintenance phase (post-deployment) are notoriously expensive to fix compared to earlier phases.",
      topicId: "se-u1-c2-t1",
      difficulty: 2
    },
    {
      id: "q-se-2",
      question: "Which of the following represents the 'Best' form of Cohesion?",
      options: ["Logical Cohesion", "Functional Cohesion", "Coincidental Cohesion", "Temporal Cohesion"],
      answerIndex: 1,
      explanation: "Functional cohesion is the strongest and most desirable form, where all elements contribute to a single, well-defined task.",
      topicId: "se-u3-c1-t1",
      difficulty: 2
    },
    {
      id: "q-se-3",
      question: "White-box testing is also known as:",
      options: ["Behavioral testing", "Glass-box testing", "Functional testing", "Opaque testing"],
      answerIndex: 1,
      explanation: "White-box testing is also called glass-box or structural testing because the internal logic is visible to the tester.",
      topicId: "se-u4-c2-t2",
      difficulty: 1
    },
    {
      id: "q-se-4",
      question: "In COCOMO, a project requiring strict constraints and complex hardware interfaces falls under:",
      options: ["Organic", "Semi-detached", "Embedded", "Distributed"],
      answerIndex: 2,
      explanation: "Embedded projects have tight constraints, inflexible requirements, and complex environments.",
      topicId: "se-u5-c1-t1",
      difficulty: 2
    },
    {
      id: "q-se-5",
      question: "Boundary Value Analysis (BVA) is a technique for:",
      options: ["White-box testing", "Black-box testing", "Integration testing", "System testing"],
      answerIndex: 1,
      explanation: "BVA is a Black-Box technique that designs test cases at the boundaries of input domains.",
      topicId: "se-u4-c2-t1",
      difficulty: 2
    }
  ],
  flashcards: [
    {
      id: "fc-se-1",
      front: "What is the primary focus of the Spiral Model?",
      back: "Risk Assessment and Risk Management.",
      topicId: "se-u1-c2-t1"
    },
    {
      id: "fc-se-2",
      front: "What is a Functional Requirement?",
      back: "A statement of what the system must DO (behavior or function).",
      topicId: "se-u2-c1-t1"
    },
    {
      id: "fc-se-3",
      front: "What is the formula for Cyclomatic Complexity using Predicate nodes (P)?",
      back: "V(G) = P + 1",
      topicId: "se-u4-c2-t2"
    },
    {
      id: "fc-se-4",
      front: "Define 'Coupling' in software design.",
      back: "The degree of interdependence or connection between different modules. (Desire: Low)",
      topicId: "se-u3-c1-t1"
    },
    {
      id: "fc-se-5",
      front: "What are the 3 modes of Basic COCOMO?",
      back: "Organic, Semi-detached, Embedded.",
      topicId: "se-u5-c1-t1"
    }
  ],
  labs: [
    {
      id: "lab-se-1",
      title: "SRS Documentation",
      objective: "Prepare a complete Software Requirements Specification (SRS) for a chosen project.",
      tasks: [
        "Select a project topic (e.g., Library Management System).",
        "Elicit and list 10 Functional Requirements.",
        "List 5 Non-Functional Requirements.",
        "Format the document according to IEEE 830 standard."
      ],
      difficulty: 2,
      estMinutes: 120,
      vivaFollowUps: [
        "Why did you classify this requirement as Non-Functional?",
        "What happens if an SRS is ambiguous?"
      ]
    },
    {
      id: "lab-se-2",
      title: "UML Modeling",
      objective: "Create structural and behavioral UML diagrams for the chosen project.",
      tasks: [
        "Draw a Use Case diagram identifying actors and use cases.",
        "Draw a Class diagram showing associations and multiplicities.",
        "Draw a Sequence diagram for the 'Login' or 'Checkout' process."
      ],
      difficulty: 3,
      estMinutes: 120,
      vivaFollowUps: [
        "What is the difference between an <<include>> and <<extend>> relationship?",
        "Explain the difference between Aggregation and Composition in your Class diagram."
      ]
    },
    {
      id: "lab-se-3",
      title: "Test Case Generation",
      objective: "Design black-box test cases using Equivalence Partitioning and BVA.",
      tasks: [
        "Take a specific form/input field from your project.",
        "Identify valid and invalid equivalence classes.",
        "Identify boundary values.",
        "Create a tabular Test Case document (Test ID, Description, Input, Expected Output)."
      ],
      difficulty: 2,
      estMinutes: 90,
      vivaFollowUps: [
        "Why is it important to test boundary values?",
        "How did you determine the invalid equivalence classes?"
      ]
    }
  ],
  viva: [
    {
      id: "viva-se-1",
      question: "What is the difference between Verification and Validation?",
      answer: "Verification is 'Are we building the product right?' (process checks, reviews). Validation is 'Are we building the right product?' (testing actual software against requirements)."
    },
    {
      id: "viva-se-2",
      question: "Why is high cohesion and low coupling desirable?",
      answer: "It makes modules independent. Independent modules are easier to understand, test, maintain, and reuse without side effects on other parts of the system."
    },
    {
      id: "viva-se-3",
      question: "What does Brooks's Law state?",
      answer: "'Adding manpower to a late software project makes it later,' due to communication overhead and onboarding time."
    },
    {
      id: "viva-se-4",
      question: "What is Alpha and Beta testing?",
      answer: "Alpha testing is done at the developer's site by internal testers or users. Beta testing is done at the client/user's site in a real-world environment."
    }
  ],
  roadmap: [
    "se-u1-c1-t1",
    "se-u1-c2-t1",
    "se-u1-c2-t2",
    "se-u2-c1-t1",
    "se-u2-c1-t2",
    "se-u2-c2-t1",
    "se-u3-c1-t1",
    "se-u3-c1-t2",
    "se-u3-c2-t1",
    "se-u4-c1-t1",
    "se-u4-c2-t1",
    "se-u4-c2-t2",
    "se-u5-c1-t1",
    "se-u5-c1-t2"
  ]
};
