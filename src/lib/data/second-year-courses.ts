export type CourseCategory = "Data Structures & Algorithms" | "Operating Systems" | "Database Systems" | "Computer Networks" | "Software Engineering";

export interface HiddenGem {
  id: string;
  course: string;
  category: CourseCategory;
  title: string;
  difficulty: number; // 1-10
  hoursToMaster: number;
  easyExplanation: string;
  pitfall: string;
  industryRelevance: number; // 1-100
}

export const COURSE_GEMS: HiddenGem[] = [
  {
    id: "DSA-01",
    course: "CS201",
    category: "Data Structures & Algorithms",
    title: "Dynamic Programming is just Recursion + Caching",
    difficulty: 8,
    hoursToMaster: 25,
    easyExplanation: "Think of DP like asking a friend to solve a math problem. If they've solved it before, they just give you the answer from memory (memoization) instead of calculating it again. It's not magic, it's just saving work!",
    pitfall: "Getting lost in tabular (bottom-up) matrix math before understanding the recursive tree (top-down). Always draw the recursion tree first.",
    industryRelevance: 95
  },
  {
    id: "OS-01",
    course: "CS202",
    category: "Operating Systems",
    title: "Virtual Memory is the ultimate illusion",
    difficulty: 9,
    hoursToMaster: 20,
    easyExplanation: "Virtual memory tricks every program into thinking it has the entire RAM to itself. It's like giving every child in a class their own blank notebook, but behind their backs, the teacher is furiously erasing and copying pages to a filing cabinet (the hard drive).",
    pitfall: "Confusing logical addresses with physical addresses. Pointers in C point to the illusion, not the actual RAM chip.",
    industryRelevance: 85
  },
  {
    id: "DB-01",
    course: "CS203",
    category: "Database Systems",
    title: "Indexes are just the Glossary at the back of a Book",
    difficulty: 6,
    hoursToMaster: 12,
    easyExplanation: "Without an index, finding a row means reading the entire table from top to bottom (a Full Table Scan). With a B-Tree index, it's like using the glossary at the back of a textbook to instantly jump to the right page.",
    pitfall: "Adding too many indexes. Every time you insert a new row, you have to update every single index. It speeds up reads but slows down writes.",
    industryRelevance: 100
  },
  {
    id: "CN-01",
    course: "CS204",
    category: "Computer Networks",
    title: "TCP vs UDP: The Pizza Delivery Analogy",
    difficulty: 5,
    hoursToMaster: 15,
    easyExplanation: "TCP is like a tracked package requiring a signature—if it gets lost, they resend it. UDP is like throwing a newspaper at a porch from a moving car; it's fast, but if it lands in a puddle, tough luck (perfect for video streaming).",
    pitfall: "Thinking UDP is useless because it's 'unreliable'. Speed > Reliability in real-time comms.",
    industryRelevance: 90
  },
  {
    id: "DSA-02",
    course: "CS201",
    category: "Data Structures & Algorithms",
    title: "Graphs are just Social Networks",
    difficulty: 7,
    hoursToMaster: 18,
    easyExplanation: "Nodes are people. Edges are friendships. BFS is asking your friends, then their friends, radiating outwards. DFS is going down a rabbit hole clicking Wikipedia links until you hit a dead end, then backing up.",
    pitfall: "Forgetting to mark nodes as 'visited' and getting stuck in an infinite loop.",
    industryRelevance: 90
  },
  {
    id: "OS-02",
    course: "CS202",
    category: "Operating Systems",
    title: "Mutex vs Semaphore: The Bathroom Key",
    difficulty: 8,
    hoursToMaster: 15,
    easyExplanation: "A Mutex is a single key to a single bathroom. Only one person goes in. A Semaphore is a bouncer at a club that only lets exactly 5 people in at a time. If someone leaves, a new person can enter.",
    pitfall: "Using a semaphore when a simple mutex would prevent race conditions entirely.",
    industryRelevance: 85
  },
  {
    id: "DB-02",
    course: "CS203",
    category: "Database Systems",
    title: "Joins: The Venn Diagram Myth",
    difficulty: 7,
    hoursToMaster: 10,
    easyExplanation: "SQL Joins aren't really Venn diagrams, they are nested loops matching rows based on keys. A LEFT JOIN says 'Give me everything from the left table, and if the right table has a match, attach it. If not, attach NULLs.'",
    pitfall: "Accidentally creating a Cartesian Product (Cross Join) by forgetting the ON clause, crashing the database with a billion rows.",
    industryRelevance: 98
  },
  {
    id: "SE-01",
    course: "CS205",
    category: "Software Engineering",
    title: "SOLID Principles in One Sentence",
    difficulty: 6,
    hoursToMaster: 14,
    easyExplanation: "Single Responsibility: Do one thing. Open/Closed: Add features without touching old code. Liskov: Subclasses must act like parents. Interface Segregation: Don't force methods on classes that don't need them. Dependency Inversion: Depend on abstractions, not concretes.",
    pitfall: "Over-engineering a simple 10-line script to strictly follow SOLID. Context matters.",
    industryRelevance: 100
  }
];

export const getKPIs = () => {
  return {
    totalGems: COURSE_GEMS.length,
    avgDifficulty: (COURSE_GEMS.reduce((acc, curr) => acc + curr.difficulty, 0) / COURSE_GEMS.length).toFixed(1),
    totalHours: COURSE_GEMS.reduce((acc, curr) => acc + curr.hoursToMaster, 0),
    topCategory: "Database Systems",
  };
};
