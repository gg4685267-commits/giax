// @ts-nocheck
import type { Subject } from "../../types";

export const oop: Subject = {
  id: "oop",
  code: "CS302",
  name: "Object-Oriented Programming",
  shortName: "OOP",
  semester: 3,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-violet-500",
  description: "Object-oriented design and implementation in C++: classes, constructors, overloading, inheritance, virtual functions, templates, exceptions and the STL.",
  tags: ["core", "lab", "programming"],
  hasLab: true,
  unitCount: 4,
  topicCount: 12,
  units: [
    {
      id: "oop-u1",
      number: 1,
      title: "OOP Paradigm, Classes & Objects",
      weightage: 25,
      outcomes: [
        "Contrast procedural and object-oriented decomposition",
        "Design classes with proper encapsulation and construction semantics",
      ],
      chapters: [
        {
          id: "oop-u1-c1",
          title: "From Procedures to Objects",
          topics: [
            {
              id: "oop-u1-c1-t1",
              title: "OOP Concepts: Encapsulation, Abstraction, Inheritance, Polymorphism",
              knowledge: {
                officialSyllabus: "Introduction to OOP, Characteristics of OOP, Encapsulation, Abstraction, Inheritance, Polymorphism.",
                deepExplanation: "Object-Oriented Programming (OOP) shifts the focus from writing logic (functions) to creating entities (objects) that contain both state (data) and behavior (methods). Encapsulation is the bundling of data with the methods that operate on that data, creating a boundary that prevents external code from directly modifying internal state. Abstraction focuses on exposing only the necessary details while hiding the complex implementation. Inheritance allows a new class to derive properties and behaviors from an existing class, facilitating code reuse and establishing an 'is-a' relationship. Polymorphism enables a single interface to represent different underlying forms (data types or objects), typically achieved via method overriding (runtime) and method overloading (compile-time).",
                simpleExplanation: "OOP is like organizing a factory. Instead of having workers run all over the place (functions) grabbing loose tools (data), you create workstations (objects) where the tools and the workers who know how to use them are kept together.",
                advancedExplanation: "In memory, OOP abstractions translate to localized data access patterns, which can be favorable for CPU caches. Encapsulation enforces invariants and access control at the compiler level via access specifiers. Polymorphism (runtime) relies on dynamic dispatch via a vtable (virtual method table), introducing a level of indirection (pointer dereference) that carries a minor performance cost but vastly improves architectural decoupling (e.g., Dependency Inversion).",
                realWorldExamples: [
                  "A Car: The steering wheel and pedals are the Abstraction. The engine hiding under the hood is Encapsulation. An Electric Car inheriting from Car is Inheritance. Pressing the accelerator on different types of cars (gas vs electric) yielding different internal actions but the same interface is Polymorphism.",
                  "A Smartphone: You tap an app icon (Abstraction), the OS handles the memory allocation and thread scheduling (Encapsulation).",
                ],
                visualExplanationHints: [
                  "Draw a box representing an Object. Inside, show 'Data' and 'Methods'. Add a lock icon to represent Encapsulation.",
                  "Draw a hierarchy tree: 'Animal' at the top, branching to 'Dog' and 'Cat' to show Inheritance.",
                ],
                memoryTricks: [
                  "A PIE: Abstraction, Polymorphism, Inheritance, Encapsulation.",
                ],
                conceptMaps: ["OOP Paradigms -> (Encapsulation, Abstraction, Inheritance, Polymorphism) -> Objects & Classes"],
                dependencyGraph: [],
                learningObjectives: [
                  "Define the four pillars of OOP.",
                  "Differentiate between procedural and object-oriented programming.",
                  "Provide real-world and code-based examples for each pillar.",
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 80,
                revisionStrategy: "Focus on the differences between encapsulation (data hiding) and abstraction (implementation hiding). Memorize one real-world example and one code snippet for each pillar.",
                examStrategy: "Expect a 5-7 mark question asking to define the pillars with examples. Always include a tiny C++ snippet for each.",
                pyqMapping: ["oop-p1"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "What is the difference between Encapsulation and Abstraction?", a: "Encapsulation hides the data (using private/protected). Abstraction hides the complex implementation (using abstract classes/interfaces or simply public methods)." },
                  { q: "Is function overloading a type of polymorphism?", a: "Yes, it is compile-time (static) polymorphism." },
                ],
                commonMistakes: [
                  "Confusing abstraction with encapsulation.",
                  "Using Java syntax in a C++ exam.",
                ],
                typicalMisconceptions: [
                  "Thinking OOP is inherently slower than procedural programming (it depends on implementation, virtual dispatch has overhead but encapsulation does not).",
                ],
              },
              intelligence: {
                difficultyPrediction: 20,
                failureProbability: 10,
                averageStudyTime: 60,
                expectedMarks: 7,
                weightagePrediction: 10,
                topicDependency: 0,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 95,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Backend Developer", "Systems Architect"],
              },
            },
            {
              id: "oop-u1-c1-t2",
              title: "Classes, Objects & Access Specifiers",
              knowledge: {
                officialSyllabus: "Class Declaration, Object Creation, Access Specifiers (Private, Public, Protected), Data Members, Member Functions, const and this pointer.",
                deepExplanation: "A class is a blueprint, a user-defined data type containing data members and member functions. An object is a concrete instance of a class allocated in memory. Access specifiers govern visibility: 'public' allows access from anywhere, 'private' restricts access to the class itself, and 'protected' allows access within the class and its derived classes. The 'this' pointer is an implicit parameter passed to all non-static member functions, pointing to the invoking object. The 'const' qualifier on a member function guarantees it will not modify the object's logical state, enabling const objects to safely invoke it.",
                simpleExplanation: "A class is like an architectural blueprint for a house. An object is the actual house built from that blueprint. Access specifiers are like doors: public doors let anyone in, private doors are only for the family, and protected doors are for the family and close relatives (inherited classes).",
                advancedExplanation: "In C++, a class and a struct are identical save for default access (struct defaults to public, class to private). Memory for an object is laid out contiguously for data members; member functions are not stored per object but exist once in the code segment. The 'this' pointer is passed as a hidden first argument (e.g., using the __thiscall calling convention in MSVC), allowing the function to resolve which object's data to access.",
                realWorldExamples: [
                  "Class 'BankAccount' has private data 'balance'. Public methods 'deposit' and 'withdraw' act as controlled gateways to modify the balance.",
                ],
                visualExplanationHints: [
                  "Draw a Class as a UML box with 3 compartments: Name, Attributes (- for private), Methods (+ for public).",
                ],
                memoryTricks: [
                  "3 P's of Access: Public (everyone), Protected (family), Private (me only).",
                ],
                conceptMaps: ["Class -> (Objects, Access Specifiers, this pointer, const methods)"],
                dependencyGraph: ["oop-u1-c1-t1"],
                learningObjectives: [
                  "Define and implement classes and objects.",
                  "Apply access specifiers correctly to achieve encapsulation.",
                  "Utilize the 'this' pointer to resolve shadowing.",
                  "Understand and apply 'const' member functions.",
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice writing a complete class from scratch with private data, a constructor, public getters/setters, and a display method.",
                examStrategy: "Expect code-writing questions. Always ensure your class definition ends with a semicolon. Use 'this->' to resolve parameter shadowing in constructors.",
                pyqMapping: [],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the default access specifier in a C++ class?", a: "Private." },
                  { q: "Why do we need the 'this' pointer?", a: "To disambiguate member variables from local variables/parameters with the same name, and to return the current object (return *this;)." },
                ],
                commonMistakes: [
                  "Forgetting the semicolon at the end of the class declaration.",
                  "Trying to call a non-const method on a const object.",
                ],
                typicalMisconceptions: [
                  "Thinking methods take up memory inside every object instance (they don't, only data members do, plus a vptr if there are virtual functions).",
                ],
              },
              intelligence: {
                difficultyPrediction: 25,
                failureProbability: 15,
                averageStudyTime: 70,
                expectedMarks: 5,
                weightagePrediction: 15,
                topicDependency: 20,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 10,
                retentionScore: 85,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 90,
                careerMapping: ["Software Engineer", "C++ Developer"],
              },
            },
            {
              id: "oop-u1-c1-t3",
              title: "Constructors, Destructors & Copy Semantics",
              knowledge: {
                officialSyllabus: "Constructors (Default, Parameterized, Copy), Destructors, Shallow vs Deep Copy, Dynamic Memory in Classes.",
                deepExplanation: "Constructors initialize object state at creation. A default constructor takes no arguments. A parameterized constructor allows passing initial values. The copy constructor `ClassName(const ClassName&)` creates a new object as a copy of an existing one. If not provided, the compiler generates a shallow copy constructor (member-wise copy). For objects managing heap memory (using `new`), a shallow copy leads to double-deletion; a deep copy must be implemented to allocate distinct memory. The destructor `~ClassName()` cleans up resources (RAII) when the object goes out of scope.",
                simpleExplanation: "A constructor is the birth of an object (setting things up). A destructor is its death (cleaning up). A copy constructor is cloning. If the object owns a house (memory), a shallow copy just gives the clone a key to the same house. A deep copy builds a brand new house for the clone.",
                advancedExplanation: "The copy constructor is invoked during pass-by-value, return-by-value, and explicit initialization. It MUST take its argument by reference; if passed by value, the parameter passing itself would invoke the copy constructor, leading to infinite recursion and stack overflow. Modern C++ also introduces move semantics (move constructors) to steal resources rather than deep copying, optimizing performance for temporaries.",
                realWorldExamples: [
                  "Cloning a repository: Shallow copy is just giving a symlink to the repo. Deep copy is physically copying all the files so you can edit them independently.",
                ],
                visualExplanationHints: [
                  "Draw two objects pointing to the same memory block for Shallow Copy. Draw two objects pointing to two separate memory blocks for Deep Copy.",
                ],
                memoryTricks: [
                  "Rule of Three: If you need a Destructor, you probably also need a Copy Constructor and an Assignment Operator.",
                ],
                conceptMaps: ["Object Lifecycle -> (Default Constructor, Param Constructor, Copy Constructor) -> Destructor"],
                dependencyGraph: ["oop-u1-c1-t2"],
                learningObjectives: [
                  "Implement different types of constructors.",
                  "Understand when the copy constructor is called.",
                  "Differentiate and implement shallow vs deep copy.",
                  "Write destructors to prevent memory leaks.",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 110,
                revisionStrategy: "Write a String or Array wrapper class from memory that manages dynamic memory. Implement the rule of three (destructor, copy constructor, copy assignment).",
                examStrategy: "The 'Why must a copy constructor take a reference?' is a heavily tested question. Always explain the infinite recursion issue. Draw diagrams for shallow vs deep copy.",
                pyqMapping: ["oop-p2"],
                weightage: 20,
                frequentlyAskedQuestions: [
                  { q: "Why does the copy constructor require a reference parameter?", a: "Because passing by value would call the copy constructor to copy the argument, creating an infinite recursive loop." },
                  { q: "What is RAII?", a: "Resource Acquisition Is Initialization: tying resource lifecycle (like memory or file handles) to object scope using constructors and destructors." },
                ],
                commonMistakes: [
                  "Forgetting to allocate new memory in the copy constructor (accidentally doing a shallow copy).",
                  "Using delete instead of delete[] for arrays in the destructor.",
                ],
                typicalMisconceptions: [
                  "Believing the assignment operator (a = b;) calls the copy constructor. It calls the copy assignment operator, unless it's initialization (Type a = b;).",
                ],
              },
              intelligence: {
                difficultyPrediction: 60,
                failureProbability: 30,
                averageStudyTime: 90,
                expectedMarks: 7,
                weightagePrediction: 20,
                topicDependency: 50,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 70,
                revisionInterval: 7,
                retentionScore: 65,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 95,
                careerMapping: ["Systems Programmer", "Game Developer", "High-Frequency Trading Engine Developer"],
              },
            },
          ],
        },
      ],
    },
    {
      id: "oop-u2",
      number: 2,
      title: "Overloading, Inheritance & Polymorphism",
      weightage: 30,
      outcomes: [
        "Overload functions and operators idiomatically",
        "Build inheritance hierarchies and exploit virtual dispatch",
      ],
      chapters: [
        {
          id: "oop-u2-c1",
          title: "Static & Dynamic Polymorphism",
          topics: [
            {
              id: "oop-u2-c1-t1",
              title: "Function & Operator Overloading",
              knowledge: {
                officialSyllabus: "Function Overloading, Operator Overloading (Unary and Binary), Friend Functions for Overloading, Rules of Overloading.",
                deepExplanation: "Overloading is a form of compile-time (static) polymorphism. Function overloading allows multiple functions with the same name but different signatures (parameter types/counts). Return type alone is insufficient for overloading. Operator overloading assigns new semantics to built-in operators for user-defined types. Unary operators usually take no arguments as members (the invoking object is the operand), while binary operators take one argument. If the left-hand operand is not of the class type (e.g., `cout << obj`), the operator must be overloaded as a non-member global or `friend` function.",
                simpleExplanation: "Overloading is like using the word 'open'. You can 'open a door', 'open a book', or 'open an app'. The action depends on what you are interacting with. Operator overloading lets you use the '+' sign to add two custom 'Complex Number' objects, just like you add two regular numbers.",
                advancedExplanation: "During compilation, C++ uses Name Mangling to encode the function's signature into its symbol name, allowing the linker to differentiate overloaded functions. Operators like `::`, `.`, `.*`, `?:`, and `sizeof` cannot be overloaded because doing so would break core language semantics. Member operator overloads implicitly pass the `this` pointer as the first argument.",
                realWorldExamples: [
                  "Using the + operator to concatenate two String objects.",
                  "Using the << operator to print a complex object's state to the console.",
                ],
                visualExplanationHints: [
                  "Show a table matching function calls to their specific overloaded definitions based on argument types.",
                ],
                memoryTricks: [
                  "Cannot Overload Operators: 'Dot (.), Pointer-to-member (.*), Scope (::), Ternary (?:), Size (sizeof)'. Remember them as the 'Core Five'.",
                ],
                conceptMaps: ["Polymorphism -> Compile Time -> (Function Overloading, Operator Overloading)"],
                dependencyGraph: ["oop-u1-c1-t3"],
                learningObjectives: [
                  "Implement function overloading and understand signature resolution.",
                  "Overload binary and unary operators using member functions.",
                  "Use friend functions to overload operators where the left operand is not the class object (e.g., << and >>).",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 100,
                revisionStrategy: "Write code to overload +, -, ++ (prefix and postfix), and << for a Complex number class.",
                examStrategy: "The Complex number addition or String concatenation code is extremely likely to appear. Make sure to know the difference between postfix and prefix ++ overloads (postfix takes a dummy 'int').",
                pyqMapping: ["oop-p3"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "Can we overload functions based solely on return type?", a: "No, because the compiler cannot deduce which function to call if the return value is ignored by the caller." },
                  { q: "Why do we overload << as a friend function?", a: "Because the left operand is std::ostream, not the class instance. A member function requires the class instance to be on the left." },
                ],
                commonMistakes: [
                  "Trying to overload the dot (.) operator.",
                  "Forgetting to return a reference to ostream in the << operator, which breaks chaining (cout << a << b).",
                ],
                typicalMisconceptions: [
                  "Thinking you can change operator precedence or arity (number of operands). You cannot.",
                ],
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 20,
                averageStudyTime: 85,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 60,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 12,
                retentionScore: 75,
                placementScore: 85,
                interviewScore: 80,
                learningPriority: 85,
                careerMapping: ["C++ Developer", "Library Developer"],
              },
            },
            {
              id: "oop-u2-c1-t2",
              title: "Inheritance: Types, Access & Constructor Order",
              knowledge: {
                officialSyllabus: "Types of Inheritance (Single, Multilevel, Multiple, Hierarchical, Hybrid), Modes of Derivation, Virtual Base Classes, Constructor Calling Sequence.",
                deepExplanation: "Inheritance models the 'is-a' relationship. C++ supports single (one base), multiple (multiple bases), multilevel (chain), and hierarchical (tree) inheritance. Modes of derivation (public, protected, private) restrict the maximum access level of inherited members in the derived class. A major challenge in multiple inheritance is the Diamond Problem, where a class inherits from two classes that share a common base, resulting in ambiguous, duplicated subobjects. This is resolved using 'virtual inheritance', ensuring only one shared instance of the common base exists. Constructors execute in top-down order (base first, then derived), while destructors run bottom-up.",
                simpleExplanation: "Inheritance is like genetics. You inherit traits from your parents. Multilevel is Grandparent -> Parent -> Child. Multiple is inheriting traits from both Mother and Father. The Diamond Problem is when both parents inherited a trait from the same ancestor, and you get confused about which copy to use. Virtual inheritance tells the compiler 'just give me one copy of the ancestor's traits'.",
                advancedExplanation: "When virtual inheritance is used, the derived class memory layout includes a virtual base pointer (vbptr) that points to a virtual base table (vbtable) indicating the offset of the shared virtual base class subobject. In a virtual inheritance hierarchy, the responsibility of calling the virtual base class's constructor shifts to the most-derived class to prevent multiple initializations.",
                realWorldExamples: [
                  "GUI Frameworks: A `Button` inherits from `Clickable` and `Widget` (Multiple Inheritance).",
                  "Diamond Problem: `Bat` inherits from `Mammal` and `WingedAnimal`, both of which inherit from `Animal`.",
                ],
                visualExplanationHints: [
                  "Draw UML class diagrams for all 5 types of inheritance.",
                  "Draw the diamond shape to illustrate the Diamond Problem, crossing out the duplicate base.",
                ],
                memoryTricks: [
                  "Order of Execution: Construction builds from the foundation up (Base -> Derived). Destruction tears down the roof first (Derived -> Base).",
                ],
                conceptMaps: ["Inheritance -> (Types, Modes, Diamond Problem & Virtual Base, Constructors)"],
                dependencyGraph: ["oop-u1-c1-t3"],
                learningObjectives: [
                  "Identify and implement the 5 types of inheritance.",
                  "Determine the accessibility of members based on derivation mode.",
                  "Explain and solve the diamond problem using virtual base classes.",
                  "Trace the order of constructor and destructor invocation.",
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Memorize the 3x3 table mapping base access specifier and derivation mode to derived access specifier. Write code for the Diamond Problem fix.",
                examStrategy: "Expect a question asking to explain the Diamond Problem with a code example. Be sure to explicitly use the `virtual` keyword in the inheritance declarations.",
                pyqMapping: ["oop-p4"],
                weightage: 20,
                frequentlyAskedQuestions: [
                  { q: "What is the difference between protected and private inheritance?", a: "In protected inheritance, public and protected members of the base become protected in the derived class. In private, they become private." },
                  { q: "Who initializes the virtual base class?", a: "The most derived class in the hierarchy." },
                ],
                commonMistakes: [
                  "Thinking private inheritance means the derived class cannot access the base's protected/public members (it can, but further derived classes cannot).",
                  "Getting the constructor execution order wrong in multiple inheritance.",
                ],
                typicalMisconceptions: [
                  "Assuming C++ handles interfaces exactly like Java. C++ uses abstract classes with pure virtual functions and multiple inheritance.",
                ],
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 25,
                averageStudyTime: 100,
                expectedMarks: 7,
                weightagePrediction: 20,
                topicDependency: 70,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 9,
                retentionScore: 70,
                placementScore: 80,
                interviewScore: 90,
                learningPriority: 90,
                careerMapping: ["Software Architect", "Game Engine Developer"],
              },
            },
            {
              id: "oop-u2-c1-t3",
              title: "Virtual Functions, Abstract Classes & RTTI",
              knowledge: {
                officialSyllabus: "Virtual Functions, Dynamic Binding, Virtual Destructors, Pure Virtual Functions, Abstract Classes, RTTI (Run-Time Type Information).",
                deepExplanation: "Runtime polymorphism is achieved via virtual functions. When a base pointer points to a derived object, calling a virtual function executes the derived class's override (Dynamic Binding) rather than the base class's version (Static Binding). This is implemented under the hood using a Virtual Table (vtable) populated with function pointers, and each object contains a vptr pointing to its class's vtable. A Pure Virtual Function (`= 0`) forces derived classes to implement it, making the base class Abstract (cannot be instantiated). Destructors in polymorphic base classes MUST be virtual to ensure derived destructors run when deleting through a base pointer. RTTI (`dynamic_cast`, `typeid`) safely determines the dynamic type of an object at runtime.",
                simpleExplanation: "Imagine a remote control (Base Pointer) for a TV (Derived Object). If the remote presses 'Play' (Virtual Function), the TV knows how to play a movie. The remote doesn't need to know the specific TV brand, it just knows the interface. An abstract class is a blueprint that says 'every TV must have a Play button', but doesn't provide the button itself.",
                advancedExplanation: "Object Slicing occurs if you assign a derived object directly (by value) to a base variable; the derived-specific data is chopped off, and polymorphism is lost. This is why polymorphism strictly requires pointers or references. `dynamic_cast` traverses the inheritance graph at runtime (using RTTI) to ensure safe downcasting; if it fails on a pointer, it returns `nullptr`.",
                realWorldExamples: [
                  "Plugin Architecture: The main application defines an abstract `IPlugin` class. Shared libraries provide derived implementations. The app calls `plugin->start()` without knowing the exact type.",
                ],
                visualExplanationHints: [
                  "Draw the VTable mechanism: Object -> vptr -> VTable -> Actual Code block in memory.",
                ],
                memoryTricks: [
                  "Polymorphism Trinity: Inheritance + Virtual Function + Base Pointer/Reference. Miss one, and you get static binding.",
                ],
                conceptMaps: ["Polymorphism -> Runtime -> (Virtual Functions, Abstract Classes) -> VTable mechanism"],
                dependencyGraph: ["oop-u2-c1-t2"],
                learningObjectives: [
                  "Understand the mechanism of dynamic dispatch using vtables.",
                  "Design abstract base classes using pure virtual functions.",
                  "Understand why virtual destructors are critical to avoid memory leaks.",
                  "Predict output of programs mixing virtual and non-virtual function calls.",
                ],
                difficultyLevel: 5,
                estimatedStudyTime: 110,
                revisionStrategy: "Trace code snippets meticulously. Draw the memory layout of a polymorphic object. Understand the 'Object Slicing' trap.",
                examStrategy: "Expect 'Predict the output' questions. If the function is not virtual, the pointer type determines the call. If it is virtual, the object type determines the call. Always declare a virtual destructor in your examples.",
                pyqMapping: ["oop-p5"],
                weightage: 25,
                frequentlyAskedQuestions: [
                  { q: "Why can't constructors be virtual?", a: "Because virtual dispatch relies on the vtable, and the vtable pointer (vptr) is initialized DURING construction. The object isn't fully formed yet." },
                  { q: "What is an abstract class?", a: "A class containing at least one pure virtual function. You cannot create objects of an abstract class." },
                ],
                commonMistakes: [
                  "Forgetting the 'virtual' keyword in the base class destructor, leading to memory leaks.",
                  "Passing polymorphic objects by value (causes object slicing) instead of by reference or pointer.",
                ],
                typicalMisconceptions: [
                  "Thinking overriding requires the 'override' keyword. (It doesn't, but using it is best practice in modern C++ to catch signature mismatches).",
                ],
              },
              intelligence: {
                difficultyPrediction: 85,
                failureProbability: 40,
                averageStudyTime: 120,
                expectedMarks: 10,
                weightagePrediction: 25,
                topicDependency: 85,
                conceptConfidence: 60,
                weakTopicDetection: false,
                masteryScore: 65,
                revisionInterval: 5,
                retentionScore: 55,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "System Architect", "C++ Developer"],
              },
            },
          ],
        },
      ],
    },
    {
      id: "oop-u3",
      number: 3,
      title: "Templates, Exceptions & Advanced Features",
      weightage: 25,
      outcomes: [
        "Write generic code with function and class templates",
        "Structure error handling with try/catch and custom exceptions",
      ],
      chapters: [
        {
          id: "oop-u3-c1",
          title: "Generic & Robust Code",
          topics: [
            {
              id: "oop-u3-c1-t1",
              title: "Function & Class Templates",
              knowledge: {
                officialSyllabus: "Generic Programming, Function Templates, Class Templates, Template Instantiation, Non-Type Template Parameters, Templates vs Macros.",
                deepExplanation: "Templates are C++'s mechanism for generic programming, allowing functions and classes to operate with generic types. A template is a blueprint for the compiler to generate code. When a template is used with a specific type (e.g., `Stack<int>`), the compiler performs 'Template Instantiation', generating a concrete version of the class or function. Templates provide type safety and scope resolution, unlike C-style macros which are dumb textual substitutions. Non-type template parameters allow passing constants (e.g., size) at compile time. Explicit specialization allows providing custom behavior for specific types (e.g., a special comparison logic for `char*`).",
                simpleExplanation: "A template is like a cookie cutter. You can press it into chocolate dough (int) or vanilla dough (string) to get the same shape but different flavors. You write the logic once, and the compiler automatically creates the specific versions you need.",
                advancedExplanation: "Because templates are instantiated at compile time, their full definitions must be available in the header file; separating them into a .cpp file usually leads to linker errors because the compiler cannot instantiate them for types it hasn't seen yet in that translation unit. This heavily impacts compile times but results in highly optimized, type-safe binaries.",
                realWorldExamples: [
                  "The C++ Standard Template Library (STL): `std::vector<T>`, `std::sort`.",
                ],
                visualExplanationHints: [
                  "Draw a Template Blueprint generating three distinct compiled codes for int, float, and string.",
                ],
                memoryTricks: [
                  "Templates = Compile-Time Polymorphism. Macros = Preprocessor Text Replacement.",
                ],
                conceptMaps: ["Generic Programming -> (Function Templates, Class Templates, Specialization)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Write and instantiate function and class templates.",
                  "Understand the difference between templates and macros.",
                  "Implement template specialization.",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice writing a `Stack<T>` class template and a `swap<T>` function template. Compare them against #define macros.",
                examStrategy: "The 'Write a template Stack' question is standard. Make sure to use `template <typename T>` or `template <class T>` before the class and any out-of-line member function definitions.",
                pyqMapping: ["oop-p6"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the difference between typename and class in a template parameter?", a: "In the context of `template <class T>` vs `template <typename T>`, they are exactly the same. `typename` is preferred in modern C++." },
                  { q: "Why do template implementations go in header files?", a: "The compiler needs to see the definition at the point of instantiation to generate the type-specific code." },
                ],
                commonMistakes: [
                  "Trying to separate template definitions into .cpp files.",
                  "Forgetting the <T> when defining member functions outside the class template.",
                ],
                typicalMisconceptions: [
                  "Templates reduce code size. (False, they increase binary code size because a new copy is generated for each used type, known as 'code bloat').",
                ],
              },
              intelligence: {
                difficultyPrediction: 40,
                failureProbability: 15,
                averageStudyTime: 75,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 40,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 90,
                interviewScore: 85,
                learningPriority: 80,
                careerMapping: ["C++ Library Developer", "Quantitative Developer"],
              },
            },
            {
              id: "oop-u3-c1-t2",
              title: "Exception Handling",
              knowledge: {
                officialSyllabus: "try, catch, throw keywords, Catching multiple exceptions, Catch-all handler, Stack Unwinding, Custom Exceptions.",
                deepExplanation: "Exception handling separates error detection from error handling. Code that might fail is placed in a `try` block. If an error occurs, an object is `throw`n. Control immediately transfers to the matching `catch` block. During this transfer, 'Stack Unwinding' occurs: all local objects constructed in the try block are cleanly destroyed in reverse order of creation. Catch blocks are evaluated sequentially; thus, derived exception handlers must precede base exception handlers. `catch(...)` acts as a default handler for any unhandled exceptions. Best practice dictates throwing by value and catching by (const) reference to avoid object slicing and copy overhead.",
                simpleExplanation: "It's like delegating a task. You TRY to do the job. If something goes terribly wrong, you THROW an alert. Your manager CATCHES the alert and decides how to handle it. Stack unwinding means cleaning up your workspace before running to the manager.",
                advancedExplanation: "If an exception escapes an object's destructor while stack unwinding is already in progress, the C++ runtime immediately calls `std::terminate`, crashing the program. Therefore, destructors must NEVER throw exceptions (they are implicitly `noexcept` in modern C++).",
                realWorldExamples: [
                  "Division by zero handling.",
                  "File I/O: Throwing a custom `FileNotFoundException` if a critical configuration file is missing.",
                ],
                visualExplanationHints: [
                  "Flowchart showing normal flow vs exceptional flow jumping to a catch block, with destructors firing along the arrow.",
                ],
                memoryTricks: [
                  "Order of Catching: Specific (Derived) to General (Base) to Universal (...).",
                ],
                conceptMaps: ["Exceptions -> (try, throw, catch) -> Stack Unwinding -> RAII"],
                dependencyGraph: ["oop-u1-c1-t3"],
                learningObjectives: [
                  "Implement try-catch blocks to handle runtime errors gracefully.",
                  "Explain the process and importance of stack unwinding.",
                  "Understand the rules for ordering multiple catch blocks.",
                  "Create custom exception classes derived from std::exception.",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 80,
                revisionStrategy: "Write a program that throws different types (int, string, custom class) and catch them. Ensure you can explain stack unwinding clearly.",
                examStrategy: "When asked about stack unwinding, tie it explicitly to RAII and the invocation of destructors for local objects. The catch-ordering rule is a frequent trick question.",
                pyqMapping: ["oop-p7"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is catch(...)?", a: "It is a catch-all handler that catches any exception regardless of its type. It should be placed last." },
                  { q: "Can we throw an exception from a constructor?", a: "Yes, it is the standard way to indicate an object failed to initialize. The destructor will not run, but fully constructed sub-objects will be cleaned up." },
                ],
                commonMistakes: [
                  "Catching exceptions by value instead of by reference.",
                  "Placing a catch(std::exception) before catch(std::runtime_error), making the latter unreachable.",
                ],
                typicalMisconceptions: [
                  "Thinking C++ exceptions are free. They incur zero overhead in the 'happy path' but are relatively slow when an exception is actually thrown.",
                ],
              },
              intelligence: {
                difficultyPrediction: 50,
                failureProbability: 20,
                averageStudyTime: 85,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 50,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 12,
                retentionScore: 70,
                placementScore: 80,
                interviewScore: 85,
                learningPriority: 80,
                careerMapping: ["Backend Developer", "System Software Engineer"],
              },
            },
            {
              id: "oop-u3-c1-t3",
              title: "Friend Functions, Static Members & Inline",
              knowledge: {
                officialSyllabus: "Friend Functions, Friend Classes, Static Data Members, Static Member Functions, Inline Functions.",
                deepExplanation: "Friendship pierces encapsulation: a class grants `friend` status to an external function or another class, allowing access to its private/protected members. Friendship is granted, not taken; it is neither inherited nor transitive. Static data members exist at the class level (one shared copy for all instances) and must be defined outside the class to allocate memory. Static member functions can only access static data (they lack a `this` pointer). Inline functions request the compiler to replace the function call with the function's body code, avoiding call overhead; methods defined wholly inside the class definition are implicitly inline.",
                simpleExplanation: "Static means 'shared by all'. A static 'count' variable tracks how many objects exist. Friend functions are like giving a spare house key to a trusted neighbor—they aren't family (not members), but they can access your private stuff. Inline is like copying a recipe directly into your notebook instead of referencing a page number, saving you the trip.",
                advancedExplanation: "Excessive use of `friend` strongly couples components, violating the Open/Closed Principle. `inline` is merely a hint; compilers often ignore it for complex functions or recursive calls. Static members are initialized before `main()` executes if they are dynamically initialized, which can lead to the 'Static Initialization Order Fiasco' across different translation units.",
                realWorldExamples: [
                  "Singleton Pattern: Relies heavily on a static instance pointer and a static `getInstance()` method.",
                  "Friendship: `Matrix` class making `Vector` a friend to perform fast, optimized matrix-vector multiplication by directly accessing internal arrays.",
                ],
                visualExplanationHints: [
                  "Draw multiple objects pointing to a single 'Static' memory box.",
                ],
                memoryTricks: [
                  "Friendship rules: Not Mutual, Not Transitive, Not Inherited. (Your friend's friend is not automatically your friend).",
                ],
                conceptMaps: ["Class Modifiers -> (Static, Friend, Inline)"],
                dependencyGraph: ["oop-u1-c1-t2"],
                learningObjectives: [
                  "Understand and apply static members for class-wide state.",
                  "Use friend functions to grant selective access.",
                  "Explain the performance implications of inline functions.",
                ],
                difficultyLevel: 2,
                estimatedStudyTime: 60,
                revisionStrategy: "Write an object-counter class using static data and methods. Be able to list the three rules of friendship.",
                examStrategy: "The object counter code (incrementing static count in constructor, decrementing in destructor) is very common. Always remember to define the static variable OUTSIDE the class.",
                pyqMapping: [],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { q: "Can a static method access non-static variables?", a: "No, because non-static variables belong to a specific object instance, and static methods don't have a 'this' pointer to identify which instance to use." },
                ],
                commonMistakes: [
                  "Forgetting to define the static member variable outside the class, causing a linker error.",
                  "Abusing friend functions, leading to poor encapsulation.",
                ],
                typicalMisconceptions: [
                  "Believing 'inline' guarantees the function will be inlined. It is only a suggestion to the compiler.",
                ],
              },
              intelligence: {
                difficultyPrediction: 30,
                failureProbability: 10,
                averageStudyTime: 50,
                expectedMarks: 5,
                weightagePrediction: 10,
                topicDependency: 20,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 85,
                revisionInterval: 14,
                retentionScore: 80,
                placementScore: 70,
                interviewScore: 75,
                learningPriority: 60,
                careerMapping: ["Software Engineer"],
              },
            },
          ],
        },
      ],
    },
    {
      id: "oop-u4",
      number: 4,
      title: "Streams, STL & Design Principles",
      weightage: 20,
      outcomes: [
        "Perform formatted and file I/O with streams",
        "Use STL containers/iterators/algorithms and apply SOLID at design level",
      ],
      chapters: [
        {
          id: "oop-u4-c1",
          title: "The Standard Library & Design",
          topics: [
            {
              id: "oop-u4-c1-t1",
              title: "Streams & File I/O",
              knowledge: {
                officialSyllabus: "C++ Stream Classes, Formatted I/O, File Streams (ifstream, ofstream, fstream), File Open Modes, Binary I/O, Random Access (seekg, seekp).",
                deepExplanation: "C++ abstracts I/O operations through stream classes (inherited from `ios`). `ifstream` is for reading, `ofstream` for writing. Files are opened with modes like `ios::in`, `ios::out`, `ios::app`, or `ios::binary`. Binary I/O avoids formatting and directly writes memory blocks using `write()` and reads with `read()`, heavily relying on `reinterpret_cast<char*>` and `sizeof`. Random access allows jumping to specific bytes in a file using `seekg()` (get/read pointer) and `seekp()` (put/write pointer). Stream state flags (`eof()`, `fail()`, `bad()`) must be checked to ensure robust I/O operations.",
                simpleExplanation: "A stream is a pipeline of data. You can connect this pipeline to the console (cin/cout) or to a file (fstream). Reading a file is like drinking from the pipe. Random access is like skipping directly to chapter 5 in a DVD instead of watching from the beginning.",
                advancedExplanation: "The C++ stream buffer (`streambuf`) handles actual low-level device interaction. Formatted I/O (using `<<` and `>>`) involves parsing and type conversion overhead. For raw performance (e.g., saving structures), binary I/O is vastly superior but creates files that are platform-dependent (endianness, struct padding).",
                realWorldExamples: [
                  "Saving and loading game state: Dumping a binary representation of the `Player` struct directly to a file.",
                  "Log rotation: Appending (`ios::app`) textual logs continuously to a file.",
                ],
                visualExplanationHints: [
                  "Draw the Stream Class Hierarchy diagram (ios -> istream/ostream -> iostream, fstream).",
                ],
                memoryTricks: [
                  "seekg/tellg is for GETTING (reading). seekp/tellp is for PUTTING (writing).",
                ],
                conceptMaps: ["File I/O -> (Text vs Binary, Open Modes, Random Access Pointers)"],
                dependencyGraph: [],
                learningObjectives: [
                  "Perform file operations (open, read, write, close).",
                  "Differentiate between text and binary I/O.",
                  "Use file pointers for random access.",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 80,
                revisionStrategy: "Write a program to write 5 objects of a `Student` class to a binary file, then randomly seek to the 3rd object and read it.",
                examStrategy: "The most common mistake is writing `while(!file.eof())` causing the last read to duplicate. Always read first, then check state. Know the syntax for `reinterpret_cast<char*>(&obj)`.",
                pyqMapping: ["oop-p8"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the difference between ios::out and ios::app?", a: "ios::out will truncate (overwrite) an existing file by default. ios::app appends data to the end of the file." },
                  { q: "Why can't we use object pointers in binary file writes?", a: "Because pointers hold memory addresses valid only for the current run. Upon reloading, the addresses will be invalid (dangling)." },
                ],
                commonMistakes: [
                  "Using string classes (`std::string`) inside objects written to binary files. (Strings contain internal pointers which become invalid). Use char arrays instead.",
                ],
                typicalMisconceptions: [
                  "Thinking text files are faster than binary files (binary is faster because no parsing/formatting is needed).",
                ],
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 15,
                averageStudyTime: 75,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 30,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 75,
                revisionInterval: 12,
                retentionScore: 75,
                placementScore: 70,
                interviewScore: 60,
                learningPriority: 70,
                careerMapping: ["Backend Developer", "Data Engineer"],
              },
            },
            {
              id: "oop-u4-c1-t2",
              title: "STL: Containers, Iterators, Algorithms",
              knowledge: {
                officialSyllabus: "Standard Template Library components: Containers (vector, list, map, set), Iterators, Algorithms (sort, find, count). Container Adapters (stack, queue).",
                deepExplanation: "The STL separates data (Containers) from operations (Algorithms) using generalized pointers (Iterators) as the glue. Containers manage collections: Sequence containers (`vector`, `list`, `deque`) store elements linearly; Associative containers (`set`, `map`) store ordered data using Red-Black trees (O(log n)); Unordered associative containers use Hash Tables (O(1)). Iterators provide a uniform way to traverse these distinct structures. Generic algorithms like `std::sort` operate on iterator ranges, relying on compile-time template instantiation rather than runtime polymorphism, yielding extreme performance.",
                simpleExplanation: "Containers are the buckets holding your items. Iterators are the fingers pointing to the items. Algorithms are the actions you perform, like sorting or searching. Because algorithms use fingers (iterators) instead of looking at the bucket directly, one sort algorithm can sort almost any bucket.",
                advancedExplanation: "Choosing the right container relies heavily on Big-O complexity. `std::vector` is the default due to contiguous memory (cache friendliness) and O(1) amortized append. `std::list` (doubly-linked) offers O(1) insertion in the middle but lacks random access, meaning `std::sort` (which requires random-access iterators) fails on it; `list` provides its own `.sort()` member function instead.",
                realWorldExamples: [
                  "Web Browser History: A `std::stack` (or deque adapter) for Back/Forward navigation.",
                  "Database Index: A `std::map` associating primary keys to data records.",
                ],
                visualExplanationHints: [
                  "Draw the triad of STL: Containers <--- Iterators ---> Algorithms.",
                ],
                memoryTricks: [
                  "Vector = Array on steroids. Map = Dictionary. Set = Unique elements. Iterator = Smart Pointer.",
                ],
                conceptMaps: ["STL -> (Containers, Iterators, Algorithms)"],
                dependencyGraph: ["oop-u3-c1-t1"],
                learningObjectives: [
                  "Understand the architecture of the STL.",
                  "Select the appropriate container based on performance requirements.",
                  "Apply standard algorithms like sort and find using iterators.",
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 100,
                revisionStrategy: "Memorize the time complexities for insert/access/erase for vector, list, and map. Practice writing custom comparator functions for `std::sort`.",
                examStrategy: "Be ready to justify container choices. The most common coding task is sorting a vector of custom objects. Using `auto` for iterators saves time on paper.",
                pyqMapping: [],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the difference between vector and list?", a: "Vector is contiguous memory, fast random access, slow middle insertion. List is a linked list, no random access, fast middle insertion." },
                  { q: "What happens if you use map[key] and the key doesn't exist?", a: "It automatically inserts a new entry with the key and a default-constructed value. Use .find() if you only want to check existence." },
                ],
                commonMistakes: [
                  "Invalidating iterators by erasing from a vector inside a loop without updating the iterator using the return value of `.erase()`.",
                ],
                typicalMisconceptions: [
                  "Assuming linked lists (std::list) are faster for insertions. On modern hardware, std::vector often outperforms std::list even for insertions due to CPU cache spatial locality.",
                ],
              },
              intelligence: {
                difficultyPrediction: 60,
                failureProbability: 20,
                averageStudyTime: 95,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 80,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 10,
                retentionScore: 80,
                placementScore: 100,
                interviewScore: 100,
                learningPriority: 100,
                careerMapping: ["Software Engineer", "Competitive Programmer", "C++ Developer"],
              },
            },
            {
              id: "oop-u4-c1-t3",
              title: "UML Class Diagrams & SOLID Principles",
              knowledge: {
                officialSyllabus: "UML Class Diagrams, Relationships (Association, Aggregation, Composition, Generalization), SOLID Design Principles.",
                deepExplanation: "UML Class Diagrams visually model static system structure. Key relationships: Generalization (Inheritance, hollow arrow), Association (uses-a, simple line), Aggregation (has-a, hollow diamond, independent lifecycles), Composition (owns-a, solid diamond, coincident lifecycles). SOLID principles guide maintainable OOP design. Single Responsibility (a class has one reason to change). Open/Closed (open for extension, closed for modification via interfaces). Liskov Substitution (derived classes must be substitutable for bases without breaking behavior). Interface Segregation (prefer small, specific interfaces). Dependency Inversion (depend on abstractions, not concretions).",
                simpleExplanation: "UML is a map of your code. SOLID is a set of 5 golden rules to stop your code from becoming a tangled mess. For example, 'Single Responsibility' means your Chef class should only cook, not also wash dishes and manage payroll.",
                advancedExplanation: "LSP (Liskov Substitution) implies that a subclass should not strengthen preconditions or weaken postconditions. Violating LSP often indicates that 'is-a' inheritance was misused (e.g., Square inheriting from Rectangle forces overriding setWidth/setHeight in awkward ways). Dependency Inversion is typically implemented using Dependency Injection, passing abstract interface pointers to constructors.",
                realWorldExamples: [
                  "Composition: A Car 'owns' an Engine. If the car is destroyed, the engine is destroyed.",
                  "Aggregation: A University 'has' Professors. If the University closes, the Professors still exist.",
                ],
                visualExplanationHints: [
                  "Draw the 4 UML arrow types clearly emphasizing the difference between the hollow diamond and solid diamond.",
                ],
                memoryTricks: [
                  "SOLID: Single, Open, Liskov, Interface, Dependency.",
                  "Composition = Solid diamond = Solid ownership (dies together).",
                ],
                conceptMaps: ["OOD -> (UML Relationships, SOLID Principles)"],
                dependencyGraph: ["oop-u1-c1-t1", "oop-u2-c1-t3"],
                learningObjectives: [
                  "Interpret and draw UML class diagrams.",
                  "Differentiate between Aggregation and Composition.",
                  "Define and apply the five SOLID principles.",
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 85,
                revisionStrategy: "Draw a system (like a Library or Hospital) identifying Composition vs Aggregation. Write out one sentence summarizing each SOLID principle.",
                examStrategy: "The SOLID principles often appear as a 5-mark question asking for definitions. Relate each principle to a C++ feature (e.g., OCP -> Virtual Functions).",
                pyqMapping: [],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { q: "What is the Liskov Substitution Principle simply?", a: "If it looks like a duck, quacks like a duck, but needs batteries—you probably have the wrong abstraction." },
                ],
                commonMistakes: [
                  "Confusing Aggregation and Composition in UML diagrams.",
                  "Defining Open/Closed as 'never changing the source file'. It means adding new functionality by creating new derived classes, not editing existing ones.",
                ],
                typicalMisconceptions: [
                  "Thinking inheritance is always the best solution. Modern design favors 'Composition over Inheritance' to increase flexibility.",
                ],
              },
              intelligence: {
                difficultyPrediction: 50,
                failureProbability: 15,
                averageStudyTime: 80,
                expectedMarks: 7,
                weightagePrediction: 15,
                topicDependency: 50,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 80,
                revisionInterval: 14,
                retentionScore: 75,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 85,
                careerMapping: ["Software Architect", "Senior Developer"],
              },
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "oop-f1", title: "Copy Constructor Signature", expression: "ClassName(const ClassName &other)", description: "Reference is mandatory: pass-by-value would recursively need the copy constructor.", unitNumber: 1, tags: ["constructors"] },
    { id: "oop-f2", title: "Construction/Destruction Order", expression: "Base -> members -> derived body; destruction reversed", description: "Multiple bases construct left-to-right; members in declaration order.", unitNumber: 2, tags: ["inheritance"] },
    { id: "oop-f3", title: "Runtime Polymorphism Triple", expression: "inheritance + virtual function + base pointer/reference", description: "All three are required; remove any one and calls bind statically.", unitNumber: 2, tags: ["polymorphism"] },
    { id: "oop-f4", title: "Pure Virtual / Abstract", expression: "virtual void f() = 0;", description: ">= 1 pure virtual => abstract class => no instantiation; deriveds override or stay abstract.", unitNumber: 2, tags: ["polymorphism"] },
    { id: "oop-f5", title: "Non-overloadable Operators", expression: ":: , . , .* , ?: , sizeof", description: "Everything else can be overloaded but arity/precedence are fixed.", unitNumber: 2, tags: ["overloading"] },
    { id: "oop-f6", title: "Static Member Definition", expression: "type ClassName::member = value;  (outside class)", description: "Declaration inside the class is not a definition — omitting this line is a linker error.", unitNumber: 3, tags: ["static"] },
  ],
  codeSnippets: [
    {
      id: "oop-cs1",
      title: "Deep copy constructor",
      language: "cpp",
      code: `class Buffer {
    int *data; size_t n;
public:
    Buffer(size_t n) : n(n), data(new int[n]{}) {}
    Buffer(const Buffer &o) : n(o.n), data(new int[o.n]) {
        std::copy(o.data, o.data + o.n, data);   // deep copy
    }
    ~Buffer() { delete[] data; }
};`,
      explanation:
        "Default (shallow) copying would share one heap block and double-delete it. The deep copy allocates fresh storage — the rule-of-three in action.",
      topicId: "oop-u1-c1-t3",
    },
    {
      id: "oop-cs2",
      title: "Operator + and << for Complex",
      language: "cpp",
      code: `class Complex {
    double re, im;
public:
    Complex(double r = 0, double i = 0) : re(r), im(i) {}
    Complex operator+(const Complex &o) const {
        return Complex(re + o.re, im + o.im);
    }
    friend std::ostream &operator<<(std::ostream &os, const Complex &c) {
        return os << c.re << (c.im < 0 ? " - " : " + ")
                  << std::abs(c.im) << "i";
    }
};`,
      explanation:
        "operator+ is a const member returning a NEW value (so a+b+c chains); operator<< must be a friend because its left operand is ostream, not Complex.",
      topicId: "oop-u2-c1-t1",
    },
    {
      id: "oop-cs3",
      title: "Virtual dispatch — predict the output",
      language: "cpp",
      code: `struct Base {
    virtual void who()  { std::cout << "Base::who\\n";  }
    void hello()        { std::cout << "Base::hello\\n"; }
    virtual ~Base() = default;      // ALWAYS in polymorphic bases
};
struct Derived : Base {
    void who() override { std::cout << "Derived::who\\n"; }
    void hello()        { std::cout << "Derived::hello\\n"; }
};

Base *p = new Derived;
p->who();    // Derived::who   (virtual -> dynamic type)
p->hello();  // Base::hello    (non-virtual -> static type)
delete p;    // safe: virtual destructor`,
      explanation:
        "The exam pattern of this unit: virtual members dispatch on the object's real type, non-virtual on the pointer's declared type.",
      topicId: "oop-u2-c1-t3",
    },
    {
      id: "oop-cs4",
      title: "Template Stack",
      language: "cpp",
      code: `template <typename T, int CAP = 100>
class Stack {
    T data[CAP]; int top = -1;
public:
    bool push(const T &x) {
        if (top == CAP - 1) return false;
        data[++top] = x; return true;
    }
    bool pop(T &out) {
        if (top == -1) return false;
        out = data[top--]; return true;
    }
    bool empty() const { return top == -1; }
};

Stack<int> si;            // instantiation for int
Stack<std::string, 10> ss;`,
      explanation:
        "One definition, many type-safe instantiations at compile time — with a non-type parameter (CAP) as a bonus talking point.",
      topicId: "oop-u3-c1-t1",
    },
  ],
  pyqs: [
    {
      id: "oop-p1",
      question: "Explain the four pillars of OOP with a suitable C++ example for each. How does OOP overcome the limitations of procedural programming?",
      years: [2018, 2019, 2021, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "oop-u1-c1-t1",
      important: true,
      hint: "One mechanism per pillar (private data, public interface, class derivation, virtual call) + the coupling argument.",
    },
    {
      id: "oop-p2",
      question: "What is a copy constructor? When is it invoked? Why must its parameter be passed by reference? Illustrate shallow vs deep copy.",
      years: [2019, 2020, 2022, 2024],
      marks: 7,
      unitNumber: 1,
      topicId: "oop-u1-c1-t3",
      important: true,
      hint: "Three invocation cases; the by-value recursion argument; heap diagram for shallow vs deep.",
    },
    {
      id: "oop-p3",
      question: "Write a C++ program to overload the + and == operators for a Complex number class. State the operators that cannot be overloaded.",
      years: [2018, 2020, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "oop-u2-c1-t1",
      important: true,
      hint: "Member operator+ returning a new object; the fixed list :: . .* ?: sizeof.",
    },
    {
      id: "oop-p4",
      question: "Explain the diamond problem in multiple inheritance and its solution using virtual base classes, with a program.",
      years: [2019, 2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "oop-u2-c1-t2",
      important: true,
      hint: "Two paths to one grandparent -> ambiguity; virtual inheritance keeps a single shared subobject.",
    },
    {
      id: "oop-p5",
      question: "What are virtual functions? Explain runtime polymorphism with a base-pointer example and the role of the vtable. Why should destructors be virtual?",
      years: [2018, 2019, 2020, 2022, 2023],
      marks: 10,
      unitNumber: 2,
      topicId: "oop-u2-c1-t3",
      important: true,
      hint: "The unit's flagship question — output-prediction program + vtable diagram + delete-through-base-pointer argument.",
    },
    {
      id: "oop-p6",
      question: "Write a class template for a Stack with push, pop and overflow/underflow handling. Instantiate it for int and char.",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 3,
      topicId: "oop-u3-c1-t1",
      important: true,
      hint: "template <typename T>; show both instantiations in main and one guard clause each.",
    },
    {
      id: "oop-p7",
      question: "Explain exception handling in C++ with try, catch and throw. What is stack unwinding? Demonstrate multiple catch blocks including catch(...).",
      years: [2020, 2021, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "oop-u3-c1-t2",
      important: false,
      hint: "Derived-before-base catch ordering; locals destroyed during unwinding (RAII link).",
    },
    {
      id: "oop-p8",
      question: "Write a program using file streams to store student records in a binary file and search a record by roll number using random access (seekg).",
      years: [2019, 2023],
      marks: 7,
      unitNumber: 4,
      topicId: "oop-u4-c1-t1",
      important: false,
      hint: "write/read with reinterpret_cast; offset = (roll - 1) * sizeof(Student).",
    },
  ],
  quizBank: [
    {
      id: "oop-q1",
      question: "The ONLY difference between class and struct in C++ is:",
      options: ["structs cannot have methods", "default access (private vs public)", "structs cannot be inherited", "structs live on the stack"],
      answerIndex: 1,
      explanation: "class defaults members (and inheritance) to private, struct to public — everything else is identical.",
      topicId: "oop-u1-c1-t2",
      difficulty: 1,
    },
    {
      id: "oop-q2",
      question: "Which situation does NOT invoke the copy constructor?",
      options: ["Point q = p;", "Passing an object by value", "Returning an object by value", "Point q; q = p;"],
      answerIndex: 3,
      explanation: "q already exists, so q = p calls the assignment operator, not the copy constructor.",
      topicId: "oop-u1-c1-t3",
      difficulty: 2,
    },
    {
      id: "oop-q3",
      question: "Function overloads CANNOT be distinguished by:",
      options: ["Number of parameters", "Parameter types", "Return type alone", "const-ness of a member function"],
      answerIndex: 2,
      explanation: "The call site doesn't have to use the return value, so return type alone can't select an overload.",
      topicId: "oop-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "oop-q4",
      question: "Under class D : private B, a public member of B becomes, inside D:",
      options: ["Inaccessible", "Public", "Private (but usable by D's members)", "Protected"],
      answerIndex: 2,
      explanation: "Private derivation demotes inherited public/protected members to private IN D — D's own code still uses them.",
      topicId: "oop-u2-c1-t2",
      difficulty: 3,
    },
    {
      id: "oop-q5",
      question: "Base *p = new Derived; p->f(); calls Derived::f only if:",
      options: ["f is static", "f is virtual in Base", "f is inline", "Derived overloads f"],
      answerIndex: 1,
      explanation: "Dynamic dispatch needs f declared virtual in the base; otherwise the static type (Base) decides.",
      topicId: "oop-u2-c1-t3",
      difficulty: 1,
    },
    {
      id: "oop-q6",
      question: "A class with one pure virtual function:",
      options: ["Cannot have data members", "Cannot be instantiated", "Cannot have constructors", "Must be final"],
      answerIndex: 1,
      explanation: "It is abstract — you may still define data, constructors and even a body for the pure virtual, but no objects.",
      topicId: "oop-u2-c1-t3",
      difficulty: 1,
    },
    {
      id: "oop-q7",
      question: "Object slicing occurs when:",
      options: [
        "A derived object is assigned to a BASE object by value",
        "A base pointer points to a derived object",
        "A virtual function is overridden",
        "delete is called twice",
      ],
      answerIndex: 0,
      explanation: "Base b = derived; copies only the base subobject — derived parts (and dynamic dispatch) are lost.",
      topicId: "oop-u2-c1-t3",
      difficulty: 2,
    },
    {
      id: "oop-q8",
      question: "Which must be defined OUTSIDE the class body?",
      options: ["Inline member functions", "Static data members", "Friend functions", "Pure virtual functions"],
      answerIndex: 1,
      explanation: "static int C::count = 0; is the required out-of-class definition — omitting it is a linker error.",
      topicId: "oop-u3-c1-t3",
      difficulty: 2,
    },
    {
      id: "oop-q9",
      question: "Catch blocks should be ordered:",
      options: ["Base classes first", "Derived classes first", "Alphabetically", "By throw frequency"],
      answerIndex: 1,
      explanation: "A base-class handler would swallow derived exceptions, making later handlers unreachable.",
      topicId: "oop-u3-c1-t2",
      difficulty: 2,
    },
    {
      id: "oop-q10",
      question: "In UML, composition (filled diamond) implies:",
      options: [
        "The part outlives the whole",
        "The whole owns the part; lifetimes are bound",
        "Simple usage dependency",
        "Interface implementation",
      ],
      answerIndex: 1,
      explanation: "Composition = strong ownership: destroy the whole and its parts die too (aggregation is the weaker, hollow diamond).",
      topicId: "oop-u4-c1-t3",
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "oop-fc1", front: "Abstraction vs encapsulation", back: "Abstraction: expose only WHAT an object does (interface design). Encapsulation: the mechanism hiding HOW (private data + public methods).", topicId: "oop-u1-c1-t1" },
    { id: "oop-fc2", front: "When does the copy constructor run?", back: "Initialisation from another object, pass-by-value, return-by-value. (Assignment to an EXISTING object uses operator=.)", topicId: "oop-u1-c1-t3" },
    { id: "oop-fc3", front: "Why must operator<< be a friend?", back: "Its left operand is std::ostream — a member overload would require cout to be YOUR class.", topicId: "oop-u2-c1-t1" },
    { id: "oop-fc4", front: "Diamond problem fix", back: "virtual inheritance: class B : virtual public A — one shared A subobject, constructed by the most-derived class.", topicId: "oop-u2-c1-t2" },
    { id: "oop-fc5", front: "Requirements for runtime polymorphism", back: "Inheritance + virtual function + call through base pointer/reference. All three, or binding is static.", topicId: "oop-u2-c1-t3" },
    { id: "oop-fc6", front: "Why virtual destructors?", back: "delete via base pointer with non-virtual destructor = undefined behaviour; derived resources leak. virtual ~Base() dispatches destruction correctly.", topicId: "oop-u2-c1-t3" },
    { id: "oop-fc7", front: "Template vs macro", back: "Templates: compile-time, type-checked, scoped, debuggable. Macros: textual substitution, no types, no scope — avoid.", topicId: "oop-u3-c1-t1" },
    { id: "oop-fc8", front: "The three NOTs of friendship", back: "Friendship is not mutual, not inherited, not transitive.", topicId: "oop-u3-c1-t3" },
    { id: "oop-fc9", front: "vector vs list (STL)", back: "vector: contiguous, O(1) random access, amortised O(1) push_back. list: doubly linked, O(1) insert/erase at a known iterator, no random access.", topicId: "oop-u4-c1-t2" },
    { id: "oop-fc10", front: "SOLID in five phrases", back: "Single responsibility; Open/closed; Liskov substitution; Interface segregation; Dependency inversion.", topicId: "oop-u4-c1-t3" },
  ],
  labs: [
    {
      id: "oop-l1",
      title: "Class Design & Constructors",
      objective: "Model a BankAccount with encapsulation, constructor overloads and a static account counter.",
      tasks: [
        "Private balance, public deposit/withdraw with validation",
        "Default, parameterised and copy constructors with trace prints",
        "Static counter incremented per construction; report via a static function",
      ],
      difficulty: 2,
      estMinutes: 120,
      vivaFollowUps: [
        "Show the trace output proving when each constructor ran.",
        "Why is your balance private — what breaks if it weren't?",
      ],
    },
    {
      id: "oop-l2",
      title: "Operator Overloading Suite",
      objective: "Implement a Matrix class with +, *, == and << overloads.",
      tasks: [
        "Dynamic 2-D storage with proper copy constructor and destructor",
        "Member + and *, friend <<; dimension-mismatch handling",
        "Demonstrate chained expressions (a + b + c)",
      ],
      difficulty: 3,
      estMinutes: 160,
      vivaFollowUps: [
        "Why does chaining require operator+ to return by value?",
        "What happens if you remove your copy constructor? Demonstrate.",
      ],
    },
    {
      id: "oop-l3",
      title: "Shape Hierarchy with Virtual Dispatch",
      objective: "Abstract Shape with pure virtual area()/draw(); derived Circle, Rectangle, Triangle in a polymorphic container.",
      tasks: [
        "Define the abstract base with a virtual destructor",
        "Store Shape* in a vector; iterate calling area()/draw()",
        "Add a new shape WITHOUT touching the iteration code; note the OCP win",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: [
        "Remove 'virtual' from area() — what prints and why?",
        "Where exactly does the vtable pointer live in your objects?",
      ],
    },
    {
      id: "oop-l4",
      title: "Templates + Exceptions + Files",
      objective: "A templated SafeArray with bounds-checked operator[] throwing custom exceptions, persisted to a file.",
      tasks: [
        "template <typename T> SafeArray with IndexOutOfRange : std::exception",
        "Catch and report violations; show stack unwinding with a traced local object",
        "Serialise int and double instantiations to binary files and reload",
      ],
      difficulty: 4,
      estMinutes: 170,
      vivaFollowUps: [
        "Why catch by reference rather than by value?",
        "What did sizeof(SafeArray<int>) vs <double> tell you about instantiation?",
      ],
    },
  ],
  viva: [
    { id: "oop-v1", question: "Can a constructor be virtual? A destructor?", answer: "Constructors cannot be virtual (the object's type isn't complete yet, and dispatch needs an object). Destructors can and SHOULD be virtual in polymorphic bases." },
    { id: "oop-v2", question: "What is the rule of three?", answer: "If a class needs a custom destructor, copy constructor or copy assignment, it almost certainly needs all three — they all indicate ownership of a resource." },
    { id: "oop-v3", question: "Overloading vs overriding?", answer: "Overloading: same name, different signature, same scope, compile-time. Overriding: same signature, virtual, base/derived scopes, runtime dispatch." },
    { id: "oop-v4", question: "What is 'this' inside a static member function?", answer: "It doesn't exist — static members belong to the class, not any object, so there is no this pointer." },
    { id: "oop-v5", question: "Why does C++ allow multiple inheritance when Java forbids it?", answer: "C++ trusts the programmer and provides virtual inheritance to tame the diamond; Java avoids the complexity by allowing multiple interface inheritance only." },
    { id: "oop-v6", question: "What is RAII?", answer: "Resource Acquisition Is Initialisation: acquire resources in constructors, release in destructors — stack unwinding then guarantees cleanup even during exceptions." },
  ],
  roadmap: [
    "oop-u1-c1-t1", "oop-u1-c1-t2", "oop-u1-c1-t3",
    "oop-u2-c1-t1", "oop-u2-c1-t2", "oop-u2-c1-t3",
    "oop-u3-c1-t1", "oop-u3-c1-t2", "oop-u3-c1-t3",
    "oop-u4-c1-t1", "oop-u4-c1-t2", "oop-u4-c1-t3",
  ],
};
