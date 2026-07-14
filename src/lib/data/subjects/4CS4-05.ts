// @ts-nocheck
import { SubjectDataset } from '../../../../src/types/academic-engine';

export const DBMSDataset: SubjectDataset = {
  id: "4CS4-05",
  name: "Database Management System",
  code: "4CS4-05",
  semester: 4,
  credits: 4,
  description: "Comprehensive study of Database Management Systems covering foundational concepts, ER modeling, relational algebra, SQL, normalization, transaction processing, and concurrency control.",
  units: [
    {
      id: "unit-1",
      unitNumber: 1,
      title: "Introduction to Database Systems",
      description: "Overview of DBMS, objective of database systems, advantages over file systems, and architecture.",
      chapters: [
        {
          id: "u1-c1",
          title: "Introduction and Overview",
          topics: [
            {
              id: "u1-c1-t1",
              title: "Purpose of Database Systems",
              content: `A Database Management System (DBMS) is a software system that enables users to define, create, maintain, and control access to the database.
              
The primary purpose of a DBMS is to provide an environment that is both convenient and efficient to use in retrieving and storing database information. 
Data is a vital resource for any organization, and DBMS allows for safe, reliable, and multi-user access to this data.

Key Advantages over Traditional File Systems:
1. Data Redundancy and Inconsistency: File systems often duplicate data across multiple files, leading to inconsistency. DBMS centralizes data.
2. Data Access: DBMS provides query languages (like SQL) to access data easily, unlike file systems where new programs must be written for each specific query.
3. Data Isolation: In a DBMS, data is isolated from the application programs, making it easier to change data structures without altering programs (Data Independence).
4. Integrity Problems: DBMS enforces integrity constraints at the database level.
5. Atomicity of Updates: DBMS ensures that transactions are atomic (all or nothing), preserving consistency even in case of failures.
6. Concurrent Access Anomalies: DBMS allows multiple users to access data simultaneously without conflicts via concurrency control.
7. Security Problems: DBMS provides a robust authorization subsystem to restrict access.`,
              examples: [
                "Consider a university storing student records in files. The registrar office and the library might have separate files. If a student changes their address, it might be updated in the registrar's file but not in the library's, leading to data inconsistency. A DBMS solves this by keeping a single central record."
              ]
            },
            {
              id: "u1-c1-t2",
              title: "Database Architecture and Data Independence",
              content: `DBMS architecture is typically described using the Three-Schema Architecture, which aims to separate the user applications from the physical database.

1. Internal Level (Physical Level): Describes how data is actually stored on the storage medium. It involves complex low-level data structures.
2. Conceptual Level (Logical Level): Describes what data is stored in the database and the relationships among those data. The DBA works at this level.
3. External Level (View Level): Describes only part of the entire database. Different users need different views of the data.

Data Independence:
The ability to modify a schema definition in one level without affecting a schema definition in the next higher level.
- Logical Data Independence: Ability to change the conceptual schema without changing external schemas or application programs.
- Physical Data Independence: Ability to change the internal schema without changing the conceptual schema (and consequently, the external schemas).`,
              examples: []
            }
          ],
          mcqs: [
            {
              question: "Which of the following is NOT an advantage of using a DBMS over a file system?",
              options: [
                "Data Independence",
                "Reduced Data Redundancy",
                "Simpler Implementation",
                "Concurrent Access"
              ],
              correctAnswer: "Simpler Implementation",
              explanation: "DBMS software is complex and requires more initial setup and learning compared to basic file storage."
            },
            {
              question: "Physical data independence refers to the ability to modify the:",
              options: [
                "External schema without altering the conceptual schema",
                "Conceptual schema without altering the internal schema",
                "Internal schema without altering the conceptual schema",
                "All of the above"
              ],
              correctAnswer: "Internal schema without altering the conceptual schema",
              explanation: "Physical data independence means changes to physical storage structures do not affect the logical/conceptual schema."
            }
          ],
          vivaQuestions: [
            {
              question: "What is data independence and why is it important?",
              answer: "Data independence is the ability to change the schema at one level of a database system without having to change the schema at the next higher level. It's important because it allows the database to grow and change (e.g., adding new storage hardware or adding new fields) without rewriting application programs."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Explain the three-tier architecture of DBMS. How does it achieve data independence?",
              marks: 8
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      unitNumber: 2,
      title: "Data Models and Entity-Relationship Model",
      description: "Entity-Relationship model concepts, attributes, keys, and ER diagrams.",
      chapters: [
        {
          id: "u2-c1",
          title: "The Entity-Relationship (ER) Model",
          topics: [
            {
              id: "u2-c1-t1",
              title: "Entities, Attributes, and Relationships",
              content: `The ER model views the real world as consisting of basic objects called entities and relationships among these objects.

1. Entity: A "thing" or "object" in the real world that is distinguishable from all other objects. E.g., a specific person, company, or event. An Entity Set is a set of entities of the same type.
2. Attributes: Properties that describe entities.
   - Simple vs. Composite: Simple attributes cannot be divided (e.g., age). Composite attributes can be divided into smaller subparts (e.g., name into first_name, last_name).
   - Single-valued vs. Multi-valued: Single-valued have one value (e.g., date of birth). Multi-valued can have multiple values (e.g., phone numbers).
   - Derived Attribute: The value can be derived from other attributes (e.g., age derived from date of birth).
3. Relationship: An association among several entities. E.g., a "takes" relationship between a Student entity and a Course entity. A Relationship Set is a set of relationships of the same type.

Mapping Cardinalities (Constraints):
Express the number of entities to which another entity can be associated via a relationship set.
- One-to-One (1:1)
- One-to-Many (1:N)
- Many-to-One (N:1)
- Many-to-Many (M:N)

Keys:
- Superkey: A set of one or more attributes that uniquely identify an entity in an entity set.
- Candidate Key: A minimal superkey.
- Primary Key: A candidate key chosen by the database designer to identify entities.`,
              examples: [
                "Entity Set: Student(ID, name, dob). Relationship: Enrolled_In. Entity Set: Course(course_id, title). A student (entity) is related to a course (entity) via Enrolled_In."
              ]
            },
            {
              id: "u2-c1-t2",
              title: "ER Diagrams and Weak Entities",
              content: `ER Diagrams visually represent the database schema.
- Rectangles: Entity Sets
- Ellipses: Attributes (Double ellipses for multi-valued, dashed for derived, underlined for primary key)
- Diamonds: Relationship Sets
- Lines: Link attributes to entity sets and entity sets to relationship sets.

Weak Entity Set:
An entity set that does not have sufficient attributes to form a primary key. It depends on a identifying strong entity set.
- Has a partial key (discriminator) represented by a dashed underline.
- Identifying relationship is represented by a double diamond.
- Represented by a double rectangle.`,
              examples: []
            }
          ],
          mcqs: [
            {
              question: "An attribute that can be broken down into smaller parts is called a:",
              options: ["Simple attribute", "Composite attribute", "Multi-valued attribute", "Derived attribute"],
              correctAnswer: "Composite attribute",
              explanation: "Composite attributes can be divided into subparts, like 'Name' into 'First' and 'Last'."
            },
            {
              question: "In an ER diagram, a double rectangle represents a:",
              options: ["Strong Entity", "Weak Entity", "Relationship", "Multi-valued Attribute"],
              correctAnswer: "Weak Entity",
              explanation: "Double rectangles represent weak entity sets which depend on a strong entity set."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the difference between a strong and a weak entity?",
              answer: "A strong entity has its own primary key and exists independently. A weak entity does not have its own primary key and depends on a strong (identifying) entity for its existence."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Draw an ER diagram for a Hospital Management System. Define the entities, attributes, and relationships clearly.",
              marks: 10
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      unitNumber: 3,
      title: "Relational Model, SQL, and Triggers",
      description: "Relational Algebra, SQL DDL/DML, and Triggers.",
      chapters: [
        {
          id: "u3-c1",
          title: "Relational Algebra",
          topics: [
            {
              id: "u3-c1-t1",
              title: "Fundamental Operations",
              content: `Relational algebra is a procedural query language. It consists of a set of operations that take one or two relations as input and produce a new relation as output.

Basic Operations:
1. Select (σ): Selects tuples that satisfy a given predicate.
   Notation: σ_{predicate}(Relation)
2. Project (π): Selects specific columns from a relation and discards others.
   Notation: π_{A1, A2}(Relation)
3. Union (∪): Outputs the union of tuples from two relations. Relations must be union-compatible (same arity and compatible domains).
4. Set Difference (−): Outputs tuples in relation 1 that are not in relation 2.
5. Cartesian Product (×): Combines tuples from two relations into all possible pairs.
6. Rename (ρ): Renames a relation or its attributes.

Derived Operations:
- Set Intersection (∩)
- Natural Join (⨝): Combines a cartesian product and a selection on equality of shared attributes, followed by a projection to remove duplicate columns.
- Division (÷): Used for queries like "find all X that have relationship with EVERY Y".`,
              examples: [
                "Find the names of all instructors in the Physics department: π_{name}(σ_{dept_name='Physics'}(instructor))"
              ]
            }
          ],
          mcqs: [
            {
              question: "Which relational algebra operation is used to select specific columns from a relation?",
              options: ["Select", "Project", "Join", "Cartesian Product"],
              correctAnswer: "Project",
              explanation: "Project (π) selects columns, while Select (σ) selects rows (tuples)."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the requirement for two relations to undergo a Union operation?",
              answer: "They must be union-compatible, meaning they must have the same number of attributes (arity), and the domains of corresponding attributes must be compatible."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Explain Natural Join and Cartesian Product with an example.",
              marks: 6
            }
          ]
        },
        {
          id: "u3-c2",
          title: "SQL and Triggers",
          topics: [
            {
              id: "u3-c2-t1",
              title: "SQL Queries and Programming",
              content: `Structured Query Language (SQL) is the standard language for relational databases.

DDL (Data Definition Language): Defining schema.
CREATE TABLE, ALTER TABLE, DROP TABLE

DML (Data Manipulation Language): Manipulating data.
SELECT, INSERT, UPDATE, DELETE

Basic Query Structure:
SELECT attribute_list
FROM table_list
WHERE condition;

Advanced SQL:
- Joins: INNER JOIN, LEFT OUTER JOIN, RIGHT OUTER JOIN, FULL OUTER JOIN.
- Aggregation Functions: COUNT, SUM, AVG, MIN, MAX. Used with GROUP BY and HAVING.
- Nested Queries: Queries within a query (IN, EXISTS, ALL, ANY).`,
              examples: [
                "```sql\nSELECT dept_name, AVG(salary) \nFROM instructor \nGROUP BY dept_name \nHAVING AVG(salary) > 80000;\n```"
              ]
            },
            {
              id: "u3-c2-t2",
              title: "Triggers",
              content: `A trigger is a procedural code that is automatically executed in response to certain events on a particular table or view in a database.

Triggers are used to maintain integrity constraints that cannot be enforced via standard table constraints (like CHECK or UNIQUE).

Components of a Trigger:
1. Event: INSERT, UPDATE, or DELETE.
2. Condition (Optional): A WHEN clause that restricts the trigger execution.
3. Action: The procedural code to execute (e.g., PL/SQL block).

Triggers can fire BEFORE or AFTER the event.`,
              examples: [
                "```sql\nCREATE TRIGGER check_salary_before_insert\nBEFORE INSERT ON instructor\nFOR EACH ROW\nBEGIN\n  IF :NEW.salary < 30000 THEN\n    SET :NEW.salary = 30000;\n  END IF;\nEND;\n```"
              ]
            }
          ],
          mcqs: [
            {
              question: "The HAVING clause in SQL is used in conjunction with which other clause?",
              options: ["WHERE", "ORDER BY", "GROUP BY", "JOIN"],
              correctAnswer: "GROUP BY",
              explanation: "HAVING applies conditions to groups formed by the GROUP BY clause."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the difference between WHERE and HAVING?",
              answer: "WHERE filters rows before grouping, while HAVING filters groups after the GROUP BY operation has been performed."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Write an SQL query to find the second highest salary from an Employee table.",
              marks: 4
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      unitNumber: 4,
      title: "Schema Refinement and Normalization",
      description: "Functional Dependencies, 1NF, 2NF, 3NF, and BCNF.",
      chapters: [
        {
          id: "u4-c1",
          title: "Normalization",
          topics: [
            {
              id: "u4-c1-t1",
              title: "Functional Dependencies",
              content: `A functional dependency (FD) X → Y implies that if two tuples agree on the attributes in set X, they must also agree on the attributes in set Y.
X functionally determines Y.

Purpose of Normalization:
To eliminate data redundancy and insertion, deletion, and update anomalies by decomposing relations.

Normal Forms:
- 1NF (First Normal Form): All attributes are atomic (no multi-valued or composite attributes).
- 2NF (Second Normal Form): In 1NF and no partial dependencies. (Every non-prime attribute is fully functionally dependent on every candidate key).
- 3NF (Third Normal Form): In 2NF and no transitive dependencies. For every non-trivial FD X → A, either X is a superkey OR A is a prime attribute.
- BCNF (Boyce-Codd Normal Form): A stricter version of 3NF. For every non-trivial FD X → A, X must be a superkey.`,
              examples: [
                "If R(A, B, C) has FDs A → B and B → C, there is a transitive dependency A → C. To convert to 3NF, decompose into R1(A, B) and R2(B, C)."
              ]
            }
          ],
          mcqs: [
            {
              question: "A relation is in BCNF if and only if for every non-trivial functional dependency X → Y:",
              options: ["Y is a prime attribute", "X is a prime attribute", "X is a superkey", "Y is a superkey"],
              correctAnswer: "X is a superkey",
              explanation: "BCNF strictly requires the determinant (X) of any non-trivial functional dependency to be a superkey."
            },
            {
              question: "Elimination of transitive dependencies is achieved in which normal form?",
              options: ["1NF", "2NF", "3NF", "BCNF"],
              correctAnswer: "3NF",
              explanation: "3NF ensures that non-prime attributes do not depend transitively on the primary key."
            }
          ],
          vivaQuestions: [
            {
              question: "What is an update anomaly?",
              answer: "An update anomaly occurs when data redundancy leads to partial updates; changing a fact in one place but forgetting to change it in another duplicate location, causing database inconsistency."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Define BCNF. How does it differ from 3NF? Prove that BCNF implies 3NF but not vice-versa.",
              marks: 8
            }
          ]
        }
      ]
    },
    {
      id: "unit-5",
      unitNumber: 5,
      title: "Transaction Processing",
      description: "ACID properties, states of transactions, and serializability.",
      chapters: [
        {
          id: "u5-c1",
          title: "Transactions and Serializability",
          topics: [
            {
              id: "u5-c1-t1",
              title: "Transaction Concepts and ACID Properties",
              content: `A transaction is a unit of program execution that accesses and possibly updates various data items.

ACID Properties:
1. Atomicity: "All or nothing". Either all operations of the transaction are reflected properly in the database, or none are. Handled by the recovery system.
2. Consistency: Execution of a transaction in isolation preserves the consistency of the database.
3. Isolation: Even though multiple transactions may execute concurrently, each transaction must be unaware of other concurrently executing transactions. Handled by the concurrency control system.
4. Durability: Once a transaction commits, its changes must persist in the database, even if there are system failures. Handled by the recovery system.

Transaction States:
Active → Partially Committed → Committed
        ↳ Failed → Aborted`,
              examples: []
            },
            {
              id: "u5-c1-t2",
              title: "Schedules and Serializability",
              content: `A Schedule is a sequence of instructions that specify the chronological order in which instructions of concurrent transactions are executed.

- Serial Schedule: A schedule where transactions are executed one after the other, with no interleaving. Always leaves the DB in a consistent state but has poor performance.
- Serializable Schedule: A concurrent schedule that is equivalent to some serial schedule.

Conflict Serializability:
Two operations conflict if they belong to different transactions, access the same data item, and at least one is a Write operation. (W-R, R-W, W-W).
A schedule is conflict serializable if it can be transformed into a serial schedule by swapping non-conflicting adjacent instructions.
Tested using a Precedence Graph (Serialization Graph). If the graph has a cycle, it is not conflict serializable.

View Serializability:
A weaker definition of serializability. Every conflict serializable schedule is view serializable, but there are view serializable schedules that are not conflict serializable (they involve blind writes).`,
              examples: [
                "Precedence Graph: Nodes are transactions. Directed edge Ti → Tj if Ti executes a conflicting operation before Tj. No cycles = conflict serializable."
              ]
            }
          ],
          mcqs: [
            {
              question: "Which ACID property ensures that a transaction is 'all or nothing'?",
              options: ["Atomicity", "Consistency", "Isolation", "Durability"],
              correctAnswer: "Atomicity",
              explanation: "Atomicity means either the entire transaction completes, or it has no effect at all."
            },
            {
              question: "If a precedence graph contains a cycle, the schedule is:",
              options: ["Conflict Serializable", "Not Conflict Serializable", "Strictly Serializable", "Recoverable"],
              correctAnswer: "Not Conflict Serializable",
              explanation: "A cycle in the precedence graph implies a circular dependency, meaning the schedule cannot be equivalent to any serial schedule."
            }
          ],
          vivaQuestions: [
            {
              question: "What is a blind write?",
              answer: "A blind write occurs when a transaction writes a value to a data item without reading its current value first. This is significant because it can lead to view-serializable schedules that are not conflict-serializable."
            }
          ],
          pyqs: [
            {
              year: 2022,
              question: "Define Conflict Serializability. How do you test for it using a precedence graph?",
              marks: 6
            }
          ]
        }
      ]
    },
    {
      id: "unit-6",
      unitNumber: 6,
      title: "Concurrency Control and Recovery",
      description: "Locking protocols, Timestamp ordering, and Crash recovery methods.",
      chapters: [
        {
          id: "u6-c1",
          title: "Concurrency Control",
          topics: [
            {
              id: "u6-c1-t1",
              title: "Lock-Based Protocols",
              content: `Concurrency control ensures isolation.

Locks:
- Shared Lock (S): Transaction can read but not write.
- Exclusive Lock (X): Transaction can both read and write.

Two-Phase Locking (2PL) Protocol:
Ensures conflict serializability. Each transaction issues lock and unlock requests in two phases:
1. Growing Phase: A transaction may obtain locks but cannot release any lock.
2. Shrinking Phase: A transaction may release locks but cannot obtain any new locks.
Note: 2PL does NOT prevent deadlocks.

Variations of 2PL:
- Strict 2PL: A transaction holds all its exclusive locks until it commits or aborts. Prevents cascading rollbacks.
- Rigorous 2PL: A transaction holds ALL locks (shared and exclusive) until it commits or aborts.`,
              examples: []
            },
            {
              id: "u6-c1-t2",
              title: "Timestamp-Based Protocols",
              content: `Each transaction is issued a unique timestamp TS(Ti) when it enters the system.
Data items have two timestamps:
- W-timestamp(Q): Largest timestamp of any transaction that executed write(Q) successfully.
- R-timestamp(Q): Largest timestamp of any transaction that executed read(Q) successfully.

Timestamp Ordering Protocol:
Ensures conflict serializability without using locks (hence no deadlocks, though starvation is possible).
Rule for read(Q):
- If TS(Ti) < W-timestamp(Q), Ti needs an old value that was overwritten. Reject read and rollback Ti.
- Otherwise, execute read and set R-timestamp(Q) to max(R-timestamp(Q), TS(Ti)).

Rule for write(Q):
- If TS(Ti) < R-timestamp(Q), value Ti is writing was needed previously. Reject and rollback.
- If TS(Ti) < W-timestamp(Q), Ti is trying to write an obsolete value. Reject and rollback.
- Otherwise, execute write and set W-timestamp(Q) to TS(Ti).

Thomas' Write Rule:
Modifies the timestamp ordering for write(Q): If TS(Ti) < W-timestamp(Q), just ignore the write (don't rollback). This allows some view-serializable schedules that are not conflict-serializable.`,
              examples: []
            }
          ],
          mcqs: [
            {
              question: "Two-Phase Locking (2PL) guarantees:",
              options: ["Freedom from deadlocks", "Conflict serializability", "Recoverability", "Freedom from starvation"],
              correctAnswer: "Conflict serializability",
              explanation: "2PL ensures schedules are conflict serializable, but it does not prevent deadlocks by itself."
            },
            {
              question: "In Strict 2PL, a transaction releases its exclusive locks:",
              options: ["During the shrinking phase", "Only after it commits or aborts", "When requested by another transaction", "Never"],
              correctAnswer: "Only after it commits or aborts",
              explanation: "Strict 2PL prevents cascading aborts by holding exclusive locks until the transaction terminates."
            }
          ],
          vivaQuestions: [
            {
              question: "What is a deadlock and how can it be handled?",
              answer: "A deadlock is a situation where a set of transactions are blocked because each is holding a resource and waiting for another resource held by another transaction in the set. Handled by deadlock prevention (e.g., wait-die, wound-wait schemes) or deadlock detection and recovery (aborting a victim transaction)."
            }
          ],
          pyqs: [
            {
              year: 2023,
              question: "Explain the Two-Phase Locking Protocol. Does it prevent deadlocks? Justify your answer.",
              marks: 8
            }
          ]
        },
        {
          id: "u6-c2",
          title: "Database Failure and Recovery",
          topics: [
            {
              id: "u6-c2-t1",
              title: "Log-Based Recovery",
              content: `To ensure atomicity and durability despite failures, the DBMS keeps a log of all modifications.

Log Records:
<Ti, start>, <Ti, X, V1, V2> (Transaction Ti modified data X from old value V1 to new value V2), <Ti, commit>, <Ti, abort>.

Deferred Database Modification:
All write operations are deferred until the transaction partially commits. No undo is needed upon failure, only redo.

Immediate Database Modification:
Write operations can be applied to the database before the transaction commits. Requires both undo (for uncommitted transactions) and redo (for committed transactions).

Checkpoints:
To reduce recovery time, the system periodically outputs a <checkpoint L> record, where L is a list of active transactions.
During recovery, the system scans backward to find the last checkpoint and only processes transactions from that point forward.

Recovery Algorithm (ARIES-style conceptually):
1. Analysis Phase: Identify active transactions at crash and dirty pages.
2. Redo Phase: Reapply all changes to bring the database to the state at the time of the crash.
3. Undo Phase: Reverse changes of transactions that did not commit.`,
              examples: []
            }
          ],
          mcqs: [
            {
              question: "Which log record is essential for the Undo operation in Immediate Database Modification?",
              options: ["New value of the data item", "Old value of the data item", "Transaction start time", "Checkpoint record"],
              correctAnswer: "Old value of the data item",
              explanation: "To undo a transaction, the system must restore the data item to its state before the transaction modified it, requiring the old value."
            }
          ],
          vivaQuestions: [
            {
              question: "What is the purpose of a checkpoint in the log?",
              answer: "Checkpoints limit the amount of log that needs to be scanned and processed during recovery from a crash, thereby significantly reducing recovery time."
            }
          ],
          pyqs: [
            {
              year: 2021,
              question: "Explain deferred and immediate database modification schemes for recovery.",
              marks: 10
            }
          ]
        }
      ]
    }
  ]
};
