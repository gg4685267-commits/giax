// @ts-nocheck
import { SubjectDataset } from "../../../../src/types/academic-engine";

export const TOCDataset: SubjectDataset = {
  id: "4CS4-06",
  name: "Theory Of Computation",
  code: "4CS4-06",
  credits: 3,
  description: "Comprehensive study of Automata Theory, Formal Languages, Turing Machines, and Computational Complexity. This course covers the mathematical foundations of computer science, defining what can and cannot be computed.",
  syllabus: [
    {
      unitNumber: 1,
      title: "Introduction",
      description: "Basic concepts of theory of computation, alphabets, strings, languages, and mathematical preliminaries.",
      topics: [
        {
          id: "toc-1-1",
          title: "Mathematical Preliminaries",
          description: "Sets, logic, functions, relations, and proof techniques.",
          content: `### Sets, Logic, Functions, and Relations
A **Set** is a well-defined collection of distinct objects. Sets are fundamental to defining languages and alphabets in TOC.
- **Operations on Sets**: Union ($\\cup$), Intersection ($\\cap$), Difference ($-$), Complement ($\\overline{A}$), and Cartesian Product ($\\times$).
- **Functions and Relations**: A relation is a subset of $A \\times B$. A function is a special type of relation where each element in the domain maps to exactly one element in the codomain.
  
### Alphabets, Strings, and Languages
- **Alphabet ($\\Sigma$)**: A finite, non-empty set of symbols. Example: $\\Sigma = \\{0, 1\\}$ is the binary alphabet.
- **String (or Word)**: A finite sequence of symbols chosen from some alphabet. The empty string is denoted by $\\epsilon$ (epsilon), and it has length 0.
- **Language**: A set of strings all of which are chosen from some $\\Sigma^*$, where $\\Sigma^*$ is the set of all possible strings over $\\Sigma$. A language $L$ is a subset of $\\Sigma^*$.

### Proof Techniques
- **Proof by Induction**: Used to prove statements over natural numbers. It involves a basis step and an inductive step.
- **Proof by Contradiction**: Assume the negation of what you want to prove, and show that this assumption leads to a mathematical contradiction.
- **Pigeonhole Principle**: If $n$ items are put into $m$ containers, with $n > m$, then at least one container must contain more than one item.`
        }
      ]
    },
    {
      unitNumber: 2,
      title: "Finite Automata & Regular Expressions",
      description: "Study of Deterministic and Non-deterministic Finite Automata, Regular Expressions, and the Pumping Lemma for Regular Languages.",
      topics: [
        {
          id: "toc-2-1",
          title: "Finite Automata (DFA and NFA)",
          description: "Formal definitions, properties, and equivalences of finite state machines.",
          content: `### Deterministic Finite Automata (DFA)
A DFA is a 5-tuple $(Q, \\Sigma, \\delta, q_0, F)$:
- $Q$: A finite set of states.
- $\\Sigma$: A finite input alphabet.
- $\\delta$: The transition function $\\delta: Q \\times \\Sigma \\rightarrow Q$.
- $q_0$: The start state ($q_0 \\in Q$).
- $F$: The set of accept (or final) states ($F \\subseteq Q$).

**Behavior of a DFA**: It processes an input string symbol by symbol, transitioning between states according to $\\delta$. If, after processing the entire string, it halts in an accept state $q \\in F$, the string is accepted.

### Nondeterministic Finite Automata (NFA)
An NFA is also a 5-tuple $(Q, \\Sigma, \\delta, q_0, F)$, but its transition function differs:
- $\\delta$: $\\delta: Q \\times (\\Sigma \\cup \\{\\epsilon\\}) \\rightarrow \\mathcal{P}(Q)$.
An NFA can have zero, one, or multiple transitions for a given symbol, and can transition on the empty string $\\epsilon$.

### Equivalence of NFA and DFA
Every language accepted by an NFA is also accepted by some DFA. The conversion is done using the **Subset Construction Algorithm**, which constructs a DFA where each state represents a subset of the NFA's states.`
        },
        {
          id: "toc-2-2",
          title: "Regular Expressions and Pumping Lemma",
          description: "Algebraic descriptions of regular languages and methods to prove a language is not regular.",
          content: `### Regular Expressions
Regular expressions represent regular languages algebraically.
- **Base Cases**: $\\emptyset$, $\\epsilon$, and $a$ (for $a \\in \\Sigma$).
- **Operations**: Union ($R_1 + R_2$), Concatenation ($R_1 R_2$), and Kleene Star ($R^*$).
**Kleene's Theorem** states that regular expressions and finite automata are equivalent in their expressive power (they both define exactly the class of Regular Languages).

### Pumping Lemma for Regular Languages
Used to prove that a language is **not** regular.
**Theorem**: If $L$ is a regular language, then there exists a pumping length $p$ such that any string $s \\in L$ with $|s| \\ge p$ can be divided into three pieces, $s = xyz$, satisfying the following conditions:
1. $xy^i z \\in L$ for each $i \\ge 0$.
2. $|y| > 0$.
3. $|xy| \\le p$.
**Application**: To prove $L = \\{0^n 1^n \\mid n \\ge 0\\}$ is not regular, assume it is, pick $s = 0^p 1^p$. By condition 3, $xy$ consists only of 0s, so $y$ consists only of 0s. Pumping $y$ ($i=2$) results in a string with more 0s than 1s, which is not in $L$. Contradiction.`
        }
      ]
    },
    {
      unitNumber: 3,
      title: "Context Free Grammars (CFG)",
      description: "Grammars for defining more complex languages, derivation trees, and normal forms.",
      topics: [
        {
          id: "toc-3-1",
          title: "Context Free Grammars and Derivations",
          description: "Definitions of CFG, parse trees, and ambiguity.",
          content: `### Context Free Grammar (CFG)
A CFG is a 4-tuple $(V, T, P, S)$:
- $V$: Finite set of variables (non-terminals).
- $T$: Finite set of terminals (alphabet symbols).
- $P$: Finite set of production rules of the form $A \\rightarrow \\alpha$, where $A \\in V$ and $\\alpha \\in (V \\cup T)^*$.
- $S$: The start variable.

### Derivation and Parse Trees
- A **Derivation** is a sequence of rule applications that transforms the start variable into a string of terminals.
- A **Parse Tree** is a graphical representation of a derivation. The root is $S$, internal nodes are variables, and leaves are terminals or $\\epsilon$.

### Ambiguity
A grammar is ambiguous if there exists a string in its language that has more than one leftmost derivation (or equivalently, more than one distinct parse tree). Removing ambiguity often requires rewriting the grammar to enforce precedence and associativity.`
        },
        {
          id: "toc-3-2",
          title: "Normal Forms: Chomsky and Greibach",
          description: "Simplification of CFGs and normal forms.",
          content: `### Simplification of CFGs
Before converting a grammar to normal form, we must:
1. Eliminate $\\epsilon$-productions ($A \\rightarrow \\epsilon$).
2. Eliminate unit productions ($A \\rightarrow B$).
3. Eliminate useless symbols (non-generating and unreachable symbols).

### Chomsky Normal Form (CNF)
A CFG is in CNF if all its production rules are of the form:
- $A \\rightarrow BC$ (where $B, C \\in V$)
- $A \\rightarrow a$ (where $a \\in T$)
Every CFG without $\\epsilon$ can be converted into an equivalent grammar in CNF. Parsing algorithms like CYK require grammars to be in CNF.

### Greibach Normal Form (GNF)
A CFG is in GNF if all productions are of the form:
- $A \\rightarrow a\\alpha$ (where $a \\in T$ and $\\alpha \\in V^*$)
Useful for relating CFGs to Pushdown Automata because every rule consumes exactly one terminal symbol.`
        }
      ]
    },
    {
      unitNumber: 4,
      title: "Pushdown Automata & Context Free Languages",
      description: "Automata for CFLs and the properties of Context Free Languages.",
      topics: [
        {
          id: "toc-4-1",
          title: "Pushdown Automata (PDA)",
          description: "Definition of PDA, NPDA, DPDA, and their equivalence to CFGs.",
          content: `### Pushdown Automata
A Pushdown Automaton is essentially an NFA equipped with a stack memory. It is a 7-tuple $(Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$:
- $\\Gamma$: The stack alphabet.
- $Z_0$: The initial stack symbol.
- $\\delta$: $Q \\times (\\Sigma \\cup \\{\\epsilon\\}) \\times \\Gamma \\rightarrow \\mathcal{P}(Q \\times \\Gamma^*)$.
A PDA uses the stack to keep track of information (e.g., counting the number of 0s to match with 1s).

### Nondeterministic vs Deterministic PDA
- **NPDA**: A PDA that allows nondeterminism. The class of languages accepted by NPDAs is exactly the class of Context Free Languages (CFLs).
- **DPDA**: A deterministic version of PDA. Unlike finite automata, DPDA and NPDA are **not equivalent**. DPDAs accept a proper subset of CFLs known as Deterministic Context-Free Languages (DCFLs).

### Acceptance
A PDA can accept by two methods:
1. **Final State**: The input is fully consumed and the PDA is in a state $q \\in F$.
2. **Empty Stack**: The input is fully consumed and the stack is completely empty.
These two methods are equivalent in expressive power.`
        },
        {
          id: "toc-4-2",
          title: "Properties of CFLs and Pumping Lemma",
          description: "Closure properties and the Pumping Lemma for Context Free Languages.",
          content: `### Pumping Lemma for CFLs
Used to prove a language is not a CFL.
**Theorem**: If $L$ is a CFL, there exists a pumping length $p$ such that any string $s \\in L$ of length $\\ge p$ can be written as $s = uvxyz$ satisfying:
1. $uv^i xy^i z \\in L$ for all $i \\ge 0$.
2. $|vy| > 0$.
3. $|vxy| \\le p$.
**Example**: Proving $L = \\{a^n b^n c^n \\mid n \\ge 0\\}$ is not context-free. A PDA cannot keep track of three counts simultaneously because of the LIFO nature of the stack.

### Closure Properties
CFLs are **closed** under:
- Union
- Concatenation
- Kleene Star
CFLs are **not closed** under:
- Intersection (though the intersection of a CFL and a Regular Language is a CFL)
- Complement`
        }
      ]
    },
    {
      unitNumber: 5,
      title: "Turing Machines & Chomsky Hierarchy",
      description: "The most powerful computational model, recursive languages, and language classification.",
      topics: [
        {
          id: "toc-5-1",
          title: "Turing Machines",
          description: "Definition and design of Turing Machines.",
          content: `### The Turing Machine (TM) Model
A Turing Machine is a 7-tuple $(Q, \\Sigma, \\Gamma, \\delta, q_0, q_{accept}, q_{reject})$.
It consists of a finite control, an infinite tape (divided into cells), and a read/write head that can move left or right.
- $\\delta: Q \\times \\Gamma \\rightarrow Q \\times \\Gamma \\times \\{L, R\\}$.
At each step, the TM reads the symbol under the head, writes a new symbol, changes state, and moves the head Left or Right.

### Power of Turing Machines
A TM can compute any algorithm. According to the **Church-Turing Thesis**, any intuitive notion of an algorithm or computable function is completely captured by a Turing Machine.
Variations (like multi-tape TMs, non-deterministic TMs) do not increase the fundamental computing power, only the efficiency.`
        },
        {
          id: "toc-5-2",
          title: "Recursive and Recursively Enumerable Languages",
          description: "Decidability, Halting Problem, and Chomsky Hierarchy.",
          content: `### Language Classes
- **Recursively Enumerable (RE) Languages**: A language is RE (or Turing-recognizable) if there exists a TM that accepts all strings in the language. If a string is not in the language, the TM might loop forever.
- **Recursive Languages**: A language is Recursive (or Turing-decidable) if there exists a TM that accepts all strings in the language and explicitly rejects all strings not in the language (i.e., it always halts).

### The Halting Problem
The problem of determining whether an arbitrary TM $M$ will halt on a given input $w$. It is proven to be **undecidable**. No algorithm can solve the Halting Problem for all possible TM-input pairs.

### The Chomsky Hierarchy
1. **Type-0 (Unrestricted Grammars)**: Recursively Enumerable Languages (Recognized by Turing Machines).
2. **Type-1 (Context-Sensitive Grammars)**: Context-Sensitive Languages (Recognized by Linear Bounded Automata).
3. **Type-2 (Context-Free Grammars)**: Context-Free Languages (Recognized by Pushdown Automata).
4. **Type-3 (Regular Grammars)**: Regular Languages (Recognized by Finite Automata).`
        }
      ]
    },
    {
      unitNumber: 6,
      title: "Tractable and Untractable Problems",
      description: "Computational complexity, polynomial time, and NP-completeness.",
      topics: [
        {
          id: "toc-6-1",
          title: "P, NP, and NP-Complete",
          description: "Understanding computational complexity classes and reductions.",
          content: `### Tractability
A problem is considered computationally tractable if it can be solved in polynomial time, $\\mathcal{O}(n^k)$ for some constant $k$. Intractable problems require exponential time, making them practically unsolvable for large inputs.

### Complexity Classes
- **P (Polynomial Time)**: The class of decision problems that can be *solved* by a deterministic TM in polynomial time.
- **NP (Nondeterministic Polynomial Time)**: The class of decision problems whose proposed solutions can be *verified* by a deterministic TM in polynomial time. Equivalently, problems solvable by a non-deterministic TM in polynomial time.
- **NP-Hard**: A problem is NP-Hard if every problem in NP can be reduced to it in polynomial time.
- **NP-Complete (NPC)**: A problem is NP-Complete if it is in NP and is NP-Hard. These are the hardest problems in NP.

### Polynomial-Time Reductions
To prove a problem $B$ is NP-Complete, we show that $B \\in NP$, and we take a known NP-Complete problem $A$ and show a polynomial-time reduction from $A$ to $B$ ($A \\le_p B$).
- **Cook-Levin Theorem**: Proved that the Boolean Satisfiability Problem (SAT) is NP-Complete, providing the first known NP-Complete problem.`
        }
      ]
    }
  ],
  mcqs: [
    {
      question: "Which of the following is true regarding Deterministic Finite Automata (DFA) and Non-deterministic Finite Automata (NFA)?",
      options: [
        "NFA is more powerful than DFA in terms of the languages it can recognize.",
        "DFA and NFA can recognize exactly the same class of languages.",
        "DFA is more powerful than NFA.",
        "Every DFA is an NFA, but they do not recognize the same class of languages."
      ],
      correctAnswer: 1,
      explanation: "DFA and NFA are equivalent in power; both recognize the class of Regular Languages. Any NFA can be converted to an equivalent DFA using subset construction."
    },
    {
      question: "The Pumping Lemma for Regular Languages is primarily used to prove that a language is:",
      options: [
        "Regular",
        "Context-Free",
        "Not Regular",
        "Decidable"
      ],
      correctAnswer: 2,
      explanation: "The Pumping Lemma provides a necessary condition for a language to be regular. By proof by contradiction, showing a language fails the pumping lemma proves it is not regular."
    },
    {
      question: "What is the highest level language class in the Chomsky Hierarchy?",
      options: [
        "Regular Languages",
        "Context-Free Languages",
        "Context-Sensitive Languages",
        "Recursively Enumerable Languages"
      ],
      correctAnswer: 3,
      explanation: "Type-0 languages, or Recursively Enumerable languages, generated by unrestricted grammars and recognized by Turing Machines, are at the top of the Chomsky Hierarchy."
    },
    {
      question: "Which data structure is fundamentally equivalent to the memory mechanism of a Pushdown Automaton?",
      options: [
        "Queue",
        "Linked List",
        "Stack",
        "Hash Table"
      ],
      correctAnswer: 2,
      explanation: "A Pushdown Automaton (PDA) uses a LIFO Stack to keep track of state, distinguishing it from Finite Automata which have no memory beyond their current state."
    },
    {
      question: "If an NP-Complete problem can be solved in polynomial time, what is the consequence?",
      options: [
        "P = NP",
        "P != NP",
        "It implies the Halting Problem is decidable",
        "No consequence"
      ],
      correctAnswer: 0,
      explanation: "If any NP-Complete problem has a polynomial-time algorithm, then by definition of NP-Completeness (where every NP problem reduces to it in polynomial time), all NP problems can be solved in polynomial time, thus P = NP."
    },
    {
      question: "A language is called 'Turing-decidable' (or Recursive) if:",
      options: [
        "A TM accepts all strings in the language and loops on strings not in it.",
        "A TM accepts all strings in the language and halts/rejects all strings not in the language.",
        "No TM can process it.",
        "It can be parsed by a CFG."
      ],
      correctAnswer: 1,
      explanation: "Recursive (Turing-decidable) languages have a TM that always halts (either accepts or rejects) for any given input."
    }
  ],
  vivaQuestions: [
    {
      question: "Explain the difference between an NFA and a DFA.",
      answer: "A DFA has exactly one transition for each symbol from every state, meaning its computation path is uniquely determined. An NFA can have zero, one, or multiple transitions for a symbol, and can transition on the empty string (epsilon). An NFA can be thought of as exploring multiple paths simultaneously, accepting if any path leads to an accept state. However, they are equivalent in power."
    },
    {
      question: "What is the Church-Turing Thesis?",
      answer: "The Church-Turing thesis states that any intuitive notion of an algorithm or computable function can be simulated by a Turing Machine. It establishes the Turing Machine as the ultimate mathematical model for general computation."
    },
    {
      question: "Why is the intersection of two Context-Free Languages not necessarily Context-Free?",
      answer: "CFLs are recognized by PDAs, which have a single stack. If you try to run two PDAs in parallel to accept the intersection, they would require two independent stacks to track their separate contexts. An automaton with two stacks is equivalent to a Turing Machine, which recognizes a larger class of languages. Thus, the intersection can fall outside the CFL class (e.g., intersection of {a^n b^n c^m} and {a^m b^n c^n} yields {a^n b^n c^n}, which is not context-free)."
    },
    {
      question: "What is the Halting Problem and why is it significant?",
      answer: "The Halting Problem asks whether a given Turing Machine will eventually halt on a given input. Alan Turing proved it is undecidable, meaning no general algorithm can solve it for all possible TM-input pairs. It is significant because it provides the first fundamental limit on computation—there are mathematically well-defined problems that computers simply cannot solve."
    },
    {
      question: "What does it mean for a problem to be NP-Complete?",
      answer: "A problem is NP-Complete if it belongs to the class NP (its solutions can be verified in polynomial time) and it is NP-Hard (every problem in NP can be translated into it in polynomial time). They are the hardest problems in NP. If an efficient (polynomial-time) solution is found for one NP-Complete problem, it implies P=NP."
    }
  ],
  pyqs: [
    {
      year: 2022,
      question: "Construct a DFA that accepts the language of all strings over {0, 1} containing the substring '010'.",
      marks: 8
    },
    {
      year: 2022,
      question: "State and prove the Pumping Lemma for Regular Languages. Use it to prove that L = {0^n 1^n | n >= 0} is not regular.",
      marks: 10
    },
    {
      year: 2021,
      question: "Convert the following NFA with epsilon transitions into an equivalent DFA.",
      marks: 8
    },
    {
      year: 2021,
      question: "Define Context-Free Grammar. Write a CFG for the language of properly balanced parentheses.",
      marks: 6
    },
    {
      year: 2020,
      question: "Design a Turing Machine to compute the 2's complement of a binary number.",
      marks: 12
    },
    {
      year: 2020,
      question: "Explain Chomsky Normal Form (CNF) and convert the given CFG into CNF.",
      marks: 10
    },
    {
      year: 2019,
      question: "Explain the difference between P, NP, NP-Hard, and NP-Complete problems with examples.",
      marks: 10
    },
    {
      year: 2019,
      question: "Prove that the Halting Problem is undecidable.",
      marks: 12
    }
  ]
};
