import type { SubjectMeta } from '../types';

export const subjectCatalog: SubjectMeta[] = [
  {
    "id": "dsa",
    "code": "3CAI4-05",
    "name": "Data Structures",
    "shortName": "DS",
    "semester": 3,
    "credits": 3,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-sky-500",
    "description": "Organising data for efficient access and modification: arrays, stacks, queues, linked lists, trees, heaps, graphs, hashing and the classic sorting/searching algorithms.",
    "tags": [
      "core",
      "placement-critical",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 22
  },
  {
    "id": "os",
    "code": "CS402",
    "name": "Operating Systems",
    "shortName": "OS",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-red-500",
    "description": "How the OS multiplexes CPU, memory and I/O among competing processes: scheduling, synchronisation, deadlocks, paging, virtual memory and file systems.",
    "tags": [
      "core",
      "numerical-heavy",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 19
  },
  {
    "id": "dbms",
    "code": "CS403",
    "name": "Database Management Systems",
    "shortName": "DBMS",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-blue-500",
    "description": "Designing, querying and safeguarding structured data: ER modelling, the relational model, SQL, normalisation, indexing, transactions and concurrency control.",
    "tags": [
      "core",
      "placement-critical",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 16
  },
  {
    "id": "oop",
    "code": "3CAI4-06",
    "name": "Object-Oriented Programming",
    "shortName": "OOP",
    "semester": 3,
    "credits": 3,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-violet-500",
    "description": "Object-oriented design and implementation in C++: classes, constructors, overloading, inheritance, virtual functions, templates, exceptions and the STL.",
    "tags": [
      "core",
      "lab",
      "programming"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 12
  },
  {
    "id": "dm",
    "code": "CS303",
    "name": "Discrete Mathematics",
    "shortName": "DM",
    "semester": 3,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-amber-500",
    "description": "Propositional and predicate logic, proof techniques, set theory, relations, functions, counting, recurrence relations and graph theory foundations.",
    "tags": [
      "core",
      "theory",
      "numerical-heavy"
    ],
    "hasLab": false,
    "unitCount": 4,
    "topicCount": 12
  },
  {
    "id": "daa",
    "code": "CS401",
    "name": "Design & Analysis of Algorithms",
    "shortName": "DAA",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-cyan-500",
    "description": "Algorithm design paradigms — divide & conquer, greedy, dynamic programming, backtracking, branch & bound — with rigorous complexity analysis and NP-completeness.",
    "tags": [
      "core",
      "placement-critical",
      "numerical-heavy"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 10
  },
  {
    "id": "coa",
    "code": "CS304",
    "name": "Computer Organization and Architecture",
    "shortName": "COA",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "ECE"
    ],
    "color": "text-blue-500",
    "description": "A comprehensive study of computer architecture, encompassing processor design, memory systems, I/O organization, arithmetic algorithms, and pipelining.",
    "tags": [
      "core",
      "hardware",
      "architecture"
    ],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 22
  },
  {
    "id": "se",
    "code": "3CAI4-07",
    "name": "Software Engineering",
    "shortName": "SE",
    "semester": 3,
    "credits": 3,
    "branches": [
      "CSE",
      "IT",
      "AIML"
    ],
    "color": "text-blue-600",
    "description": "Systematic approaches to software development: SDLC models, requirement elicitation, UML modelling, architectural design, testing techniques (black-box/white-box), and software project management.",
    "tags": [
      "core",
      "theory",
      "diagram-heavy",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 14
  },
  {
    "id": "cn",
    "code": "CS403",
    "name": "Computer Networks",
    "shortName": "CN",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS",
      "ECE"
    ],
    "color": "text-emerald-500",
    "description": "The core principles of computer networking, exploring how data travels across the globe. Covers the OSI and TCP/IP models, subnetting, routing, transport protocols like TCP/UDP, and application services.",
    "tags": [
      "core",
      "networking",
      "lab",
      "numerical-heavy"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 16
  },
  {
    "id": "wt",
    "code": "CS404",
    "name": "Web Technologies",
    "shortName": "Web Tech",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML"
    ],
    "color": "text-blue-500",
    "description": "Comprehensive full-stack web development encompassing HTML5, CSS3, modern JavaScript (ES6+), React.js frontend, and Node.js/Express backend with MongoDB.",
    "tags": [
      "web",
      "fullstack",
      "programming",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 4,
    "topicCount": 19
  },
  {
    "id": "python",
    "code": "CS302",
    "name": "Python Programming",
    "shortName": "Python",
    "semester": 3,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-blue-500",
    "description": "A comprehensive course covering the foundations of Python programming, encompassing core syntax, data structures, object-oriented concepts, exception handling, and standard libraries.",
    "tags": [
      "core",
      "programming",
      "python",
      "oop"
    ],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 23
  },
  {
    "id": "java",
    "code": "CS401",
    "name": "Java Programming",
    "shortName": "Java",
    "semester": 4,
    "credits": 4,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS"
    ],
    "color": "text-orange-600",
    "description": "Master Object-Oriented Programming with Java. Topics include encapsulation, inheritance, polymorphism, interfaces, exception handling, multithreading, collections framework, and functional programming features.",
    "tags": [
      "core",
      "programming",
      "lab"
    ],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 22
  },
  {
    "id": "linux",
    "code": "CS305",
    "name": "Linux Fundamentals",
    "shortName": "Linux",
    "semester": 3,
    "credits": 3,
    "branches": [
      "CSE",
      "IT",
      "AIML",
      "DS",
      "ECE"
    ],
    "color": "text-emerald-500",
    "description": "An in-depth exploration of the Linux operating system, covering system architecture, shell commands, text processing, shell scripting, and system administration.",
    "tags": [
      "core",
      "scripting",
      "lab",
      "cli"
    ],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 20
  },
  {
    "id": "aem",
    "code": "3CS2-01",
    "name": "Advanced Engineering Mathematics",
    "shortName": "Maths",
    "semester": 3,
    "credits": 3,
    "branches": ["CSE", "IT", "AIML", "DS", "ECE"],
    "color": "text-indigo-500",
    "description": "Probability distributions, optimization, simplex, duality, and statistical reasoning for engineering.",
    "tags": ["core", "math", "numerical-heavy"],
    "hasLab": false,
    "unitCount": 5,
    "topicCount": 20
  },
  {
    "id": "tc",
    "code": "3CS1-02",
    "name": "Technical Communication",
    "shortName": "TC",
    "semester": 3,
    "credits": 2,
    "branches": ["CSE", "IT", "AIML", "DS", "ECE"],
    "color": "text-pink-500",
    "description": "Professional expression, technical reports, resume writing, and formal email etiquette.",
    "tags": ["soft-skills", "placement-critical"],
    "hasLab": false,
    "unitCount": 4,
    "topicCount": 15
  },
  {
    "id": "mefa",
    "code": "3CS1-03",
    "name": "Managerial Economics and Financial Accounting",
    "shortName": "MEFA",
    "semester": 3,
    "credits": 2,
    "branches": ["CSE", "IT", "AIML", "DS", "ECE"],
    "color": "text-yellow-500",
    "description": "Market structures, cost analysis, financial statements, and capital budgeting.",
    "tags": ["management", "finance"],
    "hasLab": false,
    "unitCount": 5,
    "topicCount": 18
  },
  {
    "id": "de",
    "code": "3CS3-04",
    "name": "Digital Electronics",
    "shortName": "DE",
    "semester": 3,
    "credits": 3,
    "branches": ["CSE", "IT", "AIML", "DS", "ECE"],
    "color": "text-red-600",
    "description": "Boolean logic, K-maps, combinational/sequential circuits, and logical systems design.",
    "tags": ["core", "hardware", "lab"],
    "hasLab": true,
    "unitCount": 5,
    "topicCount": 22
  }
];
