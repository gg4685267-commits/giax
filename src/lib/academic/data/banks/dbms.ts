import type { QuizQuestion, Flashcard, PYQ, CodeSnippet, Formula } from "../../types";

/**
 * Supplementary content bank for CS403 — Database Management Systems.
 *
 * Every id is prefixed "dbms-xb-" to avoid collisions with the base dataset in
 * `../subjects/dbms.ts`. `topicId` / `unitNumber` values map onto the real
 * syllabus topics so weak-topic analytics attribute this content correctly.
 *
 * Topic id reference:
 *   Unit 1 (Introduction & ER Modelling)
 *     dbms-u1-c1-t1  DBMS vs File Systems & Three-Schema Architecture
 *     dbms-u1-c1-t2  Data Models & Data Independence
 *     dbms-u1-c2-t1  Entities, Attributes & Relationships
 *     dbms-u1-c2-t2  Keys & ER-to-Relational Mapping
 *   Unit 2 (Relational Algebra & SQL)
 *     dbms-u2-c1-t1  Relational Model & Integrity Constraints
 *     dbms-u2-c1-t2  Relational Algebra Operations
 *     dbms-u2-c2-t1  DDL, DML & Basic Queries
 *     dbms-u2-c2-t2  Joins, Aggregation, GROUP BY & Subqueries
 *     dbms-u2-c2-t3  Views, Indexes & Security Basics
 *   Unit 3 (Functional Dependencies & Normalisation)
 *     dbms-u3-c1-t1  Functional Dependencies, Closures & Keys
 *     dbms-u3-c1-t2  1NF, 2NF, 3NF & BCNF
 *     dbms-u3-c1-t3  Lossless Joins, Dependency Preservation & MVDs (4NF)
 *   Unit 4 (Transactions, Concurrency & Indexing)
 *     dbms-u4-c1-t1  ACID, Schedules & Serialisability
 *     dbms-u4-c1-t2  Locking, 2PL, Deadlocks & Timestamp Ordering
 *     dbms-u4-c1-t3  Log-Based Recovery & Checkpoints
 *     dbms-u4-c2-t1  Indexing & B+ Trees
 */
