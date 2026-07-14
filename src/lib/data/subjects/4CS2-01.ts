// @ts-nocheck
import { SubjectDataset } from '../../../../src/types/academic-engine';

export const DiscreteMathDataset: SubjectDataset = {
  id: "4CS2-01",
  name: "Discrete Mathematics Structure",
  code: "4CS2-01",
  credits: 4,
  description: "A comprehensive course on Discrete Mathematics Structure covering sets, logic, posets, algebraic structures, and graph theory.",
  units: [
    {
      unitNumber: 1,
      title: "Introduction: Objective, scope and outcome",
      topics: [
        {
          title: "Introduction to Discrete Mathematics",
          content: `Discrete mathematics is the study of mathematical structures that are fundamentally discrete rather than continuous. In contrast to real numbers that have the property of varying "smoothly", the objects studied in discrete mathematics – such as integers, graphs, and statements in logic – do not vary smoothly in this way, but have distinct, separated values. 
          
Objective: To develop logical thinking and its application to computer science, to understand formal proofs, and to formulate problems mathematically.
Scope: Spans logic, set theory, combinatorics, graph theory, and abstract algebra. Essential for algorithm analysis, cryptography, databases, and automated theorem proving.
Outcome: By the end of this course, students will be able to construct mathematical arguments using logical connectives and quantifiers, verify the correctness of an argument using propositional and predicate logic and truth tables, demonstrate the ability to solve problems using counting techniques and combinatorics in the context of discrete probability, and solve problems involving recurrence relations and generating functions.`,
          formulas: [],
          derivations: [],
          mcqs: [
            {
              question: "Which of the following is NOT a subject of discrete mathematics?",
              options: ["Graph Theory", "Calculus", "Combinatorics", "Propositional Logic"],
              correctAnswer: 1,
              explanation: "Calculus deals with continuous variables and rates of change, whereas discrete mathematics deals with distinct, separated values."
            }
          ],
          viva: [
            {
              question: "What is the primary difference between continuous and discrete mathematics?",
              answer: "Discrete mathematics studies distinct, separated objects like integers and graphs, while continuous mathematics deals with continuous quantities like real numbers and smooth functions, typical of calculus."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Explain the scope and primary objectives of Discrete Mathematics in Computer Science.",
              solution: "The primary objective is to teach mathematical reasoning, combinatorial analysis, discrete structures, and algorithmic thinking. Its scope encompasses algorithm analysis, cryptography, software engineering, databases, and network topology mapping."
            }
          ]
        }
      ]
    },
    {
      unitNumber: 2,
      title: "Set Theory, Relation, Function",
      topics: [
        {
          title: "Set Theory and Operations",
          content: `A set is a well-defined collection of distinct objects, considered as an object in its own right. The objects that make up a set are known as its elements or members.
Set Operations:
1. Union (A U B): The set of all elements in A, or B, or both.
2. Intersection (A ∩ B): The set of all elements in both A and B.
3. Difference (A - B): The set of all elements in A that are not in B.
4. Complement (A'): The set of all elements in the universal set U that are not in A.
Cartesian Product: A × B = {(a,b) | a ∈ A, b ∈ B}.`,
          formulas: [
            "|A ∪ B| = |A| + |B| - |A ∩ B|",
            "|A × B| = |A| * |B|"
          ],
          derivations: [
            "De Morgan's Laws: (A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'. Proof involves taking an arbitrary element x in the LHS and showing it must be in the RHS, and vice versa."
          ],
          mcqs: [
            {
              question: "If A = {1, 2, 3} and B = {3, 4, 5}, what is |A ∪ B|?",
              options: ["6", "5", "4", "3"],
              correctAnswer: 1,
              explanation: "A ∪ B = {1, 2, 3, 4, 5}. Number of elements is 5. Alternatively, 3 + 3 - 1 = 5."
            }
          ],
          viva: [
            {
              question: "State De Morgan's Laws for sets.",
              answer: "The complement of the union of two sets is the intersection of their complements, and the complement of their intersection is the union of their complements."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Prove De Morgan's laws for sets mathematically.",
              solution: "Let x ∈ (A ∪ B)'. Then x ∉ A ∪ B. This implies x ∉ A and x ∉ B. Therefore, x ∈ A' and x ∈ B', which means x ∈ A' ∩ B'. Thus (A ∪ B)' ⊆ A' ∩ B'. Similarly, prove the reverse inclusion to establish equality."
            }
          ]
        },
        {
          title: "Relations and Functions",
          content: `A relation R from set A to set B is a subset of A × B. 
Types of relations:
- Reflexive: (a,a) ∈ R for all a ∈ A
- Symmetric: (a,b) ∈ R implies (b,a) ∈ R
- Transitive: (a,b) ∈ R and (b,c) ∈ R implies (a,c) ∈ R
- Equivalence Relation: A relation that is reflexive, symmetric, and transitive.

A function f from A to B is a relation such that every element in A has exactly one image in B.
- Injective (One-to-One): f(x) = f(y) implies x = y.
- Surjective (Onto): For every y in B, there exists x in A such that f(x) = y.
- Bijective: Both injective and surjective.`,
          formulas: [
            "Total number of relations from A to B = 2^(|A| * |B|)",
            "Total number of functions from A to B = |B|^|A|"
          ],
          mcqs: [
            {
              question: "How many relations are there on a set of 3 elements?",
              options: ["8", "64", "512", "9"],
              correctAnswer: 2,
              explanation: "Number of relations on a set A is 2^(|A|^2). Here |A|=3, so 2^9 = 512."
            }
          ],
          viva: [
            {
              question: "What is the difference between a relation and a function?",
              answer: "A relation is any subset of a Cartesian product. A function is a specific type of relation where each element in the domain maps to exactly one element in the codomain."
            }
          ],
          pyqs: [
            {
              year: 2020,
              question: "Define an equivalence relation and provide an example.",
              solution: "An equivalence relation is reflexive, symmetric, and transitive. Example: Congruence modulo n on the set of integers. a ≡ b (mod n) iff n divides (a - b)."
            }
          ]
        },
        {
          title: "Pigeonhole Principle and Mathematical Induction",
          content: `Pigeonhole Principle: If n items are put into m containers, with n > m, then at least one container must contain more than one item.
Generalized form: If n items are put into m containers, at least one container has ceiling(n/m) items.

Mathematical Induction: A technique for proving statements P(n) for all natural numbers.
1. Base Case: Prove P(1) is true.
2. Inductive Step: Assume P(k) is true, and use this to prove P(k+1) is true.`,
          formulas: [
            "Pigeonhole: ceiling(N/k)"
          ],
          derivations: [
            "Proof of sum of first n natural numbers: Base case n=1 (1 = 1*2/2). Assume P(k): Sum = k(k+1)/2. P(k+1): Sum + k+1 = k(k+1)/2 + k+1 = (k+1)(k/2 + 1) = (k+1)(k+2)/2. QED."
          ],
          mcqs: [
            {
              question: "If 13 people are in a room, what is the minimum number of people born in the same month?",
              options: ["1", "2", "3", "4"],
              correctAnswer: 1,
              explanation: "By the Pigeonhole Principle, since there are 12 months and 13 people, at least ceiling(13/12) = 2 people are born in the same month."
            }
          ],
          viva: [
            {
              question: "What is the strong form of mathematical induction?",
              answer: "In strong induction, to prove P(k+1), we assume that P(1), P(2), ..., P(k) are all true, rather than just P(k)."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Prove using mathematical induction that 2^n > n for all positive integers n.",
              solution: "Base case n=1: 2^1 > 1 (2 > 1) which is true. Inductive step: Assume 2^k > k. Multiply by 2: 2^(k+1) > 2k. Since k ≥ 1, 2k = k + k ≥ k + 1. Therefore, 2^(k+1) > k + 1."
            }
          ]
        }
      ]
    },
    {
      unitNumber: 3,
      title: "Propositional Logic, tautologies, FSM",
      topics: [
        {
          title: "Propositional Logic and Tautologies",
          content: `Propositional Logic (Calculus) is a branch of logic that deals with propositions (which are either true or false) and their combinations using logical connectives.
Connectives:
- Negation (NOT, ~)
- Conjunction (AND, ∧)
- Disjunction (OR, ∨)
- Implication (IF-THEN, →)
- Biconditional (IF AND ONLY IF, ↔)

A Tautology is a propositional formula that is true under every possible truth assignment.
A Contradiction is false under every possible truth assignment.
A Contingency is neither a tautology nor a contradiction.`,
          formulas: [
            "p → q ≡ ~p ∨ q",
            "~(p → q) ≡ p ∧ ~q"
          ],
          derivations: [
            "To prove p → q ≡ ~p ∨ q: Draw a truth table. When p=T, q=T, p→q=T and ~p∨q=T. When p=T, q=F, p→q=F and ~p∨q=F. When p=F, q=T, p→q=T and ~p∨q=T. When p=F, q=F, p→q=T and ~p∨q=T. The columns match exactly."
          ],
          mcqs: [
            {
              question: "Which of the following is a tautology?",
              options: ["p ∨ ~p", "p ∧ ~p", "p → ~p", "p ↔ ~p"],
              correctAnswer: 0,
              explanation: "The Law of Excluded Middle, p ∨ ~p, is always true regardless of the truth value of p."
            }
          ],
          viva: [
            {
              question: "What is Modus Ponens?",
              answer: "Modus Ponens is a rule of inference stating that if P is true, and P implies Q is true, then Q must also be true."
            }
          ],
          pyqs: [
            {
              year: 2019,
              question: "Show that ((p → q) ∧ p) → q is a tautology.",
              solution: "This is the Modus Ponens structure. In a truth table, the column for ((p → q) ∧ p) is only true when both p and q are true. The implication to q will thus be true in all cases. Therefore, it is a tautology."
            }
          ]
        },
        {
          title: "Finite State Machines (FSM)",
          content: `An FSM is a mathematical model of computation representing an abstract machine that can be in exactly one of a finite number of states at any given time.
It changes from one state to another in response to inputs (transitions).
Formally, a deterministic FSM is a 5-tuple (Σ, S, s0, δ, F):
- Σ: Input alphabet
- S: Finite, non-empty set of states
- s0: Initial state (s0 ∈ S)
- δ: State-transition function (δ: S × Σ → S)
- F: Set of final states (F ⊆ S)

Types of FSM with output:
1. Moore Machine: The output depends ONLY on the current state.
2. Mealy Machine: The output depends on the current state AND the current input.`,
          formulas: [],
          mcqs: [
            {
              question: "In a Mealy machine, the output is a function of:",
              options: ["Current state only", "Current input only", "Current state and current input", "Next state"],
              correctAnswer: 2,
              explanation: "Mealy machines determine their outputs based on both the current state and the input that triggered the transition."
            }
          ],
          viva: [
            {
              question: "Can every Moore machine be converted to an equivalent Mealy machine?",
              answer: "Yes, they are theoretically equivalent in terms of the regular languages they can process, and one can be converted into the other algorithmically."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Differentiate between Moore and Mealy Machines.",
              solution: "Moore Machine: Output depends only on the state. It generally requires more states to represent a given logic. Mealy Machine: Output depends on state and input. It reacts faster to inputs, generally requiring fewer states."
            }
          ]
        }
      ]
    },
    {
      unitNumber: 4,
      title: "Posets, Hasse Diagram, Lattices, Combinatorics, Recurrence Relations",
      topics: [
        {
          title: "Posets, Hasse Diagrams and Lattices",
          content: `Partial Order Set (Poset): A set equipped with a partial order relation (reflexive, antisymmetric, transitive). Denoted as (S, ≤).
Hasse Diagram: A graphical representation of a poset where the elements are nodes and relationships are drawn as upward lines (omitting reflexive loops and transitive edges).
Lattice: A poset in which every pair of elements has a unique Least Upper Bound (LUB) or supremum, and a unique Greatest Lower Bound (GLB) or infimum.

Types of Lattices:
- Bounded Lattice: Has a greatest element (1) and least element (0).
- Distributive Lattice: The LUB and GLB operations distribute over each other.
- Complemented Lattice: A bounded lattice where every element has a complement.
- Boolean Algebra: A complemented, distributive lattice.`,
          formulas: [
            "a ∨ (b ∧ c) = (a ∨ b) ∧ (a ∨ c) [Distributive Law]"
          ],
          mcqs: [
            {
              question: "A relation that is reflexive, antisymmetric, and transitive is a:",
              options: ["Equivalence relation", "Partial order relation", "Total order relation", "None of the above"],
              correctAnswer: 1,
              explanation: "A partial order must be reflexive, antisymmetric (if a≤b and b≤a, then a=b), and transitive."
            }
          ],
          viva: [
            {
              question: "What makes a Hasse diagram different from a standard directed graph?",
              answer: "A Hasse diagram removes redundant edges. Self-loops (reflexivity) and transitive edges are removed, and direction is implied by drawing the diagram bottom-up."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Draw the Hasse diagram for the divisibility relation on the set D(30) (divisors of 30). Is it a lattice?",
              solution: "D(30) = {1, 2, 3, 5, 6, 10, 15, 30}. The Hasse diagram has 1 at the bottom, branching to 2, 3, 5. Then 2 and 3 join at 6; 2 and 5 at 10; 3 and 5 at 15. Finally 6, 10, 15 join at 30. Yes, it is a lattice (specifically, a Boolean Algebra) because every pair has a unique LCM (LUB) and GCD (GLB)."
            }
          ]
        },
        {
          title: "Combinatorics and Recurrence Relations",
          content: `Combinatorics involves counting and arranging objects.
- Permutations (order matters): P(n, r) = n! / (n-r)!
- Combinations (order does not matter): C(n, r) = n! / (r! (n-r)!)

Recurrence Relations (Difference Equations) recursively define a sequence.
Linear Homogeneous Recurrence Relations with Constant Coefficients:
a_n = c_1 a_{n-1} + c_2 a_{n-2} + ... + c_k a_{n-k}
Solved using characteristic equations. For a second-order relation a_n - A a_{n-1} - B a_{n-2} = 0, the characteristic equation is r^2 - Ar - B = 0.
Roots of the characteristic equation determine the general solution:
- Distinct roots (r1, r2): a_n = C1 r1^n + C2 r2^n
- Repeated roots (r1 = r2 = r): a_n = C1 r^n + C2 n r^n`,
          formulas: [
            "P(n, r) = n! / (n-r)!",
            "C(n, r) = n! / (r!(n-r)!)",
            "Characteristic root method for linear homogeneous recurrence relations"
          ],
          mcqs: [
            {
              question: "What is the characteristic equation for the recurrence relation a_n = 5a_{n-1} - 6a_{n-2}?",
              options: ["r^2 + 5r + 6 = 0", "r^2 - 5r + 6 = 0", "r^2 - 5r - 6 = 0", "r^2 + 5r - 6 = 0"],
              correctAnswer: 1,
              explanation: "Rearranging gives a_n - 5a_{n-1} + 6a_{n-2} = 0. So the characteristic equation is r^2 - 5r + 6 = 0."
            }
          ],
          viva: [
            {
              question: "What is the difference between homogeneous and non-homogeneous recurrence relations?",
              answer: "A homogeneous recurrence relation equates a linear combination of sequence terms to zero. A non-homogeneous relation equates it to some non-zero function of n, e.g., f(n)."
            }
          ],
          pyqs: [
            {
              year: 2020,
              question: "Solve the recurrence relation a_n = 3a_{n-1} + 4a_{n-2} with a_0 = 1, a_1 = 2.",
              solution: "Characteristic eq: r^2 - 3r - 4 = 0 => (r-4)(r+1) = 0. Roots r1=4, r2=-1. General solution: a_n = C1(4)^n + C2(-1)^n. Using initial conditions: C1 + C2 = 1, 4C1 - C2 = 2. Solving gives 5C1 = 3 => C1 = 3/5, C2 = 2/5. Solution: a_n = (3/5)4^n + (2/5)(-1)^n."
            }
          ]
        }
      ]
    },
    {
      unitNumber: 5,
      title: "Algebraic Structures (Groups, Rings, Fields)",
      topics: [
        {
          title: "Groups and Subgroups",
          content: `An Algebraic Structure consists of one or more sets closed under one or more operations, satisfying some axioms.
Group (G, *): A set G with binary operation * satisfying:
1. Closure: For all a, b in G, a * b is in G.
2. Associativity: (a * b) * c = a * (b * c)
3. Identity: There exists e in G such that a * e = e * a = a.
4. Inverse: For each a, there exists a' such that a * a' = a' * a = e.
If a * b = b * a, the group is Abelian.

Subgroup: A subset H of G that is itself a group under the same operation.
Coset: For subgroup H in G and a in G, the left coset is aH = {a*h | h ∈ H}.
Lagrange's Theorem: The order (size) of a subgroup H divides the order of the finite group G.`,
          formulas: [
            "Order of subgroup divides Order of Group: |G| = |H| * [G:H]"
          ],
          derivations: [
            "Proof of uniqueness of identity: Suppose e1 and e2 are both identities. Then e1 = e1 * e2 (since e2 is identity) = e2 (since e1 is identity). Thus e1 = e2."
          ],
          mcqs: [
            {
              question: "Which of the following is NOT a requirement for a set with a binary operation to be a group?",
              options: ["Associativity", "Commutativity", "Identity", "Inverse"],
              correctAnswer: 1,
              explanation: "Commutativity is required for an Abelian group, but not for a general group."
            }
          ],
          viva: [
            {
              question: "State Lagrange's Theorem.",
              answer: "For any finite group G, the order (number of elements) of every subgroup H of G divides the order of G."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Prove that the inverse of an element in a group is unique.",
              solution: "Let a ∈ G. Suppose b and c are both inverses of a. Then a*b = e and c*a = e. Consider c*(a*b) = c*e = c. By associativity, c*(a*b) = (c*a)*b = e*b = b. Therefore, c = b."
            }
          ]
        },
        {
          title: "Rings and Fields",
          content: `Ring (R, +, *): A set with two binary operations.
1. (R, +) is an Abelian group.
2. (R, *) is a semigroup (closure and associativity).
3. Multiplication distributes over addition.

Field (F, +, *): A commutative ring with unity in which every non-zero element has a multiplicative inverse.
Integral Domain: A commutative ring with unity and no zero divisors (if a*b=0, then a=0 or b=0).
Every finite integral domain is a field.`,
          formulas: [],
          mcqs: [
            {
              question: "A commutative ring with unity and no zero divisors is known as an:",
              options: ["Field", "Integral Domain", "Group", "Monoid"],
              correctAnswer: 1,
              explanation: "This is the exact definition of an Integral Domain."
            }
          ],
          viva: [
            {
              question: "What is a zero divisor?",
              answer: "A non-zero element 'a' in a ring is a zero divisor if there exists a non-zero element 'b' such that a * b = 0."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Prove that every finite integral domain is a field.",
              solution: "Let D be a finite integral domain. For any non-zero a ∈ D, the mapping f(x) = ax for x ∈ D is injective because D has no zero divisors (ax = ay implies a(x-y)=0, so x-y=0). Since D is finite, an injective mapping from D to itself is also surjective. Thus, the unity element 1 must be hit by some ax, meaning a has a multiplicative inverse x. Therefore, D is a field."
            }
          ]
        }
      ]
    },
    {
      unitNumber: 6,
      title: "Graph Theory (Planer graphs, shortest path, coloring)",
      topics: [
        {
          title: "Introduction to Graphs and Planar Graphs",
          content: `A Graph G=(V,E) consists of a set of vertices V and edges E.
Types of graphs: Directed, Undirected, Weighted, Bipartite, Complete.
Degree of a vertex: The number of edges incident to it. Handshaking Lemma: Sum of degrees = 2 * |E|.

Planar Graph: A graph that can be embedded in the plane (drawn on a flat surface) without any edges crossing.
Euler's Formula for connected planar graphs: V - E + F = 2, where F is the number of regions/faces.
Kuratowski's Theorem: A graph is planar if and only if it does not contain a subgraph that is a subdivision of K_5 (complete graph on 5 vertices) or K_{3,3} (complete bipartite graph).`,
          formulas: [
            "Sum of degrees = 2|E|",
            "Euler's formula: V - E + F = 2",
            "For planar graphs: E <= 3V - 6"
          ],
          derivations: [
            "Handshaking Lemma Proof: Every edge connects two vertices, contributing exactly 2 to the sum of all degrees in an undirected graph. Hence Sum of deg(v) = 2|E|."
          ],
          mcqs: [
            {
              question: "What is the chromatic number of a complete graph with n vertices (K_n)?",
              options: ["n", "n-1", "n/2", "2"],
              correctAnswer: 0,
              explanation: "In K_n, every vertex is connected to every other vertex, so no two vertices can share the same color. Thus, n colors are needed."
            }
          ],
          viva: [
            {
              question: "State Euler's formula for planar graphs.",
              answer: "For any connected planar graph with V vertices, E edges, and F faces, V - E + F = 2."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Prove that the complete graph K_5 is not planar.",
              solution: "For K_5, V = 5, E = 5(4)/2 = 10. For any planar graph with V >= 3, the maximum number of edges is E <= 3V - 6. Here 3(5) - 6 = 9. Since E = 10 > 9, K_5 violates the condition and cannot be planar."
            }
          ]
        },
        {
          title: "Shortest Path and Graph Coloring",
          content: `Shortest Path Algorithms: Find the path between nodes in a graph such that the sum of edge weights is minimized.
1. Dijkstra's Algorithm: A greedy algorithm for single-source shortest path on graphs with non-negative edge weights.
2. Bellman-Ford Algorithm: Computes single-source shortest paths but can handle negative edge weights (and detect negative cycles).

Graph Coloring: Assigning labels (colors) to vertices such that no two adjacent vertices share the same color.
Chromatic Number (χ(G)): The minimum number of colors needed to properly color graph G.
Four Color Theorem: Any planar graph can be colored with at most 4 colors.
Applications: Register allocation in compilers, scheduling problems, frequency assignment.`,
          formulas: [
            "Dijkstra's relaxation: if d[u] + w(u,v) < d[v] then d[v] = d[u] + w(u,v)"
          ],
          mcqs: [
            {
              question: "Which algorithm handles negative edge weights for finding shortest paths?",
              options: ["Dijkstra's", "Kruskal's", "Prim's", "Bellman-Ford"],
              correctAnswer: 3,
              explanation: "Dijkstra's algorithm fails with negative weights, whereas Bellman-Ford can handle them and detect negative cycles."
            }
          ],
          viva: [
            {
              question: "What is the chromatic number of a bipartite graph?",
              answer: "The chromatic number of a bipartite graph with at least one edge is exactly 2, because the vertices can be divided into two disjoint sets where no two vertices within the same set are adjacent."
            }
          ],
          pyqs: [
            {
              year: 2020,
              question: "Write down the steps of Dijkstra's algorithm.",
              solution: "1. Initialize distances from source to all vertices as infinite, and to itself as 0. 2. Create a priority queue/set of all vertices. 3. Extract vertex u with minimum distance. 4. For every adjacent vertex v of u, if dist[u] + weight(u,v) < dist[v], update dist[v]. 5. Repeat until the queue is empty."
            }
          ]
        }
      ]
    }
  ]
};
