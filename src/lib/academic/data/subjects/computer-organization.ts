// @ts-nocheck
import { Subject } from "../../types";

export const computerOrganization: Subject = {
  id: "coa",
  code: "CS304",
  name: "Computer Organization and Architecture",
  shortName: "COA",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "ECE"],
  color: "text-blue-500",
  description:
    "A comprehensive study of computer architecture, encompassing processor design, memory systems, I/O organization, arithmetic algorithms, and pipelining.",
  tags: ["core", "hardware", "architecture"],
  hasLab: true,
  unitCount: 5,
  topicCount: 22,
  units: [
    {
      id: "coa-u1",
      number: 1,
      title: "Basic Structure of Computers",
      weightage: 15,
      outcomes: [
        "Understand the basic structural units of a computer.",
        "Analyze the performance metrics of a computer system.",
        "Differentiate between multiprocessors and multicomputers."
      ],
      chapters: [
        {
          id: "coa-u1-c1",
          title: "Computer Types and Functional Units",
          topics: [
            {
              id: "coa-u1-c1-t1",
              title: "Functional Units",
              objectives: [
                "Identify the main components of a computer.",
                "Understand the interaction between Input, Output, Memory, ALU, and Control units."
              ],
              prerequisites: [],
              difficulty: 1,
              importance: 4,
              estMinutes: 45,
              notes: [
                "A computer consists of five functionally independent main parts: Input, Memory, ALU, Output, and Control units.",
                "Input Unit accepts coded information from human operators or electromechanical devices.",
                "Memory Unit stores programs and data. There are two classes of storage: Primary and Secondary.",
                "ALU (Arithmetic and Logic Unit) performs arithmetic and logic operations.",
                "Output Unit sends processed results to the outside world.",
                "Control Unit coordinates the operations of memory, ALU, input, and output."
              ],
              commonMistakes: [
                "Confusing ALU and Control Unit functions.",
                "Assuming secondary storage interacts directly with ALU without going through primary memory."
              ],
              examTips: [
                "Draw the block diagram of a computer showing all 5 functional units and the data/control flow paths."
              ]
            },
            {
              id: "coa-u1-c1-t2",
              title: "Basic Operational Concepts",
              objectives: [
                "Understand how an instruction is fetched and executed.",
                "Familiarize with standard registers like MAR, MDR, PC, and IR."
              ],
              prerequisites: ["coa-u1-c1-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Program Counter (PC) contains the memory address of the next instruction to be fetched.",
                "Instruction Register (IR) holds the instruction that is currently being executed.",
                "Memory Address Register (MAR) holds the address of the memory location to be accessed.",
                "Memory Data Register (MDR) contains the data to be written into or read out of the addressed memory location.",
                "Operating steps: Fetch instruction from PC address -> Decode in IR -> Fetch operands if needed -> Execute -> Store result."
              ],
              commonMistakes: [
                "Not understanding the difference between MAR and MDR.",
                "Failing to explain the role of PC during the execution cycle."
              ],
              examTips: [
                "Write down the step-by-step register transfers for a simple LOAD or ADD instruction."
              ]
            }
          ]
        },
        {
          id: "coa-u1-c2",
          title: "Performance and Multiprocessors",
          topics: [
            {
              id: "coa-u1-c2-t1",
              title: "Performance & Metrics",
              objectives: [
                "Define basic performance metrics.",
                "Calculate processor execution time."
              ],
              prerequisites: ["coa-u1-c1-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Performance is determined by how fast a computer can execute a given program.",
                "Basic Performance Equation: T = (N * S) / R",
                "Where T is execution time, N is actual number of instructions, S is average basic steps per instruction, R is clock rate.",
                "Clock rate is the inverse of clock cycle time.",
                "Techniques for improving performance include pipelining, caching, and increasing clock rate."
              ],
              commonMistakes: [
                "Miscalculating T by using clock cycle time instead of clock rate (inversely proportional).",
                "Assuming a higher clock rate automatically translates to better performance without considering IPC (Instructions Per Clock)."
              ],
              examTips: [
                "Memorize the basic performance equation; numericals are frequently asked on this."
              ]
            },
            {
              id: "coa-u1-c2-t2",
              title: "Multiprocessors & Multicomputers",
              objectives: [
                "Differentiate between multiprocessors and multicomputers.",
                "Understand shared memory vs distributed memory."
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 3,
              estMinutes: 30,
              notes: [
                "Multiprocessors: Systems that contain multiple processors sharing a common memory.",
                "Multicomputers: Distributed systems where each processor has its own local memory.",
                "Communication in multiprocessors is through shared variables.",
                "Communication in multicomputers is through message passing.",
                "Symmetric Multiprocessors (SMPs) have equal access time to all memory modules."
              ],
              commonMistakes: [
                "Confusing message passing (multicomputers) with shared variables (multiprocessors)."
              ],
              examTips: [
                "Create a comparison table of Multiprocessors vs Multicomputers."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "coa-u2",
      number: 2,
      title: "Machine Instructions and Programs",
      weightage: 20,
      outcomes: [
        "Explain different types of addressing modes.",
        "Write simple assembly language programs.",
        "Understand stacks, queues, and subroutines at the machine level."
      ],
      chapters: [
        {
          id: "coa-u2-c1",
          title: "Memory and Operations",
          topics: [
            {
              id: "coa-u2-c1-t1",
              title: "Memory Locations and Addresses",
              objectives: [
                "Understand byte addressability.",
                "Differentiate between Big-Endian and Little-Endian assignments."
              ],
              prerequisites: ["coa-u1-c1-t2"],
              difficulty: 2,
              importance: 5,
              estMinutes: 45,
              notes: [
                "Memory consists of millions of storage cells, each storing a bit of information.",
                "Usually organized into words; word length ranges from 16 to 64 bits.",
                "Byte addressability: Successive addresses refer to successive byte locations in memory.",
                "Big-Endian: Lower byte addresses are used for the most significant bytes of the word.",
                "Little-Endian: Lower byte addresses are used for the least significant bytes of the word."
              ],
              commonMistakes: [
                "Reversing the definitions of Big-Endian and Little-Endian.",
                "Failing to align memory addresses properly for word boundaries."
              ],
              examTips: [
                "Practice drawing memory maps for both Big-Endian and Little-Endian given a 32-bit hex value."
              ]
            },
            {
              id: "coa-u2-c1-t2",
              title: "Memory Operations",
              objectives: [
                "Explain the Fetch and Store memory operations."
              ],
              prerequisites: ["coa-u2-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 30,
              notes: [
                "Load (Read/Fetch): Transfers a copy of the contents of a specific memory location to the processor.",
                "Store (Write): Transfers an item of information from the processor to a specific memory location.",
                "These operations require address and data lines."
              ],
              commonMistakes: [
                "Confusing the direction of data transfer in Load vs Store."
              ],
              examTips: [
                "Define the control signals involved (Read/Write) in memory operations."
              ]
            }
          ]
        },
        {
          id: "coa-u2-c2",
          title: "Instructions and Addressing",
          topics: [
            {
              id: "coa-u2-c2-t1",
              title: "Instructions & Instruction Sequencing",
              objectives: [
                "Analyze instruction formats (0, 1, 2, and 3-address instructions).",
                "Understand instruction execution sequencing."
              ],
              prerequisites: ["coa-u2-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Three-address instruction: ADD A, B, C (A = B + C).",
                "Two-address instruction: ADD A, B (A = A + B).",
                "One-address instruction: ADD A (AC = AC + A), relies on an implied Accumulator.",
                "Zero-address instruction: ADD, relies on a Stack.",
                "Instruction Execution involves: Fetch phase and Execute phase."
              ],
              commonMistakes: [
                "Not recognizing the implied accumulator in one-address instruction architecture.",
                "Failing to account for the stack pointer changes in zero-address instructions."
              ],
              examTips: [
                "Be ready to write a small arithmetic expression, e.g. Y = (A+B)/(C*D), using all four instruction formats."
              ]
            },
            {
              id: "coa-u2-c2-t2",
              title: "Addressing Modes",
              objectives: [
                "Identify and use different addressing modes.",
                "Understand how effective address is calculated."
              ],
              prerequisites: ["coa-u2-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 75,
              notes: [
                "Immediate mode: The operand is given explicitly in the instruction.",
                "Register mode: The operand is the contents of a processor register.",
                "Absolute (Direct) mode: The operand is in a memory location; the address of this location is given explicitly in the instruction.",
                "Indirect mode: The effective address of the operand is the contents of a register or memory location whose address appears in the instruction.",
                "Index mode: The effective address is generated by adding a constant value to the contents of a register.",
                "Base with Index mode: EA = [Base Register] + [Index Register].",
                "Auto-increment / Auto-decrement: Useful for sequentially stepping through arrays or stack operations."
              ],
              commonMistakes: [
                "Calculating effective address incorrectly in Indexed mode.",
                "Confusing auto-increment timing (post-increment) with auto-decrement timing (pre-decrement)."
              ],
              examTips: [
                "Explain each mode with its syntax and Effective Address (EA) calculation formula."
              ]
            },
            {
              id: "coa-u2-c2-t3",
              title: "Stacks, Queues, and Subroutines",
              objectives: [
                "Understand processor stacks.",
                "Explain subroutine linkage and parameter passing."
              ],
              prerequisites: ["coa-u2-c2-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 60,
              notes: [
                "A stack is a LIFO (Last-In-First-Out) data structure.",
                "Stack Pointer (SP) register keeps track of the top of the stack.",
                "PUSH operation: Decrement SP, Store data at [SP].",
                "POP operation: Load data from [SP], Increment SP.",
                "Subroutines (functions) use the stack to save the return address (PC) before branching.",
                "Link register (LR) can also be used to hold the return address.",
                "Parameter passing can be done via registers, memory blocks, or the stack."
              ],
              commonMistakes: [
                "Forgetting to decrement SP before writing in a descending stack.",
                "Failing to balance PUSH and POP operations, leading to stack overflow or corrupted return addresses."
              ],
              examTips: [
                "Explain subroutine linkage using the CALL and RETURN instructions."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "coa-u3",
      number: 3,
      title: "Input/Output Organization",
      weightage: 20,
      outcomes: [
        "Comprehend various ways of accessing I/O devices.",
        "Analyze the role of interrupts in I/O operations.",
        "Explain the mechanism of Direct Memory Access (DMA)."
      ],
      chapters: [
        {
          id: "coa-u3-c1",
          title: "I/O Access and Interrupts",
          topics: [
            {
              id: "coa-u3-c1-t1",
              title: "Accessing I/O Devices",
              objectives: [
                "Understand Memory-Mapped I/O vs Isolated I/O.",
                "Learn how processors communicate with I/O registers."
              ],
              prerequisites: ["coa-u1-c1-t3"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Memory-Mapped I/O: I/O devices and memory share the same address space. Same instructions (e.g., Load/Store) used for memory and I/O.",
                "Isolated I/O: Separate address spaces for memory and I/O. Special instructions (IN/OUT) required.",
                "I/O devices interface with the processor via I/O ports (registers like data-in, data-out, status, and control)."
              ],
              commonMistakes: [
                "Assuming isolated I/O uses the same address bus without special control signals (like IO/M')."
              ],
              examTips: [
                "Provide a diagram illustrating Memory-Mapped I/O."
              ]
            },
            {
              id: "coa-u3-c1-t2",
              title: "Interrupts",
              objectives: [
                "Understand hardware interrupts and Interrupt Service Routines (ISRs).",
                "Learn handling of multiple I/O devices (Vectored vs Non-vectored)."
              ],
              prerequisites: ["coa-u3-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Interrupt: A signal sent by a device to the processor requesting immediate attention.",
                "Processor saves its current state (PC, Status registers) and branches to an ISR.",
                "Handling multiple devices: Polling, Daisy chaining, or Independent request lines.",
                "Vectored Interrupt: The interrupting device sends the starting address of the ISR (interrupt vector).",
                "Interrupt Nesting: Higher priority interrupts can interrupt the ISR of lower priority ones.",
                "Exceptions (Software Interrupts) handle errors like divide-by-zero or page faults."
              ],
              commonMistakes: [
                "Confusing polling with vectored interrupts.",
                "Forgetting that the state must be restored upon completion of the ISR (using IRET)."
              ],
              examTips: [
                "Detailed explanation of Daisy Chaining is a frequent long-answer question."
              ]
            }
          ]
        },
        {
          id: "coa-u3-c2",
          title: "Advanced I/O Mechanisms",
          topics: [
            {
              id: "coa-u3-c2-t1",
              title: "Direct Memory Access (DMA)",
              objectives: [
                "Explain the need for DMA in high-speed I/O.",
                "Understand DMA controller functioning and bus arbitration."
              ],
              prerequisites: ["coa-u3-c1-t2"],
              difficulty: 4,
              importance: 5,
              estMinutes: 60,
              notes: [
                "DMA allows direct data transfer between I/O and Memory without processor intervention.",
                "Processor initializes the DMA controller with starting address, word count, and direction of transfer.",
                "Cycle Stealing: DMA transfers one word and returns bus control to CPU.",
                "Burst Mode: DMA transfers a block of data before releasing the bus.",
                "Bus Arbitration: Mechanisms to decide which device becomes the bus master (Centralized vs Distributed)."
              ],
              commonMistakes: [
                "Thinking the CPU is entirely halted during cycle stealing (it only stalls for one memory cycle).",
                "Not mentioning the DMA controller registers (Address, Word Count, Control)."
              ],
              examTips: [
                "Draw the block diagram of a DMA Controller and explain its registers."
              ]
            },
            {
              id: "coa-u3-c2-t2",
              title: "Synchronous and Asynchronous Buses",
              objectives: [
                "Differentiate between synchronous and asynchronous bus timing."
              ],
              prerequisites: ["coa-u3-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 45,
              notes: [
                "Synchronous Bus: All devices derive timing from a common clock signal. Events occur at specific clock edges.",
                "Asynchronous Bus: No common clock. Uses handshake signals (e.g., Master Ready, Slave Ready) to coordinate data transfers.",
                "Synchronous is simpler and faster but limited by the slowest device on the bus.",
                "Asynchronous accommodates devices of varying speeds but involves overhead of handshake signals."
              ],
              commonMistakes: [
                "Failing to draw the timing diagrams accurately for the handshake process."
              ],
              examTips: [
                "Practice drawing the timing diagrams for synchronous and asynchronous read operations."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "coa-u4",
      number: 4,
      title: "The Memory System",
      weightage: 20,
      outcomes: [
        "Explain the memory hierarchy.",
        "Understand the working of semiconductor RAMs and ROMs.",
        "Analyze cache memory mapping techniques and virtual memory."
      ],
      chapters: [
        {
          id: "coa-u4-c1",
          title: "Primary Memory",
          topics: [
            {
              id: "coa-u4-c1-t1",
              title: "Semiconductor RAMs",
              objectives: [
                "Distinguish between SRAM and DRAM.",
                "Understand the internal organization of memory chips."
              ],
              prerequisites: ["coa-u2-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Static RAM (SRAM): Consists of flip-flops (usually 6 transistors per cell). Fast but expensive, used in caches.",
                "Dynamic RAM (DRAM): Stores charge in a capacitor (1 transistor + 1 capacitor). Slower, needs refreshing, cheap, used in main memory.",
                "Memory chip organization: Bits are organized into a 2D array. Row and column decoders are used to access specific cells.",
                "Synchronous DRAM (SDRAM) synchronizes data transfer with a clock signal."
              ],
              commonMistakes: [
                "Confusing the applications of SRAM (cache) and DRAM (main memory).",
                "Forgetting that DRAM requires a refresh cycle to retain data."
              ],
              examTips: [
                "Draw the 6-transistor SRAM cell and the 1-transistor DRAM cell."
              ]
            },
            {
              id: "coa-u4-c1-t2",
              title: "Read-Only Memories (ROMs)",
              objectives: [
                "Classify different types of ROMs."
              ],
              prerequisites: ["coa-u4-c1-t1"],
              difficulty: 1,
              importance: 2,
              estMinutes: 30,
              notes: [
                "ROM: Non-volatile memory. Data is permanently or semi-permanently written.",
                "PROM: Programmable ROM, can be written once by the user.",
                "EPROM: Erasable PROM, erased using UV light.",
                "EEPROM: Electrically Erasable PROM, erased electrically at byte level.",
                "Flash Memory: Similar to EEPROM but erased in blocks. Widely used in modern storage."
              ],
              commonMistakes: [
                "Using ROM generically without specifying EEPROM/Flash for modern reprogrammable uses."
              ],
              examTips: [
                "Distinguish between EPROM and EEPROM in terms of erasure method and granularity."
              ]
            }
          ]
        },
        {
          id: "coa-u4-c2",
          title: "Cache and Virtual Memory",
          topics: [
            {
              id: "coa-u4-c2-t1",
              title: "Cache Memories",
              objectives: [
                "Understand the principle of locality.",
                "Explain Direct, Associative, and Set-Associative mapping."
              ],
              prerequisites: ["coa-u4-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Cache is small, fast memory placed between CPU and Main Memory.",
                "Relies on Locality of Reference (Spatial and Temporal).",
                "Direct Mapping: Each main memory block maps to exactly one cache line. (i = j mod N)",
                "Associative Mapping: A main memory block can map to any cache line.",
                "Set-Associative Mapping: Compromise; memory block maps to a specific set of cache lines.",
                "Replacement algorithms: LRU, FIFO, Random."
              ],
              commonMistakes: [
                "Incorrectly calculating the sizes of Tag, Index, and Offset fields in mapping schemes."
              ],
              examTips: [
                "Practice numericals calculating the number of bits for Tag, Block, and Word fields for all three mapping techniques."
              ]
            },
            {
              id: "coa-u4-c2-t2",
              title: "Virtual Memory",
              objectives: [
                "Understand the concept of virtual memory and address translation.",
                "Explain paging and the role of the TLB."
              ],
              prerequisites: ["coa-u4-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 75,
              notes: [
                "Virtual Memory gives the illusion of a large memory space by using secondary storage.",
                "Address Translation: MMU converts virtual (logical) addresses to physical addresses.",
                "Paging: Virtual address space is divided into equal-sized pages; physical memory into frames.",
                "Page Table: Stored in main memory, contains base addresses of frames.",
                "Translation Lookaside Buffer (TLB): A high-speed cache for page table entries to speed up translation."
              ],
              commonMistakes: [
                "Confusing a cache miss with a page fault.",
                "Not understanding that TLB stores translations, not the actual data."
              ],
              examTips: [
                "Explain the step-by-step address translation process with a TLB hit/miss scenario."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "coa-u5",
      number: 5,
      title: "Arithmetic and Basic Processing Unit",
      weightage: 30,
      outcomes: [
        "Perform binary arithmetic operations including Booth's algorithm.",
        "Represent numbers in IEEE floating-point format.",
        "Explain hardwired and microprogrammed control unit design."
      ],
      chapters: [
        {
          id: "coa-u5-c1",
          title: "Arithmetic Operations",
          topics: [
            {
              id: "coa-u5-c1-t1",
              title: "Design of Fast Adders",
              objectives: [
                "Understand Carry-Lookahead Adders."
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Ripple-carry adders are slow due to carry propagation delay.",
                "Carry-Lookahead Adder (CLA) computes carry signals in advance based on generate (G) and propagate (P) signals.",
                "Gi = Xi * Yi (Carry generate)",
                "Pi = Xi XOR Yi (Carry propagate)",
                "Ci+1 = Gi + (Pi * Ci)",
                "Reduces addition time significantly at the cost of complex circuitry."
              ],
              commonMistakes: [
                "Incorrectly expanding the carry expressions for higher bits (C2, C3)."
              ],
              examTips: [
                "Derive the expressions for C1, C2, C3, and C4 using P and G signals."
              ]
            },
            {
              id: "coa-u5-c1-t2",
              title: "Booth Algorithm for Multiplication",
              objectives: [
                "Perform signed number multiplication using Booth's Algorithm."
              ],
              prerequisites: ["coa-u5-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Booth's Algorithm handles signed (2's complement) multiplication uniformly.",
                "Examines the multiplier bits in overlapping pairs (M_i, M_{i-1}).",
                "00 or 11: Arithmetic Right Shift (ARS).",
                "01: Add multiplicand to accumulator, then ARS.",
                "10: Subtract multiplicand from accumulator, then ARS.",
                "Reduces the number of additions required for strings of 1s."
              ],
              commonMistakes: [
                "Forgetting to perform Arithmetic Right Shift (sign extension) instead of logical shift.",
                "Misaligning the implicit M_{-1} bit (starts at 0)."
              ],
              examTips: [
                "Solve at least three examples: one positive*positive, one positive*negative, and one negative*negative."
              ]
            },
            {
              id: "coa-u5-c1-t3",
              title: "Floating Point Operations",
              objectives: [
                "Understand IEEE 754 standard for floating-point representation.",
                "Perform floating-point addition/subtraction."
              ],
              prerequisites: [],
              difficulty: 4,
              importance: 4,
              estMinutes: 60,
              notes: [
                "IEEE 754 Single Precision: 32 bits (1 sign bit, 8 exponent bits, 23 mantissa bits).",
                "Exponent is biased by 127.",
                "Value = (-1)^S * 1.M * 2^(E-127).",
                "Double Precision: 64 bits (1 sign, 11 exp, 52 mantissa), bias = 1023.",
                "Addition/Subtraction requires aligning the mantissas by matching exponents."
              ],
              commonMistakes: [
                "Forgetting the implicit '1.' before the fractional mantissa part.",
                "Not biasing the exponent correctly when converting decimal to IEEE 754."
              ],
              examTips: [
                "Convert a given decimal number (e.g., -12.625) into IEEE 754 single-precision format."
              ]
            }
          ]
        },
        {
          id: "coa-u5-c2",
          title: "Basic Processing Unit Design",
          topics: [
            {
              id: "coa-u5-c2-t1",
              title: "Fundamental Concepts & Bus Organization",
              objectives: [
                "Understand single and multiple bus organization in CPUs."
              ],
              prerequisites: ["coa-u1-c1-t2"],
              difficulty: 2,
              importance: 3,
              estMinutes: 45,
              notes: [
                "Single-bus organization: Only one data transfer at a time. ALU operations require temporary registers (Y, Z).",
                "Multiple-bus organization: Two or three buses allow parallel transfers, significantly reducing instruction execution time.",
                "Execution of a complete instruction involves fetching, decoding, operand fetching, ALU operation, and storing."
              ],
              commonMistakes: [
                "Not showing the temporary registers Y and Z in the single-bus architecture diagram."
              ],
              examTips: [
                "Write the control sequence for execution of an instruction like ADD (R3), R1 on a single-bus architecture."
              ]
            },
            {
              id: "coa-u5-c2-t2",
              title: "Hardwired & Microprogrammed Control",
              objectives: [
                "Differentiate between hardwired and microprogrammed control units."
              ],
              prerequisites: ["coa-u5-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 75,
              notes: [
                "Control Unit generates control signals to coordinate operations.",
                "Hardwired Control: Uses logic gates, state machines. Fast but inflexible and hard to modify.",
                "Microprogrammed Control: Control signals are stored as microinstructions in a Control Memory (ROM).",
                "A microprogram (sequence of microinstructions) is executed for each machine instruction.",
                "Slower than hardwired due to ROM access, but highly flexible (easy to add new instructions)."
              ],
              commonMistakes: [
                "Confusing a machine instruction with a microinstruction.",
                "Failing to explain the role of the Microprogram Counter (μPC)."
              ],
              examTips: [
                "Compare Hardwired and Microprogrammed control units in a tabular format."
              ]
            }
          ]
        }
      ]
    }
  ],
  formulas: [
    {
      id: "f-perf",
      title: "Processor Performance Equation",
      expression: "T = (N × S) / R",
      description: "Execution time (T) based on instruction count (N), average steps per instruction (S), and clock rate (R).",
      unitNumber: 1,
      tags: ["performance", "time"]
    },
    {
      id: "f-cla",
      title: "Carry Lookahead Generator",
      expression: "Ci+1 = Gi + (Pi × Ci)",
      description: "Where Gi = XiYi (Generate) and Pi = Xi ⊕ Yi (Propagate).",
      unitNumber: 5,
      tags: ["adder", "arithmetic"]
    },
    {
      id: "f-cache-direct",
      title: "Direct Cache Mapping",
      expression: "i = j mod N",
      description: "Cache line i mapped from Main Memory block j, where N is the total number of lines in the cache.",
      unitNumber: 4,
      tags: ["cache", "mapping"]
    },
    {
      id: "f-ieee754",
      title: "IEEE 754 Value",
      expression: "V = (-1)^S × (1 + M) × 2^(E-Bias)",
      description: "Value representation in IEEE 754 Floating Point format. Bias is 127 for Single Precision.",
      unitNumber: 5,
      tags: ["floating-point", "representation"]
    }
  ],
  codeSnippets: [
    {
      id: "cs-booth",
      title: "Booth Algorithm Simulation Core",
      language: "python",
      code: "def booth_multiplication(multiplicand, multiplier, bit_length=4):\n    # Core logic simulating Booth's step\n    # Checking the current bit and previous bit (M_i, M_{i-1})\n    pass # (Conceptual placeholder for implementation)",
      explanation: "A high-level view of how one might iterate through bits for Booth's algorithm. Actual implementation requires careful bitwise shifts and two's complement addition.",
      topicId: "coa-u5-c1-t2"
    },
    {
      id: "cs-cache-map",
      title: "Direct Mapping Calculation",
      language: "python",
      code: "def get_cache_line(memory_block, num_cache_lines):\n    return memory_block % num_cache_lines\n\nprint(f'Block 15 maps to line {get_cache_line(15, 8)}')",
      explanation: "A simple modulo operation demonstrating how a memory block is assigned to a specific cache line in Direct Mapping.",
      topicId: "coa-u4-c2-t1"
    }
  ],
  pyqs: [
    {
      id: "pyq-1",
      question: "Draw the block diagram of a basic computer and explain the functions of its various units.",
      years: [2018, 2020, 2022],
      marks: 10,
      unitNumber: 1,
      topicId: "coa-u1-c1-t1",
      important: true,
      hint: "Remember to include Input, Output, ALU, Control, and Memory units with data/control paths."
    },
    {
      id: "pyq-2",
      question: "Explain the different addressing modes with examples.",
      years: [2019, 2021, 2023],
      marks: 12,
      unitNumber: 2,
      topicId: "coa-u2-c2-t2",
      important: true,
      hint: "Cover at least Direct, Indirect, Register, Immediate, and Indexed modes."
    },
    {
      id: "pyq-3",
      question: "What is a DMA? Explain the functioning of a DMA controller with a neat diagram.",
      years: [2017, 2020, 2022],
      marks: 8,
      unitNumber: 3,
      topicId: "coa-u3-c2-t1",
      important: true,
      hint: "Highlight cycle stealing vs burst mode."
    },
    {
      id: "pyq-4",
      question: "Explain the three cache mapping techniques: Direct, Associative, and Set-Associative.",
      years: [2018, 2019, 2021, 2023],
      marks: 14,
      unitNumber: 4,
      topicId: "coa-u4-c2-t1",
      important: true,
      hint: "Use formulas and field sizes (Tag, Line/Set, Offset) for clarity."
    },
    {
      id: "pyq-5",
      question: "Multiply -5 and 4 using Booth's Algorithm.",
      years: [2019, 2020, 2022],
      marks: 8,
      unitNumber: 5,
      topicId: "coa-u5-c1-t2",
      important: true,
      hint: "Represent both in 4-bit 2's complement. Multiplicand = 1011, Multiplier = 0100."
    },
    {
      id: "pyq-6",
      question: "Compare hardwired control and microprogrammed control.",
      years: [2018, 2021, 2023],
      marks: 6,
      unitNumber: 5,
      topicId: "coa-u5-c2-t2",
      important: true,
      hint: "Discuss speed, flexibility, cost, and complexity."
    }
  ],
  quizBank: [
    {
      id: "q-1",
      question: "Which register holds the address of the next instruction to be fetched?",
      options: ["IR", "PC", "MAR", "MDR"],
      answerIndex: 1,
      explanation: "The Program Counter (PC) keeps track of the execution sequence by holding the address of the next instruction.",
      topicId: "coa-u1-c1-t2",
      difficulty: 1
    },
    {
      id: "q-2",
      question: "In Little-Endian format, how is a word stored?",
      options: [
        "Most significant byte at the lowest address.",
        "Least significant byte at the lowest address.",
        "Middle bytes are stored first.",
        "Bytes are stored randomly."
      ],
      answerIndex: 1,
      explanation: "Little-Endian systems store the least significant byte (the 'little end') at the lowest memory address.",
      topicId: "coa-u2-c1-t1",
      difficulty: 2
    },
    {
      id: "q-3",
      question: "Which of the following is NOT a cache replacement algorithm?",
      options: ["LRU", "FIFO", "LIFO", "Booth's"],
      answerIndex: 3,
      explanation: "Booth's is an algorithm for signed multiplication, not for cache replacement.",
      topicId: "coa-u4-c2-t1",
      difficulty: 2
    },
    {
      id: "q-4",
      question: "What does the 'Cycle Stealing' mode of DMA refer to?",
      options: [
        "Taking the CPU clock to run the DMA.",
        "Transferring data simultaneously with the CPU.",
        "Transferring one word and then returning bus control to CPU.",
        "Stealing data from memory."
      ],
      answerIndex: 2,
      explanation: "In cycle stealing, the DMA controller transfers one data word and then returns control of the bus to the CPU.",
      topicId: "coa-u3-c2-t1",
      difficulty: 3
    }
  ],
  flashcards: [
    {
      id: "fc-1",
      front: "What is the function of the MAR?",
      back: "Memory Address Register: holds the address of the memory location to be accessed (read or written).",
      topicId: "coa-u1-c1-t2"
    },
    {
      id: "fc-2",
      front: "What does TLB stand for and what is its purpose?",
      back: "Translation Lookaside Buffer: A high-speed cache that stores recent virtual-to-physical address translations.",
      topicId: "coa-u4-c2-t2"
    },
    {
      id: "fc-3",
      front: "Define Pipelining.",
      back: "A technique where multiple instructions are overlapped in execution, improving the processor's throughput.",
      topicId: "coa-u1-c2-t1"
    }
  ],
  labs: [
    {
      id: "lab-1",
      title: "Simulation of Logic Gates and Adders",
      objective: "Familiarize with hardware description languages (like Verilog/VHDL) or simulation tools to build a Carry Lookahead Adder.",
      tasks: [
        "Design half adder and full adder circuits.",
        "Implement a 4-bit ripple carry adder.",
        "Implement a 4-bit Carry Lookahead Adder and compare propagation delays."
      ],
      difficulty: 3,
      estMinutes: 120,
      vivaFollowUps: [
        "What is the difference between Generate and Propagate signals?",
        "Why is CLA faster than a ripple carry adder?"
      ]
    },
    {
      id: "lab-2",
      title: "Assembly Language Programming Basics",
      objective: "Write and execute simple programs using an assembly language simulator (e.g., 8085 or MARS for MIPS).",
      tasks: [
        "Write a program to add two 8-bit numbers.",
        "Write a program to find the largest number in an array.",
        "Demonstrate the use of subroutines and stack."
      ],
      difficulty: 3,
      estMinutes: 90,
      vivaFollowUps: [
        "Explain the addressing modes used in your program.",
        "What happens to the Stack Pointer when PUSH is executed?"
      ]
    }
  ],
  viva: [
    {
      id: "v-1",
      question: "What is the difference between Architecture and Organization?",
      answer: "Architecture refers to attributes visible to the programmer (instruction set, number of bits used for data representation). Organization refers to the operational units and their interconnections that realize the architectural specifications (hardware details, memory technology)."
    },
    {
      id: "v-2",
      question: "Why do we need cache memory if we have a large main memory?",
      answer: "Main memory (DRAM) is relatively slow compared to the CPU's processing speed. Cache (SRAM) is much faster and stores frequently accessed data to reduce the average memory access time, bridging the speed gap."
    },
    {
      id: "v-3",
      question: "What is an interrupt vector?",
      answer: "An interrupt vector is the memory address of an Interrupt Service Routine (ISR) or a pointer to it, provided by the interrupting device so the processor knows where to branch to handle the interrupt."
    }
  ],
  roadmap: [
    "coa-u1-c1-t1",
    "coa-u1-c1-t2",
    "coa-u1-c2-t1",
    "coa-u1-c2-t2",
    "coa-u2-c1-t1",
    "coa-u2-c1-t2",
    "coa-u2-c2-t1",
    "coa-u2-c2-t2",
    "coa-u2-c2-t3",
    "coa-u3-c1-t1",
    "coa-u3-c1-t2",
    "coa-u3-c2-t1",
    "coa-u3-c2-t2",
    "coa-u4-c1-t1",
    "coa-u4-c1-t2",
    "coa-u4-c2-t1",
    "coa-u4-c2-t2",
    "coa-u5-c1-t1",
    "coa-u5-c1-t2",
    "coa-u5-c1-t3",
    "coa-u5-c2-t1",
    "coa-u5-c2-t2"
  ]
};
