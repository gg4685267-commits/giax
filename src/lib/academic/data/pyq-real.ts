/**
 * REAL RTU past-year questions — OCR-extracted from the genuine scanned papers
 * hosted on rtuonline.com (verified downloaded this session), then lightly
 * cleaned for OCR artefacts (spelling/spacing only — wording is preserved, and
 * nothing is invented). Each item carries its real year, paper code, part and
 * marks so provenance is honest and auditable.
 *
 * Papers OCR-processed for DSA:
 *   3E1202 · Feb 2024   3E1138 · Dec 2019   3E1652 · Dec 2016
 *
 * `unitNumber` maps to the RTU 3CAI4-05 unit scheme:
 *   1 Stacks · 2 Queues & Linked Lists · 3 Searching & Sorting ·
 *   4 Trees · 5 Graphs & Hashing.
 */
export interface RealPyq {
  id: string;
  question: string;
  marks: number;
  part: string; // "A" | "B" | "C" | "Unit I".. as printed
  year: number;
  code: string;
  unitNumber: number;
  sourceUrl: string;
}

const F24 = "https://www.rtuonline.com/papers/btech-cs-it-3-sem-data-structures-and-algorithms-3e1202-feb-2024.html";
const D19 = "https://www.rtuonline.com/papers/btech-cs-it-3-sem-data-structures-and-algorithms-3e1138-dec-2019.html";
const D16 = "https://www.rtuonline.com/papers/btech-3-sem-data-structures-and-algorithms-3e1652-dec-2016.html";

