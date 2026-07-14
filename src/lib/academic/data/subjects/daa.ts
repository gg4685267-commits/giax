// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS401 — Design & Analysis of Algorithms (Semester 4).
 * Builds directly on Data Structures: paradigms (D&C, greedy, DP,
 * backtracking, branch & bound) and NP-completeness.
 */
export const daa: Subject = {
  id: "daa",
  code: "CS401",
  name: "Design & Analysis of Algorithms",
  shortName: "DAA",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-cyan-500",
  description:
    "Algorithm design paradigms — divide & conquer, greedy, dynamic programming, backtracking, branch & bound — with rigorous complexity analysis and NP-completeness.",
  tags: ["core", "placement-critical", "numerical-heavy"],
  hasLab: true,
  unitCount: 4,
  topicCount: 10,
  units: [
    {
      id: "daa-u1",
      number: 1,
      title: "Analysis Framework & Divide and Conquer",
      weightage: 25,
      outcomes: [
        "Solve recurrences by substitution, recursion tree and Master theorem",
        "Analyse the canonical divide & conquer algorithms",
      ],
      chapters: [
        {
          id: "daa-u1-c1",
          title: "Recurrences & D&C",
          topics: [
            {
              id: "daa-u1-c1-t1",
              title: "Recurrences & the Master Theorem",
              objectives: [
                "Set up recurrences from recursive code",
                "Apply all three Master-theorem cases and know when it fails",
                "Solve by recursion tree and substitution when Master doesn't apply",
              ],
              prerequisites: ["dsa-u2-c2-t2", "dm-u3-c1-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "T(n) = aT(n/b) + f(n); compare f(n) with n^log_b(a): smaller (case 1) → Θ(n^log_b a); equal (case 2) → Θ(n^log_b a · log n); larger + regularity (case 3) → Θ(f(n)).",
                "Landmarks: binary search T(n)=T(n/2)+1 → Θ(log n); merge sort 2T(n/2)+n → Θ(n log n); Strassen 7T(n/2)+n² → Θ(n^2.81).",
                "Master fails when f(n) is not polynomially comparable (e.g. n/log n) or a < 1 — fall back to recursion trees.",
                "Recursion tree: cost per level × number of levels; substitution: guess then prove by induction (be exact with constants).",
              ],
              commonMistakes: [
                "Computing log_b(a) upside down (log_a b).",
                "Applying case 3 without checking the regularity condition a·f(n/b) ≤ c·f(n).",
              ],
              examTips: [
                "'Solve these 4 recurrences by Master theorem' is a fixed 7-marker — always write a, b, n^log_b a explicitly before concluding.",
                "T(n) = 2T(n/2) + n log n is the classic 'Master fails (case 2 extension)' example — know its Θ(n log² n) answer.",
              ],
            },
            {
              id: "daa-u1-c1-t2",
              title: "Divide & Conquer: Max-Min, Strassen, Closest Pair",
              objectives: [
                "Derive comparison counts for tournament max-min",
                "Explain how Strassen reduces 8 multiplications to 7",
                "Outline the O(n log n) closest-pair scheme",
              ],
              prerequisites: ["daa-u1-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "Max-Min D&C uses ⌈3n/2⌉ − 2 comparisons vs 2n − 2 naive — the standard 'D&C saves constants' example.",
                "Strassen: 7 clever products of matrix halves + additions → T(n) = 7T(n/2) + Θ(n²) = Θ(n^log₂7) ≈ Θ(n^2.81).",
                "Closest pair: sort by x, split, recurse, then check only points within δ of the divider — each against ≤ 7 neighbours in y-order.",
                "Karatsuba (integer multiplication) is the same trick as Strassen: 3 multiplications instead of 4 → Θ(n^1.585).",
              ],
              commonMistakes: [
                "Claiming Strassen is always faster in practice — constants and cache behaviour make it win only for large n.",
                "Forgetting the strip-check step of closest pair, which is what keeps it O(n log n).",
              ],
              examTips: [
                "Strassen questions usually want the recurrence + the exponent, not the seven formulas — state Θ(n^2.81) confidently.",
                "For max-min, show the recurrence T(n) = 2T(n/2) + 2 and its solution — the derivation is the answer.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "daa-u2",
      number: 2,
      title: "Greedy Method",
      weightage: 25,
      outcomes: [
        "Design greedy algorithms and argue exchange-based correctness",
        "Solve knapsack, job sequencing, Huffman, MST and shortest-path instances",
      ],
      chapters: [
        {
          id: "daa-u2-c1",
          title: "Greedy Strategy",
          topics: [
            {
              id: "daa-u2-c1-t1",
              title: "Greedy Fundamentals: Fractional Knapsack & Job Sequencing",
              objectives: [
                "Apply the greedy-choice + optimal-substructure argument",
                "Solve fractional knapsack by value/weight ratio",
                "Sequence unit-time jobs with deadlines for max profit",
              ],
              prerequisites: ["dsa-u4-c2-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Greedy = locally optimal choice, never reconsidered. Works only when the greedy-choice property + optimal substructure can be proven (exchange argument).",
                "Fractional knapsack: sort by value/weight descending, take whole items, then a fraction — O(n log n), provably optimal. 0/1 knapsack is NOT greedy-solvable (that's DP).",
                "Job sequencing: sort by profit descending; place each job in the LATEST free slot ≤ its deadline.",
                "Activity selection: sort by finish time, take each compatible activity — the textbook exchange-argument proof.",
              ],
              commonMistakes: [
                "Applying the ratio greedy to 0/1 knapsack — the counterexample (it fails) is itself a common exam question.",
                "Placing jobs in the earliest free slot instead of the latest ≤ deadline.",
              ],
              examTips: [
                "Fractional-knapsack numericals: show the ratio table sorted; the greedy trace IS the answer.",
                "Know one explicit counterexample where greedy fails 0/1 knapsack (w = {10, 20, 30}, v = {60, 100, 120}, W = 50).",
              ],
            },
            {
              id: "daa-u2-c1-t2",
              title: "Greedy on Graphs: Huffman, Kruskal, Prim, Dijkstra Revisited",
              objectives: [
                "Justify why the MST cut property makes greedy optimal",
                "Compute Huffman codes and weighted path lengths",
                "Contrast Dijkstra's greedy with Bellman-Ford's DP",
              ],
              prerequisites: ["dsa-u4-c1-t3", "dsa-u3-c2-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Cut property: the minimum edge crossing any cut belongs to SOME MST — the one-line correctness of both Prim and Kruskal.",
                "Kruskal O(E log E) with union-find (path compression + rank ≈ inverse-Ackermann); Prim O(E log V) with a binary heap.",
                "Huffman is greedy on a priority queue: always merge two lightest trees; optimal prefix code, cost = Σ freq × depth.",
                "Dijkstra greedily finalises the nearest vertex — correct only with non-negative weights; Bellman-Ford (next unit's DP) relaxes all edges V−1 times and handles negatives.",
              ],
              commonMistakes: [
                "Merging the wrong pair in Huffman when frequencies tie — any consistent tie-break is fine, but state it.",
                "Quoting Kruskal's complexity as O(V log V) — it is edge-dominated.",
              ],
              examTips: [
                "Huffman numericals: give the merge table, tree, codes AND the average code length — all four parts carry marks.",
                "One-liner for 'why greedy works for MST': cite the cut property explicitly by name.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "daa-u3",
      number: 3,
      title: "Dynamic Programming",
      weightage: 30,
      outcomes: [
        "Formulate recurrences with optimal substructure and overlapping subproblems",
        "Fill and trace back DP tables for the classic problems",
      ],
      chapters: [
        {
          id: "daa-u3-c1",
          title: "DP Classics",
          topics: [
            {
              id: "daa-u3-c1-t1",
              title: "DP Principles & 0/1 Knapsack",
              objectives: [
                "Contrast DP with divide & conquer and greedy",
                "Fill the knapsack table and recover the chosen items",
              ],
              prerequisites: ["daa-u2-c1-t1", "dsa-u2-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "DP = recursion + memory: needs optimal substructure AND overlapping subproblems (D&C has independent subproblems; greedy never revisits).",
                "0/1 knapsack: K[i][w] = max(K[i−1][w], v[i] + K[i−1][w − w[i]]) — skip item i or take it. O(nW) time (pseudo-polynomial).",
                "Item recovery: walk back from K[n][W]; if the value differs from the row above, item i was taken.",
                "Top-down (memoisation) vs bottom-up (tabulation): same asymptotics; tabulation avoids recursion overhead, memoisation computes only needed states.",
              ],
              commonMistakes: [
                "Indexing confusion: row i uses w[i] and v[i] of the i-th item — off-by-one kills whole tables.",
                "Forgetting the w − w[i] ≥ 0 guard before the 'take' branch.",
              ],
              examTips: [
                "Knapsack table questions (n ≤ 5, W ≤ 10) are near-guaranteed 7–10 markers — practise filling and TRACING BACK; the traceback is often where marks hide.",
                "State 'pseudo-polynomial O(nW)' — the phrase itself earns a mark in complexity sub-questions.",
              ],
            },
            {
              id: "daa-u3-c1-t2",
              title: "LCS & Matrix Chain Multiplication",
              objectives: [
                "Fill the LCS table and reconstruct the subsequence",
                "Parenthesise a matrix chain for minimum multiplications",
              ],
              prerequisites: ["daa-u3-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "LCS: c[i][j] = c[i−1][j−1] + 1 if match, else max(c[i−1][j], c[i][j−1]) — O(mn); diagonal arrows on matches reconstruct the string.",
                "LCS underlies diff tools and edit distance (a sibling recurrence with insert/delete/replace costs).",
                "Matrix chain: m[i][j] = min over k of m[i][k] + m[k+1][j] + p_{i−1}·p_k·p_j; fill by increasing CHAIN LENGTH, not row order.",
                "MCM answers two things: the minimum multiplication count AND the optimal parenthesisation (from the s[i][j] split table).",
              ],
              commonMistakes: [
                "Filling MCM row-by-row instead of by chain length — the needed sub-entries don't exist yet.",
                "Reading the LCS LENGTH but failing to reconstruct the actual subsequence when asked.",
              ],
              examTips: [
                "MCM with 4 matrices (p = [5,4,6,2,7] style) is the unit's flagship 10-marker — show m and s tables and the final bracketing.",
                "For LCS, draw arrows in every cell as you fill; reconstruction becomes mechanical.",
              ],
            },
            {
              id: "daa-u3-c1-t3",
              title: "Shortest Paths by DP: Floyd–Warshall & Bellman–Ford",
              objectives: [
                "Run Floyd–Warshall's k-iteration on a distance matrix",
                "Use Bellman–Ford to handle and detect negative cycles",
              ],
              prerequisites: ["daa-u3-c1-t1", "dsa-u4-c1-t3"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "Floyd–Warshall: all-pairs, d[i][j] = min(d[i][j], d[i][k] + d[k][j]) allowing intermediate vertices ≤ k; O(V³), handles negative edges (not negative cycles).",
                "Show the matrix AFTER EACH k — that is the exam format.",
                "Bellman–Ford: single-source, relax every edge V−1 times, O(VE); a V-th improving pass ⇔ negative cycle reachable from the source.",
                "Choose: Dijkstra (non-negative, fast), Bellman–Ford (negatives/detection), Floyd–Warshall (all pairs, dense).",
              ],
              commonMistakes: [
                "Updating the Floyd–Warshall matrix in place but reading stale values from the wrong iteration — use the k-th matrix systematically.",
                "Running Bellman–Ford only once through the edges instead of V−1 passes.",
              ],
              examTips: [
                "A 4-vertex Floyd–Warshall showing D⁰…D⁴ is a rank-1 PYQ — practise the exact matrix-per-k presentation.",
                "State the negative-cycle detection rule for Bellman–Ford; it's a standing 2-mark sub-question.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "daa-u4",
      number: 4,
      title: "Backtracking, Branch & Bound, NP-Completeness",
      weightage: 20,
      outcomes: [
        "Prune state-space trees with bounding functions",
        "Classify problems into P, NP, NP-complete, NP-hard",
      ],
      chapters: [
        {
          id: "daa-u4-c1",
          title: "State-Space Search & Complexity Classes",
          topics: [
            {
              id: "daa-u4-c1-t1",
              title: "Backtracking: N-Queens, Graph Colouring, Subset Sum",
              objectives: [
                "Draw pruned state-space trees for N-Queens and subset sum",
                "Formulate bounding/feasibility functions",
              ],
              prerequisites: ["dsa-u2-c2-t1", "dsa-u4-c1-t2"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "Backtracking = DFS over partial solutions + feasibility pruning: extend, test, and retreat on violation.",
                "N-Queens feasibility: no shared column (|c_i − c_j| ≠ 0) and no shared diagonal (|c_i − c_j| ≠ |i − j|).",
                "4-Queens has solutions (2,4,1,3) and (3,1,4,2) — the standard traced example.",
                "Subset sum prunes when partial sum > target OR partial + remaining < target (both bounds matter).",
                "m-colouring: assign colours vertex by vertex, testing adjacency conflicts; chromatic-number search wraps it in a loop over m.",
              ],
              commonMistakes: [
                "Drawing the FULL tree instead of the pruned one — the pruning is what's being examined.",
                "Missing the second (optimistic) bound in subset sum.",
              ],
              examTips: [
                "4-Queens tree with crosses on pruned nodes is the expected diagram — practise it once a week before exams.",
                "Always state the bounding function BEFORE the tree; it's a named rubric item.",
              ],
            },
            {
              id: "daa-u4-c1-t2",
              title: "Branch & Bound: 0/1 Knapsack & TSP",
              objectives: [
                "Compute bounds and select nodes (LC/FIFO) in a B&B search",
                "Apply row/column reduction for TSP lower bounds",
              ],
              prerequisites: ["daa-u4-c1-t1", "daa-u3-c1-t1"],
              difficulty: 4,
              importance: 3,
              estMinutes: 90,
              notes: [
                "B&B = backtracking for OPTIMISATION: bound each node by the best it could achieve; kill nodes worse than the incumbent.",
                "Knapsack upper bound: fractional-knapsack value of the remaining capacity — greedy provides the bound for the exact search.",
                "TSP reduced-matrix method: subtract row minima then column minima; the subtraction total is the root lower bound; each branching edge re-reduces.",
                "LC (least cost/best first) expands the most promising node; FIFO explores level order — LC usually reaches the optimum with fewer nodes.",
              ],
              commonMistakes: [
                "Confusing which direction the bound must go (upper bound for maximisation, lower for minimisation).",
                "Arithmetic slips in matrix reduction — recheck each row/column has a zero afterwards.",
              ],
              examTips: [
                "TSP reduction numericals are long but mechanical: label every node with its bound and show the kill decisions.",
                "One-line contrast for theory: backtracking finds feasibility, B&B tracks optimality via bounds.",
              ],
            },
            {
              id: "daa-u4-c1-t3",
              title: "P, NP, NP-Complete & NP-Hard",
              objectives: [
                "Define the classes via polynomial-time solvability/verifiability",
                "Explain reductions and Cook–Levin at a syllabus level",
              ],
              prerequisites: ["daa-u1-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 90,
              notes: [
                "P = solvable in polynomial time; NP = VERIFIABLE in polynomial time (given a certificate). P ⊆ NP; equality is the open problem.",
                "NP-complete = in NP AND every NP problem reduces to it (NP-hard). First one: SAT (Cook–Levin); classics: 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum, TSP (decision).",
                "NP-hard = at least as hard as NP-complete but possibly not in NP (e.g. optimisation TSP, halting problem).",
                "Reduction direction: to prove X NP-complete, reduce a KNOWN NP-complete problem TO X (not the other way) — the eternal exam trap.",
                "If any NP-complete problem is in P, then P = NP — the significance statement papers ask for.",
              ],
              commonMistakes: [
                "Reducing X to SAT instead of SAT to X when proving X hard.",
                "Writing 'NP = not polynomial' — NP is NONDETERMINISTIC polynomial (verifiable), a definitional mark-loser.",
              ],
              examTips: [
                "Draw the P ⊆ NP ⊆ NP-hard Venn (with NP-complete at the intersection of NP and NP-hard) — the expected diagram.",
                "Memorise 5 NP-complete problem names; listing them is a recurring 2–3 mark item.",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "daa-f1", title: "Master Theorem", expression: "T(n) = aT(n/b) + f(n) — compare f with n^(log_b a)", description: "Case 1: f smaller → Θ(n^log_b a). Case 2: equal → ×log n. Case 3: f larger (+ regularity) → Θ(f).", unitNumber: 1, tags: ["complexity", "numerical"] },
    { id: "daa-f2", title: "Strassen Exponent", expression: "T(n) = 7T(n/2) + Θ(n²) = Θ(n^2.81)", description: "7 multiplications instead of 8 drops the exponent from 3 to log₂7.", unitNumber: 1, tags: ["divide-conquer"] },
    { id: "daa-f3", title: "Max-Min Comparisons", expression: "⌈3n/2⌉ − 2", description: "Pairwise D&C beats the naive 2n − 2 comparisons.", unitNumber: 1, tags: ["divide-conquer", "numerical"] },
    { id: "daa-f4", title: "0/1 Knapsack Recurrence", expression: "K[i][w] = max(K[i−1][w], v[i] + K[i−1][w−w[i]])", description: "Skip or take item i; O(nW) pseudo-polynomial time.", unitNumber: 3, tags: ["dp", "numerical"] },
    { id: "daa-f5", title: "LCS Recurrence", expression: "c[i][j] = c[i−1][j−1]+1 (match) else max(c[i−1][j], c[i][j−1])", description: "O(mn) table; diagonal moves reconstruct the subsequence.", unitNumber: 3, tags: ["dp"] },
    { id: "daa-f6", title: "Matrix Chain Recurrence", expression: "m[i][j] = min_k { m[i][k] + m[k+1][j] + p_{i−1}p_k p_j }", description: "Fill by increasing chain length; s-table stores the optimal split k.", unitNumber: 3, tags: ["dp", "numerical"] },
    { id: "daa-f7", title: "Floyd–Warshall Update", expression: "d[i][j] = min(d[i][j], d[i][k] + d[k][j])", description: "Triple loop with k outermost; O(V³) all-pairs shortest paths.", unitNumber: 3, tags: ["dp", "graphs"] },
    { id: "daa-f8", title: "N-Queens Diagonal Test", expression: "safe ⇔ |cᵢ − cⱼ| ∉ {0, |i − j|}", description: "Same column or same diagonal invalidates the partial placement.", unitNumber: 4, tags: ["backtracking"] },
  ],
  codeSnippets: [
    {
      id: "daa-cs1",
      title: "0/1 Knapsack (tabulation + traceback)",
      language: "python",
      code: `def knapsack(w, v, W):
    n = len(w)
    K = [[0] * (W + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for cap in range(W + 1):
            K[i][cap] = K[i-1][cap]
            if w[i-1] <= cap:
                K[i][cap] = max(K[i][cap],
                                v[i-1] + K[i-1][cap - w[i-1]])
    # traceback
    items, cap = [], W
    for i in range(n, 0, -1):
        if K[i][cap] != K[i-1][cap]:
            items.append(i - 1)
            cap -= w[i-1]
    return K[n][W], items[::-1]`,
      explanation:
        "The 'differs from the row above' test during traceback is exactly how you recover chosen items in the exam table too.",
      topicId: "daa-u3-c1-t1",
    },
    {
      id: "daa-cs2",
      title: "LCS with reconstruction",
      language: "python",
      code: `def lcs(a, b):
    m, n = len(a), len(b)
    c = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            c[i][j] = (c[i-1][j-1] + 1 if a[i-1] == b[j-1]
                       else max(c[i-1][j], c[i][j-1]))
    out, i, j = [], m, n
    while i and j:
        if a[i-1] == b[j-1]:
            out.append(a[i-1]); i -= 1; j -= 1
        elif c[i-1][j] >= c[i][j-1]:
            i -= 1
        else:
            j -= 1
    return "".join(reversed(out))`,
      explanation:
        "Match → move diagonally and emit; otherwise follow the larger neighbour. The same arrows you draw in the paper table.",
      topicId: "daa-u3-c1-t2",
    },
    {
      id: "daa-cs3",
      title: "N-Queens backtracking",
      language: "python",
      code: `def n_queens(n):
    cols, sols = [], []
    def place(row):
        if row == n:
            sols.append(cols[:]); return
        for c in range(n):
            if all(c != pc and abs(c - pc) != row - r
                   for r, pc in enumerate(cols)):
                cols.append(c)
                place(row + 1)
                cols.pop()          # backtrack
    place(0)
    return sols

print(len(n_queens(8)))  # 92`,
      explanation:
        "The feasibility test is the diagonal formula |cᵢ−cⱼ| ≠ |i−j| plus column distinctness; append/pop is the backtrack itself.",
      topicId: "daa-u4-c1-t1",
    },
    {
      id: "daa-cs4",
      title: "Bellman–Ford with negative-cycle detection",
      language: "python",
      code: `def bellman_ford(V, edges, src):
    INF = float("inf")
    d = [INF] * V; d[src] = 0
    for _ in range(V - 1):                 # V-1 full passes
        for u, v, w in edges:
            if d[u] + w < d[v]:
                d[v] = d[u] + w
    for u, v, w in edges:                  # V-th pass = detector
        if d[u] + w < d[v]:
            return None                    # negative cycle
    return d`,
      explanation:
        "V−1 relaxation rounds suffice for shortest paths; any further improvement proves a reachable negative cycle.",
      topicId: "daa-u3-c1-t3",
    },
  ],
  pyqs: [
    {
      id: "daa-p1",
      question: "State the Master theorem. Solve: (i) T(n)=4T(n/2)+n, (ii) T(n)=2T(n/2)+n log n, (iii) T(n)=3T(n/4)+n², (iv) T(n)=T(n/2)+1.",
      years: [2018, 2019, 2021, 2023, 2024],
      marks: 10,
      unitNumber: 1,
      topicId: "daa-u1-c1-t1",
      important: true,
      hint: "(i) Θ(n²) case 1; (ii) Master inapplicable in basic form → Θ(n log²n); (iii) Θ(n²) case 3; (iv) Θ(log n) case 2.",
    },
    {
      id: "daa-p2",
      question: "Explain Strassen's matrix multiplication. Derive its recurrence and time complexity, comparing with the conventional algorithm.",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "daa-u1-c1-t2",
      important: true,
      hint: "7 products instead of 8: T(n) = 7T(n/2) + Θ(n²) → Θ(n^log₂7) ≈ n^2.81 vs n³.",
    },
    {
      id: "daa-p3",
      question: "Solve the fractional knapsack: W = 15, items (w, v) = (2,10), (3,5), (5,15), (7,7), (1,6), (4,18), (1,3). Show the greedy trace.",
      years: [2018, 2020, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "daa-u2-c1-t1",
      important: true,
      hint: "Sort by v/w: 6, 5, 4.5, 3, 3, 1.67, 1; fill whole items then the fraction of the next.",
    },
    {
      id: "daa-p4",
      question: "Construct the Huffman tree for characters a–f with frequencies 45, 13, 12, 16, 9, 5. Give the codes and average code length.",
      years: [2019, 2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "daa-u2-c1-t2",
      important: true,
      hint: "Merge 5+9, then 12+13, 14+16 … CLRS's exact example; a gets code 0.",
    },
    {
      id: "daa-p5",
      question: "Solve the 0/1 knapsack with n = 4, W = 5, w = (2,3,4,5), v = (3,4,5,6) using dynamic programming. Show the full table and the selected items.",
      years: [2018, 2019, 2022, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t1",
      important: true,
      hint: "Answer 7 with items {1, 2}; traceback where the cell differs from the row above.",
    },
    {
      id: "daa-p6",
      question: "Find the optimal parenthesisation of the matrix chain with dimensions p = (5, 4, 6, 2, 7) using dynamic programming. Show m and s tables.",
      years: [2019, 2021, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t2",
      important: true,
      hint: "Fill by chain length 2, 3, 4; optimal 158 with ((A1(A2A3))A4).",
    },
    {
      id: "daa-p7",
      question: "Apply Floyd–Warshall to the given 4-vertex weighted digraph. Show the distance matrix after each iteration of k.",
      years: [2020, 2022, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "daa-u3-c1-t3",
      important: true,
      hint: "Five matrices D⁰..D⁴; update only via row k and column k each step.",
    },
    {
      id: "daa-p8",
      question: "Explain the 4-Queens problem. Draw its state-space tree showing pruned branches, and give all solutions.",
      years: [2018, 2021, 2023],
      marks: 7,
      unitNumber: 4,
      topicId: "daa-u4-c1-t1",
      important: true,
      hint: "Solutions (2,4,1,3) and (3,1,4,2); crosses on nodes violating column/diagonal tests.",
    },
    {
      id: "daa-p9",
      question: "Define P, NP, NP-complete and NP-hard with a diagram. Why does showing one NP-complete problem in P imply P = NP?",
      years: [2019, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "daa-u4-c1-t3",
      important: true,
      hint: "Every NP problem reduces to the NP-complete one; a poly algorithm for it composes with the reduction.",
    },
  ],
  quizBank: [
    {
      id: "daa-q1",
      question: "T(n) = 9T(n/3) + n solves to:",
      options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(n³)"],
      answerIndex: 2,
      explanation: "n^log₃9 = n²; f(n) = n is polynomially smaller → case 1 → Θ(n²).",
      topicId: "daa-u1-c1-t1",
      difficulty: 3,
    },
    {
      id: "daa-q2",
      question: "Strassen's algorithm multiplies two n×n matrices in:",
      options: ["Θ(n³)", "Θ(n^2.81)", "Θ(n² log n)", "Θ(n^1.58)"],
      answerIndex: 1,
      explanation: "7T(n/2) + Θ(n²) → Θ(n^log₂7) ≈ Θ(n^2.81). (n^1.58 is Karatsuba for integers.)",
      topicId: "daa-u1-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-q3",
      question: "Greedy by value/weight ratio is provably optimal for:",
      options: ["0/1 knapsack", "Fractional knapsack", "Subset sum", "TSP"],
      answerIndex: 1,
      explanation: "Divisibility of items makes the exchange argument work; 0/1 knapsack needs DP.",
      topicId: "daa-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-q4",
      question: "The correctness of Prim's and Kruskal's algorithms rests on:",
      options: ["The pigeonhole principle", "The cut property", "Optimal substructure of DP", "Master theorem"],
      answerIndex: 1,
      explanation: "The lightest edge crossing any cut is safe to add — both algorithms repeatedly apply this.",
      topicId: "daa-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "daa-q5",
      question: "0/1 knapsack DP runs in O(nW). This is called pseudo-polynomial because:",
      options: [
        "It is exponential in the NUMBER OF BITS of W",
        "It only works for small n",
        "W must be prime",
        "It uses recursion",
      ],
      answerIndex: 0,
      explanation: "W's magnitude is exponential in its bit-length, so the bound isn't polynomial in input SIZE.",
      topicId: "daa-u3-c1-t1",
      difficulty: 3,
    },
    {
      id: "daa-q6",
      question: "LCS of 'ABCBDAB' and 'BDCABA' has length:",
      options: ["3", "4", "5", "6"],
      answerIndex: 1,
      explanation: "BCBA (or BDAB) — length 4; the CLRS classic.",
      topicId: "daa-u3-c1-t2",
      difficulty: 3,
    },
    {
      id: "daa-q7",
      question: "Floyd–Warshall's loop order must have:",
      options: ["i outermost", "j outermost", "k (intermediate vertex) outermost", "any order works"],
      answerIndex: 2,
      explanation: "The DP's stage IS k (allowed intermediates); putting it inside breaks the invariant.",
      topicId: "daa-u3-c1-t3",
      difficulty: 3,
    },
    {
      id: "daa-q8",
      question: "Bellman–Ford detects a negative cycle when:",
      options: [
        "Any distance is negative",
        "A V-th relaxation pass still improves some distance",
        "The graph is dense",
        "Dijkstra disagrees with it",
      ],
      answerIndex: 1,
      explanation: "After V−1 passes shortest paths are final — further improvement is only possible around a negative cycle.",
      topicId: "daa-u3-c1-t3",
      difficulty: 2,
    },
    {
      id: "daa-q9",
      question: "Backtracking differs from brute force because it:",
      options: ["Uses randomness", "Prunes partial solutions that cannot succeed", "Always runs in polynomial time", "Requires sorting"],
      answerIndex: 1,
      explanation: "Feasibility checks kill entire subtrees early; worst case can still be exponential.",
      topicId: "daa-u4-c1-t1",
      difficulty: 1,
    },
    {
      id: "daa-q10",
      question: "To prove problem X is NP-complete you must show X ∈ NP and:",
      options: [
        "X reduces to SAT in polynomial time",
        "A known NP-complete problem reduces to X in polynomial time",
        "X has no polynomial algorithm",
        "X is in P",
      ],
      answerIndex: 1,
      explanation: "Hardness flows FROM the known-hard problem TO X. Reducing X to SAT only shows X ∈ NP-easy direction.",
      topicId: "daa-u4-c1-t3",
      difficulty: 3,
    },
  ],
  flashcards: [
    { id: "daa-fc1", front: "Master theorem, three cases", back: "Compare f(n) with n^log_b(a): smaller → Θ(n^log_b a); equal → Θ(n^log_b a · log n); larger (+regularity) → Θ(f(n)).", topicId: "daa-u1-c1-t1" },
    { id: "daa-fc2", front: "DP's two prerequisites", back: "Optimal substructure + overlapping subproblems. (D&C lacks overlap; greedy lacks reconsideration.)", topicId: "daa-u3-c1-t1" },
    { id: "daa-fc3", front: "Greedy-choice property", back: "A locally optimal choice is part of SOME global optimum — proven by an exchange argument.", topicId: "daa-u2-c1-t1" },
    { id: "daa-fc4", front: "Why does greedy fail 0/1 knapsack?", back: "W=50, w={10,20,30}, v={60,100,120}: ratio greedy picks 60+100=160; optimal is 100+120=220.", topicId: "daa-u2-c1-t1" },
    { id: "daa-fc5", front: "Huffman cost formula", back: "Weighted path length Σ freqᵢ × depthᵢ — minimised by always merging the two lightest subtrees.", topicId: "daa-u2-c1-t2" },
    { id: "daa-fc6", front: "MCM fill order", back: "By increasing chain LENGTH l = 2..n; each m[i][j] needs all shorter chains inside it.", topicId: "daa-u3-c1-t2" },
    { id: "daa-fc7", front: "Dijkstra vs Bellman–Ford vs Floyd–Warshall", back: "Dijkstra: 1-source, non-negative, O(E log V). Bellman–Ford: 1-source, negatives + detection, O(VE). Floyd–Warshall: all pairs, O(V³).", topicId: "daa-u3-c1-t3" },
    { id: "daa-fc8", front: "Backtracking vs branch & bound", back: "Backtracking: feasibility pruning for ANY/ALL solutions. B&B: bound-based pruning for OPTIMAL solutions (LC or FIFO order).", topicId: "daa-u4-c1-t2" },
    { id: "daa-fc9", front: "NP in one line", back: "Problems whose YES-instances are VERIFIABLE in polynomial time given a certificate — not 'not polynomial'.", topicId: "daa-u4-c1-t3" },
    { id: "daa-fc10", front: "Five NP-complete classics", back: "SAT/3-SAT, Clique, Vertex Cover, Hamiltonian Cycle, Subset Sum (and decision-TSP).", topicId: "daa-u4-c1-t3" },
  ],
  labs: [
    {
      id: "daa-l1",
      title: "Divide & Conquer Benchmarks",
      objective: "Implement merge sort, quicksort and binary search; validate Master-theorem predictions empirically.",
      tasks: [
        "Instrument comparison counts",
        "Plot counts vs n against c·n log n curves",
        "Trigger quicksort's worst case and explain the plot",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: ["Where does your empirical curve deviate from theory and why?", "How did you generate the quicksort worst case?"],
    },
    {
      id: "daa-l2",
      title: "Greedy Trio",
      objective: "Implement fractional knapsack, job sequencing and Huffman coding.",
      tasks: [
        "Fractional knapsack with ratio sort",
        "Job sequencing with latest-slot placement",
        "Huffman with a min-heap; print codes and average length",
      ],
      difficulty: 3,
      estMinutes: 160,
      vivaFollowUps: ["Show an input where job sequencing's latest-slot rule beats earliest-slot.", "Why must Huffman use a MIN-heap?"],
    },
    {
      id: "daa-l3",
      title: "DP Table Workbench",
      objective: "Implement 0/1 knapsack, LCS and Floyd–Warshall with table printing for exam verification.",
      tasks: [
        "Print the DP table after each row/k-iteration",
        "Implement traceback for knapsack and LCS",
        "Cross-check three textbook instances",
      ],
      difficulty: 4,
      estMinutes: 180,
      vivaFollowUps: ["Walk me through your traceback on the printed table.", "What breaks if Floyd–Warshall's k loop moves innermost? Demonstrate."],
    },
    {
      id: "daa-l4",
      title: "N-Queens & Subset Sum Explorer",
      objective: "Backtracking solvers with node-count instrumentation to show pruning power.",
      tasks: [
        "Count visited nodes with and without pruning",
        "Solve N = 4..10 and tabulate solution counts (4→2, 8→92)",
        "Add the optimistic bound to subset sum and measure the node reduction",
      ],
      difficulty: 4,
      estMinutes: 160,
      vivaFollowUps: ["By what factor did pruning reduce nodes for N = 8?", "State your subset-sum bounds and why both are needed."],
    },
  ],
  viva: [
    { id: "daa-v1", question: "Why is DP not always better than greedy?", answer: "When the greedy-choice property provably holds (MST, fractional knapsack), greedy achieves the same optimum in less time and space; DP's tables would be wasted work." },
    { id: "daa-v2", question: "Memoisation vs tabulation?", answer: "Top-down memoisation caches recursive results and computes only reachable states; bottom-up tabulation fills the whole table iteratively, avoiding recursion overhead." },
    { id: "daa-v3", question: "Is TSP NP-complete?", answer: "The DECISION version ('tour ≤ k?') is NP-complete; the optimisation version is NP-hard (not known to be in NP)." },
    { id: "daa-v4", question: "Why does Dijkstra fail with negative edges but Bellman–Ford doesn't?", answer: "Dijkstra permanently finalises the closest vertex — a later negative edge can't reopen it. Bellman–Ford never finalises early; it re-relaxes all edges V−1 times." },
    { id: "daa-v5", question: "What is an approximation algorithm?", answer: "A polynomial algorithm for an NP-hard problem with a proven bound on how far its answer can be from optimal (e.g. 2-approximation for vertex cover)." },
    { id: "daa-v6", question: "Amortised vs average-case analysis?", answer: "Average-case averages over input distributions; amortised averages a worst-case SEQUENCE of operations (e.g. dynamic array push_back is amortised O(1) with no probability involved)." },
  ],
  roadmap: [
    "daa-u1-c1-t1", "daa-u1-c1-t2",
    "daa-u2-c1-t1", "daa-u2-c1-t2",
    "daa-u3-c1-t1", "daa-u3-c1-t2", "daa-u3-c1-t3",
    "daa-u4-c1-t1", "daa-u4-c1-t2", "daa-u4-c1-t3",
  ],
};
