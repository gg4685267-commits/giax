// @ts-nocheck
import { Subject } from "../../types";

export const pythonProgramming: Subject = {
  id: "python",
  code: "CS302",
  name: "Python Programming",
  shortName: "Python",
  semester: 3,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-blue-500",
  description: "A comprehensive course covering the foundations of Python programming, encompassing core syntax, data structures, object-oriented concepts, exception handling, and standard libraries.",
  tags: ["core", "programming", "python", "oop"],
  hasLab: true,
  unitCount: 5,
  topicCount: 23,
  units: [
    {
      id: "python-u1",
      number: 1,
      title: "Introduction and Python Basics",
      weightage: 20,
      outcomes: [
        "Understand Python's architecture and execution model.",
        "Use basic data types, variables, and operators.",
        "Implement control flow using conditional statements and loops.",
        "Analyze the performance of basic control structures."
      ],
      chapters: [
        {
          id: "python-u1-c1",
          title: "Getting Started with Python",
          topics: [
            {
              id: "python-u1-c1-t1",
              title: "Features and History of Python",
              objectives: [
                "Describe the core features of Python.",
                "Understand the difference between interpreted and compiled languages.",
                "Trace the evolution of Python from version 1 to 3."
              ],
              prerequisites: [],
              difficulty: 1,
              importance: 2,
              estMinutes: 30,
              notes: [
                "Python is an interpreted, high-level, dynamically typed language.",
                "Created by Guido van Rossum, released in 1991.",
                "Supports multiple programming paradigms: procedural, OOP, and functional.",
                "Garbage collected for automatic memory management.",
                "Python uses indentation for scoping instead of braces.",
                "CPython is the reference implementation written in C.",
                "Python 2 and Python 3 are incompatible in many aspects (e.g., print statement vs function)."
              ],
              commonMistakes: [
                "Thinking Python compiles directly to machine code (it compiles to bytecode first).",
                "Assuming Python 2 code will run flawlessly on Python 3 interpreters."
              ],
              examTips: [
                "List at least 5 features: easy to learn, dynamically typed, interpreted, large standard library, cross-platform.",
                "Mention the 'batteries included' philosophy."
              ]
            },
            {
              id: "python-u1-c1-t2",
              title: "Data Types and Variables",
              objectives: [
                "Declare variables and understand dynamic typing.",
                "Work with basic data types like int, float, bool, and None.",
                "Understand variable naming rules and conventions."
              ],
              prerequisites: ["python-u1-c1-t1"],
              difficulty: 1,
              importance: 3,
              estMinutes: 45,
              notes: [
                "Variables don't require explicit type declarations.",
                "Basic types: `int` (no max limit), `float` (IEEE 754 double precision), `complex`.",
                "`bool` represents `True` or `False`.",
                "`None` is a special type representing absence of a value.",
                "Variables are references to objects, not memory locations containing values directly.",
                "Python strongly types its objects, meaning operations between incompatible types (like string and int) raise TypeError.",
                "Type hinting (e.g., `x: int = 5`) is available but not enforced at runtime."
              ],
              commonMistakes: [
                "Using reserved keywords as variable names.",
                "Confusing assignment `=` with equality `==`.",
                "Concatenating strings with integers without explicit conversion."
              ],
              examTips: [
                "Know how the `type()` and `id()` functions work.",
                "Be ready to explain how Python handles large integers automatically."
              ]
            },
            {
              id: "python-u1-c1-t3",
              title: "Input and Output",
              objectives: [
                "Read input from the user.",
                "Format output using various techniques."
              ],
              prerequisites: ["python-u1-c1-t2"],
              difficulty: 1,
              importance: 2,
              estMinutes: 30,
              notes: [
                "`input(prompt)` always returns a string; must be cast for math operations.",
                "`print()` has parameters like `sep`, `end`, `file`, and `flush`.",
                "String formatting techniques: `%` formatting (old), `str.format()` (newer), and f-strings (f'{var}', newest and fastest)."
              ],
              commonMistakes: [
                "Forgetting to cast input to `int` or `float` when doing math.",
                "Using wrong syntax in f-strings."
              ],
              examTips: [
                "F-strings are heavily preferred in modern Python code. Know their syntax well."
              ]
            }
          ]
        },
        {
          id: "python-u1-c2",
          title: "Operators and Control Flow",
          topics: [
            {
              id: "python-u1-c2-t1",
              title: "Operators",
              objectives: [
                "Use arithmetic, relational, logical, and bitwise operators.",
                "Understand operator precedence."
              ],
              prerequisites: ["python-u1-c1-t2"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Arithmetic: `+`, `-`, `*`, `/`, `//` (floor div), `%` (mod), `**` (exp).",
                "Logical: `and`, `or`, `not`.",
                "Identity: `is`, `is not` (checks memory address).",
                "Membership: `in`, `not in`.",
                "Bitwise: `&`, `|`, `^`, `~`, `<<`, `>>`.",
                "Chained comparisons are valid (e.g., `1 < x < 10`)."
              ],
              commonMistakes: [
                "Confusing `/` (float division) with `//` (integer division).",
                "Using `^` for exponentiation instead of `**`."
              ],
              examTips: [
                "Expect questions comparing `==` (value equality) and `is` (identity)."
              ]
            },
            {
              id: "python-u1-c2-t2",
              title: "Conditional Statements",
              objectives: [
                "Write if-elif-else structures.",
                "Use ternary operators."
              ],
              prerequisites: ["python-u1-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 40,
              notes: [
                "`if`, `elif`, `else` rely on indentation to define blocks.",
                "Truthiness: `None`, `False`, `0`, `\"\"`, `[]`, `{}`, `()` evaluate to False.",
                "Ternary operator: `value_if_true if condition else value_if_false`."
              ],
              commonMistakes: [
                "Indentation errors (mixing spaces and tabs).",
                "Writing `else if` instead of `elif`."
              ],
              examTips: [
                "Be prepared to simplify complex nested if statements using logical operators."
              ]
            },
            {
              id: "python-u1-c2-t3",
              title: "Loops and Iteration",
              objectives: [
                "Implement for and while loops.",
                "Use break, continue, and pass statements.",
                "Use the else clause with loops."
              ],
              prerequisites: ["python-u1-c2-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "`for` loop iterates over sequences (iterables like lists, strings).",
                "`range(start, stop, step)` generates a sequence of numbers (lazy evaluation).",
                "`while` loop continues until a condition becomes false.",
                "`break` exits loop, `continue` skips iteration.",
                "`pass` is a null statement used as a placeholder.",
                "Loops can have an `else` block which executes if the loop completes normally (i.e., not exited via `break`)."
              ],
              commonMistakes: [
                "Infinite loops due to missing update in while condition.",
                "Misunderstanding the `else` block on a `for` loop."
              ],
              examTips: [
                "Be prepared to dry-run nested loop code snippets and write their output.",
                "Explain the exact scenario when a for-else block's else clause is skipped."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "python-u2",
      number: 2,
      title: "Functions and Strings",
      weightage: 20,
      outcomes: [
        "Define and invoke user-defined functions.",
        "Comprehend argument passing mechanisms and variable scopes.",
        "Manipulate strings using built-in methods.",
        "Write recursive functions."
      ],
      chapters: [
        {
          id: "python-u2-c1",
          title: "Functions",
          topics: [
            {
              id: "python-u2-c1-t1",
              title: "Function Definitions and Arguments",
              objectives: [
                "Create functions using the `def` keyword.",
                "Pass positional, keyword, and default arguments."
              ],
              prerequisites: ["python-u1-c2-t3"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Functions are defined with `def function_name(args):`.",
                "Default arguments must follow non-default ones.",
                "`*args` collects arbitrary positional arguments into a tuple.",
                "`**kwargs` collects arbitrary keyword arguments into a dictionary.",
                "Functions can return multiple values as a tuple."
              ],
              commonMistakes: [
                "Using mutable objects (like lists) as default arguments, which persists across calls.",
                "Putting default arguments before positional arguments."
              ],
              examTips: [
                "Explain `*args` and `**kwargs` with a coding example."
              ]
            },
            {
              id: "python-u2-c1-t2",
              title: "Scope and Closures",
              objectives: [
                "Understand local, global, and nonlocal scope.",
                "Understand nested functions and closures."
              ],
              prerequisites: ["python-u2-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 60,
              notes: [
                "LEGB Rule for scope resolution: Local, Enclosing, Global, Built-in.",
                "Use `global` keyword to modify global variables inside a function.",
                "Use `nonlocal` to modify enclosing scope variables.",
                "A closure is an inner function that remembers the state of its enclosing environment."
              ],
              commonMistakes: [
                "Trying to modify a global variable locally without declaring it global (creates a local variable instead)."
              ],
              examTips: [
                "Be ready to trace variable values through nested functions."
              ]
            },
            {
              id: "python-u2-c1-t3",
              title: "Recursion and Lambdas",
              objectives: [
                "Write recursive functions.",
                "Create anonymous functions using lambda.",
                "Use higher-order functions like map, filter, and reduce."
              ],
              prerequisites: ["python-u2-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 50,
              notes: [
                "Recursion needs a base case to prevent `RecursionError`.",
                "`lambda args: expression` creates an inline, one-line function.",
                "`map(func, iterable)` applies func to all items.",
                "`filter(func, iterable)` returns items where func is True.",
                "`functools.reduce` applies a rolling computation to sequential pairs of values in an iterable."
              ],
              commonMistakes: [
                "Forgetting the base case in recursion.",
                "Writing complex lambdas (they should be simple one-liners)."
              ],
              examTips: [
                "Factorial, Fibonacci, or Tower of Hanoi are standard exam recursion questions."
              ]
            }
          ]
        },
        {
          id: "python-u2-c2",
          title: "Strings",
          topics: [
            {
              id: "python-u2-c2-t1",
              title: "String Operations and Methods",
              objectives: [
                "Understand string immutability.",
                "Perform slicing and indexing.",
                "Use built-in string methods."
              ],
              prerequisites: ["python-u1-c1-t2"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Strings are immutable sequences of Unicode characters.",
                "Indexing starts at 0, negative indexing starts at -1.",
                "Slicing syntax: `string[start:stop:step]`.",
                "Common methods: `split()`, `join()`, `strip()`, `replace()`, `find()`, `upper()`, `lower()`, `startswith()`."
              ],
              commonMistakes: [
                "Trying to mutate a string directly (e.g., `s[0] = 'a'`).",
                "Off-by-one errors in slicing; remember `stop` index is exclusive."
              ],
              examTips: [
                "Write code to reverse a string (`s[::-1]`) or check for palindrome."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "python-u3",
      number: 3,
      title: "Data Structures",
      weightage: 25,
      outcomes: [
        "Utilize lists and tuples for sequential data.",
        "Apply sets for unique items and set operations.",
        "Implement dictionaries for key-value pair mapping.",
        "Choose the correct data structure for a given problem."
      ],
      chapters: [
        {
          id: "python-u3-c1",
          title: "Lists and Tuples",
          topics: [
            {
              id: "python-u3-c1-t1",
              title: "Lists and List Comprehensions",
              objectives: [
                "Create, modify, and iterate over lists.",
                "Use list comprehensions for concise code.",
                "Understand shallow vs deep copies."
              ],
              prerequisites: ["python-u1-c2-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 70,
              notes: [
                "Lists are mutable, ordered collections.",
                "Methods: `append()`, `extend()`, `insert()`, `remove()`, `pop()`, `sort()`.",
                "List comprehensions: `[expr for item in iterable if condition]`.",
                "`copy()` or `list[:]` makes a shallow copy. `copy.deepcopy()` is needed for nested lists."
              ],
              commonMistakes: [
                "Modifying a list while iterating over it.",
                "Assigning `list2 = list1` and expecting a deep copy (it creates a reference)."
              ],
              examTips: [
                "Always use list comprehensions when asked for a concise one-liner to filter or map data."
              ]
            },
            {
              id: "python-u3-c1-t2",
              title: "Tuples",
              objectives: [
                "Differentiate between lists and tuples.",
                "Perform tuple packing and unpacking."
              ],
              prerequisites: ["python-u3-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 30,
              notes: [
                "Tuples are immutable, ordered collections.",
                "Defined using parentheses `()`, or simply comma-separated values.",
                "Single element tuple requires a trailing comma: `(1,)`.",
                "Tuple unpacking: `a, b, c = (1, 2, 3)`.",
                "Memory efficient and faster than lists; safe for keys in dictionaries."
              ],
              commonMistakes: [
                "Forgetting the comma for a single-element tuple.",
                "Trying to modify tuple elements."
              ],
              examTips: [
                "Compare List vs Tuple (Mutability, Syntax, Memory, Use-cases)."
              ]
            }
          ]
        },
        {
          id: "python-u3-c2",
          title: "Sets and Dictionaries",
          topics: [
            {
              id: "python-u3-c2-t1",
              title: "Dictionaries",
              objectives: [
                "Store and retrieve key-value pairs.",
                "Iterate over dictionary keys, values, and items."
              ],
              prerequisites: ["python-u1-c2-t3"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Dictionaries are unordered (ordered in Python 3.7+), mutable collections of key-value pairs.",
                "Keys must be immutable (string, int, tuple). Values can be anything.",
                "Accessing with `d.get(key, default)` avoids `KeyError`.",
                "Methods: `keys()`, `values()`, `items()`, `update()`, `pop()`, `setdefault()`.",
                "Dictionary comprehension: `{k: v for k, v in iterable}`."
              ],
              commonMistakes: [
                "Using a mutable list as a dictionary key.",
                "Accessing non-existent keys using bracket notation without checking first."
              ],
              examTips: [
                "Understand how to invert a dictionary (swap keys and values)."
              ]
            },
            {
              id: "python-u3-c2-t2",
              title: "Sets",
              objectives: [
                "Perform mathematical set operations (union, intersection).",
                "Understand the use cases of sets for deduplication."
              ],
              prerequisites: ["python-u3-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Sets are unordered, mutable collections of unique elements.",
                "Elements inside a set must be immutable (hashable).",
                "Operations: `|` (union), `&` (intersection), `-` (difference), `^` (symmetric difference).",
                "Empty set is `set()`, not `{}` (which is an empty dict).",
                "Set comprehension: `{expr for item in iterable}`."
              ],
              commonMistakes: [
                "Initializing an empty set with `{}`.",
                "Expecting items in a set to maintain insertion order."
              ],
              examTips: [
                "Using `set(list)` is the easiest way to remove duplicates from a list."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "python-u4",
      number: 4,
      title: "File Handling and Modules",
      weightage: 15,
      outcomes: [
        "Perform read/write operations on text and binary files.",
        "Implement robust exception handling using try-except blocks.",
        "Import and utilize built-in and user-defined modules."
      ],
      chapters: [
        {
          id: "python-u4-c1",
          title: "File I/O",
          topics: [
            {
              id: "python-u4-c1-t1",
              title: "Reading and Writing Files",
              objectives: [
                "Open files in various modes (r, w, a, b).",
                "Read and write data.",
                "Use context managers (`with` statement)."
              ],
              prerequisites: ["python-u2-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 50,
              notes: [
                "`open('filename.txt', 'mode')` returns a file object.",
                "Modes: 'r' (read), 'w' (write/overwrite), 'a' (append), 'b' (binary).",
                "Methods: `read()`, `readline()`, `readlines()`, `write()`, `writelines()`.",
                "`with open(...) as f:` ensures the file is automatically closed even if exceptions occur.",
                "Use `seek()` and `tell()` to manage file pointer position."
              ],
              commonMistakes: [
                "Forgetting to close a file when not using `with`.",
                "Using 'w' mode when intending to append (it overwrites)."
              ],
              examTips: [
                "Write a snippet to count words or lines in a file, ignoring empty lines."
              ]
            },
            {
              id: "python-u4-c1-t2",
              title: "CSV and JSON Handling",
              objectives: [
                "Read and write CSV files using the `csv` module.",
                "Serialize and deserialize JSON data."
              ],
              prerequisites: ["python-u4-c1-t1"],
              difficulty: 3,
              importance: 3,
              estMinutes: 45,
              notes: [
                "`csv.reader` and `csv.writer` work with sequences.",
                "`csv.DictReader` and `csv.DictWriter` work with dictionaries.",
                "`json.dumps()` / `json.loads()` for strings.",
                "`json.dump()` / `json.load()` for file objects."
              ],
              commonMistakes: [
                "Not specifying `newline=''` when writing CSV files in Python 3 (causes double spacing)."
              ],
              examTips: [
                "JSON maps naturally to Python dictionaries."
              ]
            }
          ]
        },
        {
          id: "python-u4-c2",
          title: "Exception Handling and Modules",
          topics: [
            {
              id: "python-u4-c2-t1",
              title: "Exceptions",
              objectives: [
                "Catch exceptions using try, except, else, and finally.",
                "Raise custom exceptions."
              ],
              prerequisites: ["python-u1-c2-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Exceptions halt normal execution when errors occur.",
                "`try` block lets you test a block of code for errors.",
                "`except` handles the error.",
                "`else` executes if no exception occurs.",
                "`finally` executes regardless of the result (often used for cleanup).",
                "`raise ValueError(\"msg\")` throws a custom exception.",
                "Can define custom exceptions by subclassing `Exception`."
              ],
              commonMistakes: [
                "Using a bare `except:` clause (catches SystemExit/KeyboardInterrupt too, bad practice)."
              ],
              examTips: [
                "Explain the order of execution in try-except-else-finally under different error scenarios."
              ]
            },
            {
              id: "python-u4-c2-t2",
              title: "Modules and Packages",
              objectives: [
                "Import modules using `import` and `from ... import`.",
                "Understand the `if __name__ == '__main__':` paradigm.",
                "Use standard libraries (math, os, sys, random, datetime)."
              ],
              prerequisites: ["python-u2-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "A module is a file containing Python code. A package is a directory of modules with an `__init__.py`.",
                "`import module`, `import module as alias`, `from module import func`.",
                "`__name__ == '__main__'` checks if the script is run directly or imported.",
                "`pip` is the standard package manager for installing third-party packages."
              ],
              commonMistakes: [
                "Circular imports between modules.",
                "Naming a script the same as a standard module (e.g., `math.py`), shadowing it."
              ],
              examTips: [
                "Know the purpose of `sys.argv` for command-line arguments."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "python-u5",
      number: 5,
      title: "Object-Oriented Programming and Advanced Topics",
      weightage: 20,
      outcomes: [
        "Design classes and instantiate objects.",
        "Apply inheritance and polymorphism.",
        "Implement encapsulation and magic methods.",
        "Understand generators and decorators."
      ],
      chapters: [
        {
          id: "python-u5-c1",
          title: "Classes and Objects",
          topics: [
            {
              id: "python-u5-c1-t1",
              title: "Basics of OOP",
              objectives: [
                "Define classes and create objects.",
                "Use the `__init__` constructor and `self`."
              ],
              prerequisites: ["python-u2-c1-t1", "python-u3-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "OOP bundles data (attributes) and behavior (methods) into objects.",
                "`class ClassName:` defines a class.",
                "`self` represents the instance of the class (like `this` in Java/C++).",
                "`__init__(self)` is the constructor method called upon instantiation.",
                "Class attributes are shared across all instances; instance attributes are specific to each object."
              ],
              commonMistakes: [
                "Forgetting `self` as the first argument in instance methods."
              ],
              examTips: [
                "Define a simple class (e.g., Student or BankAccount) with methods to mutate state."
              ]
            },
            {
              id: "python-u5-c1-t2",
              title: "Encapsulation and Magic Methods",
              objectives: [
                "Implement private members.",
                "Override magic methods (dunder methods)."
              ],
              prerequisites: ["python-u5-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 50,
              notes: [
                "Prefixing with a single underscore `_` implies protected (convention).",
                "Prefixing with double underscore `__` triggers name mangling (pseudo-private).",
                "Magic methods (`__str__`, `__repr__`, `__add__`, `__len__`) allow operator overloading and custom string representations.",
                "`@property` decorator allows for getter/setter style encapsulation."
              ],
              commonMistakes: [
                "Thinking Python has strict access modifiers; it doesn't, it relies on conventions and name mangling."
              ],
              examTips: [
                "Know the difference between `__str__` (readable) and `__repr__` (unambiguous representation)."
              ]
            }
          ]
        },
        {
          id: "python-u5-c2",
          title: "Inheritance and Polymorphism",
          topics: [
            {
              id: "python-u5-c2-t1",
              title: "Inheritance",
              objectives: [
                "Implement single and multiple inheritance.",
                "Use the `super()` function."
              ],
              prerequisites: ["python-u5-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Inheritance allows a class (child) to acquire properties of another class (parent).",
                "Syntax: `class Child(Parent):`.",
                "`super().__init__()` calls the parent's constructor.",
                "Multiple inheritance is supported: `class Child(Parent1, Parent2):`.",
                "MRO (Method Resolution Order) determines how methods are searched in multiple inheritance (uses C3 Linearization)."
              ],
              commonMistakes: [
                "Not calling the parent's `__init__` in the child's `__init__`."
              ],
              examTips: [
                "Questions often ask to trace output of overridden methods in a class hierarchy."
              ]
            },
            {
              id: "python-u5-c2-t2",
              title: "Polymorphism and Abstract Classes",
              objectives: [
                "Understand method overriding.",
                "Implement abstract base classes (ABC)."
              ],
              prerequisites: ["python-u5-c2-t1"],
              difficulty: 4,
              importance: 3,
              estMinutes: 50,
              notes: [
                "Polymorphism allows methods to do different things based on the object calling them.",
                "Achieved via Method Overriding (Python does not support traditional Method Overloading natively).",
                "Abstract classes cannot be instantiated and force subclasses to implement certain methods.",
                "Requires importing `ABC` and `@abstractmethod` from the `abc` module."
              ],
              commonMistakes: [
                "Attempting to instantiate an abstract class."
              ],
              examTips: [
                "Explain the `abc` module and write a simple abstract class example."
              ]
            },
            {
              id: "python-u5-c2-t3",
              title: "Iterators, Generators, and Decorators",
              objectives: [
                "Create iterators using `__iter__` and `__next__`.",
                "Write generator functions using `yield`.",
                "Write function decorators."
              ],
              prerequisites: ["python-u5-c1-t1"],
              difficulty: 5,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Generators evaluate lazily and maintain state between calls.",
                "Defined using `yield` instead of `return`.",
                "Highly memory efficient for large datasets.",
                "Decorators modify or enhance functions without changing their source code.",
                "Decorators use the `@decorator_name` syntax above a function definition."
              ],
              commonMistakes: [
                "Forgetting to return the inner wrapper function in a decorator.",
                "Confusing generator expressions `(x for x in...)` with tuples."
              ],
              examTips: [
                "Explain the memory advantage of a generator over a list comprehension for a billion items."
              ]
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      id: "py-f1",
      title: "List Comprehension Syntax",
      expression: "[expression for item in iterable if condition]",
      description: "Concise way to create lists based on existing iterables.",
      unitNumber: 3,
      tags: ["lists", "syntax"]
    },
    {
      id: "py-f2",
      title: "Dictionary Comprehension Syntax",
      expression: "{key_expression: value_expression for item in iterable if condition}",
      description: "Concise way to create dictionaries from iterables.",
      unitNumber: 3,
      tags: ["dictionaries", "syntax"]
    },
    {
      id: "py-f3",
      title: "Lambda Function Syntax",
      expression: "lambda arguments: expression",
      description: "Anonymous inline functions.",
      unitNumber: 2,
      tags: ["functions", "syntax"]
    },
    {
      id: "py-f4",
      title: "Ternary Operator Syntax",
      expression: "value_if_true if condition else value_if_false",
      description: "Inline conditional evaluation.",
      unitNumber: 1,
      tags: ["conditionals", "syntax"]
    }
  ],
  codeSnippets: [
    {
      id: "py-code1",
      title: "File Word Count",
      language: "python",
      code: `def count_words(filepath):\n    try:\n        with open(filepath, 'r') as file:\n            text = file.read()\n            words = text.split()\n            return len(words)\n    except FileNotFoundError:\n        return -1`,
      explanation: "Safely opens a file using 'with', reads the content, splits it into words based on whitespace, and handles the case where the file doesn't exist.",
      topicId: "python-u4-c1-t1"
    },
    {
      id: "py-code2",
      title: "Class Inheritance Example",
      language: "python",
      code: `class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n        \n    def work(self):\n        return f"{self.name} is working."\n\nclass Developer(Employee):\n    def __init__(self, name, salary, language):\n        super().__init__(name, salary)\n        self.language = language\n        \n    def work(self):\n        return f"{self.name} is writing code in {self.language}."`,
      explanation: "Demonstrates single inheritance, `super()` to initialize parent attributes, and method overriding for polymorphism.",
      topicId: "python-u5-c2-t1"
    },
    {
      id: "py-code3",
      title: "Factorial Recursion",
      language: "python",
      code: `def factorial(n):\n    if n == 0 or n == 1:\n        return 1\n    return n * factorial(n - 1)`,
      explanation: "A classic recursive function with a base case to prevent stack overflow.",
      topicId: "python-u2-c1-t3"
    },
    {
      id: "py-code4",
      title: "Using Decorators",
      language: "python",
      code: `def my_decorator(func):\n    def wrapper():\n        print("Something is happening before the function is called.")\n        func()\n        print("Something is happening after the function is called.")\n    return wrapper\n\n@my_decorator\ndef say_hello():\n    print("Hello!")\n\nsay_hello()`,
      explanation: "Decorators modify the behavior of a function. The wrapper function executes logic before and after the decorated function.",
      topicId: "python-u5-c2-t3"
    },
    {
      id: "py-code5",
      title: "Fibonacci Generator",
      language: "python",
      code: `def fib_gen(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\n# Usage:\nfor num in fib_gen(5):\n    print(num) # Prints 0, 1, 1, 2, 3`,
      explanation: "A generator function uses yield to return a series of values lazily.",
      topicId: "python-u5-c2-t3"
    }
  ],
  pyqs: [
    {
      id: "pyq-1",
      question: "Explain the difference between mutable and immutable data types in Python with examples.",
      years: [2021, 2023],
      marks: 5,
      unitNumber: 1,
      topicId: "python-u1-c1-t2",
      important: true,
      hint: "List, Dictionary, Set are mutable. Integer, String, Tuple are immutable. Explain what happens in memory when an immutable object is modified."
    },
    {
      id: "pyq-2",
      question: "What are *args and **kwargs? Write a function that accepts both and prints them.",
      years: [2022],
      marks: 5,
      unitNumber: 2,
      topicId: "python-u2-c1-t1",
      important: true,
      hint: "*args catches positional arguments as a tuple. **kwargs catches keyword arguments as a dictionary."
    },
    {
      id: "pyq-3",
      question: "Discuss the Exception handling mechanism in Python. Explain try, except, else, and finally blocks with a suitable code example.",
      years: [2020, 2022, 2023],
      marks: 10,
      unitNumber: 4,
      topicId: "python-u4-c2-t1",
      important: true,
      hint: "Remember to explain when `else` and `finally` are executed."
    },
    {
      id: "pyq-4",
      question: "What is multiple inheritance? Write a Python program to demonstrate multiple inheritance and explain the concept of MRO (Method Resolution Order).",
      years: [2021, 2023],
      marks: 10,
      unitNumber: 5,
      topicId: "python-u5-c2-t1",
      important: true,
      hint: "Show class C inheriting from A and B. Use `C.mro()` or `C.__mro__` to explain the order."
    },
    {
      id: "pyq-5",
      question: "Write a Python script to copy the contents of one file to another, ignoring any lines that start with a '#' character.",
      years: [2020, 2021],
      marks: 7,
      unitNumber: 4,
      topicId: "python-u4-c1-t1",
      important: false,
      hint: "Use `with open(...)` for both input and output files. Check `line.startswith('#')`."
    },
    {
      id: "pyq-6",
      question: "Explain the LEGB rule for scope resolution in Python with an example.",
      years: [2019, 2022],
      marks: 5,
      unitNumber: 2,
      topicId: "python-u2-c1-t2",
      important: true,
      hint: "LEGB stands for Local, Enclosing, Global, and Built-in."
    },
    {
      id: "pyq-7",
      question: "What is a generator in Python? How is it different from a normal function? Provide an example.",
      years: [2021, 2023],
      marks: 6,
      unitNumber: 5,
      topicId: "python-u5-c2-t3",
      important: true,
      hint: "Focus on the `yield` keyword and memory efficiency (lazy evaluation)."
    }
  ],
  quizBank: [
    {
      id: "q-1",
      question: "Which of the following data types is immutable in Python?",
      options: ["List", "Dictionary", "Set", "Tuple"],
      answerIndex: 3,
      explanation: "Tuples cannot be modified after they are created, unlike lists, dicts, and sets.",
      topicId: "python-u3-c1-t2",
      difficulty: 1
    },
    {
      id: "q-2",
      question: "What is the output of `print(type([]))`?",
      options: ["<class 'list'>", "<class 'tuple'>", "<class 'dict'>", "<class 'set'>"],
      answerIndex: 0,
      explanation: "Square brackets `[]` represent a list in Python.",
      topicId: "python-u3-c1-t1",
      difficulty: 1
    },
    {
      id: "q-3",
      question: "How do you access the value associated with the key 'name' in a dictionary `d`?",
      options: ["d.name", "d{'name'}", "d['name']", "d('name')"],
      answerIndex: 2,
      explanation: "Dictionary values are accessed using bracket notation with the key.",
      topicId: "python-u3-c2-t1",
      difficulty: 1
    },
    {
      id: "q-4",
      question: "What keyword is used to raise an exception manually?",
      options: ["throw", "catch", "raise", "except"],
      answerIndex: 2,
      explanation: "Python uses `raise` to manually trigger exceptions.",
      topicId: "python-u4-c2-t1",
      difficulty: 2
    },
    {
      id: "q-5",
      question: "What is the purpose of the `__init__` method in a class?",
      options: ["To clear the object from memory", "To initialize object attributes", "To define a class method", "To convert an object to a string"],
      answerIndex: 1,
      explanation: "`__init__` is the constructor method used to initialize instance variables when an object is created.",
      topicId: "python-u5-c1-t1",
      difficulty: 2
    },
    {
      id: "q-6",
      question: "Which block of a try-except structure always executes?",
      options: ["try", "except", "else", "finally"],
      answerIndex: 3,
      explanation: "The `finally` block always executes, making it ideal for resource cleanup (like closing files).",
      topicId: "python-u4-c2-t1",
      difficulty: 2
    },
    {
      id: "q-7",
      question: "What will `print(3 // 2)` output?",
      options: ["1.5", "1", "2", "Error"],
      answerIndex: 1,
      explanation: "`//` performs floor division, returning the integer part of the quotient.",
      topicId: "python-u1-c2-t1",
      difficulty: 2
    },
    {
      id: "q-8",
      question: "What does the `yield` keyword do in Python?",
      options: ["Exits the program immediately", "Returns a value and suspends function execution", "Raises an exception", "Imports a module"],
      answerIndex: 1,
      explanation: "`yield` is used in generators to return a value to the caller while maintaining the function's state for subsequent calls.",
      topicId: "python-u5-c2-t3",
      difficulty: 3
    },
    {
      id: "q-9",
      question: "What is MRO in Python?",
      options: ["Method Resolution Order", "Memory Routing Optimization", "Module Rendering Operation", "Main Recursive Object"],
      answerIndex: 0,
      explanation: "Method Resolution Order defines the order in which base classes are searched when executing a method in multiple inheritance.",
      topicId: "python-u5-c2-t1",
      difficulty: 3
    },
    {
      id: "q-10",
      question: "Which of these is the correct way to copy a list `a` into a new list `b` without linking them?",
      options: ["b = a", "b = a.copy()", "b = list(a)", "Both b and c"],
      answerIndex: 3,
      explanation: "Both `a.copy()` and `list(a)` create a shallow copy of the list. `b = a` just creates a new reference to the same list.",
      topicId: "python-u3-c1-t1",
      difficulty: 2
    }
  ],
  flashcards: [
    {
      id: "fc-1",
      front: "What is the difference between `==` and `is`?",
      back: "`==` checks if the values are equal. `is` checks if they refer to the exact same object in memory.",
      topicId: "python-u1-c2-t1"
    },
    {
      id: "fc-2",
      front: "What does the `pass` statement do?",
      back: "It is a null operation. It serves as a placeholder when a statement is required syntactically, but no code needs to be executed.",
      topicId: "python-u1-c2-t3"
    },
    {
      id: "fc-3",
      front: "Explain the LEGB rule.",
      back: "It dictates Python's scope resolution order: Local, Enclosing, Global, Built-in.",
      topicId: "python-u2-c1-t2"
    },
    {
      id: "fc-4",
      front: "What is a dictionary comprehension?",
      back: "A concise way to create dictionaries. E.g., `{x: x**2 for x in range(5)}` creates `{0:0, 1:1, 2:4, 3:9, 4:16}`.",
      topicId: "python-u3-c2-t1"
    },
    {
      id: "fc-5",
      front: "What is a magic method (dunder method)?",
      back: "Methods surrounded by double underscores (like `__init__` or `__str__`). They allow you to define behavior for built-in operations on your custom objects.",
      topicId: "python-u5-c1-t2"
    },
    {
      id: "fc-6",
      front: "What is the use of `zip()` function?",
      back: "It takes iterables, aggregates them in a tuple, and returns an iterator of tuples. Great for iterating through multiple lists in parallel.",
      topicId: "python-u3-c1-t1"
    },
    {
      id: "fc-7",
      front: "How do you handle an arbitrary number of keyword arguments in a function?",
      back: "Use `**kwargs` in the function definition. It collects keyword arguments into a dictionary.",
      topicId: "python-u2-c1-t1"
    }
  ],
  labs: [
    {
      id: "lab-1",
      title: "Control Flow and Functions",
      objective: "Write programs using loops, conditionals, and functions.",
      tasks: [
        "Write a function to generate the first N terms of the Fibonacci sequence.",
        "Create a prime number checker function.",
        "Write a script that takes user input and uses a dictionary to count the frequency of each character."
      ],
      difficulty: 2,
      estMinutes: 90,
      vivaFollowUps: [
        "What is the time complexity of your prime checker?",
        "How would you optimize the Fibonacci function using memoization?"
      ]
    },
    {
      id: "lab-2",
      title: "File Handling and Data Structures",
      objective: "Read real-world data from a file, process it using lists/dicts, and write results to a new file.",
      tasks: [
        "Read a CSV file containing student marks (without using pandas).",
        "Calculate the average marks for each student.",
        "Write the student names and their grades (A, B, C) to a new text file."
      ],
      difficulty: 3,
      estMinutes: 120,
      vivaFollowUps: [
        "What happens if the input file does not exist?",
        "How did you handle the header row of the CSV?",
        "Why is it better to use a dictionary for mapping grades rather than long if-elif chains?"
      ]
    },
    {
      id: "lab-3",
      title: "Object-Oriented Design and Decorators",
      objective: "Model a simple system using OOP concepts and write a custom decorator.",
      tasks: [
        "Create a base class `Shape` with an abstract method `area()`.",
        "Implement subclasses `Circle` and `Rectangle` that override `area()`.",
        "Write a class `Canvas` that can hold multiple shapes and calculate the total area.",
        "Write a `@timer` decorator to measure how long the area calculation takes."
      ],
      difficulty: 4,
      estMinutes: 120,
      vivaFollowUps: [
        "What is polymorphism and where is it used in this code?",
        "How did you enforce that `Shape` cannot be instantiated directly?",
        "Explain how the wrapper inside your decorator accesses the original function arguments."
      ]
    }
  ],
  viva: [
    {
      id: "viva-1",
      question: "Why is Python called a dynamically typed language?",
      answer: "Because you don't need to declare the type of a variable when you create one. The interpreter infers the type at runtime based on the assigned value."
    },
    {
      id: "viva-2",
      question: "How does memory management work in Python?",
      answer: "Python manages memory automatically using reference counting and a garbage collector that detects and cleans up reference cycles."
    },
    {
      id: "viva-3",
      question: "What is a decorator?",
      answer: "A decorator is a function that takes another function and extends its behavior without explicitly modifying it. It's often used for logging, access control, or caching."
    },
    {
      id: "viva-4",
      question: "Difference between `append()` and `extend()` in lists?",
      answer: "`append()` adds its argument as a single element to the end of a list. `extend()` iterates over its argument and adds each element to the list."
    },
    {
      id: "viva-5",
      question: "What is the purpose of the `__str__` method?",
      answer: "`__str__` returns a human-readable string representation of an object, intended for end-users. It is called by the `print()` function."
    },
    {
      id: "viva-6",
      question: "Explain the difference between deep and shallow copy.",
      answer: "A shallow copy creates a new object but inserts references into it to the objects found in the original. A deep copy recursively copies the objects found in the original, so changes to nested objects in the copy don't affect the original."
    },
    {
      id: "viva-7",
      question: "What is the GIL (Global Interpreter Lock)?",
      answer: "The GIL is a mutex in CPython that protects access to Python objects, preventing multiple native threads from executing Python bytecodes at once. This makes CPython strictly thread-safe but limits multi-threading for CPU-bound tasks."
    }
  ],
  roadmap: [
    "python-u1-c1-t1",
    "python-u1-c1-t2",
    "python-u1-c1-t3",
    "python-u1-c2-t1",
    "python-u1-c2-t2",
    "python-u1-c2-t3",
    "python-u2-c1-t1",
    "python-u2-c1-t2",
    "python-u2-c1-t3",
    "python-u2-c2-t1",
    "python-u3-c1-t1",
    "python-u3-c1-t2",
    "python-u3-c2-t1",
    "python-u3-c2-t2",
    "python-u4-c1-t1",
    "python-u4-c1-t2",
    "python-u4-c2-t1",
    "python-u4-c2-t2",
    "python-u5-c1-t1",
    "python-u5-c1-t2",
    "python-u5-c2-t1",
    "python-u5-c2-t2",
    "python-u5-c2-t3"
  ]
};