export const REAL_PYQS: Record<string, RealPyq[]> = {
  dsa: [
    /* ---- 3E1202 · Feb 2024 ---- */
    { id: "dsa-r-2024-a1", question: "What is a data structure?", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-a2", question: "Explain asymptotic notations.", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-a3", question: "What are linear and non-linear data structures?", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-a4", question: "What is a linked list? What are its types?", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 2, sourceUrl: F24 },
    { id: "dsa-r-2024-a5", question: "Write applications of stacks.", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-a6", question: "Define complete binary tree.", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 4, sourceUrl: F24 },
    { id: "dsa-r-2024-a7", question: "Differentiate between static and dynamic memory allocation.", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 2, sourceUrl: F24 },
    { id: "dsa-r-2024-a8", question: "What is the concept of a minimum spanning tree?", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 5, sourceUrl: F24 },
    { id: "dsa-r-2024-a9", question: "What is meant by an abstract data type?", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-a10", question: "Compare tree and graph.", marks: 2, part: "A", year: 2024, code: "3E1202", unitNumber: 4, sourceUrl: F24 },
    { id: "dsa-r-2024-b6", question: "Convert the infix expression A + (B × C − (D / E ^ F) × G) × H into postfix.", marks: 4, part: "B", year: 2024, code: "3E1202", unitNumber: 1, sourceUrl: F24 },
    { id: "dsa-r-2024-b7", question: "Write the advantages and disadvantages of a circular linked list.", marks: 4, part: "B", year: 2024, code: "3E1202", unitNumber: 2, sourceUrl: F24 },
    { id: "dsa-r-2024-c1", question: "Define the spanning tree. Write Kruskal's algorithm to find the minimum cost spanning tree of the given graph.", marks: 10, part: "C", year: 2024, code: "3E1202", unitNumber: 5, sourceUrl: F24 },
    { id: "dsa-r-2024-c3", question: "Explain binary search and its advantages over other searching techniques.", marks: 10, part: "C", year: 2024, code: "3E1202", unitNumber: 3, sourceUrl: F24 },
    { id: "dsa-r-2024-c4", question: "Write an algorithm for Insertion sort. Sort the following elements using Insertion sort: 68, 17, 26, 54, 77, 93, 31, 44, 55, 20.", marks: 10, part: "C", year: 2024, code: "3E1202", unitNumber: 3, sourceUrl: F24 },

    /* ---- 3E1138 · Dec 2019 ---- */
    { id: "dsa-r-2019-a1", question: "Define data structure. Mention any two applications of data structures.", marks: 2, part: "A", year: 2019, code: "3E1138", unitNumber: 1, sourceUrl: D19 },
    { id: "dsa-r-2019-a2", question: "Mention the purpose of B+ Trees.", marks: 2, part: "A", year: 2019, code: "3E1138", unitNumber: 4, sourceUrl: D19 },
    { id: "dsa-r-2019-a3", question: "What is the difference between internal sorting and external sorting?", marks: 2, part: "A", year: 2019, code: "3E1138", unitNumber: 3, sourceUrl: D19 },
    { id: "dsa-r-2019-a9", question: "What is a dequeue?", marks: 2, part: "A", year: 2019, code: "3E1138", unitNumber: 2, sourceUrl: D19 },
    { id: "dsa-r-2019-a10", question: "Define a hash function.", marks: 2, part: "A", year: 2019, code: "3E1138", unitNumber: 5, sourceUrl: D19 },
    { id: "dsa-r-2019-b2", question: "What do you mean by the Tower of Hanoi problem? Explain with a suitable example.", marks: 8, part: "B", year: 2019, code: "3E1138", unitNumber: 1, sourceUrl: D19 },
    { id: "dsa-r-2019-b3", question: "Convert the following expressions into their equivalent postfix expressions: (i) A * (B + C * D) + E   (ii) A * B + C + D.", marks: 8, part: "B", year: 2019, code: "3E1138", unitNumber: 1, sourceUrl: D19 },
    { id: "dsa-r-2019-b4", question: "Define Binary Search Tree. Write an algorithm to implement the insertion operation on a Binary Search Tree.", marks: 8, part: "B", year: 2019, code: "3E1138", unitNumber: 4, sourceUrl: D19 },
    { id: "dsa-r-2019-b7", question: "What is a Threaded Binary Tree? Explain the advantages of using a threaded binary tree.", marks: 8, part: "B", year: 2019, code: "3E1138", unitNumber: 4, sourceUrl: D19 },
    { id: "dsa-r-2019-c1", question: "Create the linked list to represent the following polynomials: 5x^5 + 4x^4 + 6x^2 − 4 and 8x^6 + 4x^4 + 3x^3 + 2x^2 + x.", marks: 15, part: "C", year: 2019, code: "3E1138", unitNumber: 2, sourceUrl: D19 },
    { id: "dsa-r-2019-c3", question: "What is sorting? Write algorithms to sort real numbers using insertion sort and selection sort. What is the time complexity of both?", marks: 15, part: "C", year: 2019, code: "3E1138", unitNumber: 3, sourceUrl: D19 },
    { id: "dsa-r-2019-c4a", question: "Define the spanning tree. Write Prim's algorithm to find the minimum cost spanning tree of the given graph.", marks: 8, part: "C", year: 2019, code: "3E1138", unitNumber: 5, sourceUrl: D19 },
    { id: "dsa-r-2019-c4b", question: "Describe Dijkstra's algorithm for finding the shortest path with the help of a suitable example.", marks: 7, part: "C", year: 2019, code: "3E1138", unitNumber: 5, sourceUrl: D19 },
    { id: "dsa-r-2019-c5b", question: "What do you mean by hashing and collision? Discuss the advantages and disadvantages of hashing over other searching techniques.", marks: 7, part: "C", year: 2019, code: "3E1138", unitNumber: 5, sourceUrl: D19 },

    /* ---- 3E1652 · Dec 2016 ---- */
    { id: "dsa-r-2016-1a", question: "What are the differences between Big-Oh (O), Omega (Ω) and Theta (Θ) notation?", marks: 8, part: "Unit I", year: 2016, code: "3E1652", unitNumber: 1, sourceUrl: D16 },
    { id: "dsa-r-2016-1b", question: "Calculate the address of element A[3][2] in a two-dimensional array A[3][3] stored in row-major and column-major order. Assume base address 100 and each element requires 2 words of storage.", marks: 8, part: "Unit I", year: 2016, code: "3E1652", unitNumber: 1, sourceUrl: D16 },
    { id: "dsa-r-2016-1c", question: "Explain the characteristics of an algorithm.", marks: 8, part: "Unit I", year: 2016, code: "3E1652", unitNumber: 1, sourceUrl: D16 },
    { id: "dsa-r-2016-2a", question: "What is a STACK? Write algorithms to insert an element into a STACK and delete an element from a STACK with an example.", marks: 8, part: "Unit II", year: 2016, code: "3E1652", unitNumber: 1, sourceUrl: D16 },
    { id: "dsa-r-2016-2b", question: "Convert the following infix expression into postfix notation: A + B − (C + D) / E * F − (G + H) / I.", marks: 8, part: "Unit II", year: 2016, code: "3E1652", unitNumber: 1, sourceUrl: D16 },
    { id: "dsa-r-2016-3", question: "What is a doubly linked list? Explain the algorithms for inserting a node and deleting a node from a doubly linked list.", marks: 16, part: "Unit III", year: 2016, code: "3E1652", unitNumber: 2, sourceUrl: D16 },
    { id: "dsa-r-2016-4a", question: "What is an AVL tree? Explain the rotations of an AVL tree.", marks: 8, part: "Unit IV", year: 2016, code: "3E1652", unitNumber: 4, sourceUrl: D16 },
    { id: "dsa-r-2016-4b", question: "Explain an algorithm for postorder traversal of a binary tree.", marks: 8, part: "Unit IV", year: 2016, code: "3E1652", unitNumber: 4, sourceUrl: D16 },
    { id: "dsa-r-2016-5a", question: "Write an algorithm for merge sort and comment on its complexity.", marks: 8, part: "Unit V", year: 2016, code: "3E1652", unitNumber: 3, sourceUrl: D16 },
    { id: "dsa-r-2016-5b", question: "Sort the following data in ascending order using Quick sort: 9, 4, 12, 6, 5, 10, 7.", marks: 8, part: "Unit V", year: 2016, code: "3E1652", unitNumber: 3, sourceUrl: D16 },
    { id: "dsa-r-2016-5c", question: "Using Prim's and Kruskal's algorithm, find the minimum spanning tree for the given graph.", marks: 10, part: "Unit V", year: 2016, code: "3E1652", unitNumber: 5, sourceUrl: D16 },
    { id: "dsa-r-2016-5d", question: "Write an algorithm for DFS traversal.", marks: 6, part: "Unit V", year: 2016, code: "3E1652", unitNumber: 5, sourceUrl: D16 },
  ],
};

export function getRealPyqs(subjectId: string): RealPyq[] {
  return REAL_PYQS[subjectId] ?? [];
}

/** Topic-frequency across the OCR-processed papers (HONEST — only the 3 DSA
 *  papers actually read this session; not a full historical corpus). */
export function realPyqUnitFrequency(subjectId: string): Record<number, number> {
  const freq: Record<number, number> = {};
  for (const q of getRealPyqs(subjectId)) freq[q.unitNumber] = (freq[q.unitNumber] ?? 0) + 1;
  return freq;
}
