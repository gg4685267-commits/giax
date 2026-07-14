// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS404 — Web Technologies (Semester 4).
 * Comprehensive full-stack web development encompassing HTML5, CSS3, modern JavaScript (ES6+),
 * React.js frontend, and Node.js/Express backend with MongoDB.
 */
export const webTechnologies: Subject = {
  id: "wt",
  code: "CS404",
  name: "Web Technologies",
  shortName: "Web Tech",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML"],
  color: "text-blue-500",
  description:
    "Comprehensive full-stack web development encompassing HTML5, CSS3, modern JavaScript (ES6+), React.js frontend, and Node.js/Express backend with MongoDB.",
  tags: ["web", "fullstack", "programming", "lab"],
  hasLab: true,
  unitCount: 4,
  topicCount: 19,
  units: [
    {
      id: "wt-u1",
      number: 1,
      title: "Web Fundamentals & UI",
      weightage: 20,
      outcomes: [
        "Understand internet architecture and web protocols",
        "Build semantically correct pages using HTML5",
        "Design responsive and modern layouts using CSS3, Flexbox, and Grid",
      ],
      chapters: [
        {
          id: "wt-u1-c1",
          title: "Internet & Web Architecture",
          topics: [
            {
              id: "wt-u1-c1-t1",
              title: "Web Architecture & Protocols",
              objectives: [
                "Explain the Client-Server model and n-tier architecture",
                "Understand DNS resolution and HTTP/HTTPS protocols",
                "Differentiate between GET and POST requests",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "The web operates on a Client-Server model: browsers (clients) send HTTP requests, servers return HTTP responses.",
                "DNS (Domain Name System) translates human-readable domain names into IP addresses.",
                "HTTP is stateless. HTTPS adds TLS/SSL for encrypted communication.",
                "GET requests retrieve data (parameters in URL, cacheable). POST requests submit data (parameters in body, non-cacheable).",
              ],
              commonMistakes: [
                "Assuming GET and POST are the only HTTP methods (PUT, DELETE, PATCH exist).",
                "Believing HTTPS prevents all attacks (it only encrypts transit, doesn't protect against XSS or bad backend logic).",
              ],
              examTips: [
                "Draw the Client-Server request-response cycle diagram for any architecture question.",
                "A table comparing GET vs POST is a highly probable 5-mark question.",
              ],
            },
            {
              id: "wt-u1-c1-t2",
              title: "HTML5 Semantics & Multimedia",
              objectives: [
                "Use semantic tags (<header>, <footer>, <article>, <section>)",
                "Embed multimedia using <audio> and <video> tags",
                "Create complex web forms with HTML5 input types and validation",
              ],
              prerequisites: ["wt-u1-c1-t1"],
              difficulty: 1,
              importance: 3,
              estMinutes: 50,
              notes: [
                "Semantic HTML improves SEO and accessibility (screen readers) by giving meaning to structure.",
                "Key semantic tags: <nav>, <main>, <aside>, <figure>, <figcaption>.",
                "HTML5 forms introduced native validation (required, pattern) and types (email, date, range, color).",
                "The <video> and <audio> tags support multiple source formats for cross-browser compatibility.",
              ],
              commonMistakes: [
                "Using <div> for everything (div soup) instead of semantic tags.",
                "Forgetting the 'controls' attribute in <video> or <audio>, making them invisible or unplayable.",
              ],
              examTips: [
                "Be prepared to write a complete HTML5 boilerplate structure.",
                "Know the difference between <section> (thematic grouping) and <article> (independent, self-contained content).",
              ],
            },
          ],
        },
        {
          id: "wt-u1-c2",
          title: "Styling & Responsive Design",
          topics: [
            {
              id: "wt-u1-c2-t1",
              title: "CSS3 Basics & Box Model",
              objectives: [
                "Understand CSS selectors, combinators, and specificity",
                "Explain and calculate dimensions using the CSS Box Model",
                "Apply positioning (static, relative, absolute, fixed, sticky)",
              ],
              prerequisites: ["wt-u1-c1-t2"],
              difficulty: 2,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Box Model: Content → Padding → Border → Margin. Total width = width + left/right padding + left/right border + left/right margin.",
                "box-sizing: border-box includes padding and border in the element's total width/height.",
                "Specificity calculation (Inline, ID, Class/Pseudo-class/Attribute, Element/Pseudo-element).",
                "Position absolute removes the element from the document flow and positions it relative to the nearest positioned ancestor.",
              ],
              commonMistakes: [
                "Confusing margin (outer space) with padding (inner space).",
                "Using position: absolute without setting position: relative on the parent container.",
              ],
              examTips: [
                "Draw the Box Model diagram and label its 4 components.",
                "Be ready to calculate the specificity of a given complex selector like '#header .nav li:hover'.",
              ],
            },
            {
              id: "wt-u1-c2-t2",
              title: "Modern Layouts: Flexbox & CSS Grid",
              objectives: [
                "Create 1D layouts using Flexbox (justify-content, align-items, flex-wrap)",
                "Create 2D layouts using CSS Grid (grid-template-columns/rows, grid-gap)",
                "Choose appropriately between Grid and Flexbox for specific designs",
              ],
              prerequisites: ["wt-u1-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 100,
              notes: [
                "Flexbox is primarily for 1-dimensional layouts (rows OR columns). Key container props: display: flex, flex-direction, justify-content (main axis), align-items (cross axis).",
                "Grid is for 2-dimensional layouts (rows AND columns). Key props: display: grid, grid-template-columns (e.g., repeat(3, 1fr)).",
                "The 'fr' unit in Grid represents a fraction of the available space in the grid container.",
                "Flex items can grow/shrink using the flex property (flex-grow, flex-shrink, flex-basis).",
              ],
              commonMistakes: [
                "Applying Flexbox item properties (like align-self) to the flex container.",
                "Overcomplicating layouts by using Grid when a simple Flexbox would suffice.",
              ],
              examTips: [
                "Write the CSS to perfectly center a div inside another div using Flexbox (display: flex; justify-content: center; align-items: center;).",
                "Explain the '1fr' unit and how it distributes available space.",
              ],
            },
            {
              id: "wt-u1-c2-t3",
              title: "Responsive Design & Media Queries",
              objectives: [
                "Implement Responsive Web Design (RWD) principles",
                "Write CSS media queries for different viewport sizes",
                "Understand the mobile-first approach and relative units (rem, vh, vw)",
              ],
              prerequisites: ["wt-u1-c2-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "RWD ensures web pages render well on a variety of devices and window or screen sizes.",
                "The viewport meta tag (<meta name='viewport' content='width=device-width, initial-scale=1.0'>) is crucial for responsive design.",
                "Media queries (@media (max-width: 768px)) apply CSS conditionally based on viewport features.",
                "Mobile-first design involves writing default CSS for mobile, then using min-width media queries for larger screens.",
              ],
              commonMistakes: [
                "Using fixed pixel widths for layout containers instead of percentages or relative units.",
                "Forgetting the viewport meta tag, causing mobile browsers to render the desktop layout and zoom out.",
              ],
              examTips: [
                "Define 'Mobile-first design' and provide a brief media query example.",
                "Compare relative units (em, rem, vh, vw) vs absolute units (px).",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "wt-u2",
      number: 2,
      title: "Client-Side Scripting & DOM",
      weightage: 30,
      outcomes: [
        "Write robust JavaScript code understanding hoisting, closures, and contexts",
        "Utilize modern ES6+ features effectively",
        "Manipulate the DOM dynamically and handle user events",
        "Execute asynchronous operations using Promises and Async/Await",
      ],
      chapters: [
        {
          id: "wt-u2-c1",
          title: "JavaScript Fundamentals & ES6",
          topics: [
            {
              id: "wt-u2-c1-t1",
              title: "Core JS (Variables, Types, Functions, Hoisting)",
              objectives: [
                "Declare variables using var, let, and const and understand their scope",
                "Differentiate between primitive and reference data types",
                "Explain function declarations vs function expressions and variable hoisting",
              ],
              prerequisites: ["wt-u1-c2-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 80,
              notes: [
                "var is function-scoped; let and const are block-scoped.",
                "Primitives (String, Number, Boolean, Null, Undefined, Symbol, BigInt) are passed by value; Objects/Arrays are passed by reference.",
                "Hoisting moves variable and function declarations to the top of their scope during the compile phase.",
                "Only function declarations are fully hoisted (can be called before defined). var is hoisted but initialized to undefined. let/const are hoisted but remain in the Temporal Dead Zone (TDZ).",
              ],
              commonMistakes: [
                "Confusing undefined (declared but unassigned) with null (intentionally empty value).",
                "Trying to reassign a const object (allowed to mutate its properties, but not reassign the variable itself).",
              ],
              examTips: [
                "Expect code-tracing questions on hoisting (e.g., 'What does console.log(a) output before var a = 5?').",
                "Create a comparison table for var vs let vs const.",
              ],
            },
            {
              id: "wt-u2-c1-t2",
              title: "Closures & Execution Context",
              objectives: [
                "Define Execution Context and the Call Stack",
                "Explain lexical scoping and closures",
                "Demonstrate practical use cases for closures (data privacy, currying)",
              ],
              prerequisites: ["wt-u2-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Execution Context consists of the Variable Environment, Scope Chain, and 'this' binding.",
                "A Closure is a function bundled together with its lexical environment. It 'remembers' variables from its outer scope even after the outer function has returned.",
                "Closures are heavily used in event handlers, callbacks, and module patterns to emulate private variables.",
                "The Call Stack tracks the execution context of functions in a Last-In-First-Out (LIFO) manner.",
              ],
              commonMistakes: [
                "Thinking closures are only created by returning a function (they are created any time a function accesses an outer variable).",
                "Creating closures in loops with 'var' leading to unexpected behavior (classic interview problem; fix with 'let').",
              ],
              examTips: [
                "Write a snippet demonstrating a counter function using closures to hide the count variable.",
                "Explain the phrase 'Lexical Scoping' clearly.",
              ],
            },
            {
              id: "wt-u2-c1-t3",
              title: "ES6+ Features",
              objectives: [
                "Write Arrow Functions and understand their 'this' binding",
                "Use Destructuring assignment for arrays and objects",
                "Apply Spread and Rest operators",
                "Organize code using ES6 Modules (import/export)",
              ],
              prerequisites: ["wt-u2-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 70,
              notes: [
                "Arrow functions (() => {}) have lexical 'this' — they do not create their own 'this' context.",
                "Destructuring extracts values from arrays or properties from objects into distinct variables.",
                "Spread (...) expands iterables into individual elements (useful for copying arrays/objects).",
                "Rest (...) collects multiple elements and condenses them into a single array (used in function parameters).",
                "Modules: 'export default' vs 'export const'.",
              ],
              commonMistakes: [
                "Using arrow functions as object methods when you need access to the object via 'this'.",
                "Deep cloning an object using the spread operator (it only performs a shallow copy).",
              ],
              examTips: [
                "Convert a traditional function with callbacks into an arrow function syntax.",
                "Provide an example showing the difference between Rest (in params) and Spread (in arrays/objects).",
              ],
            },
            {
              id: "wt-u2-c1-t4",
              title: "Object-Oriented JS",
              objectives: [
                "Understand the Prototype Chain and prototypical inheritance",
                "Define Classes, constructors, and methods in ES6",
                "Explain the behavior of the 'this' keyword in different contexts",
              ],
              prerequisites: ["wt-u2-c1-t2", "wt-u2-c1-t3"],
              difficulty: 4,
              importance: 3,
              estMinutes: 80,
              notes: [
                "JS objects inherit properties and methods from a prototype object (Prototypal Inheritance).",
                "ES6 Classes are syntactic sugar over JS's existing prototype-based inheritance.",
                "The 'this' keyword refers to the object it belongs to, but its value depends on HOW the function is called (Method, Simple function, Arrow function, Event).",
                "Methods like bind(), call(), and apply() allow explicit setting of 'this'.",
              ],
              commonMistakes: [
                "Assuming JS Classes work exactly like Java/C++ classes (they are still prototypes under the hood).",
                "Losing the 'this' context when passing a method as a callback (fix using .bind() or an arrow function).",
              ],
              examTips: [
                "Explain the Prototype Chain with a simple diagram.",
                "Compare call(), apply(), and bind() with a code snippet.",
              ],
            },
          ],
        },
        {
          id: "wt-u2-c2",
          title: "Browser APIs & Asynchronous JS",
          topics: [
            {
              id: "wt-u2-c2-t1",
              title: "DOM Manipulation & Event Handling",
              objectives: [
                "Select, create, and modify DOM elements (querySelector, innerHTML, classList)",
                "Attach event listeners and handle user interactions",
                "Explain Event Bubbling, Capturing, and Event Delegation",
              ],
              prerequisites: ["wt-u2-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "The DOM (Document Object Model) represents the page so programs can change the document structure, style, and content.",
                "Event Propagation: Capture phase (down to target) → Target phase → Bubble phase (up to root).",
                "Event Delegation utilizes bubbling by attaching a single listener to a parent element to manage events for multiple child elements.",
                "Use event.preventDefault() to stop default browser behaviors (like form submission) and event.stopPropagation() to halt bubbling.",
              ],
              commonMistakes: [
                "Using innerHTML to insert unsanitized user data (leads to Cross-Site Scripting / XSS).",
                "Adding hundreds of event listeners to list items instead of using event delegation on the parent <ul>.",
              ],
              examTips: [
                "Write a script to dynamically add a new <li> to a <ul> when a button is clicked.",
                "Explain Event Delegation and its performance benefits.",
              ],
            },
            {
              id: "wt-u2-c2-t2",
              title: "Asynchronous JS & Event Loop",
              objectives: [
                "Understand synchronous vs asynchronous execution and the Event Loop",
                "Handle async operations using Callbacks, Promises, and async/await",
                "Make HTTP requests using the Fetch API",
              ],
              prerequisites: ["wt-u2-c1-t2", "wt-u2-c1-t3"],
              difficulty: 5,
              importance: 5,
              estMinutes: 120,
              notes: [
                "JS is single-threaded. Async behavior is achieved via Web APIs, the Callback Queue (Task Queue), Microtask Queue, and the Event Loop.",
                "Promises represent the eventual completion (or failure) of an async operation. States: Pending, Fulfilled, Rejected.",
                "async/await provides a synchronous-looking syntax for working with Promises. Always wrap await in try/catch for error handling.",
                "The Microtask queue (Promises) has higher priority than the Macrotask queue (setTimeout).",
              ],
              commonMistakes: [
                "Forgetting to 'return' inside a .then() chain.",
                "Not handling Promise rejections (.catch()) or omitting try/catch in async functions.",
                "Assuming await blocks the entire JS thread (it only pauses the async function).",
              ],
              examTips: [
                "Draw the Event Loop architecture (Call Stack, Web APIs, Task Queue, Microtask Queue).",
                "Rewrite a Promise-chain (.then.catch) into async/await syntax.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "wt-u3",
      number: 3,
      title: "Modern Frontend Development",
      weightage: 30,
      outcomes: [
        "Build Single Page Applications (SPAs) using React.js",
        "Manage component state and lifecycle using Hooks",
        "Implement client-side routing and global state management",
      ],
      chapters: [
        {
          id: "wt-u3-c1",
          title: "React Fundamentals",
          topics: [
            {
              id: "wt-u3-c1-t1",
              title: "JSX & Virtual DOM",
              objectives: [
                "Understand the concept of a Single Page Application (SPA)",
                "Write JSX and understand how it compiles to React.createElement",
                "Explain how the Virtual DOM improves performance via reconciliation",
              ],
              prerequisites: ["wt-u2-c1-t3", "wt-u2-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 80,
              notes: [
                "React is a UI library based on components. JSX is a syntax extension that looks like HTML but is JavaScript.",
                "Virtual DOM: React keeps a lightweight representation of the DOM in memory. On state change, it creates a new VDOM, compares it with the old one (Diffing), and updates only the changed parts in the real DOM (Reconciliation).",
                "JSX requires enclosing tags in a single parent element (or Fragment <></>) and uses camelCase for attributes (className instead of class).",
              ],
              commonMistakes: [
                "Returning multiple sibling elements in JSX without a wrapping Fragment.",
                "Using the 'class' attribute instead of 'className'.",
              ],
              examTips: [
                "Explain the reconciliation process and Virtual DOM (a near-guaranteed theoretical question).",
                "Show how a JSX snippet is converted to raw JS.",
              ],
            },
            {
              id: "wt-u3-c1-t2",
              title: "Components & Props",
              objectives: [
                "Create functional components",
                "Pass data using props (Properties)",
                "Render lists of components using map() and understand the 'key' prop",
              ],
              prerequisites: ["wt-u3-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 70,
              notes: [
                "Components are reusable, isolated UI blocks. Functional components are simply JS functions returning JSX.",
                "Props are read-only (immutable) inputs passed from parent to child components.",
                "When rendering arrays of elements using .map(), every mapped element must have a unique 'key' prop to help React identify which items changed.",
              ],
              commonMistakes: [
                "Attempting to modify props directly inside a child component.",
                "Using array index as the 'key' prop when the list order can change (causes rendering bugs).",
              ],
              examTips: [
                "Write a parent component passing data to a child component via props.",
                "Explain WHY the 'key' prop is mandatory when rendering lists.",
              ],
            },
          ],
        },
        {
          id: "wt-u3-c2",
          title: "State Management & Advanced Patterns",
          topics: [
            {
              id: "wt-u3-c2-t1",
              title: "React Hooks (useState, useEffect)",
              objectives: [
                "Manage local state using useState",
                "Handle side effects (API calls, subscriptions) using useEffect",
                "Understand the dependency array in useEffect",
              ],
              prerequisites: ["wt-u3-c1-t2", "wt-u2-c2-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Hooks let you use state and lifecycle features in functional components.",
                "useState returns a state variable and a setter function. State updates trigger component re-renders.",
                "useEffect runs side effects. Its dependency array controls execution: [] (runs once on mount), [var] (runs when var changes), no array (runs on every render).",
                "Return a cleanup function from useEffect to prevent memory leaks (e.g., removing event listeners).",
              ],
              commonMistakes: [
                "Mutating state directly (e.g., count = count + 1) instead of using the setter function (setCount(count + 1)).",
                "Causing infinite loops by updating state inside useEffect without a proper dependency array.",
              ],
              examTips: [
                "Write a complete React component that fetches data from an API on component mount using useEffect and async/await.",
                "Explain the three variations of the useEffect dependency array.",
              ],
            },
            {
              id: "wt-u3-c2-t2",
              title: "Routing & Context API",
              objectives: [
                "Implement client-side routing using React Router",
                "Solve prop-drilling using the Context API",
                "Understand the use of useContext hook",
              ],
              prerequisites: ["wt-u3-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 90,
              notes: [
                "React Router enables navigation without page reloads (SPA routing). Core components: <BrowserRouter>, <Routes>, <Route>, <Link>.",
                "Prop-drilling: Passing props through multiple intermediate components that don't need them.",
                "Context API provides a way to pass data through the component tree without passing props manually at every level.",
                "useContext hook consumes the Context value in a functional component.",
              ],
              commonMistakes: [
                "Using standard <a> tags instead of <Link> components, causing full page reloads.",
                "Overusing Context API for state that changes very frequently, leading to performance issues (all consumers re-render).",
              ],
              examTips: [
                "Define Prop-drilling and explain how Context API solves it.",
                "Write code to define a basic Router with Home and About routes.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "wt-u4",
      number: 4,
      title: "Server-Side Programming & Databases",
      weightage: 20,
      outcomes: [
        "Understand Node.js architecture and event-driven backend development",
        "Build scalable RESTful web APIs using Express.js",
        "Design schemas and perform CRUD operations using MongoDB and Mongoose",
      ],
      chapters: [
        {
          id: "wt-u4-c1",
          title: "Node.js & Express",
          topics: [
            {
              id: "wt-u4-c1-t1",
              title: "Node.js Architecture",
              objectives: [
                "Explain the V8 engine, Libuv, and the Node.js Event Loop",
                "Use core modules like fs, http, and path",
                "Understand the CommonJS module system (require/exports)",
              ],
              prerequisites: ["wt-u2-c2-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Node.js is a JS runtime built on Chrome's V8 engine. It uses an event-driven, non-blocking I/O model making it lightweight and efficient.",
                "Libuv provides the event loop and asynchronous I/O capabilities.",
                "Non-blocking I/O means the main thread delegates heavy tasks (like file reading) to background workers and continues executing.",
                "NPM (Node Package Manager) manages third-party libraries.",
              ],
              commonMistakes: [
                "Using synchronous methods (like fs.readFileSync) in a production server, blocking the single event loop thread.",
                "Confusing browser JS with Node JS (Node doesn't have a window object or DOM).",
              ],
              examTips: [
                "Draw the Node.js architecture diagram (V8 + Event Loop/Libuv + Thread Pool).",
                "Explain the difference between blocking and non-blocking I/O.",
              ],
            },
            {
              id: "wt-u4-c1-t2",
              title: "Express.js Basics & Middleware",
              objectives: [
                "Set up an Express server and define routes",
                "Extract data from requests (req.params, req.query, req.body)",
                "Understand and create Middleware functions",
              ],
              prerequisites: ["wt-u4-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Express is a minimal web framework for Node.js.",
                "Middleware functions have access to req, res, and the next() function. They can execute code, modify req/res, or end the request-response cycle.",
                "Common middleware: express.json() for parsing JSON bodies, cors() for Cross-Origin requests.",
                "Error-handling middleware takes 4 arguments: (err, req, res, next).",
              ],
              commonMistakes: [
                "Forgetting to call next() inside a custom middleware, leaving the request hanging.",
                "Trying to access req.body without setting up body-parsing middleware (express.json()).",
              ],
              examTips: [
                "Write a complete basic Express server that listens on port 3000 and has one GET route.",
                "Define Middleware and provide a code example of a custom logging middleware.",
              ],
            },
          ],
        },
        {
          id: "wt-u4-c2",
          title: "Databases & API Integration",
          topics: [
            {
              id: "wt-u4-c2-t1",
              title: "MongoDB & Mongoose",
              objectives: [
                "Understand NoSQL databases (Collections, Documents)",
                "Define Mongoose schemas and models",
                "Perform CRUD operations (find, save, updateOne, deleteOne)",
              ],
              prerequisites: ["wt-u4-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "MongoDB is a document-oriented NoSQL database. Data is stored in BSON (binary JSON) format.",
                "Mongoose is an Object Data Modeling (ODM) library for MongoDB and Node.js. It provides schema validation and translates objects in code to document representation in the DB.",
                "CRUD: Create (Model.create()), Read (Model.find()), Update (Model.findOneAndUpdate()), Delete (Model.findOneAndDelete()).",
                "NoSQL vs SQL: Flexible schema, horizontal scalability, no complex joins (by default).",
              ],
              commonMistakes: [
                "Forgetting to handle promises (async/await) when querying the database, resulting in pending promises instead of data.",
                "Storing passwords as plain text in the database (always hash them with bcrypt).",
              ],
              examTips: [
                "Write a Mongoose Schema for a 'User' with name, email, and age.",
                "Compare SQL vs NoSQL databases in a table format.",
              ],
            },
            {
              id: "wt-u4-c2-t2",
              title: "RESTful APIs & Security (JWT, CORS)",
              objectives: [
                "Design RESTful API endpoints (GET /users, POST /users)",
                "Understand HTTP Status Codes (200, 201, 400, 401, 404, 500)",
                "Implement authentication using JSON Web Tokens (JWT)",
              ],
              prerequisites: ["wt-u4-c2-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 90,
              notes: [
                "REST (Representational State Transfer) principles: Statelessness, Client-Server, Cacheable, Uniform Interface.",
                "JWT (JSON Web Token) consists of three parts: Header, Payload, Signature. It is used for stateless authentication.",
                "CORS (Cross-Origin Resource Sharing) is a security feature restricting web pages from making requests to a different domain than the one that served the web page.",
                "Standard REST paths: GET /api/books (all), GET /api/books/:id (one), POST /api/books (create), PUT /api/books/:id (update), DELETE /api/books/:id.",
              ],
              commonMistakes: [
                "Using GET requests for operations that mutate data (always use POST/PUT/DELETE/PATCH).",
                "Storing sensitive data (like passwords) inside the JWT payload (it is merely base64 encoded, not encrypted).",
              ],
              examTips: [
                "List the 6 constraints of a REST architecture.",
                "Explain how JWT authentication works (Token generation on login, sending token in Authorization header, verification middleware).",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    {
      id: "wt-f1",
      title: "CSS Specificity Calculation",
      expression: "Specificity = (Inline, IDs, Classes, Elements)",
      description: "Scores for conflicting CSS rules. Inline=1000, ID=100, Class/Attr/Pseudo-class=10, Element/Pseudo-element=1.",
      unitNumber: 1,
      tags: ["css", "styling"],
    },
    {
      id: "wt-f2",
      title: "CSS Box Model Total Width",
      expression: "Width = content + padding(L+R) + border(L+R) + margin(L+R)",
      description: "Calculates the total horizontal space taken by an element unless box-sizing: border-box is used.",
      unitNumber: 1,
      tags: ["css", "layout"],
    },
    {
      id: "wt-f3",
      title: "REM to PX Conversion",
      expression: "PX = REM_Value × Root_Font_Size",
      description: "Usually Root_Font_Size is 16px. So 2rem = 32px.",
      unitNumber: 1,
      tags: ["css", "responsive"],
    },
    {
      id: "wt-f4",
      title: "Grid Fractional Unit (fr)",
      expression: "1fr = (Container_Width - Gaps) / Total_fr_count",
      description: "Calculates the width of one fraction unit in CSS Grid.",
      unitNumber: 1,
      tags: ["css", "grid"],
    },
  ],
  codeSnippets: [
    {
      id: "wt-cs1",
      title: "Flexbox Centering",
      language: "javascript",
      code: `.grid-container {
  display: grid;
  justify-content: center; /* Horizontally center */
  align-items: center;     /* Vertically center */
  height: 100vh;           /* Full viewport height */
}`,
      explanation: "The standard and most efficient way to perfectly center an element both horizontally and vertically using modern CSS.",
      topicId: "wt-u1-c2-t2",
    },
    {
      id: "wt-cs2",
      title: "Event Delegation",
      language: "javascript",
      code: `document.getElementById('parent-ul').addEventListener('click', function(e) {
  if (e.target && e.target.nodeName === 'LI') {
    console.log('List item clicked: ' + e.target.textContent);
  }
});`,
      explanation: "Instead of adding event listeners to every <li>, we add one to the <ul>. The event bubbles up, and we check e.target to see if an <li> initiated the event.",
      topicId: "wt-u2-c2-t1",
    },
    {
      id: "wt-cs3",
      title: "Fetch API with Async/Await",
      language: "javascript",
      code: `async function getUserData() {
  try {
    const response = await fetch('https://api.example.com/user');
    if (!response.ok) throw new Error('Network response was not ok');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Fetch error:', error);
  }
}`,
      explanation: "Demonstrates modern asynchronous API calls using fetch, async/await, and proper error handling with try/catch.",
      topicId: "wt-u2-c2-t2",
    },
    {
      id: "wt-cs4",
      title: "React useState & useEffect",
      language: "javascript",
      code: `import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  }, [count]); // Only re-run the effect if count changes

  return (
    <button onClick={() => setCount(count + 1)}>
      Click me
    </button>
  );
}`,
      explanation: "A functional component demonstrating local state management and side-effects. The document title updates whenever the 'count' state changes.",
      topicId: "wt-u3-c2-t1",
    },
    {
      id: "wt-cs5",
      title: "Express Basic Server",
      language: "javascript",
      code: `const express = require('express');
const app = express();

app.use(express.json()); // Middleware for parsing JSON

app.get('/api/greet', (req, res) => {
  res.json({ message: 'Hello World!' });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});`,
      explanation: "A minimal Express server setup featuring body-parsing middleware, a single GET route returning JSON, and server initialization.",
      topicId: "wt-u4-c1-t2",
    },
    {
      id: "wt-cs6",
      title: "Mongoose Schema and Model",
      language: "javascript",
      code: `const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, min: 18 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);`,
      explanation: "Defines a MongoDB document structure with validation (required, unique, min) and automatic timestamps (createdAt, updatedAt).",
      topicId: "wt-u4-c2-t1",
    },
  ],
  pyqs: [
    {
      id: "wt-p1",
      question: "Differentiate between GET and POST HTTP methods. In which scenarios should each be used?",
      years: [2018, 2020, 2022],
      marks: 5,
      unitNumber: 1,
      topicId: "wt-u1-c1-t1",
      important: true,
      hint: "Compare on parameters location (URL vs Body), idempotency, cacheability, and security.",
    },
    {
      id: "wt-p2",
      question: "Explain the CSS Box Model with a neat diagram. How does 'box-sizing: border-box' alter its behavior?",
      years: [2019, 2021, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "wt-u1-c2-t1",
      important: true,
      hint: "Diagram: Content inside Padding inside Border inside Margin. border-box includes padding and border in the declared width.",
    },
    {
      id: "wt-p3",
      question: "What is hoisting in JavaScript? Explain how 'var', 'let', and 'const' declarations are hoisted differently.",
      years: [2020, 2022, 2024],
      marks: 6,
      unitNumber: 2,
      topicId: "wt-u2-c1-t1",
      important: true,
      hint: "var is initialized to undefined; let/const are hoisted but remain in the Temporal Dead Zone.",
    },
    {
      id: "wt-p4",
      question: "What is a Closure in JavaScript? Provide a code example demonstrating how closures can be used to emulate private variables.",
      years: [2018, 2019, 2021, 2023],
      marks: 8,
      unitNumber: 2,
      topicId: "wt-u2-c1-t2",
      important: true,
      hint: "A function that remembers its lexical scope. Example: A counter function returning an object with increment/decrement methods.",
    },
    {
      id: "wt-p5",
      question: "Describe the JavaScript Event Loop. How does it handle synchronous vs asynchronous operations (Promises and setTimeout)?",
      years: [2021, 2022, 2024],
      marks: 10,
      unitNumber: 2,
      topicId: "wt-u2-c2-t2",
      important: true,
      hint: "Call Stack, Web APIs, Task Queue, Microtask Queue. Note that Promises (Microtasks) run before setTimeout (Macrotasks).",
    },
    {
      id: "wt-p6",
      question: "Explain the concept of Virtual DOM in React. How does the reconciliation process improve performance compared to direct DOM manipulation?",
      years: [2020, 2022, 2023],
      marks: 8,
      unitNumber: 3,
      topicId: "wt-u3-c1-t1",
      important: true,
      hint: "In-memory representation, diffing algorithm, batch updates to the real DOM.",
    },
    {
      id: "wt-p7",
      question: "What are React Hooks? Explain the purpose and usage of the useEffect hook with its dependency array variations.",
      years: [2021, 2023, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "wt-u3-c2-t1",
      important: true,
      hint: "Hooks allow state in functional components. useEffect handles side-effects. Mention [], [deps], and no array.",
    },
    {
      id: "wt-p8",
      question: "Explain the architecture of Node.js. Why is it called a single-threaded non-blocking runtime?",
      years: [2019, 2020, 2022],
      marks: 8,
      unitNumber: 4,
      topicId: "wt-u4-c1-t1",
      important: true,
      hint: "V8 Engine, Libuv, Event Loop. Single thread for JS execution, threads in Libuv pool handle I/O asynchronously.",
    },
    {
      id: "wt-p9",
      question: "What is Middleware in Express.js? Write a custom middleware function that logs the HTTP method and URL of every incoming request.",
      years: [2021, 2023],
      marks: 6,
      unitNumber: 4,
      topicId: "wt-u4-c1-t2",
      important: true,
      hint: "Functions with access to req, res, next. app.use((req, res, next) => { console.log(req.method, req.url); next(); });",
    },
    {
      id: "wt-p10",
      question: "Define REST API. What are its core constraints? How is stateless authentication typically handled in REST APIs?",
      years: [2020, 2022, 2024],
      marks: 8,
      unitNumber: 4,
      topicId: "wt-u4-c2-t2",
      important: true,
      hint: "Constraints: Client-Server, Stateless, Cacheable, Uniform Interface. Authentication uses JWT sent in the Authorization header.",
    },
  ],
  quizBank: [
    {
      id: "wt-q1",
      question: "Which CSS property is used to change the background color of an element?",
      options: ["color", "bgcolor", "background-color", "background-style"],
      answerIndex: 2,
      explanation: "background-color sets the background color of an element. 'color' changes the text color.",
      topicId: "wt-u1-c2-t1",
      difficulty: 1,
    },
    {
      id: "wt-q2",
      question: "In CSS Flexbox, which property aligns items along the main axis?",
      options: ["align-items", "justify-content", "flex-direction", "align-content"],
      answerIndex: 1,
      explanation: "justify-content aligns items along the main axis, while align-items aligns them along the cross axis.",
      topicId: "wt-u1-c2-t2",
      difficulty: 2,
    },
    {
      id: "wt-q3",
      question: "What will `console.log(typeof null)` output in JavaScript?",
      options: ["null", "undefined", "object", "string"],
      answerIndex: 2,
      explanation: "Due to a historical bug in JavaScript, typeof null evaluates to 'object'.",
      topicId: "wt-u2-c1-t1",
      difficulty: 2,
    },
    {
      id: "wt-q4",
      question: "Which keyword is used to declare a variable that cannot be reassigned?",
      options: ["var", "let", "const", "static"],
      answerIndex: 2,
      explanation: "Variables declared with const cannot be reassigned, though the properties of objects declared with const can be mutated.",
      topicId: "wt-u2-c1-t1",
      difficulty: 1,
    },
    {
      id: "wt-q5",
      question: "In an Event handling scenario, what prevents an event from bubbling up the DOM tree?",
      options: ["event.preventDefault()", "event.stop()", "event.halt()", "event.stopPropagation()"],
      answerIndex: 3,
      explanation: "event.stopPropagation() stops the event from propagating (bubbling) further up the DOM. preventDefault stops default browser actions.",
      topicId: "wt-u2-c2-t1",
      difficulty: 3,
    },
    {
      id: "wt-q6",
      question: "What is the correct way to update the state variable 'count' which was declared as: const [count, setCount] = useState(0)?",
      options: ["count = count + 1", "setCount(count + 1)", "this.setState({count: count + 1})", "updateCount(count + 1)"],
      answerIndex: 1,
      explanation: "In React functional components, you must use the setter function provided by useState to update state.",
      topicId: "wt-u3-c2-t1",
      difficulty: 2,
    },
    {
      id: "wt-q7",
      question: "What is the primary function of the Virtual DOM in React?",
      options: ["To securely store data on the client", "To interact with SQL databases", "To minimize direct manipulation of the real DOM", "To create 3D graphics in the browser"],
      answerIndex: 2,
      explanation: "The Virtual DOM allows React to batch updates and apply only necessary changes to the real DOM, improving performance.",
      topicId: "wt-u3-c1-t1",
      difficulty: 2,
    },
    {
      id: "wt-q8",
      question: "Which of the following is NOT a core module in Node.js?",
      options: ["fs", "http", "express", "path"],
      answerIndex: 2,
      explanation: "express is a third-party framework installed via NPM, whereas fs, http, and path are built into Node.js.",
      topicId: "wt-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "wt-q9",
      question: "What does the 'M' in the MERN stack stand for?",
      options: ["MySQL", "MongoDB", "Mongoose", "MariaDB"],
      answerIndex: 1,
      explanation: "MERN stands for MongoDB, Express.js, React, Node.js.",
      topicId: "wt-u4-c2-t1",
      difficulty: 1,
    },
    {
      id: "wt-q10",
      question: "In a RESTful API, which HTTP method is canonically used to update an entire resource?",
      options: ["POST", "PUT", "PATCH", "UPDATE"],
      answerIndex: 1,
      explanation: "PUT is used to replace an entire resource, while PATCH is used for partial updates. POST creates new resources.",
      topicId: "wt-u4-c2-t2",
      difficulty: 3,
    },
  ],
  flashcards: [
    {
      id: "wt-fc1",
      front: "What is the CSS Box Model?",
      back: "A box that wraps around HTML elements. It consists of: Content, Padding, Border, and Margin.",
      topicId: "wt-u1-c2-t1",
    },
    {
      id: "wt-fc2",
      front: "Flexbox: justify-content vs align-items",
      back: "justify-content aligns items along the MAIN axis; align-items aligns items along the CROSS axis.",
      topicId: "wt-u1-c2-t2",
    },
    {
      id: "wt-fc3",
      front: "What is Hoisting in JS?",
      back: "JavaScript's default behavior of moving declarations to the top of the current scope before code execution.",
      topicId: "wt-u2-c1-t1",
    },
    {
      id: "wt-fc4",
      front: "What is a Closure?",
      back: "A function that retains access to its lexical scope, even when the function is executed outside that scope.",
      topicId: "wt-u2-c1-t2",
    },
    {
      id: "wt-fc5",
      front: "Event Bubbling vs Capturing",
      back: "Bubbling: Event propagates from innermost element to outer. Capturing: Event propagates from outer element to innermost.",
      topicId: "wt-u2-c2-t1",
    },
    {
      id: "wt-fc6",
      front: "Promise States",
      back: "1. Pending (initial state) 2. Fulfilled (completed successfully) 3. Rejected (failed).",
      topicId: "wt-u2-c2-t2",
    },
    {
      id: "wt-fc7",
      front: "Virtual DOM",
      back: "A lightweight JavaScript representation of the DOM. React uses it to compute diffs and update the real DOM efficiently.",
      topicId: "wt-u3-c1-t1",
    },
    {
      id: "wt-fc8",
      front: "React Props vs State",
      back: "Props are read-only and passed from parent to child. State is local, mutable data managed within the component itself.",
      topicId: "wt-u3-c1-t2",
    },
    {
      id: "wt-fc9",
      front: "Node.js Architecture",
      back: "Single-threaded, non-blocking I/O model based on the V8 engine and the Libuv event loop.",
      topicId: "wt-u4-c1-t1",
    },
    {
      id: "wt-fc10",
      front: "What is JWT?",
      back: "JSON Web Token. A compact, URL-safe means of representing claims to be transferred between two parties securely. Consists of Header, Payload, Signature.",
      topicId: "wt-u4-c2-t2",
    },
  ],
  labs: [
    {
      id: "wt-l1",
      title: "Responsive Personal Portfolio",
      objective: "Build a responsive portfolio website using HTML5, CSS3 Grid and Flexbox.",
      tasks: [
        "Create a semantic HTML structure (header, nav, sections, footer).",
        "Implement a responsive navigation bar using Flexbox.",
        "Create a project gallery layout using CSS Grid.",
        "Use media queries to ensure the site looks good on mobile devices.",
      ],
      difficulty: 2,
      estMinutes: 120,
      vivaFollowUps: [
        "Why did you choose Grid over Flexbox for the gallery?",
        "Explain the 'rem' units used for your typography.",
      ],
    },
    {
      id: "wt-l2",
      title: "Interactive DOM Manipulation: To-Do App",
      objective: "Create a functional To-Do list using vanilla JavaScript.",
      tasks: [
        "Render a list of tasks dynamically from a JavaScript array.",
        "Allow users to add new tasks via a form submission.",
        "Implement delete buttons for each task using Event Delegation.",
        "Save the tasks to localStorage so they persist across reloads.",
      ],
      difficulty: 3,
      estMinutes: 90,
      vivaFollowUps: [
        "How does Event Delegation improve performance in this app?",
        "What is the difference between localStorage and sessionStorage?",
      ],
    },
    {
      id: "wt-l3",
      title: "React Weather Dashboard",
      objective: "Build a React application that fetches and displays weather data.",
      tasks: [
        "Initialize a React app with functional components.",
        "Use the useState hook to manage city input and weather data.",
        "Use the useEffect hook and Fetch API to retrieve data from a public weather API.",
        "Display the data and handle loading/error states gracefully.",
      ],
      difficulty: 4,
      estMinutes: 150,
      vivaFollowUps: [
        "Why must the fetch call be inside useEffect rather than in the main component body?",
        "What happens if you omit the dependency array in your useEffect?",
      ],
    },
    {
      id: "wt-l4",
      title: "RESTful API with Node, Express & MongoDB",
      objective: "Create a backend CRUD API for managing 'Books'.",
      tasks: [
        "Set up an Express server and connect to MongoDB using Mongoose.",
        "Define a Book schema (title, author, ISBN, publishedDate).",
        "Create routes for GET (all), POST (create), PUT (update), and DELETE (remove).",
        "Test the endpoints using Postman.",
      ],
      difficulty: 4,
      estMinutes: 120,
      vivaFollowUps: [
        "Explain the purpose of the express.json() middleware.",
        "What HTTP status code should be returned for a successful POST request creating a resource?",
      ],
    },
  ],
  viva: [
    {
      id: "wt-v1",
      question: "What is the difference between inline, inline-block, and block elements in CSS?",
      answer: "Block elements take full width and start on a new line (div, p). Inline elements take only necessary width and do not start on a new line (span, a); width/height cannot be set. Inline-block is like inline, but allows setting width and height.",
    },
    {
      id: "wt-v2",
      question: "Explain the concept of 'Temporal Dead Zone' in JavaScript.",
      answer: "The period between entering the scope and the actual declaration of a 'let' or 'const' variable. Accessing the variable during this time throws a ReferenceError.",
    },
    {
      id: "wt-v3",
      question: "How does the 'this' keyword behave differently in arrow functions compared to regular functions?",
      answer: "Regular functions have their own 'this' bound to the object that called them. Arrow functions do not bind their own 'this'; they inherit it from the parent lexical scope.",
    },
    {
      id: "wt-v4",
      question: "What is the difference between map() and forEach() array methods?",
      answer: "map() returns a new array with the transformed elements, whereas forEach() simply executes a function on each element and returns undefined.",
    },
    {
      id: "wt-v5",
      question: "Why should we avoid mutating state directly in React?",
      answer: "React relies on object identity comparison (shallow equality) to detect changes. Mutating state directly does not create a new object, so React won't know to re-render the component.",
    },
    {
      id: "wt-v6",
      question: "What is 'Prop Drilling' and how can it be avoided?",
      answer: "Passing data through multiple layers of components that do not need the data, just to reach a deeply nested child. Avoided by using Context API or state management libraries like Redux.",
    },
    {
      id: "wt-v7",
      question: "What is the purpose of the 'package.json' file in a Node.js project?",
      answer: "It holds metadata relevant to the project and manages the project's dependencies, scripts, and versioning.",
    },
    {
      id: "wt-v8",
      question: "What is CORS and why is it important?",
      answer: "Cross-Origin Resource Sharing. It's a security mechanism that allows or restricts requested resources on a web server depending on where the HTTP request was initiated.",
    },
  ],
  roadmap: [
    "wt-u1-c1-t1",
    "wt-u1-c1-t2",
    "wt-u1-c2-t1",
    "wt-u1-c2-t2",
    "wt-u1-c2-t3",
    "wt-u2-c1-t1",
    "wt-u2-c1-t2",
    "wt-u2-c1-t3",
    "wt-u2-c1-t4",
    "wt-u2-c2-t1",
    "wt-u2-c2-t2",
    "wt-u3-c1-t1",
    "wt-u3-c1-t2",
    "wt-u3-c2-t1",
    "wt-u3-c2-t2",
    "wt-u4-c1-t1",
    "wt-u4-c1-t2",
    "wt-u4-c2-t1",
    "wt-u4-c2-t2",
  ],
};
