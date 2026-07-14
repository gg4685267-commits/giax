/**
 * RTU Kota — B.Tech Computer Science & Engineering (AI), II Year / III Semester.
 * Session 2021-22 onwards. Transcribed verbatim from the official syllabus, then
 * augmented with `deepDive` (extra/beyond-syllabus knowledge) and `examTips`
 * (high-yield exam guidance) for each unit.
 *
 * `topics` are the exact syllabus points (checkable in the tracker); `deepDive`
 * and `examTips` are the "deep knowledge" layer requested on top of the syllabus.
 */

export interface RtuUnit {
  n: number;
  title: string;
  hours: number;
  /** Verbatim syllabus points. */
  topics: string[];
  /** Beyond-the-line-item depth to actually master the unit. */
  deepDive: string[];
  examTips: string[];
}

export interface RtuSubject {
  subjectId: string; // maps to catalog id
  code: string;
  name: string;
  credits: number;
  totalHours: number;
  scheme: string; // e.g. "3L+0T+0P"
  marks: string; // e.g. "IA:30, ETE:70"
  hasLab: boolean;
  units: RtuUnit[];
}

export const RTU_SEM3: RtuSubject[] = [
  /* ------------------------- 3CAI4-05 · DSA ------------------------- */
  {
    subjectId: "dsa",
    code: "3CAI4-05",
    name: "Data Structures and Algorithms",
    credits: 3,
    totalHours: 40,
    scheme: "3L+0T+0P",
    marks: "IA:30, ETE:70",
    hasLab: true,
    units: [
      {
        n: 1, title: "Stacks", hours: 8,
        topics: [
          "Basic Stack Operations (push, pop, peek, overflow/underflow)",
          "Representation of a Stack using Static Array and Dynamic Array",
          "Multiple stack implementation using a single array",
          "Applications: Reversing a list",
          "Applications: Factorial calculation",
          "Applications: Infix to Postfix transformation",
          "Applications: Evaluating arithmetic expressions",
          "Applications: Towers of Hanoi",
        ],
        deepDive: [
          "Two stacks in one array grow from both ends toward the middle — overflow only when top1+1 == top2.",
          "Infix→postfix uses an operator stack with precedence + associativity; ^ is right-associative (don't pop equal ^).",
          "Postfix evaluation: first popped operand is the RIGHT operand — matters for − and ÷.",
          "Tower of Hanoi needs exactly 2ⁿ − 1 moves (recurrence M(n)=2M(n−1)+1).",
        ],
        examTips: [
          "Show the 3-column trace (symbol | stack | output) for conversions — that IS the marking scheme.",
          "State overflow/underflow guards explicitly in push/pop code for full marks.",
        ],
      },
      {
        n: 2, title: "Queues & Linked Lists", hours: 10,
        topics: [
          "Basic Queue Operations; representation using array",
          "Implementation of Queue operations using Stack",
          "Applications of Queues — Round Robin algorithm",
          "Circular Queues, Dequeue (double-ended), Priority Queues",
          "Linked Lists: introduction, single linked list, representation in memory",
          "Operations on a singly linked list; reversing a singly linked list",
          "Advantages and disadvantages of a singly linked list",
          "Circular linked list, doubly linked list, header linked list",
        ],
        deepDive: [
          "Circular queue fixes 'false overflow'; full when (rear+1)%N == front (one slot sacrificed).",
          "A queue can be built from two stacks (amortised O(1) dequeue).",
          "Golden rule of linked insertion: wire the new node's next FIRST, then redirect the previous pointer.",
          "Doubly/header lists remove empty-list & head-delete special cases (sentinel trick).",
        ],
        examTips: [
          "Always draw before/after pointer diagrams for list operations (~40% of the marks).",
          "3-pointer iterative reversal (prev, curr, next) is a top PYQ — be able to dry-run it in <2 min.",
        ],
      },
      {
        n: 3, title: "Searching & Sorting", hours: 7,
        topics: [
          "Searching: Sequential (linear) search and Binary search",
          "Sorting basic concepts (stability, in-place, comparison count)",
          "Bubble sort, Insertion sort, Selection sort",
          "Quick sort, Heap sort, Merge sort",
          "Radix sort and Counting sort",
        ],
        deepDive: [
          "Binary search needs sorted data; mid = low + (high−low)/2 avoids overflow; O(log n).",
          "Merge sort Θ(n log n) always + stable (O(n) aux); Quick avg Θ(n log n), worst Θ(n²) on sorted input.",
          "Counting/Radix are non-comparison sorts → beat the Ω(n log n) comparison lower bound for bounded keys.",
          "Selection sort does ≤ n−1 swaps (best when writes are costly) but is not stable.",
        ],
        examTips: [
          "Memorise the best/avg/worst/space/stable table for all sorts — a guaranteed 5-marker.",
          "For trace questions, underline the sorted region after each pass.",
        ],
      },
      {
        n: 4, title: "Trees", hours: 7,
        topics: [
          "Definition and properties of a tree; Binary Tree",
          "Representation of binary trees using arrays and linked lists",
          "Operations on a binary tree; Binary Tree traversals (recursive)",
          "Binary Search Tree (BST)",
          "B-tree, B+ tree, AVL tree, Threaded binary tree",
        ],
        deepDive: [
          "Perfect binary tree of height h has 2^(h+1)−1 nodes; full tree: leaves = internal+1 (n₀=n₂+1).",
          "AVL keeps balance factor ∈ {−1,0,+1}; fix insertions with LL/RR/LR/RL rotations at the lowest unbalanced node.",
          "B/B+ trees keep all leaves at the same level and pack many keys/node → shallow → fewer disk reads (DB indexes).",
          "Threaded trees reuse null links as inorder threads → O(1)-space traversal without recursion/stack.",
        ],
        examTips: [
          "Tree reconstruction from inorder+preorder is a rank-1 PYQ; verify by re-deriving a traversal.",
          "For AVL, name each rotation case (LL/LR/RL/RR) — naming earns marks even if the drawing slips.",
        ],
      },
      {
        n: 5, title: "Graphs & Hashing", hours: 8,
        topics: [
          "Graphs: basic concepts and different representations",
          "Graph traversals: BFS and DFS",
          "Minimum Spanning Tree: Prim's and Kruskal's",
          "Dijkstra's shortest path algorithm",
          "Hashing: hash function, address calculation techniques, common hash functions",
          "Collision resolution: linear probing, quadratic probing, double hashing",
        ],
        deepDive: [
          "BFS (queue) gives fewest-edge paths on unweighted graphs; DFS (stack) → cycle detection, topological sort.",
          "Dijkstra fails with negative edges (a finalised vertex can't be re-relaxed).",
          "Kruskal (edge-driven, union-find) suits sparse graphs; Prim (vertex-driven, heap) suits dense graphs.",
          "Load factor α=n/m; linear probing causes primary clustering; double hashing removes it. Deletion needs tombstones.",
        ],
        examTips: [
          "Format Dijkstra/Prim as an iteration table (rows=iterations, cols=vertices) — the expected answer shape.",
          "'Insert keys into a size-N table with linear/quadratic probing' — show the table after every insert.",
        ],
      },
    ],
  },

  /* ------------------------- 3CAI4-06 · OOP ------------------------- */
  {
    subjectId: "oop",
    code: "3CAI4-06",
    name: "Object Oriented Programming",
    credits: 3, totalHours: 40, scheme: "3L+0T+0P", marks: "IA:30, ETE:70", hasLab: true,
    units: [
      {
        n: 1, title: "OOP Fundamentals & Classes", hours: 8,
        topics: [
          "Different programming paradigms; characteristics of OOP",
          "Class, Object, data member, member function",
          "Structures in C++; different access specifiers",
          "Defining member functions inside and outside the class",
          "Array of objects",
        ],
        deepDive: [
          "4 OOP pillars: encapsulation, abstraction, inheritance, polymorphism.",
          "In C++, struct defaults to public access, class defaults to private — the only real difference.",
          "Scope-resolution :: defines out-of-class member functions; inside-class definitions are implicitly inline.",
        ],
        examTips: ["Define the 4 OOP characteristics with one C++ example each — a standard 5-marker."],
      },
      {
        n: 2, title: "Memory, Functions & Constructors", hours: 8,
        topics: [
          "Concept of reference; dynamic memory allocation with new and delete",
          "Inline functions; function overloading; functions with default arguments",
          "Constructors and destructors",
          "Friend functions and friend classes; using the this pointer",
        ],
        deepDive: [
          "new/delete call constructors/destructors (unlike malloc/free); always match new[] with delete[].",
          "Overload resolution is by signature (type/number of params), NOT return type.",
          "friend breaks encapsulation deliberately (e.g. operator<<); this is an implicit pointer to the invoking object.",
        ],
        examTips: ["Constructor types (default/parameterised/copy) + when copy ctor is called is a recurring question."],
      },
      {
        n: 3, title: "Inheritance", hours: 9,
        topics: [
          "Inheritance and its types; multiple inheritance",
          "Virtual base class",
          "Function overriding",
          "Abstract class and pure virtual function",
        ],
        deepDive: [
          "Virtual base class solves the diamond problem (one shared copy of the ambiguous base).",
          "A class with ≥1 pure virtual function (= 0) is abstract → cannot be instantiated.",
          "Overriding (runtime, same signature, virtual) vs overloading (compile-time, different signature).",
        ],
        examTips: ["Draw the diamond-inheritance diagram and show how 'virtual' resolves ambiguity."],
      },
      {
        n: 4, title: "Polymorphism & Overloading", hours: 9,
        topics: [
          "Constant data member and member function",
          "Static data member and member function",
          "Polymorphism; operator overloading",
          "Dynamic binding and virtual functions",
        ],
        deepDive: [
          "Static members are shared by all objects (one copy); static functions access only static members (no this).",
          "Virtual functions enable dynamic binding via the vtable/vptr — runtime dispatch.",
          "Some operators can't be overloaded: :: . .* ?: sizeof.",
        ],
        examTips: ["Operator overloading of + or << (as friend) with full code is a guaranteed lab/theory question."],
      },
      {
        n: 5, title: "Exceptions, Templates & Files", hours: 6,
        topics: [
          "Exception handling",
          "Templates (function and class templates)",
          "Stream classes",
          "File handling",
        ],
        deepDive: [
          "try/throw/catch; catch(...) is the catch-all; stack unwinding runs destructors during propagation.",
          "Templates = compile-time generic programming (code generated per type) — the basis of the STL.",
          "ios hierarchy: istream/ostream → ifstream/ofstream/fstream; open modes ios::in|out|app|binary.",
        ],
        examTips: ["Function template for swap/max + a class template stack are common short-code questions."],
      },
    ],
  },

  /* ------------------------- 3CAI4-07 · SE -------------------------- */
  {
    subjectId: "se",
    code: "3CAI4-07",
    name: "Software Engineering",
    credits: 3, totalHours: 40, scheme: "3L+0T+0P", marks: "IA:30, ETE:70", hasLab: true,
    units: [
      {
        n: 1, title: "Introduction & Life-Cycle", hours: 8,
        topics: [
          "Introduction to software engineering",
          "Software life-cycle models",
          "Software Requirements Specification (SRS)",
          "Formal requirements specification",
          "Verification and validation",
        ],
        deepDive: [
          "Waterfall (rigid, doc-heavy) vs Iterative/Spiral (risk-driven) vs Agile (incremental) — pick by requirement volatility.",
          "V&V: Verification = 'are we building it right?' (reviews); Validation = 'are we building the right thing?' (testing).",
          "A good SRS is correct, complete, unambiguous, consistent, verifiable, traceable (IEEE 830).",
        ],
        examTips: ["Draw and compare 2-3 lifecycle models with pros/cons — a frequent 7-marker."],
      },
      {
        n: 2, title: "Software Project Management", hours: 8,
        topics: [
          "Objectives; resources and their estimation",
          "LOC and FP (Function Point) estimation",
          "Effort estimation; COCOMO estimation model",
          "Risk analysis; software project scheduling",
        ],
        deepDive: [
          "COCOMO: Effort = a·(KLOC)^b person-months; modes organic (2.4,1.05) / semi-detached / embedded.",
          "Function Points are language-independent (count inputs/outputs/inquiries/files/interfaces × complexity).",
          "Risk exposure = probability × impact; schedule with PERT/CPM + Gantt charts.",
        ],
        examTips: ["A COCOMO numerical (given KLOC → effort/time/people) is almost guaranteed — memorise the constants."],
      },
      {
        n: 3, title: "Requirement & Structured Analysis", hours: 8,
        topics: [
          "Requirement analysis tasks; analysis principles",
          "Software prototyping and specification; data dictionary",
          "Finite State Machine (FSM) models",
          "Structured Analysis: Data and Control Flow Diagrams (DFD)",
          "Control and process specification; behavioural modelling",
        ],
        deepDive: [
          "DFD levels: 0 (context, one process) → 1 → 2…; never show control flow or loops in a DFD.",
          "Balancing rule: data in/out of a parent process must match its child DFD.",
          "Data dictionary notation: = composed of, + and, () optional, {} repetition, [] selection.",
        ],
        examTips: ["Draw level-0 and level-1 DFD for a given system (library/ATM) — very common practical + theory."],
      },
      {
        n: 4, title: "Software Design", hours: 8,
        topics: [
          "Design fundamentals",
          "Effective modular design",
          "Data, architectural and procedural design",
          "Design documentation",
        ],
        deepDive: [
          "Aim for high cohesion + low coupling; cohesion best→worst functional…coincidental; coupling best→worst data…content.",
          "Abstraction, refinement, modularity, information hiding are the core design principles.",
          "Fan-in (reuse) good; excessive fan-out (control complexity) bad.",
        ],
        examTips: ["Define all 7 cohesion and 6 coupling types with a one-line example — a repeated question."],
      },
      {
        n: 5, title: "OOAD & UML", hours: 8,
        topics: [
          "Object Oriented Analysis: OOA modelling, data modelling",
          "Object Oriented Design: OOD concepts",
          "Class and object relationships; object modularization",
          "Introduction to Unified Modeling Language (UML)",
        ],
        deepDive: [
          "UML structural diagrams (class, object, component, deployment) vs behavioural (use-case, sequence, activity, state).",
          "Relationships: association, aggregation (hollow ◇), composition (filled ◆), generalization (▷), dependency.",
          "A use-case diagram captures functional requirements (actors + use cases + include/extend).",
        ],
        examTips: ["Draw a class diagram + a use-case diagram for a given scenario — the highest-yield UML question."],
      },
    ],
  },

  /* --------------------- 3CAI3-04 · Digital Electronics --------------------- */
  {
    subjectId: "de",
    code: "3CAI3-04",
    name: "Digital Electronics",
    credits: 3, totalHours: 40, scheme: "3L+0T+0P", marks: "IA:30, ETE:70", hasLab: true,
    units: [
      {
        n: 1, title: "Fundamental Concepts", hours: 8,
        topics: [
          "Number systems and codes",
          "Basic logic gates and Boolean algebra",
          "Sign & magnitude, fixed-point, complement notation",
          "Various codes & arithmetic in different codes and their inter-conversion",
          "Features of logic algebra; postulates and theorems of Boolean algebra",
        ],
        deepDive: [
          "2's complement = 1's complement + 1; enables subtraction via addition and a single zero representation.",
          "BCD, Gray (single-bit change — reduces switching errors), Excess-3 (self-complementing) codes.",
          "DeMorgan: (A·B)' = A'+B', (A+B)' = A'·B' — the backbone of NAND/NOR universality.",
        ],
        examTips: ["Number-base conversions and 2's-complement subtraction are guaranteed easy marks — be mechanical."],
      },
      {
        n: 2, title: "Minimization Techniques", hours: 8,
        topics: [
          "Principle of Duality",
          "Boolean expression minimization",
          "Minterm, Maxterm; Sum of Products (SOP), Product of Sums (POS)",
          "Karnaugh map minimization; Don't-care conditions",
          "Quine–McCluskey method of minimization",
        ],
        deepDive: [
          "K-map groups sizes 1,2,4,8… (powers of 2); bigger groups = fewer literals; wrap edges/corners.",
          "Don't-cares (X) can be included in a group only if they help enlarge it.",
          "Quine-McCluskey is tabular/algorithmic → scales past 4 variables where K-maps get hard.",
        ],
        examTips: ["A 4-variable K-map simplification (with don't-cares) is a near-certain 7-marker."],
      },
      {
        n: 3, title: "Logic Gate Characteristics", hours: 8,
        topics: [
          "TTL logic gate characteristics",
          "Theory & operation of TTL NAND gate; open-collector TTL; three-state output logic",
          "TTL subfamilies",
          "MOS & CMOS logic families",
          "Realization of logic gates in RTL, DTL, ECL, CMOS & MOSFET",
        ],
        deepDive: [
          "Key parameters: fan-in/fan-out, propagation delay, noise margin, power dissipation.",
          "CMOS: near-zero static power, high noise immunity — dominant modern family; ECL is fastest (non-saturating).",
          "Tri-state (Hi-Z) outputs allow shared buses; open-collector needs an external pull-up.",
        ],
        examTips: ["Compare TTL vs CMOS on speed/power/noise-margin/fan-out in a table."],
      },
      {
        n: 4, title: "Combinational Circuits", hours: 8,
        topics: [
          "Combinational logic circuit design",
          "Adder, Subtractor, BCD adder",
          "Encoder, Decoder, BCD-to-7-segment decoder",
          "Multiplexer, Demultiplexer",
        ],
        deepDive: [
          "Full adder: Sum = A⊕B⊕Cin, Cout = AB + Cin(A⊕B); ripple-carry is slow → carry-look-ahead.",
          "A 2ⁿ:1 MUX is a universal logic element — can implement any n-variable function.",
          "Priority encoder resolves multiple simultaneous inputs; decoder + OR gates realize SOP directly.",
        ],
        examTips: ["Design a full adder / implement a function using a MUX — recurring design questions."],
      },
      {
        n: 5, title: "Sequential Circuits", hours: 8,
        topics: [
          "Latches; Flip-flops: SR, JK, D, T, Master-Slave — characteristic table and equation",
          "Counters and their design",
          "Synchronous counters; Synchronous Up/Down counters; Programmable counters",
          "State table and state transition diagram; sequential circuit design methodology",
          "Registers; shift registers",
        ],
        deepDive: [
          "Characteristic equations: D → Q=D; JK → Q=JQ'+K'Q; T → Q=T⊕Q; SR forbidden state S=R=1.",
          "Master-slave (edge-triggered) removes the race-around problem of level-triggered JK.",
          "Async (ripple) counters accumulate propagation delay; synchronous counters clock all FFs together.",
        ],
        examTips: ["Design a mod-N synchronous counter (state table → K-map → flip-flop inputs) — top exam question."],
      },
    ],
  },

  /* ------------------ 3CAI2-01 · Advanced Engg Mathematics ------------------ */
  {
    subjectId: "aem",
    code: "3CAI2-01",
    name: "Advanced Engineering Mathematics",
    credits: 3, totalHours: 40, scheme: "3L+0T+0P", marks: "IA:30, ETE:70", hasLab: false,
    units: [
      {
        n: 1, title: "Random Variables & Expectation", hours: 7,
        topics: [
          "Discrete and continuous random variables; joint distribution",
          "Probability distribution function; conditional distribution",
          "Mathematical expectation; Moments and Moment Generating Functions",
          "Variance and correlation coefficients",
          "Chebyshev's inequality; Skewness and Kurtosis",
        ],
        deepDive: [
          "E[X]=Σx·p(x) (discrete) / ∫x·f(x)dx (continuous); Var = E[X²] − (E[X])².",
          "MGF M(t)=E[e^{tX}]; the r-th moment = r-th derivative of M at t=0.",
          "Chebyshev: P(|X−μ|≥kσ) ≤ 1/k² — a distribution-free bound.",
        ],
        examTips: ["Numericals on E[X], Var, and MGF-based moments are guaranteed — practise the integrals."],
      },
      {
        n: 2, title: "Distributions & Correlation", hours: 5,
        topics: [
          "Binomial, Normal, Poisson distributions and their relations",
          "Uniform distribution; Exponential distribution",
          "Correlation: Karl Pearson's coefficient; Rank correlation",
          "Curve fitting; Line of Regression",
        ],
        deepDive: [
          "Poisson approximates Binomial for large n, small p (λ=np); Normal approximates Binomial for large n.",
          "Pearson r ∈ [−1,1]; regression coefficient b_yx = r·(σy/σx); two regression lines meet at (x̄, ȳ).",
          "Least-squares curve fitting solves the normal equations.",
        ],
        examTips: ["Fit a straight line / find both regression lines and r from data — a standard 8-marker."],
      },
      {
        n: 3, title: "Introduction to Optimization", hours: 8,
        topics: [
          "Historical development of optimization",
          "Engineering applications of optimization",
          "Formulation of design problems as mathematical programming problems",
          "Classification of optimization problems",
        ],
        deepDive: [
          "An optimization problem = objective f(x), design variables x, constraints g(x)≤0, h(x)=0.",
          "Classify by: constraints (constrained/unconstrained), variables (continuous/integer), linearity, #objectives.",
          "Feasible region = set satisfying all constraints; the optimum lies on it (or its boundary).",
        ],
        examTips: ["Formulate a word problem (e.g. a manufacturing/design case) into standard NLP form."],
      },
      {
        n: 4, title: "Classical Optimization (Calculus)", hours: 6,
        topics: [
          "Single-variable and multivariable optimization with & without constraints",
          "Lagrangian theory",
          "Kuhn–Tucker (KKT) conditions",
        ],
        deepDive: [
          "Unconstrained optimum: ∇f=0 and Hessian positive-definite (min) / negative-definite (max).",
          "Lagrange multipliers handle equality constraints: ∇f = λ∇g.",
          "KKT extend Lagrange to inequality constraints (stationarity, primal/dual feasibility, complementary slackness).",
        ],
        examTips: ["A constrained optimization by Lagrange multipliers is a repeated question — show the ∇f=λ∇g setup."],
      },
      {
        n: 5, title: "Linear Programming", hours: 14,
        topics: [
          "Linear Programming: Simplex method",
          "Two-Phase method; Duality in Linear Programming",
          "Applications: Transportation problem",
          "Applications: Assignment problem",
        ],
        deepDive: [
          "Simplex walks vertices of the feasible polytope; enter = most negative reduced cost, leave = min ratio test.",
          "Every LP has a dual; strong duality: optimal primal = optimal dual objective.",
          "Transportation: NW-corner/least-cost/VAM for initial BFS, then MODI/stepping-stone for optimality; Assignment: Hungarian method.",
        ],
        examTips: ["This unit carries the most hours (14) — Simplex + Transportation numericals are near-certain. Prioritise it.",
          "Assignment problem by Hungarian method is a fast, high-yield question.",
        ],
      },
    ],
  },

  /* ------------------ 3CAI1-03 · Managerial Economics & FA ------------------ */
  {
    subjectId: "mefa",
    code: "3CAI1-03",
    name: "Managerial Economics and Financial Accounting",
    credits: 2, totalHours: 26, scheme: "2L+0T+0P", marks: "IA:30, ETE:70", hasLab: false,
    units: [
      {
        n: 1, title: "Basic Economic Concepts", hours: 4,
        topics: [
          "Meaning, nature and scope of economics; deductive vs inductive methods",
          "Static and dynamics",
          "Economic problems: scarcity and choice; circular flow of economic activity",
          "National income — concepts and measurement",
        ],
        deepDive: [
          "National income measured 3 ways: product (value added), income, and expenditure methods — all equal in theory.",
          "Scarcity forces choice → opportunity cost is the value of the next-best forgone alternative.",
        ],
        examTips: ["Define GDP/GNP/NNP/NI and the three measurement methods — a standard short question."],
      },
      {
        n: 2, title: "Demand & Supply Analysis", hours: 5,
        topics: [
          "Demand — types, determinants, demand function; elasticity of demand",
          "Demand forecasting — purpose, determinants and methods",
          "Supply — determinants, supply function; elasticity of supply",
        ],
        deepDive: [
          "Price elasticity Ed = (%Δ quantity)/(%Δ price); |Ed|>1 elastic, <1 inelastic, =1 unitary.",
          "Law of demand: inverse price-quantity relation (ceteris paribus); Giffen/Veblen goods are exceptions.",
        ],
        examTips: ["A numerical on price elasticity of demand + interpretation is common."],
      },
      {
        n: 3, title: "Production & Cost Analysis", hours: 5,
        topics: [
          "Theory of production; production function; law of variable proportions; returns to scale",
          "Production optimization; least-cost combination of inputs; isoquants",
          "Cost concepts: explicit/implicit, fixed/variable, opportunity, sunk costs",
          "Cost function, cost curves, cost & output decisions, cost estimation",
        ],
        deepDive: [
          "Law of variable proportions → increasing, diminishing, then negative marginal returns (short run).",
          "Least-cost combination: MRTS = ratio of input prices (isoquant tangent to isocost).",
          "Short-run cost curves are U-shaped; MC cuts AVC and ATC at their minimum points.",
        ],
        examTips: ["Draw isoquant-isocost and explain producer equilibrium (least-cost combination)."],
      },
      {
        n: 4, title: "Market Structure & Pricing", hours: 4,
        topics: [
          "Perfect competition",
          "Monopoly",
          "Monopolistic competition",
          "Oligopoly",
        ],
        deepDive: [
          "Perfect competition: price-taker, P=MC=AR; Monopoly: price-maker, MR<AR, P>MC.",
          "Oligopoly: few firms, interdependence → kinked demand curve, price rigidity.",
        ],
        examTips: ["Compare the four market structures on a table (sellers, entry, price control, examples)."],
      },
      {
        n: 5, title: "Financial Statement Analysis", hours: 8,
        topics: [
          "Balance sheet and related concepts",
          "Profit & Loss statement and related concepts",
          "Financial ratio analysis; cash-flow and funds-flow analysis",
          "Comparative financial statements; analysis and interpretation",
          "Capital budgeting techniques",
        ],
        deepDive: [
          "Key ratios: liquidity (current, quick), solvency (debt-equity), profitability (net margin, ROI), turnover.",
          "Capital budgeting: Payback, ARR, NPV, IRR — NPV>0 or IRR>cost of capital ⇒ accept.",
        ],
        examTips: ["A capital-budgeting numerical (NPV/Payback) and a ratio-analysis question are the highest-yield items."],
      },
    ],
  },

  /* ------------------ 3CAI1-02 · Technical Communication ------------------ */
  {
    subjectId: "tc",
    code: "3CAI1-02",
    name: "Technical Communication",
    credits: 2, totalHours: 26, scheme: "2L+0T+0P", marks: "IA:30, ETE:70", hasLab: false,
    units: [
      {
        n: 1, title: "Introduction to Technical Communication", hours: 4,
        topics: [
          "Definition and aspects of technical communication; forms and importance",
          "Technical communication skills — listening, speaking, writing, reading",
          "Linguistic ability; style in technical communication",
        ],
        deepDive: [
          "Technical communication is accurate, audience-focused, concise, and purpose-driven (unlike literary writing).",
          "The 7 Cs: clear, concise, concrete, correct, coherent, complete, courteous.",
        ],
        examTips: ["Differentiate general vs technical communication; list the 7 Cs."],
      },
      {
        n: 2, title: "Comprehension & Information Design", hours: 6,
        topics: [
          "Reading of technical texts; comprehending instructions and manuals",
          "Interpreting and summarizing technical texts; note-making",
          "Kinds of technical documents; information collection",
          "Factors affecting information and document design; strategies for organization",
          "Information design and writing for print and online media",
        ],
        deepDive: [
          "Reading techniques: skimming (gist), scanning (specific info), intensive, extensive.",
          "Good document design uses chunking, headings, white space, and consistent visual hierarchy.",
        ],
        examTips: ["Note-making from a passage + summarising is a practical exam task — practise the format."],
      },
      {
        n: 3, title: "Technical Writing, Grammar & Editing", hours: 8,
        topics: [
          "Technical writing process; forms of technical discourse; drafting and revising",
          "Basics and advanced grammar; common errors in writing and speaking; editing strategies",
          "Official Notes, Letters, E-mail, Resume, Job Application, Minutes of Meetings",
        ],
        deepDive: [
          "Editing levels: substantive (content/structure), copy-editing (grammar/style), proofreading (surface errors).",
          "A résumé is reverse-chronological, quantified, and one page for freshers; a cover letter is targeted.",
        ],
        examTips: ["Drafting a formal e-mail / job application / minutes of meeting is a guaranteed writing question."],
      },
      {
        n: 4, title: "Advanced Technical Writing", hours: 8,
        topics: [
          "Technical Reports — types, characteristics, formats and structure",
          "Technical Project Proposals — types, characteristics, formats and structure",
          "Technical Articles — types, writing strategies, structure and formats",
        ],
        deepDive: [
          "A formal report structure: front matter (title, abstract, TOC) → body (intro, methods, results) → back matter (conclusions, references, appendices).",
          "A proposal answers: problem, objectives, methodology, timeline, budget, expected outcomes.",
        ],
        examTips: ["Write the structure/components of a technical report or proposal — a repeated 8-marker."],
      },
    ],
  },
];

/** Ordered subject ids so the tracker shows technical/high-credit subjects first. */
export const RTU_SEM3_ORDER = RTU_SEM3.map((s) => s.subjectId);

export function getRtuSubject(id: string): RtuSubject | undefined {
  return RTU_SEM3.find((s) => s.subjectId === id);
}