export const dbmsBank: {
  quiz: QuizQuestion[];
  flashcards: Flashcard[];
  pyqs: PYQ[];
  snippets: CodeSnippet[];
  formulas: Formula[];
} = {
  quiz: [
    // ---------------- Unit 1 ----------------
    {
      id: "dbms-xb-q1",
      question: "Which file-processing drawback does a DBMS most directly remove by storing each fact in exactly one place?",
      options: ["Poor concurrent access", "Data redundancy and inconsistency", "Weak security", "Lack of atomicity"],
      answerIndex: 1,
      explanation: "Storing a fact once (controlled redundancy) is what eliminates the redundancy-and-inconsistency problem; the other drawbacks are solved by locking, access control and transactions respectively.",
      topicId: "dbms-u1-c1-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q2",
      question: "The schema of a database, as opposed to an instance, is best described as:",
      options: [
        "The data stored at a particular moment",
        "The overall design/structure that changes rarely",
        "The current set of running transactions",
        "The physical disk blocks in use",
      ],
      answerIndex: 1,
      explanation: "A schema is the structural design and changes rarely; an instance is the actual data at a given moment and changes constantly.",
      topicId: "dbms-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "dbms-xb-q3",
      question: "Adding a new column to a table without breaking existing application queries is an example of:",
      options: ["Physical data independence", "Logical data independence", "Referential integrity", "Domain independence"],
      answerIndex: 1,
      explanation: "Logical data independence lets external views survive changes to the conceptual schema; it is harder to achieve than physical data independence.",
      topicId: "dbms-u1-c1-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q4",
      question: "Which data model represents data as records connected by pointers forming a graph, allowing a child to have multiple parents?",
      options: ["Hierarchical model", "Network model", "Relational model", "Entity-relationship model"],
      answerIndex: 1,
      explanation: "The network model (CODASYL) uses owner-member set structures allowing many-to-many links; the hierarchical model restricts each child to a single parent.",
      topicId: "dbms-u1-c1-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q5",
      question: "In an ER diagram, a derived attribute (e.g. age computed from date-of-birth) is drawn as:",
      options: ["A double ellipse", "A dashed ellipse", "A double rectangle", "A diamond"],
      answerIndex: 1,
      explanation: "Derived attributes use a dashed ellipse; a double ellipse denotes a multivalued attribute, and a double rectangle denotes a weak entity.",
      topicId: "dbms-u1-c2-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q6",
      question: "A double line between an entity and a relationship in an ER diagram indicates:",
      options: ["A weak entity", "Total participation", "A multivalued attribute", "A recursive relationship"],
      answerIndex: 1,
      explanation: "A double line means total (mandatory) participation: every entity instance must participate in the relationship. A single line means partial participation.",
      topicId: "dbms-u1-c2-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q7",
      question: "A weak entity set is distinguished from a strong entity set because it:",
      options: [
        "Has no attributes at all",
        "Lacks a sufficient key of its own and depends on an owner via an identifying relationship",
        "Can never participate in relationships",
        "Always maps to a view, not a table",
      ],
      answerIndex: 1,
      explanation: "A weak entity has no key of its own; it is identified by the owner's primary key combined with its own partial key (discriminator) through an identifying relationship.",
      topicId: "dbms-u1-c2-t1",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q8",
      question: "Which statement about superkeys and candidate keys is correct?",
      options: [
        "Every candidate key is a superkey, but not every superkey is a candidate key",
        "Every superkey is a candidate key",
        "A candidate key may contain a proper subset that is also a candidate key",
        "Superkeys must always be single attributes",
      ],
      answerIndex: 0,
      explanation: "A candidate key is a minimal superkey, so every candidate key is a superkey; superkeys with extra attributes are not minimal and hence not candidate keys.",
      topicId: "dbms-u1-c2-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q9",
      question: "When mapping a 1:N binary relationship (without relationship attributes) to relations, the foreign key is placed:",
      options: [
        "On the entity on the '1' side",
        "On the entity on the 'N' (many) side",
        "In a brand-new junction table",
        "On both entities symmetrically",
      ],
      answerIndex: 1,
      explanation: "The foreign key goes on the N side, referencing the primary key of the 1 side, so each 'many' row points to its single related row. Only M:N needs a junction table.",
      topicId: "dbms-u1-c2-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q10",
      question: "Which is TRUE about a foreign key column?",
      options: [
        "It can never contain NULL",
        "It may contain NULL unless declared NOT NULL",
        "It must be the primary key of its own table",
        "It cannot reference the same table",
      ],
      answerIndex: 1,
      explanation: "A foreign key may be NULL (meaning 'no relationship') unless explicitly declared NOT NULL; it can also reference its own table (self-reference).",
      topicId: "dbms-u2-c1-t1",
      difficulty: 2,
    },
    // ---------------- Unit 2 ----------------
    {
      id: "dbms-xb-q11",
      question: "The degree of a relation refers to its number of:",
      options: ["Tuples (rows)", "Attributes (columns)", "Candidate keys", "Foreign keys"],
      answerIndex: 1,
      explanation: "Degree = number of attributes (columns); cardinality = number of tuples (rows). Swapping these two is a classic exam trap.",
      topicId: "dbms-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "dbms-xb-q12",
      question: "Entity integrity constraint states that:",
      options: [
        "Every foreign key must match a primary key",
        "No attribute of a primary key may be NULL",
        "Every table must have a foreign key",
        "All attributes must be unique",
      ],
      answerIndex: 1,
      explanation: "Entity integrity forbids any part of a primary key from being NULL, guaranteeing each tuple is uniquely identifiable. Referential integrity is the FK-to-PK rule.",
      topicId: "dbms-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q13",
      question: "ON DELETE CASCADE on a foreign key means that when a referenced (parent) row is deleted:",
      options: [
        "The delete is rejected if children exist",
        "Matching child rows are automatically deleted",
        "The child foreign keys are set to NULL",
        "The child rows are copied to an archive",
      ],
      answerIndex: 1,
      explanation: "CASCADE propagates the deletion to matching child rows. RESTRICT/NO ACTION would reject it, and SET NULL would null the child FK instead.",
      topicId: "dbms-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q14",
      question: "Which relational algebra operators require the two input relations to be union-compatible?",
      options: ["Selection and projection", "Union, intersection and difference", "Natural join and division", "Cartesian product and rename"],
      answerIndex: 1,
      explanation: "Set operators (∪, ∩, −) require union compatibility: same arity and matching attribute domains. Join and product combine differently-typed relations.",
      topicId: "dbms-u2-c1-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q15",
      question: "The relational algebra DIVISION operator (R ÷ S) is used to answer queries of the form:",
      options: [
        "Find rows matching at least one value in S",
        "Find entities related to ALL values in S",
        "Combine R and S row by row",
        "Remove duplicate tuples from R",
      ],
      answerIndex: 1,
      explanation: "Division expresses 'for all' queries, e.g. students enrolled in every course of S. In SQL it is written as a double NOT EXISTS.",
      topicId: "dbms-u2-c1-t2",
      difficulty: 4,
    },
    {
      id: "dbms-xb-q16",
      question: "A natural join (R ⋈ S) differs from an equi-join because the natural join:",
      options: [
        "Keeps duplicate common-attribute columns",
        "Automatically matches on all common attributes and keeps one copy of each",
        "Never removes any tuples",
        "Requires an explicit ON condition",
      ],
      answerIndex: 1,
      explanation: "Natural join implicitly equates all like-named attributes and projects out the duplicate columns; an equi-join keeps both copies and needs an explicit condition.",
      topicId: "dbms-u2-c1-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q17",
      question: "Which SQL command is classified as DDL rather than DML?",
      options: ["UPDATE", "TRUNCATE", "DELETE", "SELECT"],
      answerIndex: 1,
      explanation: "TRUNCATE changes the schema-level object (empties and resets a table, cannot be rolled back per-row) so it is DDL; UPDATE/DELETE/SELECT are DML.",
      topicId: "dbms-u2-c2-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q18",
      question: "The predicate WHERE salary = NULL will:",
      options: [
        "Return rows where salary is unknown",
        "Return no rows because NULL = NULL evaluates to UNKNOWN",
        "Raise a syntax error",
        "Return all rows",
      ],
      answerIndex: 1,
      explanation: "Under three-valued logic any comparison with NULL yields UNKNOWN (not TRUE), so no rows qualify. The correct test is IS NULL.",
      topicId: "dbms-u2-c2-t1",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q19",
      question: "In an SQL LIKE pattern, the underscore '_' wildcard matches:",
      options: ["Any string of zero or more characters", "Exactly one arbitrary character", "Only a digit", "A literal underscore only"],
      answerIndex: 1,
      explanation: "'_' matches exactly one character; '%' matches any sequence (including empty) of characters.",
      topicId: "dbms-u2-c2-t1",
      difficulty: 1,
    },
    {
      id: "dbms-xb-q20",
      question: "Given 10 rows, 4 of which have a NULL bonus, SELECT COUNT(bonus) FROM emp returns:",
      options: ["10", "6", "4", "NULL"],
      answerIndex: 1,
      explanation: "COUNT(column) ignores NULLs, counting the 6 non-NULL values; COUNT(*) would return 10.",
      topicId: "dbms-u2-c2-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q21",
      question: "To retain departments that have NO employees when joining departments to employees, you should use:",
      options: [
        "An INNER JOIN",
        "A LEFT (OUTER) JOIN from department to employee",
        "A CROSS JOIN",
        "A natural join",
      ],
      answerIndex: 1,
      explanation: "A LEFT OUTER JOIN keeps every department row and NULL-pads the employee side when there is no match; adding WHERE emp.id IS NULL isolates the empty departments.",
      topicId: "dbms-u2-c2-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q22",
      question: "Which clause filters GROUPS after aggregation rather than individual rows before it?",
      options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
      answerIndex: 1,
      explanation: "HAVING applies to grouped/aggregated results; WHERE filters rows before grouping and cannot reference aggregate functions like COUNT(*).",
      topicId: "dbms-u2-c2-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q23",
      question: "A correlated subquery is characterised by:",
      options: [
        "Being evaluated once, independently of the outer query",
        "Referencing a column of the outer query, so it is (conceptually) re-evaluated per outer row",
        "Always returning a single scalar",
        "Being disallowed inside EXISTS",
      ],
      answerIndex: 1,
      explanation: "A correlated subquery depends on the current outer row; EXISTS/NOT EXISTS commonly use this pattern and short-circuit on the first matching row.",
      topicId: "dbms-u2-c2-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q24",
      question: "A view defined by a join of two base tables is generally:",
      options: ["Freely updatable", "Read-only (not directly updatable)", "Automatically materialised", "Stored physically like a table"],
      answerIndex: 1,
      explanation: "Views involving joins, aggregates, DISTINCT or GROUP BY are usually non-updatable because a change cannot be mapped unambiguously to the base rows.",
      topicId: "dbms-u2-c2-t3",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q25",
      question: "Adding an index on a low-selectivity column such as 'gender' typically:",
      options: [
        "Greatly speeds equality lookups",
        "Rarely helps reads and slows down writes",
        "Reduces table storage",
        "Enforces uniqueness",
      ],
      answerIndex: 1,
      explanation: "Low-selectivity columns match many rows, so the optimiser often prefers a full scan; the index still adds maintenance cost on every insert/update/delete.",
      topicId: "dbms-u2-c2-t3",
      difficulty: 3,
    },
    // ---------------- Unit 3 ----------------
    {
      id: "dbms-xb-q26",
      question: "Given A → B, the inference {A,C} → {B,C} is justified by which Armstrong axiom?",
      options: ["Reflexivity", "Augmentation", "Transitivity", "Decomposition"],
      answerIndex: 1,
      explanation: "Augmentation lets you add the same attribute set to both sides of an FD: A → B implies AC → BC.",
      topicId: "dbms-u3-c1-t1",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q27",
      question: "An attribute set X is a superkey of relation R if and only if:",
      options: ["X appears on some FD's left side", "X⁺ (its closure) equals all attributes of R", "X contains the primary key", "X has no functional dependencies"],
      answerIndex: 1,
      explanation: "X is a superkey exactly when its attribute closure X⁺ determines every attribute of R. Minimality then decides whether it is also a candidate key.",
      topicId: "dbms-u3-c1-t1",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q28",
      question: "In finding candidate keys, an attribute that never appears on the right-hand side of any FD must:",
      options: [
        "Be excluded from every candidate key",
        "Be part of every candidate key",
        "Form a candidate key by itself",
        "Be a prime attribute only if it is single",
      ],
      answerIndex: 1,
      explanation: "An attribute absent from all RHSs cannot be derived by any FD, so it must be in every candidate key; start closure computations from such attributes.",
      topicId: "dbms-u3-c1-t1",
      difficulty: 4,
    },
    {
      id: "dbms-xb-q29",
      question: "A relation with a single-attribute primary key is automatically in at least:",
      options: ["1NF only", "2NF", "3NF", "BCNF"],
      answerIndex: 1,
      explanation: "Partial dependency requires a composite key; with a single-attribute key none can exist, so a 1NF relation with such a key is automatically in 2NF.",
      topicId: "dbms-u3-c1-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q30",
      question: "Relation R(A,B,C) has candidate key A and FDs A→B, B→C. Which normal-form violation exists?",
      options: ["Partial dependency (violates 2NF)", "Transitive dependency (violates 3NF)", "Multivalued dependency (violates 4NF)", "None; it is in BCNF"],
      answerIndex: 1,
      explanation: "A→B→C makes C transitively dependent on the key A through the non-prime attribute B, violating 3NF (and BCNF), though 2NF holds.",
      topicId: "dbms-u3-c1-t2",
      difficulty: 4,
    },
    {
      id: "dbms-xb-q31",
      question: "A relation is in 3NF but NOT in BCNF. This is only possible when there is a non-trivial FD X → A where:",
      options: [
        "X is a superkey and A is prime",
        "X is not a superkey but A is a prime attribute",
        "X is not a superkey and A is non-prime",
        "A is NULL",
      ],
      answerIndex: 1,
      explanation: "3NF permits X → A when A is prime even if X is not a superkey; BCNF removes that allowance, so exactly such an FD marks the 3NF-not-BCNF gap.",
      topicId: "dbms-u3-c1-t2",
      difficulty: 5,
    },
    {
      id: "dbms-xb-q32",
      question: "A binary decomposition of R into R1 and R2 is lossless if and only if the common attributes (R1 ∩ R2):",
      options: [
        "Are empty",
        "Form a superkey of R1 or of R2",
        "Include all of R's attributes",
        "Contain no prime attribute",
      ],
      answerIndex: 1,
      explanation: "Lossless-join test: R1 ∩ R2 must functionally determine R1 or R2, i.e. the shared attributes are a key of at least one component. Otherwise the rejoin creates spurious tuples.",
      topicId: "dbms-u3-c1-t3",
      difficulty: 4,
    },
    {
      id: "dbms-xb-q33",
      question: "A relation with the multivalued dependencies name →→ phone and name →→ skill (all mutually independent) should be split to reach:",
      options: ["2NF", "3NF", "BCNF", "4NF"],
      answerIndex: 3,
      explanation: "Independent multivalued facts about the same key cause a 4NF violation; the fix is to place each MVD in its own relation, eliminating the cross-product redundancy.",
      topicId: "dbms-u3-c1-t3",
      difficulty: 4,
    },
    // ---------------- Unit 4 ----------------
    {
      id: "dbms-xb-q34",
      question: "Which ACID property guarantees that a partially completed transaction leaves no effect after a crash?",
      options: ["Atomicity", "Consistency", "Isolation", "Durability"],
      answerIndex: 0,
      explanation: "Atomicity ensures all-or-nothing execution; a failed transaction is rolled back so none of its writes persist. Durability instead guarantees committed writes survive crashes.",
      topicId: "dbms-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q35",
      question: "Two operations from different transactions on the same data item conflict when:",
      options: [
        "Both are reads",
        "At least one of them is a write",
        "They belong to the same transaction",
        "They act on different items",
      ],
      answerIndex: 1,
      explanation: "Conflicts require the same item, different transactions, and at least one write (RW, WR, WW). Read-read pairs never conflict.",
      topicId: "dbms-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q36",
      question: "A schedule in which transactions read only committed data (never dirty data) is called:",
      options: ["Serial", "Recoverable", "Cascadeless (avoids cascading aborts)", "Strict"],
      answerIndex: 2,
      explanation: "Cascadeless schedules forbid reading uncommitted data, so an abort cannot cascade to readers. Strict is stronger (no read OR overwrite of uncommitted data).",
      topicId: "dbms-u4-c1-t1",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q37",
      question: "In lock-based concurrency control, which lock request is granted while another transaction holds a shared (S) lock on the same item?",
      options: ["Another shared (S) lock", "An exclusive (X) lock", "Both S and X", "Neither S nor X"],
      answerIndex: 0,
      explanation: "Shared locks are compatible with other shared locks (concurrent reads) but not with exclusive locks; X is incompatible with everything.",
      topicId: "dbms-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "dbms-xb-q38",
      question: "Two-phase locking (2PL) guarantees conflict serialisability but does NOT by itself guarantee:",
      options: ["Freedom from deadlock", "A growing then shrinking lock phase", "Any locking at all", "Correct SQL syntax"],
      answerIndex: 0,
      explanation: "2PL (grow-then-shrink) ensures serialisability, yet two transactions locking items in opposite orders can still deadlock; conservative 2PL is needed to avoid deadlock.",
      topicId: "dbms-u4-c1-t2",
      difficulty: 3,
    },
    {
      id: "dbms-xb-q39",
      question: "Under the wait-die deadlock-prevention scheme, when an OLDER transaction requests an item held by a YOUNGER one:",
      options: [
        "The older transaction is aborted (dies)",
        "The older transaction waits",
        "The younger transaction is aborted",
        "Both are aborted",
      ],
      answerIndex: 1,
      explanation: "Wait-die is non-preemptive: an older (smaller timestamp) requester waits, while a younger requester dies (aborts and restarts). Wound-wait is the preemptive mirror image.",
      topicId: "dbms-u4-c1-t2",
      difficulty: 4,
    },
    {
      id: "dbms-xb-q40",
      question: "The Write-Ahead Logging (WAL) rule requires that:",
      options: [
        "Data pages reach disk before their log records",
        "A log record reaches stable storage before the corresponding data page",
        "Logs are written only at commit",
        "Checkpoints are never taken",
      ],
      answerIndex: 1,
      explanation: "WAL forces the undo/redo log record to stable storage before the modified data page, so a mid-write crash can always be recovered by replaying or undoing from the log.",
      topicId: "dbms-u4-c1-t3",
      difficulty: 3,
    },
  ],

  flashcards: [
    // Unit 1
    { id: "dbms-xb-fc1", front: "List the main drawbacks of file-processing systems that a DBMS solves.", back: "Data redundancy & inconsistency, difficult ad-hoc access, data isolation, integrity scattered in code, no atomicity, poor concurrent access, weak security.", topicId: "dbms-u1-c1-t1" },
    { id: "dbms-xb-fc2", front: "Name the three levels of the three-schema architecture (bottom to top).", back: "Internal (physical storage) → Conceptual (logical community schema) → External (user views). Mappings between levels provide data independence.", topicId: "dbms-u1-c1-t1" },
    { id: "dbms-xb-fc3", front: "Schema vs instance", back: "Schema = the design/structure of the database (changes rarely). Instance = the actual data stored at a given moment (changes constantly).", topicId: "dbms-u1-c1-t1" },
    { id: "dbms-xb-fc4", front: "Four classic data models", back: "Hierarchical (tree), Network (graph with pointers), Relational (tables + declarative SQL), Object-oriented/Object-relational. Relational dominates due to theory + declarative querying.", topicId: "dbms-u1-c1-t2" },
    { id: "dbms-xb-fc5", front: "Physical data independence", back: "The ability to change the internal/storage schema (indexes, file organisation) without altering the conceptual schema. Easier to achieve than logical independence.", topicId: "dbms-u1-c1-t2" },
    { id: "dbms-xb-fc6", front: "Attribute classification in the ER model", back: "Simple vs composite; single-valued vs multivalued (double ellipse); stored vs derived (dashed ellipse); plus key attributes (underlined).", topicId: "dbms-u1-c2-t1" },
    { id: "dbms-xb-fc7", front: "Total vs partial participation", back: "Total (double line): every entity instance must participate. Partial (single line): some instances may not participate in the relationship.", topicId: "dbms-u1-c2-t1" },
    { id: "dbms-xb-fc8", front: "How is a weak entity identified?", back: "By the owner (strong) entity's primary key combined with its own partial key/discriminator, linked through an identifying relationship (double diamond).", topicId: "dbms-u1-c2-t1" },
    { id: "dbms-xb-fc9", front: "Superkey vs candidate key vs primary key", back: "Superkey: any attribute set that uniquely identifies tuples. Candidate key: a minimal superkey. Primary key: the chosen candidate key; the rest are alternate keys.", topicId: "dbms-u1-c2-t2" },
    { id: "dbms-xb-fc10", front: "Mapping rule for a 1:N relationship", back: "Put a foreign key on the 'N' (many) side referencing the primary key of the '1' side. No separate table is needed (unlike M:N).", topicId: "dbms-u1-c2-t2" },
    // Unit 2
    { id: "dbms-xb-fc11", front: "Degree vs cardinality of a relation", back: "Degree = number of attributes (columns). Cardinality = number of tuples (rows). Do not swap them.", topicId: "dbms-u2-c1-t1" },
    { id: "dbms-xb-fc12", front: "Entity integrity vs referential integrity", back: "Entity integrity: no part of a primary key may be NULL. Referential integrity: every foreign-key value must match an existing primary key or be NULL.", topicId: "dbms-u2-c1-t1" },
    { id: "dbms-xb-fc13", front: "Core relational algebra operators", back: "σ select (rows), π project (columns), ∪ union, − difference, × Cartesian product, ⋈ join, ÷ division, ρ rename. σ/π/×/∪/− are the primitive set.", topicId: "dbms-u2-c1-t2" },
    { id: "dbms-xb-fc14", front: "What does relational DIVISION compute?", back: "R ÷ S returns tuples in R associated with ALL tuples of S — the 'for all' query. In SQL it is expressed with a double NOT EXISTS.", topicId: "dbms-u2-c1-t2" },
    { id: "dbms-xb-fc15", front: "Theta join vs natural join", back: "Theta join = Cartesian product + selection on an arbitrary θ condition (keeps both columns). Natural join = equi-join on all common attributes, keeping one copy of each.", topicId: "dbms-u2-c1-t2" },
    { id: "dbms-xb-fc16", front: "SQL command categories (DDL/DML/DCL/TCL)", back: "DDL: CREATE/ALTER/DROP/TRUNCATE. DML: SELECT/INSERT/UPDATE/DELETE. DCL: GRANT/REVOKE. TCL: COMMIT/ROLLBACK/SAVEPOINT.", topicId: "dbms-u2-c2-t1" },
    { id: "dbms-xb-fc17", front: "How does SQL treat NULL in comparisons?", back: "Three-valued logic: any comparison with NULL yields UNKNOWN, not TRUE/FALSE. Test with IS NULL / IS NOT NULL, never = NULL.", topicId: "dbms-u2-c2-t1" },
    { id: "dbms-xb-fc18", front: "COUNT(*) vs COUNT(column)", back: "COUNT(*) counts all rows including those with NULLs. COUNT(column) counts only rows where that column is non-NULL.", topicId: "dbms-u2-c2-t2" },
    { id: "dbms-xb-fc19", front: "INNER vs LEFT OUTER join", back: "INNER keeps only matching rows. LEFT OUTER keeps all left-table rows, NULL-padding the right side on no match. 'Anti-join': LEFT JOIN ... WHERE right.key IS NULL.", topicId: "dbms-u2-c2-t2" },
    { id: "dbms-xb-fc20", front: "WHERE vs HAVING", back: "WHERE filters individual rows before grouping and cannot use aggregates. HAVING filters groups after aggregation and can use COUNT/SUM/AVG etc.", topicId: "dbms-u2-c2-t2" },
    { id: "dbms-xb-fc21", front: "Ordinary view vs materialised view", back: "An ordinary view is a stored query (virtual table) recomputed on access. A materialised view physically stores the result and must be refreshed to stay current.", topicId: "dbms-u2-c2-t3" },
    { id: "dbms-xb-fc22", front: "When does an index hurt performance?", back: "On low-selectivity columns (few distinct values) and on write-heavy tables, because every insert/update/delete must also maintain the index for little read benefit.", topicId: "dbms-u2-c2-t3" },
    // Unit 3
    { id: "dbms-xb-fc23", front: "Armstrong's three primary axioms", back: "Reflexivity (Y ⊆ X ⇒ X→Y), Augmentation (X→Y ⇒ XZ→YZ), Transitivity (X→Y, Y→Z ⇒ X→Z). They are sound and complete.", topicId: "dbms-u3-c1-t1" },
    { id: "dbms-xb-fc24", front: "What is attribute closure X⁺ used for?", back: "The set of all attributes functionally determined by X. Uses: test if X is a superkey (X⁺ = R), find candidate keys, and check if an FD is implied.", topicId: "dbms-u3-c1-t1" },
    { id: "dbms-xb-fc25", front: "1NF → 2NF → 3NF → BCNF in one line each", back: "1NF: atomic values. 2NF: 1NF + no partial dependency. 3NF: 2NF + no transitive dependency. BCNF: every non-trivial X→Y has X a superkey.", topicId: "dbms-u3-c1-t2" },
    { id: "dbms-xb-fc26", front: "Three anomalies normalisation removes", back: "Insertion (cannot add a fact without unrelated data), Deletion (removing a row loses unrelated facts), Update (one fact stored in many rows must be changed everywhere).", topicId: "dbms-u3-c1-t2" },
    { id: "dbms-xb-fc27", front: "Lossless-join condition for R = R1 ⋈ R2", back: "R1 ∩ R2 → R1 or R1 ∩ R2 → R2: the common attributes must be a key of at least one component. A lossy join produces spurious (extra) tuples.", topicId: "dbms-u3-c1-t3" },
    { id: "dbms-xb-fc28", front: "MVD and 4NF", back: "X →→ Y: the set of Y-values for an X is independent of the other attributes. 4NF: every non-trivial MVD X →→ Y has X a superkey; split independent multivalued facts apart.", topicId: "dbms-u3-c1-t3" },
    // Unit 4
    { id: "dbms-xb-fc29", front: "How to test conflict serialisability", back: "Build a precedence (serialisation) graph: node per transaction, edge Ti→Tj for each conflicting pair where Ti acts first. Acyclic ⇔ serialisable; topological sort gives a serial order.", topicId: "dbms-u4-c1-t1" },
    { id: "dbms-xb-fc30", front: "Lock compatibility matrix (S/X)", back: "S is compatible with S (many readers). X is compatible with nothing (exclusive writer). So S+S allowed; S+X and X+X blocked.", topicId: "dbms-u4-c1-t2" },
    { id: "dbms-xb-fc31", front: "Deferred vs immediate database modification (recovery)", back: "Deferred: writes applied only at commit ⇒ REDO only, never UNDO. Immediate: writes hit disk before commit ⇒ UNDO uncommitted + REDO committed.", topicId: "dbms-u4-c1-t3" },
    { id: "dbms-xb-fc32", front: "Dense vs sparse index", back: "Dense: one index entry per record. Sparse: one entry per block (requires the file sorted on the search key); only one sparse/clustered index per file.", topicId: "dbms-u4-c2-t1" },
  ],

  pyqs: [
    // Unit 1
    {
      id: "dbms-xb-p1",
      question: "Compare a file-processing system with a database management system. List and briefly explain the drawbacks of the file-based approach that a DBMS overcomes.",
      years: [2016, 2018, 2021],
      marks: 5,
      unitNumber: 1,
      topicId: "dbms-u1-c1-t1",
      important: false,
      hint: "Present the six/seven drawbacks as a labelled list: redundancy, inconsistency, poor ad-hoc access, isolation, integrity, atomicity, concurrency, security.",
    },
    {
      id: "dbms-xb-p2",
      question: "Explain the three-schema (ANSI/SPARC) architecture with a neat diagram. Differentiate logical and physical data independence with one example each.",
      years: [2017, 2019, 2022, 2024],
      marks: 7,
      unitNumber: 1,
      topicId: "dbms-u1-c1-t2",
      important: true,
      hint: "Draw external/conceptual/internal levels with the two mapping arrows; anchor each independence to WHICH schema changes.",
    },
    {
      id: "dbms-xb-p3",
      question: "Describe the different types of attributes used in the ER model (simple, composite, single/multivalued, derived, key) with suitable notation and examples.",
      years: [2018, 2020, 2023],
      marks: 5,
      unitNumber: 1,
      topicId: "dbms-u1-c2-t1",
      important: true,
      hint: "Pair each attribute type with its ER symbol: double ellipse = multivalued, dashed ellipse = derived, underline = key.",
    },
    {
      id: "dbms-xb-p4",
      question: "Define superkey, candidate key, primary key, alternate key and foreign key. Illustrate all five on a sample STUDENT/COURSE schema.",
      years: [2017, 2019, 2022],
      marks: 5,
      unitNumber: 1,
      topicId: "dbms-u1-c2-t2",
      important: true,
      hint: "Order them from most general to most specific: superkey ⊇ candidate key ⊇ (chosen) primary key; alternate = unchosen candidates; foreign = reference.",
    },
    // Unit 2
    {
      id: "dbms-xb-p5",
      question: "Explain the fundamental and derived operations of relational algebra. Using relations Sailors(sid,sname,rating), Boats(bid,bname,colour), Reserves(sid,bid,day), write algebra for: (i) names of sailors who reserved a red boat, (ii) sailors who reserved every boat.",
      years: [2016, 2018, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "dbms-u2-c1-t2",
      important: true,
      hint: "Part (ii) is division: π(sid,bid)(Reserves) ÷ π(bid)(Boats), then join back to get names.",
    },
    {
      id: "dbms-xb-p6",
      question: "What are integrity constraints? Explain domain, entity, referential and key constraints, and describe the referential actions (CASCADE, SET NULL, RESTRICT) available on DELETE/UPDATE.",
      years: [2017, 2021, 2023],
      marks: 5,
      unitNumber: 2,
      topicId: "dbms-u2-c1-t1",
      important: false,
      hint: "Tie entity integrity to primary keys (no NULLs) and referential integrity to foreign keys; list the four ON DELETE options.",
    },
    {
      id: "dbms-xb-p7",
      question: "Differentiate DDL, DML, DCL and TCL commands in SQL with examples. Also compare DELETE, TRUNCATE and DROP.",
      years: [2018, 2020, 2023],
      marks: 5,
      unitNumber: 2,
      topicId: "dbms-u2-c2-t1",
      important: false,
      hint: "The DELETE/TRUNCATE/DROP table is easy marks: DML+rollback vs DDL empty-fast vs DDL remove-object.",
    },
    {
      id: "dbms-xb-p8",
      question: "Given schema Employee(eno,ename,salary,dno,mgr) and Department(dno,dname,loc), write SQL for: department-wise average salary greater than 40000; each employee who earns more than their manager; the department with the highest total payroll.",
      years: [2017, 2019, 2021, 2024],
      marks: 10,
      unitNumber: 2,
      topicId: "dbms-u2-c2-t2",
      important: true,
      hint: "GROUP BY + HAVING for the averages; a self-join on mgr = eno for the manager comparison; ORDER BY SUM(salary) LIMIT 1 (or a subquery) for the payroll.",
    },
    {
      id: "dbms-xb-p9",
      question: "Explain nested and correlated subqueries with the operators IN, ANY, ALL and EXISTS. Write a query to find employees whose salary is greater than the salary of ALL employees in department 10.",
      years: [2019, 2022, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "dbms-u2-c2-t2",
      important: true,
      hint: "salary > ALL (SELECT salary FROM emp WHERE dno = 10), equivalently > the MAX of that set; contrast ANY (= some) with ALL (= every).",
    },
    {
      id: "dbms-xb-p10",
      question: "What is a view? State its advantages, explain when a view is updatable, and discuss how indexes improve query performance and when they are counter-productive.",
      years: [2018, 2021, 2023],
      marks: 5,
      unitNumber: 2,
      topicId: "dbms-u2-c2-t3",
      important: false,
      hint: "Views = security + simplicity + logical independence; single-table no-aggregate views are updatable; indexes tax writes and low-selectivity columns.",
    },
    // Unit 3
    {
      id: "dbms-xb-p11",
      question: "For R(A,B,C,D,E,F) with FDs {A→BC, C→DE, E→F, F→A}, compute the closure of {A}, list all candidate keys, and find a minimal (canonical) cover of the FD set.",
      years: [2018, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t1",
      important: true,
      hint: "Show each closure line-by-line; A, C, E, F each determine everything, so they are candidate keys. Minimise: single-attribute RHS, drop extraneous LHS attrs, remove redundant FDs.",
    },
    {
      id: "dbms-xb-p12",
      question: "State Armstrong's axioms and prove the secondary rules of union, decomposition and pseudo-transitivity from them.",
      years: [2017, 2019, 2021],
      marks: 5,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t1",
      important: false,
      hint: "Derive union from augmentation + transitivity; decomposition from reflexivity + transitivity; state soundness and completeness.",
    },
    {
      id: "dbms-xb-p13",
      question: "Define 1NF, 2NF, 3NF and BCNF. For R(A,B,C,D) with FDs {AB→C, C→D, D→A}, determine the highest normal form and decompose it losslessly into BCNF.",
      years: [2016, 2018, 2020, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t2",
      important: true,
      hint: "Find candidate keys first (AB, BC, BD). Test each FD for BCNF; C→D and D→A violate it. Decompose on the violating FD and re-check losslessness.",
    },
    {
      id: "dbms-xb-p14",
      question: "What is a lossless-join decomposition and what is dependency preservation? Test whether decomposing R(A,B,C,D) with FDs {A→B, B→C, C→D} into R1(A,B,C) and R2(C,D) is lossless and dependency-preserving.",
      years: [2019, 2021, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t3",
      important: false,
      hint: "Common attribute C: since C→D, (R1 ∩ R2)=C is a key of R2 ⇒ lossless. Check that A→B, B→C sit in R1 and C→D in R2 ⇒ dependency-preserving.",
    },
    {
      id: "dbms-xb-p15",
      question: "Explain multivalued dependencies and the fourth normal form (4NF) with a suitable example, and normalise a relation COURSE(course, instructor, textbook) that stores two independent multivalued facts.",
      years: [2018, 2022],
      marks: 5,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t3",
      important: false,
      hint: "course →→ instructor and course →→ textbook are independent MVDs; 4NF splits them into (course,instructor) and (course,textbook).",
    },
    // Unit 4
    {
      id: "dbms-xb-p16",
      question: "Explain the ACID properties of a transaction with a failure example for each. Distinguish recoverable, cascadeless and strict schedules.",
      years: [2017, 2019, 2022, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t1",
      important: true,
      hint: "Use the bank-transfer story for atomicity/consistency; define recoverable (commit-after-writer), cascadeless (no dirty reads), strict (no dirty read/overwrite).",
    },
    {
      id: "dbms-xb-p17",
      question: "Test the schedule S: r1(A) r2(A) w1(A) r3(A) w2(A) w3(A) for conflict serialisability by constructing the precedence graph. If serialisable, give an equivalent serial order.",
      years: [2018, 2020, 2023],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t1",
      important: true,
      hint: "List every conflicting pair first (RW/WR/WW on A), draw edges, then check for a cycle; an acyclic graph's topological order is the serial schedule.",
    },
    {
      id: "dbms-xb-p18",
      question: "Explain two-phase locking and its variants (basic, strict, rigorous, conservative). Describe the timestamp-ordering protocol and the Thomas write rule.",
      years: [2017, 2021, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t2",
      important: false,
      hint: "Growing/shrinking phases; strict holds X locks to commit; conservative pre-claims (deadlock-free). Timestamp: older wins; Thomas rule ignores obsolete writes.",
    },
    {
      id: "dbms-xb-p19",
      question: "Explain log-based recovery using the write-ahead logging protocol and checkpoints. For a given log with a checkpoint and a crash, identify the transactions to be undone and redone.",
      years: [2016, 2019, 2022],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t3",
      important: true,
      hint: "Undo = started but not committed at crash (reverse order); Redo = committed after the checkpoint (forward order). WAL writes the log before the data page.",
    },
    {
      id: "dbms-xb-p20",
      question: "Differentiate primary, secondary, clustered, dense and sparse indexes. Construct a B+ tree of order 4 by inserting 10, 20, 30, 40, 50, 60, 70 and show the tree after each split.",
      years: [2018, 2020, 2023, 2024],
      marks: 10,
      unitNumber: 4,
      topicId: "dbms-u4-c2-t1",
      important: true,
      hint: "Leaf split copies the median key up; internal split moves it up. Keep leaves linked left-to-right for range scans; only one clustered/sparse index per file.",
    },
  ],

  snippets: [
    {
      id: "dbms-xb-cs1",
      title: "The four join flavours (INNER / LEFT / RIGHT / FULL)",
      language: "sql",
      code: `-- INNER: only matching rows
SELECT e.ename, d.dname
FROM employee e
JOIN department d ON e.dno = d.dno;

-- LEFT OUTER: all employees, even those with no department
SELECT e.ename, d.dname
FROM employee e
LEFT JOIN department d ON e.dno = d.dno;

-- 'Anti-join': departments that have no employees
SELECT d.dname
FROM department d
LEFT JOIN employee e ON e.dno = d.dno
WHERE e.eno IS NULL;

-- FULL OUTER: keep unmatched rows from BOTH sides
SELECT e.ename, d.dname
FROM employee e
FULL OUTER JOIN department d ON e.dno = d.dno;`,
      explanation: "INNER keeps only matches; LEFT/RIGHT keep all rows of one side (NULL-padding the other); FULL keeps unmatched rows from both. The LEFT JOIN + IS NULL idiom is the standard way to find rows with no counterpart.",
      topicId: "dbms-u2-c2-t2",
    },
    {
      id: "dbms-xb-cs2",
      title: "Self-join: employees earning more than their manager",
      language: "sql",
      code: `SELECT e.ename AS employee, m.ename AS manager,
       e.salary AS emp_sal, m.salary AS mgr_sal
FROM employee e
JOIN employee m ON e.mgr = m.eno
WHERE e.salary > m.salary;`,
      explanation: "A table is joined to itself with two aliases (e and m) so each employee row can be compared against its manager's row via mgr = eno. Self-joins express hierarchical comparisons without a second table.",
      topicId: "dbms-u2-c2-t2",
    },
    {
      id: "dbms-xb-cs3",
      title: "Set operations: UNION, INTERSECT, EXCEPT",
      language: "sql",
      code: `-- Customers who have BOTH a loan and an account
SELECT cust_id FROM loan
INTERSECT
SELECT cust_id FROM account;

-- Customers with a loan but NO account
SELECT cust_id FROM loan
EXCEPT
SELECT cust_id FROM account;

-- All distinct customers referenced anywhere (duplicates removed)
SELECT cust_id FROM loan
UNION
SELECT cust_id FROM account;`,
      explanation: "Set operators require union-compatible SELECTs (same column count and types). UNION removes duplicates (UNION ALL keeps them); INTERSECT and EXCEPT implement relational intersection and difference directly.",
      topicId: "dbms-u2-c1-t2",
    },
    {
      id: "dbms-xb-cs4",
      title: "Updatable view with WITH CHECK OPTION and least-privilege GRANT",
      language: "sql",
      code: `CREATE VIEW high_earners AS
SELECT eno, ename, salary, dno
FROM employee
WHERE salary >= 50000
WITH CHECK OPTION;

-- Rejected: the new row would fall OUTSIDE the view predicate
-- INSERT INTO high_earners VALUES (99, 'Asha', 30000, 10);

-- Give a reporting role read access to the view, not the base table
GRANT SELECT ON high_earners TO report_role;`,
      explanation: "A single-table view without aggregates is updatable. WITH CHECK OPTION blocks inserts/updates that would make a row disappear from the view. Granting the view instead of the table is the classic least-privilege security pattern.",
      topicId: "dbms-u2-c2-t3",
    },
    {
      id: "dbms-xb-cs5",
      title: "Creating an index and reading the query plan",
      language: "sql",
      code: `-- High-selectivity column used in WHERE/JOIN benefits from an index
CREATE INDEX idx_emp_dno ON employee(dno);

-- Composite index helps queries filtering on (dno, salary) together
CREATE INDEX idx_emp_dno_sal ON employee(dno, salary);

-- Inspect whether the optimiser uses the index or does a full scan
EXPLAIN ANALYZE
SELECT ename FROM employee
WHERE dno = 10 AND salary > 40000;`,
      explanation: "Indexes accelerate selective WHERE/JOIN/ORDER BY columns but slow writes. A composite index helps only when the leading column(s) appear in the predicate. EXPLAIN reveals whether an Index Scan or a Seq Scan was chosen.",
      topicId: "dbms-u2-c2-t3",
    },
    {
      id: "dbms-xb-cs6",
      title: "Atomic fund transfer with SAVEPOINT and ROLLBACK",
      language: "sql",
      code: `BEGIN;
  UPDATE account SET balance = balance - 1000 WHERE acc_id = 'A';
  SAVEPOINT after_debit;

  UPDATE account SET balance = balance + 1000 WHERE acc_id = 'B';
  -- If the credit failed a business check, undo only the credit:
  -- ROLLBACK TO after_debit;

  -- Enforce the invariant before committing
  -- (no account may go negative)
COMMIT;
-- On any error before COMMIT, the whole transaction is atomic: ROLLBACK undoes both updates.`,
      explanation: "The debit and credit are wrapped in one transaction so they succeed or fail together (Atomicity). SAVEPOINT allows partial rollback to an intermediate point without abandoning the whole transaction.",
      topicId: "dbms-u4-c1-t1",
    },
    {
      id: "dbms-xb-cs7",
      title: "Ranking with window functions: Nth-highest salary per department",
      language: "sql",
      code: `-- DENSE_RANK ties equal salaries to the same rank
SELECT dno, ename, salary
FROM (
  SELECT dno, ename, salary,
         DENSE_RANK() OVER (
           PARTITION BY dno
           ORDER BY salary DESC
         ) AS rnk
  FROM employee
) ranked
WHERE rnk = 2;   -- 2nd highest salary within each department`,
      explanation: "A window function computes a per-group ranking without collapsing rows. PARTITION BY restarts the ranking per department; DENSE_RANK gives ties the same rank, so rnk = N cleanly selects the Nth-highest salary.",
      topicId: "dbms-u2-c2-t2",
    },
    {
      id: "dbms-xb-cs8",
      title: "PL/pgSQL trigger enforcing a business rule",
      language: "plpgsql",
      code: `CREATE OR REPLACE FUNCTION check_salary()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.salary <= 0 THEN
    RAISE EXCEPTION 'Salary must be positive, got %', NEW.salary;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_salary_check
BEFORE INSERT OR UPDATE ON employee
FOR EACH ROW
EXECUTE FUNCTION check_salary();`,
      explanation: "A BEFORE trigger validates each row before it is written; RAISE EXCEPTION aborts the offending statement. Triggers push integrity logic into the database so every application path is protected uniformly.",
      topicId: "dbms-u2-c2-t1",
    },
    {
      id: "dbms-xb-cs9",
      title: "PL/pgSQL stored procedure: safe transfer with exception handling",
      language: "plpgsql",
      code: `CREATE OR REPLACE PROCEDURE transfer(
  p_from TEXT, p_to TEXT, p_amt NUMERIC
) AS $$
BEGIN
  UPDATE account SET balance = balance - p_amt WHERE acc_id = p_from;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Source account % not found', p_from;
  END IF;

  UPDATE account SET balance = balance + p_amt WHERE acc_id = p_to;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Target account % not found', p_to;
  END IF;

  IF (SELECT balance FROM account WHERE acc_id = p_from) < 0 THEN
    RAISE EXCEPTION 'Insufficient funds in %', p_from;
  END IF;
END;
$$ LANGUAGE plpgsql;`,
      explanation: "The procedure body runs inside one transaction; any RAISE EXCEPTION rolls back all prior updates, preserving atomicity and consistency. The overdraft check demonstrates enforcing an invariant before the (implicit) commit.",
      topicId: "dbms-u4-c1-t1",
    },
    {
      id: "dbms-xb-cs10",
      title: "Relational division by counting (students taking all CS courses)",
      language: "sql",
      code: `-- 'For all' via counting: a student who has taken every CS course
SELECT e.sid
FROM enrolled e
JOIN course c ON c.cid = e.cid
WHERE c.dept = 'CS'
GROUP BY e.sid
HAVING COUNT(DISTINCT e.cid) = (
  SELECT COUNT(*) FROM course WHERE dept = 'CS'
);`,
      explanation: "An alternative to the double-NOT-EXISTS division: count each student's distinct CS enrolments and keep those whose count equals the total number of CS courses. Both forms answer the same 'for all' question.",
      topicId: "dbms-u2-c1-t2",
    },
    {
      id: "dbms-xb-cs11",
      title: "Python (psycopg2): parameterised query prevents SQL injection",
      language: "python",
      code: "import psycopg2\n\nconn = psycopg2.connect(dbname=\"college\", user=\"app\")\ncur = conn.cursor()\n\ndept = \"CS\"\nmin_sal = 40000\n\n# Placeholders (%s) let the driver bind values safely --\n# NEVER build SQL with string concatenation / f-strings.\ncur.execute(\n    \"SELECT ename, salary FROM employee \"\n    \"WHERE dno = %s AND salary > %s ORDER BY salary DESC\",\n    (dept, min_sal),\n)\nfor name, salary in cur.fetchall():\n    print(name, salary)\n\nconn.commit()\ncur.close()\nconn.close()",
      explanation: "Passing values as a parameter tuple lets the driver escape them, closing the SQL-injection hole that string interpolation opens. The cursor streams result rows; commit/close release the transaction and connection.",
      topicId: "dbms-u2-c2-t1",
    },
    {
      id: "dbms-xb-cs12",
      title: "Python (sqlite3): transaction with commit and rollback",
      language: "python",
      code: "import sqlite3\n\nconn = sqlite3.connect(\"bank.db\")\ncur = conn.cursor()\n\ntry:\n    cur.execute(\"UPDATE account SET balance = balance - 100 WHERE id = 'A'\")\n    cur.execute(\"UPDATE account SET balance = balance + 100 WHERE id = 'B'\")\n    # Atomicity: both updates commit together...\n    conn.commit()\nexcept sqlite3.Error as err:\n    # ...or neither does if anything fails\n    conn.rollback()\n    print(\"Transfer failed, rolled back:\", err)\nfinally:\n    conn.close()",
      explanation: "The two updates form one logical unit: commit() makes both durable, while rollback() in the except block guarantees atomicity if either statement fails. This is the ACID transaction pattern at the application layer.",
      topicId: "dbms-u4-c1-t1",
    },
  ],

  formulas: [
    {
      id: "dbms-xb-f1",
      title: "Cartesian Product Size and Degree",
      expression: "|R × S| = |R| · |S| ,  degree(R × S) = degree(R) + degree(S)",
      description: "The product pairs every tuple of R with every tuple of S; row counts multiply while column counts add.",
      unitNumber: 2,
      tags: ["relational-algebra", "numerical"],
    },
    {
      id: "dbms-xb-f2",
      title: "Join Cardinality Upper Bound",
      expression: "0 ≤ |R ⋈ S| ≤ |R| · |S|",
      description: "A join can produce at most the Cartesian-product count; when the join attribute is a foreign key referencing S's key, |R ⋈ S| = |R|.",
      unitNumber: 2,
      tags: ["relational-algebra", "numerical"],
    },
    {
      id: "dbms-xb-f3",
      title: "Second Normal Form (2NF) Condition",
      expression: "1NF ∧ ∀ non-prime A : A fully functionally depends on every candidate key (no partial dependency)",
      description: "No non-prime attribute may depend on only part of a composite candidate key. Relations with a single-attribute key are automatically in 2NF.",
      unitNumber: 3,
      tags: ["normalisation"],
    },
    {
      id: "dbms-xb-f4",
      title: "Third Normal Form (3NF) per-FD Test",
      expression: "∀ non-trivial X → A :  X is a superkey  ∨  A is a prime attribute",
      description: "Every functional dependency must have a superkey determinant, or the dependent attribute must itself be part of some candidate key.",
      unitNumber: 3,
      tags: ["normalisation"],
    },
    {
      id: "dbms-xb-f5",
      title: "Armstrong's Secondary Rules",
      expression: "Union: (X→Y ∧ X→Z) ⇒ X→YZ ;  Decomposition: X→YZ ⇒ (X→Y ∧ X→Z) ;  Pseudotransitivity: (X→Y ∧ WY→Z) ⇒ WX→Z",
      description: "Derived from the three primary axioms (reflexivity, augmentation, transitivity); used to reason about implied dependencies and closures.",
      unitNumber: 3,
      tags: ["functional-dependency"],
    },
    {
      id: "dbms-xb-f6",
      title: "B+ Tree Height Bound",
      expression: "h ≤ ⌈ log⌈m/2⌉ ( N ) ⌉",
      description: "For N search-key values and order m (each internal node has ≥ ⌈m/2⌉ children), the height stays logarithmic — a large fan-out gives 3–4 levels for billions of rows.",
      unitNumber: 4,
      tags: ["indexing", "numerical"],
    },
    {
      id: "dbms-xb-f7",
      title: "Dense-Index Equality Search Cost",
      expression: "block accesses ≈ ⌈ log₂(B_i) ⌉ + 1",
      description: "Binary search over B_i sorted index blocks plus one access to fetch the data block; far cheaper than a linear scan of the data file.",
      unitNumber: 4,
      tags: ["indexing", "numerical"],
    },
    {
      id: "dbms-xb-f8",
      title: "Timestamp-Ordering Conflict Rule",
      expression: "read(X) aborts if TS(T) < W-TS(X) ;  write(X) aborts if TS(T) < R-TS(X) ∨ TS(T) < W-TS(X)",
      description: "A transaction is rolled back when it arrives 'too late' relative to the read/write timestamps of an item; the Thomas write rule instead skips an obsolete write.",
      unitNumber: 4,
      tags: ["transactions", "concurrency"],
    },
  ],
};
