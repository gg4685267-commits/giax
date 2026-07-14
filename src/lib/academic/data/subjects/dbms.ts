// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS403 — Database Management Systems (Semester 4).
 * ER design, relational algebra, SQL, normalisation and transactions — the
 * subject with the highest interview-to-exam overlap after DSA.
 */
export const dbms: Subject = {
  id: "dbms",
  code: "CS403",
  name: "Database Management Systems",
  shortName: "DBMS",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-blue-500",
  description:
    "Designing, querying and safeguarding structured data: ER modelling, the relational model, SQL, normalisation, indexing, transactions and concurrency control.",
  tags: ["core", "placement-critical", "lab"],
  hasLab: true,
  unitCount: 4,
  topicCount: 16,
  units: [
    {
      id: "dbms-u1",
      number: 1,
      title: "Introduction & ER Modelling",
      weightage: 20,
      outcomes: [
        "Justify a DBMS over flat files and describe the three-schema architecture",
        "Model a real-world domain as an ER diagram and map it to relations",
      ],
      chapters: [
        {
          id: "dbms-u1-c1",
          title: "Database Fundamentals",
          topics: [
            {
              id: "dbms-u1-c1-t1",
              title: "DBMS vs File Systems & Three-Schema Architecture",
              objectives: [
                "List file-system drawbacks a DBMS solves (redundancy, inconsistency, isolation, atomicity)",
                "Explain external/conceptual/internal levels and DBA roles",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 70,
              notes: [
                "File-processing pain points: data redundancy & inconsistency, difficult ad-hoc access, integrity scattered in code, no atomicity, poor concurrent access, weak security.",
                "Three-schema architecture: external (user views) → conceptual (community schema) → internal (storage); mappings between levels create data independence.",
                "Instance = data at a moment; schema = the design. Schemas change rarely, instances constantly.",
              ],
              commonMistakes: [
                "Writing 'data independence' without naming the two kinds (logical vs physical).",
                "Confusing schema with instance in definition questions.",
              ],
              examTips: [
                "The 6-drawback list of file systems is a fixed 5-marker — memorise it as a list.",
                "Always draw the three-level diagram with the two mapping arrows labelled.",
              ],
            },
            {
              id: "dbms-u1-c1-t2",
              title: "Data Models & Data Independence",
              objectives: [
                "Compare hierarchical, network, relational and object models",
                "Define logical and physical data independence precisely",
              ],
              prerequisites: ["dbms-u1-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 60,
              notes: [
                "Logical data independence: external views survive conceptual-schema changes (add a column ⇒ old apps unaffected). Physical: conceptual schema survives storage changes (new index, file reorg).",
                "Logical independence is HARDER to achieve than physical — a favourite true/false item.",
                "Relational model won because of declarative querying (SQL) + solid theory (algebra, normalisation).",
              ],
              commonMistakes: [
                "Swapping the two independence definitions — anchor them to which schema CHANGES.",
              ],
              examTips: [
                "Give one concrete example per independence type; definitions alone rarely fetch full marks.",
              ],
            },
          ],
        },
        {
          id: "dbms-u1-c2",
          title: "Entity-Relationship Modelling",
          topics: [
            {
              id: "dbms-u1-c2-t1",
              title: "Entities, Attributes & Relationships",
              objectives: [
                "Classify attributes (simple/composite, single/multivalued, derived)",
                "Assign cardinalities (1:1, 1:N, M:N) and participation constraints",
                "Model weak entities with identifying relationships",
              ],
              prerequisites: ["dbms-u1-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Notation: rectangle = entity, ellipse = attribute (double = multivalued, dashed = derived), diamond = relationship, double rectangle/diamond = weak entity/identifying relationship.",
                "Total participation (double line): EVERY entity instance participates; partial: some may not.",
                "Weak entity: no key of its own; identified by owner's key + its partial key (dashed underline). Example: Payment identified by Loan + payment_no.",
                "A relationship can carry attributes (e.g. 'since' on WORKS_FOR) — attach them to the diamond.",
              ],
              commonMistakes: [
                "Modelling a multivalued attribute as a plain ellipse — it must be a DOUBLE ellipse (and later, its own table).",
                "Marking the wrong side of a 1:N — the '1' goes at the arrowhead/side that each instance of the MANY relates to.",
              ],
              examTips: [
                "The 10-mark 'design an ER diagram for a hospital/library/bank' question rewards constraint annotations — cardinalities AND participation on every edge.",
                "Include at least one weak entity and one derived attribute; examiners look for coverage of the full notation.",
              ],
            },
            {
              id: "dbms-u1-c2-t2",
              title: "Keys & ER-to-Relational Mapping",
              objectives: [
                "Distinguish superkey, candidate, primary, alternate and foreign keys",
                "Convert an ER diagram (incl. M:N and weak entities) into a relational schema",
              ],
              prerequisites: ["dbms-u1-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Superkey ⊇ candidate key (minimal superkey); primary = the chosen candidate; the rest are alternate keys.",
                "Mapping rules: strong entity → table; multivalued attribute → separate table (owner key + value); 1:N → FK on the N side; M:N → junction table with composite PK of both FKs; weak entity → table with owner FK + partial key as PK.",
                "Composite attributes flatten into their leaf components; derived attributes are usually dropped (recomputed).",
              ],
              commonMistakes: [
                "Putting a foreign key on the '1' side of a 1:N relationship.",
                "Forgetting that the M:N junction table's primary key is the COMBINATION of the two foreign keys.",
              ],
              examTips: [
                "Write the 7 mapping rules as a checklist and apply them one by one in mapping questions — the structure earns method marks.",
                "Underline primary keys and dash-underline partial keys in your final schema.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dbms-u2",
      number: 2,
      title: "Relational Algebra & SQL",
      weightage: 30,
      outcomes: [
        "Express queries in relational algebra and translate them to SQL",
        "Write joins, nested subqueries, aggregation and set operations fluently",
      ],
      chapters: [
        {
          id: "dbms-u2-c1",
          title: "The Relational Model & Algebra",
          topics: [
            {
              id: "dbms-u2-c1-t1",
              title: "Relational Model & Integrity Constraints",
              objectives: [
                "Define relation, tuple, attribute, domain, degree and cardinality",
                "Apply entity integrity and referential integrity rules",
              ],
              prerequisites: ["dbms-u1-c2-t2"],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Degree = number of attributes; cardinality = number of tuples — do not swap them.",
                "Entity integrity: no part of a primary key may be NULL. Referential integrity: every FK value matches an existing PK or is NULL.",
                "FK violation options: RESTRICT (reject), CASCADE (propagate), SET NULL / SET DEFAULT.",
              ],
              commonMistakes: [
                "Saying foreign keys can never be NULL — they can, unless declared NOT NULL.",
              ],
              examTips: [
                "ON DELETE CASCADE behaviour questions are common — trace exactly which rows disappear.",
              ],
            },
            {
              id: "dbms-u2-c1-t2",
              title: "Relational Algebra Operations",
              objectives: [
                "Use σ, π, ∪, −, ×, ⋈, ÷ and rename to express queries",
                "Explain why algebra is procedural while calculus/SQL are declarative",
              ],
              prerequisites: ["dbms-u2-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "σ (select) filters ROWS; π (project) picks COLUMNS and removes duplicates — the classic confusion pair.",
                "Natural join ⋈ matches equal values on common attributes; theta join is × plus a σ condition.",
                "Division R ÷ S answers 'for ALL' queries: students enrolled in EVERY course listed in S.",
                "Outer joins (⟕, ⟖, ⟗) preserve unmatched tuples padded with NULLs.",
                "∪ and − require union-compatible relations (same arity, matching domains).",
              ],
              commonMistakes: [
                "Using σ to pick columns or π to filter rows — the marker's first check.",
                "Answering a 'for every' query with joins alone — it needs division (or a double NOT EXISTS in SQL).",
              ],
              examTips: [
                "Practise the classic bank/company schema queries: 'names of customers with a loan AND an account' etc. — 5–7 marks nearly every year.",
                "Show intermediate relations for multi-step algebra answers; each step carries marks.",
              ],
            },
          ],
        },
        {
          id: "dbms-u2-c2",
          title: "SQL",
          topics: [
            {
              id: "dbms-u2-c2-t1",
              title: "DDL, DML & Basic Queries",
              objectives: [
                "Create tables with constraints; insert, update, delete rows",
                "Filter with WHERE, BETWEEN, IN, LIKE and handle NULL three-valued logic",
              ],
              prerequisites: ["dbms-u2-c1-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 90,
              notes: [
                "DDL = CREATE/ALTER/DROP/TRUNCATE (schema); DML = SELECT/INSERT/UPDATE/DELETE (data); DCL = GRANT/REVOKE; TCL = COMMIT/ROLLBACK.",
                "NULL comparisons need IS NULL / IS NOT NULL; NULL = NULL evaluates to UNKNOWN, not TRUE.",
                "LIKE wildcards: % (any string), _ (single char). DELETE is row-wise & loggable; TRUNCATE resets the table and is DDL.",
                "Constraint vocabulary: PRIMARY KEY, FOREIGN KEY … REFERENCES, UNIQUE, NOT NULL, CHECK, DEFAULT.",
              ],
              commonMistakes: [
                "WHERE salary = NULL — returns nothing; must be IS NULL.",
                "Confusing DELETE (DML, WHERE-able, rollback-able) with DROP (removes the table itself).",
              ],
              examTips: [
                "'Write the SQL to create these two tables with keys' opens the SQL question most years — practise exact constraint syntax.",
                "Know the DELETE vs TRUNCATE vs DROP triple-comparison; it is a bank of easy marks.",
              ],
            },
            {
              id: "dbms-u2-c2-t2",
              title: "Joins, Aggregation, GROUP BY & Subqueries",
              objectives: [
                "Write inner/left/right/full joins and correlated subqueries",
                "Aggregate with COUNT/SUM/AVG/MIN/MAX plus GROUP BY and HAVING",
              ],
              prerequisites: ["dbms-u2-c2-t1", "dbms-u2-c1-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "WHERE filters rows BEFORE grouping; HAVING filters groups AFTER aggregation.",
                "Every non-aggregated SELECT column must appear in GROUP BY.",
                "LEFT JOIN keeps all left rows (NULL-padded on miss) — 'customers with no orders' = LEFT JOIN … WHERE right.id IS NULL.",
                "Correlated subqueries reference the outer row and re-run per row; EXISTS short-circuits on the first match.",
                "COUNT(*) counts rows; COUNT(col) skips NULLs — a classic output-prediction trap.",
                "Second-highest salary: SELECT MAX(sal) FROM emp WHERE sal < (SELECT MAX(sal) FROM emp) — the interview evergreen.",
              ],
              commonMistakes: [
                "Filtering an aggregate in WHERE (WHERE COUNT(*) > 2) instead of HAVING.",
                "Using = with a subquery that returns multiple rows — needs IN or a quantifier.",
              ],
              examTips: [
                "The 7-mark SQL battery usually includes one GROUP BY + HAVING, one join, one nested query — drill all three shapes on the employee/department schema.",
                "State expected output columns before writing each query; it prevents projection slips.",
              ],
            },
            {
              id: "dbms-u2-c2-t3",
              title: "Views, Indexes & Security Basics",
              objectives: [
                "Create and reason about views (updatability, WITH CHECK OPTION)",
                "Decide when an index helps and when it hurts",
              ],
              prerequisites: ["dbms-u2-c2-t2"],
              difficulty: 3,
              importance: 3,
              estMinutes: 70,
              notes: [
                "A view is a stored query — a virtual table; it simplifies access and enforces column/row security.",
                "Views over one table without aggregates are usually updatable; joins/aggregates make them read-only.",
                "Indexes speed reads (WHERE/JOIN/ORDER BY columns) but tax every write; don't index low-selectivity columns (e.g. gender).",
                "GRANT SELECT ON view TO user — giving views instead of tables is the classic least-privilege pattern.",
              ],
              commonMistakes: [
                "Believing a view stores data — only materialised views do.",
              ],
              examTips: [
                "'Advantages of views' + 'when is a view updatable' together make a recurring 5-marker.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dbms-u3",
      number: 3,
      title: "Functional Dependencies & Normalisation",
      weightage: 25,
      outcomes: [
        "Compute attribute closures and candidate keys from FD sets",
        "Normalise relations through 1NF, 2NF, 3NF and BCNF with lossless joins",
      ],
      chapters: [
        {
          id: "dbms-u3-c1",
          title: "Normalisation Theory",
          topics: [
            {
              id: "dbms-u3-c1-t1",
              title: "Functional Dependencies, Closures & Keys",
              objectives: [
                "Apply Armstrong's axioms and compute attribute closure X⁺",
                "Find all candidate keys of a relation from its FD set",
                "Compute minimal (canonical) covers",
              ],
              prerequisites: ["dbms-u2-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "X → Y: tuples equal on X are equal on Y. Armstrong's axioms: reflexivity, augmentation, transitivity (sound AND complete).",
                "Closure algorithm: start with X; repeatedly add RHS of any FD whose LHS ⊆ current set; X is a superkey iff X⁺ = R.",
                "Key-hunting shortcut: attributes appearing on NO RHS must be in every key — start closures from them.",
                "Minimal cover: single-attribute RHS, no extraneous LHS attributes, no redundant FDs — do the three steps in order.",
              ],
              commonMistakes: [
                "Stopping the closure loop too early — iterate until NO new attribute is added in a full pass.",
                "Declaring a candidate key without checking minimality (drop each attribute and re-test).",
              ],
              examTips: [
                "'Find all candidate keys of R(A..G) given FDs' is a guaranteed 7-marker — show each closure computation line by line.",
                "In minimal-cover answers, justify every removed FD by a closure test.",
              ],
            },
            {
              id: "dbms-u3-c1-t2",
              title: "1NF, 2NF, 3NF & BCNF",
              objectives: [
                "Diagnose which normal form a relation satisfies and WHY",
                "Decompose to 3NF/BCNF while explaining the anomalies removed",
              ],
              prerequisites: ["dbms-u3-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "1NF: atomic values only. 2NF: 1NF + no PARTIAL dependency (non-prime attribute on part of a candidate key). 3NF: 2NF + no TRANSITIVE dependency (non-prime → non-prime). BCNF: for every non-trivial X → Y, X is a superkey.",
                "Anomalies motivating it all: insertion (can't add a course without students), deletion (removing last student loses course info), update (change one fact in many rows).",
                "3NF test per FD X→A: X superkey OR A prime. BCNF drops the 'A prime' escape hatch.",
                "BCNF decomposition may sacrifice dependency preservation; 3NF is the strongest form that guarantees both lossless join AND dependency preservation.",
              ],
              commonMistakes: [
                "Checking 2NF on relations with single-attribute keys — partial dependency is impossible there; it's automatically 2NF.",
                "Calling a relation 'not in 3NF' because of a dependency where the RHS is prime — that's allowed in 3NF.",
              ],
              examTips: [
                "Format normalisation answers as: current NF + violating FD + decomposition + NF of each result — that sequence IS the rubric.",
                "Memorise one BCNF-but-not-dependency-preserving example (e.g. R(student, teacher, subject)) for theory questions.",
              ],
            },
            {
              id: "dbms-u3-c1-t3",
              title: "Lossless Joins, Dependency Preservation & MVDs (4NF)",
              objectives: [
                "Test decompositions for lossless join (R1 ∩ R2 → R1 or R2)",
                "Recognise multivalued dependencies and 4NF violations",
              ],
              prerequisites: ["dbms-u3-c1-t2"],
              difficulty: 4,
              importance: 3,
              estMinutes: 80,
              notes: [
                "Binary decomposition is lossless iff the common attributes form a key of at least one component: R1 ∩ R2 → R1 or R1 ∩ R2 → R2.",
                "Lossy joins create SPURIOUS tuples — more rows that were never true, not fewer.",
                "MVD X →→ Y: Y-values associated with X are independent of the rest; arises with two independent multivalued facts (student →→ hobby, student →→ language).",
                "4NF: for every non-trivial MVD X →→ Y, X is a superkey — split independent multivalued facts into separate tables.",
              ],
              commonMistakes: [
                "Thinking lossy = losing rows; it GAINS incorrect rows on rejoin.",
              ],
              examTips: [
                "Apply the intersection test explicitly (compute the closure of R1 ∩ R2) — a two-line proof worth full marks.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "dbms-u4",
      number: 4,
      title: "Transactions, Concurrency & Indexing",
      weightage: 25,
      outcomes: [
        "Test schedules for conflict serialisability and recoverability",
        "Apply 2PL and timestamp ordering; explain log-based recovery and B+ indexing",
      ],
      chapters: [
        {
          id: "dbms-u4-c1",
          title: "Transactions & Concurrency Control",
          topics: [
            {
              id: "dbms-u4-c1-t1",
              title: "ACID, Schedules & Serialisability",
              objectives: [
                "Explain ACID with one failure story per property",
                "Build precedence graphs to test conflict serialisability",
                "Classify schedules: recoverable, cascadeless, strict",
              ],
              prerequisites: ["dbms-u2-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "ACID: Atomicity (all-or-nothing), Consistency (constraints preserved), Isolation (as if serial), Durability (committed = permanent).",
                "Two operations CONFLICT iff different transactions, same item, at least one write (RW, WR, WW).",
                "Conflict-serialisability test: draw the precedence graph (edge Ti → Tj per conflict pair); acyclic ⇔ serialisable; topological order = equivalent serial schedule.",
                "Recoverable: readers of dirty data commit AFTER the writer. Cascadeless: read only committed data. Strict: no read OR overwrite of dirty data — enables simple recovery.",
              ],
              commonMistakes: [
                "Adding precedence edges for read-read pairs — reads never conflict with reads.",
                "Confusing 'serial' with 'serialisable' — serialisable schedules interleave but behave like some serial one.",
              ],
              examTips: [
                "The precedence-graph numerical is a near-certain 7-marker — list every conflict pair before drawing.",
                "Give the dirty-read bank-transfer story for atomicity/isolation; concrete stories score.",
              ],
            },
            {
              id: "dbms-u4-c1-t2",
              title: "Locking, 2PL, Deadlocks & Timestamp Ordering",
              objectives: [
                "Apply shared/exclusive lock compatibility and two-phase locking",
                "Compare basic, conservative and strict 2PL",
                "Run the timestamp-ordering protocol on a schedule",
              ],
              prerequisites: ["dbms-u4-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "S locks are compatible with S; X is compatible with nothing.",
                "2PL: growing phase (acquire only) then shrinking phase (release only) — guarantees serialisability but NOT deadlock freedom.",
                "Strict 2PL holds X locks to commit → strict schedules, no cascades; conservative 2PL pre-claims all locks → no deadlock but low concurrency.",
                "Timestamp ordering: older transactions win conflicts; too-late reads/writes abort (Thomas write rule ignores obsolete writes). Deadlock-free but abort-prone.",
                "Deadlock handling: wait-for graphs + victim abort, or wound-wait/wait-die schemes.",
              ],
              commonMistakes: [
                "Releasing a lock and acquiring another afterwards while claiming 2PL — that violates the two-phase rule.",
                "Believing 2PL prevents deadlock — it prevents non-serialisable schedules only.",
              ],
              examTips: [
                "'Show this schedule violates 2PL / add lock operations to make it 2PL' is a common 7-marker — mark the lock point.",
                "Tabulate wound-wait vs wait-die by 'who dies' (younger) and 'who waits' — memorise once, never confuse.",
              ],
            },
            {
              id: "dbms-u4-c1-t3",
              title: "Log-Based Recovery & Checkpoints",
              objectives: [
                "Explain WAL, deferred vs immediate update, undo/redo rules",
                "Decide which transactions to undo/redo after a crash with checkpoints",
              ],
              prerequisites: ["dbms-u4-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Write-Ahead Logging: the log record (Ti, X, oldVal, newVal) reaches stable storage BEFORE the data page.",
                "Deferred update: writes applied only at commit → REDO only. Immediate update: writes hit disk early → UNDO uncommitted + REDO committed.",
                "Checkpoint truncates recovery work: transactions committed before it need nothing; active-at-checkpoint + later ones are examined.",
                "Recovery scan: undo list = started but not committed; redo list = committed after the checkpoint.",
              ],
              commonMistakes: [
                "Redoing transactions in undo order — REDO replays forward (log order), UNDO rolls back in reverse order.",
              ],
              examTips: [
                "Given a log with a checkpoint and a crash, name undo/redo sets — a formulaic 5-marker; practise 3 instances.",
              ],
            },
          ],
        },
        {
          id: "dbms-u4-c2",
          title: "Storage & Indexing",
          topics: [
            {
              id: "dbms-u4-c2-t1",
              title: "Indexing & B+ Trees",
              objectives: [
                "Differentiate primary/secondary, dense/sparse, clustered indexes",
                "Insert keys into a B+ tree of given order with node splits",
              ],
              prerequisites: ["dbms-u3-c1-t1", "dsa-u3-c2-t2"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "Dense index: one entry per record; sparse: one per block (needs sorted file, only ONE sparse/clustered index per file).",
                "B+ tree: data ONLY in leaves; leaves linked for range scans; internal nodes are pure routers — vs B-tree which stores data everywhere.",
                "Insertion overflow splits a leaf and COPIES the split key up; internal splits MOVE the middle key up.",
                "Height ~ log_fanout(n) with fanout in the hundreds ⇒ 3–4 levels serve billions of rows; that is why every RDBMS defaults to B+ trees.",
              ],
              commonMistakes: [
                "Moving (not copying) the key up on a LEAF split — leaf splits copy, internal splits move.",
                "Drawing records inside internal nodes of a B+ tree.",
              ],
              examTips: [
                "'Insert 1..10 into a B+ tree of order 3/4' is a recurring 7–10 marker — practise both leaf and internal splits.",
                "State the leaf-linkage property whenever asked 'why B+ over B for databases' (range queries + uniform access path).",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "dbms-f1", title: "Attribute Closure Superkey Test", expression: "X is a superkey of R ⇔ X⁺ = R", description: "Compute X⁺ by repeatedly firing FDs whose LHS is contained in the set.", unitNumber: 3, tags: ["normalisation", "numerical"] },
    { id: "dbms-f2", title: "Lossless-Join Test (binary)", expression: "R1 ∩ R2 → R1  or  R1 ∩ R2 → R2", description: "The shared attributes must be a key of at least one component relation.", unitNumber: 3, tags: ["normalisation"] },
    { id: "dbms-f3", title: "BCNF Condition", expression: "∀ non-trivial X → Y : X is a superkey", description: "Stricter than 3NF, which also allows Y to be a prime attribute.", unitNumber: 3, tags: ["normalisation"] },
    { id: "dbms-f4", title: "Conflict Pairs", expression: "Conflict ⇔ same item ∧ different Tx ∧ ≥ 1 write", description: "RW, WR, WW conflict; RR never does — the edges of the precedence graph.", unitNumber: 4, tags: ["transactions"] },
    { id: "dbms-f5", title: "Serialisability Test", expression: "Schedule serialisable ⇔ precedence graph acyclic", description: "A topological order of the graph gives an equivalent serial schedule.", unitNumber: 4, tags: ["transactions"] },
    { id: "dbms-f6", title: "Max Relationship Cardinality", expression: "M:N ⇒ junction table with PK (FK₁, FK₂)", description: "The mapping rule examiners test most: many-to-many always becomes a third table.", unitNumber: 1, tags: ["er-model"] },
    { id: "dbms-f7", title: "B+ Tree Order Capacity", expression: "order m: ≤ m pointers, ≤ m − 1 keys per node", description: "Non-root nodes stay at least half full: ≥ ⌈m/2⌉ pointers.", unitNumber: 4, tags: ["indexing", "numerical"] },
  ],
  codeSnippets: [
    {
      id: "dbms-cs1",
      title: "Schema DDL with full constraints",
      language: "sql",
      code: `CREATE TABLE department (
  dept_id   INT PRIMARY KEY,
  name      VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE employee (
  emp_id    INT PRIMARY KEY,
  name      VARCHAR(50) NOT NULL,
  salary    DECIMAL(10,2) CHECK (salary > 0),
  dept_id   INT,
  FOREIGN KEY (dept_id) REFERENCES department(dept_id)
    ON DELETE SET NULL
    ON UPDATE CASCADE
);`,
      explanation:
        "One table per entity, FK on the N side of the 1:N, with explicit referential actions — exactly what 'create the schema' questions want.",
      topicId: "dbms-u2-c2-t1",
    },
    {
      id: "dbms-cs2",
      title: "GROUP BY + HAVING pattern",
      language: "sql",
      code: `SELECT d.name, COUNT(*) AS headcount, AVG(e.salary) AS avg_sal
FROM employee e
JOIN department d ON d.dept_id = e.dept_id
WHERE e.salary > 20000          -- row filter BEFORE grouping
GROUP BY d.name
HAVING COUNT(*) >= 3            -- group filter AFTER aggregation
ORDER BY avg_sal DESC;`,
      explanation:
        "WHERE prunes rows, HAVING prunes groups. Every selected non-aggregate (d.name) appears in GROUP BY.",
      topicId: "dbms-u2-c2-t2",
    },
    {
      id: "dbms-cs3",
      title: "Nth-highest salary (correlated subquery)",
      language: "sql",
      code: `-- 2nd highest: classic interview form
SELECT MAX(salary) FROM employee
WHERE salary < (SELECT MAX(salary) FROM employee);

-- General N (N-1 salaries above it)
SELECT DISTINCT salary FROM employee e1
WHERE (SELECT COUNT(DISTINCT salary)
       FROM employee e2
       WHERE e2.salary > e1.salary) = 1;  -- N-1`,
      explanation:
        "The correlated version counts how many distinct salaries exceed each row's salary — N-1 means it is the Nth highest.",
      topicId: "dbms-u2-c2-t2",
    },
    {
      id: "dbms-cs4",
      title: "'For all' via double NOT EXISTS (division)",
      language: "sql",
      code: `-- Students enrolled in EVERY course of dept 'CS'
SELECT s.name FROM student s
WHERE NOT EXISTS (
  SELECT * FROM course c
  WHERE c.dept = 'CS'
    AND NOT EXISTS (
      SELECT * FROM enrolled e
      WHERE e.sid = s.sid AND e.cid = c.cid));`,
      explanation:
        "Relational division in SQL: 'no CS course exists that this student is NOT enrolled in.' Memorise the shape — it cannot be improvised in an exam.",
      topicId: "dbms-u2-c1-t2",
    },
  ],
  pyqs: [
    {
      id: "dbms-p1",
      question: "Draw an ER diagram for a hospital management system (patients, doctors, appointments, wards, bills) showing keys, cardinalities, participation constraints and at least one weak entity. Map it to relational schemas.",
      years: [2018, 2019, 2021, 2023],
      marks: 10,
      unitNumber: 1,
      topicId: "dbms-u1-c2-t1",
      important: true,
      hint: "Bill or Appointment works as the weak entity; annotate EVERY edge and apply the 7 mapping rules.",
    },
    {
      id: "dbms-p2",
      question: "Explain the three-schema architecture. Differentiate logical and physical data independence with examples.",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "dbms-u1-c1-t1",
      important: false,
      hint: "Diagram with two mapping layers; anchor each independence to WHICH schema changes.",
    },
    {
      id: "dbms-p3",
      question: "Given relations Sailors, Boats, Reserves — write relational algebra for: (i) sailors who reserved a red boat, (ii) sailors who reserved ALL boats.",
      years: [2018, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "dbms-u2-c1-t2",
      important: true,
      hint: "Part (ii) is division: π_{sid,bid}(Reserves) ÷ π_{bid}(Boats).",
    },
    {
      id: "dbms-p4",
      question: "Write SQL queries on the employee-department schema: department-wise average salary above 50000, employees earning more than their manager, and the third-highest salary.",
      years: [2019, 2021, 2023, 2024],
      marks: 10,
      unitNumber: 2,
      topicId: "dbms-u2-c2-t2",
      important: true,
      hint: "GROUP BY + HAVING; self-join for the manager comparison; correlated COUNT for Nth highest.",
    },
    {
      id: "dbms-p5",
      question: "R(A,B,C,D,E) with FDs {A→BC, CD→E, B→D, E→A}. Find all candidate keys and the highest normal form of R.",
      years: [2019, 2020, 2022, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t1",
      important: true,
      hint: "Closures give keys A, E, CD, BC; every LHS is then a candidate key ⇒ BCNF-check each FD.",
    },
    {
      id: "dbms-p6",
      question: "Define 1NF, 2NF, 3NF and BCNF with one violating example each, and normalise the given student-course relation to 3NF.",
      years: [2018, 2021, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "dbms-u3-c1-t2",
      important: true,
      hint: "State the violating FD at each stage; show anomalies the decomposition removes.",
    },
    {
      id: "dbms-p7",
      question: "Test the schedule S: r1(X) r2(X) w1(X) r1(Y) w2(X) w1(Y) for conflict serialisability using a precedence graph. If serialisable, give the equivalent serial order.",
      years: [2019, 2022, 2024],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t1",
      important: true,
      hint: "List conflict pairs first; a cycle T1⇄T2 here means NOT serialisable — justify via two opposite edges.",
    },
    {
      id: "dbms-p8",
      question: "Explain two-phase locking. Show that 2PL guarantees conflict serialisability but not freedom from deadlock, with an example schedule.",
      years: [2020, 2023],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t2",
      important: true,
      hint: "Lock-point argument for serialisability; two transactions locking X,Y in opposite orders for the deadlock.",
    },
    {
      id: "dbms-p9",
      question: "Construct a B+ tree of order 3 by inserting 5, 15, 25, 35, 45, 55, 20, 30, 40 and show the tree after each split.",
      years: [2018, 2021, 2024],
      marks: 10,
      unitNumber: 4,
      topicId: "dbms-u4-c2-t1",
      important: true,
      hint: "Leaf split copies the separator up; internal split moves it up. Keep leaves linked left-to-right.",
    },
    {
      id: "dbms-p10",
      question: "Explain log-based recovery with checkpoints. For a given log, identify the transactions to be undone and redone after a crash.",
      years: [2020, 2022],
      marks: 7,
      unitNumber: 4,
      topicId: "dbms-u4-c1-t3",
      important: false,
      hint: "Undo = active at crash; redo = committed after the checkpoint. Process undo in reverse, redo forward.",
    },
  ],
  quizBank: [
    {
      id: "dbms-q1",
      question: "Which level of the three-schema architecture describes HOW data is physically stored?",
      options: ["External", "Conceptual", "Internal", "View"],
      answerIndex: 2,
      explanation: "Internal = storage structures/indexes; conceptual = community schema; external = user views.",
      topicId: "dbms-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "dbms-q2",
      question: "A weak entity's primary key is:",
      options: [
        "Its own partial key alone",
        "The owner's key + its partial key",
        "A surrogate auto-increment always",
        "It cannot have a primary key",
      ],
      answerIndex: 1,
      explanation: "Weak entities are identified THROUGH the owner: owner PK + discriminator (partial key).",
      topicId: "dbms-u1-c2-t1",
      difficulty: 2,
    },
    {
      id: "dbms-q3",
      question: "An M:N relationship maps to the relational model as:",
      options: ["FK on either side", "FK on both original tables", "A separate table whose PK is both FKs", "It cannot be represented"],
      answerIndex: 2,
      explanation: "A junction table with composite key (FK₁, FK₂) — the most-tested mapping rule.",
      topicId: "dbms-u1-c2-t2",
      difficulty: 1,
    },
    {
      id: "dbms-q4",
      question: "π_name(σ_salary>50000(Employee)) does what?",
      options: [
        "Filters columns then rows",
        "Filters rows then projects the name column",
        "Joins Employee with itself",
        "Sorts by salary",
      ],
      answerIndex: 1,
      explanation: "σ selects qualifying ROWS first; π then keeps only the name COLUMN (duplicates removed).",
      topicId: "dbms-u2-c1-t2",
      difficulty: 1,
    },
    {
      id: "dbms-q5",
      question: "Which query correctly finds departments with more than 5 employees?",
      options: [
        "… WHERE COUNT(*) > 5 GROUP BY dept",
        "… GROUP BY dept HAVING COUNT(*) > 5",
        "… HAVING COUNT(*) > 5 WHERE dept",
        "… GROUP BY COUNT(*) HAVING dept > 5",
      ],
      answerIndex: 1,
      explanation: "Aggregate conditions live in HAVING, evaluated after grouping; WHERE cannot see COUNT(*).",
      topicId: "dbms-u2-c2-t2",
      difficulty: 1,
    },
    {
      id: "dbms-q6",
      question: "SELECT COUNT(phone) FROM contacts; — with 10 rows, 3 having NULL phone — returns:",
      options: ["10", "7", "3", "NULL"],
      answerIndex: 1,
      explanation: "COUNT(column) skips NULLs; COUNT(*) would return 10.",
      topicId: "dbms-u2-c2-t1",
      difficulty: 2,
    },
    {
      id: "dbms-q7",
      question: "R(A,B,C) with FDs A→B, B→C. The FD A→C follows by:",
      options: ["Reflexivity", "Augmentation", "Transitivity", "Union"],
      answerIndex: 2,
      explanation: "Armstrong's transitivity: A→B and B→C imply A→C — also the shape of a transitive dependency (3NF concern).",
      topicId: "dbms-u3-c1-t1",
      difficulty: 1,
    },
    {
      id: "dbms-q8",
      question: "A relation is in 3NF but not BCNF. Which must exist?",
      options: [
        "A partial dependency",
        "A non-trivial FD X→A where X is not a superkey but A is prime",
        "A multivalued dependency",
        "A NULL primary key",
      ],
      answerIndex: 1,
      explanation: "3NF's escape hatch is 'A is prime'; BCNF removes it — such an FD is exactly the gap between them.",
      topicId: "dbms-u3-c1-t2",
      difficulty: 3,
    },
    {
      id: "dbms-q9",
      question: "A precedence graph with a cycle means the schedule is:",
      options: ["Serial", "Conflict serialisable", "NOT conflict serialisable", "Recoverable"],
      answerIndex: 2,
      explanation: "Acyclic ⇔ conflict serialisable; a cycle means no equivalent serial order exists.",
      topicId: "dbms-u4-c1-t1",
      difficulty: 1,
    },
    {
      id: "dbms-q10",
      question: "Strict 2PL differs from basic 2PL by:",
      options: [
        "Acquiring all locks up front",
        "Holding exclusive locks until commit/abort",
        "Never using shared locks",
        "Preventing all aborts",
      ],
      answerIndex: 1,
      explanation: "Holding X locks to the end prevents dirty reads/overwrites → strict, cascade-free schedules.",
      topicId: "dbms-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "dbms-q11",
      question: "In a B+ tree (unlike a B-tree), actual data records/pointers live:",
      options: ["In every node", "Only in internal nodes", "Only in leaf nodes", "Only in the root"],
      answerIndex: 2,
      explanation: "Internal nodes route; leaves hold data and are linked — enabling fast range scans.",
      topicId: "dbms-u4-c2-t1",
      difficulty: 1,
    },
    {
      id: "dbms-q12",
      question: "Write-Ahead Logging requires:",
      options: [
        "Data pages flushed before log records",
        "Log records on stable storage before the data page",
        "No checkpoints",
        "Deferred updates only",
      ],
      answerIndex: 1,
      explanation: "The undo/redo information must survive a crash that happens mid-write — so the log goes first.",
      topicId: "dbms-u4-c1-t3",
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "dbms-fc1", front: "Logical vs physical data independence", back: "Logical: views survive conceptual changes. Physical: conceptual schema survives storage changes. Logical is harder to achieve.", topicId: "dbms-u1-c1-t2" },
    { id: "dbms-fc2", front: "ER mapping rule for multivalued attributes", back: "A separate table: (owner PK, attribute value), PK = both columns.", topicId: "dbms-u1-c2-t2" },
    { id: "dbms-fc3", front: "σ vs π", back: "σ (select) filters ROWS by a predicate; π (project) picks COLUMNS and deduplicates.", topicId: "dbms-u2-c1-t2" },
    { id: "dbms-fc4", front: "WHERE vs HAVING", back: "WHERE filters rows before grouping (no aggregates); HAVING filters groups after aggregation.", topicId: "dbms-u2-c2-t2" },
    { id: "dbms-fc5", front: "DELETE vs TRUNCATE vs DROP", back: "DELETE: DML, row-wise, WHERE, rollback. TRUNCATE: DDL, empties table fast. DROP: removes table + schema.", topicId: "dbms-u2-c2-t1" },
    { id: "dbms-fc6", front: "2NF violation", back: "A non-prime attribute depends on PART of a composite candidate key (partial dependency).", topicId: "dbms-u3-c1-t2" },
    { id: "dbms-fc7", front: "3NF per-FD test", back: "For each X→A: X is a superkey OR A is prime. BCNF removes the 'A is prime' allowance.", topicId: "dbms-u3-c1-t2" },
    { id: "dbms-fc8", front: "Lossless binary decomposition test", back: "R1 ∩ R2 must functionally determine R1 or R2 (shared attributes form a key of one side).", topicId: "dbms-u3-c1-t3" },
    { id: "dbms-fc9", front: "ACID", back: "Atomicity, Consistency, Isolation, Durability — all-or-nothing, constraint-preserving, as-if-serial, permanent once committed.", topicId: "dbms-u4-c1-t1" },
    { id: "dbms-fc10", front: "Conflicting operations", back: "Same data item, different transactions, at least one write: RW, WR, WW. RR never conflicts.", topicId: "dbms-u4-c1-t1" },
    { id: "dbms-fc11", front: "Wait-die vs wound-wait", back: "Both use timestamps. Wait-die: older WAITS, younger DIES. Wound-wait: older WOUNDS (aborts) younger, younger waits.", topicId: "dbms-u4-c1-t2" },
    { id: "dbms-fc12", front: "Why B+ trees for databases?", back: "Huge fanout → 3–4 levels for billions of rows (few disk reads); linked leaves → efficient range scans.", topicId: "dbms-u4-c2-t1" },
  ],
  labs: [
    {
      id: "dbms-l1",
      title: "Schema Design & DDL",
      objective: "Design and create a normalised college database (students, courses, faculty, enrolment).",
      tasks: [
        "Draw the ER diagram and map to ≥ 5 tables",
        "Write CREATE TABLE statements with PK/FK/CHECK/UNIQUE constraints",
        "Load sample data with INSERT; violate each constraint once and record the errors",
      ],
      difficulty: 2,
      estMinutes: 150,
      vivaFollowUps: [
        "Why did you choose ON DELETE CASCADE (or not) for enrolment?",
        "Show a constraint violation and explain the error message.",
      ],
    },
    {
      id: "dbms-l2",
      title: "SQL Query Battery",
      objective: "Master joins, aggregation, subqueries and set operations on the college schema.",
      tasks: [
        "10 queries: joins (incl. LEFT), GROUP BY + HAVING, correlated subqueries, EXISTS, set ops",
        "The division query: students enrolled in ALL courses of one department",
        "Explain one query's plan with EXPLAIN",
      ],
      difficulty: 3,
      estMinutes: 180,
      vivaFollowUps: [
        "Rewrite your IN subquery with EXISTS — when do they differ?",
        "Why does your LEFT JOIN + IS NULL find 'students with no enrolment'?",
      ],
    },
    {
      id: "dbms-l3",
      title: "Views, Indexes & Transactions",
      objective: "Create views for role-based access; measure an index; demonstrate COMMIT/ROLLBACK.",
      tasks: [
        "A read-only reporting view and a WITH CHECK OPTION view",
        "Time a selective query before/after CREATE INDEX",
        "Demonstrate ROLLBACK undoing a multi-statement transfer",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: [
        "Why did the index NOT help your low-selectivity query?",
        "What isolation level was your session using and what anomalies does it allow?",
      ],
    },
    {
      id: "dbms-l4",
      title: "Normalisation Case Study",
      objective: "Take a denormalised spreadsheet to 3NF and prove the decomposition lossless.",
      tasks: [
        "Identify FDs from the data; compute candidate keys",
        "Decompose step-wise to 3NF, naming the violation removed at each step",
        "Rejoin the tables in SQL and diff against the original to show no spurious tuples",
      ],
      difficulty: 4,
      estMinutes: 160,
      vivaFollowUps: [
        "Which anomaly did your 2NF step remove — show a concrete row example.",
        "Is your final schema dependency-preserving? Prove it.",
      ],
    },
  ],
  viva: [
    { id: "dbms-v1", question: "Primary key vs unique key?", answer: "Both enforce uniqueness; a table has ONE primary key which is implicitly NOT NULL, but may have many UNIQUE keys which typically allow a NULL." },
    { id: "dbms-v2", question: "What is a correlated subquery?", answer: "A subquery referencing columns of the outer query, so it is (conceptually) re-evaluated for every outer row — e.g. Nth-highest-salary queries." },
    { id: "dbms-v3", question: "Why normalise at all — and why sometimes denormalise?", answer: "Normalisation removes redundancy and update anomalies; denormalisation deliberately re-adds redundancy to cut joins for read-heavy workloads." },
    { id: "dbms-v4", question: "What is a dirty read?", answer: "Reading data written by an uncommitted transaction; if the writer aborts, the reader used data that never existed — prevented by cascadeless/strict schedules." },
    { id: "dbms-v5", question: "Clustered vs non-clustered index?", answer: "Clustered dictates the physical row order (one per table); non-clustered is a separate structure pointing at rows (many allowed)." },
    { id: "dbms-v6", question: "CHAR vs VARCHAR?", answer: "CHAR(n) pads to fixed length (fast, wasteful); VARCHAR(n) stores actual length + overhead (compact, slightly slower)." },
  ],
  roadmap: [
    "dbms-u1-c1-t1", "dbms-u1-c1-t2", "dbms-u1-c2-t1", "dbms-u1-c2-t2",
    "dbms-u2-c1-t1", "dbms-u2-c1-t2", "dbms-u2-c2-t1", "dbms-u2-c2-t2", "dbms-u2-c2-t3",
    "dbms-u3-c1-t1", "dbms-u3-c1-t2", "dbms-u3-c1-t3",
    "dbms-u4-c1-t1", "dbms-u4-c1-t2", "dbms-u4-c1-t3", "dbms-u4-c2-t1",
  ],
};
