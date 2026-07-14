// @ts-nocheck
import { Subject } from '../../types';

export const de: Subject = {
  id: "de",
  name: "Digital Electronics",
  description: "Comprehensive study of digital circuits, boolean algebra, logic families, combinational design, sequential systems, and state machines.",
  semester: 3,
  credits: 4,
  units: [
    {
      id: "unit-1",
      title: "Boolean Algebra & Logic Families",
      description: "Foundational concepts of logic simplification and practical implementation using logic families.",
      chapters: [
        {
          id: "chap-1",
          title: "Minimization Techniques and Logic Families",
          description: "Boolean logic, K-Maps, Tabular Method, and detailed study of TTL, CMOS.",
          topics: [
            {
              id: "k-maps",
              title: "Karnaugh Maps (K-maps) and Quine-McCluskey",
              description: "Visual and algorithmic minimization of Boolean functions.",
              knowledge: {
                officialSyllabus: "Karnaugh Map method (up to 5 variables), Quine McCluskey minimization technique.",
                deepExplanation: "Karnaugh Maps provide a visual method of simplifying boolean expressions by grouping adjacent 1s (minterms) or 0s (maxterms). Adjacent cells differ by exactly one variable (Gray code ordering). The Quine-McCluskey (Tabulation) method is algorithmic, making it suitable for functions with more than 5 variables and easily programmable. It involves finding prime implicants and constructing a prime implicant chart to find essential prime implicants.",
                simpleExplanation: "A K-map is a grid where you put 1s and 0s based on your truth table. By circling groups of 1s (in powers of 2 like 2, 4, 8), you cancel out variables that change, giving you a simpler logic equation. Quine-McCluskey is doing the same thing but using lists and rules instead of a grid, which is better for computers.",
                advancedExplanation: "K-maps leverage the boolean theorem A + A' = 1 across topological adjacencies. The grid represents a hypercube where each cell is a vertex, and adjacent cells are connected by edges. Quine-McCluskey systematically applies XY + XY' = X to exhaustive lists of minterms. Petrick's Method is often appended to Quine-McCluskey to systematically extract the minimal exact cover from the prime implicant chart when cyclic charts emerge.",
                realWorldExamples: [
                  "Optimizing the number of logic gates needed to design an ALU, saving chip area.",
                  "Minimizing logic in FPGA lookup tables (LUTs) to increase routing efficiency.",
                  "Automated logic synthesis tools (like Synopsys Design Compiler) using advanced algorithmic heuristics based on Quine-McCluskey."
                ],
                visualExplanationHints: [
                  "A 4-variable K-map showing a quad covering the four corners (representing B'D').",
                  "A flow chart of the Quine-McCluskey prime implicant generation process."
                ],
                memoryTricks: [
                  "For Gray Code ordering in K-maps, remember: 00, 01, 11, 10 (Only one bit changes at a time, '11' comes before '10').",
                  "Octet eliminates 3 variables, Quad eliminates 2 variables, Pair eliminates 1 variable."
                ],
                conceptMaps: {
                  title: "Boolean Minimization",
                  nodes: [
                    { id: "1", label: "Boolean Expressions" },
                    { id: "2", label: "K-Maps" },
                    { id: "3", label: "Quine-McCluskey" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Visual simplification" },
                    { source: "1", target: "3", label: "Algorithmic simplification" }
                  ]
                },
                dependencyGraph: ["boolean-algebra"],
                learningObjectives: [
                  "Simplify up to 5-variable Boolean functions using K-maps.",
                  "Apply Quine-McCluskey method to find essential prime implicants.",
                  "Handle don't care conditions in both K-maps and Tabular methods."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 120,
                revisionStrategy: "Practice 4-variable K-maps with don't cares. Solve at least two full Quine-McCluskey problems completely on paper to master the tabulation and chart phase.",
                examStrategy: "Always check for corner groupings in K-maps. In Quine-McCluskey, be extremely careful with tick marks to not miss any uncombined terms (prime implicants).",
                pyqMapping: ["pyq-kmap-1", "pyq-qm-2"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { question: "What is an Essential Prime Implicant?", answer: "A prime implicant that covers at least one minterm that is not covered by any other prime implicant." },
                  { question: "How are Don't Cares treated in K-maps?", answer: "They can be assumed as 1 or 0 depending on which assumption leads to a larger group (and thus simpler expression). If not needed for a group, leave them as 0." }
                ],
                commonMistakes: [
                  "Forgetting to group corners in a K-map.",
                  "Grouping 1s diagonally (which is invalid in standard K-maps).",
                  "Not extracting essential prime implicants correctly from the PI chart in Q-M."
                ],
                typicalMisconceptions: [
                  "Believing that every Prime Implicant must be part of the final simplified expression (only essential ones must be, others are chosen to cover remaining minterms)."
                ]
              },
              intelligence: {
                difficultyPrediction: 65,
                failureProbability: 15,
                averageStudyTime: 120,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 85,
                conceptConfidence: 90,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 0,
                placementScore: 70,
                interviewScore: 60,
                learningPriority: 1,
                careerMapping: ["Hardware Engineer", "VLSI Design Engineer"]
              }
            },
            {
              id: "logic-families",
              title: "Digital Logic Families",
              description: "Characteristics and operations of TTL, CMOS, and ECL logic families.",
              knowledge: {
                officialSyllabus: "Characteristics of digital logic families, TTL, CMOS, ECL operation and specifications.",
                deepExplanation: "Logic families define the underlying electronic circuitry used to implement boolean logic. Transistor-Transistor Logic (TTL) uses BJTs and is characterized by moderate speed and power dissipation. Complementary Metal-Oxide-Semiconductor (CMOS) uses N-MOS and P-MOS transistors in complementary pairs; it consumes almost zero static power, making it the dominant technology today. Emitter-Coupled Logic (ECL) uses BJTs in a non-saturating mode, making it the fastest logic family but with the highest power consumption.",
                simpleExplanation: "Think of logic families as different brands of building blocks. TTL is the classic, reliable brand but gets a bit warm. CMOS is the modern brand used in our phones and computers because it saves battery. ECL is the super-fast sports car brand, but it guzzles power like crazy.",
                advancedExplanation: "In CMOS, power dissipation is primarily dynamic, given by P = C * V^2 * f, where static dissipation is limited to leakage currents. TTL logic levels (V_IH, V_IL, V_OH, V_OL) determine its noise margin. ECL achieves sub-nanosecond propagation delays by avoiding deep saturation of the bipolar transistors, meaning charge storage effects are minimized. Interfacing families (like TTL to CMOS) requires pull-up resistors or level shifters due to mismatched voltage thresholds.",
                realWorldExamples: [
                  "CMOS is used in modern CPUs and RAM due to low static power and high density.",
                  "ECL is used in high-frequency RF systems and supercomputer clock distribution where speed is paramount.",
                  "TTL 7400 series chips are used in legacy systems, prototyping, and educational lab kits."
                ],
                visualExplanationHints: [
                  "Schematic of a basic CMOS inverter showing the PMOS pull-up and NMOS pull-down networks.",
                  "Graph comparing Propagation Delay vs. Power Dissipation for TTL, CMOS, and ECL."
                ],
                memoryTricks: [
                  "CMOS = Cool (low power), ECL = Extremely Fast but Current-hungry.",
                  "TTL uses BJTs, CMOS uses FETs."
                ],
                conceptMaps: {
                  title: "Logic Families",
                  nodes: [
                    { id: "1", label: "Logic Families" },
                    { id: "2", label: "TTL (BJT, Med Speed)" },
                    { id: "3", label: "CMOS (FET, Low Power)" },
                    { id: "4", label: "ECL (BJT Non-sat, High Speed)" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Legacy/Standard" },
                    { source: "1", target: "3", label: "Modern VLSI" },
                    { source: "1", target: "4", label: "Specialized High-Freq" }
                  ]
                },
                dependencyGraph: ["electronic-devices"],
                learningObjectives: [
                  "Compare TTL, CMOS, and ECL based on speed, power, fan-out, and noise margin.",
                  "Analyze the basic circuit diagram of a CMOS inverter and a standard TTL NAND gate.",
                  "Understand the principles of interfacing different logic families."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 90,
                revisionStrategy: "Create a comparison table of logic families covering Fan-out, Power Dissipation, Propagation Delay, Noise Margin, and Figure of Merit.",
                examStrategy: "Questions usually ask for comparison or definitions of terms like Fan-in, Fan-out, and Noise Margin. Have exact standard values memorized for TTL and CMOS.",
                pyqMapping: ["pyq-logic-1"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { question: "What is Figure of Merit?", answer: "It is the product of Propagation Delay and Power Dissipation (Delay-Power product). A lower value indicates a better logic family." },
                  { question: "Why does CMOS consume power only during switching?", answer: "Because in a stable state, either the pull-up (PMOS) or pull-down (NMOS) network is off, meaning there is no direct path from Vdd to Ground. Power is only drawn to charge/discharge the output capacitance during transitions." }
                ],
                commonMistakes: [
                  "Confusing Fan-in with Fan-out. (Fan-in = max inputs a gate can have; Fan-out = max outputs a gate can drive safely).",
                  "Assuming ECL is low power because it's fast (it's the opposite)."
                ],
                typicalMisconceptions: [
                  "Believing CMOS always consumes zero power (dynamic power scales with frequency, so modern high-speed CPUs still generate significant heat)."
                ]
              },
              intelligence: {
                difficultyPrediction: 70,
                failureProbability: 20,
                averageStudyTime: 90,
                expectedMarks: 8,
                weightagePrediction: 10,
                topicDependency: 60,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 0,
                placementScore: 60,
                interviewScore: 80,
                learningPriority: 2,
                careerMapping: ["Hardware Engineer", "VLSI Verification Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "Combinational Logic Design",
      description: "Design and analysis of circuits where the output depends purely on present inputs.",
      chapters: [
        {
          id: "chap-2",
          title: "MSI Combinational Circuits",
          description: "Adders, Multiplexers, Decoders, Encoders, and their applications.",
          topics: [
            {
              id: "mux-demux",
              title: "Multiplexers, Demultiplexers, Decoders, Encoders",
              description: "Data routing and logic implementation using MSI components.",
              knowledge: {
                officialSyllabus: "Multiplexers, Demultiplexers, Decoders, Encoders, and their application in realizing Boolean functions.",
                deepExplanation: "A Multiplexer (MUX) is a digital switch that connects one of 2^n inputs to a single output based on n select lines. It is a universal combinational circuit. A Demultiplexer (DEMUX) does the reverse. Decoders convert an n-bit binary input into 2^n unique output lines (minterm generators). Encoders perform the inverse operation. A Priority Encoder resolves multiple active inputs by assigning priority to the highest-order input.",
                simpleExplanation: "A MUX is like a train track switch: multiple tracks coming in, but the switch decides which single track gets connected to the exit. A Decoder is like a post office sorting machine: you give it a zip code (binary input) and it activates the exact bin (output line) for that zip code.",
                advancedExplanation: "Because an n-to-2^n decoder generates all possible minterms of n variables, any boolean function can be implemented by simply ORing the appropriate outputs of the decoder. Similarly, a 2^(n-1)-to-1 MUX can implement any n-variable boolean function by using n-1 variables as select lines and tying the inputs to 0, 1, or the remaining variable.",
                realWorldExamples: [
                  "MUXes in computer buses to select which CPU register drives the data bus.",
                  "Decoders in memory addressing to select the correct RAM chip or memory row.",
                  "Priority Encoders in CPU interrupt handling controllers."
                ],
                visualExplanationHints: [
                  "Block diagram of an 8:1 MUX showing data inputs, select lines, and output.",
                  "Logic diagram showing a 3:8 decoder used to implement a Full Adder (Carry and Sum outputs via OR gates)."
                ],
                memoryTricks: [
                  "MUX = Many to One (Data Selector).",
                  "DEMUX = One to Many (Data Distributor)."
                ],
                conceptMaps: {
                  title: "Data Routing Combinational Logic",
                  nodes: [
                    { id: "1", label: "MSI Logic" },
                    { id: "2", label: "Multiplexer (M:1)" },
                    { id: "3", label: "Decoder (N:2^N)" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Selection" },
                    { source: "1", target: "3", label: "Addressing/Minterms" }
                  ]
                },
                dependencyGraph: ["k-maps"],
                learningObjectives: [
                  "Implement any boolean function using a Multiplexer.",
                  "Design higher order MUXes (e.g., 16:1) using lower order MUXes (e.g., 4:1).",
                  "Understand the difference between regular encoders and priority encoders."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Practice implementing given boolean functions using standard MUX configurations. Draw cascading MUX diagrams.",
                examStrategy: "When asked to implement an n-variable function using a MUX, check the constraints. If a 2^n:1 MUX is allowed, it's trivial (inputs are 0 or 1). If a 2^(n-1):1 MUX is required, use the fold-down method.",
                pyqMapping: ["pyq-mux-1", "pyq-dec-2"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { question: "How does a DEMUX differ from a Decoder?", answer: "Structurally they are very similar. A Decoder with an Enable pin can act as a DEMUX if the data is fed into the Enable pin." }
                ],
                commonMistakes: [
                  "Swapping MSB and LSB on the select lines of a MUX when implementing a truth table.",
                  "Forgetting that active-low decoders need NAND gates (or inverted inputs to OR gates) to sum minterms."
                ],
                typicalMisconceptions: [
                  "Thinking an Encoder is the exact same as a MUX. (Encoder takes 2^n inputs where only ONE is active and gives an n-bit binary code; MUX selects one of many data lines to pass through)."
                ]
              },
              intelligence: {
                difficultyPrediction: 50,
                failureProbability: 10,
                averageStudyTime: 90,
                expectedMarks: 10,
                weightagePrediction: 15,
                topicDependency: 90,
                conceptConfidence: 95,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 10,
                retentionScore: 0,
                placementScore: 85,
                interviewScore: 80,
                learningPriority: 1,
                careerMapping: ["Hardware Engineer", "Digital Design Engineer"]
              }
            },
            {
              id: "arithmetic-circuits",
              title: "Adders, Subtractors, and ALUs",
              description: "Design of arithmetic circuits from basic logic to ALUs.",
              knowledge: {
                officialSyllabus: "Half Adder, Full Adder, Half Subtractor, Full Subtractor, Parallel Adder, Carry Look Ahead Adder, BCD Adder.",
                deepExplanation: "Arithmetic circuits form the core of a CPU's Arithmetic Logic Unit (ALU). A Full Adder computes the sum of two bits and a carry-in, producing a sum and a carry-out. Ripple Carry Adders (RCA) cascade these, but are slow due to O(N) carry propagation delay. Carry Look Ahead Adders (CLA) calculate carries in parallel using Generate (G) and Propagate (P) signals, reducing delay to O(1) (logarithmic with tree structures) at the cost of hardware complexity.",
                simpleExplanation: "A Full Adder is a digital calculator that adds three bits together (two numbers and a carry). If you connect many Full Adders side-by-side, you can add large numbers (Ripple Carry Adder), but it's slow because each adder waits for the carry from the previous one. A Carry Look Ahead Adder is a smarter, faster version that guesses the carries ahead of time.",
                advancedExplanation: "In CLA, C_{i+1} = G_i + P_i C_i. By recursive substitution, any carry C_k can be expressed purely in terms of inputs A, B, and C_0, bypassing the ripple effect. BCD adders add two 4-bit BCD numbers; if the binary sum exceeds 9 (or carry occurs), an correction factor of 6 (0110) must be added to produce the valid BCD result.",
                realWorldExamples: [
                  "ALUs in microprocessors (Intel, ARM) utilize advanced variations of CLA (like Kogge-Stone or Brent-Kung adders) for high-speed arithmetic.",
                  "Hardware multipliers rely heavily on massive arrays of adders (Wallace Trees) to sum partial products."
                ],
                visualExplanationHints: [
                  "Logic diagram of a Full Adder using two XOR gates, two AND gates, and an OR gate.",
                  "Block diagram illustrating the Carry propagation delay in a 4-bit Ripple Carry Adder vs a CLA block."
                ],
                memoryTricks: [
                  "Sum = A ⊕ B ⊕ C_in. Carry = AB + BC_in + AC_in (Majority function).",
                  "BCD correction: If sum > 9, add 6."
                ],
                conceptMaps: {
                  title: "Adders",
                  nodes: [
                    { id: "1", label: "Half Adder" },
                    { id: "2", label: "Full Adder" },
                    { id: "3", label: "Ripple Carry Adder" },
                    { id: "4", label: "Carry Look Ahead (CLA)" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Plus Carry-In" },
                    { source: "2", target: "3", label: "Cascade" },
                    { source: "3", target: "4", label: "Speed Optimization" }
                  ]
                },
                dependencyGraph: ["k-maps", "mux-demux"],
                learningObjectives: [
                  "Design Half/Full Adders and Subtractors.",
                  "Explain the limitation of Ripple Carry Adders.",
                  "Derive the Boolean expressions for Generate and Propagate in a CLA.",
                  "Design a 1-digit BCD adder circuit."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 100,
                revisionStrategy: "Memorize the Full Adder equations. Practice expanding the CLA carry equations manually for 4 bits. Trace the BCD addition correction logic.",
                examStrategy: "When asked about CLA, always start with defining P_i and G_i before writing the complex boolean equations.",
                pyqMapping: ["pyq-adder-1", "pyq-cla-1"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { question: "Why is a BCD addition corrected by adding 6?", answer: "Binary represents 16 states (0-15) in 4 bits, while BCD only uses 10 (0-9). The difference is 6. Adding 6 skips the 6 invalid states to push the result into the next valid BCD digit (producing a carry)." }
                ],
                commonMistakes: [
                  "Getting confused between Half Subtractor and Half Adder equations (Borrow involves A'B, while Carry is AB).",
                  "Forgetting that BCD adders also need correction if a carry out occurs, even if the sum is <= 9 (e.g., 8 + 8 = 16 = 10000 -> carry=1, sum=0, requires correction)."
                ],
                typicalMisconceptions: [
                  "Thinking CLAs have absolutely zero propagation delay. (They have delay, but it's constant/logarithmic rather than linear with respect to bit-width)."
                ]
              },
              intelligence: {
                difficultyPrediction: 75,
                failureProbability: 15,
                averageStudyTime: 100,
                expectedMarks: 12,
                weightagePrediction: 15,
                topicDependency: 85,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 7,
                retentionScore: 0,
                placementScore: 90,
                interviewScore: 85,
                learningPriority: 1,
                careerMapping: ["CPU Architect", "ASIC Designer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Sequential Logic Circuits",
      description: "Circuits with memory elements where output depends on current inputs and past states.",
      chapters: [
        {
          id: "chap-3",
          title: "Flip-Flops and Registers",
          description: "Latches, Flip-Flops, timing, and Shift Registers.",
          topics: [
            {
              id: "flip-flops",
              title: "Latches and Flip-Flops",
              description: "SR, D, JK, T Flip-Flops and edge-triggering.",
              knowledge: {
                officialSyllabus: "SR, JK, D and T flip-flops, Edge triggering, Master-Slave JK flip-flop, Conversion of flip-flops.",
                deepExplanation: "Latches are level-sensitive memory elements formed by cross-coupled gates. Flip-flops are edge-triggered (synchronous) versions of latches. The SR (Set-Reset) is the most basic. The D (Data) flip-flop delays the input by one clock cycle. The JK flip-flop resolves the SR's invalid state by toggling when both inputs are 1. The Master-Slave JK was historically used to solve the 'race-around' condition in level-triggered JK latches by separating the read and write phases using two latches on inverted clocks.",
                simpleExplanation: "A flip-flop is a 1-bit memory box. SR lets you Set it to 1 or Reset it to 0. D simply remembers whatever you tell it at the exact moment the clock ticks. JK is like SR but with a 'toggle' feature. T is a toggle switch: it flips between 0 and 1 every clock tick if T is high.",
                advancedExplanation: "The fundamental equation of a flip-flop is its characteristic equation. D: Q(t+1) = D. T: Q(t+1) = T ⊕ Q. SR: Q(t+1) = S + R'Q (SR=0 constraint). JK: Q(t+1) = JQ' + K'Q. Edge triggering is implemented using an RC differentiator or internally via three interconnected SR latches (six-gate edge-triggered D flip-flop). The race-around condition in a JK latch occurs when the clock pulse width is greater than the propagation delay, causing multiple toggles in one cycle.",
                realWorldExamples: [
                  "D Flip-Flops form the basis of CPU registers and static RAM.",
                  "T Flip-Flops are the foundational building blocks of frequency dividers and digital counters."
                ],
                visualExplanationHints: [
                  "Cross-coupled NAND gates to show basic SR latch operation.",
                  "Timing diagram illustrating the race-around condition in a simple JK latch and how a Master-Slave arrangement prevents it."
                ],
                memoryTricks: [
                  "SR = Set/Reset.",
                  "D = Data or Delay.",
                  "JK = Jump/Keep (or Jack Kilby).",
                  "T = Toggle."
                ],
                conceptMaps: {
                  title: "Flip-Flops",
                  nodes: [
                    { id: "1", label: "SR Latch" },
                    { id: "2", label: "D Flip-Flop" },
                    { id: "3", label: "JK Flip-Flop" },
                    { id: "4", label: "T Flip-Flop" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Tie S & R' together" },
                    { source: "1", target: "3", label: "Feedback Q & Q'" },
                    { source: "3", target: "4", label: "Tie J & K together" }
                  ]
                },
                dependencyGraph: ["logic-families"],
                learningObjectives: [
                  "Understand the difference between latches and flip-flops.",
                  "Derive characteristic tables and excitation tables for all flip-flops.",
                  "Convert one type of flip-flop to another (e.g., SR to JK).",
                  "Explain the race-around condition and its Master-Slave solution."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Memorize the Excitation Tables—they are mandatory for designing counters. Practice flip-flop conversion (e.g., designing a T flip-flop using a D flip-flop and combinational logic).",
                examStrategy: "Flip-flop conversion is a guaranteed numerical/design question. Remember the steps: 1) Target FF Excitation Table, 2) Current FF Truth Table, 3) K-map to find inputs for current FF.",
                pyqMapping: ["pyq-ff-1", "pyq-ff-2"],
                weightage: 20,
                frequentlyAskedQuestions: [
                  { question: "What is an excitation table?", answer: "A truth table worked backwards: given the current state and the desired next state, what inputs must be applied to the flip-flop?" },
                  { question: "How is race-around condition eliminated?", answer: "By using edge-triggering, or a Master-Slave configuration, or making the clock pulse width shorter than the flip-flop delay." }
                ],
                commonMistakes: [
                  "Confusing the characteristic table (used for analysis) with the excitation table (used for design).",
                  "Forgetting that SR=11 is invalid for basic SR latches."
                ],
                typicalMisconceptions: [
                  "Believing Master-Slave JK is edge-triggered. (It is pulse-triggered; the master responds to levels, but the output changes on the edge)."
                ]
              },
              intelligence: {
                difficultyPrediction: 80,
                failureProbability: 25,
                averageStudyTime: 120,
                expectedMarks: 15,
                weightagePrediction: 20,
                topicDependency: 95,
                conceptConfidence: 75,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 5,
                retentionScore: 0,
                placementScore: 90,
                interviewScore: 95,
                learningPriority: 1,
                careerMapping: ["Hardware Engineer", "Digital Logic Designer"]
              }
            },
            {
              id: "shift-registers",
              title: "Shift Registers",
              description: "SISO, SIPO, PISO, PIPO and their applications in data manipulation.",
              knowledge: {
                officialSyllabus: "Shift Registers, SISO, SIPO, PISO, PIPO, Universal Shift Register, Ring Counter, Johnson Counter.",
                deepExplanation: "Shift Registers are cascaded arrays of flip-flops (usually D-type) sharing the same clock. They move data one bit position per clock cycle. The four primary configurations dictate how data enters and exits (Serial vs Parallel). A Universal Shift Register can perform all four operations plus bidirectional shifting. Specialized feedback arrangements create shift register counters: tying the inverted output of the last FF to the input of the first creates a Johnson Counter (Twisted Ring), while non-inverted feedback creates a standard Ring Counter.",
                simpleExplanation: "A shift register is like a bucket brigade moving water (bits) down a line. SISO passes bits one by one in and out. PIPO takes all bits at once and dumps them all at once. SIPO takes them one by one but dumps them all at once (serial to parallel conversion, like USB to an internal data bus).",
                advancedExplanation: "A standard Ring Counter with N flip-flops provides N states (one-hot encoding) but is highly inefficient in state utilization. A Johnson Counter provides 2N states and utilizes a Gray-code-like progression, making it useful for glitch-free decoding. The logic for PISO requires steering logic (MUXes) in front of each flip-flop to select between the external parallel input or the output of the previous flip-flop.",
                realWorldExamples: [
                  "UART and SPI communication protocols heavily rely on SIPO and PISO for serializing/deserializing data.",
                  "Delay lines in digital signal processing (DSP)."
                ],
                visualExplanationHints: [
                  "Diagram of a 4-bit Universal Shift Register showing the 4x1 MUXes at the D-input of each flip-flop.",
                  "State diagram of a 4-bit Johnson counter showing the 8 valid states."
                ],
                memoryTricks: [
                  "Ring Counter states = N (One-hot).",
                  "Johnson Counter states = 2N (Twisted)."
                ],
                conceptMaps: {
                  title: "Registers",
                  nodes: [
                    { id: "1", label: "Shift Registers" },
                    { id: "2", label: "SISO/SIPO" },
                    { id: "3", label: "PISO/PIPO" },
                    { id: "4", label: "Ring/Johnson Counters" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Serial In" },
                    { source: "1", target: "3", label: "Parallel In" },
                    { source: "1", target: "4", label: "Feedback" }
                  ]
                },
                dependencyGraph: ["flip-flops"],
                learningObjectives: [
                  "Differentiate between the 4 types of shift registers.",
                  "Explain the architecture of a Universal Shift Register.",
                  "Analyze the state sequence of Ring and Johnson counters and identify unused states."
                ],
                difficultyLevel: 3,
                estimatedStudyTime: 90,
                revisionStrategy: "Draw out the timing diagram for a 4-bit SIPO and PISO register. Trace the full cycle of a 4-bit Johnson Counter and note the binary values.",
                examStrategy: "Understand how to determine the clock frequency of the output of a Ring/Johnson counter relative to the input clock.",
                pyqMapping: ["pyq-sr-1", "pyq-jc-1"],
                weightage: 10,
                frequentlyAskedQuestions: [
                  { question: "What is lock-out in a ring counter?", answer: "It occurs when a shift register counter enters an unused state and continues cycling in unused states forever. Self-starting logic is added to force it back to a valid state." }
                ],
                commonMistakes: [
                  "Confusing the number of states between Ring (N) and Johnson (2N).",
                  "Assuming parallel load in PISO doesn't require a clock (it is synchronous)."
                ],
                typicalMisconceptions: [
                  "Thinking Johnson and Ring counters utilize all 2^N states (they only use a small fraction, making them inefficient as general-purpose counters)."
                ]
              },
              intelligence: {
                difficultyPrediction: 45,
                failureProbability: 10,
                averageStudyTime: 90,
                expectedMarks: 10,
                weightagePrediction: 10,
                topicDependency: 85,
                conceptConfidence: 85,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 14,
                retentionScore: 0,
                placementScore: 75,
                interviewScore: 80,
                learningPriority: 2,
                careerMapping: ["Embedded Systems Engineer"]
              }
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Counters and Finite State Machines",
      description: "Design of synchronous/asynchronous counters and Moore/Mealy machines.",
      chapters: [
        {
          id: "chap-4",
          title: "Counters and State Behavior",
          description: "Ripple counters, synchronous counters, state diagrams, and FSM design.",
          topics: [
            {
              id: "counters",
              title: "Asynchronous and Synchronous Counters",
              description: "Design and analysis of Ripple (Asynchronous) and Synchronous counters.",
              knowledge: {
                officialSyllabus: "Design of synchronous and asynchronous counters, Up/Down counters, Modulo-N counters.",
                deepExplanation: "Counters are sequential circuits that cycle through a predetermined sequence of states. Asynchronous (Ripple) counters use the output of one flip-flop to clock the next. This creates a cumulative propagation delay (ripple effect), limiting high-frequency operation but requiring simple hardware (T flip-flops tied to Vcc). Synchronous counters clock all flip-flops simultaneously, utilizing combinational logic (derived from excitation tables) to determine the next state. A Mod-N counter counts from 0 to N-1 and resets.",
                simpleExplanation: "A ripple counter is like a line of dominoes falling: each one triggers the next. It's easy to build but slow. A synchronous counter is like a synchronized dance routine: everyone moves on the exact same beat (clock). It requires more complex planning (wiring) but is very fast and precise.",
                advancedExplanation: "In a ripple counter, if the clock frequency f_clk > 1/(N * t_pd), where t_pd is the FF propagation delay, the counter outputs will exhibit transient decoding glitches. Synchronous counters avoid this but suffer from increased fan-out on the clock tree. Designing a synchronous Mod-N counter requires a state diagram, a state table, FF excitation tables, and K-map minimization for the input logic to each FF. Up/Down synchronous counters utilize a mode control bit to MUX the increment/decrement logic.",
                realWorldExamples: [
                  "Digital clocks and watches use cascaded Mod-10 (decade) and Mod-6 counters for seconds and minutes.",
                  "Program Counters in CPUs are synchronous up-counters with parallel load capability."
                ],
                visualExplanationHints: [
                  "Timing diagram of a 3-bit ripple counter showing the cumulative delay of the MSB.",
                  "A design flowchart: State Diagram -> State Table -> Excitation Table -> K-Map -> Logic Circuit."
                ],
                memoryTricks: [
                  "Asynchronous = Ripple = Slow = Simple.",
                  "Synchronous = Simultaneous = Fast = Complex."
                ],
                conceptMaps: {
                  title: "Counters",
                  nodes: [
                    { id: "1", label: "Counters" },
                    { id: "2", label: "Asynchronous (Ripple)" },
                    { id: "3", label: "Synchronous" },
                    { id: "4", label: "Mod-N / BCD" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Clock cascades" },
                    { source: "1", target: "3", label: "Common Clock" },
                    { source: "3", target: "4", label: "Specific Sequences" }
                  ]
                },
                dependencyGraph: ["flip-flops", "k-maps"],
                learningObjectives: [
                  "Design a ripple counter of any Modulus using asynchronous clear/preset.",
                  "Design a synchronous counter for an arbitrary state sequence using JK or D flip-flops.",
                  "Calculate the maximum clock frequency for a ripple counter."
                ],
                difficultyLevel: 5,
                estimatedStudyTime: 180,
                revisionStrategy: "Do at least 3 full synchronous counter designs from scratch (State diagram -> circuit) for arbitrary sequences. Remember the JK excitation table natively.",
                examStrategy: "Synchronous counter design is a standard 10-15 mark question. Do not skip steps. Show the excitation table clearly before the K-maps.",
                pyqMapping: ["pyq-cntr-1", "pyq-cntr-2"],
                weightage: 20,
                frequentlyAskedQuestions: [
                  { question: "How do you make an asynchronous Mod-10 counter?", answer: "Use a 4-bit ripple counter (Mod-16). Use a NAND gate connected to Q3 and Q1 (value 10, binary 1010). Connect the NAND output to the asynchronous active-low Clear pins of all FFs." }
                ],
                commonMistakes: [
                  "Using standard Q for the clock of the next stage for an UP counter when FFs are positive-edge triggered (You must use Q' for positive-edge, Q for negative-edge).",
                  "Messing up the JK excitation table when designing synchronous counters."
                ],
                typicalMisconceptions: [
                  "Believing asynchronous counters can be used safely in high-speed complex logic (the decoding glitches will cause massive errors in subsequent combinational logic)."
                ]
              },
              intelligence: {
                difficultyPrediction: 85,
                failureProbability: 30,
                averageStudyTime: 180,
                expectedMarks: 15,
                weightagePrediction: 20,
                topicDependency: 95,
                conceptConfidence: 70,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 5,
                retentionScore: 0,
                placementScore: 85,
                interviewScore: 90,
                learningPriority: 1,
                careerMapping: ["Hardware Engineer", "Digital Logic Designer"]
              }
            },
            {
              id: "fsm",
              title: "Finite State Machines (Moore & Mealy)",
              description: "State diagrams, reduction, and FSM models.",
              knowledge: {
                officialSyllabus: "State diagram, State table, State reduction, Moore and Mealy machine models.",
                deepExplanation: "Finite State Machines (FSMs) model sequential logic mathematically. In a Moore machine, the outputs depend ONLY on the current state. In a Mealy machine, the outputs depend on both the current state AND the current inputs. Consequently, Mealy machines often require fewer states than Moore machines, but their outputs can be asynchronously affected (glitchy) if the inputs change mid-cycle. State reduction involves identifying equivalent states (states that have identical outputs and transition to identical next-states) and merging them to minimize flip-flop and logic requirements.",
                simpleExplanation: "A Moore machine is like a traffic light: its current state (Red, Green, Yellow) directly dictates the output. A Mealy machine is like a vending machine: your output (getting a snack) depends not just on its state (enough money inserted) but also on your immediate input (which button you press).",
                advancedExplanation: "State equivalence is formally found using an Implication Table or Partition Method. Two states are equivalent if, for all inputs, they give the same output and transition to states that are also equivalent. Converting between Moore and Mealy is possible: Moore to Mealy is straightforward (map state output to transitions), while Mealy to Moore requires splitting states if a state is entered with different outputs.",
                realWorldExamples: [
                  "Network packet parsing hardware uses Mealy FSMs for high-speed protocol decoding.",
                  "Vending machine logic, elevator controllers, and combination locks."
                ],
                visualExplanationHints: [
                  "Block diagrams showing the output combinational logic tapping only state variables (Moore) vs tapping state + input variables (Mealy).",
                  "A state transition diagram demonstrating a sequence detector (e.g., detecting '1011')."
                ],
                memoryTricks: [
                  "Moore = More states (usually), output relies on state only.",
                  "Mealy = Output is 'mixed' (state + input)."
                ],
                conceptMaps: {
                  title: "FSM",
                  nodes: [
                    { id: "1", label: "FSM" },
                    { id: "2", label: "Moore (State only)" },
                    { id: "3", label: "Mealy (State + Input)" },
                    { id: "4", label: "State Reduction" }
                  ],
                  edges: [
                    { source: "1", target: "2", label: "Type 1" },
                    { source: "1", target: "3", label: "Type 2" },
                    { source: "1", target: "4", label: "Optimization" }
                  ]
                },
                dependencyGraph: ["counters"],
                learningObjectives: [
                  "Draw state diagrams for specific sequence detectors (e.g., overlapping '101').",
                  "Minimize a state table using the implication chart method.",
                  "Compare Moore and Mealy FSMs."
                ],
                difficultyLevel: 4,
                estimatedStudyTime: 120,
                revisionStrategy: "Practice sequence detector design. It's the most common FSM question. Specifically practice overlapping vs non-overlapping sequence detectors.",
                examStrategy: "Always define your states clearly in words before drawing circles. (e.g., S0: Reset, S1: Got '1', S2: Got '10'). For state reduction, clearly draw the Implication chart.",
                pyqMapping: ["pyq-fsm-1", "pyq-seq-1"],
                weightage: 15,
                frequentlyAskedQuestions: [
                  { question: "Why do Mealy machines sometimes have glitches?", answer: "Because the combinational logic for the output is directly connected to external inputs. If inputs change asynchronously to the clock, the output might momentarily spike before the clock edge registers the new state." }
                ],
                commonMistakes: [
                  "Forgetting to handle the overlapping condition in sequence detectors (e.g., when detecting '11', the sequence '111' should detect twice if overlapping is allowed).",
                  "Messing up the output placement on state diagrams (Moore has output inside the state node, Mealy has output on the transition edge)."
                ],
                typicalMisconceptions: [
                  "Thinking Mealy and Moore machines can compute different things. (They are computationally equivalent; any Moore can be converted to Mealy and vice versa)."
                ]
              },
              intelligence: {
                difficultyPrediction: 75,
                failureProbability: 20,
                averageStudyTime: 120,
                expectedMarks: 12,
                weightagePrediction: 15,
                topicDependency: 90,
                conceptConfidence: 80,
                weakTopicDetection: false,
                masteryScore: 0,
                revisionInterval: 10,
                retentionScore: 0,
                placementScore: 95,
                interviewScore: 90,
                learningPriority: 1,
                careerMapping: ["Hardware Verification Engineer", "Embedded Software Engineer"]
              }
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      name: "De Morgan's Theorems",
      expression: "(A + B)' = A' . B' \\n (A . B)' = A' + B'",
      description: "Fundamental boolean algebra rules for distributing negations."
    },
    {
      name: "Boolean Consensus Theorem",
      expression: "AB + A'C + BC = AB + A'C",
      description: "Used for boolean simplification without K-maps."
    },
    {
      name: "Full Adder Sum and Carry",
      expression: "Sum = A ⊕ B ⊕ C_{in} \\n Carry = AB + C_{in}(A ⊕ B)",
      description: "Boolean equations for a 1-bit full adder."
    },
    {
      name: "Characteristic Equation - D Flip-Flop",
      expression: "Q(t+1) = D",
      description: "Next state is exactly the current D input."
    },
    {
      name: "Characteristic Equation - JK Flip-Flop",
      expression: "Q(t+1) = J Q'(t) + K' Q(t)",
      description: "Next state logic for JK Flip-Flop."
    },
    {
      name: "Ripple Counter Max Frequency",
      expression: "f_{max} = \\frac{1}{N \\times t_{pd}}",
      description: "Maximum clock frequency for an N-bit ripple counter given FF propagation delay."
    }
  ],
  codeSnippets: [
    {
      title: "Verilog: 4:1 Multiplexer",
      language: "verilog",
      code: "module mux41 (input [3:0] in, input [1:0] sel, output reg out);\n  always @(*) begin\n    case(sel)\n      2'b00: out = in[0];\n      2'b01: out = in[1];\n      2'b10: out = in[2];\n      2'b11: out = in[3];\n    endcase\n  end\nendmodule",
      explanation: "A behavioral model of a 4-to-1 Multiplexer using a case statement."
    },
    {
      title: "Verilog: D Flip-Flop (Positive Edge)",
      language: "verilog",
      code: "module dff (input clk, input reset, input d, output reg q);\n  always @(posedge clk or posedge reset) begin\n    if (reset) q <= 1'b0;\n    else q <= d;\n  end\nendmodule",
      explanation: "Standard synchronous D flip-flop with asynchronous active-high reset."
    }
  ],
  pyqs: [
    {
      id: "pyq-kmap-1",
      year: 2021,
      question: "Simplify the boolean function F(A,B,C,D) = Σm(0,1,2,4,5,6,8,9,12,13,14) using K-Map.",
      marks: 8,
      topic: "k-maps",
      unit: "unit-1"
    },
    {
      id: "pyq-qm-2",
      year: 2022,
      question: "Use Quine-McCluskey method to simplify F(w,x,y,z) = Σm(1,3,7,11,15) + d(0,2,5).",
      marks: 12,
      topic: "k-maps",
      unit: "unit-1"
    },
    {
      id: "pyq-logic-1",
      year: 2020,
      question: "Compare TTL and CMOS logic families based on Power dissipation, Propagation delay, Fan-out, and Noise margin.",
      marks: 8,
      topic: "logic-families",
      unit: "unit-1"
    },
    {
      id: "pyq-mux-1",
      year: 2022,
      question: "Implement the boolean function F(A,B,C,D) = Σm(1,3,4,11,12,13,14,15) using an 8:1 Multiplexer.",
      marks: 8,
      topic: "mux-demux",
      unit: "unit-2"
    },
    {
      id: "pyq-cla-1",
      year: 2021,
      question: "Explain the working of a 4-bit Carry Look Ahead adder and derive its boolean expressions.",
      marks: 10,
      topic: "arithmetic-circuits",
      unit: "unit-2"
    },
    {
      id: "pyq-ff-1",
      year: 2020,
      question: "What is Race Around Condition? How is it eliminated using a Master-Slave JK flip-flop?",
      marks: 8,
      topic: "flip-flops",
      unit: "unit-3"
    },
    {
      id: "pyq-cntr-1",
      year: 2022,
      question: "Design a synchronous Mod-6 counter using T flip-flops.",
      marks: 12,
      topic: "counters",
      unit: "unit-4"
    },
    {
      id: "pyq-seq-1",
      year: 2023,
      question: "Design a Mealy sequence detector to detect the overlapping sequence '101'.",
      marks: 14,
      topic: "fsm",
      unit: "unit-4"
    }
  ],
  quizBank: [
    {
      id: "quiz-1",
      question: "Which of the following logic families has the lowest static power consumption?",
      options: ["TTL", "ECL", "CMOS", "RTL"],
      correctAnswer: "CMOS",
      explanation: "CMOS draws almost zero static power because in steady-state, one of the complementary transistors is always OFF, preventing current flow from Vcc to ground."
    },
    {
      id: "quiz-2",
      question: "A 4-variable K-map has how many cells?",
      options: ["8", "16", "32", "64"],
      correctAnswer: "16",
      explanation: "Number of cells = 2^N, where N is the number of variables. 2^4 = 16."
    },
    {
      id: "quiz-3",
      question: "What is the primary advantage of a Carry Look Ahead Adder over a Ripple Carry Adder?",
      options: ["Uses fewer gates", "Lower power consumption", "Faster addition by reducing carry propagation delay", "Simpler to design"],
      correctAnswer: "Faster addition by reducing carry propagation delay",
      explanation: "CLA computes carries in parallel, heavily reducing the sequential O(N) delay found in Ripple Carry Adders."
    },
    {
      id: "quiz-4",
      question: "Which flip-flop is commonly used to introduce exactly one clock cycle of delay?",
      options: ["SR", "JK", "D", "T"],
      correctAnswer: "D",
      explanation: "The D flip-flop (Delay or Data) transfers its input to the output on the next clock edge, acting as a 1-cycle delay element."
    },
    {
      id: "quiz-5",
      question: "In a Mealy machine, the output depends on:",
      options: ["Current state only", "Previous state only", "Current state and current inputs", "Current inputs only"],
      correctAnswer: "Current state and current inputs",
      explanation: "A Mealy machine's combinational output logic utilizes both the state register bits and the immediate external inputs."
    }
  ],
  flashcards: [
    {
      id: "fc-1",
      front: "What is a Minterm?",
      back: "A product term containing all variables of a function in either complemented or uncomplemented form (evaluates to 1)."
    },
    {
      id: "fc-2",
      front: "What is the characteristic equation for a T flip-flop?",
      back: "Q(t+1) = T ⊕ Q(t)"
    },
    {
      id: "fc-3",
      front: "Define 'Fan-out'.",
      back: "The maximum number of standard logic inputs that the output of a logic gate can reliably drive."
    },
    {
      id: "fc-4",
      front: "How many states does a 4-bit Ring Counter have?",
      back: "4 states (It is an N-state counter)."
    },
    {
      id: "fc-5",
      front: "What is the difference between a Latch and a Flip-Flop?",
      back: "Latches are level-sensitive (transparent), while Flip-Flops are edge-triggered (synchronous)."
    }
  ],
  labs: [
    {
      id: "lab-1",
      title: "Implementation of Boolean Functions using Universal Gates",
      objective: "To design and implement basic logic gates and simple boolean functions using only NAND or NOR gates.",
      tools: ["Breadboard", "7400 IC (NAND)", "7402 IC (NOR)", "LEDs", "Power Supply"],
      procedure: "1. Construct NOT, AND, OR using NAND. 2. Verify truth tables. 3. Simplify a given 3-variable function and implement it using the minimal number of ICs."
    },
    {
      id: "lab-2",
      title: "Design of a 4-bit Ripple Carry Adder",
      objective: "To understand binary addition hardware by building a 4-bit adder using 7483 IC or discrete gates.",
      tools: ["Breadboard", "7483 (4-bit binary adder IC)", "DIP switches", "LEDs"],
      procedure: "1. Provide two 4-bit inputs via DIP switches. 2. Wire the carry-in to ground. 3. Observe the sum and carry-out on LEDs for various test cases."
    },
    {
      id: "lab-3",
      title: "Flip-Flop Conversion and Verification",
      objective: "To verify truth tables of SR, D, JK, and T flip-flops and convert a D flip-flop into a T flip-flop.",
      tools: ["7474 IC (D-FF)", "7486 (XOR)", "Clock generator"],
      procedure: "1. Wire the 7474 as a standard D-FF. 2. Connect an XOR gate to the D input with inputs T and Q. 3. Apply clock pulses and observe T-FF toggling behavior."
    }
  ],
  viva: [
    {
      question: "Why are NAND and NOR called universal gates?",
      answer: "Because any boolean logic function (AND, OR, NOT) can be implemented using only NAND gates or only NOR gates."
    },
    {
      question: "Explain the race-around condition.",
      answer: "In a level-triggered JK flip-flop, if J=1, K=1, and the clock pulse width is longer than the propagation delay of the flip-flop, the output will continuously toggle back and forth within a single clock pulse, leading to an unpredictable final state."
    },
    {
      question: "What is the difference between a combinational and sequential circuit?",
      answer: "Combinational circuit outputs depend purely on present inputs (no memory). Sequential circuit outputs depend on present inputs AND past outputs/states (requires memory elements like flip-flops)."
    },
    {
      question: "What is an Essential Prime Implicant?",
      answer: "A prime implicant that covers at least one minterm that is not covered by any other prime implicant in the K-map. It must be included in the final minimal expression."
    }
  ],
  roadmap: {
    title: "Digital Electronics Mastery Plan",
    checkpoints: [
      {
        title: "Boolean Foundation",
        description: "Master Boolean algebra, De Morgan's laws, and standard SOP/POS forms.",
        duration: "Week 1",
        resources: ["Morris Mano: Chapter 2"]
      },
      {
        title: "Minimization Mastery",
        description: "Extensively practice 4 and 5 variable K-Maps. Learn Quine-McCluskey method for algorithmic minimization.",
        duration: "Week 2",
        resources: ["NPTEL Digital Circuits: K-Maps"]
      },
      {
        title: "Combinational Logic & MSI",
        description: "Understand Adders, Subtractors, and MUXes. Be able to implement any function using a MUX or Decoder.",
        duration: "Weeks 3-4",
        resources: ["Morris Mano: Chapter 4"]
      },
      {
        title: "Memory Elements",
        description: "Understand Latches vs Flip-Flops. Memorize excitation tables for SR, D, JK, T. Grasp edge-triggering concepts.",
        duration: "Week 5",
        resources: ["Morris Mano: Chapter 5"]
      },
      {
        title: "Counters and Registers",
        description: "Design synchronous counters from scratch. Understand Ripple counters and Shift registers (Ring/Johnson).",
        duration: "Weeks 6-7",
        resources: ["NPTEL: Sequential Circuits"]
      },
      {
        title: "State Machines (FSM)",
        description: "Learn to model real-world problems (like sequence detectors) into Moore and Mealy State Diagrams.",
        duration: "Week 8",
        resources: ["Morris Mano: Chapter 9"]
      }
    ]
  }
};
