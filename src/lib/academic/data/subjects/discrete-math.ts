// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS303 — Discrete Mathematics (Semester 3).
 * The mathematical language of CS: logic, sets, relations, combinatorics,
 * recurrences and graph theory — direct feeder for DAA and DBMS theory.
 */
export const discreteMath: Subject = {
  id: "dm",
  code: "CS303",
  name: "Discrete Mathematics",
  shortName: "DM",
  semester: 3,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-amber-500",
  description:
    "Propositional and predicate logic, proof techniques, set theory, relations, functions, counting, recurrence relations and graph theory foundations.",
  tags: ["core", "theory", "numerical-heavy"],
  hasLab: false,
  unitCount: 4,
  topicCount: 12,
  units: [
    {
      id: "dm-u1",
      number: 1,
      title: "Sets, Relations & Functions",
      weightage: 25,
      outcomes: [
        "Manipulate sets with identities and prove equalities",
        "Classify relations and construct equivalence classes and Hasse diagrams",
      ],
      chapters: [
        {
          id: "dm-u1-c1",
          title: "Foundations",
          topics: [
            {
              id: "dm-u1-c1-t1",
              title: "Sets, Operations & Identities",
              objectives: [
                "Apply union, intersection, difference, complement and power sets",
                "Prove set identities via membership tables or algebra",
                "Use the principle of inclusion–exclusion for 2–3 sets",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 80,
              notes: [
                "|P(A)| = 2^|A| — the power set doubles per new element; ∅ and A itself are always members.",
                "De Morgan's: (A ∪ B)' = A' ∩ B'; (A ∩ B)' = A' ∪ B' — the most-used identity in proofs.",
                "Inclusion–exclusion: |A ∪ B| = |A| + |B| − |A ∩ B|; for three sets add singles, subtract pairs, add the triple.",
                "A × B has |A|·|B| ordered pairs; A × B ≠ B × A unless A = B (or one is empty).",
              ],
              commonMistakes: [
                "Forgetting ∅ ∈ P(A) and A ∈ P(A) when listing power sets.",
                "Treating (a, b) as {a, b} — ordered pairs care about order.",
              ],
              examTips: [
                "Inclusion–exclusion word problems (students taking C/C++/Java) are a fixed 5-marker — draw the Venn diagram and fill from the innermost region outward.",
                "Set-identity proofs: the element-argument template 'let x ∈ LHS … hence x ∈ RHS, and conversely' earns full marks reliably.",
              ],
            },
            {
              id: "dm-u1-c1-t2",
              title: "Relations: Properties, Equivalence & Closures",
              objectives: [
                "Test reflexive, symmetric, antisymmetric, transitive properties on digraphs/matrices",
                "Prove a relation is an equivalence and derive its partition",
                "Compute reflexive/symmetric/transitive closures (Warshall's idea)",
              ],
              prerequisites: ["dm-u1-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "On a set of n elements there are 2^(n²) relations; reflexive ones: 2^(n²−n).",
                "Equivalence = reflexive + symmetric + transitive; equivalence classes PARTITION the set (congruence mod n is the canonical example).",
                "Antisymmetric ≠ asymmetric: antisymmetric allows loops (aRa); asymmetric forbids them.",
                "Partial order = reflexive + antisymmetric + transitive; drawn as a Hasse diagram (drop loops, transitivity edges, point upward).",
                "In a Hasse diagram: maximal = nothing above; greatest = above EVERYTHING (may not exist); dually for minimal/least.",
              ],
              commonMistakes: [
                "Declaring a relation transitive by checking a few pairs — you must check ALL (a,b),(b,c) chains, or argue generally.",
                "Confusing maximal with greatest elements in Hasse-diagram questions.",
              ],
              examTips: [
                "'Show R (a ≡ b mod m) is an equivalence relation' is a guaranteed 5–7 marker — the three-property proof is formulaic.",
                "Hasse diagram of divisors of 36/60 with maximal/minimal/LUB/GLB labelling repeats across universities.",
              ],
            },
            {
              id: "dm-u1-c1-t3",
              title: "Functions: Injective, Surjective, Bijective & Composition",
              objectives: [
                "Classify functions and count them between finite sets",
                "Compose functions and find inverses when bijective",
              ],
              prerequisites: ["dm-u1-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Injective (1-1): distinct inputs → distinct outputs. Surjective (onto): every codomain element is hit. Bijective = both ⇒ inverse exists.",
                "Counting |A| = m, |B| = n: all functions nᵐ; injections n!/(n−m)! (need m ≤ n); bijections n! (need m = n).",
                "Composition (g∘f)(x) = g(f(x)) — apply the INNER function first; composition is associative but not commutative.",
                "If g∘f is injective then f is injective; if g∘f is surjective then g is surjective — classic proof snippets.",
              ],
              commonMistakes: [
                "Computing f∘g when g∘f was asked — order reverses reading direction.",
                "Claiming an inverse exists for a non-bijective function.",
              ],
              examTips: [
                "Prove injectivity via f(a) = f(b) ⇒ a = b; surjectivity by solving f(x) = y for arbitrary y — both are 2-line templates.",
                "The function-counting formulas (nᵐ, P(n,m), n!) appear as direct 1–2 mark questions; memorise the trio.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dm-u2",
      number: 2,
      title: "Logic & Proof Techniques",
      weightage: 25,
      outcomes: [
        "Build truth tables, identify tautologies and convert to normal forms",
        "Write direct, contrapositive, contradiction and induction proofs",
      ],
      chapters: [
        {
          id: "dm-u2-c1",
          title: "Mathematical Logic",
          topics: [
            {
              id: "dm-u2-c1-t1",
              title: "Propositional Logic, Equivalences & Normal Forms",
              objectives: [
                "Evaluate compound propositions and prove logical equivalences",
                "Convert formulas to CNF/DNF and test validity of arguments",
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "p → q is FALSE only when p is true and q false; it is equivalent to ¬p ∨ q — the equivalence used everywhere.",
                "Contrapositive ¬q → ¬p is equivalent to p → q; converse (q → p) and inverse (¬p → ¬q) are NOT.",
                "Key laws: De Morgan, distribution, absorption (p ∨ (p ∧ q) = p), implication elimination.",
                "Tautology = always true; contradiction = always false; contingency = otherwise. n variables ⇒ 2ⁿ truth-table rows.",
                "Inference rules: modus ponens (p, p→q ⊢ q), modus tollens (¬q, p→q ⊢ ¬p), hypothetical syllogism, resolution.",
              ],
              commonMistakes: [
                "Reading p → q as 'p and q' in word problems — 'if…then' sentences trip translation.",
                "Using the converse as if it followed from the implication (affirming the consequent fallacy).",
              ],
              examTips: [
                "'Show ((p→q) ∧ (q→r)) → (p→r) is a tautology' style questions: a truth table always works — 8 rows, full marks.",
                "For argument-validity questions, name the inference rule at every step; naming carries the marks.",
              ],
            },
            {
              id: "dm-u2-c1-t2",
              title: "Predicates, Quantifiers & Nested Quantification",
              objectives: [
                "Translate English into ∀/∃ formulas and negate them correctly",
                "Explain why quantifier order matters",
              ],
              prerequisites: ["dm-u2-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Negation flips quantifiers: ¬∀x P(x) ≡ ∃x ¬P(x); ¬∃x P(x) ≡ ∀x ¬P(x) — push ¬ inward one quantifier at a time.",
                "∀x∃y L(x,y) ('everyone loves someone') ≠ ∃y∀x L(x,y) ('someone is loved by everyone') — the canonical order example.",
                "Typical translations: 'all lions are fierce' ∀x (Lion(x) → Fierce(x)); 'some lion drinks coffee' ∃x (Lion(x) ∧ Drinks(x)).",
                "∀ pairs with →, ∃ pairs with ∧ — mixing them is the most common translation error.",
              ],
              commonMistakes: [
                "Writing ∃x (Lion(x) → Drinks(x)) — vacuously true for any non-lion; ∃ needs ∧.",
                "Negating only the predicate and leaving quantifiers untouched.",
              ],
              examTips: [
                "Negate-and-simplify questions are formulaic: flip every quantifier as ¬ passes it, then negate the core predicate.",
                "Always give the domain of discourse in your translations — its absence loses a mark.",
              ],
            },
            {
              id: "dm-u2-c1-t3",
              title: "Proof Techniques & Mathematical Induction",
              objectives: [
                "Choose among direct, contrapositive, contradiction and case proofs",
                "Write complete weak/strong induction proofs",
              ],
              prerequisites: ["dm-u2-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Direct: assume p, derive q. Contrapositive: prove ¬q → ¬p instead (great when q is a negative statement). Contradiction: assume p ∧ ¬q, derive absurdity (√2 irrational is the model).",
                "Induction template: (1) base case, (2) inductive hypothesis 'assume P(k)', (3) inductive step 'show P(k+1)', (4) conclusion — write all four headers explicitly.",
                "Strong induction assumes P(1)…P(k) — needed when k+1 depends on earlier cases than k (e.g. fundamental theorem of arithmetic, recurrence bounds).",
                "Classic targets: 1+2+…+n = n(n+1)/2; n³ − n divisible by 3; 2ⁿ < n! for n ≥ 4.",
              ],
              commonMistakes: [
                "Skipping the base case or proving it for the wrong starting n (e.g. inequality holds only from n = 4).",
                "Using P(k+1) inside its own proof (circular reasoning) instead of reducing to P(k).",
              ],
              examTips: [
                "Induction is a guaranteed 7-marker: the four-header structure is the rubric — never merge steps.",
                "When the statement involves divisibility, write the hypothesis as '= 3m for some integer m' and manipulate toward the same form.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dm-u3",
      number: 3,
      title: "Combinatorics & Recurrence Relations",
      weightage: 25,
      outcomes: [
        "Count with permutations, combinations, pigeonhole and inclusion–exclusion",
        "Solve linear recurrence relations with constant coefficients",
      ],
      chapters: [
        {
          id: "dm-u3-c1",
          title: "Counting & Recurrences",
          topics: [
            {
              id: "dm-u3-c1-t1",
              title: "Permutations, Combinations & the Pigeonhole Principle",
              objectives: [
                "Count arrangements/selections with and without repetition",
                "Apply the (generalised) pigeonhole principle to existence proofs",
              ],
              prerequisites: ["dm-u1-c1-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "P(n,r) = n!/(n−r)! ordered; C(n,r) = n!/(r!(n−r)!) unordered; with repetition: nʳ arrangements, C(n+r−1, r) selections (stars and bars).",
                "Permutations of a multiset: n! / (n₁!·n₂!·…) — 'MISSISSIPPI' = 11!/(4!4!2!).",
                "Circular permutations of n objects: (n−1)!; halve again if reflections are identical (necklaces).",
                "Pigeonhole: n+1 pigeons in n holes ⇒ some hole has ≥ 2; generalised: ⌈N/k⌉ in some hole.",
                "Binomial theorem: (x+y)ⁿ = Σ C(n,k) xⁿ⁻ᵏ yᵏ; C(n,0)+…+C(n,n) = 2ⁿ.",
              ],
              commonMistakes: [
                "Using P where order doesn't matter (committee selection) — the single most common combinatorics error.",
                "Forgetting to divide by repeated-letter factorials in word arrangements.",
              ],
              examTips: [
                "Word-arrangement questions with constraints ('vowels together') — treat the block as one unit, then multiply by internal arrangements.",
                "Pigeonhole answers must name the pigeons, the holes AND the mapping; the setup is the proof.",
              ],
            },
            {
              id: "dm-u3-c1-t2",
              title: "Solving Linear Recurrence Relations",
              objectives: [
                "Solve homogeneous recurrences via characteristic equations (distinct/repeated roots)",
                "Find particular solutions for simple non-homogeneous terms",
              ],
              prerequisites: ["dm-u2-c1-t3"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ → characteristic equation r² = c₁r + c₂; distinct roots: aₙ = αr₁ⁿ + βr₂ⁿ; repeated root r: aₙ = (α + βn)rⁿ.",
                "Fit α, β from initial conditions — two equations, two unknowns.",
                "Fibonacci: r² = r + 1 → golden-ratio closed form (Binet) — the marquee example.",
                "Non-homogeneous aₙ = (homogeneous solution) + (particular solution); guess the particular by the forcing term's shape (constant → constant, n → linear, kⁿ → A·kⁿ; multiply by n if it clashes with a root).",
                "Tower of Hanoi aₙ = 2aₙ₋₁ + 1 solves to 2ⁿ − 1 — links back to DSA recursion.",
              ],
              commonMistakes: [
                "Forgetting the βn factor with repeated roots.",
                "Solving for constants BEFORE adding the particular solution — initial conditions apply to the TOTAL solution.",
              ],
              examTips: [
                "'Solve aₙ = aₙ₋₁ + 2aₙ₋₂, a₀ = 2, a₁ = 7' style questions are near-certain 7-markers — practise the full pipeline.",
                "Verify your closed form against a₂ computed directly from the recurrence — a 30-second self-check.",
              ],
            },
            {
              id: "dm-u3-c1-t3",
              title: "Generating Functions (Introduction)",
              objectives: [
                "Encode sequences as formal power series",
                "Use 1/(1−x) family identities to solve counting problems",
              ],
              prerequisites: ["dm-u3-c1-t2"],
              difficulty: 4,
              importance: 3,
              estMinutes: 80,
              notes: [
                "G(x) = Σ aₙxⁿ; the coefficient IS the answer — algebra on series replaces case analysis.",
                "Toolkit: 1/(1−x) = Σ xⁿ; 1/(1−x)² = Σ (n+1)xⁿ; 1/(1−x)ᵏ has coefficients C(n+k−1, n) — stars and bars again.",
                "Product of generating functions = convolution: ways to split n between two sources.",
                "Solving 'how many solutions of e₁+e₂+e₃ = 17 with bounds' = coefficient extraction from a product of finite geometric series.",
              ],
              commonMistakes: [
                "Treating x as a number (convergence worries) — these are FORMAL series; only coefficients matter.",
              ],
              examTips: [
                "Memorise the three expansion identities above — every generating-function question reduces to them.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dm-u4",
      number: 4,
      title: "Graph Theory & Algebraic Structures",
      weightage: 25,
      outcomes: [
        "Apply Euler/Hamilton conditions, planarity and colouring results",
        "Recognise semigroups, monoids and groups from operation tables",
      ],
      chapters: [
        {
          id: "dm-u4-c1",
          title: "Graphs & Algebra",
          topics: [
            {
              id: "dm-u4-c1-t1",
              title: "Graphs: Euler & Hamiltonian Paths, Isomorphism",
              objectives: [
                "Decide Eulerian/Hamiltonian existence with degree conditions",
                "Test small graphs for isomorphism via invariants",
              ],
              prerequisites: ["dm-u1-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Euler CIRCUIT (every edge once, return): connected + ALL degrees even. Euler PATH: exactly 0 or 2 odd-degree vertices (Königsberg has 4 → impossible).",
                "Hamiltonian (every VERTEX once) has no easy characterisation; sufficient conditions: Dirac (every deg ≥ n/2), Ore (deg u + deg v ≥ n for non-adjacent pairs).",
                "Isomorphism invariants to check first: vertex/edge counts, degree sequence, cycle lengths — equal invariants don't prove isomorphism, unequal ones DISPROVE it.",
                "Kₙ has n(n−1)/2 edges; bipartite K_{m,n} has m·n; a graph is bipartite ⇔ no odd cycles.",
              ],
              commonMistakes: [
                "Swapping Euler (edges) and Hamiltonian (vertices) definitions under exam pressure.",
                "Concluding isomorphism from matching degree sequences alone.",
              ],
              examTips: [
                "Königsberg-bridge style questions: count odd-degree vertices — the two-line answer.",
                "For isomorphism, either exhibit the vertex mapping or name the violated invariant.",
              ],
            },
            {
              id: "dm-u4-c1-t2",
              title: "Planarity, Euler's Formula & Graph Colouring",
              objectives: [
                "Apply v − e + f = 2 and the e ≤ 3v − 6 planarity bound",
                "Find chromatic numbers of standard graphs",
              ],
              prerequisites: ["dm-u4-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 90,
              notes: [
                "Euler's formula (connected planar): v − e + f = 2, counting the outer face.",
                "Planarity necessities: e ≤ 3v − 6 (simple, v ≥ 3); triangle-free: e ≤ 2v − 4. K₅ (10 > 9) and K₃,₃ (9 > 8) fail — the two forbidden minors (Kuratowski).",
                "Chromatic numbers: χ(Kₙ) = n; χ(bipartite) = 2; χ(odd cycle) = 3, even cycle = 2; four-colour theorem: planar ⇒ χ ≤ 4.",
                "Colouring models scheduling: vertices = exams, edges = conflicts, colours = time slots.",
              ],
              commonMistakes: [
                "Using e ≤ 3v − 6 to PROVE planarity — it can only disprove it (necessary, not sufficient).",
                "Forgetting the unbounded outer face when counting f.",
              ],
              examTips: [
                "'Show K₅/K₃,₃ is non-planar' is a fixed 5-marker — apply the right inequality (triangle-free one for K₃,₃).",
                "Exam-scheduling colouring word problems: draw the conflict graph first; χ = minimum slots.",
              ],
            },
            {
              id: "dm-u4-c1-t3",
              title: "Semigroups, Monoids & Groups",
              objectives: [
                "Check closure, associativity, identity, inverses on operation tables",
                "Classify structures and verify subgroups (ℤₙ under +)",
              ],
              prerequisites: ["dm-u1-c1-t3"],
              difficulty: 3,
              importance: 3,
              estMinutes: 80,
              notes: [
                "Ladder: closure → semigroup (+associativity) → monoid (+identity) → group (+inverses) → abelian group (+commutativity).",
                "(ℤ, +) is a group; (ℤ, ×) only a monoid (no inverses); (ℤₙ, +ₙ) is the workhorse finite example.",
                "In a group table each element appears exactly once per row/column (Latin square) — a quick visual test.",
                "Identity is unique; inverses are unique; (a·b)⁻¹ = b⁻¹·a⁻¹ (socks-shoes).",
                "Subgroup test (finite): non-empty + closed under the operation suffices.",
              ],
              commonMistakes: [
                "Declaring a structure a group without checking closure first — the easiest property to forget.",
                "Assuming commutativity: groups need not be abelian (matrix multiplication).",
              ],
              examTips: [
                "'Show (ℤ₅*, ×₅) is a group' — build the 4×4 table, point at the Latin-square property, identity 1, and pair up inverses.",
                "Memorise one non-abelian example (2×2 invertible matrices) for the inevitable 'give an example' sub-question.",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "dm-f1", title: "Power Set Size", expression: "|P(A)| = 2^|A|", description: "Each element is either in or out of a subset — 2 choices each.", unitNumber: 1, tags: ["sets", "numerical"] },
    { id: "dm-f2", title: "Inclusion–Exclusion (3 sets)", expression: "|A∪B∪C| = Σ|singles| − Σ|pairs| + |A∩B∩C|", description: "Add singles, subtract pairwise overlaps, add back the triple overlap.", unitNumber: 1, tags: ["sets", "numerical"] },
    { id: "dm-f3", title: "Implication Equivalence", expression: "p → q ≡ ¬p ∨ q", description: "The rewrite that unlocks most equivalence proofs and negations.", unitNumber: 2, tags: ["logic"] },
    { id: "dm-f4", title: "Quantifier Negation", expression: "¬∀x P(x) ≡ ∃x ¬P(x)", description: "Negation flips the quantifier as it passes; apply repeatedly for nested quantifiers.", unitNumber: 2, tags: ["logic"] },
    { id: "dm-f5", title: "Permutations & Combinations", expression: "P(n,r) = n!/(n−r)! ;  C(n,r) = n!/(r!(n−r)!)", description: "Ordered vs unordered selection; with repetition selection = C(n+r−1, r).", unitNumber: 3, tags: ["counting", "numerical"] },
    { id: "dm-f6", title: "Multiset Permutations", expression: "n! / (n₁!·n₂!·…·nₖ!)", description: "Arrangements of a word with repeated letters (MISSISSIPPI = 11!/(4!4!2!)).", unitNumber: 3, tags: ["counting", "numerical"] },
    { id: "dm-f7", title: "Generalised Pigeonhole", expression: "N objects in k boxes ⇒ some box ≥ ⌈N/k⌉", description: "The existence-proof engine: choose pigeons and holes, apply the ceiling.", unitNumber: 3, tags: ["counting"] },
    { id: "dm-f8", title: "Characteristic Equation (order 2)", expression: "aₙ = c₁aₙ₋₁ + c₂aₙ₋₂ → r² − c₁r − c₂ = 0", description: "Distinct roots: αr₁ⁿ + βr₂ⁿ; repeated root: (α + βn)rⁿ; fit α, β from initial terms.", unitNumber: 3, tags: ["recurrence", "numerical"] },
    { id: "dm-f9", title: "Euler's Formula (planar)", expression: "v − e + f = 2", description: "Connected planar graphs; combine with e ≤ 3v − 6 to disprove planarity.", unitNumber: 4, tags: ["graphs", "numerical"] },
    { id: "dm-f10", title: "Edges of Kₙ", expression: "|E(Kₙ)| = n(n−1)/2", description: "Every pair of the n vertices is joined — also the max edges of any simple graph.", unitNumber: 4, tags: ["graphs", "numerical"] },
  ],
  codeSnippets: [
    {
      id: "dm-cs1",
      title: "Relation property checker",
      language: "python",
      code: `def properties(R, A):
    refl  = all((a, a) in R for a in A)
    sym   = all((b, a) in R for (a, b) in R)
    antis = all(a == b for (a, b) in R if (b, a) in R)
    trans = all((a, d) in R
                for (a, b) in R for (c, d) in R if b == c)
    return {"reflexive": refl, "symmetric": sym,
            "antisymmetric": antis, "transitive": trans}

A = {1, 2, 3}
R = {(1,1),(2,2),(3,3),(1,2),(2,1)}
print(properties(R, A))  # equivalence check`,
      explanation:
        "Direct translation of the four definitions into quantified checks — handy for verifying hand-worked exam answers.",
      topicId: "dm-u1-c1-t2",
    },
    {
      id: "dm-cs2",
      title: "Truth-table generator",
      language: "python",
      code: `from itertools import product

def table(expr, names):
    print(*names, expr.__doc__ or "F", sep="  ")
    for vals in product([True, False], repeat=len(names)):
        env = dict(zip(names, vals))
        print(*(int(v) for v in vals), int(expr(**env)), sep="  ")

# ((p -> q) and p) -> q   : modus ponens is a tautology
table(lambda p, q: (not ((not p or q) and p)) or q, ["p", "q"])`,
      explanation:
        "p → q encoded as ¬p ∨ q. Enumerating all 2ⁿ rows is exactly the exam method — the last column of all 1s certifies a tautology.",
      topicId: "dm-u2-c1-t1",
    },
    {
      id: "dm-cs3",
      title: "Recurrence closed-form verifier",
      language: "python",
      code: `# a(n) = a(n-1) + 2a(n-2),  a0 = 2, a1 = 7
# characteristic r^2 - r - 2 = 0 -> r = 2, -1
# closed form: a(n) = 3*2^n - (-1)^n
def rec(n, memo={0: 2, 1: 7}):
    if n not in memo:
        memo[n] = rec(n - 1) + 2 * rec(n - 2)
    return memo[n]

closed = lambda n: 3 * 2**n - (-1)**n
assert all(rec(n) == closed(n) for n in range(20))
print("closed form verified for n < 20")`,
      explanation:
        "Solve on paper, then verify the first 20 terms programmatically — the same 30-second sanity check you should do mentally in the exam with a₂.",
      topicId: "dm-u3-c1-t2",
    },
  ],
  pyqs: [
    {
      id: "dm-p1",
      question: "In a class of 100, 45 study C, 38 Java, 22 Python; 10 study C & Java, 8 Java & Python, 7 C & Python, 3 all three. How many study none? Exactly one?",
      years: [2018, 2020, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "dm-u1-c1-t1",
      important: true,
      hint: "Venn diagram from the centre outward: |A∪B∪C| = 83 ⇒ 17 none; exactly-one = 45+38+22 − 2(10+8+7) + 3(3) = 64.",
    },
    {
      id: "dm-p2",
      question: "Show that the relation a ≡ b (mod m) is an equivalence relation on ℤ and describe its equivalence classes.",
      years: [2019, 2021, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "dm-u1-c1-t2",
      important: true,
      hint: "Reflexive: m | 0; symmetric: m | (a−b) ⇒ m | (b−a); transitive: add the two divisibilities. Classes = [0], [1], …, [m−1].",
    },
    {
      id: "dm-p3",
      question: "Draw the Hasse diagram of the divisors of 60 under divisibility. Identify maximal, minimal, greatest and least elements.",
      years: [2018, 2022, 2024],
      marks: 7,
      unitNumber: 1,
      topicId: "dm-u1-c1-t2",
      important: true,
      hint: "12 divisors in 4 levels by prime-factor count; greatest 60, least 1 (both exist here).",
    },
    {
      id: "dm-p4",
      question: "Using truth tables, prove that (p → q) ≡ (¬q → ¬p) and show that ((p→q) ∧ (q→r)) → (p→r) is a tautology.",
      years: [2019, 2020, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "dm-u2-c1-t1",
      important: true,
      hint: "4-row table for the equivalence; 8-row table ending in all Ts for the tautology.",
    },
    {
      id: "dm-p5",
      question: "Prove by mathematical induction that 1² + 2² + … + n² = n(n+1)(2n+1)/6 for all n ≥ 1.",
      years: [2018, 2019, 2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "dm-u2-c1-t3",
      important: true,
      hint: "Four headers: base n=1; hypothesis P(k); step: add (k+1)² and factor to the k+1 form; conclude.",
    },
    {
      id: "dm-p6",
      question: "How many arrangements of the word MISSISSIPPI exist? How many have all four S's together?",
      years: [2019, 2022],
      marks: 5,
      unitNumber: 3,
      topicId: "dm-u3-c1-t1",
      important: true,
      hint: "11!/(4!4!2!) = 34650; SSSS as a block: 8!/(4!2!) = 840.",
    },
    {
      id: "dm-p7",
      question: "Solve the recurrence aₙ = 5aₙ₋₁ − 6aₙ₋₂ with a₀ = 1, a₁ = 0.",
      years: [2018, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "dm-u3-c1-t2",
      important: true,
      hint: "r² − 5r + 6 = 0 → r = 2, 3; aₙ = 3·2ⁿ − 2·3ⁿ.",
    },
    {
      id: "dm-p8",
      question: "Prove that K₃,₃ is non-planar. State Kuratowski's theorem.",
      years: [2019, 2021],
      marks: 7,
      unitNumber: 4,
      topicId: "dm-u4-c1-t2",
      important: true,
      hint: "Bipartite ⇒ triangle-free ⇒ e ≤ 2v − 4 = 8, but K₃,₃ has 9 edges — contradiction.",
    },
    {
      id: "dm-p9",
      question: "Determine whether the given pair of graphs is isomorphic. Justify with invariants or an explicit mapping.",
      years: [2020, 2023],
      marks: 5,
      unitNumber: 4,
      topicId: "dm-u4-c1-t1",
      important: false,
      hint: "Check |V|, |E|, degree sequences, cycle structure — then attempt the mapping.",
    },
    {
      id: "dm-p10",
      question: "Show that ({1, 2, 3, 4}, ×₅) forms an abelian group.",
      years: [2019, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "dm-u4-c1-t3",
      important: false,
      hint: "Build the 4×4 table: closed, associative (inherited), identity 1, inverses 1↔1, 2↔3, 4↔4, symmetric table ⇒ abelian.",
    },
  ],
  quizBank: [
    {
      id: "dm-q1",
      question: "If |A| = 3, the number of subsets of A that are non-empty is:",
      options: ["8", "7", "6", "3"],
      answerIndex: 1,
      explanation: "2³ = 8 subsets including ∅; non-empty = 7.",
      topicId: "dm-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "dm-q2",
      question: "A relation that is reflexive, antisymmetric and transitive is a:",
      options: ["Equivalence relation", "Partial order", "Total order", "Function"],
      answerIndex: 1,
      explanation: "That triple defines a partial order (a total order additionally makes every pair comparable).",
      topicId: "dm-u1-c1-t2",
      difficulty: 1,
    },
    {
      id: "dm-q3",
      question: "The number of injective functions from a 3-set to a 5-set is:",
      options: ["125", "60", "15", "243"],
      answerIndex: 1,
      explanation: "P(5,3) = 5 × 4 × 3 = 60. (All functions would be 5³ = 125.)",
      topicId: "dm-u1-c1-t3",
      difficulty: 2,
    },
    {
      id: "dm-q4",
      question: "p → q is logically equivalent to:",
      options: ["q → p", "¬p → ¬q", "¬q → ¬p", "p ∧ ¬q"],
      answerIndex: 2,
      explanation: "The contrapositive is equivalent; converse and inverse are not.",
      topicId: "dm-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "dm-q5",
      question: "¬∃x (P(x) ∧ Q(x)) is equivalent to:",
      options: ["∃x (¬P(x) ∧ ¬Q(x))", "∀x (¬P(x) ∨ ¬Q(x))", "∀x (P(x) → Q(x))", "∃x (P(x) ∨ Q(x))"],
      answerIndex: 1,
      explanation: "¬∃ becomes ∀¬, and De Morgan turns ¬(P ∧ Q) into ¬P ∨ ¬Q.",
      topicId: "dm-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "dm-q6",
      question: "Strong induction differs from weak induction because the inductive step may assume:",
      options: ["Nothing", "Only P(k)", "P(1) through P(k) all hold", "P(k+1)"],
      answerIndex: 2,
      explanation: "Strong induction's hypothesis covers ALL earlier cases — needed when k+1 reduces to something smaller than k.",
      topicId: "dm-u2-c1-t3",
      difficulty: 2,
    },
    {
      id: "dm-q7",
      question: "Minimum people needed to guarantee two share a birth month:",
      options: ["12", "13", "24", "2"],
      answerIndex: 1,
      explanation: "12 holes (months); 13 pigeons force a repeat.",
      topicId: "dm-u3-c1-t1",
      difficulty: 1,
    },
    {
      id: "dm-q8",
      question: "The characteristic roots of aₙ = 4aₙ₋₁ − 4aₙ₋₂ are:",
      options: ["2 and 2 (repeated)", "2 and −2", "4 and −1", "1 and 4"],
      answerIndex: 0,
      explanation: "r² − 4r + 4 = (r − 2)² — repeated root, so the solution is (α + βn)2ⁿ.",
      topicId: "dm-u3-c1-t2",
      difficulty: 3,
    },
    {
      id: "dm-q9",
      question: "A connected graph has an Euler circuit iff:",
      options: [
        "It has exactly 2 odd-degree vertices",
        "All vertices have even degree",
        "It is complete",
        "It is bipartite",
      ],
      answerIndex: 1,
      explanation: "Even degree everywhere (plus connectivity) ⇔ Euler circuit; exactly two odd vertices gives an Euler PATH.",
      topicId: "dm-u4-c1-t1",
      difficulty: 1,
    },
    {
      id: "dm-q10",
      question: "The chromatic number of K₅ is:",
      options: ["2", "4", "5", "3"],
      answerIndex: 2,
      explanation: "All vertices mutually adjacent ⇒ each needs its own colour: χ(Kₙ) = n.",
      topicId: "dm-u4-c1-t2",
      difficulty: 1,
    },
    {
      id: "dm-q11",
      question: "(ℤ, ×) fails to be a group because:",
      options: ["It is not closed", "× is not associative", "There is no identity", "Most elements lack inverses"],
      answerIndex: 3,
      explanation: "Identity 1 exists, but e.g. 2 has no integer multiplicative inverse — it is only a monoid.",
      topicId: "dm-u4-c1-t3",
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "dm-fc1", front: "De Morgan's laws (sets)", back: "(A ∪ B)' = A' ∩ B' and (A ∩ B)' = A' ∪ B'.", topicId: "dm-u1-c1-t1" },
    { id: "dm-fc2", front: "Equivalence relation", back: "Reflexive + symmetric + transitive; its classes partition the set.", topicId: "dm-u1-c1-t2" },
    { id: "dm-fc3", front: "Bijection", back: "Injective (1-1) AND surjective (onto) — exactly the functions with inverses.", topicId: "dm-u1-c1-t3" },
    { id: "dm-fc4", front: "Truth condition of p → q", back: "False ONLY when p is true and q is false; equivalent to ¬p ∨ q.", topicId: "dm-u2-c1-t1" },
    { id: "dm-fc5", front: "∀ pairs with →, ∃ pairs with ∧", back: "'All lions are fierce': ∀x (L→F). 'Some lion drinks': ∃x (L ∧ D). Mixing these is the classic error.", topicId: "dm-u2-c1-t2" },
    { id: "dm-fc6", front: "Induction proof skeleton", back: "1) Base case. 2) Assume P(k). 3) Prove P(k+1) using the assumption. 4) Conclude ∀n.", topicId: "dm-u2-c1-t3" },
    { id: "dm-fc7", front: "Stars and bars", back: "Non-negative solutions of x₁+…+xₖ = n: C(n + k − 1, n).", topicId: "dm-u3-c1-t1" },
    { id: "dm-fc8", front: "Repeated characteristic root r", back: "General solution gains a factor of n: aₙ = (α + βn)rⁿ.", topicId: "dm-u3-c1-t2" },
    { id: "dm-fc9", front: "Euler circuit vs path condition", back: "Circuit: all degrees even. Path: exactly 0 or 2 odd-degree vertices (start/end at the odd ones).", topicId: "dm-u4-c1-t1" },
    { id: "dm-fc10", front: "Non-planarity bounds", back: "Simple: e ≤ 3v − 6. Triangle-free/bipartite: e ≤ 2v − 4. K₅ and K₃,₃ violate them respectively.", topicId: "dm-u4-c1-t2" },
    { id: "dm-fc11", front: "Group axioms ladder", back: "Closure → semigroup (assoc.) → monoid (identity) → group (inverses) → abelian (commutative).", topicId: "dm-u4-c1-t3" },
  ],
  labs: [],
  viva: [
    { id: "dm-v1", question: "Why does an implication with a false premise count as true?", answer: "p → q is a promise broken only when p holds and q fails; a false premise never triggers the promise — 'vacuously true'." },
    { id: "dm-v2", question: "Give a relation that is symmetric and antisymmetric.", answer: "The equality relation {(a,a)}: symmetric trivially, antisymmetric because aRb ∧ bRa only happens when a = b." },
    { id: "dm-v3", question: "Where is discrete math used in real CS?", answer: "Logic → SQL/verification; relations → database keys; graphs → networks/compilers; combinatorics → complexity; recurrences → algorithm analysis." },
    { id: "dm-v4", question: "Why is Hamiltonian-cycle detection hard while Eulerian is easy?", answer: "Euler circuits have a complete local characterisation (even degrees); Hamiltonicity has no such condition and is NP-complete." },
    { id: "dm-v5", question: "What does the pigeonhole principle actually prove?", answer: "Pure existence — that SOME box exceeds a threshold — without identifying which; that's why it needs no construction." },
  ],
  roadmap: [
    "dm-u1-c1-t1", "dm-u1-c1-t2", "dm-u1-c1-t3",
    "dm-u2-c1-t1", "dm-u2-c1-t2", "dm-u2-c1-t3",
    "dm-u3-c1-t1", "dm-u3-c1-t2", "dm-u3-c1-t3",
    "dm-u4-c1-t1", "dm-u4-c1-t2", "dm-u4-c1-t3",
  ],
};
