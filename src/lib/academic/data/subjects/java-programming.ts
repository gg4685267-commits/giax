// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS401 — Java Programming (Semester 4).
 * A comprehensive study of Object-Oriented Programming principles using Java,
 * covering everything from basic syntax and JVM architecture to Collections, Multithreading,
 * and Java 8 features like Streams and Lambdas.
 */
export const javaProgramming: Subject = {
  id: "java",
  code: "CS401",
  name: "Java Programming",
  shortName: "Java",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-orange-600",
  description:
    "Master Object-Oriented Programming with Java. Topics include encapsulation, inheritance, polymorphism, interfaces, exception handling, multithreading, collections framework, and functional programming features.",
  tags: ["core", "programming", "lab"],
  hasLab: true,
  unitCount: 5,
  topicCount: 22,
  units: [
    {
      id: "java-u1",
      number: 1,
      title: "Introduction to Java and Basic OOP",
      weightage: 15,
      outcomes: [
        "Understand the JVM architecture and the write-once-run-anywhere philosophy.",
        "Utilize basic data types, arrays, and control structures.",
        "Apply fundamental OOP principles to create classes and objects.",
        "Differentiate between String, StringBuffer, and StringBuilder."
      ],
      chapters: [
        {
          id: "java-u1-c1",
          title: "Java Basics and Environment",
          topics: [
            {
              id: "java-u1-c1-t1",
              title: "JVM Architecture and Bytecode",
              objectives: [
                "Explain the compilation and execution process in Java.",
                "Describe the components of the JVM (Class Loader, Memory Area, Execution Engine)."
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Java is both compiled and interpreted: Source Code -> Compiler (javac) -> Bytecode (.class) -> JVM -> Machine Code.",
                "JVM Components: Classloader (loads classes), Runtime Data Areas (Method Area, Heap, Stack, PC Register, Native Method Stack), Execution Engine (JIT Compiler, Interpreter, Garbage Collector).",
                "Bytecode provides platform independence ('Write Once, Run Anywhere')."
              ],
              commonMistakes: [
                "Confusing JDK, JRE, and JVM. (JDK = JRE + Development Tools; JRE = JVM + Library Classes).",
                "Thinking Java is 100% platform-independent natively; the JVM is platform-dependent, bytecode is independent."
              ],
              examTips: [
                "Draw the JVM architecture diagram in subjective exams.",
                "Always mention JIT (Just-In-Time) compiler when discussing execution speed."
              ]
            },
            {
              id: "java-u1-c1-t2",
              title: "Data Types, Variables, and Operators",
              objectives: [
                "Identify and use primitive and non-primitive data types.",
                "Apply various operators and understand operator precedence."
              ],
              prerequisites: ["java-u1-c1-t1"],
              difficulty: 1,
              importance: 2,
              estMinutes: 30,
              notes: [
                "Primitives: byte (1), short (2), int (4), long (8), float (4), double (8), char (2), boolean (1 bit).",
                "Java uses Unicode for char (2 bytes) unlike C/C++ which uses ASCII (1 byte).",
                "Operators: Arithmetic, Relational, Logical, Bitwise, Assignment, Ternary (?:).",
                "Type Casting: Implicit (Widening, e.g., int -> long) and Explicit (Narrowing, e.g., long -> int)."
              ],
              commonMistakes: [
                "Forgetting the 'f' or 'F' suffix for float literals (e.g., float f = 3.14f;).",
                "Comparing objects using '==' instead of '.equals()'."
              ],
              examTips: [
                "Expect objective questions on type casting and default values of instance variables."
              ]
            }
          ]
        },
        {
          id: "java-u1-c2",
          title: "Classes and Objects",
          topics: [
            {
              id: "java-u1-c2-t1",
              title: "Class Definition & Object Creation",
              objectives: [
                "Define a class with state (fields) and behavior (methods).",
                "Instantiate objects using the 'new' keyword."
              ],
              prerequisites: ["java-u1-c1-t2"],
              difficulty: 2,
              importance: 3,
              estMinutes: 40,
              notes: [
                "Class: A blueprint/template. Object: An instance of a class.",
                "Memory allocation for objects happens on the Heap.",
                "Access modifiers (public, private, protected, default) control visibility.",
                "Encapsulation is achieved by making fields private and providing public getters/setters."
              ],
              commonMistakes: [
                "Forgetting to initialize an object using 'new' before accessing its members (leads to NullPointerException)."
              ],
              examTips: [
                "Be ready to write a basic POJO (Plain Old Java Object) class in exams."
              ]
            },
            {
              id: "java-u1-c2-t2",
              title: "Constructors and 'this' keyword",
              objectives: [
                "Write default and parameterized constructors.",
                "Use the 'this' keyword to resolve shadowing and invoke other constructors."
              ],
              prerequisites: ["java-u1-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Constructors have the same name as the class and no return type.",
                "Default constructor is provided by the compiler only if no other constructors are defined.",
                "Constructor Overloading allows multiple ways to initialize an object.",
                "'this' refers to the current object instance.",
                "'this()' can be used to call another constructor in the same class (must be the first statement)."
              ],
              commonMistakes: [
                "Adding a return type (like void) to a constructor, which turns it into a regular method.",
                "Calling 'this()' not as the first statement in a constructor."
              ],
              examTips: [
                "Questions often test if you know when the default constructor is created."
              ]
            },
            {
              id: "java-u1-c2-t3",
              title: "static and final keywords",
              objectives: [
                "Understand class-level (static) vs instance-level variables/methods.",
                "Use 'final' to define constants, prevent method overriding, and prevent inheritance."
              ],
              prerequisites: ["java-u1-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 50,
              notes: [
                "'static': Belongs to the class, not instances. Loaded when the class is loaded.",
                "Static blocks are executed once when the class is loaded.",
                "Static methods cannot access non-static members directly or use 'this'/'super'.",
                "'final' variable: value cannot be changed (constant).",
                "'final' method: cannot be overridden.",
                "'final' class: cannot be inherited (e.g., String class)."
              ],
              commonMistakes: [
                "Trying to access non-static variables directly from the static main() method.",
                "Attempting to reassign a final variable."
              ],
              examTips: [
                "Explain static block execution order compared to constructors.",
                "Know the three usages of the 'final' keyword perfectly."
              ]
            }
          ]
        },
        {
          id: "java-u1-c3",
          title: "Arrays and Strings",
          topics: [
            {
              id: "java-u1-c3-t1",
              title: "1D, 2D Arrays and Jagged Arrays",
              objectives: [
                "Declare, instantiate, and initialize arrays.",
                "Work with multi-dimensional arrays, including jagged arrays."
              ],
              prerequisites: ["java-u1-c1-t2"],
              difficulty: 2,
              importance: 3,
              estMinutes: 40,
              notes: [
                "Arrays in Java are objects, created dynamically on the heap.",
                "Length of an array is accessed via the '.length' property (not a method).",
                "Jagged Arrays: A 2D array where each row can have a different number of columns (e.g., int[][] arr = new int[3][]; arr[0] = new int[2]; arr[1] = new int[5];)."
              ],
              commonMistakes: [
                "Accessing arr.length() instead of arr.length.",
                "ArrayIndexOutOfBoundsException when iterating up to arr.length instead of arr.length - 1."
              ],
              examTips: [
                "Practice writing syntax for jagged arrays, it's a common short-answer question."
              ]
            },
            {
              id: "java-u1-c3-t2",
              title: "String, StringBuffer, and StringBuilder",
              objectives: [
                "Explain the immutability of the String class.",
                "Understand String Constant Pool (SCP).",
                "Differentiate between String, StringBuffer, and StringBuilder."
              ],
              prerequisites: ["java-u1-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 50,
              notes: [
                "String is immutable; every modification creates a new object.",
                "String Constant Pool (SCP) optimizes memory by sharing string literals.",
                "StringBuffer: Mutable, synchronized (thread-safe), slower.",
                "StringBuilder: Mutable, non-synchronized (not thread-safe), faster (introduced in Java 5).",
                "Use '==' for reference comparison, '.equals()' for content comparison."
              ],
              commonMistakes: [
                "Using '==' to compare string values instead of .equals().",
                "Using String for heavy concatenation operations in loops instead of StringBuilder."
              ],
              examTips: [
                "String vs StringBuffer vs StringBuilder is a guaranteed question in vivas and theory exams.",
                "Draw the heap and SCP diagram to explain how String s = new String('abc') creates objects."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "java-u2",
      number: 2,
      title: "Inheritance, Polymorphism and Packages",
      weightage: 20,
      outcomes: [
        "Implement code reusability using inheritance.",
        "Demonstrate runtime polymorphism via method overriding.",
        "Design abstract classes and interfaces.",
        "Organize classes into packages and control access using access modifiers."
      ],
      chapters: [
        {
          id: "java-u2-c1",
          title: "Inheritance and Polymorphism",
          topics: [
            {
              id: "java-u2-c1-t1",
              title: "Types of Inheritance and 'super'",
              objectives: [
                "Implement Single, Multilevel, and Hierarchical inheritance.",
                "Understand why Multiple inheritance (via classes) is not supported in Java.",
                "Use the 'super' keyword for accessing parent class members and constructors."
              ],
              prerequisites: ["java-u1-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 50,
              notes: [
                "Inheritance represents an IS-A relationship using the 'extends' keyword.",
                "Java does not support multiple inheritance with classes to avoid the Diamond Problem.",
                "'super' refers to the immediate parent class instance object.",
                "'super()' is used to call a parent class constructor and must be the first statement in a child constructor.",
                "If 'super()' is not explicitly written, compiler inserts a no-arg 'super()' call implicitly."
              ],
              commonMistakes: [
                "Placing 'super()' on the second line of a constructor.",
                "Trying to inherit a final class."
              ],
              examTips: [
                "Explain the Diamond Problem if asked why Java doesn't support multiple class inheritance."
              ]
            },
            {
              id: "java-u2-c1-t2",
              title: "Method Overloading and Overriding",
              objectives: [
                "Differentiate between compile-time and runtime polymorphism.",
                "Implement method overriding and understand the rules (access modifiers, exceptions)."
              ],
              prerequisites: ["java-u2-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Overloading (Compile-time Polymorphism): Same method name, different parameters in the same class.",
                "Overriding (Runtime Polymorphism): Same method signature in a child class.",
                "Dynamic Method Dispatch: The overridden method called is determined by the object type at runtime, not the reference type.",
                "Rules for Overriding: Cannot reduce the visibility of the inherited method; return type must be same or a covariant type."
              ],
              commonMistakes: [
                "Thinking you can overload by only changing the return type.",
                "Reducing the visibility of an overridden method (e.g., parent method is public, child makes it protected)."
              ],
              examTips: [
                "Always use the @Override annotation to catch signature mismatches at compile time.",
                "Write a code snippet showing Dynamic Method Dispatch (Parent p = new Child(); p.show();)."
              ]
            },
            {
              id: "java-u2-c1-t3",
              title: "Abstract Classes",
              objectives: [
                "Define abstract classes and methods.",
                "Understand when to use abstract classes over concrete classes."
              ],
              prerequisites: ["java-u2-c1-t2"],
              difficulty: 3,
              importance: 3,
              estMinutes: 40,
              notes: [
                "Abstract class cannot be instantiated.",
                "Can have both abstract methods (without body) and concrete methods.",
                "If a class has at least one abstract method, the class must be declared abstract.",
                "A child class must implement all abstract methods of its parent or be declared abstract itself."
              ],
              commonMistakes: [
                "Attempting to create an object of an abstract class using 'new'.",
                "Declaring an abstract method as private or final (abstract methods must be overridden, private/final prevents this)."
              ],
              examTips: [
                "Compare Abstract classes vs Interfaces (a very common question)."
              ]
            }
          ]
        },
        {
          id: "java-u2-c2",
          title: "Interfaces and Packages",
          topics: [
            {
              id: "java-u2-c2-t1",
              title: "Interfaces and Default Methods",
              objectives: [
                "Declare and implement interfaces.",
                "Achieve multiple inheritance using interfaces.",
                "Understand default and static methods in interfaces (Java 8+)."
              ],
              prerequisites: ["java-u2-c1-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 50,
              notes: [
                "Interface is a blueprint of a class containing static constants and abstract methods.",
                "A class 'implements' an interface. An interface 'extends' another interface.",
                "By default, all fields are public, static, and final. All methods are public and abstract.",
                "Java 8 introduced 'default' and 'static' methods in interfaces to allow backward compatibility."
              ],
              commonMistakes: [
                "Forgetting to make implemented methods 'public' in the class.",
                "Trying to instantiate an interface directly."
              ],
              examTips: [
                "Know the difference between abstract class and interface, especially regarding constructors and state.",
                "Explain how Java 8 default methods resolve the multiple inheritance problem (by forcing override if collisions occur)."
              ]
            },
            {
              id: "java-u2-c2-t2",
              title: "Packages and Access Modifiers",
              objectives: [
                "Create user-defined packages.",
                "Understand the scope of public, protected, default, and private access modifiers."
              ],
              prerequisites: ["java-u1-c2-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 30,
              notes: [
                "Packages group related classes to avoid name clashes and provide access protection.",
                "The 'package' statement must be the first non-comment line in the source file.",
                "Access Modifiers Scope:",
                "- private: within the class only.",
                "- default (no modifier): within the package.",
                "- protected: within package + subclasses outside package.",
                "- public: everywhere."
              ],
              commonMistakes: [
                "Assuming 'protected' means visible only to subclasses (it also means visible to the entire package)."
              ],
              examTips: [
                "Draw the visibility matrix for access modifiers (Class, Package, Subclass, Global)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "java-u3",
      number: 3,
      title: "Exception Handling and Multithreading",
      weightage: 20,
      outcomes: [
        "Gracefully handle runtime errors using try-catch-finally.",
        "Create and throw custom exceptions.",
        "Implement multithreaded programs and understand the thread lifecycle.",
        "Solve thread interference issues using synchronization."
      ],
      chapters: [
        {
          id: "java-u3-c1",
          title: "Exception Handling",
          topics: [
            {
              id: "java-u3-c1-t1",
              title: "Exception Hierarchy and try-catch-finally",
              objectives: [
                "Understand the difference between Checked and Unchecked Exceptions and Errors.",
                "Write robust code using try, catch, and finally blocks."
              ],
              prerequisites: ["java-u2-c1-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Throwable is the root class, having subclasses Error (e.g., OutOfMemoryError) and Exception.",
                "Exceptions are split into Checked (checked at compile-time, e.g., IOException) and Unchecked/Runtime (checked at runtime, e.g., NullPointerException).",
                "try block encloses risky code. catch handles the exception. finally executes regardless of exception occurrence.",
                "finally block is used for resource cleanup."
              ],
              commonMistakes: [
                "Placing catch blocks in the wrong order (subclass exceptions must be caught before superclass).",
                "Thinking finally block won't execute if there's a return statement in the try block (it will)."
              ],
              examTips: [
                "Be clear on Checked vs Unchecked exceptions with examples.",
                "Mention System.exit(0) as the only way to prevent a finally block from executing."
              ]
            },
            {
              id: "java-u3-c1-t2",
              title: "throw, throws, and Custom Exceptions",
              objectives: [
                "Use 'throw' to explicitly throw an exception.",
                "Use 'throws' in a method signature to declare exceptions.",
                "Create user-defined exception classes."
              ],
              prerequisites: ["java-u3-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 45,
              notes: [
                "'throw': used to manually throw an exception object within a method.",
                "'throws': used in the method signature to delegate exception handling to the caller.",
                "Custom Exceptions are created by extending Exception (for Checked) or RuntimeException (for Unchecked).",
                "Call the superclass constructor (super(message)) in the custom exception."
              ],
              commonMistakes: [
                "Confusing throw (action inside method) with throws (declaration in signature).",
                "Forgetting to handle or declare a checked exception thrown by a method."
              ],
              examTips: [
                "Write a short snippet showing a custom InvalidAgeException and how to throw it."
              ]
            }
          ]
        },
        {
          id: "java-u3-c2",
          title: "Multithreading",
          topics: [
            {
              id: "java-u3-c2-t1",
              title: "Thread Creation and Lifecycle",
              objectives: [
                "Create threads by extending Thread class or implementing Runnable interface.",
                "Understand the states in a thread's lifecycle."
              ],
              prerequisites: ["java-u2-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 50,
              notes: [
                "Lifecycle States: New, Runnable, Running, Blocked/Waiting, Terminated.",
                "Two ways to create a thread: 1) extend Thread, 2) implement Runnable.",
                "Implementing Runnable is preferred because Java doesn't support multiple class inheritance (you can still extend another class).",
                "Call t.start() to begin execution; calling t.run() directly executes synchronously on the main thread."
              ],
              commonMistakes: [
                "Calling run() instead of start().",
                "Trying to restart a thread that has already completed (throws IllegalThreadStateException)."
              ],
              examTips: [
                "Draw the thread lifecycle diagram clearly.",
                "Explain why Runnable is better than extending Thread."
              ]
            },
            {
              id: "java-u3-c2-t2",
              title: "Thread Synchronization and IPC",
              objectives: [
                "Solve race conditions using synchronized methods/blocks.",
                "Implement Inter-Thread Communication using wait(), notify(), and notifyAll()."
              ],
              prerequisites: ["java-u3-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Race Condition: When multiple threads access shared resources concurrently, causing inconsistent data.",
                "Synchronization ensures only one thread executes a critical section at a time using object locks (monitors).",
                "Synchronized block provides finer granularity than synchronized methods.",
                "wait(), notify(), notifyAll() must be called from within a synchronized context.",
                "wait() releases the lock; sleep() does not release the lock."
              ],
              commonMistakes: [
                "Calling wait()/notify() outside of a synchronized block (throws IllegalMonitorStateException).",
                "Confusing sleep() and wait()."
              ],
              examTips: [
                "Producer-Consumer problem using wait() and notify() is a classic exam question.",
                "Explain the difference between wait() and sleep()."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "java-u4",
      number: 4,
      title: "Collections Framework and I/O Streams",
      weightage: 25,
      outcomes: [
        "Select and use appropriate Collection interfaces (List, Set, Map).",
        "Sort objects using Comparable and Comparator.",
        "Perform file reading and writing using I/O streams.",
        "Serialize and deserialize Java objects."
      ],
      chapters: [
        {
          id: "java-u4-c1",
          title: "Collections Framework",
          topics: [
            {
              id: "java-u4-c1-t1",
              title: "List, Set, and Map Interfaces",
              objectives: [
                "Understand the Collection hierarchy.",
                "Differentiate between List, Set, and Map implementations."
              ],
              prerequisites: ["java-u1-c3-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "List: Ordered, allows duplicates. Implementations: ArrayList (dynamic array), LinkedList (doubly linked list), Vector.",
                "Set: Unordered, no duplicates. Implementations: HashSet (hashing), LinkedHashSet (insertion order), TreeSet (sorted).",
                "Map: Key-Value pairs, unique keys. Implementations: HashMap, LinkedHashMap, TreeMap.",
                "Generics <> provide type safety at compile time."
              ],
              commonMistakes: [
                "Using == instead of .equals() for keys in a Map.",
                "Forgetting to override hashCode() when overriding equals() for objects used in HashSets or HashMaps."
              ],
              examTips: [
                "ArrayList vs LinkedList and HashMap vs HashTable are very common questions.",
                "Draw the Collections hierarchy diagram."
              ]
            },
            {
              id: "java-u4-c1-t2",
              title: "Comparable vs Comparator and Iterators",
              objectives: [
                "Sort collections of custom objects.",
                "Iterate over collections safely."
              ],
              prerequisites: ["java-u4-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Comparable (java.lang): Single sorting sequence. Override compareTo(Object obj). Modifies the original class.",
                "Comparator (java.util): Multiple sorting sequences. Override compare(Object obj1, Object obj2). Separate class or lambda.",
                "Iterator: Universal cursor for Collections. allows removal during iteration safely.",
                "ConcurrentModificationException occurs if a collection is modified structurally while iterating without using Iterator's own methods."
              ],
              commonMistakes: [
                "Modifying a List (e.g., list.remove()) inside a for-each loop.",
                "Confusing the package or method name for Comparable vs Comparator."
              ],
              examTips: [
                "Write code to sort a List of Student objects by marks using a Comparator."
              ]
            }
          ]
        },
        {
          id: "java-u4-c2",
          title: "File I/O and Serialization",
          topics: [
            {
              id: "java-u4-c2-t1",
              title: "Byte and Character Streams",
              objectives: [
                "Understand the difference between Byte Streams and Character Streams.",
                "Read from and write to files."
              ],
              prerequisites: ["java-u3-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Byte Streams (1 byte at a time): InputStream / OutputStream (e.g., FileInputStream). Used for binary data (images, audio).",
                "Character Streams (2 bytes at a time): Reader / Writer (e.g., FileReader, BufferedReader). Used for text data to handle Unicode properly.",
                "BufferedReader/BufferedWriter provide efficient I/O by buffering data."
              ],
              commonMistakes: [
                "Forgetting to close resources, leading to memory leaks or locked files. (Solution: Use try-with-resources).",
                "Using Byte Streams for text files containing non-ASCII characters."
              ],
              examTips: [
                "Write a snippet copying content from one file to another using BufferedReader and BufferedWriter."
              ]
            },
            {
              id: "java-u4-c2-t2",
              title: "Object Serialization",
              objectives: [
                "Persist Java objects to a file and retrieve them.",
                "Understand the use of the 'transient' keyword."
              ],
              prerequisites: ["java-u4-c2-t1"],
              difficulty: 3,
              importance: 3,
              estMinutes: 35,
              notes: [
                "Serialization: Converting an object's state to a byte stream (ObjectOutputStream).",
                "Deserialization: Reconstructing an object from a byte stream (ObjectInputStream).",
                "Class must implement the java.io.Serializable marker interface.",
                "'transient' keyword prevents a variable from being serialized (e.g., passwords)."
              ],
              commonMistakes: [
                "Forgetting to implement Serializable, causing NotSerializableException.",
                "Assuming static variables are serialized (they belong to the class, not the object)."
              ],
              examTips: [
                "Explain the role of the Serializable interface (it is a marker interface with no methods)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "java-u5",
      number: 5,
      title: "Advanced Java (Java 8+)",
      weightage: 20,
      outcomes: [
        "Adopt functional programming concepts introduced in Java 8.",
        "Write concise code using Lambda Expressions.",
        "Process data collections efficiently using the Streams API."
      ],
      chapters: [
        {
          id: "java-u5-c1",
          title: "Functional Programming in Java",
          topics: [
            {
              id: "java-u5-c1-t1",
              title: "Lambda Expressions and Functional Interfaces",
              objectives: [
                "Understand and create Functional Interfaces.",
                "Replace anonymous inner classes with Lambda Expressions."
              ],
              prerequisites: ["java-u2-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 50,
              notes: [
                "Functional Interface: An interface with exactly one abstract method (annotated with @FunctionalInterface).",
                "Built-in Functional Interfaces: Predicate, Function, Consumer, Supplier.",
                "Lambda Expression: An anonymous function used to implement a functional interface concisely. Syntax: (parameters) -> { body }."
              ],
              commonMistakes: [
                "Trying to use a lambda for an interface with more than one abstract method."
              ],
              examTips: [
                "Show the 'before Java 8' (anonymous class) and 'after Java 8' (lambda) way of creating a Thread using Runnable."
              ]
            },
            {
              id: "java-u5-c1-t2",
              title: "Streams API",
              objectives: [
                "Process collections of objects in a functional style.",
                "Distinguish between Intermediate and Terminal operations."
              ],
              prerequisites: ["java-u5-c1-t1", "java-u4-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 55,
              notes: [
                "Streams are not data structures; they take input from Collections, Arrays, etc., and process it.",
                "Streams do not modify the underlying data structure.",
                "Intermediate Operations (lazy, return Stream): filter(), map(), sorted().",
                "Terminal Operations (trigger processing, return result): collect(), forEach(), reduce(), count()."
              ],
              commonMistakes: [
                "Forgetting that Streams are single-use; you cannot reuse a stream after a terminal operation.",
                "Confusing Collections (data storage) with Streams (data computation)."
              ],
              examTips: [
                "Write a stream pipeline to filter a list of strings by length and collect the result into a new List."
              ]
            }
          ]
        }
      ]
    },
  ],
  formulas: [
    {
      id: "f-java-1",
      title: "Thread Priority Range",
      expression: "MIN_PRIORITY (1) <= NORM_PRIORITY (5) <= MAX_PRIORITY (10)",
      description: "Range of valid thread priorities in Java.",
      unitNumber: 3,
      tags: ["multithreading"]
    },
    {
      id: "f-java-2",
      title: "HashMap Default Initial Capacity",
      expression: "Capacity = 16, Load Factor = 0.75",
      description: "Default parameters when a HashMap is created. It resizes when elements exceed Capacity * Load Factor (i.e., 12).",
      unitNumber: 4,
      tags: ["collections"]
    }
  ],
  codeSnippets: [
    {
      id: "c-java-1",
      title: "Singleton Class Implementation",
      language: "java",
      topicId: "java-u1-c2-t3",
      code: `public class Singleton {
    // Private static instance
    private static Singleton instance;

    // Private constructor prevents instantiation
    private Singleton() {}

    // Public static method to get instance
    public static Singleton getInstance() {
        if (instance == null) {
            instance = new Singleton();
        }
        return instance;
    }
}`,
      explanation: "A standard implementation of the Singleton design pattern, ensuring only one instance of the class can be created."
    },
    {
      id: "c-java-2",
      title: "Dynamic Method Dispatch",
      language: "java",
      topicId: "java-u2-c1-t2",
      code: `class Animal {
    void makeSound() {
        System.out.println("Animal sound");
    }
}
class Dog extends Animal {
    @Override
    void makeSound() {
        System.out.println("Bark");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal myAnimal = new Dog(); // Upcasting
        myAnimal.makeSound(); // Outputs "Bark" at runtime
    }
}`,
      explanation: "Demonstrates runtime polymorphism. The method called is determined by the actual object type (Dog) on the heap, not the reference type (Animal)."
    },
    {
      id: "c-java-3",
      title: "Producer-Consumer with wait/notify",
      language: "java",
      topicId: "java-u3-c2-t2",
      code: `class SharedResource {
    private int data;
    private boolean available = false;

    public synchronized void produce(int value) throws InterruptedException {
        while (available) wait(); // Wait if data is already there
        data = value;
        available = true;
        System.out.println("Produced: " + value);
        notify(); // Wake up consumer
    }

    public synchronized void consume() throws InterruptedException {
        while (!available) wait(); // Wait if no data available
        System.out.println("Consumed: " + data);
        available = false;
        notify(); // Wake up producer
    }
}`,
      explanation: "A classic example of Inter-Thread Communication. 'wait()' releases the lock and pauses the thread until 'notify()' is called by another thread."
    },
    {
      id: "c-java-4",
      title: "Sorting a List of Objects using Comparator",
      language: "java",
      topicId: "java-u4-c1-t2",
      code: `import java.util.*;

class Student {
    String name;
    int marks;
    Student(String name, int marks) { this.name = name; this.marks = marks; }
    public String toString() { return name + ": " + marks; }
}

public class Main {
    public static void main(String[] args) {
        List<Student> list = new ArrayList<>();
        list.add(new Student("Alice", 85));
        list.add(new Student("Bob", 95));

        // Sort by marks descending using Lambda expression
        list.sort((s1, s2) -> Integer.compare(s2.marks, s1.marks));
        System.out.println(list);
    }
}`,
      explanation: "Using the sort method with a lambda expression that acts as a Comparator, avoiding the need for an anonymous inner class."
    },
    {
      id: "c-java-5",
      title: "Filtering and Mapping using Streams API",
      language: "java",
      topicId: "java-u5-c1-t2",
      code: `import java.util.*;
import java.util.stream.Collectors;

public class StreamsExample {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("John", "Jane", "Adam", "Eve", "Alexander");

        List<String> longNames = names.stream()
            .filter(name -> name.length() > 4) // Intermediate operation
            .map(String::toUpperCase)          // Intermediate operation
            .collect(Collectors.toList());     // Terminal operation

        System.out.println(longNames); // Outputs: [ALEXANDER]
    }
}`,
      explanation: "Creates a stream from a list, filters elements by length, transforms them to uppercase, and collects them into a new list."
    }
  ],
  pyqs: [
    {
      id: "pyq-java-1",
      question: "Explain the architecture of JVM. How does Java achieve platform independence?",
      years: [2019, 2021, 2023],
      marks: 10,
      unitNumber: 1,
      topicId: "java-u1-c1-t1",
      important: true,
      hint: "Draw JVM components: Classloader, Memory Areas, Execution Engine. Mention bytecode and JIT compiler."
    },
    {
      id: "pyq-java-2",
      question: "Differentiate between String, StringBuffer, and StringBuilder with examples.",
      years: [2018, 2020, 2022],
      marks: 5,
      unitNumber: 1,
      topicId: "java-u1-c3-t2",
      important: true,
      hint: "Focus on Immutability and Thread-safety (Synchronization)."
    },
    {
      id: "pyq-java-3",
      question: "Why doesn't Java support multiple inheritance using classes? How can it be achieved?",
      years: [2019, 2022],
      marks: 5,
      unitNumber: 2,
      topicId: "java-u2-c2-t1",
      important: true,
      hint: "Explain the Diamond Problem. The solution is using Interfaces."
    },
    {
      id: "pyq-java-4",
      question: "What is Exception Handling? Explain the difference between throw and throws keyword.",
      years: [2017, 2021, 2023],
      marks: 7,
      unitNumber: 3,
      topicId: "java-u3-c1-t2",
      important: true,
      hint: "throw is used inside a method body to throw an object; throws is used in the signature to declare exception types."
    },
    {
      id: "pyq-java-5",
      question: "Write a program to demonstrate the Producer-Consumer problem using wait() and notify().",
      years: [2018, 2020, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "java-u3-c2-t2",
      important: true,
      hint: "Create a shared object with boolean flag, synchronized produce() and consume() methods."
    },
    {
      id: "pyq-java-6",
      question: "Explain the Collections Framework hierarchy. Differentiate between ArrayList and LinkedList.",
      years: [2019, 2021, 2022],
      marks: 10,
      unitNumber: 4,
      topicId: "java-u4-c1-t1",
      important: true,
      hint: "ArrayList uses dynamic array (fast random access). LinkedList uses doubly linked list (fast insertions/deletions)."
    },
    {
      id: "pyq-java-7",
      question: "What is a Functional Interface? Explain Lambda Expressions with a suitable example.",
      years: [2020, 2022, 2023],
      marks: 8,
      unitNumber: 5,
      topicId: "java-u5-c1-t1",
      important: true,
      hint: "Interface with exactly one abstract method. Syntax: () -> { }."
    }
  ],
  quizBank: [
    {
      id: "qz-java-1",
      question: "Which memory area in JVM stores the compiled class structure and static variables?",
      options: ["Heap Area", "Stack Area", "Method Area", "PC Register"],
      answerIndex: 2,
      explanation: "The Method Area stores per-class structures like runtime constant pool, field and method data, and static variables.",
      topicId: "java-u1-c1-t1",
      difficulty: 3
    },
    {
      id: "qz-java-2",
      question: "What happens if you try to modify a variable declared with the 'final' keyword?",
      options: [
        "It compiles normally but throws a RuntimeException.",
        "It causes a compilation error.",
        "The modification is ignored silently.",
        "The program executes but the value remains unchanged."
      ],
      answerIndex: 1,
      explanation: "A final variable's value cannot be reassigned; doing so causes a compile-time error.",
      topicId: "java-u1-c2-t3",
      difficulty: 1
    },
    {
      id: "qz-java-3",
      question: "Which of the following is true about a constructor?",
      options: [
        "It must have a void return type.",
        "It can be declared as static.",
        "It is called automatically when an object is instantiated.",
        "It can be overridden in a subclass."
      ],
      answerIndex: 2,
      explanation: "Constructors do not have a return type, cannot be static, cannot be overridden (only overloaded), and are invoked upon object creation.",
      topicId: "java-u1-c2-t2",
      difficulty: 2
    },
    {
      id: "qz-java-4",
      question: "In Dynamic Method Dispatch, the method call is resolved at:",
      options: ["Compile time", "Run time", "Load time", "Link time"],
      answerIndex: 1,
      explanation: "Dynamic method dispatch is a mechanism by which a call to an overridden method is resolved at runtime based on the actual object type.",
      topicId: "java-u2-c1-t2",
      difficulty: 2
    },
    {
      id: "qz-java-5",
      question: "Which keyword is used to explicitly throw an exception?",
      options: ["catch", "try", "throw", "throws"],
      answerIndex: 2,
      explanation: "The 'throw' keyword is used inside a block to actually throw an Exception object.",
      topicId: "java-u3-c1-t2",
      difficulty: 1
    },
    {
      id: "qz-java-6",
      question: "What is the correct way to start a new Thread in Java?",
      options: [
        "Thread.run()",
        "new Thread().run()",
        "Thread t = new Thread(); t.start();",
        "Thread t = new Thread(); t.execute();"
      ],
      answerIndex: 2,
      explanation: "You must call the start() method on a Thread object to spawn a new thread of execution; calling run() directly executes on the current thread.",
      topicId: "java-u3-c2-t1",
      difficulty: 2
    },
    {
      id: "qz-java-7",
      question: "Which Collection class maintains elements in a sorted order?",
      options: ["HashSet", "LinkedHashSet", "TreeSet", "ArrayList"],
      answerIndex: 2,
      explanation: "TreeSet implements NavigableSet and stores elements in their natural sorted order or by a provided Comparator.",
      topicId: "java-u4-c1-t1",
      difficulty: 2
    },
    {
      id: "qz-java-8",
      question: "What is the primary purpose of the Streams API introduced in Java 8?",
      options: [
        "To read/write files faster.",
        "To perform functional-style operations on collections of elements.",
        "To replace the Thread class.",
        "To handle GUI events."
      ],
      answerIndex: 1,
      explanation: "The Streams API (java.util.stream) allows for declarative, functional-style processing of collections.",
      topicId: "java-u5-c1-t2",
      difficulty: 3
    }
  ],
  flashcards: [
    {
      id: "fc-java-1",
      front: "What is a JVM?",
      back: "Java Virtual Machine. An abstract machine that executes Java bytecode, providing the 'write once, run anywhere' capability.",
      topicId: "java-u1-c1-t1"
    },
    {
      id: "fc-java-2",
      front: "String vs StringBuilder?",
      back: "String is immutable (cannot be changed once created). StringBuilder is mutable and not synchronized (faster for concatenation).",
      topicId: "java-u1-c3-t2"
    },
    {
      id: "fc-java-3",
      front: "What is Method Overriding?",
      back: "When a child class provides a specific implementation of a method that is already provided by its parent class. Used for runtime polymorphism.",
      topicId: "java-u2-c1-t2"
    },
    {
      id: "fc-java-4",
      front: "Checked vs Unchecked Exceptions",
      back: "Checked exceptions are checked by the compiler at compile-time (e.g., IOException). Unchecked exceptions occur at runtime (e.g., NullPointerException).",
      topicId: "java-u3-c1-t1"
    },
    {
      id: "fc-java-5",
      front: "Purpose of the 'finally' block",
      back: "A block of code that executes always, regardless of whether an exception occurred or was handled. Used for resource cleanup (closing files, DB connections).",
      topicId: "java-u3-c1-t1"
    },
    {
      id: "fc-java-6",
      front: "Runnable Interface vs Thread Class",
      back: "Implementing Runnable is preferred because Java only allows extending one class, leaving room to extend another class if needed.",
      topicId: "java-u3-c2-t1"
    },
    {
      id: "fc-java-7",
      front: "List vs Set",
      back: "List is an ordered collection that allows duplicates. Set is an unordered collection that does not allow duplicates.",
      topicId: "java-u4-c1-t1"
    },
    {
      id: "fc-java-8",
      front: "What is a Functional Interface?",
      back: "An interface containing exactly one abstract method. It can have multiple default or static methods.",
      topicId: "java-u5-c1-t1"
    }
  ],
  labs: [
    {
      id: "lab-java-1",
      title: "Basic OOP Concepts and Arrays",
      objective: "Create a Student Management System using classes, constructors, and arrays.",
      tasks: [
        "Create a Student class with fields: id, name, and marks array.",
        "Implement a parameterized constructor.",
        "Add methods to calculate total marks and average.",
        "In the Main class, create an array of Student objects, initialize them, and display their details."
      ],
      difficulty: 2,
      estMinutes: 60,
      vivaFollowUps: [
        "How is memory allocated for an array of objects in Java?",
        "What happens if you don't instantiate the objects inside the array?"
      ]
    },
    {
      id: "lab-java-2",
      title: "Inheritance and Interfaces",
      objective: "Design a Payroll System demonstrating abstract classes and interfaces.",
      tasks: [
        "Create an interface 'Payable' with a method calculatePay().",
        "Create an abstract class 'Employee' implementing Payable.",
        "Create concrete subclasses 'FullTimeEmployee' and 'Contractor' overriding calculatePay().",
        "Demonstrate polymorphism by calling calculatePay() on an array of Payable references."
      ],
      difficulty: 3,
      estMinutes: 90,
      vivaFollowUps: [
        "Can we instantiate an abstract class?",
        "What is dynamic method dispatch?"
      ]
    },
    {
      id: "lab-java-3",
      title: "Multithreading and Synchronization",
      objective: "Implement a basic banking system simulating concurrent deposits and withdrawals.",
      tasks: [
        "Create an Account class with balance and synchronized methods deposit() and withdraw().",
        "Create two Thread classes: Depositor and Withdrawer.",
        "Start multiple threads accessing the same Account object simultaneously.",
        "Verify that the final balance is consistent."
      ],
      difficulty: 4,
      estMinutes: 90,
      vivaFollowUps: [
        "What is a race condition and how did synchronization solve it here?",
        "What happens if we remove the 'synchronized' keyword?"
      ]
    },
    {
      id: "lab-java-4",
      title: "Collections and File I/O",
      objective: "Read student data from a text file, sort using collections, and write to a new file.",
      tasks: [
        "Read 'students.txt' line by line using BufferedReader.",
        "Parse each line to create Student objects and store them in an ArrayList.",
        "Sort the ArrayList by marks descending using a custom Comparator.",
        "Write the sorted list to 'sorted_students.txt' using BufferedWriter."
      ],
      difficulty: 3,
      estMinutes: 120,
      vivaFollowUps: [
        "Why use ArrayList over a traditional array here?",
        "Explain the difference between Comparable and Comparator."
      ]
    }
  ],
  viva: [
    {
      id: "viva-java-1",
      question: "Is Java 100% Object-Oriented? Why or why not?",
      answer: "No, Java is not 100% object-oriented because it uses primitive data types (int, float, boolean, etc.) which are not objects, for performance reasons."
    },
    {
      id: "viva-java-2",
      question: "What is the difference between JDK, JRE, and JVM?",
      answer: "JDK (Java Development Kit) is a full toolkit for developers including compiler and tools. JRE (Java Runtime Environment) provides libraries and JVM to run applications. JVM (Java Virtual Machine) is the engine that executes the bytecode."
    },
    {
      id: "viva-java-3",
      question: "Can we override a static method?",
      answer: "No, static methods are bound to the class at compile time (static binding). You can hide them by declaring a static method with the same signature in a subclass, but it is not true overriding (dynamic binding)."
    },
    {
      id: "viva-java-4",
      question: "What is the 'super' keyword used for?",
      answer: "The 'super' keyword acts as a reference variable to the immediate parent class object. It's used to access hidden parent fields, overridden parent methods, and invoke parent class constructors (super())."
    },
    {
      id: "viva-java-5",
      question: "What happens if a try block does not throw any exception, will the finally block execute?",
      answer: "Yes, the finally block will always execute whether an exception is thrown, caught, or not thrown at all, unless System.exit() is called."
    },
    {
      id: "viva-java-6",
      question: "What is the difference between sleep() and wait()?",
      answer: "sleep() is a static method of Thread class that pauses execution without releasing the lock. wait() is an Object class method used in inter-thread communication that releases the lock."
    },
    {
      id: "viva-java-7",
      question: "Explain the internal working of a HashMap.",
      answer: "HashMap works on the principle of hashing. It stores key-value pairs in an array of nodes (buckets). It uses the hashCode() of the key to find the bucket index. If a collision occurs, it uses a LinkedList (or TreeNode in Java 8+) to store multiple entries in the same bucket. equals() is used to find the exact key during retrieval."
    },
    {
      id: "viva-java-8",
      question: "What is a Lambda Expression in Java 8?",
      answer: "It is a short block of code which takes parameters and returns a value, allowing you to pass functionality as an argument to a method (anonymous function implementation of a functional interface)."
    }
  ],
  roadmap: [
    "java-u1-c1-t1",
    "java-u1-c1-t2",
    "java-u1-c2-t1",
    "java-u1-c2-t2",
    "java-u1-c2-t3",
    "java-u1-c3-t1",
    "java-u1-c3-t2",
    "java-u2-c1-t1",
    "java-u2-c1-t2",
    "java-u2-c1-t3",
    "java-u2-c2-t1",
    "java-u2-c2-t2",
    "java-u3-c1-t1",
    "java-u3-c1-t2",
    "java-u3-c2-t1",
    "java-u3-c2-t2",
    "java-u4-c1-t1",
    "java-u4-c1-t2",
    "java-u4-c2-t1",
    "java-u4-c2-t2",
    "java-u5-c1-t1",
    "java-u5-c1-t2"
  ]
};
