import type { QuizQuestion, Flashcard, PYQ, CodeSnippet, Formula } from "../../types";

/**
 * Supplementary content bank for CS401 — Design & Analysis of Algorithms.
 *
 * Extends the base dataset in `../subjects/daa.ts` with a larger pool of
 * practice content. Every `topicId` maps to a real topic id from that file so
 * weak-topic analytics stay accurate. All ids are prefixed with `daa-xb-`
 * ("xb" = extra bank) to avoid collisions with the base dataset ids.
 *
 * Unit map:
 *   1 — Analysis Framework & Divide and Conquer
 *   2 — Greedy Method
 *   3 — Dynamic Programming
 *   4 — Backtracking, Branch & Bound, NP-Completeness
 */
export const daaBank: {
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  pyqs: PYQ[];
  snippets: CodeSnippet[];
  formulas: Formula[];
} = {
  quiz: [
    {
      id: "daa-xb-q1",
      question: "The recurrence T(n) = 2T(n/2) + n solves to:",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
      answerIndex: 1,
      explanation: "With a=2, b=2, the watershed n^(log₂2) = n equals f(n) = n, so Master-theorem case 2 gives Θ(n log n) — the merge-sort recurrence.",
      topicId: "daa-u1-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q2",
      question: "The recurrence T(n) = T(n/2) + Θ(1) solves to:",
      options: ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n log n)"],
      answerIndex: 1,
      explanation: "a=1, b=2 gives watershed n^(log₂1) = n⁰ = 1 = f(n), so case 2 yields Θ(log n) — the binary-search recurrence.",
      topicId: "daa-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-xb-q3",
      question: "In the Master theorem T(n) = aT(n/b) + f(n), f(n) is compared against the 'watershed' function:",
      options: ["n^(log_a b)", "n^(log_b a)", "b^(log_a n)", "a^(log_b n)"],
      answerIndex: 1,
      explanation: "The critical exponent is log_b(a), not log_a(b); a common exam trap is writing the logarithm upside-down.",
      topicId: "daa-u1-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q4",
      question: "Why can the Master theorem not be applied directly to T(n) = 2T(n/2) + n log n?",
      options: [
        "Because a is not an integer",
        "Because f(n) and n^(log_b a) differ only by a logarithmic factor, not polynomially",
        "Because b is less than 1",
        "Because the recurrence has no base case",
      ],
      answerIndex: 1,
      explanation: "Here n^(log₂2) = n and f(n) = n log n differ by just a log factor (not by any n^ε), so it falls in the gap between cases 2 and 3; the extended case-2 result is Θ(n log² n).",
      topicId: "daa-u1-c1-t1",
      difficulty: 5,
    },
    {
      id: "daa-xb-q5",
      question: "Solving T(n) = 3T(n/4) + n² by the Master theorem gives:",
      options: ["Θ(n^(log₄3))", "Θ(n²)", "Θ(n² log n)", "Θ(n³)"],
      answerIndex: 1,
      explanation: "n^(log₄3) ≈ n^0.79 is polynomially smaller than f(n) = n², and the regularity condition holds, so case 3 gives Θ(n²).",
      topicId: "daa-u1-c1-t1",
      difficulty: 3,
    },
    {
      id: "daa-xb-q6",
      question: "Strassen's algorithm multiplies two 2×2 matrices using how many scalar multiplications?",
      options: ["8", "7", "6", "4"],
      answerIndex: 1,
      explanation: "Strassen uses 7 clever products instead of the naive 8, giving T(n) = 7T(n/2) + Θ(n²) = Θ(n^log₂7) ≈ Θ(n^2.81).",
      topicId: "daa-u1-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q7",
      question: "Karatsuba's integer-multiplication algorithm runs in:",
      options: ["Θ(n²)", "Θ(n^1.585)", "Θ(n log n)", "Θ(n^2.81)"],
      answerIndex: 1,
      explanation: "Using 3 half-size multiplications instead of 4 gives T(n) = 3T(n/2) + Θ(n) = Θ(n^log₂3) ≈ Θ(n^1.585).",
      topicId: "daa-u1-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-xb-q8",
      question: "The divide-and-conquer max-min algorithm uses how many comparisons (n a power of 2)?",
      options: ["2n − 2", "⌈3n/2⌉ − 2", "n − 1", "n log n"],
      answerIndex: 1,
      explanation: "Pairing elements before recursing reduces the naive 2n − 2 comparisons to ⌈3n/2⌉ − 2 — the classic 'D&C saves constants' result.",
      topicId: "daa-u1-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-xb-q9",
      question: "The closest-pair-of-points divide-and-conquer algorithm runs in:",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n!)"],
      answerIndex: 1,
      explanation: "After presorting, each level does an O(n) strip check comparing every point with at most 7 neighbours, giving T(n) = 2T(n/2) + O(n) = Θ(n log n).",
      topicId: "daa-u1-c1-t2",
      difficulty: 4,
    },
    {
      id: "daa-xb-q10",
      question: "The greedy algorithm for the fractional knapsack sorts items by:",
      options: ["weight ascending", "value descending", "value/weight ratio descending", "arrival order"],
      answerIndex: 2,
      explanation: "Taking the highest value-per-unit-weight items first (whole, then a fraction) is provably optimal for divisible items.",
      topicId: "daa-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-xb-q11",
      question: "In job sequencing with deadlines (unit-time jobs), each selected job is placed in:",
      options: [
        "the earliest free slot",
        "the latest free slot on or before its deadline",
        "slot 1 always",
        "a random free slot",
      ],
      answerIndex: 1,
      explanation: "Placing a job in the latest feasible slot keeps earlier slots open for jobs with tighter deadlines, maximising total profit.",
      topicId: "daa-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q12",
      question: "The activity-selection greedy algorithm sorts activities by:",
      options: ["earliest start time", "earliest finishing time", "longest duration", "shortest duration"],
      answerIndex: 1,
      explanation: "Choosing the activity that finishes earliest leaves the most room for the rest; an exchange argument proves optimality.",
      topicId: "daa-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q13",
      question: "Which of these problems is NOT correctly solved by a greedy strategy?",
      options: ["Fractional knapsack", "Huffman coding", "0/1 knapsack", "Minimum spanning tree"],
      answerIndex: 2,
      explanation: "0/1 knapsack lacks the greedy-choice property (the ratio greedy has counterexamples) and requires dynamic programming.",
      topicId: "daa-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q14",
      question: "Huffman coding repeatedly merges:",
      options: [
        "the two highest-frequency nodes",
        "the two lowest-frequency nodes",
        "the two leftmost nodes",
        "the two alphabetically first nodes",
      ],
      answerIndex: 1,
      explanation: "Merging the two least-frequent subtrees (via a min-heap) minimises the weighted path length Σ freq × depth.",
      topicId: "daa-u2-c1-t2",
      difficulty: 1,
    },
    {
      id: "daa-xb-q15",
      question: "Kruskal's algorithm, using a union-find structure, runs in:",
      options: ["O(V²)", "O(E log E)", "O(V log V)", "O(EV)"],
      answerIndex: 1,
      explanation: "The cost is dominated by sorting the E edges; the union-find operations are near-constant amortised, so it is O(E log E).",
      topicId: "daa-u2-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-xb-q16",
      question: "Prim's algorithm implemented with a binary heap runs in:",
      options: ["O(V³)", "O(E log V)", "O(E²)", "O(V)"],
      answerIndex: 1,
      explanation: "Each edge may trigger a decrease-key costing O(log V), giving an overall O(E log V) bound.",
      topicId: "daa-u2-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-xb-q17",
      question: "The correctness of both Prim's and Kruskal's algorithms rests on:",
      options: ["the Master theorem", "the cut property", "the pigeonhole principle", "optimal substructure alone"],
      answerIndex: 1,
      explanation: "The cut property states that the minimum-weight edge crossing any cut belongs to some MST — the one-line justification for both.",
      topicId: "daa-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q18",
      question: "Dijkstra's algorithm can produce incorrect results when the graph contains:",
      options: ["cycles", "negative-weight edges", "more than 100 vertices", "undirected edges"],
      answerIndex: 1,
      explanation: "Dijkstra greedily finalises the nearest vertex; a later negative edge could improve an already-settled distance, breaking the invariant.",
      topicId: "daa-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q19",
      question: "In a Huffman code, the most frequent symbol receives:",
      options: ["the longest codeword", "the shortest codeword", "a codeword equal to its frequency", "no codeword"],
      answerIndex: 1,
      explanation: "High-frequency symbols end up nearest the root at the smallest depth, so they get the shortest prefix codes — the source of the compression.",
      topicId: "daa-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q20",
      question: "Dynamic programming applies to a problem that has:",
      options: [
        "the greedy-choice property and optimal substructure",
        "optimal substructure and overlapping subproblems",
        "independent subproblems and a divide step",
        "randomisation and memoisation",
      ],
      answerIndex: 1,
      explanation: "Overlapping subproblems (which divide & conquer lacks) plus optimal substructure are exactly what make memoisation/tabulation pay off.",
      topicId: "daa-u3-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-xb-q21",
      question: "The 0/1 knapsack DP recurrence K[i][w] (item i fits) equals:",
      options: [
        "min(K[i−1][w], vᵢ + K[i−1][w − wᵢ])",
        "max(K[i−1][w], vᵢ + K[i−1][w − wᵢ])",
        "K[i−1][w] + vᵢ",
        "max(K[i][w − 1], vᵢ)",
      ],
      answerIndex: 1,
      explanation: "Each item is either skipped (K[i−1][w]) or taken (vᵢ + K[i−1][w − wᵢ]); we keep the larger value.",
      topicId: "daa-u3-c1-t1",
      difficulty: 3,
    },
    {
      id: "daa-xb-q22",
      question: "The 0/1 knapsack DP runs in O(nW) time. It is called 'pseudo-polynomial' because:",
      options: [
        "it only works when n is small",
        "its running time depends on the value W, which is exponential in the number of bits used to encode W",
        "W must be a power of two",
        "it uses only O(n) space",
      ],
      answerIndex: 1,
      explanation: "The bound is polynomial in the numeric value of W but exponential in the input SIZE (bit-length of W), hence pseudo-polynomial.",
      topicId: "daa-u3-c1-t1",
      difficulty: 5,
    },
    {
      id: "daa-xb-q23",
      question: "In the LCS recurrence, when the characters match (aᵢ = bⱼ), c[i][j] equals:",
      options: ["c[i−1][j] + 1", "c[i][j−1] + 1", "c[i−1][j−1] + 1", "max(c[i−1][j], c[i][j−1])"],
      answerIndex: 2,
      explanation: "A match extends the diagonal subproblem by one, so c[i][j] = c[i−1][j−1] + 1; mismatches take the larger neighbour.",
      topicId: "daa-u3-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q24",
      question: "Matrix-chain multiplication DP is filled in order of increasing:",
      options: ["row index", "column index", "chain length (l = j − i + 1)", "matrix dimension"],
      answerIndex: 2,
      explanation: "m[i][j] depends on all shorter subchains, so the table must be filled by increasing chain length, not row-by-row.",
      topicId: "daa-u3-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-xb-q25",
      question: "For A(10×100), B(100×5), C(5×50), the optimal multiplication order is:",
      options: [
        "(A·B)·C with 7500 multiplications",
        "A·(B·C) with 75000 multiplications",
        "both orders cost the same",
        "(A·B)·C with 50000 multiplications",
      ],
      answerIndex: 0,
      explanation: "(A·B)·C costs 10·100·5 + 10·5·50 = 5000 + 2500 = 7500, versus A·(B·C) at 100·5·50 + 10·100·50 = 75000.",
      topicId: "daa-u3-c1-t2",
      difficulty: 4,
    },
    {
      id: "daa-xb-q26",
      question: "The running time of the matrix-chain-multiplication DP is:",
      options: ["Θ(n²)", "Θ(n³)", "Θ(2ⁿ)", "Θ(n log n)"],
      answerIndex: 1,
      explanation: "There are Θ(n²) subproblems, each requiring an O(n) scan over split points k, giving Θ(n³).",
      topicId: "daa-u3-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q27",
      question: "The Floyd–Warshall algorithm computes:",
      options: ["single-source shortest paths", "all-pairs shortest paths", "a minimum spanning tree", "maximum flow"],
      answerIndex: 1,
      explanation: "It is a DP over intermediate vertices that produces the shortest distance between every pair of vertices in Θ(V³).",
      topicId: "daa-u3-c1-t3",
      difficulty: 1,
    },
    {
      id: "daa-xb-q28",
      question: "In Floyd–Warshall, the update d[i][j] = min(d[i][j], d[i][k] + d[k][j]) requires the loop over k to be:",
      options: ["the innermost loop", "a middle loop", "the outermost loop", "in any position"],
      answerIndex: 2,
      explanation: "k indexes the DP stage (set of allowed intermediate vertices), so it must be the outermost loop or the invariant breaks.",
      topicId: "daa-u3-c1-t3",
      difficulty: 4,
    },
    {
      id: "daa-xb-q29",
      question: "Bellman–Ford relaxes every edge how many times to guarantee correct shortest paths?",
      options: ["V", "V − 1", "E", "log V"],
      answerIndex: 1,
      explanation: "A shortest path has at most V − 1 edges, and each full pass extends every path by one more edge.",
      topicId: "daa-u3-c1-t3",
      difficulty: 2,
    },
    {
      id: "daa-xb-q30",
      question: "Bellman–Ford reports a negative-weight cycle when:",
      options: [
        "any distance becomes negative",
        "a V-th relaxation pass still improves some distance",
        "the graph is undirected",
        "Dijkstra gives a different answer",
      ],
      answerIndex: 1,
      explanation: "After V − 1 passes all distances are final unless a negative cycle allows further improvement, which the V-th pass detects.",
      topicId: "daa-u3-c1-t3",
      difficulty: 4,
    },
    {
      id: "daa-xb-q31",
      question: "The time and space complexity of Floyd–Warshall are:",
      options: [
        "Θ(V²) time, Θ(V) space",
        "Θ(V³) time, Θ(V²) space",
        "Θ(VE) time, Θ(V) space",
        "Θ(V³) time, Θ(V³) space",
      ],
      answerIndex: 1,
      explanation: "Three nested loops over V vertices give Θ(V³) time, and the distance matrix holds V² entries.",
      topicId: "daa-u3-c1-t3",
      difficulty: 2,
    },
    {
      id: "daa-xb-q32",
      question: "Backtracking is best described as:",
      options: [
        "breadth-first search using a queue",
        "depth-first search of the state-space tree with feasibility pruning",
        "greedy selection after sorting",
        "bottom-up dynamic programming",
      ],
      answerIndex: 1,
      explanation: "Backtracking extends partial solutions depth-first and retreats as soon as a feasibility (bounding) test fails.",
      topicId: "daa-u4-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-xb-q33",
      question: "The 4-Queens problem has how many distinct solutions?",
      options: ["1", "2", "4", "92"],
      answerIndex: 1,
      explanation: "The two solutions are (2,4,1,3) and (3,1,4,2); the 8-Queens problem has 92.",
      topicId: "daa-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q34",
      question: "Placing a queen at column c in row i is rejected (given an earlier queen at row r, column pc) when:",
      options: [
        "c = pc only",
        "|c − pc| = |i − r| only",
        "c = pc OR |c − pc| = |i − r|",
        "c + pc = i + r only",
      ],
      answerIndex: 2,
      explanation: "Two queens attack if they share a column (c = pc) or a diagonal (|c − pc| = |i − r|); both must be tested.",
      topicId: "daa-u4-c1-t1",
      difficulty: 4,
    },
    {
      id: "daa-xb-q35",
      question: "In graph m-colouring by backtracking, a colour is assigned to a vertex only if:",
      options: [
        "it is the lowest-numbered colour available",
        "no adjacent vertex already uses that colour",
        "the vertex has the highest degree",
        "fewer than m colours have been used so far",
      ],
      answerIndex: 1,
      explanation: "The feasibility test is simply that no neighbour already carries the chosen colour; otherwise the search backtracks.",
      topicId: "daa-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "daa-xb-q36",
      question: "Branch and bound differs from backtracking mainly because it:",
      options: [
        "uses recursion",
        "uses a bounding function to prune while solving optimisation problems",
        "never prunes any node",
        "works only on trees",
      ],
      answerIndex: 1,
      explanation: "Branch and bound is backtracking for optimisation: each node is bounded, and nodes that cannot beat the incumbent are killed.",
      topicId: "daa-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-xb-q37",
      question: "In branch and bound for a minimisation problem, a live node is killed when its:",
      options: [
        "lower bound ≥ the best solution cost found so far",
        "upper bound ≤ 0",
        "cost is negative",
        "depth exceeds n",
      ],
      answerIndex: 0,
      explanation: "If a node's optimistic lower bound already meets or exceeds the incumbent cost, exploring it cannot improve the answer.",
      topicId: "daa-u4-c1-t2",
      difficulty: 4,
    },
    {
      id: "daa-xb-q38",
      question: "The initial lower bound for TSP via the reduced cost matrix is obtained by:",
      options: [
        "adding all edge weights",
        "subtracting the row minima, then the column minima",
        "multiplying the diagonal entries",
        "taking the maximum edge weight",
      ],
      answerIndex: 1,
      explanation: "Reducing each row by its minimum then each column by its minimum guarantees a zero in every row/column; the total subtracted is the root lower bound.",
      topicId: "daa-u4-c1-t2",
      difficulty: 4,
    },
    {
      id: "daa-xb-q39",
      question: "A problem belongs to the class NP if it can be:",
      options: [
        "solved in polynomial time",
        "verified in polynomial time given a certificate",
        "solved in nondeterministic exponential time",
        "never solved by any algorithm",
      ],
      answerIndex: 1,
      explanation: "NP (nondeterministic polynomial) means a proposed YES-certificate can be checked in polynomial time — not that the problem is 'non-polynomial'.",
      topicId: "daa-u4-c1-t3",
      difficulty: 2,
    },
    {
      id: "daa-xb-q40",
      question: "To prove that a problem X is NP-complete, you must show X ∈ NP and:",
      options: [
        "reduce X to a known NP-complete problem",
        "reduce a known NP-complete problem to X in polynomial time",
        "prove X has no algorithm",
        "prove X ∈ P",
      ],
      answerIndex: 1,
      explanation: "Hardness flows FROM a known NP-complete problem TO X; reducing X to a hard problem is the wrong direction and only shows membership arguments.",
      topicId: "daa-u4-c1-t3",
      difficulty: 3,
    },
  ],

  flashcards: [
    { id: "daa-xb-fc1", front: "In the Master theorem, what is f(n) compared against?", back: "The watershed n^(log_b a). Case 1: f smaller → Θ(n^log_b a). Case 2: f equal → Θ(n^log_b a · log n). Case 3: f larger (+ regularity) → Θ(f(n)).", topicId: "daa-u1-c1-t1" },
    { id: "daa-xb-fc2", front: "Master theorem case 2 result?", back: "When f(n) = Θ(n^log_b a), the answer is Θ(n^log_b a · log n) — e.g. merge sort 2T(n/2)+n → Θ(n log n).", topicId: "daa-u1-c1-t1" },
    { id: "daa-xb-fc3", front: "Extra condition required for Master theorem case 3?", back: "The regularity condition a·f(n/b) ≤ c·f(n) for some c < 1 and all large n.", topicId: "daa-u1-c1-t1" },
    { id: "daa-xb-fc4", front: "When does the Master theorem NOT apply?", back: "When f(n) is not polynomially comparable to n^log_b a (e.g. they differ by only a log factor) or when a < 1 — fall back to recursion tree / substitution.", topicId: "daa-u1-c1-t1" },
    { id: "daa-xb-fc5", front: "Strassen's complexity and recurrence?", back: "T(n) = 7T(n/2) + Θ(n²) = Θ(n^log₂7) ≈ Θ(n^2.81) — 7 products instead of 8.", topicId: "daa-u1-c1-t2" },
    { id: "daa-xb-fc6", front: "Karatsuba integer-multiplication complexity?", back: "3 multiplications instead of 4: T(n) = 3T(n/2) + Θ(n) = Θ(n^log₂3) ≈ Θ(n^1.585).", topicId: "daa-u1-c1-t2" },
    { id: "daa-xb-fc7", front: "Comparisons used by divide-and-conquer max-min?", back: "⌈3n/2⌉ − 2, versus 2n − 2 for the naive scan.", topicId: "daa-u1-c1-t2" },
    { id: "daa-xb-fc8", front: "Time complexity of the closest-pair-of-points D&C algorithm?", back: "Θ(n log n); after presorting, the strip check compares each point with at most 7 neighbours in y-order.", topicId: "daa-u1-c1-t2" },
    { id: "daa-xb-fc9", front: "Greedy-choice property?", back: "A globally optimal solution can be built from locally optimal choices; proven with an exchange argument.", topicId: "daa-u2-c1-t1" },
    { id: "daa-xb-fc10", front: "Greedy rule for the fractional knapsack?", back: "Sort by value/weight descending; take whole items then a fraction of the next. O(n log n) and provably optimal.", topicId: "daa-u2-c1-t1" },
    { id: "daa-xb-fc11", front: "Placement rule in job sequencing with deadlines?", back: "Sort jobs by profit descending; place each in the latest free slot ≤ its deadline.", topicId: "daa-u2-c1-t1" },
    { id: "daa-xb-fc12", front: "Counterexample where greedy fails 0/1 knapsack?", back: "W=50, w={10,20,30}, v={60,100,120}: ratio greedy gets 160, but the optimum is 220 (items {20,30}).", topicId: "daa-u2-c1-t1" },
    { id: "daa-xb-fc13", front: "Huffman coding greedy step and cost?", back: "Repeatedly merge the two lowest-frequency nodes (min-heap); cost = Σ freqᵢ × depthᵢ (weighted path length).", topicId: "daa-u2-c1-t2" },
    { id: "daa-xb-fc14", front: "The cut property (MST)?", back: "For any cut of the graph, the minimum-weight crossing edge belongs to some MST — the correctness basis of Prim and Kruskal.", topicId: "daa-u2-c1-t2" },
    { id: "daa-xb-fc15", front: "Time complexity of Kruskal vs Prim?", back: "Kruskal O(E log E) with union-find; Prim O(E log V) with a binary heap.", topicId: "daa-u2-c1-t2" },
    { id: "daa-xb-fc16", front: "Why does Dijkstra fail with negative edges?", back: "It permanently finalises the nearest vertex; a later negative edge cannot reopen an already-settled vertex, so distances can be wrong.", topicId: "daa-u2-c1-t2" },
    { id: "daa-xb-fc17", front: "Two properties a problem needs for dynamic programming?", back: "Optimal substructure and overlapping subproblems.", topicId: "daa-u3-c1-t1" },
    { id: "daa-xb-fc18", front: "Memoisation vs tabulation?", back: "Top-down memoisation caches recursive results and computes only reachable states; bottom-up tabulation fills the whole table iteratively with no recursion overhead.", topicId: "daa-u3-c1-t1" },
    { id: "daa-xb-fc19", front: "0/1 knapsack DP recurrence?", back: "K[i][w] = max(K[i−1][w], vᵢ + K[i−1][w−wᵢ]) if wᵢ ≤ w, else K[i−1][w]. Time O(nW).", topicId: "daa-u3-c1-t1" },
    { id: "daa-xb-fc20", front: "Why is 0/1 knapsack O(nW) called pseudo-polynomial?", back: "W's magnitude is exponential in its bit-length, so O(nW) is not polynomial in the input SIZE.", topicId: "daa-u3-c1-t1" },
    { id: "daa-xb-fc21", front: "LCS recurrence?", back: "If aᵢ = bⱼ then c[i][j] = c[i−1][j−1] + 1, else max(c[i−1][j], c[i][j−1]). Time O(mn).", topicId: "daa-u3-c1-t2" },
    { id: "daa-xb-fc22", front: "How does edit distance relate to LCS?", back: "Same DP family; edit distance adds insert/delete/replace unit costs. With only insert/delete, edit(A,B) = |A|+|B| − 2·|LCS(A,B)|.", topicId: "daa-u3-c1-t2" },
    { id: "daa-xb-fc23", front: "Matrix-chain-multiplication recurrence?", back: "m[i][j] = min over k of m[i][k] + m[k+1][j] + p_{i−1}·p_k·p_j; fill by increasing chain length; Θ(n³).", topicId: "daa-u3-c1-t2" },
    { id: "daa-xb-fc24", front: "Floyd–Warshall update and complexity?", back: "d[i][j] = min(d[i][j], d[i][k] + d[k][j]) with k outermost; Θ(V³) time, Θ(V²) space, all-pairs, handles negative edges (not negative cycles).", topicId: "daa-u3-c1-t3" },
    { id: "daa-xb-fc25", front: "Bellman–Ford: passes and complexity?", back: "Relax all edges V−1 times, O(VE); a V-th improving pass signals a reachable negative-weight cycle.", topicId: "daa-u3-c1-t3" },
    { id: "daa-xb-fc26", front: "Dijkstra vs Bellman–Ford vs Floyd–Warshall?", back: "Dijkstra: 1-source, non-negative, O(E log V). Bellman–Ford: 1-source, negatives + detection, O(VE). Floyd–Warshall: all-pairs, O(V³).", topicId: "daa-u3-c1-t3" },
    { id: "daa-xb-fc27", front: "What is backtracking?", back: "A systematic DFS of the state-space tree that extends partial solutions and retreats whenever a feasibility/bounding test fails.", topicId: "daa-u4-c1-t1" },
    { id: "daa-xb-fc28", front: "N-Queens safety condition?", back: "No two queens share a column (cᵢ ≠ cⱼ) or a diagonal (|cᵢ − cⱼ| ≠ |i − j|).", topicId: "daa-u4-c1-t1" },
    { id: "daa-xb-fc29", front: "Two pruning bounds in subset-sum backtracking?", back: "Prune if partial sum > target, or if partial sum + sum of remaining elements < target.", topicId: "daa-u4-c1-t1" },
    { id: "daa-xb-fc30", front: "Branch and bound vs backtracking?", back: "Backtracking: feasibility pruning for any/all solutions. B&B: bound-based pruning for OPTIMAL solutions, using LC (best-first) or FIFO node selection.", topicId: "daa-u4-c1-t2" },
    { id: "daa-xb-fc31", front: "What defines the class NP?", back: "Decision problems whose YES-instances are verifiable in polynomial time given a certificate (nondeterministic polynomial) — not 'non-polynomial'.", topicId: "daa-u4-c1-t3" },
    { id: "daa-xb-fc32", front: "NP-complete vs NP-hard?", back: "NP-hard: every NP problem reduces to it. NP-complete: NP-hard AND in NP. Optimisation-TSP is NP-hard; decision-TSP is NP-complete.", topicId: "daa-u4-c1-t3" },
    { id: "daa-xb-fc33", front: "If one NP-complete problem is in P, what follows?", back: "Then P = NP: a polynomial algorithm for it composes with the polynomial reductions to solve every problem in NP.", topicId: "daa-u4-c1-t3" },
  ],

  pyqs: [
    {
      id: "daa-xb-p1",
      question: "Define time and space complexity. Explain the asymptotic notations Big-O, Big-Ω and Big-Θ with one example each.",
      years: [2016, 2018, 2021],
      marks: 5,
      unitNumber: 1,
      topicId: "daa-u1-c1-t1",
      important: true,
      hint: "O = upper bound, Ω = lower bound, Θ = tight bound; use f(n)=3n²+2n → Θ(n²) as the running example.",
    },
    {
      id: "daa-xb-p2",
      question: "Solve the recurrence T(n) = T(n−1) + n, with T(1) = 1, using the substitution method.",
      years: [2017, 2020],
      marks: 5,
      unitNumber: 1,
      topicId: "daa-u1-c1-t1",
      important: false,
      hint: "Unrolling gives 1 + 2 + … + n = n(n+1)/2 = Θ(n²).",
    },
    {
      id: "daa-xb-p3",
      question: "Explain the divide-and-conquer approach for finding the maximum and minimum of n elements. Derive the number of comparisons and compare it with the straightforward method.",
      years: [2018, 2019, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "daa-u1-c1-t2",
      important: true,
      hint: "T(n) = 2T(n/2) + 2 → ⌈3n/2⌉ − 2 comparisons vs 2n − 2 for the naive scan.",
    },
    {
      id: "daa-xb-p4",
      question: "Write the merge-sort algorithm and analyse its time complexity using its recurrence relation. Illustrate with an example.",
      years: [2016, 2019, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "daa-u1-c1-t2",
      important: true,
      hint: "T(n) = 2T(n/2) + Θ(n) → Θ(n log n) by the Master theorem (case 2).",
    },
    {
      id: "daa-xb-p5",
      question: "What is the greedy method? Explain its general control abstraction and state the greedy-choice and optimal-substructure properties.",
      years: [2017, 2020, 2022],
      marks: 5,
      unitNumber: 2,
      topicId: "daa-u2-c1-t1",
      important: false,
      hint: "Locally optimal, never reconsidered; works only when both properties can be proven by an exchange argument.",
    },
    {
      id: "daa-xb-p6",
      question: "Explain job sequencing with deadlines. Solve for n = 4 jobs with profits (100, 10, 15, 27) and deadlines (2, 1, 2, 1).",
      years: [2018, 2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "daa-u2-c1-t1",
      important: true,
      hint: "Sort by profit; schedule J1 in slot 2 and J4 in slot 1 → maximum profit 127.",
    },
    {
      id: "daa-xb-p7",
      question: "Construct a minimum spanning tree for the given weighted graph using Kruskal's algorithm. State its time complexity and the cut-property justification.",
      years: [2016, 2019, 2022, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "daa-u2-c1-t2",
      important: true,
      hint: "Sort edges, add the lightest that doesn't form a cycle (union-find); O(E log E); an MST has V−1 edges.",
    },
    {
      id: "daa-xb-p8",
      question: "Explain Dijkstra's single-source shortest-path algorithm with an example. Why does it fail on graphs with negative-weight edges?",
      years: [2017, 2020, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "daa-u2-c1-t2",
      important: true,
      hint: "Greedily settle the nearest unvisited vertex; a later negative edge could improve a settled distance, so use Bellman–Ford instead.",
    },
    {
      id: "daa-xb-p9",
      question: "Differentiate dynamic programming from divide-and-conquer and from the greedy method (any two points each).",
      years: [2018, 2021],
      marks: 2,
      unitNumber: 3,
      topicId: "daa-u3-c1-t1",
      important: true,
      hint: "DP has overlapping subproblems (D&C does not) and may revisit choices (greedy never does).",
    },
    {
      id: "daa-xb-p10",
      question: "Solve the 0/1 knapsack problem for n = 4, W = 7, weights w = (1, 3, 4, 5), values v = (1, 4, 5, 7) using dynamic programming. Show the table and the selected items.",
      years: [2017, 2019, 2022, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t1",
      important: true,
      hint: "Optimal value 9 using items with weights {3, 4} (values 4 + 5); traceback where a cell differs from the row above.",
    },
    {
      id: "daa-xb-p11",
      question: "Find the longest common subsequence of X = 'ABCBDAB' and Y = 'BDCAB' using dynamic programming. Show the table and reconstruct the LCS.",
      years: [2016, 2018, 2021, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t2",
      important: true,
      hint: "LCS length is 4 (e.g. 'BCAB'); reconstruct by following diagonal moves on matches.",
    },
    {
      id: "daa-xb-p12",
      question: "Explain matrix-chain multiplication as a dynamic-programming problem. Find the optimal parenthesisation for matrices with dimensions p = (1, 2, 3, 4).",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 3,
      topicId: "daa-u3-c1-t2",
      important: true,
      hint: "Fill m[i][j] by chain length; optimum is 18 multiplications with (A₁(A₂A₃)).",
    },
    {
      id: "daa-xb-p13",
      question: "Explain the Floyd–Warshall algorithm and apply it to the given 4-vertex weighted digraph, showing the distance matrix after each value of k.",
      years: [2017, 2020, 2023, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t3",
      important: true,
      hint: "Show D⁰..D⁴; update d[i][j] = min(d[i][j], d[i][k] + d[k][j]) with k as the outer stage.",
    },
    {
      id: "daa-xb-p14",
      question: "Explain the Bellman–Ford algorithm. How does it detect a negative-weight cycle? State its time complexity.",
      years: [2018, 2021, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "daa-u3-c1-t3",
      important: true,
      hint: "Relax all edges V−1 times (O(VE)); if a V-th pass still relaxes an edge, a reachable negative cycle exists.",
    },
    {
      id: "daa-xb-p15",
      question: "Explain the backtracking method. Solve the 4-Queens problem, draw its state-space tree with pruned branches, and give all solutions.",
      years: [2016, 2019, 2022],
      marks: 7,
      unitNumber: 4,
      topicId: "daa-u4-c1-t1",
      important: true,
      hint: "Solutions (2,4,1,3) and (3,1,4,2); cross out nodes violating the column/diagonal test.",
    },
    {
      id: "daa-xb-p16",
      question: "Explain the graph-colouring problem using backtracking and define the chromatic number of a graph.",
      years: [2017, 2020],
      marks: 5,
      unitNumber: 4,
      topicId: "daa-u4-c1-t1",
      important: false,
      hint: "Assign colours vertex by vertex, testing adjacency; chromatic number = minimum m for a proper colouring.",
    },
    {
      id: "daa-xb-p17",
      question: "Explain the sum-of-subsets problem. Draw the state-space tree for the set w = {3, 5, 6, 7} with target = 15 and mark the pruned branches.",
      years: [2018, 2021, 2023],
      marks: 7,
      unitNumber: 4,
      topicId: "daa-u4-c1-t1",
      important: true,
      hint: "Prune when partial > target or partial + remaining < target; the solution subset is {3, 5, 7}.",
    },
    {
      id: "daa-xb-p18",
      question: "Explain the branch-and-bound technique and solve the travelling-salesman problem for the given cost matrix using the reduced-cost-matrix (LC) method.",
      years: [2019, 2022, 2024],
      marks: 10,
      unitNumber: 4,
      topicId: "daa-u4-c1-t2",
      important: true,
      hint: "Reduce rows then columns for the root lower bound; branch on include/exclude edges and re-reduce, killing nodes above the incumbent.",
    },
    {
      id: "daa-xb-p19",
      question: "Define the classes P, NP, NP-hard and NP-complete with a Venn diagram. Give three examples of NP-complete problems.",
      years: [2016, 2018, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "daa-u4-c1-t3",
      important: true,
      hint: "P ⊆ NP; NP-complete = NP ∩ NP-hard; examples: SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum.",
    },
    {
      id: "daa-xb-p20",
      question: "State Cook's theorem and explain polynomial-time reduction with an example.",
      years: [2019, 2021, 2023],
      marks: 5,
      unitNumber: 4,
      topicId: "daa-u4-c1-t3",
      important: false,
      hint: "Cook–Levin: SAT is NP-complete (the first). A ≤ₚ B means an instance of A is transformed to one of B in poly time preserving the answer.",
    },
  ],

  snippets: [
    {
      id: "daa-xb-cs1",
      title: "Merge Sort (divide & conquer)",
      language: "cpp",
      code: `#include <vector>
using namespace std;

void merge(vector<int>& a, int l, int m, int r) {
    vector<int> tmp;
    int i = l, j = m + 1;
    while (i <= m && j <= r)
        tmp.push_back(a[i] <= a[j] ? a[i++] : a[j++]);
    while (i <= m) tmp.push_back(a[i++]);
    while (j <= r) tmp.push_back(a[j++]);
    for (int k = 0; k < (int)tmp.size(); ++k)
        a[l + k] = tmp[k];
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int m = l + (r - l) / 2;
    mergeSort(a, l, m);
    mergeSort(a, m + 1, r);
    merge(a, l, m, r);
}`,
      explanation: "Classic D&C sort. Splitting in half and merging in linear time gives T(n) = 2T(n/2) + Θ(n) = Θ(n log n) by the Master theorem (case 2). Merge sort is stable and worst-case optimal.",
      topicId: "daa-u1-c1-t1",
    },
    {
      id: "daa-xb-cs2",
      title: "Recursive Binary Search",
      language: "pseudocode",
      code: `BINARY-SEARCH(A, lo, hi, key):
    if lo > hi:
        return -1                       // not present
    mid = lo + (hi - lo) / 2
    if A[mid] == key:
        return mid
    else if key < A[mid]:
        return BINARY-SEARCH(A, lo, mid - 1, key)
    else:
        return BINARY-SEARCH(A, mid + 1, hi, key)`,
      explanation: "Each call halves the search interval, giving T(n) = T(n/2) + Θ(1) = Θ(log n). Requires a sorted array; note mid = lo + (hi-lo)/2 avoids integer overflow.",
      topicId: "daa-u1-c1-t1",
    },
    {
      id: "daa-xb-cs3",
      title: "Max-Min by Divide & Conquer",
      language: "cpp",
      code: `#include <vector>
#include <algorithm>
using namespace std;

pair<int,int> maxMin(const vector<int>& a, int l, int r) {
    if (l == r) return {a[l], a[l]};                 // 1 element
    if (r == l + 1)                                  // 2 elements: 1 comparison
        return {max(a[l], a[r]), min(a[l], a[r])};
    int m = (l + r) / 2;
    pair<int,int> left  = maxMin(a, l, m);
    pair<int,int> right = maxMin(a, m + 1, r);
    return {max(left.first, right.first),
            min(left.second, right.second)};
}`,
      explanation: "Splitting and combining with 2 comparisons per merge gives T(n) = 2T(n/2) + 2 → about ⌈3n/2⌉ − 2 comparisons, beating the 2n − 2 of the naive linear scan.",
      topicId: "daa-u1-c1-t2",
    },
    {
      id: "daa-xb-cs4",
      title: "Fractional Knapsack (greedy)",
      language: "cpp",
      code: `#include <vector>
#include <algorithm>
using namespace std;

// items: {weight, value}
double fractionalKnapsack(vector<pair<int,int>> items, int W) {
    sort(items.begin(), items.end(), [](auto& x, auto& y) {
        return (double)x.second / x.first > (double)y.second / y.first;
    });
    double total = 0.0;
    for (auto& it : items) {
        if (W >= it.first) {              // take the whole item
            W -= it.first;
            total += it.second;
        } else {                          // take a fraction, then stop
            total += it.second * ((double)W / it.first);
            break;
        }
    }
    return total;
}`,
      explanation: "Sorting by value/weight ratio and greedily filling gives O(n log n). Optimal for divisible items via an exchange argument — but NOT for 0/1 knapsack.",
      topicId: "daa-u2-c1-t1",
    },
    {
      id: "daa-xb-cs5",
      title: "Job Sequencing with Deadlines (greedy)",
      language: "java",
      code: `import java.util.*;

class JobSequencing {
    static int schedule(int[] profit, int[] deadline) {
        int n = profit.length;
        Integer[] idx = new Integer[n];
        for (int i = 0; i < n; i++) idx[i] = i;
        Arrays.sort(idx, (a, b) -> profit[b] - profit[a]);   // profit desc

        int maxD = 0;
        for (int d : deadline) maxD = Math.max(maxD, d);
        boolean[] slot = new boolean[maxD + 1];

        int totalProfit = 0;
        for (int i : idx) {
            for (int t = deadline[i]; t >= 1; t--) {         // latest free slot
                if (!slot[t]) {
                    slot[t] = true;
                    totalProfit += profit[i];
                    break;
                }
            }
        }
        return totalProfit;
    }
}`,
      explanation: "Process jobs by decreasing profit and assign each to the latest free slot on/before its deadline. Keeping early slots open lets tight-deadline jobs still fit.",
      topicId: "daa-u2-c1-t1",
    },
    {
      id: "daa-xb-cs6",
      title: "Huffman Coding (min-heap)",
      language: "python",
      code: `import heapq

def huffman_codes(freq):
    # freq: {symbol: weight}
    heap = [[w, [sym, ""]] for sym, w in freq.items()]
    heapq.heapify(heap)
    while len(heap) > 1:
        lo = heapq.heappop(heap)          # two lowest-frequency subtrees
        hi = heapq.heappop(heap)
        for pair in lo[1:]:
            pair[1] = "0" + pair[1]
        for pair in hi[1:]:
            pair[1] = "1" + pair[1]
        heapq.heappush(heap, [lo[0] + hi[0]] + lo[1:] + hi[1:])
    return sorted(heapq.heappop(heap)[1:], key=lambda p: (len(p[1]), p))

# huffman_codes({"a":45,"b":13,"c":12,"d":16,"e":9,"f":5})`,
      explanation: "Repeatedly merging the two lightest subtrees yields an optimal prefix code. Average code length = Σ freq × depth / Σ freq; the most frequent symbol gets the shortest code.",
      topicId: "daa-u2-c1-t2",
    },
    {
      id: "daa-xb-cs7",
      title: "Kruskal's MST with Union-Find",
      language: "cpp",
      code: `#include <vector>
#include <array>
#include <algorithm>
using namespace std;

struct DSU {
    vector<int> p, r;
    DSU(int n): p(n), r(n, 0) { for (int i = 0; i < n; i++) p[i] = i; }
    int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }
    bool unite(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;              // would form a cycle
        if (r[a] < r[b]) swap(a, b);
        p[b] = a;
        if (r[a] == r[b]) r[a]++;
        return true;
    }
};

// edges: {weight, u, v}
int kruskalMST(int n, vector<array<int,3>> edges) {
    sort(edges.begin(), edges.end());
    DSU dsu(n);
    int cost = 0;
    for (auto& e : edges)
        if (dsu.unite(e[1], e[2])) cost += e[0];
    return cost;
}`,
      explanation: "Sort edges ascending and add each edge that joins two different components (union-find with path compression + union by rank). O(E log E), justified by the cut property.",
      topicId: "daa-u2-c1-t2",
    },
    {
      id: "daa-xb-cs8",
      title: "Dijkstra's Shortest Path (min-heap)",
      language: "python",
      code: `import heapq

def dijkstra(graph, src):
    # graph: {u: [(v, w), ...]} with non-negative weights
    dist = {u: float("inf") for u in graph}
    dist[src] = 0
    pq = [(0, src)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue                    # stale entry
        for v, w in graph[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
      explanation: "Greedily settles the closest unvisited vertex using a priority queue: O(E log V). Correct only for non-negative weights; negative edges require Bellman–Ford.",
      topicId: "daa-u2-c1-t2",
    },
    {
      id: "daa-xb-cs9",
      title: "0/1 Knapsack (2D tabulation)",
      language: "java",
      code: `class Knapsack {
    static int knapsack(int[] w, int[] v, int W) {
        int n = w.length;
        int[][] K = new int[n + 1][W + 1];
        for (int i = 1; i <= n; i++) {
            for (int cap = 0; cap <= W; cap++) {
                K[i][cap] = K[i - 1][cap];                 // skip item i
                if (w[i - 1] <= cap)                        // or take it
                    K[i][cap] = Math.max(K[i][cap],
                            v[i - 1] + K[i - 1][cap - w[i - 1]]);
            }
        }
        return K[n][W];
    }
}`,
      explanation: "Each cell chooses the better of skipping or taking item i. Runs in O(nW) time — pseudo-polynomial, since W is exponential in its bit-length. Traceback recovers chosen items.",
      topicId: "daa-u3-c1-t1",
    },
    {
      id: "daa-xb-cs10",
      title: "Matrix Chain Multiplication (DP)",
      language: "cpp",
      code: `#include <vector>
#include <climits>
using namespace std;

// p has length n+1; matrix Ai is p[i-1] x p[i]
int matrixChain(const vector<int>& p) {
    int n = (int)p.size() - 1;
    vector<vector<int>> m(n + 1, vector<int>(n + 1, 0));
    for (int len = 2; len <= n; ++len) {          // by chain length
        for (int i = 1; i + len - 1 <= n; ++i) {
            int j = i + len - 1;
            m[i][j] = INT_MAX;
            for (int k = i; k < j; ++k) {           // try every split
                int cost = m[i][k] + m[k + 1][j]
                         + p[i - 1] * p[k] * p[j];
                if (cost < m[i][j]) m[i][j] = cost;
            }
        }
    }
    return m[1][n];
}`,
      explanation: "Fills the cost table by increasing chain length so every subchain is ready. Θ(n³) time, Θ(n²) space; store the argmin k in a separate s-table to recover the parenthesisation.",
      topicId: "daa-u3-c1-t2",
    },
    {
      id: "daa-xb-cs11",
      title: "Floyd–Warshall All-Pairs Shortest Paths",
      language: "cpp",
      code: `#include <vector>
using namespace std;

const int INF = 1000000000;

// d[i][j] = edge weight or INF; d[i][i] = 0
void floydWarshall(vector<vector<int>>& d) {
    int V = (int)d.size();
    for (int k = 0; k < V; ++k)                    // k MUST be outermost
        for (int i = 0; i < V; ++i)
            for (int j = 0; j < V; ++j)
                if (d[i][k] < INF && d[k][j] < INF
                        && d[i][k] + d[k][j] < d[i][j])
                    d[i][j] = d[i][k] + d[k][j];
}`,
      explanation: "The k loop is the DP stage: after iteration k, d[i][j] uses only intermediate vertices ≤ k. Θ(V³) time, Θ(V²) space; the INF guard prevents overflow on unreachable pairs.",
      topicId: "daa-u3-c1-t3",
    },
    {
      id: "daa-xb-cs12",
      title: "Subset Sum by Backtracking",
      language: "pseudocode",
      code: `// w sorted ascending; 'remaining' = sum of w[i..n]
SUBSET-SUM(i, partial, remaining):
    if partial == target:
        report current subset
        return
    if i > n:
        return

    // include w[i] only if it cannot overshoot the target
    if partial + w[i] <= target:
        mark w[i] chosen
        SUBSET-SUM(i + 1, partial + w[i], remaining - w[i])
        unmark w[i]                              // backtrack

    // exclude w[i] only if the rest can still reach the target
    if partial + (remaining - w[i]) >= target:
        SUBSET-SUM(i + 1, partial, remaining - w[i])`,
      explanation: "Two bounding tests keep the state-space tree small: the upper bound (partial + w[i] ≤ target) and the optimistic lower bound (partial + remaining ≥ target). Both are needed for effective pruning.",
      topicId: "daa-u4-c1-t1",
    },
  ],

  formulas: [
    {
      id: "daa-xb-f1",
      title: "Karatsuba Multiplication",
      expression: "T(n) = 3T(n/2) + Θ(n) ⇒ Θ(n^log₂3) ≈ Θ(n^1.585)",
      description: "Three half-size multiplications instead of four lower the exponent below the schoolbook n² for large integers.",
      unitNumber: 1,
      tags: ["divide-conquer", "complexity"],
    },
    {
      id: "daa-xb-f2",
      title: "Quicksort Complexity",
      expression: "Average Θ(n log n); Worst Θ(n²) on already-sorted input with a poor pivot",
      description: "Randomised or median-of-three pivoting makes the worst case unlikely; recurrence T(n) = T(k) + T(n−k−1) + Θ(n).",
      unitNumber: 1,
      tags: ["divide-conquer", "sorting"],
    },
    {
      id: "daa-xb-f3",
      title: "Arithmetic-Series Recurrence",
      expression: "T(n) = T(n−1) + n = n(n+1)/2 = Θ(n²)",
      description: "The canonical linear-decrease recurrence (e.g. naive selection); solved by unrolling into an arithmetic series.",
      unitNumber: 1,
      tags: ["recurrence", "numerical"],
    },
    {
      id: "daa-xb-f4",
      title: "MST Edge Count",
      expression: "|E_MST| = |V| − 1",
      description: "A spanning tree of a connected graph on V vertices always has exactly V − 1 edges and no cycle.",
      unitNumber: 2,
      tags: ["greedy", "graphs", "mst"],
    },
    {
      id: "daa-xb-f5",
      title: "Huffman Average Code Length",
      expression: "L_avg = (Σ freqᵢ × depthᵢ) / Σ freqᵢ",
      description: "Weighted path length per symbol; minimised by repeatedly merging the two lowest-frequency subtrees.",
      unitNumber: 2,
      tags: ["greedy", "numerical"],
    },
    {
      id: "daa-xb-f6",
      title: "Edit Distance via LCS",
      expression: "edit(A, B) = |A| + |B| − 2 · |LCS(A, B)|   (insert/delete only)",
      description: "With only insertions and deletions, transforming A into B removes the non-common characters of each string.",
      unitNumber: 3,
      tags: ["dp", "strings"],
    },
    {
      id: "daa-xb-f7",
      title: "Bellman–Ford Work",
      expression: "Relax all E edges (V − 1) times ⇒ O(V · E)",
      description: "A shortest path uses at most V − 1 edges; a further improving pass proves a reachable negative-weight cycle.",
      unitNumber: 3,
      tags: ["dp", "graphs"],
    },
    {
      id: "daa-xb-f8",
      title: "NP-Completeness Definition",
      expression: "X ∈ NPC ⇔ X ∈ NP ∧ (∀ Y ∈ NP, Y ≤ₚ X)",
      description: "X is NP-complete iff it is in NP and every NP problem polynomial-time reduces to it; if any X ∈ NPC is in P then P = NP.",
      unitNumber: 4,
      tags: ["complexity", "np"],
    },
  ],
};
