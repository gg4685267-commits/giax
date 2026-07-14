// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS301 — Data Structures (Semester 3).
 * The backbone subject of second-year CSE: every placement round and half of
 * the later curriculum (DAA, OS, DBMS internals) builds on it.
 */
export const dataStructures: Subject = {
  id: "dsa",
  code: "CS301",
  name: "Data Structures",
  shortName: "DS",
  semester: 3,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-sky-500",
  description:
    "Organising data for efficient access and modification: arrays, stacks, queues, linked lists, trees, heaps, graphs, hashing and the classic sorting/searching algorithms.",
  tags: ["core", "placement-critical", "lab"],
  hasLab: true,
  unitCount: 4,
  topicCount: 22,
  units: [
    {
      id: "dsa-u1",
      number: 1,
      title: "Foundations & Linear Structures",
      weightage: 20,
      outcomes: [
        "Analyse time and space complexity of iterative code using asymptotic notation",
        "Implement stacks and queues over arrays and use them to solve expression problems",
      ],
      chapters: [
        {
          id: "dsa-u1-c1",
          title: "Foundations of Data Organisation",
          topics: [
            {
              id: "dsa-u1-c1-t1",
              title: "Abstract Data Types & Complexity Analysis",
              objectives: [
                "Distinguish an ADT (behaviour contract) from its implementation",
                "Count primitive operations of a loop nest to derive a running-time function",
                "Explain why worst-case analysis is the default in exams and interviews",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 90,
              notes: [
                "An ADT specifies WHAT operations exist (push, pop, peek); a data structure decides HOW they are stored (array vs linked list).",
                "Running time is expressed as a function of input size n, counting dominant primitive operations.",
                "Best case (Ω), worst case (O) and average case (Θ when tight) answer different questions — exams almost always want worst case.",
                "Space complexity counts extra memory beyond the input (auxiliary space).",
              ],
              commonMistakes: [
                "Writing O(n²) for two sequential (non-nested) loops — sequential loops add: O(n) + O(n) = O(n).",
                "Confusing the ADT 'list' with the linked-list data structure in definitions questions.",
              ],
              examTips: [
                "When asked to 'analyse' code, show the operation count table first, then reduce to Big-O — step marks are awarded for the table.",
                "Memorise the growth ladder: 1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!.",
              ],
              knowledge: {
                officialSyllabus: "Data Organization, Abstract Data Types (ADT), Concept of Data Structure, Basic Time and Space Complexity Analysis.",
                deepExplanation: "An Abstract Data Type (ADT) is a mathematical model for a certain class of data structures that have similar behavior; or for certain data types of one or more programming languages that have similar semantics. An ADT is defined by its behavior from the point of view of a user, specifically in terms of possible values, possible operations, and behavior of these operations. This contrasts with data structures, which are concrete representations of data, and are the point of view of an implementer. Time complexity analysis abstracts the hardware by measuring the number of fundamental operations executed by an algorithm as a function of the input size (n). The RAM model dictates that each simple operation (+, -, *, =, if, call) takes exactly 1 time step.",
                simpleExplanation: "Think of an ADT like the buttons on a microwave (Start, Stop, Defrost). You know what they do, but you don't care how the microwave is wired inside. The wiring is the Data Structure. Time complexity is just figuring out how much longer your code will run if you give it 10 times as much data.",
                advancedExplanation: "In rigorous complexity theory, an ADT is an algebra (a set equipped with operations). Implementations are homomorphic algebras. Complexity analysis is an asymptotic measurement of Turing Machine step counts or RAM model operations. Space complexity is often bounded by time complexity since one can only touch at most O(T(n)) memory cells in T(n) time.",
                realWorldExamples: ["A car's steering wheel and pedals (ADT) vs the engine and transmission (Implementation)", "A Vending Machine interface vs its internal mechanical structure"],
                visualExplanationHints: ["Draw a black box with inputs and outputs for ADT. Next to it, draw an exposed array or linked list for Data Structure.", "Plot y=x, y=x^2, and y=2^x on a graph to visually show how quickly algorithms degrade as input grows."],
                memoryTricks: ["ADT = 'Actions Defined, Type', DS = 'Data Stored'", "Sequential loops add (+), Nested loops multiply (*)"],
                conceptMaps: ["ADT -> Interface -> User View", "Data Structure -> Implementation -> Machine View", "Complexity -> Time -> Space -> Asymptotic Notations"],
                dependencyGraph: [],
                learningObjectives: ["Define ADT and Data Structure", "Differentiate between ADT and DS", "Calculate operations in basic iterative loops", "Define space and time complexity"],
                difficultyLevel: 2,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice calculating time complexities of various nested loops (especially dependent loops like i from 1 to n, j from 1 to i). Write the definitions of ADT in your own words.",
                examStrategy: "Always define ADT with an example (like Stack) when asked. For complexity questions, explicitly state the number of times the inner loop runs before writing the Big O.",
                pyqMapping: ["Define ADT.", "Differentiate between ADT and Data Structure.", "Find the time complexity of the following code snippet."],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "Is Array an ADT or Data Structure?", a: "Array is a Data Structure because it specifies contiguous memory allocation. 'List' is the corresponding ADT." },
                  { q: "Do we count array allocations in time complexity?", a: "Allocating a zero-initialized array in C/Java takes O(n) time, so yes." }
                ],
                commonMistakes: ["Confusing Space Complexity with Auxiliary Space. Space Complexity = Input Space + Auxiliary Space. Usually, exam questions ask for Auxiliary Space but call it Space Complexity."],
                typicalMisconceptions: ["People think O(1) means the code runs in 1 millisecond. It just means the time doesn't depend on the input size 'n'."]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 3,
                weightagePrediction: 5,
                topicDependency: 90,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 90,
                placementScore: 70,
                interviewScore: 80,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Systems Analyst"]
              }
            },
            {
              id: "dsa-u1-c1-t2",
              title: "Asymptotic Notations (O, Ω, Θ)",
              objectives: [
                "State the formal definitions of Big-O, Big-Omega and Big-Theta",
                "Prove simple bounds such as 3n² + 2n = O(n²) using constants c and n₀",
                "Compare functions asymptotically using limits",
              ],
              prerequisites: ["dsa-u1-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "f(n) = O(g(n)) ⇔ ∃ c > 0, n₀ : f(n) ≤ c·g(n) ∀ n ≥ n₀ (upper bound).",
                "Ω is the mirror lower bound; Θ means both O and Ω hold simultaneously.",
                "Limit test: if lim f/g is a finite non-zero constant → Θ; 0 → strictly O; ∞ → strictly Ω.",
                "Logarithm base never matters inside Big-O because log_a n = log_b n / log_b a (constant factor).",
              ],
              commonMistakes: [
                "Claiming O(n²) is 'wrong' for an O(n) algorithm — O is an upper bound, so it is technically true but not tight; exams want the TIGHT bound.",
                "Forgetting to state the constants c and n₀ in a formal proof — that is where most marks sit.",
              ],
              examTips: [
                "A 5-mark classic: 'Define O, Ω, Θ with graphs.' Practise drawing the three sandwich diagrams from memory.",
                "For proofs, pick c generously (e.g. c = sum of coefficient magnitudes) and n₀ = 1 — it almost always works.",
              ],
              knowledge: {
                officialSyllabus: "Asymptotic Notations: Big-O, Omega, and Theta. Best, Worst and Average Case Analysis.",
                deepExplanation: "Asymptotic notation describes the limiting behavior of a function when the argument tends towards a particular value or infinity. Big O (O) provides an asymptotic upper bound, indicating the algorithm's worst-case scenario. Big Omega (Ω) provides an asymptotic lower bound (best-case). Big Theta (Θ) means the function is bounded both above and below by the same mathematical family, representing a tight bound. Formal proofs require demonstrating the existence of constants c and n0 such that the inequalities hold for all n >= n0. The limit method (taking lim n->inf f(n)/g(n)) provides a mathematically rigorous way to establish these relationships without guessing constants.",
                simpleExplanation: "Big O is the ceiling—your code will never run slower than this. Big Omega is the floor—your code will never run faster than this. Big Theta means the ceiling and the floor are the same, so you know exactly how the code behaves as data grows.",
                advancedExplanation: "Little-o and little-omega represent STRICT bounds. f(n) = o(g(n)) means f(n) grows strictly slower than g(n) (lim f/g = 0). Asymptotic notation forms equivalence classes of functions. In complexity theory, we often abuse notation writing f(n) = O(g(n)) when we actually mean f(n) ∈ O(g(n)).",
                realWorldExamples: ["Big O: Budgeting for a trip (You won't spend MORE than $1000).", "Big Omega: A marathon (It will take AT LEAST 2 hours).", "Big Theta: A factory machine (It produces EXACTLY 50 widgets per hour)."],
                visualExplanationHints: ["Draw a graph with f(n) wedged between c1*g(n) (lower) and c2*g(n) (upper) starting from a crossover point n0. This visualizes Big Theta."],
                memoryTricks: ["O = Over (Upper), Omega = Origin (Lower), Theta = Tight (Exact).", "O is the worst case, so it's a pessimistic friend. Omega is the optimistic friend."],
                conceptMaps: ["Asymptotic Notations -> Big O (Upper Bound)", "Asymptotic Notations -> Omega (Lower Bound)", "Asymptotic Notations -> Theta (Tight Bound)"],
                dependencyGraph: ["dsa-u1-c1-t1"],
                learningObjectives: ["Define O, Ω, and Θ with mathematical notation", "Draw graphical representations of asymptotic bounds", "Calculate constants c and n0 for a given polynomial", "Use limits to compare asymptotic growth"],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Focus on writing the formal mathematical definitions without looking. Practice finding c and n0 for quadratic and cubic equations.",
                examStrategy: "Always include the graph when defining these notations. When proving O(n^2), set c to the sum of positive coefficients to easily find n0 = 1.",
                pyqMapping: ["Define asymptotic notations with their mathematical significance and graphs.", "Prove that 3n^2 + 4n + 5 = O(n^2)."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Why do we drop constants in Big O?", a: "Because as 'n' approaches infinity, the constant factor becomes insignificant compared to the growth rate of 'n'." },
                  { q: "Can an algorithm have different worst and best case time complexities but the same Big O?", a: "Yes. For example, insertion sort is O(n^2) worst case and Ω(n) best case, but we usually characterize it by its worst case, O(n^2)." }
                ],
                commonMistakes: ["Writing n0 = 0. 'n' represents input size, so it must be a positive integer, typically n0 >= 1.", "Writing f(n) <= c + g(n) instead of f(n) <= c * g(n)."],
                typicalMisconceptions: ["People assume O(n^2) means worst case, and Ω(n) means best case. Actually, O, Ω, and Θ can describe ANY case (best, worst, or average). We usually pair Worst-Case with Big O, but you CAN have a Big O of the best case (e.g., Best case of Insertion Sort is O(n))."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 25,
                averageStudyTime: 90,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: 100,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 7,
                retentionScore: 65,
                placementScore: 90,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Research Scientist", "Algorithm Engineer"]
              }
            },
            {
              id: "dsa-u1-c1-t3",
              title: "Arrays, Memory Layout & Address Calculation",
              objectives: [
                "Compute the address of A[i] and A[i][j] in row-major and column-major layouts",
                "Explain why array access is O(1) while insertion at the front is O(n)",
                "Represent lower/upper triangular and sparse matrices compactly",
              ],
              prerequisites: ["dsa-u1-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 80,
              notes: [
                "1-D: Addr(A[i]) = Base + (i − LB) × size.",
                "Row-major 2-D: Addr(A[i][j]) = Base + [(i − LB₁)·nCols + (j − LB₂)] × size; column-major swaps the roles.",
                "C stores arrays row-major; Fortran/MATLAB are column-major — the reason cache-friendly loops differ.",
                "A sparse matrix with k non-zeros stores triples (row, col, value) in O(k) instead of O(m·n).",
              ],
              commonMistakes: [
                "Ignoring non-zero lower bounds (LB) in address-calculation numericals — universities love LB = −3 style traps.",
                "Multiplying by element count instead of element SIZE in the final step.",
              ],
              examTips: [
                "Address calculation is a near-guaranteed 5-mark numerical: practise 3 row-major and 3 column-major examples until mechanical.",
                "Write the general formula first, then substitute — formula alone carries partial marks.",
              ],
              knowledge: {
                officialSyllabus: "Arrays: 1-D, 2-D, Memory representation, Address calculation in Row-Major and Column-Major order, Sparse Matrices.",
                deepExplanation: "Arrays map logical indices directly to physical memory addresses via arithmetic. This direct mapping gives the O(1) random access property. Row-major order stores rows contiguously (standard in C/C++, Python), while column-major order stores columns contiguously (Fortran, MATLAB). Accessing an array in a stride that violates its memory layout causes cache misses, drastically slowing down performance. Sparse matrices are arrays where the vast majority of elements are zero. Storing them as a dense 2D array wastes memory. Instead, they are mapped to a 1D array of triplets: (Row, Col, Value) which compresses space from O(N*M) to O(K) where K is the number of non-zero elements.",
                simpleExplanation: "An array is a row of contiguous lockers. If you know where locker #1 is (Base address) and how wide each locker is (size), you can instantly calculate the exact location of locker #10. In a 2D grid of lockers, you can either lay them out row-by-row (Row-major) or column-by-column (Column-major).",
                advancedExplanation: "Modern CPU architectures utilize cache lines (typically 64 bytes). Fetching A[0][0] pulls the next ~15 integers into the L1 cache. If you loop column-wise over a row-major matrix, every access causes a cache miss, meaning performance degrades by a factor of 10-50x. Address calculation polynomials generalize to N-dimensions via the Dope Vector concept.",
                realWorldExamples: ["A theater's seating arrangement (Row/Col layout).", "Spreadsheets stored efficiently (Sparse matrices only save the cells you type in, not the million empty cells)."],
                visualExplanationHints: ["Draw a 2D matrix flattening into a 1D tape measure. Color the first row red, second blue. Row-major shows red then blue. Col-major shows elements interlaced."],
                memoryTricks: ["Row Major = Multiply by Columns (to skip over them). Column Major = Multiply by Rows.", "Addr = Base + (Index * Size)"],
                conceptMaps: ["Arrays -> Contiguous Memory -> O(1) Access", "Arrays -> 2D Layout -> Row/Col Major", "Arrays -> Wasted Space -> Sparse Matrices"],
                dependencyGraph: ["dsa-u1-c1-t1"],
                learningObjectives: ["Calculate memory addresses for 1D, 2D, and 3D arrays", "Contrast Row-Major and Column-Major storage", "Design a 3-tuple representation for a Sparse Matrix", "Analyze the space efficiency of Sparse Matrices"],
                difficultyLevel: 2,
                estimatedStudyTime: 80,
                revisionStrategy: "Solve at least 5 numerical problems calculating addresses with lower bounds that are negative (e.g., A[-5...5]).",
                examStrategy: "Always state the formula before plugging in numbers. Explicitly state the values of Base, W (word size), L1 (lower bound row), and L2 (lower bound col).",
                pyqMapping: ["Given a 2D array A[-2...5][3...8] with base address 1000 and element size 4 bytes, find the address of A[2][5] in row-major order.", "What is a sparse matrix? Explain its representation with an example."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Why use Column-Major ever?", a: "Historical reasons (Fortran), and mathematical libraries (BLAS/LAPACK) use it. It's arbitrary, but you must iterate matching the layout." },
                  { q: "How do you add two sparse matrices?", a: "Like merging two sorted linked lists, aligning the row and col coordinates." }
                ],
                commonMistakes: ["Swapping the formulas for Row and Column major.", "Forgetting that 'N' in the Row-Major formula refers to the TOTAL columns, not the index bound."],
                typicalMisconceptions: ["Thinking 2D arrays exist in memory as a grid. All memory is 1-dimensional; 2D is a mathematical abstraction handled by the compiler."]
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 15,
                averageStudyTime: 70,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: 60,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 90,
                revisionInterval: 21,
                retentionScore: 80,
                placementScore: 40,
                interviewScore: 50,
                learningPriority: 80,
                careerMapping: ["Systems Programmer", "Game Developer"]
              }
            },
          ],
        },
        {
          id: "dsa-u1-c2",
          title: "Stacks & Queues",
          topics: [
            {
              id: "dsa-u1-c2-t1",
              title: "Stack ADT, Operations & Applications",
              objectives: [
                "Implement push, pop and peek over an array with overflow/underflow checks",
                "Trace recursion, undo systems and parenthesis matching as stack applications",
              ],
              prerequisites: ["dsa-u1-c1-t3"],
              difficulty: 2,
              importance: 5,
              estMinutes: 75,
              notes: [
                "LIFO discipline: the only accessible element is TOP.",
                "Array stack: push → top++ then write; pop → read then top−−; overflow when top == capacity − 1, underflow when top == −1.",
                "Applications: function-call stack, expression evaluation, balanced brackets, backtracking, browser history.",
                "Every operation is O(1) — the whole point of the structure.",
              ],
              commonMistakes: [
                "Incrementing top AFTER writing during push, corrupting index 0.",
                "Returning a value from pop without first checking underflow.",
              ],
              examTips: [
                "'Write push/pop with overflow & underflow' is a recurring 5-marker — reproduce the code with the two guard clauses highlighted.",
                "In parenthesis-matching traces, show the stack after EVERY character; examiners award marks per state.",
              ],
              knowledge: {
                officialSyllabus: "Stack ADT, Array implementation, Push, Pop, Peek, Overflow, Underflow, Applications: Parenthesis matching, Recursion handling.",
                deepExplanation: "A Stack is a LIFO (Last-In-First-Out) abstract data type. It restricts memory access to a single point called the 'top'. When implemented with an array, an integer pointer 'top' (initialized to -1) tracks the highest index. Push operations pre-increment 'top' and assign, while Pop operations read and post-decrement. The architectural restriction of a stack mirrors the hardware call stack used by CPUs to manage function returns and local variables, making it fundamental to parsing, recursion, and state backtracking (like DFS).",
                simpleExplanation: "Think of a stack of cafeteria plates. You can only put a new plate on the top (Push), and you can only take a plate off the top (Pop). If the spring-loaded dispenser is empty, you can't take a plate (Underflow). If it's hitting the ceiling, you can't add one (Overflow).",
                advancedExplanation: "In OS and Compilers, stacks are used for activation records. When a function calls another, the caller's state is pushed onto the call stack. A hardware stack uses specialized registers (RSP in x86). If 'top' exceeds the allocated memory segment, a stack overflow fault (SIGSEGV) is thrown.",
                realWorldExamples: ["Browser Back Button (pops the last URL)", "Undo feature in Word Processors (Ctrl+Z)", "Syntax checking in IDEs (matching curly braces)"],
                visualExplanationHints: ["Draw a vertical tube closed at the bottom. Show elements dropping in and resting on top of each other. Show an arrow pointing to the topmost element labeled 'TOP'."],
                memoryTricks: ["Push = Put in, Pop = Pull out", "LIFO = Last In, First Out (Last guy to arrive gets served first)"],
                conceptMaps: ["Stack -> LIFO -> Push/Pop", "Stack -> Array Implementation -> Top Pointer", "Stack -> Applications -> Parenthesis / Recursion"],
                dependencyGraph: ["dsa-u1-c1-t1"],
                learningObjectives: ["Write C/C++ code for array-based Push and Pop", "Implement balanced parenthesis checker using a stack", "Identify scenarios where LIFO behavior is required"],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Write out the Push and Pop functions by hand. Ensure you explicitly check `if(top == MAX - 1)` for overflow and `if(top == -1)` for underflow.",
                examStrategy: "If asked for applications, don't just list them. Explain *how* the stack is used (e.g., 'In recursion, the stack stores the return address of the calling function').",
                pyqMapping: ["Write an algorithm for PUSH and POP operations on a stack.", "Explain any two applications of Stack.", "Check if the expression '{[()]}' is balanced using a stack trace."],
                weightage: 7,
                frequentlyAskedQuestions: [
                  { q: "Why is top initialized to -1?", a: "Because arrays are 0-indexed. If top was 0, it would mean there is an element at index 0. -1 signifies empty." },
                  { q: "Can we access the middle element of a stack?", a: "Not directly. By definition of the ADT, you must pop all elements above it." }
                ],
                commonMistakes: ["Doing `arr[top] = val; top++;` instead of `top++; arr[top] = val;` when top starts at -1.", "Forgetting to return an error/sentinel value on underflow."],
                typicalMisconceptions: ["Believing stacks are slow because you can only access the top. Stacks are extremely fast (O(1)) exactly *because* you don't have to search for where to insert/delete."]
              },
              intelligence: {
                difficultyPrediction: 15,
                failureProbability: 5,
                averageStudyTime: 50,
                expectedMarks: 6,
                weightagePrediction: 8,
                topicDependency: 85,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 95,
                revisionInterval: 30,
                retentionScore: 90,
                placementScore: 75,
                interviewScore: 80,
                learningPriority: 90,
                careerMapping: ["Software Engineer", "Compiler Engineer"]
              }
            },
            {
              id: "dsa-u1-c2-t2",
              title: "Infix, Prefix & Postfix Conversion and Evaluation",
              objectives: [
                "Convert infix expressions to postfix/prefix using the operator stack algorithm",
                "Evaluate a postfix expression in a single left-to-right scan",
              ],
              prerequisites: ["dsa-u1-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Precedence: ^ (right-assoc) > × ÷ % > + − ; pop equal precedence for left-assoc operators, don't pop for right-assoc.",
                "Postfix evaluation: operand → push; operator → pop b, pop a, push (a op b). Order matters: FIRST pop is the RIGHT operand.",
                "Prefix conversion trick: reverse the infix (swapping brackets), convert to postfix, reverse the result.",
                "A valid postfix expression of n operands has exactly n − 1 binary operators.",
              ],
              commonMistakes: [
                "Computing b op a instead of a op b after popping — flips subtraction/division answers.",
                "Popping '(' into the output during conversion; the parenthesis is discarded, never emitted.",
              ],
              examTips: [
                "Show the three-column trace (symbol | stack | output) — it is the marking scheme itself.",
                "Practise A+B*(C^D−E) style expressions with ^ to master right-associativity, a favourite trap.",
              ],
              knowledge: {
                officialSyllabus: "Expression Evaluation: Infix, Prefix, and Postfix Notations, Conversion from Infix to Postfix, Evaluation of Postfix Expression.",
                deepExplanation: "Infix notation (A+B) is human-readable but requires complex parsing rules (BODMAS, parenthesis) for computers. Postfix (AB+) and Prefix (+AB) notations are parenthesis-free and implicitly encode precedence. Converting Infix to Postfix uses the Shunting-Yard algorithm: operands go straight to output, while operators are pushed to a stack based on precedence and associativity. When an operator is encountered, higher or equal precedence operators on the stack are popped to the output. Left-to-right evaluation of Postfix uses an operand stack: push operands, and when an operator is found, pop the top two operands, apply the operator, and push the result.",
                simpleExplanation: "Infix is normal math: 2 + 3. Postfix is calculator math: 2 3 +. The benefit of postfix is you never need brackets. You just read left to right. If you see a number, keep it. If you see a plus sign, add the last two numbers you kept.",
                advancedExplanation: "Right-associative operators (like exponentiation `^`) break the standard Shunting-Yard popping rule. Instead of popping operators of EQUAL precedence, you only pop strictly GREATER precedence. Postfix evaluation is a classic example of a pushdown automaton parsing a context-free grammar.",
                realWorldExamples: ["Reverse Polish Notation (RPN) calculators built by HP.", "Compilers generating Abstract Syntax Trees (AST) naturally traverse them in post-order to generate assembly instructions."],
                visualExplanationHints: ["Draw a 3-column table: Symbol Scanned, Operator Stack, Postfix Output. Animate operators moving from stack to output when pushed out by lower-precedence incoming operators."],
                memoryTricks: ["Postfix Evaluate: POP 1st = Right Operand, POP 2nd = Left Operand. (a = pop, b = pop -> compute b op a)"],
                conceptMaps: ["Infix -> Shunting Yard -> Postfix", "Postfix -> Operand Stack -> Evaluation"],
                dependencyGraph: ["dsa-u1-c2-t1"],
                learningObjectives: ["Convert complex infix expressions to postfix manually", "Evaluate a numerical postfix expression using a stack", "Apply associativity rules (Left-to-Right vs Right-to-Left) correctly in conversions"],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice doing the 3-column table trace. Focus heavily on expressions containing `^` (exponentiation) and brackets.",
                examStrategy: "Always draw the table. Do not skip steps. If you convert it in your head and write the final answer, you will lose marks if it's wrong, and you will get zero partial credit. The table IS the answer.",
                pyqMapping: ["Convert Infix to Postfix: A + (B * C - (D / E ^ F) * G) * H", "Evaluate the postfix expression: 5 3 + 8 2 / *"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Why does the first popped element become the RIGHT operand?", a: "Because in a stack, the most recently pushed item was the right-side number in the original left-to-right expression." },
                  { q: "Do we push parentheses to the output?", a: "No. Parentheses dictate stack behavior (push '(', pop until '(' on ')'), but they are discarded from the final string." }
                ],
                commonMistakes: ["Popping equal precedence operators for right-associative operators (like `^`).", "Reversing the operands during division or subtraction (e.g., evaluating `8 2 /` as `2 / 8` instead of `8 / 2`)."],
                typicalMisconceptions: ["Assuming prefix conversion is just reading left-to-right and swapping logic. True prefix conversion requires reversing the input string, doing the algorithm with adjusted associativity, and reversing the output."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 20,
                averageStudyTime: 80,
                expectedMarks: 8,
                weightagePrediction: 12,
                topicDependency: 90,
                conceptConfidence: 65,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 10,
                retentionScore: 70,
                placementScore: 85,
                interviewScore: 60,
                learningPriority: 95,
                careerMapping: ["Compiler Engineer", "Software Developer"]
              }
            },
            {
              id: "dsa-u1-c2-t3",
              title: "Queues, Circular Queues & Deques",
              objectives: [
                "Implement a linear and circular queue over an array",
                "Explain why circular queues fix the 'false overflow' problem",
                "Differentiate deque, priority queue and simple queue use-cases",
              ],
              prerequisites: ["dsa-u1-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 85,
              notes: [
                "FIFO: insert at REAR, delete at FRONT.",
                "Linear array queue wastes freed cells → 'false overflow'; circular queue reuses them via modulo arithmetic.",
                "Circular: rear = (rear + 1) % N on enqueue; front = (front + 1) % N on dequeue; full when (rear + 1) % N == front (one slot sacrificed).",
                "Deque allows insert/delete at both ends; input-restricted and output-restricted variants are definition favourites.",
              ],
              commonMistakes: [
                "Using count-free full/empty tests incorrectly — with the sacrificial-slot scheme a queue of capacity N holds N − 1 items.",
                "Forgetting to reset front/rear to −1 when the last element leaves a linear queue.",
              ],
              examTips: [
                "Draw the circular queue as a clock face in answers — examiners reward the diagram.",
                "Be ready to state ALL four circular-queue conditions: empty, full, enqueue update, dequeue update.",
              ],
              knowledge: {
                officialSyllabus: "Queue ADT, Linear Queue, Circular Queue, Deque, Priority Queue, Operations and Implementations, Applications of Queues.",
                deepExplanation: "A Queue is a FIFO (First-In-First-Out) ADT. A simple linear array implementation uses two pointers: 'front' and 'rear'. Elements are inserted at 'rear' and removed from 'front'. This leads to 'false overflow', where the queue appears full (rear == MAX-1) but empty spaces exist at the beginning due to deletions. Circular Queues solve this by mapping the array logically into a ring using modulo arithmetic `(index + 1) % MAX`. A Deque (Double-Ended Queue) allows insertions and deletions at both ends, generalizing stacks and queues.",
                simpleExplanation: "A queue is a line at a ticket counter. First person in line gets the ticket first. But if the line is moving inside a fixed room (array), eventually people reach the back wall. Instead of refusing new people, a circular queue tells new arrivals to wrap around and stand in the empty spots at the front of the room.",
                advancedExplanation: "Ring buffers (Circular Queues) are lock-free synchronization primitives for Single-Producer Single-Consumer (SPSC) systems in OS kernels and high-frequency trading. By keeping 'front' and 'rear' on separate cache lines, concurrent access is highly performant. The 'sacrificial slot' approach (leaving 1 empty space) avoids the ambiguity of front == rear meaning both 'empty' and 'full'.",
                realWorldExamples: ["Printer spooling (jobs printed in order)", "CPU Task Scheduling (Round Robin)", "Customer Support Call Centers"],
                visualExplanationHints: ["Draw a circular queue as a pizza divided into slices. Show 'front' and 'rear' arrows chasing each other clockwise."],
                memoryTricks: ["Queue = Line. FIFO = First In First Out.", "Circular Array Index = (Index + 1) % Size"],
                conceptMaps: ["Queue -> FIFO -> Linear (False Overflow) -> Circular (Modulo)", "Deque -> Insert/Delete Both Ends"],
                dependencyGraph: ["dsa-u1-c2-t1"],
                learningObjectives: ["Explain 'False Overflow' and how Circular Queues solve it", "Write C/C++ code for Enqueue and Dequeue on a Circular Queue", "List applications for Queues and Priority Queues"],
                difficultyLevel: 3,
                estimatedStudyTime: 85,
                revisionStrategy: "Write the conditions for EMPTY and FULL for a circular queue. This is the most frequently tested code snippet.",
                examStrategy: "If asked to compare Linear and Circular queues, draw a linear array with empty blocks on the left and rear at the end, explicitly labeling it 'False Overflow'.",
                pyqMapping: ["What is false overflow in a queue? How is it resolved?", "Write C code to insert and delete elements in a Circular Queue.", "Explain Deque and its types."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Why use the modulo operator?", a: "It naturally wraps the index back to 0 when it hits MAX, avoiding an explicit if-statement." },
                  { q: "What is an input-restricted deque?", a: "Insertion at one end only, deletion at both ends." }
                ],
                commonMistakes: ["Failing to handle the special case of enqueueing the VERY FIRST element (must set front = 0, rear = 0).", "Failing to reset front and rear to -1 when dequeueing the LAST element."],
                typicalMisconceptions: ["Thinking Priority Queues are just Queues. Priority Queues are usually implemented as Heaps, not arrays, because inserting in priority order takes O(n) in a standard array."]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 15,
                averageStudyTime: 70,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 80,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 75,
                placementScore: 80,
                interviewScore: 85,
                learningPriority: 85,
                careerMapping: ["Systems Software Engineer", "Backend Developer"]
              }
            },
          ],
        },
      ],
    },
    {
      id: "dsa-u2",
      number: 2,
      title: "Linked Lists & Recursion",
      weightage: 20,
      outcomes: [
        "Build and manipulate singly, doubly and circular linked lists with pointer diagrams",
        "Design recursive solutions and reason about their call stacks",
      ],
      chapters: [
        {
          id: "dsa-u2-c1",
          title: "Linked Lists",
          topics: [
            {
              id: "dsa-u2-c1-t1",
              title: "Singly Linked Lists: Insert, Delete, Traverse, Reverse",
              objectives: [
                "Perform insertion/deletion at head, tail and position k with correct pointer order",
                "Reverse a list iteratively with three pointers",
                "Compare array vs linked list trade-offs quantitatively",
              ],
              prerequisites: ["dsa-u1-c1-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Node = data + next pointer; the list is reached only through HEAD.",
                "Golden rule of insertion: connect the NEW node's next FIRST, then redirect the previous pointer — otherwise the rest of the list is lost.",
                "Deletion at position k needs the (k−1)th node; keep a trailing 'prev' pointer while traversing.",
                "Iterative reverse: prev = NULL; while (curr) { next = curr->next; curr->next = prev; prev = curr; curr = next; } — HEAD becomes prev.",
                "vs arrays: O(1) insert/delete at known node but O(n) access; no wasted capacity but per-node pointer overhead.",
              ],
              commonMistakes: [
                "Updating head->next before saving the old next pointer — the classic 'lost list' bug.",
                "Forgetting the empty-list and single-node special cases in delete routines.",
              ],
              examTips: [
                "Always draw before/after pointer diagrams; universities allocate ~40% of the marks to the diagram.",
                "The 3-pointer reversal is a top-3 PYQ across universities — be able to dry-run it on a 4-node list in under 2 minutes.",
              ],
              knowledge: {
                officialSyllabus: "Singly Linked List, Insertion, Deletion, Traversal, Reversing a linked list, Array vs Linked List.",
                deepExplanation: "A Singly Linked List (SLL) is a collection of dynamically allocated nodes spread across the heap memory. Each node contains data and a pointer (or reference) to the next node. The list is completely defined by a single 'head' pointer. Because memory is not contiguous, you lose O(1) random access (indexing takes O(n) time). However, you gain O(1) insertion and deletion at any known point (assuming you have a pointer to the preceding node). Reversing a linked list in-place is a canonical algorithmic exercise utilizing three sliding pointers: 'prev', 'curr', and 'next' to invert the direction of the 'next' links without allocating new nodes.",
                simpleExplanation: "Imagine a treasure hunt. Instead of all the clues being in one notebook (Array), the first clue tells you where to walk to find the second clue. The second tells you where to find the third. If you want to insert a new clue in the middle, you just change the destination written on the previous clue.",
                advancedExplanation: "In low-level systems (like the Linux kernel), intrusive linked lists are used, where the 'next' pointers are embedded inside the data structs themselves, avoiding the overhead of separate node allocations. While arrays benefit from hardware prefetching (spatial locality), traversing a linked list causes frequent cache misses, making it practically slower than an array for small to medium datasets despite theoretical O(n) equivalency.",
                realWorldExamples: ["Dynamic memory allocation chains in an OS", "A music player playlist (playing 'next' track)", "Chaining method in Hash Tables"],
                visualExplanationHints: ["Draw boxes with an arrow pointing from the right half of one box to the left half of the next. When inserting, use a red pen to cross out the old arrow and draw two new ones in a V-shape."],
                memoryTricks: ["Insertion Rule: Right Hand First. (Connect new node to the right side first, then bring the left side to point to new node).", "Reversal Pointers: Prev -> NULL, Curr -> Head, Next -> Curr.Next"],
                conceptMaps: ["Linked List -> Nodes -> Data + Next Pointer", "Operations -> Insert (O(1)) / Delete (O(1)) / Search (O(n))"],
                dependencyGraph: ["dsa-u1-c1-t3"],
                learningObjectives: ["Write C struct definitions for a Node", "Implement void insertAt(int pos, int data)", "Implement Node* reverseList(Node* head)", "Contrast SLL with Arrays concerning spatial locality"],
                difficultyLevel: 3,
                estimatedStudyTime: 110,
                revisionStrategy: "Draw a 4-node list on paper. Without looking at code, physically draw the arrows changing for 'insert at position 2', then translate your drawings into C code.",
                examStrategy: "Always explicitly handle `if (head == NULL)` at the start of your functions. For deletion, remember to call `free()` or `delete` to avoid memory leak penalties in grading.",
                pyqMapping: ["Write an algorithm to reverse a singly linked list.", "Differentiate between Arrays and Linked Lists.", "Write a C function to delete the kth node from a Linked List."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Why use pointers instead of normal variables?", a: "Because you don't know how many nodes you need at compile time. Pointers allow you to grab heap memory at runtime." },
                  { q: "What happens if you lose the head pointer?", a: "The entire list becomes unreachable, causing a severe memory leak (in C/C++) or triggering Garbage Collection (in Java/Python)." }
                ],
                commonMistakes: ["Writing `head = head->next` during traversal, permanently destroying the reference to the start of the list. Always use a temporary pointer `curr = head`.", "Using `curr->next` when `curr` is NULL (Segmentation Fault)."],
                typicalMisconceptions: ["Thinking Linked Lists use less memory than arrays. Actually, they often use MORE memory because every element requires an extra 4-8 bytes for the pointer."]
              },
              intelligence: {
                difficultyPrediction: 40,
                failureProbability: 25,
                averageStudyTime: 90,
                expectedMarks: 8,
                weightagePrediction: 10,
                topicDependency: 95,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 7,
                retentionScore: 65,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Systems Programmer"]
              }
            },
            {
              id: "dsa-u2-c1-t2",
              title: "Doubly & Circular Linked Lists",
              objectives: [
                "Maintain prev and next pointers through insertions and deletions",
                "Implement Josephus-style traversals over circular lists",
              ],
              prerequisites: ["dsa-u2-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 90,
              notes: [
                "DLL node: prev | data | next — deletion of a KNOWN node is O(1) because both neighbours are reachable.",
                "DLL insert between p and q updates FOUR pointers; write them in a fixed order to avoid misses.",
                "Circular SLL: last->next == head; traversal terminates with do…while (curr != head), not while (curr != NULL).",
                "Circular DLL powers LRU caches and music playlists — a favourite 'applications' question.",
              ],
              commonMistakes: [
                "Updating only 3 of the 4 pointers in DLL insertion (usually forgetting newNode->prev).",
                "Using while(curr != NULL) on a circular list — infinite loop; there is no NULL.",
              ],
              examTips: [
                "Tabulate SLL vs DLL vs CLL (memory, backward traversal, delete-known-node cost) — a recurring 5-mark comparison.",
                "For circular list code, explicitly show the empty-list insert case; it is the marking scheme's hidden checkpoint.",
              ],
              knowledge: {
                officialSyllabus: "Doubly Linked List, Circular Linked List, Insertion, Deletion, and Applications.",
                deepExplanation: "A Doubly Linked List (DLL) node contains two pointers: 'prev' and 'next'. This permits O(1) backward traversal and allows O(1) deletion of a node if you only have a pointer to that node (since you can reach its predecessor). The cost is double the pointer overhead and more complex pointer manipulation (4 pointer updates for insertion). A Circular Linked List (CLL) connects the tail's 'next' pointer back to the 'head', eliminating NULL terminators. This is ideal for round-robin scheduling algorithms. A Circular Doubly Linked List combines both, forming a continuous bidirectional loop.",
                simpleExplanation: "Doubly Linked List: Everyone in line holds hands with the person in front of them AND the person behind them. You can walk forwards or backwards. Circular Linked List: The line is a circle. The last person holds hands with the first person.",
                advancedExplanation: "Linux kernel uses the `list_head` struct which is a circular doubly linked list. The advantage of CDLL in OS kernels is that inserting at the tail is trivially O(1) because the tail is just `head->prev`. DLLs are crucial in implementing LRU (Least Recently Used) caches, where a node must be quickly extracted from the middle and moved to the front (O(1) with DLL + Hash Map).",
                realWorldExamples: ["Browser History (Back and Forward buttons - DLL)", "Alt+Tab Window Switcher (CLL)", "Multiplayer board games taking turns (CLL)"],
                visualExplanationHints: ["DLL: Draw boxes with three segments (prev, data, next) and two arrows between every adjacent box.", "CLL: Draw a curved arrow from the last node all the way back to the first node."],
                memoryTricks: ["DLL Insertion: 4 pointers. New.Next, New.Prev, PrevNode.Next, NextNode.Prev.", "CLL loop condition: `do { ... } while (curr != head);`"],
                conceptMaps: ["SLL -> DLL (Bidirectional, Extra Space)", "SLL -> CLL (No NULL, Round Robin)"],
                dependencyGraph: ["dsa-u2-c1-t1"],
                learningObjectives: ["Write the 4 pointer updates for DLL insertion flawlessly", "Write a traversal loop for a Circular Linked List", "Identify when to choose DLL over SLL based on requirements"],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Write the code to delete a node 'X' from a DLL given ONLY a pointer to 'X'. Notice how you don't need to traverse from head.",
                examStrategy: "If asked to compare SLL and DLL, use a table. Points of comparison: Direction of traversal, Memory per node, Deletion complexity of a known node, Complexity of insertion code.",
                pyqMapping: ["Explain Doubly Linked List. Write an algorithm to insert a node at the end.", "Compare Singly, Doubly, and Circular Linked Lists."],
                weightage: 6,
                frequentlyAskedQuestions: [
                  { q: "Do Circular Lists have a 'head'?", a: "Yes, you still need one pointer (usually called head or tail) to enter the circle, otherwise it's lost in memory." },
                  { q: "How do you avoid infinite loops in CLL?", a: "By saving the entry point (head) and looping until your current pointer wraps around and equals head again." }
                ],
                commonMistakes: ["Dereferencing `curr->next->prev` without checking if `curr->next` is NULL (in a non-circular DLL).", "Failing to update `head` when deleting the first node in a CLL (you must also update the last node's next pointer)."],
                typicalMisconceptions: ["Thinking DLL is inherently 'faster'. It's only faster for specific operations (like backward traversal or deleting a known node). For basic traversal, it's the same speed but uses more cache memory."]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 15,
                averageStudyTime: 70,
                expectedMarks: 6,
                weightagePrediction: 6,
                topicDependency: 85,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 70,
                interviewScore: 75,
                learningPriority: 80,
                careerMapping: ["Systems Software Engineer", "Game Developer"]
              }
            },
            {
              id: "dsa-u2-c1-t3",
              title: "Applications: Polynomials & Sparse Matrices",
              objectives: [
                "Represent and add polynomials stored as sorted linked lists",
                "Store sparse matrices as lists of (row, col, value) triples",
              ],
              prerequisites: ["dsa-u2-c1-t1"],
              difficulty: 3,
              importance: 3,
              estMinutes: 70,
              notes: [
                "Polynomial node = (coefficient, exponent, next), kept in DECREASING exponent order.",
                "Addition is a two-pointer merge: equal exponents → add coefficients (drop if 0); otherwise copy the larger exponent forward.",
                "Sparse matrix linked form: one list per row (or a header list of rows), each node (col, value).",
                "Multiplying polynomials multiplies every term pair then combines like exponents — O(m·n) terms before combining.",
              ],
              commonMistakes: [
                "Keeping zero-coefficient nodes after addition — they must be skipped.",
                "Assuming both polynomials have the same length in the merge loop and dropping leftovers.",
              ],
              examTips: [
                "Show the merge as a table of (p1 exp, p2 exp, action) — fast and mark-friendly.",
                "Memorise one worked example: (3x³ + 2x + 5) + (4x² − 2x + 1) = 3x³ + 4x² + 6 — reuse it as your answer's illustration.",
              ],
              knowledge: {
                officialSyllabus: "Applications of Linked Lists: Polynomial representation and addition, Sparse Matrix representation.",
                deepExplanation: "Polynomials of the form c1*x^e1 + c2*x^e2... can be represented as a linked list where each node holds (coefficient, exponent, next). The list is maintained strictly in descending order of exponents. Addition mimics the merge step of Merge Sort: compare exponents of the two lists. If equal, add coefficients. If one is larger, append it and advance that pointer. Sparse Matrices, which have primarily zero elements, are represented using an Array of Linked Lists (or a 2D linked list orthogonal structure) where each node stores (column_index, value). This drastically reduces space from O(M*N) to O(E) where E is the number of non-zero edges.",
                simpleExplanation: "Instead of writing `3x^100 + 5x^2`, an array would need 101 spaces (with 99 zeros). A linked list just needs 2 nodes: one for [3, 100] and one for [5, 2]. To add two polynomials, just walk down both lists simultaneously and match the exponents.",
                advancedExplanation: "The polynomial addition algorithm is essentially a relational JOIN on the 'exponent' key. The time complexity is strictly bounded by O(N + M) where N and M are the number of terms. Orthogonal list representation of sparse matrices connects nodes both horizontally (by row) and vertically (by column), enabling fast row and column vector multiplications essential for high-performance scientific computing.",
                realWorldExamples: ["Symbolic mathematics engines like Wolfram Alpha or SymPy", "Graph processing algorithms (Adjacency Lists are essentially sparse matrix linked representations)"],
                visualExplanationHints: ["Draw two linked lists with nodes labeled `[Coeff | Exp | Next]`. Draw arrows showing the two-pointer comparison moving down the lists to create a third result list."],
                memoryTricks: ["Poly Add: Compare Exp. If > -> Copy Top. If < -> Copy Bottom. If == -> Add Coeffs.", "Sparse Node: (Row, Col, Val, Next)"],
                conceptMaps: ["Linked List -> Polynomials -> Coeff/Exp", "Linked List -> Sparse Matrix -> Row/Col/Val"],
                dependencyGraph: ["dsa-u2-c1-t1"],
                learningObjectives: ["Define a struct for a Polynomial Node", "Trace the O(M+N) algorithm for polynomial addition", "Map a 2D sparse grid into an array of linked lists"],
                difficultyLevel: 3,
                estimatedStudyTime: 70,
                revisionStrategy: "Write out the `while(p1 != NULL && p2 != NULL)` loop for polynomial addition. Pay special attention to the three cases: `p1->exp > p2->exp`, `<`, and `==`.",
                examStrategy: "Always provide a visual trace of adding two polynomials. If you just write the code without tracing, the examiner might dock marks. Example: `P1 = 5x^2 + 3`, `P2 = 4x^2 + 2x`.",
                pyqMapping: ["Write an algorithm to add two polynomials using linked lists.", "How are sparse matrices represented using linked lists?"],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "What if the result of adding coefficients is zero?", a: "Do not add a node for it in the resultant list. A term with a zero coefficient shouldn't exist." },
                  { q: "Why use linked lists instead of arrays for polynomials?", a: "Because a polynomial like `x^1000 + 1` would require an array of size 1001, wasting 999 slots of memory." }
                ],
                commonMistakes: ["Forgetting the two `while` loops at the end to append the remaining terms of P1 or P2 if they are of different lengths.", "Not keeping the input lists sorted by exponent, which breaks the O(M+N) merge logic."],
                typicalMisconceptions: ["Assuming polynomial multiplication is as easy as addition. Multiplication requires O(M*N) time, multiplying every term in P1 by every term in P2, then re-sorting and merging like terms."]
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 5,
                weightagePrediction: 6,
                topicDependency: 85,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 21,
                retentionScore: 80,
                placementScore: 50,
                interviewScore: 40,
                learningPriority: 60,
                careerMapping: ["Scientific Computing", "Database Engineer"]
              }
            },
          ],
        },
        {
          id: "dsa-u2-c2",
          title: "Recursion",
          topics: [
            {
              id: "dsa-u2-c2-t1",
              title: "Recursion Fundamentals & the Call Stack",
              objectives: [
                "Identify base case and recursive case in any recursive definition",
                "Trace stack frames of factorial, Fibonacci and Tower of Hanoi",
                "Convert simple recursions to iterations and vice versa",
              ],
              prerequisites: ["dsa-u1-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 95,
              notes: [
                "Every call pushes a frame (params, locals, return address); deepest recursion depth = peak stack space.",
                "Tower of Hanoi: move(n) = 2·move(n−1) + 1 ⇒ exactly 2ⁿ − 1 moves; the proof by induction is a PYQ.",
                "Naive Fibonacci is O(2ⁿ) because subproblems repeat — the standard motivation for memoisation/DP.",
                "Tail recursion does its work BEFORE the recursive call, so compilers can reuse the frame.",
              ],
              commonMistakes: [
                "Writing the recursive case first and forgetting the base case → infinite recursion / stack overflow.",
                "In Hanoi, mixing up auxiliary and destination pegs when writing the two recursive calls.",
              ],
              examTips: [
                "For 'trace the recursion' questions draw the call TREE, not just the sequence — it shows repeated work explicitly.",
                "State the recurrence AND its closed form: T(n) = T(n−1) + O(1) = O(n) for factorial; T(n) = 2T(n−1) + 1 = O(2ⁿ) for Hanoi.",
              ],
              knowledge: {
                officialSyllabus: "Recursion: Definition, Base Case, Recursive Step, Call Stack execution, Tower of Hanoi, Tail Recursion.",
                deepExplanation: "Recursion is a declarative approach where a problem is defined in terms of smaller instances of itself. Every recursive function must have two parts: the Base Case (terminating condition) and the Recursive Step. At the machine level, recursion is executed using the CPU's Call Stack. Every function invocation pushes an 'Activation Record' (parameters, local variables, return address). If the base case is missing or unreachable, the stack overflows. Tail Recursion is a special case where the recursive call is the absolute final instruction. Modern compilers (using Tail Call Optimization) optimize this into a simple iterative loop, using O(1) stack space instead of O(N).",
                simpleExplanation: "Recursion is like looking into two parallel mirrors—you see an infinite tunnel. To stop it from being infinite, you need a rule to stop looking (Base Case). When a function calls itself, it pauses, leaves a bookmark, and starts a fresh copy of itself. When the base case hits, it goes backward, picking up all the bookmarks.",
                advancedExplanation: "Recursion naturally traverses trees (e.g., File Systems, DOM, ASTs). The Tower of Hanoi recurrence relation is T(n) = 2T(n-1) + 1, resolving to O(2^n). While elegant, naive recursion for overlapping subproblems (like Fibonacci) results in massive redundant computation, forming an exponential execution tree. This necessitates Dynamic Programming (Memoization).",
                realWorldExamples: ["Russian Nesting Dolls", "Traversing a computer's directory structure", "Parsing JSON or XML documents"],
                visualExplanationHints: ["Draw a stack of function boxes. Show how `fact(3)` waits for `fact(2)`, which waits for `fact(1)`. Then show the values tumbling back down to resolve."],
                memoryTricks: ["No Base Case = Stack Overflow", "Tail Recursion: The call is the TAIL of the function (nothing left to do after it returns)"],
                conceptMaps: ["Recursion -> Base Case + Recursive Step", "Recursion -> Call Stack -> Space Complexity", "Recursion -> Tail Call Optimization"],
                dependencyGraph: ["dsa-u1-c2-t1"],
                learningObjectives: ["Write recursive functions for mathematical sequences", "Draw a recursion tree for Fibonacci and Tower of Hanoi", "Differentiate between Direct, Indirect, and Tail Recursion"],
                difficultyLevel: 3,
                estimatedStudyTime: 95,
                revisionStrategy: "Draw the recursion tree for `Hanoi(3, 'A', 'C', 'B')`. Trace every single function call and print output in order.",
                examStrategy: "If a question asks for output of a recursive function, DRAW A TREE. Do not try to hold the state in your head; you will lose track of where the return addresses point.",
                pyqMapping: ["Explain Tower of Hanoi problem using recursion.", "What is tail recursion? Why is it better?", "Trace the recursive execution of Fibonacci(4)."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Is recursion always slower than iteration?", a: "Generally yes, due to stack frame allocation overhead. However, with Tail Call Optimization, they compile to identical machine code." },
                  { q: "How many disks can a computer solve in Hanoi?", a: "Since it's O(2^n), n=64 disks would take 584 billion years at 1 billion moves per second." }
                ],
                commonMistakes: ["Placing code AFTER the recursive call and expecting it to run on the way 'down' the stack. Code after the call runs on the way 'up' (backtracking).", "Forgetting the `return` keyword in the recursive step (e.g., `fact(n-1);` instead of `return n * fact(n-1);`)."],
                typicalMisconceptions: ["Assuming recursion happens in parallel. It is strictly sequential and deeply nested."]
              },
              intelligence: {
                difficultyPrediction: 40,
                failureProbability: 20,
                averageStudyTime: 85,
                expectedMarks: 7,
                weightagePrediction: 8,
                topicDependency: 95,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 10,
                retentionScore: 75,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Algorithm Designer"]
              }
            },
            {
              id: "dsa-u2-c2-t2",
              title: "Divide & Conquer Thinking (Binary Search, Merge Pattern)",
              objectives: [
                "Apply the divide–conquer–combine template to searching",
                "Derive T(n) = T(n/2) + O(1) = O(log n) for binary search",
              ],
              prerequisites: ["dsa-u2-c2-t1", "dsa-u1-c1-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 75,
              notes: [
                "Binary search REQUIRES sorted input; each comparison halves the search space.",
                "Correct mid to avoid overflow: mid = low + (high − low) / 2.",
                "Recurrences you must recognise on sight: T(n)=T(n/2)+c → O(log n); T(n)=2T(n/2)+cn → O(n log n).",
                "The merge pattern (split, solve halves, combine linearly) previews merge sort in Unit 4 and Master Theorem in DAA.",
              ],
              commonMistakes: [
                "Using low <= high vs low < high inconsistently, causing off-by-one infinite loops.",
                "Applying binary search to unsorted data in trick questions.",
              ],
              examTips: [
                "Dry-run binary search on an 8-element array showing (low, mid, high) per step — 3 iterations max, easy full marks.",
                "If asked 'why O(log n)?', answer via the halving argument: n → n/2 → n/4 → … → 1 takes log₂n steps.",
              ],
              knowledge: {
                officialSyllabus: "Divide and Conquer Paradigm, Binary Search Algorithm, Time Complexity of Binary Search.",
                deepExplanation: "Divide and Conquer involves three steps: Divide the problem into subproblems, Conquer (solve) the subproblems recursively, and Combine the results. Binary Search represents a degenerate form of this (Decrease and Conquer) because it only recurses on ONE half, discarding the other. By comparing the target to the middle element `mid`, it guarantees the search space is cut in half at every step. This yields the recurrence T(n) = T(n/2) + O(1), which resolves to O(log n) time complexity. Integer overflow is a critical bug in naive implementations: `mid = (low + high) / 2` can overflow if `low + high` exceeds INT_MAX. The safe formula is `mid = low + (high - low) / 2`.",
                simpleExplanation: "Looking for a word in a dictionary. You open it to the exact middle. If the word you want is alphabetically earlier, you rip the dictionary in half and throw away the back half. Then you open the remaining half to its middle. You repeat this until you find the word. Because you destroy half the problem each time, it is incredibly fast.",
                advancedExplanation: "Binary search can be applied to ANY monotonic search space, not just arrays. This is called 'Binary Search on Answer'. If a predicate function P(x) is False for all x < k, and True for all x >= k, binary search can find 'k' in O(log(Range)). This is a staple in competitive programming.",
                realWorldExamples: ["Git Bisect (finding the exact commit that introduced a bug by testing the middle commit)", "Searching a phone book"],
                visualExplanationHints: ["Draw an array. Highlight the middle. Fade out the half that is discarded. Repeat."],
                memoryTricks: ["Halving = Logarithmic Time. (If n=1024, it takes exactly 10 steps because 2^10 = 1024).", "Mid = Low + (High - Low) / 2"],
                conceptMaps: ["Divide & Conquer -> Divide -> Conquer -> Combine", "Binary Search -> Sorted Array -> O(log n)"],
                dependencyGraph: ["dsa-u2-c2-t1"],
                learningObjectives: ["Write bug-free iterative and recursive Binary Search", "Trace binary search execution step-by-step", "Explain the logarithmic time complexity mathematically"],
                difficultyLevel: 3,
                estimatedStudyTime: 75,
                revisionStrategy: "Write binary search 5 times from scratch. Make sure you know when to use `low = mid + 1` and `high = mid - 1` without guessing.",
                examStrategy: "If asked to trace, draw a table with columns: [Low, High, Mid, A[Mid], Action]. This guarantees full marks.",
                pyqMapping: ["Write an algorithm for Binary Search and compute its time complexity.", "Why is Binary Search better than Linear Search? When can it NOT be used?"],
                weightage: 7,
                frequentlyAskedQuestions: [
                  { q: "Can we use Binary Search on a Linked List?", a: "Technically yes, but finding the middle takes O(N) time, destroying the O(log N) benefit. It's only efficient on arrays (random access)." },
                  { q: "What is the worst-case scenario?", a: "When the element is not in the array, forcing the algorithm to divide all the way down until low > high." }
                ],
                commonMistakes: ["Infinite loops caused by using `while(low < high)` but failing to offset mid (e.g. `low = mid` instead of `low = mid + 1`).", "Applying it to an unsorted array."],
                typicalMisconceptions: ["Assuming binary search is ALWAYS faster than linear search. For very small arrays (e.g., n < 10), linear search is faster due to branch prediction and cache locality."]
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 5,
                weightagePrediction: 8,
                topicDependency: 90,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 90,
                revisionInterval: 21,
                retentionScore: 85,
                placementScore: 95,
                interviewScore: 100,
                learningPriority: 95,
                careerMapping: ["Software Engineer", "Quantitative Developer"]
              }
            },
          ],
        },
      ],
    },
    {
      id: "dsa-u3",
      number: 3,
      title: "Trees & Heaps",
      weightage: 30,
      outcomes: [
        "Construct, traverse and balance binary search trees",
        "Use heaps to implement priority queues and heap sort",
      ],
      chapters: [
        {
          id: "dsa-u3-c1",
          title: "Binary Trees & BSTs",
          topics: [
            {
              id: "dsa-u3-c1-t1",
              title: "Tree Terminology & Traversals",
              objectives: [
                "Define height, depth, degree, complete/full/perfect binary trees",
                "Produce inorder, preorder, postorder and level-order sequences",
                "Reconstruct a tree from inorder + preorder/postorder pairs",
              ],
              prerequisites: ["dsa-u2-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "A binary tree of height h has at most 2^(h+1) − 1 nodes; a complete tree with n nodes has height ⌊log₂n⌋.",
                "In a strictly binary (full) tree: leaves = internal nodes + 1 (n₀ = n₂ + 1).",
                "Traversal mnemonics — pre: Root L R; in: L Root R; post: L R Root; level-order uses a queue.",
                "Reconstruction: preorder's first (or postorder's last) element is the root; split inorder around it and recurse.",
              ],
              commonMistakes: [
                "Confusing height (edges on longest downward path) with number of levels (height + 1) — state your convention.",
                "Reconstructing from preorder + postorder alone for a general binary tree — it is NOT unique; a trap question.",
              ],
              examTips: [
                "Tree construction from two traversals is a rank-1 PYQ; practise until a 7-node reconstruction takes < 4 minutes.",
                "Always verify a reconstruction by re-deriving one traversal from your final tree.",
              ],
              knowledge: {
                officialSyllabus: "Trees: Basic terminology, Binary Trees, Full/Complete/Perfect Binary Trees, Traversals (Inorder, Preorder, Postorder, Level-order), Tree Reconstruction.",
                deepExplanation: "A Tree is an undirected, connected, acyclic graph. In computer science, we root them, giving them a top-down hierarchy. A Binary Tree restricts node degree to ≤ 2. The structural properties of binary trees dictate their performance bounds: a perfect binary tree of height 'h' has exactly 2^(h+1) - 1 nodes, meaning height is logarithmically bound to node count. Traversals visit every node exactly once (O(N)). Depth-First Traversals (Pre, In, Post) map naturally to the Call Stack (recursion), while Breadth-First (Level-Order) maps to a Queue. Tree reconstruction requires Inorder + one of (Preorder or Postorder) because Inorder provides the Left/Right spatial split, while Pre/Post identifies the root of the current subtree.",
                simpleExplanation: "A tree is like a family tree turned upside down. The oldest ancestor (Root) is at the top. 'Traversing' means visiting every family member. Pre-order is 'Me, then my left child, then my right child'. In-order is 'Left child, then me, then right child'. If you want to rebuild a tree from a list of names, you MUST know the In-order list, plus one other, to figure out who is on the left side of the family and who is on the right.",
                advancedExplanation: "In-order traversal of a BST yields a sorted sequence because it projects the 2D tree structure onto a 1D line. Post-order traversal is fundamentally required for operations that need bottom-up synthesis, such as calculating the height of a tree, deleting a tree (must delete children before parent), or compiling an Abstract Syntax Tree (evaluate operands before operator).",
                realWorldExamples: ["HTML/DOM structure in web browsers", "File System directories", "Abstract Syntax Trees (AST) in compilers"],
                visualExplanationHints: ["Draw a tree and draw an outline completely wrapping around it. Trace the outline. When you pass the left side of a node, print it (Pre-order). When you pass the bottom, print it (In-order). When you pass the right, print it (Post-order)."],
                memoryTricks: ["Pre = Root First. In = Root Middle. Post = Root Last.", "Full Tree = 0 or 2 children. Complete Tree = Filled left-to-right."],
                conceptMaps: ["Tree -> Traversals -> DFS (Pre/In/Post) / BFS (Level)"],
                dependencyGraph: ["dsa-u2-c2-t1"],
                learningObjectives: ["Calculate max nodes given height", "Derive all 4 traversals from a drawn tree", "Reconstruct a tree using Inorder + Preorder arrays"],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Draw a random asymmetrical 10-node tree. Write down its Inorder and Preorder traversals. Hide the tree, and reconstruct it purely from the two lists to verify.",
                examStrategy: "In reconstruction questions, state explicitly: 'Root is X from Preorder. Locating X in Inorder splits left subtree L and right subtree R.' Do this for every recursive step.",
                pyqMapping: ["Construct a binary tree from the given Inorder and Preorder traversals.", "Differentiate between strictly binary tree and complete binary tree."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Why can't we construct a tree from Preorder and Postorder?", a: "Because if a node has only ONE child, Preorder and Postorder cannot determine if that child is a left child or a right child. It creates structural ambiguity." },
                  { q: "What is the degree of a leaf node?", a: "Zero. Degree means the number of children." }
                ],
                commonMistakes: ["Miscounting height vs levels. Height of a single node is 0 (edges). Level is usually 1. Read the specific book's convention.", "Mixing up Left and Right subtrees when reconstructing."],
                typicalMisconceptions: ["Assuming all trees are binary trees. Trees can have N-ary children (like a file system), but binary trees are the most heavily studied due to their mathematical properties."]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 15,
                averageStudyTime: 80,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 90,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 90,
                interviewScore: 85,
                learningPriority: 90,
                careerMapping: ["Software Engineer", "Compiler Engineer"]
              }
            },
            {
              id: "dsa-u3-c1-t2",
              title: "Binary Search Trees: Insert, Search, Delete",
              objectives: [
                "Insert a key sequence into an empty BST and state the resulting shape",
                "Handle all three deletion cases (leaf, one child, two children)",
                "Explain why BST operations are O(h) and what makes h degrade to n",
              ],
              prerequisites: ["dsa-u3-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 110,
              notes: [
                "BST invariant: left subtree < node < right subtree, recursively; inorder traversal is therefore sorted.",
                "Delete with two children: replace with INORDER SUCCESSOR (min of right subtree) or predecessor, then delete that node.",
                "Search/insert/delete cost O(h); h = log₂n when balanced, n − 1 when keys arrive sorted (degenerate 'linked list' tree).",
                "The number of distinct BSTs on n keys is the Catalan number C(n) = (2n)!/(n!(n+1)!).",
              ],
              commonMistakes: [
                "Using the inorder PREDECESSOR when the question explicitly says successor (or vice versa) — the final tree differs.",
                "Rebuilding the whole subtree after delete instead of splicing pointers.",
              ],
              examTips: [
                "'Insert 50,30,70,20,40,60,80 then delete 50' is the canonical 7-marker; show the tree after EVERY operation.",
                "Quote the sorted-insert degeneracy when asked to motivate AVL trees — it links the two questions.",
              ],
              knowledge: {
                officialSyllabus: "Binary Search Tree (BST), Properties, Insertion, Searching, Deletion algorithms, Complexity Analysis.",
                deepExplanation: "A Binary Search Tree (BST) enforces a strict spatial invariant: for any node N, all keys in its left subtree are strictly less than N, and all keys in its right subtree are strictly greater. This allows binary search to be performed on a linked structure, achieving O(log N) average-case time. Deletion is the most complex operation, partitioned into 3 cases. Case 1 (Leaf): simply remove. Case 2 (One Child): bypass the node. Case 3 (Two Children): structural integrity requires replacing the node's value with its Inorder Successor (the minimum value in the right subtree) or Preorder Predecessor, and then recursively deleting that successor node. A fatal flaw of standard BSTs is that inserting sorted data (e.g., 1,2,3,4,5) degenerates the tree into a right-skewed linked list (O(N) operations).",
                simpleExplanation: "A BST is like a filing cabinet that organizes itself. If a new file is smaller than the current one, it goes left. If it's bigger, it goes right. To find a file, you just ask 'Smaller or bigger?' at each step, skipping half the cabinet every time.",
                advancedExplanation: "The expected height of a randomly built BST on N distinct keys is strictly O(log N). Specifically, it asymptotically approaches 2.99 * log2(N). The worst-case O(N) degradation necessitates Self-Balancing BSTs like AVL or Red-Black trees. The Inorder Successor is always found by going right once, then left as far as possible.",
                realWorldExamples: ["Database indexing (foundational concept before B-Trees)", "Implementing sets and maps in standard libraries (like C++ `std::map`)"],
                visualExplanationHints: ["For deletion Case 3, draw a node with two subtrees. Highlight the leftmost node of the right subtree. Draw an arrow moving its value up to the deleted node, then cross out the original successor."],
                memoryTricks: ["Delete Case 3: Swap with Min of Right, or Max of Left.", "Sorted Insert = Linked List (Worst Case)."],
                conceptMaps: ["BST -> Invariant (L < N < R)", "BST Deletion -> 3 Cases -> Leaf / 1 Child / 2 Children"],
                dependencyGraph: ["dsa-u3-c1-t1"],
                learningObjectives: ["Construct a BST from a sequence of numbers", "Execute the 3-case deletion algorithm", "Analyze the time complexity of BST operations in average and worst cases"],
                difficultyLevel: 3,
                estimatedStudyTime: 110,
                revisionStrategy: "Draw the tree resulting from inserting [10, 5, 15, 3, 7, 12, 18]. Then manually delete the root (10) using the Inorder Successor method.",
                examStrategy: "If asked to construct a BST, NEVER sort the input array first. You must insert the keys exactly in the sequence given left-to-right.",
                pyqMapping: ["Create a BST for the sequence: 45, 15, 79, 90, 10, 55, 12, 20, 50. Delete 45 from it.", "Explain the worst-case time complexity of BST operations."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "What if there are duplicate values?", a: "Standard BST definitions assume distinct keys. If duplicates exist, convention usually puts them strictly in the right (or left) subtree, or maintains a 'count' field on the node." },
                  { q: "Why use Inorder Successor for deletion?", a: "Because it's the smallest number that is still larger than everything in the left subtree, ensuring the BST invariant remains intact when it takes the root's place." }
                ],
                commonMistakes: ["When deleting a node with two children, replacing the ENTIRE NODE instead of just copying the VALUE and deleting the successor node.", "Inserting keys into a completely balanced shape instead of following the strict insertion algorithm step-by-step."],
                typicalMisconceptions: ["Assuming BSTs are always O(log N). They are only O(log N) if balanced. Standard BSTs offer NO guarantee of balance."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 25,
                averageStudyTime: 90,
                expectedMarks: 8,
                weightagePrediction: 12,
                topicDependency: 95,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Database Developer"]
              }
            },
            {
              id: "dsa-u3-c1-t3",
              title: "AVL Trees & Rotations",
              objectives: [
                "Compute balance factors and detect LL, RR, LR, RL violations",
                "Perform single and double rotations restoring balance",
              ],
              prerequisites: ["dsa-u3-c1-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "Balance factor = height(left) − height(right); AVL keeps it in {−1, 0, +1} at every node.",
                "Case detection is by the INSERTION PATH from the unbalanced node: Left-Left → right rotation; Right-Right → left rotation; Left-Right → left then right; Right-Left → right then left.",
                "Only the LOWEST unbalanced ancestor is rotated; one (possibly double) rotation fixes an insertion.",
                "AVL height ≤ 1.44·log₂(n+2) — guarantees O(log n) operations.",
              ],
              commonMistakes: [
                "Rotating the highest unbalanced ancestor instead of the lowest one nearest the inserted node.",
                "Recomputing balance factors from stale heights after rotation — recompute bottom-up.",
              ],
              examTips: [
                "Practise inserting the months JAN…DEC or 1..10 in order — both are recycled exam sequences.",
                "Label each rotation with its case name (LL/LR/RL/RR); naming the case earns a mark even if the drawing slips.",
              ],
              knowledge: {
                officialSyllabus: "AVL Trees, Balance Factor, Single and Double Rotations (LL, RR, LR, RL), Insertion in AVL Tree.",
                deepExplanation: "An AVL Tree is a self-balancing BST where the height difference (Balance Factor = Height(Left) - Height(Right)) between left and right subtrees of ANY node is at most 1. When an insertion violates this invariant (BF becomes +2 or -2), the tree undergoes a geometric 'rotation' to restore balance. Rotations are O(1) pointer manipulations. There are 4 cases based on the path from the lowest unbalanced node to the newly inserted node: LL (requires Right Rotation), RR (requires Left Rotation), LR (requires Left then Right double rotation), and RL (requires Right then Left). AVL trees strictly bound the height to O(log N), guaranteeing fast lookups.",
                simpleExplanation: "If a BST gets too heavy on one side, an AVL tree 'spins' the nodes to level them out, like balancing a mobile scale. If it's heavy on the left-left, you spin it to the right. If it's heavy on the left-right, you have to untwist the middle first, then spin the whole thing right.",
                advancedExplanation: "AVL trees are more rigidly balanced than Red-Black trees, making lookups slightly faster but insertions/deletions slightly slower due to more frequent rotations. Deletion in an AVL tree may require O(log N) rotations cascading all the way to the root, whereas insertion requires at most ONE rotation (single or double).",
                realWorldExamples: ["In-memory databases requiring extremely fast read-heavy workloads", "Symbol tables in compilers"],
                visualExplanationHints: ["Draw the 3-node imbalance cases (A-B-C). For LL, show A dropping down to become the right child of B, lifting B to the root."],
                memoryTricks: ["BF = L - R.", "LL -> Right Rotate. RR -> Left Rotate. (Opposite direction).", "LR -> Left on child, Right on parent."],
                conceptMaps: ["AVL Tree -> Balance Factor (-1, 0, 1)", "AVL Imbalance -> 4 Cases -> LL, RR, LR, RL Rotations"],
                dependencyGraph: ["dsa-u3-c1-t2"],
                learningObjectives: ["Calculate Balance Factors for all nodes in a tree", "Identify the correct rotation case (LL/RR/LR/RL) upon imbalance", "Execute rotations on paper while preserving BST invariants"],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Insert the numbers 1 through 7 sequentially into an AVL tree. This forces multiple RR and RL rotations. Re-calculate Balance Factors bottom-up after EVERY insertion.",
                examStrategy: "Always explicitly state the Balance Factor of the imbalanced node (e.g., '+2') and state the insertion path ('Left child's Right subtree -> LR Case').",
                pyqMapping: ["What is an AVL Tree? Insert 10, 20, 30, 40, 50, 25 into an empty AVL tree.", "Explain the four rotation cases in AVL trees with examples."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Do we calculate height from the root down, or leaves up?", a: "Leaves up. A leaf has height 0 (or 1 depending on textbook). Balance Factor is computed bottom-up." },
                  { q: "Why is LR rotation a 'double' rotation?", a: "Because a single rotation would not fix the imbalance; it would just change it into an LL imbalance." }
                ],
                commonMistakes: ["Rotating the root of the tree when the imbalance actually occurred lower down. You MUST find the LOWEST unbalanced node.", "Forgetting what happens to the inner subtrees during a rotation (e.g., B's right child becomes A's left child in an LL right-rotation)."],
                typicalMisconceptions: ["Thinking you have to rebalance the entire tree at once. You only ever fix the FIRST imbalanced node you encounter while walking back up from the inserted leaf."]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 40,
                averageStudyTime: 110,
                expectedMarks: 8,
                weightagePrediction: 12,
                topicDependency: 100,
                conceptConfidence: 50,
                weakTopicDetection: false,
                masteryScore: 70,
                revisionInterval: 5,
                retentionScore: 55,
                placementScore: 85,
                interviewScore: 85,
                learningPriority: 90,
                careerMapping: ["Algorithm Engineer", "Database Architect"]
              }
            },
          ],
        },
        {
          id: "dsa-u3-c2",
          title: "Heaps & Multiway Trees",
          topics: [
            {
              id: "dsa-u3-c2-t1",
              title: "Binary Heaps & Priority Queues",
              objectives: [
                "Represent a complete binary tree in an array and navigate parent/child indices",
                "Perform insert (sift-up) and extract-max (sift-down) in O(log n)",
                "Build a heap from an array in O(n) using bottom-up heapify",
              ],
              prerequisites: ["dsa-u3-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Max-heap property: every parent ≥ its children; only the ROOT is guaranteed to be the maximum — the array is NOT sorted.",
                "0-indexed navigation: parent(i) = ⌊(i−1)/2⌋, children = 2i+1, 2i+2 (1-indexed: ⌊i/2⌋, 2i, 2i+1).",
                "Insert: append at end, sift up while larger than parent. Extract: swap root with last, shrink, sift down.",
                "Bottom-up build-heap starts at the last internal node ⌊n/2⌋−1 and heapifies down — total cost O(n), a classic 'surprising' result.",
              ],
              commonMistakes: [
                "Mixing 0-indexed and 1-indexed formulas mid-solution.",
                "Sifting down by swapping with ANY larger child instead of the LARGER OF THE TWO children.",
              ],
              examTips: [
                "'Build a max-heap from [given array]' is a guaranteed numerical; show the array AND tree after each heapify.",
                "Remember: heap gives O(1) find-max, O(log n) insert/delete — quote this when justifying priority-queue choices.",
              ],
              knowledge: {
                officialSyllabus: "Binary Heap, Max Heap, Min Heap, Insert and Delete operations, Heapify, Priority Queues.",
                deepExplanation: "A Binary Heap is a Complete Binary Tree that satisfies the Heap Property (Max-Heap: parent >= children). Because it is complete, it is efficiently represented as a flat array without pointers. Index math governs traversal: for 0-indexed arrays, left child = 2i+1, right = 2i+2. Insertion places the element at the end of the array to maintain completeness, then 'sifts up' to restore the heap property (O(log N)). Extraction removes the root, moves the last element to the root, and 'sifts down' (O(log N)). The `buildHeap` algorithm starts from the lowest internal nodes and calls `siftDown` on each, achieving a theoretically tight O(N) time bound, outperforming N consecutive insertions (O(N log N)).",
                simpleExplanation: "A Max Heap is like a corporate ladder. The CEO (highest value) is at the top. Every manager makes more money than their direct reports. But there's no rule comparing people in different departments. If a new hotshot joins at the bottom, they swap places with their boss until they find their correct rank (Sift Up).",
                advancedExplanation: "The O(N) bound for `buildHeap` comes from the fact that most nodes are at the bottom of the tree and therefore do very little work during `siftDown`. Summing the work `h * (N / 2^(h+1))` over all heights yields a converging arithmetic-geometric series bounding to O(N). Priority Queues are an ADT almost exclusively backed by heaps because they optimize the specific `Extract-Max` operation.",
                realWorldExamples: ["Dijkstra's Algorithm (finding the closest vertex next)", "OS Task Scheduling (running highest priority process)", "Heap Sort"],
                visualExplanationHints: ["Draw a tree next to an array. Draw arrows showing how 2i+1 and 2i+2 map exactly to the array slots without gaps."],
                memoryTricks: ["Max Heap: Parent is King. Sift Up = Promotion. Sift Down = Demotion.", "0-index: Child = 2i+1, 2i+2. 1-index: Child = 2i, 2i+1."],
                conceptMaps: ["Heap -> Complete Tree -> Array Representation", "Operations -> Insert (Sift Up) / Extract (Sift Down)", "BuildHeap -> Bottom-up O(N)"],
                dependencyGraph: ["dsa-u3-c1-t1"],
                learningObjectives: ["Translate a complete tree to an array and vice versa", "Trace the O(N) buildHeap algorithm", "Explain why Heaps are optimal for Priority Queues"],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Take an array of 7 unsorted numbers. Draw them as a tree. Run the `buildHeap` algorithm manually by calling `siftDown` starting from index (N/2 - 1).",
                examStrategy: "If asked to insert elements into a heap, show BOTH the tree shape and the array state after EVERY insertion. State whether you are using 0-indexing or 1-indexing.",
                pyqMapping: ["Construct a Max Heap for the data: 12, 5, 78, 2, 89, 45, 10.", "Explain how priority queues are implemented using Heaps.", "Why is Build-Heap O(N)?"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Is a Max Heap sorted?", a: "No. The array is NOT sorted. Only the root is guaranteed to be the absolute maximum. The left and right children have no strict ordering between themselves." },
                  { q: "Why use an array instead of node pointers?", a: "Arrays provide O(1) random access, use less memory (no pointers), and are extremely cache-friendly since memory is contiguous." }
                ],
                commonMistakes: ["When sifting down, swapping the parent with the LEFT child blindly, instead of checking which of the two children is LARGER.", "Building a heap top-down (inserting one by one) when asked to execute `buildHeap` (which is bottom-up)."],
                typicalMisconceptions: ["Assuming Heaps are a type of BST. They are completely different. BSTs support fast searching for ANY element. Heaps ONLY support fast extraction of the MAX/MIN element."]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 20,
                averageStudyTime: 90,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 85,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 95,
                interviewScore: 100,
                learningPriority: 95,
                careerMapping: ["Software Engineer", "Systems Developer"]
              }
            },
            {
              id: "dsa-u3-c2-t2",
              title: "B-Trees & Huffman Coding (Introduction)",
              objectives: [
                "State B-tree order properties and insert keys with node splits",
                "Build a Huffman tree from character frequencies and derive codes",
              ],
              prerequisites: ["dsa-u3-c1-t2", "dsa-u3-c2-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 110,
              notes: [
                "B-tree of order m: ≤ m children and ≤ m−1 keys per node; every non-root at least ⌈m/2⌉ children; ALL leaves at the same depth.",
                "Insertion overfills a leaf → split at the MEDIAN, pushing it up (splits can cascade to the root, which is how B-trees grow in height).",
                "B-trees minimise disk reads — the structural reason databases index with B/B+ trees (links to DBMS indexing).",
                "Huffman: repeatedly merge the two lowest-frequency nodes; code length is the leaf depth; expected length Σ fᵢ·depthᵢ is optimal for prefix codes.",
              ],
              commonMistakes: [
                "Splitting a B-tree node at the wrong key or pushing up a non-median key.",
                "Swapping 0/1 edge labelling mid-way through a Huffman tree, producing inconsistent codes.",
              ],
              examTips: [
                "For Huffman numericals, list the merge steps as a table (nodes merged | new weight) before drawing the final tree.",
                "State 'all leaves at same level' for B-trees — the property examiners look for first.",
              ],
              knowledge: {
                officialSyllabus: "B-Trees: Properties, Insertion, Node Splitting. Huffman Coding: Prefix codes, Tree construction.",
                deepExplanation: "A B-Tree is a generalization of a BST that allows nodes with more than two children. An order 'm' B-Tree node holds up to m-1 keys and m pointers. They are perfectly height-balanced (all leaves at the same depth). Because a node is large (often the size of a disk block, e.g., 4KB), B-Trees drastically reduce Disk I/O, making them the standard for Database indexes. Insertion happens at the leaf; if full, it splits, pushing the median key up. Huffman Coding is a greedy algorithm used for lossless data compression. It builds a binary tree bottom-up by repeatedly merging the two least frequent characters. Characters are assigned variable-length prefix-free codes (frequent chars get short codes), minimizing the total message length.",
                simpleExplanation: "B-Tree: Instead of putting one number in a circle, imagine putting 5 numbers in a wide rectangular box. This makes the tree much wider and shorter, so it takes fewer steps to reach the bottom. Huffman Coding: In Morse code, 'E' is just a dot because it's used all the time, while 'Q' is much longer. Huffman calculates exactly how to do this for any text.",
                advancedExplanation: "B-Trees have high fan-out, minimizing the logarithmic base of the tree height (Height ~ log_m(N)). In a B+ Tree variant, all data is pushed to the leaves, and internal nodes act strictly as traffic cops, improving sequential access (range queries). Huffman Coding is proven to be the optimal prefix code for a given probability distribution, bound tightly by Shannon Entropy.",
                realWorldExamples: ["SQL Database Indexes (B-Trees / B+ Trees)", "NTFS and EXT4 File Systems", "ZIP files, JPEG, and MP3 compression (all use Huffman as a final step)"],
                visualExplanationHints: ["B-Tree: Draw a wide node with 3 keys and 4 arrows. Show it splitting in half and the middle key floating up.", "Huffman: Draw a forest of leaves. Circle the two smallest numbers, join them to a new parent whose value is their sum. Repeat."],
                memoryTricks: ["B-Tree Split: Median moves UP.", "Huffman: Lowest Two Merge. Left = 0, Right = 1."],
                conceptMaps: ["B-Tree -> Multiway -> Disk I/O -> Split Median", "Huffman -> Compression -> Bottom-up Merge -> Prefix Free"],
                dependencyGraph: ["dsa-u3-c1-t2", "dsa-u3-c2-t1"],
                learningObjectives: ["Define the properties of a B-Tree of order m", "Trace B-Tree insertion causing a root split", "Construct a Huffman Tree from frequency tables and derive the binary codes"],
                difficultyLevel: 4,
                estimatedStudyTime: 110,
                revisionStrategy: "For Huffman, practice with [A:5, B:9, C:12, D:13, E:16, F:45]. Always keep a sorted list of current tree roots to easily pick the two smallest.",
                examStrategy: "For B-Trees, state the order M properties explicitly (Max keys M-1, Min children ceil(M/2)). For Huffman, write the final codes in a neat table alongside the tree.",
                pyqMapping: ["Construct a B-Tree of order 3 for the keys: 10, 20, 30, 40, 50.", "What is Huffman coding? Create a Huffman tree for given frequencies."],
                weightage: 9,
                frequentlyAskedQuestions: [
                  { q: "Why use B-Trees when AVL trees are O(log N)?", a: "Because disk reads are 10,000x slower than RAM. AVL trees are deep, causing many disk reads. B-Trees are shallow and read a whole chunk of keys in one disk fetch." },
                  { q: "What does 'Prefix-free' mean in Huffman?", a: "No code is the prefix of another. If 'A' is 0, no other code can start with 0. This makes decoding unambiguous without spaces." }
                ],
                commonMistakes: ["In Huffman, failing to sort the combined nodes back into the list. You must pick the smallest two from ALL available nodes, including newly created parents.", "In B-Trees, splitting a node and forgetting to link the two new halves to the parent properly."],
                typicalMisconceptions: ["Thinking 'B' in B-Tree stands for Binary. It stands for Bayer (the inventor) or Balanced. B-Trees are explicitly NOT binary (they are multi-way)."]
              },
              intelligence: {
                difficultyPrediction: 60,
                failureProbability: 30,
                averageStudyTime: 100,
                expectedMarks: 8,
                weightagePrediction: 10,
                topicDependency: 85,
                conceptConfidence: 60,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 7,
                retentionScore: 65,
                placementScore: 90,
                interviewScore: 80,
                learningPriority: 85,
                careerMapping: ["Database Engineer", "Systems Architect"]
              }
            },
          ],
        },
      ],
    },
    {
      id: "dsa-u4",
      number: 4,
      title: "Graphs, Hashing & Sorting",
      weightage: 30,
      outcomes: [
        "Represent graphs and traverse them with BFS/DFS",
        "Design hash tables with sound collision-resolution strategies",
        "Compare and implement the classic sorting algorithms",
      ],
      chapters: [
        {
          id: "dsa-u4-c1",
          title: "Graphs",
          topics: [
            {
              id: "dsa-u4-c1-t1",
              title: "Graph Representations (Matrix vs List)",
              objectives: [
                "Build adjacency matrices and adjacency lists for directed/undirected graphs",
                "Choose the representation by density and required operations",
              ],
              prerequisites: ["dsa-u2-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 70,
              notes: [
                "Matrix: O(V²) space, O(1) edge lookup; List: O(V + E) space, O(degree) lookup.",
                "Undirected graphs give symmetric matrices; Σ degrees = 2E (handshaking lemma).",
                "Dense graphs (E ≈ V²) → matrix; sparse graphs → list. Interview answer: 'lists, because real graphs are sparse.'",
                "Weighted graphs store weights in matrix cells (∞ for absent) or as (neighbour, weight) pairs in lists.",
              ],
              commonMistakes: [
                "Counting each undirected edge once when summing matrix entries — the matrix counts it twice.",
                "Writing space of adjacency list as O(E) and forgetting the O(V) header array.",
              ],
              examTips: [
                "Draw BOTH representations for the same 5-node graph when comparing — the side-by-side diagram is the expected answer format.",
                "Quote the handshaking lemma whenever a question involves degree sums; it is usually the intended key.",
              ],
              knowledge: {
                officialSyllabus: "Graphs: Terminology, Adjacency Matrix, Adjacency List, Directed and Undirected graphs, Weighted graphs.",
                deepExplanation: "A Graph G = (V, E) is the most general non-linear data structure. An Adjacency Matrix uses a V x V 2D array where cell [i][j] holds 1 (or weight) if edge (i,j) exists. It requires strictly O(V^2) space, making it unscalable for large, sparse graphs like social networks (e.g., 1 billion users = 10^18 cells). However, checking if an edge exists is O(1). An Adjacency List uses an array (size V) of linked lists. Space drops to O(V + E), which is practically linear for sparse graphs (E ~ V). Finding all neighbors takes time proportional to the node's degree. Undirected graphs produce symmetric Adjacency Matrices.",
                simpleExplanation: "A graph is a network of dots connected by lines. A Matrix is like a spreadsheet with all dots on the rows and columns; you put a checkmark where they intersect. A List is like an address book: you look up a dot, and it just lists the friends it connects to directly.",
                advancedExplanation: "In production, Adjacency Lists are often implemented using HashMaps (Node -> Set of Nodes) or flat arrays using CSR (Compressed Sparse Row) format for massive GPU parallelism. The Handshaking Lemma states that the sum of degrees of all vertices is exactly twice the number of edges. This proves that every undirected graph has an EVEN number of odd-degree vertices.",
                realWorldExamples: ["Facebook Social Graph (Adjacency List)", "Flight Route Maps with prices (Weighted Adjacency Matrix)"],
                visualExplanationHints: ["Draw a 4-node graph. Draw the 4x4 matrix, pointing out the diagonal of zeros. Draw the 4-element array pointing to linked lists."],
                memoryTricks: ["Matrix = Dense, O(V^2) space, O(1) query.", "List = Sparse, O(V+E) space, O(degree) query."],
                conceptMaps: ["Graph -> Matrix (V*V)", "Graph -> List (V -> Links)"],
                dependencyGraph: ["dsa-u2-c1-t1"],
                learningObjectives: ["Convert a drawn graph to a Matrix and a List", "Calculate space complexity for 1M nodes and 5M edges", "Prove the Handshaking Lemma visually"],
                difficultyLevel: 2,
                estimatedStudyTime: 70,
                revisionStrategy: "Draw an undirected, weighted graph with 5 nodes and 6 edges. Create its Adjacency Matrix (use infinity for no edge) and Adjacency List (include weights in the list nodes).",
                examStrategy: "If a question asks 'Which representation is better?', explicitly ask 'Is the graph dense or sparse?' before answering.",
                pyqMapping: ["Explain Adjacency List and Adjacency Matrix with an example.", "What is a complete graph? How many edges does it have?"],
                weightage: 4,
                frequentlyAskedQuestions: [
                  { q: "What is stored in the diagonal of the adjacency matrix?", a: "Zeros, unless the graph allows self-loops (an edge from a node to itself)." },
                  { q: "Why use 'infinity' instead of 0 for missing edges in a weighted matrix?", a: "Because an edge could legitimately have a weight of 0 (or even negative). Infinity mathematically signals 'no path'." }
                ],
                commonMistakes: ["Using O(E) for adjacency list space. It is O(V + E), because even with 0 edges, the V-sized array still exists.", "Forgetting to update both `A[u][v]` and `A[v][u]` when adding an edge to an undirected graph matrix."],
                typicalMisconceptions: ["Assuming matrices are always bad. Matrices are incredibly fast for algorithms like Floyd-Warshall or when checking edge existence thousands of times per second."]
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 5,
                averageStudyTime: 50,
                expectedMarks: 4,
                weightagePrediction: 5,
                topicDependency: 85,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 95,
                revisionInterval: 30,
                retentionScore: 90,
                placementScore: 90,
                interviewScore: 80,
                learningPriority: 80,
                careerMapping: ["Data Scientist", "Backend Engineer"]
              }
            },
            {
              id: "dsa-u4-c1-t2",
              title: "Breadth-First & Depth-First Search",
              objectives: [
                "Run BFS with a queue and DFS with a stack/recursion, producing visit orders",
                "Apply traversals: connectivity, cycle detection, shortest edges-path (BFS)",
              ],
              prerequisites: ["dsa-u4-c1-t1", "dsa-u1-c2-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "BFS explores level by level using a QUEUE; on unweighted graphs the first time you reach a node is via a shortest path.",
                "DFS dives deep using recursion/STACK; edge classification (tree/back/forward/cross) underpins cycle detection.",
                "Both are O(V + E) with adjacency lists, O(V²) with matrices.",
                "Mark nodes visited WHEN ENQUEUED (BFS), not when dequeued — otherwise nodes are processed twice.",
                "A back edge during DFS ⇔ the graph has a cycle (for directed graphs, back edge to a node on the current recursion stack).",
              ],
              commonMistakes: [
                "Producing a DFS order that ignores the stated neighbour ordering (alphabetical vs numeric) — always follow the question's tie-break rule.",
                "Forgetting the visited check and looping forever on cyclic graphs.",
              ],
              examTips: [
                "Show the queue/stack contents column alongside the visit order — that column IS the marking scheme.",
                "One-liner comparisons score: BFS = shortest path (unweighted) + level order; DFS = cycle detection + topological sort + maze solving.",
              ],
              knowledge: {
                officialSyllabus: "Graph Traversals: BFS, DFS, Algorithms, Time Complexity, Cycle Detection.",
                deepExplanation: "Breadth-First Search (BFS) processes nodes radially from the source using a Queue. It strictly discovers all nodes at distance 'd' before any node at 'd+1', guaranteeing the shortest path in unweighted graphs. Depth-First Search (DFS) uses a Stack (or the Call Stack via recursion). It follows a path to its exhaustion (a dead end), then backtracks. During DFS on directed graphs, edges are classified into Tree, Back, Forward, and Cross edges. A graph contains a cycle IF AND ONLY IF a Back Edge is discovered during DFS. Both take O(V + E) time using an Adjacency List.",
                simpleExplanation: "BFS is like dropping a stone in a pond: the ripples expand outward in rings. You visit all immediate neighbors, then all their neighbors. DFS is like walking through a maze by always keeping your right hand on the wall—you go as deep as possible until you hit a dead end, then backtrack.",
                advancedExplanation: "DFS can timestamp nodes with `discovery_time` and `finish_time`. This bracket structure directly yields algorithms for Topological Sorting (sorting by descending finish time) and finding Strongly Connected Components (Kosaraju's/Tarjan's). BFS forms a tree of shortest paths; replacing the standard FIFO queue with a Priority Queue transforms BFS into Dijkstra's Algorithm.",
                realWorldExamples: ["BFS: Finding 'Degrees of Separation' / shortest path to a friend on LinkedIn", "DFS: Solving puzzles (Sudoku solver), crawling the web"],
                visualExplanationHints: ["Draw a graph. BFS: Color nodes in concentric circles. DFS: Draw a single solid line snaking through the graph, with dotted lines showing backtracking."],
                memoryTricks: ["BFS = Queue, Level, Shortest Path.", "DFS = Stack/Recursion, Deep, Backtracking, Cycle Detection."],
                conceptMaps: ["Graph Traversal -> BFS (Queue)", "Graph Traversal -> DFS (Stack/Recursion)"],
                dependencyGraph: ["dsa-u4-c1-t1"],
                learningObjectives: ["Simulate BFS and DFS step-by-step maintaining a 'visited' array", "Use DFS to detect cycles in directed and undirected graphs", "Write code for iterative BFS"],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Draw a graph with a cycle. Run BFS and write down the Queue state at each step. Run DFS and write down the Recursion Stack at each step. Identify the exact edge that closes the cycle.",
                examStrategy: "If asked to traverse, always process neighbors in alphabetical or numerical order unless told otherwise. This ensures your output perfectly matches the examiner's answer key.",
                pyqMapping: ["Write BFS and DFS algorithms. Compare them.", "How do you detect a cycle in a graph?", "Traverse the given graph using BFS starting from vertex A."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Why must we mark visited WHEN enqueuing in BFS?", a: "If you wait to mark it until dequeue, another node processed in the meantime might see it as 'unvisited' and enqueue it a second time, exploding queue size." },
                  { q: "Can BFS be recursive?", a: "Not naturally. Recursion uses a stack (LIFO), but BFS requires a queue (FIFO). Implementing BFS recursively is highly inefficient and contrived." }
                ],
                commonMistakes: ["Using DFS to find the shortest path. DFS finds A path, but rarely the shortest.", "In undirected graphs, confusing the immediate parent with a 'back edge'. An undirected DFS must track the `parent` to avoid false cycle detection."],
                typicalMisconceptions: ["Thinking DFS and BFS visit a different set of nodes. Both visit EXACTLY the same nodes in a connected component, just in a different sequence."]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 15,
                averageStudyTime: 90,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 95,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 75,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "AI/ML Engineer"]
              }
            },
            {
              id: "dsa-u4-c1-t3",
              title: "Minimum Spanning Trees & Shortest Paths (Prim, Kruskal, Dijkstra)",
              objectives: [
                "Trace Prim's and Kruskal's algorithms on a weighted graph",
                "Run Dijkstra's algorithm producing the distance table",
              ],
              prerequisites: ["dsa-u4-c1-t2", "dsa-u3-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "MST connects all V vertices with V − 1 edges of minimum total weight; it exists per connected component.",
                "Kruskal: sort edges, add smallest that doesn't form a cycle (union–find). Prim: grow one tree from a start vertex, always adding the cheapest crossing edge.",
                "Dijkstra: repeatedly finalise the closest unvisited vertex and relax its edges; FAILS with negative edge weights.",
                "Complexities to quote: Kruskal O(E log E); Prim/Dijkstra O((V + E) log V) with a binary heap.",
                "If all edge weights are distinct, the MST is unique — a common true/false item.",
              ],
              commonMistakes: [
                "In Dijkstra tables, relaxing edges of a vertex before it is finalised, or revisiting finalised vertices.",
                "In Kruskal, skipping an edge 'because it looks long' rather than because it creates a cycle.",
              ],
              examTips: [
                "Format Dijkstra as the standard table: rows = iterations, columns = vertices, marking the finalised vertex each row.",
                "For Prim vs Kruskal comparisons: Prim suits dense graphs / adjacency matrices, Kruskal suits sparse edge lists — plus union-find mention for bonus.",
              ],
              knowledge: {
                officialSyllabus: "Minimum Spanning Tree (Prim's and Kruskal's Algorithms), Single Source Shortest Path (Dijkstra's Algorithm).",
                deepExplanation: "A Minimum Spanning Tree (MST) connects all V vertices with V-1 edges such that total edge weight is minimized. Kruskal's algorithm is a greedy approach: sort all edges by weight, and pick them one by one, using a Disjoint Set (Union-Find) to reject edges that form cycles (O(E log E)). Prim's algorithm builds the tree continuously from a starting node, using a Min-Heap Priority Queue to constantly pick the cheapest edge bridging the tree to an unvisited vertex (O((V+E) log V)). Dijkstra's Algorithm finds the shortest path from a single source to all other nodes. It is functionally identical to Prim's, except its Priority Queue is sorted by the TOTAL distance from the source, rather than just the single edge weight. Dijkstra mathematically relies on greedy relaxation and fails if negative weights exist.",
                simpleExplanation: "MST is laying down cheap internet cables to connect all houses. Kruskal says: 'Find the cheapest cable anywhere, buy it if it doesn't create a loop.' Prim says: 'Start at my house, and always attach the closest neighbor to our growing network.' Dijkstra is for finding the fastest driving route: 'Always explore the closest unexplored intersection next.'",
                advancedExplanation: "The correctness of Kruskal and Prim relies on the Cut Property of MSTs: for any partition of vertices, the cheapest edge crossing the cut must be in the MST. Dijkstra's is a dynamic programming application where local optimality ensures global optimality (optimal substructure). If negative edges exist, Bellman-Ford (O(VE)) must be used. For all-pairs shortest paths, Floyd-Warshall (O(V^3)) is used.",
                realWorldExamples: ["Network routing protocols (OSPF uses Dijkstra)", "Laying out electrical grids (MST)", "Clustering algorithms in Machine Learning (Kruskal)"],
                visualExplanationHints: ["Kruskal: Draw all nodes with NO edges. Highlight edges in sorted order, drawing them only if they don't form a closed loop.", "Dijkstra: Draw a table tracking the shortest known distance to every node. Cross out the current minimum node (finalizing it), then update its neighbors."],
                memoryTricks: ["Kruskal = Edge Focus (Sort). Prim = Vertex Focus (Grow).", "Dijkstra = Priority Queue BFS.", "Dijkstra hates negativity."],
                conceptMaps: ["Greedy Algorithms -> MST -> Prim / Kruskal", "Greedy Algorithms -> Shortest Path -> Dijkstra"],
                dependencyGraph: ["dsa-u4-c1-t2", "dsa-u3-c2-t1"],
                learningObjectives: ["Simulate Kruskal's algorithm and state the role of Union-Find", "Trace Prim's and Dijkstra's using a priority queue", "Explain exactly why Dijkstra fails on negative edge weights"],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Take a 6-node weighted graph. Solve for MST using Kruskal. Solve for MST using Prim. Compare the total weights (they must be identical). Then run Dijkstra from Node A.",
                examStrategy: "In Dijkstra numericals, explicitly write the formula: `if (dist[u] + cost(u,v) < dist[v]) then dist[v] = dist[u] + cost(u,v)`. This is the 'Relaxation Step' and earns theory marks.",
                pyqMapping: ["Explain Dijkstra's algorithm with an example. Why does it fail for negative weights?", "Find the MST of the given graph using Kruskal's and Prim's algorithms."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Is the MST found by Prim different from Kruskal?", a: "If all edge weights are unique, the MST is unique, so both yield the exact same tree. If weights repeat, the trees might look different structurally but will have the exact same total weight." },
                  { q: "What is edge relaxation?", a: "It's the process of updating the shortest known distance to a node. If you find a new path that is shorter than the currently known path, you 'relax' the value to the new, smaller number." }
                ],
                commonMistakes: ["Using Dijkstra's to find the Longest Path by maximizing distances. (This doesn't work; the longest simple path problem is NP-Hard).", "In Prim's, adding the cheapest edge attached to the NEWEST vertex, instead of the cheapest edge attached to ANY vertex in the growing tree."],
                typicalMisconceptions: ["Assuming Dijkstra's and Prim's algorithms are basically the same. Their implementations look identical, but Dijkstra accumulates path weights from the source, while Prim only looks at the single connecting edge weight."]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 35,
                averageStudyTime: 110,
                expectedMarks: 9,
                weightagePrediction: 12,
                topicDependency: 95,
                conceptConfidence: 60,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 7,
                retentionScore: 60,
                placementScore: 100,
                interviewScore: 90,
                learningPriority: 95,
                careerMapping: ["Network Engineer", "Operations Research Analyst"]
              }
            },
          ],
        },
        {
          id: "dsa-u4-c2",
          title: "Hashing & Sorting",
          topics: [
            {
              id: "dsa-u4-c2-t1",
              title: "Hash Functions & Collision Resolution",
              objectives: [
                "Apply division, mid-square and folding hash functions",
                "Resolve collisions via chaining, linear/quadratic probing and double hashing",
                "Reason about load factor and when to rehash",
              ],
              prerequisites: ["dsa-u1-c1-t3", "dsa-u2-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Division method h(k) = k mod m; choose m prime and away from powers of 2 to spread keys.",
                "Load factor α = n/m; expected successful-search cost ≈ 1 + α/2 (chaining). Open addressing REQUIRES α < 1.",
                "Linear probing: (h(k) + i) mod m — suffers primary clustering; quadratic probing (h+i²) reduces it; double hashing (h₁ + i·h₂) removes it.",
                "Deletion under open addressing needs TOMBSTONES; plain emptying breaks subsequent probe chains.",
                "Chaining degrades gracefully past α = 1; open addressing must rehash (typically at α ≈ 0.7).",
              ],
              commonMistakes: [
                "Probing from index 0 instead of from h(k) when a collision occurs.",
                "Forgetting the mod m on the probe formula and walking off the table.",
              ],
              examTips: [
                "'Insert these 8 keys into a table of size 10 using linear probing' is a guaranteed numerical — show the table after each insert.",
                "Define primary vs secondary clustering in two lines; it is the most repeated theory sub-question of this unit.",
              ],
              knowledge: {
                officialSyllabus: "Hashing: Hash Functions (Division, Mid-square, Folding), Collision Resolution (Chaining, Linear Probing, Quadratic Probing, Double Hashing), Load Factor.",
                deepExplanation: "Hashing maps a large universe of keys to a small array of buckets. A good hash function is deterministic, fast, and uniformly distributes keys to minimize collisions. Division method (k % m) is standard, where 'm' should be a prime number. Collisions are inevitable (Pigeonhole Principle). Open Addressing (Probing) handles them by finding the next empty slot within the array. Linear Probing (h+i) causes 'Primary Clustering' (keys clump together). Quadratic Probing (h+i^2) prevents primary clustering but suffers 'Secondary Clustering'. Double Hashing (h1 + i*h2) eliminates both. Chaining handles collisions by making each bucket a Linked List. Load factor (α = N/M) dictates performance; hash tables dynamically resize (rehash) when α exceeds a threshold (e.g., 0.75).",
                simpleExplanation: "Hashing is like assigning hotel rooms based on a guest's ID number. `Room = ID % 10`. If two guests get the same room (Collision), you have choices: Open Addressing says 'walk down the hall and take the next empty room'. Chaining says 'put a bunk bed in the room so both can stay there'.",
                advancedExplanation: "In Open Addressing, deletion is highly problematic. You cannot simply empty the slot, because it acts as a stepping stone in the probe sequence for later keys. You must leave a 'Tombstone' marker. Cryptographic hash functions (SHA-256) are fundamentally different; they are designed for security (avalanche effect, preimage resistance) and are too slow for simple data structures like Hash Maps (which prefer MurmurHash or CityHash).",
                realWorldExamples: ["Database indexing (Hash Indexes for exact matches)", "Python dictionaries / Java HashMaps", "Caching mechanisms (Memcached, Redis)"],
                visualExplanationHints: ["Draw a vertical array. Show a key mathematically transforming into an index. For a collision, draw an arrow jumping to the next cell (Probing) or draw a linked list extending horizontally from the cell (Chaining)."],
                memoryTricks: ["Linear = Walk. Quadratic = Jump. Double = Skip by Hash2.", "Chaining = Linked Lists outside the array. Probing = Staying inside the array."],
                conceptMaps: ["Hashing -> Hash Function -> Modulo / Mid-Square", "Hashing -> Collision -> Open Addressing (Array) / Chaining (List)"],
                dependencyGraph: ["dsa-u1-c1-t1"],
                learningObjectives: ["Simulate Linear and Quadratic probing for a sequence of keys", "Calculate Load Factor", "Explain the necessity of prime numbers for array sizes"],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Take a hash table of size 7. Insert [14, 21, 8, 1, 15] using `h(k) = k % 7` with Linear Probing. Do it again with Chaining. Compare the resulting structures.",
                examStrategy: "In numericals, explicitly write the equation evaluated at every step. E.g., `h(21) = 21%7 = 0. Slot 0 is full. Probe 1: (0+1)%7 = 1. Slot 1 is full.`",
                pyqMapping: ["What is a hash collision? Explain linear probing and chaining.", "Insert keys 10, 22, 31, 4, 15, 28, 17, 88 into a hash table of size 11 using quadratic probing."],
                weightage: 8,
                frequentlyAskedQuestions: [
                  { q: "Why use prime numbers for table size?", a: "If the data has patterns (e.g., all multiples of 10), and the table size is 10, everything collides at index 0. A prime number minimizes common factors, scattering patterned data evenly." },
                  { q: "Is chaining better than probing?", a: "Chaining is easier to implement and immune to clustering. However, Open Addressing is much more cache-friendly (better spatial locality) because it uses contiguous memory." }
                ],
                commonMistakes: ["Applying the secondary hash function just once and then stepping by 1. Double hashing implies stepping by `h2(k)` every time: `(h1 + 1*h2), (h1 + 2*h2)...`", "Not taking modulo M at every step of the probe sequence."],
                typicalMisconceptions: ["Thinking hash tables guarantee O(1) worst-case time. They guarantee O(1) AVERAGE time. The worst case is strictly O(N) when everything collides."]
              },
              intelligence: {
                difficultyPrediction: 35,
                failureProbability: 10,
                averageStudyTime: 85,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 85,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 21,
                retentionScore: 80,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 90,
                careerMapping: ["Backend Engineer", "Database Developer"]
              }
            },
            {
              id: "dsa-u4-c2-t2",
              title: "Elementary Sorts: Bubble, Selection, Insertion",
              objectives: [
                "Trace all three sorts pass-by-pass on a given array",
                "Identify stability, adaptivity and swap counts of each",
              ],
              prerequisites: ["dsa-u1-c1-t2"],
              difficulty: 2,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Bubble: adjacent swaps push the max right each pass; with an early-exit flag, best case O(n) on sorted input.",
                "Selection: find min of the unsorted suffix and swap — ALWAYS Θ(n²) comparisons but at most n − 1 swaps (best when writes are expensive); NOT stable.",
                "Insertion: grow a sorted prefix by shifting; O(n + inversions) — the adaptive one, best for nearly-sorted or small arrays.",
                "Stable = equal keys keep relative order: bubble ✔, insertion ✔, selection ✘ (standard form).",
              ],
              commonMistakes: [
                "Showing selection sort doing many swaps per pass — it swaps exactly once per pass.",
                "Claiming insertion sort's best case is O(n²); on sorted input it is O(n).",
              ],
              examTips: [
                "Learn the 6-row comparison table (best/avg/worst/space/stable/adaptive × 3 algorithms) — it answers a full 5-marker verbatim.",
                "When tracing, underline the sorted region each pass; it makes the invariant visible to the examiner.",
              ],
              knowledge: {
                officialSyllabus: "Sorting Algorithms: Bubble Sort, Selection Sort, Insertion Sort, Time and Space Complexity, Stability.",
                deepExplanation: "Elementary sorts run in O(N^2) average/worst time because they eliminate at most one inversion per comparison/swap. Bubble Sort repeatedly swaps adjacent out-of-order elements, 'bubbling' the maximum to the right. Selection Sort scans the unsorted portion to find the absolute minimum and swaps it to the front, taking exactly O(N^2) comparisons universally, but strictly O(N) swaps (useful for EEPROM/Flash memory where writes degrade hardware). Insertion Sort assumes the first 'k' elements are sorted, takes the 'k+1'th element, and shifts larger elements to insert it in place. Insertion Sort is heavily 'adaptive': its time complexity is exactly proportional to O(N + Inversions), making it O(N) for nearly-sorted data.",
                simpleExplanation: "Bubble: Ask 'Are you taller than the guy next to you? If so, swap.' The tallest guy moves to the end. Selection: Scan the whole room, find the absolute shortest person, put them in chair #1. Repeat for chair #2. Insertion: Like sorting playing cards in your hand. Take one new card, slide it past the bigger ones, and drop it in its exact correct spot.",
                advancedExplanation: "Despite O(N^2) complexity, Insertion Sort is extremely fast for tiny arrays (N < 20) due to low overhead, zero recursion, and perfect cache locality (hardware prefetching). Modern hybrid sorts (TimSort in Python, Introsort in C++) explicitly fall back to Insertion Sort when the recursive subproblem size drops below 16-32 elements. Stability is a crucial property where identical values retain their original relative order; Selection Sort violates this because its long-range swap can jump over identical elements.",
                realWorldExamples: ["Sorting hands in card games (Insertion Sort)", "Small dataset sorting in embedded systems with limited memory (Selection Sort)"],
                visualExplanationHints: ["Use vertical bars. Bubble: two adjacent highlighted bars moving right. Selection: A scanner beam scanning the whole array, then swapping with the front. Insertion: A sorted block on the left slowly growing to the right."],
                memoryTricks: ["Bubble = Adjacent Swaps.", "Selection = Find Min, Swap Once.", "Insertion = Playing Cards (Shift and Insert)."],
                conceptMaps: ["O(N^2) Sorts -> Bubble (Swappy) / Selection (Searchy) / Insertion (Shifty)"],
                dependencyGraph: ["dsa-u1-c1-t1"],
                learningObjectives: ["Trace array states pass-by-pass for all three algorithms", "Define 'Stable Sort' and identify which sorts are stable", "Explain why Insertion Sort is O(N) on a sorted array"],
                difficultyLevel: 2,
                estimatedStudyTime: 80,
                revisionStrategy: "Take array [5, 2, 4, 6, 1, 3]. Run all three sorts on paper. Count exactly how many SWAPS each algorithm performs.",
                examStrategy: "If asked to trace a sort, do not just show the final answer. Write out the full array after Pass 1, Pass 2, etc. Circle the elements that were swapped.",
                pyqMapping: ["Explain Insertion sort and trace it on [7, 4, 10, 8, 3, 1].", "Differentiate between stable and unstable sorting algorithms with examples."],
                weightage: 5,
                frequentlyAskedQuestions: [
                  { q: "Is Bubble Sort ever used in real life?", a: "Virtually never. It is purely pedagogical. Even for nearly sorted data, Insertion sort outperforms it significantly." },
                  { q: "What does 'In-Place' mean?", a: "It means the algorithm requires O(1) auxiliary space (maybe just a few variables for indices or swaps), operating directly on the input array." }
                ],
                commonMistakes: ["Confusing Selection Sort and Insertion Sort traces. Selection finds the minimum. Insertion takes the NEXT element, regardless of whether it's the minimum.", "Forgetting the 'early exit' boolean flag in Bubble Sort, which prevents it from running O(N^2) on an already sorted array."],
                typicalMisconceptions: ["Thinking O(N^2) sorts are completely useless. They are actually faster than Quicksort/MergeSort for very small arrays due to lower constant factors."]
              },
              intelligence: {
                difficultyPrediction: 15,
                failureProbability: 5,
                averageStudyTime: 60,
                expectedMarks: 5,
                weightagePrediction: 5,
                topicDependency: 70,
                conceptConfidence: 95,
                weakTopicDetection: false,
                masteryScore: 90,
                revisionInterval: 30,
                retentionScore: 85,
                placementScore: 70,
                interviewScore: 85,
                learningPriority: 80,
                careerMapping: ["Junior Developer", "Embedded Engineer"]
              }
            },
            {
              id: "dsa-u4-c2-t3",
              title: "Efficient Sorts: Merge, Quick, Heap Sort",
              objectives: [
                "Implement merge sort and quicksort (Lomuto/Hoare partition)",
                "Explain quicksort's O(n²) worst case and pivot mitigation",
                "Run heap sort using a max-heap in place",
              ],
              prerequisites: ["dsa-u2-c2-t2", "dsa-u3-c2-t1", "dsa-u4-c2-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 130,
              notes: [
                "Merge sort: split, sort halves, merge — Θ(n log n) ALWAYS, stable, but O(n) auxiliary array.",
                "Quicksort: partition around a pivot then recurse; average Θ(n log n), worst Θ(n²) on sorted input with first/last pivot — fix with random or median-of-three pivot.",
                "Heap sort: build-max-heap O(n), then n× (swap root with end, shrink, sift down) — Θ(n log n), in-place, NOT stable.",
                "Lomuto partition places the pivot at its final index with one scan; know it line-by-line for code questions.",
                "Merge sort is preferred for linked lists (no random access needed) and external sorting.",
              ],
              commonMistakes: [
                "After partitioning, recursing on ranges that still include the pivot index — infinite recursion.",
                "Merging without handling the leftover tail of one half.",
              ],
              examTips: [
                "'Sort [array] showing all passes of quicksort with last element as pivot' — practise the exact trace format: array with pivot circled per level.",
                "Quote the sorting cheat-row: merge n log n/n log n/n log n stable; quick n log n/n log n/n² in-place; heap n log n all cases in-place.",
              ],
              knowledge: {
                officialSyllabus: "Advanced Sorting: Merge Sort, Quick Sort, Heap Sort, Algorithm tracing, Worst and Average Case Analysis.",
                deepExplanation: "Divide and Conquer paradigms break the O(N^2) barrier, achieving the theoretical comparison bound of Ω(N log N). Merge Sort guarantees O(N log N) by recursively halving the array and executing an O(N) merge; it requires O(N) extra space, making it unfavorable for large in-memory arrays but excellent for external (disk) sorting. Quick Sort chooses a pivot, partitions the array (smaller to left, larger to right), and recurses. While average O(N log N), picking a bad pivot (e.g., first/last element on a sorted array) yields O(N^2). Mitigations include Randomized Quick Sort or Median-of-Three. Heap Sort is an elegant in-place O(N log N) sort: it builds a Max Heap, then repeatedly extracts the max, placing it at the end of the shrinking array.",
                simpleExplanation: "Merge Sort: Cut the list in half until you have single items, then zip them back together in order. Quick Sort: Pick a random guy (Pivot). Tell everyone shorter to stand on his left, everyone taller on his right. Then repeat for the left group and right group. Heap Sort: Build a Max Heap (CEO at top). Fire the CEO, put him at the end of the line. Promote the new highest manager to CEO. Repeat.",
                advancedExplanation: "Quick Sort generally outperforms Heap and Merge Sort in practice due to its extremely tight inner loop and near-perfect cache spatial locality, despite its lack of theoretical worst-case guarantee. V8 (JavaScript) and Java utilize TimSort (Merge + Insertion hybrid). Introsort (used in C++ `std::sort`) runs Quick Sort, but if the recursion depth exceeds 2*log(N) (indicating O(N^2) degradation), it forcefully switches to Heap Sort to guarantee O(N log N) worst-case.",
                realWorldExamples: ["`std::sort` in C++ (Introsort)", "`Arrays.sort()` in Java (TimSort/Dual-Pivot Quicksort)", "External Sorting of multi-terabyte database files (Merge Sort)"],
                visualExplanationHints: ["Merge Sort: A tree splitting down to leaves, then merging up. Quick Sort: A horizontal array being chopped into smaller segments by circled pivots. Heap Sort: A tree slowly shrinking while the array fills up from right to left."],
                memoryTricks: ["Merge = Stable, O(N) space.", "Quick = Fastest, Unstable, O(N^2) worst case.", "Heap = In-Place, Unstable, O(N log N) worst case."],
                conceptMaps: ["Divide & Conquer Sorts -> Merge (Split/Merge) / Quick (Partition/Recurse)"],
                dependencyGraph: ["dsa-u2-c2-t2", "dsa-u3-c2-t1"],
                learningObjectives: ["Write the Partition algorithm for Quick Sort", "Analyze the recurrence relation for Merge Sort", "Simulate Heap Sort by extracting from a Max Heap"],
                difficultyLevel: 4,
                estimatedStudyTime: 130,
                revisionStrategy: "Write out the Lomuto partition logic from memory. Memorize the 'Sorting Properties Table' (Algorithm vs Best/Worst/Avg Time vs Space vs Stability).",
                examStrategy: "For Quick Sort traces, clearly circle the pivot at each step and draw lines showing the array splitting into two distinct sub-arrays.",
                pyqMapping: ["Trace Quicksort on the following data... What is its worst-case complexity?", "Explain Merge Sort with a recursion tree.", "Write an algorithm for Heap Sort."],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Why is Quick Sort preferred over Merge Sort for arrays?", a: "Because Quick Sort is 'In-Place' (O(1) auxiliary array space, though O(log N) stack space) and its memory access patterns are highly cache-friendly." },
                  { q: "Can Merge Sort be done In-Place?", a: "Technically yes, but the algorithm becomes exceedingly complex and slow, destroying its practical utility. Standard Merge Sort is always O(N) space." }
                ],
                commonMistakes: ["In Quick Sort partition, confusing the indices and failing to place the pivot in its final, correct resting place.", "Thinking Heap Sort uses a Min-Heap to sort ascending. To sort ascending IN-PLACE, you MUST use a Max-Heap, repeatedly swapping the max to the back of the array."],
                typicalMisconceptions: ["Believing Quick Sort is always O(N log N). It is uniquely vulnerable to adversarial input (sorted or reverse-sorted data) if a naive pivot selection strategy is used."]
              },
              intelligence: {
                difficultyPrediction: 55,
                failureProbability: 25,
                averageStudyTime: 110,
                expectedMarks: 8,
                weightagePrediction: 12,
                topicDependency: 95,
                conceptConfidence: 65,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 7,
                retentionScore: 70,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Algorithm Engineer", "Systems Programmer"]
              }
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    {
      id: "dsa-f1",
      title: "1-D Array Address",
      expression: "Addr(A[i]) = Base + (i − LB) × size",
      description: "Byte address of the i-th element given base address, lower bound and element size.",
      unitNumber: 1,
      tags: ["arrays", "numerical"],
    },
    {
      id: "dsa-f2",
      title: "Row-Major 2-D Address",
      expression: "Addr(A[i][j]) = Base + [(i − LB₁)·nCols + (j − LB₂)] × size",
      description: "Row-major layout (C language). Swap row/column roles for column-major.",
      unitNumber: 1,
      tags: ["arrays", "numerical"],
    },
    {
      id: "dsa-f3",
      title: "Circular Queue Pointer Update",
      expression: "rear = (rear + 1) mod N ;  front = (front + 1) mod N",
      description: "Wrap-around index arithmetic; full when (rear + 1) mod N == front.",
      unitNumber: 1,
      tags: ["queue"],
    },
    {
      id: "dsa-f4",
      title: "Tower of Hanoi Moves",
      expression: "M(n) = 2ⁿ − 1",
      description: "Minimum moves for n discs; from recurrence M(n) = 2M(n−1) + 1.",
      unitNumber: 2,
      tags: ["recursion", "numerical"],
    },
    {
      id: "dsa-f5",
      title: "Max Nodes in Binary Tree",
      expression: "N_max = 2^(h+1) − 1",
      description: "Nodes in a perfect binary tree of height h; conversely min height = ⌈log₂(n+1)⌉ − 1.",
      unitNumber: 3,
      tags: ["trees", "numerical"],
    },
    {
      id: "dsa-f6",
      title: "Full Binary Tree Leaf Relation",
      expression: "n₀ = n₂ + 1",
      description: "Leaves exceed degree-2 nodes by exactly one in any binary tree.",
      unitNumber: 3,
      tags: ["trees"],
    },
    {
      id: "dsa-f7",
      title: "Heap Index Navigation (0-based)",
      expression: "parent(i) = ⌊(i−1)/2⌋ ;  left = 2i + 1 ;  right = 2i + 2",
      description: "Array embedding of a complete binary tree — the basis of heap operations.",
      unitNumber: 3,
      tags: ["heap"],
    },
    {
      id: "dsa-f8",
      title: "Catalan Number (distinct BSTs)",
      expression: "C(n) = (2n)! / (n! · (n+1)!)",
      description: "Number of structurally distinct BSTs (or binary trees) on n keys.",
      unitNumber: 3,
      tags: ["trees", "numerical"],
    },
    {
      id: "dsa-f9",
      title: "Handshaking Lemma",
      expression: "Σ deg(v) = 2·|E|",
      description: "Total degree of an undirected graph counts every edge twice.",
      unitNumber: 4,
      tags: ["graphs"],
    },
    {
      id: "dsa-f10",
      title: "Hash Load Factor",
      expression: "α = n / m",
      description: "Items per slot; chaining search ≈ 1 + α/2 (successful); open addressing needs α < 1.",
      unitNumber: 4,
      tags: ["hashing", "numerical"],
    },
    {
      id: "dsa-f11",
      title: "MST Edge Count",
      expression: "|E_MST| = V − 1",
      description: "Any spanning tree of a connected graph on V vertices has exactly V − 1 edges.",
      unitNumber: 4,
      tags: ["graphs"],
    },
    {
      id: "dsa-f12",
      title: "Sorting Complexity Ladder",
      expression: "Bubble/Sel/Ins: O(n²) — Merge/Heap: O(n log n) — Quick: O(n log n) avg, O(n²) worst",
      description: "The comparison-sort summary every paper asks in some form; Ω(n log n) is the comparison lower bound.",
      unitNumber: 4,
      tags: ["sorting"],
    },
  ],
  codeSnippets: [
    {
      id: "dsa-cs1",
      title: "Array Stack push/pop with guards",
      language: "c",
      code: `#define MAX 100
int stack[MAX], top = -1;

int push(int x) {
    if (top == MAX - 1) return -1;   /* overflow  */
    stack[++top] = x;
    return 0;
}

int pop(int *out) {
    if (top == -1) return -1;        /* underflow */
    *out = stack[top--];
    return 0;
}`,
      explanation:
        "The two guard clauses are what examiners check first. Note pre-increment on push (move then write) and post-decrement on pop (read then move).",
      topicId: "dsa-u1-c2-t1",
    },
    {
      id: "dsa-cs2",
      title: "Iterative linked-list reversal",
      language: "c",
      code: `struct Node { int data; struct Node *next; };

struct Node *reverse(struct Node *head) {
    struct Node *prev = NULL, *curr = head, *next;
    while (curr != NULL) {
        next = curr->next;   /* save   */
        curr->next = prev;   /* flip   */
        prev = curr;         /* march  */
        curr = next;
    }
    return prev;             /* new head */
}`,
      explanation:
        "The three-pointer dance: save the forward link before flipping it. Runs in O(n) time, O(1) space — the follow-up interviewers always ask.",
      topicId: "dsa-u2-c1-t1",
    },
    {
      id: "dsa-cs3",
      title: "BST insertion (recursive)",
      language: "c",
      code: `struct Node *insert(struct Node *root, int key) {
    if (root == NULL) {
        struct Node *n = malloc(sizeof *n);
        n->data = key; n->left = n->right = NULL;
        return n;
    }
    if (key < root->data)
        root->left = insert(root->left, key);
    else if (key > root->data)
        root->right = insert(root->right, key);
    return root;   /* duplicates ignored */
}`,
      explanation:
        "Each call either creates the node (base case) or delegates to the correct subtree, re-linking on the way out — the standard pattern for all recursive tree mutation.",
      topicId: "dsa-u3-c1-t2",
    },
    {
      id: "dsa-cs4",
      title: "BFS over an adjacency list",
      language: "cpp",
      code: `void bfs(int src, const vector<vector<int>>& adj, int V) {
    vector<bool> visited(V, false);
    queue<int> q;
    visited[src] = true;         // mark when ENQUEUED
    q.push(src);
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << ' ';
        for (int v : adj[u])
            if (!visited[v]) {
                visited[v] = true;
                q.push(v);
            }
    }
}`,
      explanation:
        "Marking on enqueue (not dequeue) prevents duplicate queue entries — the subtle bug most students write in exams. O(V + E) overall.",
      topicId: "dsa-u4-c1-t2",
    },
    {
      id: "dsa-cs5",
      title: "Quicksort with Lomuto partition",
      language: "c",
      code: `int partition(int a[], int lo, int hi) {
    int pivot = a[hi], i = lo - 1;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) { i++; swap(&a[i], &a[j]); }
    swap(&a[i + 1], &a[hi]);
    return i + 1;                 /* pivot's final index */
}

void quicksort(int a[], int lo, int hi) {
    if (lo < hi) {
        int p = partition(a, lo, hi);
        quicksort(a, lo, p - 1);  /* pivot excluded */
        quicksort(a, p + 1, hi);
    }
}`,
      explanation:
        "Lomuto keeps everything < pivot left of i. Recursing on p−1 / p+1 (excluding the pivot) is what prevents infinite recursion.",
      topicId: "dsa-u4-c2-t3",
    },
    {
      id: "dsa-cs6",
      title: "Hash table with separate chaining",
      language: "c",
      code: `#define M 10
struct Entry { int key; struct Entry *next; };
struct Entry *table[M];          /* zero-initialised */

void insert(int key) {
    int h = ((key % M) + M) % M; /* safe for negatives */
    struct Entry *e = malloc(sizeof *e);
    e->key = key;
    e->next = table[h];          /* prepend O(1) */
    table[h] = e;
}`,
      explanation:
        "Chaining turns each bucket into a linked list; prepending keeps insertion O(1). The double-mod trick handles negative keys in C.",
      topicId: "dsa-u4-c2-t1",
    },
  ],
  pyqs: [
    {
      id: "dsa-p1",
      question:
        "Define Big-O, Big-Omega and Big-Theta notations with suitable graphs, and prove that 3n² + 5n + 2 = O(n²).",
      years: [2019, 2021, 2022, 2024],
      marks: 7,
      unitNumber: 1,
      topicId: "dsa-u1-c1-t2",
      important: true,
      hint: "Definitions + three sandwich diagrams + a constants proof (c = 10, n₀ = 1 works).",
    },
    {
      id: "dsa-p2",
      question:
        "Convert the infix expression A + B * (C ^ D − E) ^ (F + G * H) − I into postfix, showing the stack after every symbol.",
      years: [2018, 2020, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "dsa-u1-c2-t2",
      important: true,
      hint: "Three-column trace; remember ^ is right-associative so incoming ^ does NOT pop an existing ^.",
    },
    {
      id: "dsa-p3",
      question:
        "Write an algorithm to insert and delete elements in a circular queue implemented using an array. State all boundary conditions.",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "dsa-u1-c2-t3",
      important: true,
      hint: "Four conditions: empty, full ((rear+1)%N==front), enqueue update, dequeue update.",
    },
    {
      id: "dsa-p4",
      question:
        "Write a C function to reverse a singly linked list iteratively and analyse its time and space complexity.",
      years: [2020, 2021, 2023, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "dsa-u2-c1-t1",
      important: true,
      hint: "Three pointers (prev, curr, next); O(n) time, O(1) space; draw before/after diagrams.",
    },
    {
      id: "dsa-p5",
      question:
        "Explain the Tower of Hanoi problem. Derive the recurrence for the number of moves and solve it for n discs.",
      years: [2018, 2021],
      marks: 5,
      unitNumber: 2,
      topicId: "dsa-u2-c2-t1",
      important: false,
      hint: "M(n) = 2M(n−1) + 1 with M(1) = 1 telescopes to 2ⁿ − 1.",
    },
    {
      id: "dsa-p6",
      question:
        "Construct a binary tree whose inorder traversal is D B E A F C G and preorder traversal is A B D E C F G. Then write its postorder traversal.",
      years: [2019, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "dsa-u3-c1-t1",
      important: true,
      hint: "Preorder's first element is the root; split inorder around it and recurse on both halves.",
    },
    {
      id: "dsa-p7",
      question:
        "Insert the keys 21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7 into an initially empty AVL tree, showing the balance factors and rotations at each step.",
      years: [2020, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "dsa-u3-c1-t3",
      important: true,
      hint: "Name every rotation (LL/RR/LR/RL) and rotate only the lowest unbalanced ancestor.",
    },
    {
      id: "dsa-p8",
      question:
        "Build a max-heap from the array [4, 10, 3, 5, 1, 15, 9, 7] using the bottom-up method, then sort it using heap sort showing the array after every extraction.",
      years: [2019, 2022, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "dsa-u3-c2-t1",
      important: true,
      hint: "Heapify from index ⌊n/2⌋−1 down to 0; then repeatedly swap root with last and sift down.",
    },
    {
      id: "dsa-p9",
      question:
        "Apply Dijkstra's algorithm on the given weighted graph from source A, showing the distance table at every iteration. Why does the algorithm fail for negative edge weights?",
      years: [2018, 2021, 2023],
      marks: 10,
      unitNumber: 4,
      topicId: "dsa-u4-c1-t3",
      important: true,
      hint: "Standard iteration table; failure: a finalised vertex can never be re-relaxed, but a negative edge could later shorten it.",
    },
    {
      id: "dsa-p10",
      question:
        "Insert the keys 76, 93, 40, 47, 10, 55 into a hash table of size 7 using h(k) = k mod 7 with (a) linear probing and (b) quadratic probing. Show the final tables.",
      years: [2020, 2022],
      marks: 7,
      unitNumber: 4,
      topicId: "dsa-u4-c2-t1",
      important: true,
      hint: "Show the probe sequence for each collision; quadratic uses (h + i²) mod 7.",
    },
    {
      id: "dsa-p11",
      question:
        "Sort the array [38, 27, 43, 3, 9, 82, 10] using merge sort. Draw the complete recursion tree of splits and merges.",
      years: [2019, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "dsa-u4-c2-t3",
      important: false,
      hint: "Split to singletons, then merge pairwise upward; the tree has ⌈log₂7⌉ + 1 levels.",
    },
    {
      id: "dsa-p12",
      question:
        "Compare BFS and DFS with respect to data structure used, time complexity, and two applications of each.",
      years: [2018, 2020, 2023],
      marks: 5,
      unitNumber: 4,
      topicId: "dsa-u4-c1-t2",
      important: false,
      hint: "Queue vs stack; both O(V+E); BFS → shortest unweighted path; DFS → cycle detection / topological sort.",
    },
  ],
  quizBank: [
    {
      id: "dsa-q1",
      question: "Two consecutive (non-nested) loops each running n times give overall complexity:",
      options: ["O(n²)", "O(n)", "O(2ⁿ)", "O(n log n)"],
      answerIndex: 1,
      explanation: "Sequential work adds: O(n) + O(n) = O(2n) = O(n). Nesting, not sequence, multiplies.",
      topicId: "dsa-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "dsa-q2",
      question:
        "A 2-D array A[−3..5][−2..7] of 4-byte ints is stored row-major at base 1000. The address of A[2][3] is:",
      options: ["1220", "1240", "1200", "1260"],
      answerIndex: 0,
      explanation: "Rows span 10 columns. Offset = [(2−(−3))·10 + (3−(−2))] × 4 = (50+5)×4 = 220 → 1220.",
      topicId: "dsa-u1-c1-t3",
      difficulty: 3,
    },
    {
      id: "dsa-q3",
      question: "The postfix form of A + B * C − D is:",
      options: ["ABC*+D−", "AB+C*D−", "ABC+*D−", "ABCD*+−"],
      answerIndex: 0,
      explanation: "* binds tighter: (A + (B*C)) − D → A B C * + D −.",
      topicId: "dsa-u1-c2-t2",
      difficulty: 2,
    },
    {
      id: "dsa-q4",
      question: "In a circular queue of capacity N using the sacrificial-slot scheme, the maximum stored elements are:",
      options: ["N", "N − 1", "N + 1", "N/2"],
      answerIndex: 1,
      explanation: "One slot is left empty to distinguish full ((rear+1)%N == front) from empty (front == rear).",
      topicId: "dsa-u1-c2-t3",
      difficulty: 2,
    },
    {
      id: "dsa-q5",
      question: "Reversing a singly linked list iteratively requires how many extra pointers (beyond head)?",
      options: ["1", "2", "3", "n"],
      answerIndex: 2,
      explanation: "prev, curr and next — save the forward link, flip, then march. O(1) auxiliary space.",
      topicId: "dsa-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "dsa-q6",
      question: "The minimum number of moves to solve Tower of Hanoi with 6 discs is:",
      options: ["31", "63", "64", "127"],
      answerIndex: 1,
      explanation: "2ⁿ − 1 = 2⁶ − 1 = 63.",
      topicId: "dsa-u2-c2-t1",
      difficulty: 1,
    },
    {
      id: "dsa-q7",
      question: "Which traversal of a Binary Search Tree yields keys in ascending order?",
      options: ["Preorder", "Postorder", "Inorder", "Level order"],
      answerIndex: 2,
      explanation: "Left < root < right recursively makes inorder (L, root, R) emit sorted output.",
      topicId: "dsa-u3-c1-t2",
      difficulty: 1,
    },
    {
      id: "dsa-q8",
      question: "Inserting keys into an AVL tree, an imbalance where the new key went left of the left child needs:",
      options: ["A single left rotation", "A single right rotation", "Left-then-right rotation", "Right-then-left rotation"],
      answerIndex: 1,
      explanation: "LL case → one right rotation about the unbalanced node.",
      topicId: "dsa-u3-c1-t3",
      difficulty: 3,
    },
    {
      id: "dsa-q9",
      question: "In a 0-indexed array max-heap, the parent of the node at index 12 is at index:",
      options: ["6", "5", "11", "4"],
      answerIndex: 1,
      explanation: "parent(i) = ⌊(i−1)/2⌋ = ⌊11/2⌋ = 5.",
      topicId: "dsa-u3-c2-t1",
      difficulty: 2,
    },
    {
      id: "dsa-q10",
      question: "Which statement about BFS on an unweighted graph is TRUE?",
      options: [
        "It uses a stack and finds shortest paths",
        "It uses a queue and finds shortest paths (fewest edges)",
        "It uses a queue but cannot find shortest paths",
        "It requires the graph to be acyclic",
      ],
      answerIndex: 1,
      explanation: "Level-by-level expansion via a queue reaches every vertex first along a fewest-edges path.",
      topicId: "dsa-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "dsa-q11",
      question: "Dijkstra's algorithm may produce wrong answers when the graph has:",
      options: ["Cycles", "Negative edge weights", "More edges than vertices", "Multiple shortest paths"],
      answerIndex: 1,
      explanation: "Finalised vertices are never re-relaxed, so a later negative edge cannot correct an early commitment.",
      topicId: "dsa-u4-c1-t3",
      difficulty: 2,
    },
    {
      id: "dsa-q12",
      question: "With h(k) = k mod 10 and linear probing, inserting 12, 22, 32 places 32 at index:",
      options: ["2", "3", "4", "0"],
      answerIndex: 2,
      explanation: "12→2; 22 collides→3; 32 collides at 2, probes 3 (taken), lands at 4.",
      topicId: "dsa-u4-c2-t1",
      difficulty: 2,
    },
    {
      id: "dsa-q13",
      question: "Which sorting algorithm is stable AND guarantees O(n log n) in the worst case?",
      options: ["Quicksort", "Heap sort", "Merge sort", "Selection sort"],
      answerIndex: 2,
      explanation: "Merge sort is Θ(n log n) in all cases and stable; heap sort is O(n log n) but unstable; quicksort degrades to O(n²).",
      topicId: "dsa-u4-c2-t3",
      difficulty: 2,
    },
    {
      id: "dsa-q14",
      question: "Insertion sort runs fastest on which input?",
      options: ["Reverse-sorted array", "Random array", "Nearly-sorted array", "Array of equal elements only"],
      answerIndex: 2,
      explanation: "Its cost is O(n + inversions); nearly-sorted input has few inversions → near O(n). (Equal elements are also O(n) but 'nearly sorted' is the defining strength.)",
      topicId: "dsa-u4-c2-t2",
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "dsa-fc1", front: "Formal definition of f(n) = O(g(n))", back: "∃ constants c > 0 and n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀ — an asymptotic upper bound.", topicId: "dsa-u1-c1-t2" },
    { id: "dsa-fc2", front: "Row-major address of A[i][j]", back: "Base + [(i − LB₁)·nCols + (j − LB₂)] × size", topicId: "dsa-u1-c1-t3" },
    { id: "dsa-fc3", front: "Circular queue FULL condition (sacrificial slot)", back: "(rear + 1) mod N == front — one slot stays empty to disambiguate from the empty state.", topicId: "dsa-u1-c2-t3" },
    { id: "dsa-fc4", front: "Postfix evaluation rule for an operator", back: "Pop b (right operand), pop a (left operand), push a op b. First pop is the RIGHT operand.", topicId: "dsa-u1-c2-t2" },
    { id: "dsa-fc5", front: "Linked-list reversal loop body", back: "next = curr->next; curr->next = prev; prev = curr; curr = next;", topicId: "dsa-u2-c1-t1" },
    { id: "dsa-fc6", front: "Why is naive recursive Fibonacci exponential?", back: "Overlapping subproblems: fib(n−2) is recomputed inside both branches — the call tree has ~2ⁿ nodes.", topicId: "dsa-u2-c2-t1" },
    { id: "dsa-fc7", front: "BST delete: node with two children", back: "Replace its key with the inorder successor (min of right subtree), then delete the successor node.", topicId: "dsa-u3-c1-t2" },
    { id: "dsa-fc8", front: "AVL LR imbalance fix", back: "Left-rotate the left child, then right-rotate the unbalanced node (double rotation).", topicId: "dsa-u3-c1-t3" },
    { id: "dsa-fc9", front: "Build-heap complexity and why", back: "O(n): most nodes are near the leaves and sift down only a little — Σ over levels converges to 2n.", topicId: "dsa-u3-c2-t1" },
    { id: "dsa-fc10", front: "Kruskal vs Prim in one line each", back: "Kruskal: globally cheapest edge that avoids a cycle (edge-driven, union-find). Prim: cheapest edge crossing the growing tree (vertex-driven, heap).", topicId: "dsa-u4-c1-t3" },
    { id: "dsa-fc11", front: "Primary clustering", back: "Long runs of occupied slots formed by linear probing — collisions on any slot in the run extend the same run, degrading probes toward O(n).", topicId: "dsa-u4-c2-t1" },
    { id: "dsa-fc12", front: "Which classic sorts are stable?", back: "Bubble, insertion, merge — stable. Selection, quick, heap — not stable (standard implementations).", topicId: "dsa-u4-c2-t3" },
  ],
  labs: [
    {
      id: "dsa-l1",
      title: "Stack Library & Bracket Validator",
      objective: "Implement an array-backed stack module and use it to validate balanced brackets in source files.",
      tasks: [
        "Implement push, pop, peek, isEmpty, isFull with error codes",
        "Write a validator that scans (), {}, [] and reports the first mismatch position",
        "Extend the validator to evaluate a postfix expression from stdin",
      ],
      difficulty: 2,
      estMinutes: 120,
      vivaFollowUps: [
        "Why is peek O(1) but searching a stack O(n)?",
        "What happens to your validator on input ')(' and why?",
      ],
    },
    {
      id: "dsa-l2",
      title: "Singly Linked List Suite",
      objective: "Build a complete SLL module: insert (head/tail/position), delete, search, reverse, and length.",
      tasks: [
        "Define the node struct and constructor",
        "Implement all six operations with empty-list guards",
        "Demonstrate reversal on a 10-node list and print before/after",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: [
        "Why do we return the new head from insert-at-head in C?",
        "How would a dummy/sentinel node simplify your delete code?",
      ],
    },
    {
      id: "dsa-l3",
      title: "BST Visualiser",
      objective: "Implement BST insert/search/delete and print the tree sideways to verify structure.",
      tasks: [
        "Recursive insert and search",
        "Delete handling all three cases",
        "Inorder, preorder, postorder printers; sideways ASCII print with indentation",
      ],
      difficulty: 3,
      estMinutes: 180,
      vivaFollowUps: [
        "Show me the tree after deleting a node with two children — which replacement did you use?",
        "What input order degenerates your BST and what is the fix?",
      ],
    },
    {
      id: "dsa-l4",
      title: "Graph Traversals on Adjacency List",
      objective: "Read a graph from file, build an adjacency list, and run BFS and DFS from a user-chosen source.",
      tasks: [
        "Parse V, E and edge pairs; build the list",
        "Implement BFS (queue) and DFS (recursion) printing visit order",
        "Detect and report whether the graph is connected",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: [
        "Where exactly do you mark a node visited in BFS and why there?",
        "How would you adapt DFS to detect a cycle in a directed graph?",
      ],
    },
    {
      id: "dsa-l5",
      title: "Sorting Benchmark",
      objective: "Implement five sorts and empirically compare them on random, sorted and reverse-sorted inputs.",
      tasks: [
        "Implement bubble, insertion, selection, merge, quick",
        "Time each on n = 1k, 10k, 100k elements across the three input patterns",
        "Plot/tabulate results and explain anomalies (e.g. quicksort on sorted input)",
      ],
      difficulty: 4,
      estMinutes: 200,
      vivaFollowUps: [
        "Why did quicksort slow down on sorted input while insertion sort sped up?",
        "Which sort would you pick for 10 million integers and why?",
      ],
    },
  ],
  viva: [
    { id: "dsa-v1", question: "Why is the average search of a hash table O(1) but worst case O(n)?", answer: "With a good hash and low load factor keys spread evenly, so a bucket holds O(1) items; adversarial/unlucky keys can all collide into one bucket, forming an O(n) chain." },
    { id: "dsa-v2", question: "Stack vs queue in one sentence each, with one real use.", answer: "Stack is LIFO — function-call management; queue is FIFO — CPU/printer job scheduling." },
    { id: "dsa-v3", question: "Why does binary search need a sorted array?", answer: "The comparison at mid only tells which half can contain the key when order is guaranteed; without sorting, discarding half is unjustified." },
    { id: "dsa-v4", question: "What is the advantage of a doubly linked list over singly?", answer: "O(1) deletion of a known node and backward traversal, at the cost of one extra pointer per node." },
    { id: "dsa-v5", question: "Why are B-trees preferred over BSTs for databases?", answer: "High fan-out packs many keys per disk block, so the tree is shallow — far fewer disk reads per lookup than a binary tree." },
    { id: "dsa-v6", question: "Is heap sort stable? Why or why not?", answer: "No — the long-distance swap of the root with the last element can reorder equal keys." },
    { id: "dsa-v7", question: "When would you prefer an adjacency matrix over a list?", answer: "Dense graphs or when O(1) edge-existence queries dominate, e.g. repeated 'is (u,v) an edge?' checks." },
    { id: "dsa-v8", question: "What is a sentinel node and what does it buy you?", answer: "A dummy node at the head (or tail) that removes empty-list and head-deletion special cases, simplifying pointer logic." },
  ],
  roadmap: [
    "dsa-u1-c1-t1", "dsa-u1-c1-t2", "dsa-u1-c1-t3",
    "dsa-u1-c2-t1", "dsa-u1-c2-t2", "dsa-u1-c2-t3",
    "dsa-u2-c1-t1", "dsa-u2-c1-t2", "dsa-u2-c1-t3",
    "dsa-u2-c2-t1", "dsa-u2-c2-t2",
    "dsa-u3-c1-t1", "dsa-u3-c1-t2", "dsa-u3-c1-t3",
    "dsa-u3-c2-t1", "dsa-u3-c2-t2",
    "dsa-u4-c1-t1", "dsa-u4-c1-t2", "dsa-u4-c1-t3",
    "dsa-u4-c2-t1", "dsa-u4-c2-t2", "dsa-u4-c2-t3",
  ],
};
