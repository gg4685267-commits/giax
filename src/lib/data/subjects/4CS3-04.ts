// @ts-nocheck
import type { SubjectDataset } from '../../../types/academic-engine';

export const MicroprocessorDataset: SubjectDataset = {
  id: "4CS3-04",
  title: "Microprocessor & Interfaces",
  description: "A comprehensive and exhaustive guide to 8085 microprocessor architecture, assembly language programming, and peripheral interfacing.",
  units: [
    {
      id: "u1",
      title: "Introduction",
      description: "Objective, scope of course and relation with other subjects, introduction to microprocessors.",
      chapters: [
        {
          id: "u1-c1",
          title: "Introduction to Microprocessors",
          description: "Basic concepts, history, and role of microprocessors in modern computing.",
          content: `
# Introduction to Microprocessors

A **Microprocessor** is a central processing unit (CPU) on a single integrated circuit (IC) containing millions of very small components including transistors, resistors, and diodes that work together. 

## Objectives and Scope
The microprocessor is the heart of any normal computer, whether it is a desktop machine, a server, or an embedded system. The scope of studying microprocessors includes understanding their internal architecture, instruction sets, and how they interface with external memory and I/O peripherals to perform complex tasks. 

## Relation with Other Subjects
- **Digital Electronics:** Provides the foundational knowledge of logic gates, flip-flops, registers, and counters which make up the internal circuitry of a microprocessor.
- **Computer Organization & Architecture:** Explains the broader system design, memory hierarchy, and I/O organization, complementing the component-level view of microprocessors.

## Basic Concepts
1. **ALU (Arithmetic Logic Unit):** Performs arithmetic and logical operations on the data.
2. **Control Unit:** Fetches, decodes, and executes instructions, providing necessary timing and control signals to all operations.
3. **Registers:** Temporary storage areas within the CPU for fast data manipulation.
4. **Buses:** 
   - **Address Bus:** Carries the address of the memory location or I/O device.
   - **Data Bus:** Carries the actual data being transferred.
   - **Control Bus:** Carries control signals like read, write, memory, and I/O indicators.

---
### Viva Questions
1. **What is a microprocessor?**
   *Answer:* It is a multipurpose, programmable, clock-driven, register-based electronic device that reads binary instructions from a storage device called memory, accepts binary data as input, and processes data according to those instructions to provide output.
2. **What is the difference between a microprocessor and a microcontroller?**
   *Answer:* A microprocessor contains only the CPU and relies on external RAM, ROM, and I/O peripherals. A microcontroller contains a CPU, RAM, ROM, and I/O ports all integrated onto a single chip.

### Previous Year Questions (PYQs)
- **Q:** Explain the evolution of microprocessors. (RTU 2018)
- **Q:** Discuss the relationship between microprocessors and digital electronics. (RTU 2020)
          `,
          topics: [
            {
              id: "u1-c1-t1",
              title: "Evolution of Microprocessors",
              content: "Microprocessors evolved from 4-bit processors (Intel 4004 in 1971) to 8-bit (Intel 8085), 16-bit (Intel 8086), 32-bit (Pentium), and 64-bit architectures. This evolution brought increased processing speed, larger memory addressing capabilities, and more complex instruction sets."
            }
          ],
          quiz: [
            {
              id: "q1",
              question: "Which of the following was the first commercial microprocessor?",
              options: ["Intel 8085", "Intel 4004", "Intel 8086", "Motorola 6800"],
              correctOptionIndex: 1,
              explanation: "The Intel 4004, introduced in 1971, was the first commercial microprocessor, functioning as a 4-bit CPU."
            },
            {
              id: "q1b",
              question: "The bus which is bidirectional is the:",
              options: ["Address Bus", "Data Bus", "Control Bus", "None of the above"],
              correctOptionIndex: 1,
              explanation: "The data bus is bidirectional because data can flow into the microprocessor (read) or out of the microprocessor (write)."
            }
          ]
        }
      ]
    },
    {
      id: "u2",
      title: "8085 Microprocessor Architecture",
      description: "Architecture, pins, ROM/RAM, memory organization.",
      chapters: [
        {
          id: "u2-c1",
          title: "8085 Architecture and Pin Diagram",
          description: "Internal architecture, functional blocks, and pin configuration of the 8085 microprocessor.",
          content: `
# 8085 Microprocessor Architecture

The Intel 8085 is an 8-bit microprocessor introduced in 1976. It operates on a single +5V power supply and uses an internal clock frequency of 3.2 MHz (requires a 6.14 MHz external crystal).

## Internal Architecture
1. **ALU (Arithmetic Logic Unit):** An 8-bit unit that performs arithmetic (add, subtract) and logic (AND, OR, XOR) operations.
2. **Registers:**
   - **General Purpose Registers:** Six 8-bit registers named B, C, D, E, H, L. They can be paired (BC, DE, HL) for 16-bit operations. The HL pair is uniquely designed to act as a default memory pointer.
   - **Accumulator (A):** 8-bit register used for all ALU operations. One operand must always be in the accumulator.
   - **Program Counter (PC):** 16-bit register holding the address of the *next* instruction to be fetched from memory.
   - **Stack Pointer (SP):** 16-bit register pointing to the top of the stack memory in RAM.
   - **Flag Register:** Contains 5 flags (Sign, Zero, Auxiliary Carry, Parity, Carry).
3. **Instruction Register & Decoder:** Fetches the instruction opcode from memory, stores it in the Instruction Register, and decodes it.

## Pin Description
The 8085 is packaged as a 40-pin Dual In-line Package (DIP).
- **Address Bus (A8-A15):** Unidirectional, carries the higher order address bytes (Pins 21-28).
- **Multiplexed Address/Data Bus (AD0-AD7):** Bidirectional. Carries lower order address during the first clock cycle (T1) and data during subsequent cycles (Pins 12-19).
- **Control and Status Signals:**
  - \`ALE\` (Address Latch Enable): Used to demultiplex the AD bus.
  - \`RD'\`: Read control signal (Active Low).
  - \`WR'\`: Write control signal (Active Low).
  - \`IO/M'\`: Status signal distinguishing between I/O operations (High) and Memory operations (Low).
- **Interrupts:** TRAP, RST 7.5, RST 6.5, RST 5.5, INTR, INTA'.
- **Serial I/O:** SID (Serial Input Data), SOD (Serial Output Data).

## Memory Interfacing (ROM/RAM)
The 8085 has a 16-bit address bus and can thus address up to $2^{16} = 65,536$ bytes (64 KB) of memory.
- **ROM:** Used to store the monitor program or firmware (non-volatile). Interfaced primarily using memory read operations.
- **RAM:** Used for storing temporary data, user programs, and the stack. Supports both read and write operations.
- **Address Decoding:** External logic (like NAND gates or 74LS138 decoders) is used to generate Chip Select (CS) signals for individual memory chips based on the upper address lines.

---
### Viva Questions
1. **Why is the AD0-AD7 bus multiplexed?**
   *Answer:* To reduce the number of pins on the IC. 8 pins serve dual purposes, bringing the pin count down to a manageable 40.
2. **What is the function of the ALE pin?**
   *Answer:* It outputs a high pulse during the first T-state of every machine cycle to latch the lower order address from the multiplexed AD bus into an external latch (like 74LS373).
3. **What is the size of the Program Counter in 8085 and why?**
   *Answer:* 16 bits, because it needs to hold memory addresses, and the 8085 has a 16-bit address bus (capable of addressing 64KB).

### Previous Year Questions (PYQs)
- **Q:** Draw and explain the internal architecture block diagram of the 8085 microprocessor. (RTU 2019, 2021)
- **Q:** Explain the significance of the following pins: ALE, IO/M', HOLD, READY, TRAP. (RTU 2017)
- **Q:** Design an interfacing circuit to connect 8KB of RAM and 8KB of EPROM to an 8085 microprocessor. (RTU 2020)
          `,
          topics: [
            {
              id: "u2-c1-t1",
              title: "Flag Register in 8085",
              content: "The 8-bit flag register (D7-D0) contains 5 status flags that change according to ALU operation results: \n\n1. **Sign (S - D7):** Set to 1 if result is negative (MSB is 1).\n2. **Zero (Z - D6):** Set to 1 if the entire 8-bit result is zero.\n3. **Auxiliary Carry (AC - D4):** Set to 1 if a carry propagates from D3 to D4. Used internally for BCD addition.\n4. **Parity (P - D2):** Set to 1 if the result has even parity (even number of 1s).\n5. **Carry (CY - D0):** Set to 1 if there is a carry out from the MSB during addition, or a borrow during subtraction.\nBits D1, D3, and D5 are unspecified/don't care."
            }
          ],
          quiz: [
            {
              id: "q2",
              question: "In the 8085 microprocessor, which register pair is conventionally used as a memory pointer?",
              options: ["BC", "DE", "HL", "SP"],
              correctOptionIndex: 2,
              explanation: "The HL register pair acts as the default memory pointer for instructions like 'MOV A, M'."
            },
            {
              id: "q3",
              question: "What is the memory addressing capacity of the 8085 microprocessor?",
              options: ["16 KB", "32 KB", "64 KB", "1 MB"],
              correctOptionIndex: 2,
              explanation: "The 8085 has a 16-bit address bus, allowing it to address 2^16 = 65,536 bytes (64 KB) of memory."
            }
          ]
        }
      ]
    },
    {
      id: "u3",
      title: "Software Architecture & Instruction Set",
      description: "Instructions, addressing modes, instruction cycle, machine cycles.",
      chapters: [
        {
          id: "u3-c1",
          title: "Instruction Set and Addressing Modes",
          description: "Classification of 8085 instructions and different ways to specify operands.",
          content: `
# Software Architecture and Instruction Set

An instruction is a binary command given to the microprocessor to perform a specific task on given data. It consists of an **Opcode** (operation to be performed) and an **Operand** (data to be operated on).

## Addressing Modes
The method by which the microprocessor identifies the operand is called the addressing mode. The 8085 has 5 addressing modes:
1. **Immediate Addressing:** The 8/16-bit data is provided directly in the instruction.
   - Example: \`MVI A, 32H\` (Move 32H directly into A), \`LXI H, 2000H\`.
2. **Register Addressing:** The operand is stored in one of the general-purpose registers.
   - Example: \`MOV A, B\` (Copy B into A), \`ADD C\`.
3. **Direct Addressing:** The 16-bit absolute memory address of the operand is given in the instruction.
   - Example: \`LDA 2050H\` (Load Accumulator with data from memory 2050H), \`STA 3000H\`.
4. **Indirect (Register Indirect) Addressing:** The memory address is held in a register pair (usually HL).
   - Example: \`MOV A, M\` (Copy data from memory pointed to by HL into A), \`ADD M\`.
5. **Implied/Implicit Addressing:** The operand is implicit in the instruction, typically operating on the Accumulator.
   - Example: \`CMA\` (Complement Accumulator), \`RAL\` (Rotate Accumulator Left).

## Instruction Groups
1. **Data Transfer Group:** Copies data between registers or memory. Do NOT affect flags. (\`MOV\`, \`MVI\`, \`LDA\`, \`STA\`, \`LXI\`, \`XCHG\`).
2. **Arithmetic Group:** Performs Add, Subtract, Increment, Decrement. Affects flags. (\`ADD\`, \`ADC\`, \`SUB\`, \`SBB\`, \`INR\`, \`DCR\`, \`DAD\`).
3. **Logical Group:** Performs AND, OR, XOR, Compare, Rotate. (\`ANA\`, \`ORA\`, \`XRA\`, \`CMP\`, \`RAL\`, \`RAR\`).
4. **Branch Group:** Changes execution sequence. (\`JMP\`, \`JC\`, \`JZ\`, \`CALL\`, \`RET\`, \`RST\`).
5. **Machine Control Group:** Stack/Hardware control. (\`PUSH\`, \`POP\`, \`IN\`, \`OUT\`, \`HLT\`, \`NOP\`, \`EI\`, \`DI\`).

## Instruction Cycle & Machine Cycles
- **Instruction Cycle:** Total time required to fetch, decode, and execute an instruction.
- **Machine Cycle:** Time required to access memory or I/O. (e.g., Opcode Fetch, Memory Read, Memory Write, I/O Read, I/O Write).
- **T-State:** One clock period.
- **Opcode Fetch Cycle:** The first machine cycle of every instruction. It usually takes 4 T-states.

---
### Viva Questions
1. **Does the instruction \`MOV A, B\` affect any flags?**
   *Answer:* No, data transfer instructions do not affect any flags in the 8085.
2. **What is the difference between \`JMP\` and \`CALL\`?**
   *Answer:* Both change the execution sequence, but \`CALL\` pushes the return address (the next instruction's address) onto the stack before jumping, whereas \`JMP\` does not save a return address.
3. **What is the function of the \`NOP\` instruction?**
   *Answer:* No Operation. It doesn't do anything but consumes 4 T-states. It is used to generate small time delays or to reserve space in a program.

### Previous Year Questions (PYQs)
- **Q:** Classify the instruction set of the 8085 based on function and give two examples of each. (RTU 2018)
- **Q:** Explain the various addressing modes of the 8085 microprocessor with suitable examples. (RTU 2019, 2022)
- **Q:** Draw the timing diagram for the instruction \`MVI A, 32H\` and explain its machine cycles. (RTU 2021)
          `,
          topics: [
            {
              id: "u3-c1-t1",
              title: "Timing Diagram for Opcode Fetch",
              content: "An Opcode Fetch machine cycle generally takes 4 T-states.\n- **T1:** Higher order address placed on A8-A15, lower order on AD0-AD7. ALE goes high to latch AD0-AD7. IO/M'=0.\n- **T2:** AD0-AD7 changes from address to data bus. RD' goes low, signaling memory to output data.\n- **T3:** Memory places the Opcode on the data bus. The microprocessor reads it at the falling edge of T3.\n- **T4:** RD' goes high. The microprocessor decodes the opcode internally. No bus activity."
            }
          ],
          quiz: [
            {
              id: "q4",
              question: "What addressing mode is used in the instruction 'LXI H, 2050H'?",
              options: ["Direct Addressing", "Immediate Addressing", "Register Addressing", "Indirect Addressing"],
              correctOptionIndex: 1,
              explanation: "LXI stands for Load Register Pair Immediate. The 16-bit operand (2050H) is directly present in the instruction, making it Immediate Addressing."
            },
            {
              id: "q5",
              question: "Which instruction pushes the Program Counter onto the stack?",
              options: ["PUSH", "CALL", "JMP", "RET"],
              correctOptionIndex: 1,
              explanation: "The CALL instruction pushes the current Program Counter (return address) onto the stack before jumping to the subroutine."
            }
          ]
        }
      ]
    },
    {
      id: "u4",
      title: "Assembly Language Programming & Interrupts",
      description: "ALP concepts, loops, subroutines, interrupts of 8085, and 8259 PIC.",
      chapters: [
        {
          id: "u4-c1",
          title: "Assembly Language Programming",
          description: "Writing assembly programs, loops, delays, and subroutines.",
          content: `
# Assembly Language Programming (ALP)

Programming the 8085 involves writing sequences of mnemonics that translate into machine code. Key programming structures include arithmetic processing, looping, array operations, and subroutines.

## 1. Arithmetic Programs

**Example: Addition of two 8-bit numbers (Result > 8 bits)**
Assume numbers are at 2000H and 2001H. Store sum at 2002H and carry at 2003H.
\`\`\`assembly
      LXI H, 2000H ; Point to first operand
      MOV A, M     ; A = First operand
      INX H        ; Point to second operand
      MVI C, 00H   ; C will store the carry, initialize to 0
      ADD M        ; A = A + Second operand
      JNC SAVE     ; If no carry, jump to SAVE
      INR C        ; If carry occurred, increment C
SAVE: INX H        ; Point to 2002H
      MOV M, A     ; Store lower byte of sum
      INX H        ; Point to 2003H
      MOV M, C     ; Store carry byte
      HLT          ; Stop
\`\`\`

## 2. Looping and Array Operations

**Example: Block Transfer**
Transfer 10 bytes of data from source (2000H) to destination (3000H).
\`\`\`assembly
      LXI H, 2000H  ; Source pointer
      LXI D, 3000H  ; Destination pointer
      MVI C, 0AH    ; Counter = 10 (0AH)
LOOP: MOV A, M      ; Get byte from source
      STAX D        ; Store byte to destination
      INX H         ; Increment source pointer
      INX D         ; Increment destination pointer
      DCR C         ; Decrement counter
      JNZ LOOP      ; Jump back if counter is not zero
      HLT
\`\`\`

## 3. Subroutines and Time Delays
A subroutine is a block of code executing a specific task, callable from anywhere using \`CALL\`, and returning via \`RET\`.

**Delay Routine Example:**
\`\`\`assembly
DELAY: MVI B, FFH   ; Outer loop counter
OUTER: MVI C, FFH   ; Inner loop counter
INNER: DCR C        ; 4 T-States
       JNZ INNER    ; 10/7 T-States
       DCR B        ; 4 T-States
       JNZ OUTER    ; 10/7 T-States
       RET          ; 10 T-States
\`\`\`

---
### Viva Questions
1. **What is the difference between \`JC\` and \`JNC\`?**
   *Answer:* \`JC\` jumps to the specified address if the Carry flag is set (CY=1). \`JNC\` jumps if the Carry flag is not set (CY=0).
2. **Why is the Stack Pointer initialized at the highest RAM address?**
   *Answer:* Because the stack grows downwards. When data is pushed, the stack pointer decrements.

### Previous Year Questions (PYQs)
- **Q:** Write an assembly language program in 8085 to find the largest number in a block of 10 data bytes. (RTU 2018)
- **Q:** Write an ALP to multiply two 8-bit numbers using successive addition. (RTU 2020)
          `,
          topics: [],
          quiz: [
            {
              id: "q6",
              question: "In 8085, which instruction is used to swap the contents of HL and DE register pairs?",
              options: ["SWAP", "XCHG", "XTHL", "SPHL"],
              correctOptionIndex: 1,
              explanation: "The XCHG instruction exchanges the 16-bit contents of the HL and DE register pairs."
            }
          ]
        },
        {
          id: "u4-c2",
          title: "Interrupts & 8259 Programmable Interrupt Controller",
          description: "8085 hardware interrupts and the 8259 PIC.",
          content: `
# Interrupts in 8085

An interrupt is an external signal that temporarily suspends the microprocessor's current program to service a high-priority external device (using an Interrupt Service Routine - ISR).

## Hardware Interrupts of 8085
The 8085 features 5 hardware interrupts. In order of decreasing priority:
1. **TRAP:** Non-maskable, highest priority. Vectored (Address = 0024H). Triggered by both edge and level.
2. **RST 7.5:** Maskable. Vectored (Address = 003CH). Positive edge triggered.
3. **RST 6.5:** Maskable. Vectored (Address = 0034H). Level triggered.
4. **RST 5.5:** Maskable. Vectored (Address = 002CH). Level triggered.
5. **INTR:** Maskable, lowest priority. Non-vectored (requires the external device to provide the interrupt vector via the data bus during the INTA' cycle).

- **SIM (Set Interrupt Mask):** Used to mask/unmask RST 7.5, 6.5, 5.5, and also send serial output data (SOD).
- **RIM (Read Interrupt Mask):** Reads the current mask status, pending interrupts, and serial input data (SID).

## 8259 Programmable Interrupt Controller (PIC)
When multiple devices need to interrupt the CPU, the single INTR pin isn't enough. The Intel 8259 PIC acts as a multiplexer and manager for interrupts.
- **Features:**
  - Manages up to 8 interrupts (IR0 - IR7).
  - Can be cascaded (1 master, up to 8 slaves) to handle up to 64 interrupts.
  - Resolves priority (Fixed, Rotating, or Specific Rotation).
  - Programmable via ICWs (Initialization Command Words) and OCWs (Operational Command Words).
- **Operation:** Upon receiving an interrupt, it sends INTR to the CPU. The CPU responds with INTA', and the 8259 places the pre-programmed vector opcode (like CALL) on the data bus.

---
### Viva Questions
1. **Which interrupt cannot be masked or disabled?**
   *Answer:* TRAP. It is non-maskable.
2. **What does Vectored Interrupt mean?**
   *Answer:* A vectored interrupt is one where the microprocessor automatically knows the memory address of the Interrupt Service Routine (ISR) when the interrupt occurs.
3. **How is the vector address of RST 6.5 calculated?**
   *Answer:* $6.5 \\times 8 = 52$ (decimal). Convert 52 to Hexadecimal $\\rightarrow 34H$. So, vector address is $0034H$.

### Previous Year Questions (PYQs)
- **Q:** Discuss the hardware interrupts of the 8085 microprocessor according to priority and vector addresses. (RTU 2017, 2021)
- **Q:** Explain the architecture of the 8259 Programmable Interrupt Controller with a block diagram. (RTU 2019)
- **Q:** Differentiate between maskable and non-maskable interrupts. (RTU 2022)
          `,
          topics: [],
          quiz: [
            {
              id: "q7",
              question: "Which 8085 interrupt is both edge and level triggered?",
              options: ["RST 7.5", "TRAP", "INTR", "RST 5.5"],
              correctOptionIndex: 1,
              explanation: "TRAP requires a rising edge followed by a sustained level to be acknowledged, making it both edge and level triggered. This prevents false triggering from noise spikes."
            },
            {
              id: "q8",
              question: "How many interrupts can a single 8259 PIC handle?",
              options: ["4", "8", "16", "64"],
              correctOptionIndex: 1,
              explanation: "A single 8259 PIC can manage up to 8 interrupt inputs (IR0 to IR7)."
            }
          ]
        }
      ]
    },
    {
      id: "u5",
      title: "Interfacing Peripheral Devices",
      description: "Interfacing of programmable peripheral ICs: 8255 (PPI), 8254 (Timer), 8279 (Keyboard/Display).",
      chapters: [
        {
          id: "u5-c1",
          title: "8255 Programmable Peripheral Interface (PPI)",
          description: "Architecture, modes of operation, and control word of 8255.",
          content: `
# 8255 Programmable Peripheral Interface

The Intel 8255 is an extensively used programmable peripheral designed to interface parallel peripheral devices (printers, ADCs, DACs, keypads) to the microcomputer bus.

## Internal Architecture
It features 24 programmable I/O pins grouped into three 8-bit ports:
- **Port A:** One 8-bit data port.
- **Port B:** One 8-bit data port.
- **Port C:** One 8-bit port, further divided into two 4-bit ports (Port C Upper and Port C Lower). Port C is heavily utilized for handshaking control signals.

## Operating Modes
The 8255 is configured by writing an 8-bit code to its internal Control Register.
1. **BSR Mode (Bit Set/Reset Mode):** Operates only on Port C. It allows setting or resetting individual pins of Port C without affecting the others. (Control Word bit D7 = 0).
2. **I/O Modes (Control Word bit D7 = 1):**
   - **Mode 0 (Simple I/O):** Ports A, B, and C function as simple input or output ports without handshaking.
   - **Mode 1 (Strobed I/O):** Ports A and B function as I/O ports with handshaking. Port C lines provide the requisite handshake signals (STB, IBF, OBF, ACK).
   - **Mode 2 (Bidirectional Bus):** Port A functions as a bidirectional data bus with handshaking. Port C provides the handshake signals. Port B can independently operate in Mode 0 or 1.

## Control Word Format (I/O Mode)
- **D7:** 1 for I/O Mode.
- **D6, D5:** Mode selection for Group A (Port A & Port C Upper). 00=Mode 0, 01=Mode 1, 1X=Mode 2.
- **D4:** Port A Direction (1=Input, 0=Output).
- **D3:** Port C Upper Direction (1=Input, 0=Output).
- **D2:** Mode selection for Group B (Port B & Port C Lower). 0=Mode 0, 1=Mode 1.
- **D1:** Port B Direction (1=Input, 0=Output).
- **D0:** Port C Lower Direction (1=Input, 0=Output).

*Example:* To configure all ports as output in Mode 0: Control Word = \`10000000\` = \`80H\`.

---
### Viva Questions
1. **What is handshaking in 8255?**
   *Answer:* Handshaking is an asynchronous data transfer scheme utilizing control signals to coordinate transfer between devices operating at different speeds (e.g., microprocessor and printer).
2. **Can Port A operate in BSR mode?**
   *Answer:* No, BSR mode is exclusively for manipulating individual bits of Port C.

### Previous Year Questions (PYQs)
- **Q:** Draw the block diagram of 8255 PPI and explain its operating modes. (RTU 2018, 2021)
- **Q:** What is the control word to set Port A as input, Port B as output, and Port C as input in Mode 0? (RTU 2020)
  *Solution:* D7=1. D6,5=00 (Group A Mode 0). D4=1 (Port A in). D3=1 (Port C upper in). D2=0 (Group B Mode 0). D1=0 (Port B out). D0=1 (Port C lower in). Code: 10011001 = 99H.
          `,
          topics: [
            {
              id: "u5-c1-t1",
              title: "8254 Programmable Interval Timer",
              content: "The 8254 features three independent 16-bit down-counters. Operating modes:\n- Mode 0: Interrupt on terminal count.\n- Mode 1: Hardware retriggerable one-shot.\n- Mode 2: Rate generator (Divide by N counter).\n- Mode 3: Square wave generator.\n- Mode 4: Software triggered strobe.\n- Mode 5: Hardware triggered strobe."
            },
            {
              id: "u5-c1-t2",
              title: "8279 Programmable Keyboard/Display Controller",
              content: "The 8279 interfaces a matrix keyboard and multiplexed 7-segment displays. It automatically scans the keyboard matrix, performs debounce operations, and stores pressed key codes in an 8-byte FIFO RAM. For displays, it continuously multiplexes data from its internal 16-byte display RAM to the LEDs without CPU intervention."
            }
          ],
          quiz: [
            {
              id: "q9",
              question: "In 8255, how many pins make up Port C?",
              options: ["4", "8", "16", "24"],
              correctOptionIndex: 1,
              explanation: "Port C is an 8-bit port, containing 8 pins (PC0 - PC7). It is logically divided into two 4-bit parts."
            }
          ]
        }
      ]
    },
    {
      id: "u6",
      title: "Applications & Serial Interfacing",
      description: "Interfacing LCD, Keyboard, USART 8251, RS232C standard.",
      chapters: [
        {
          id: "u6-c1",
          title: "Real-world Interfacing (LCD & Keyboard)",
          description: "Software and hardware techniques for interfacing LCDs and Keyboards.",
          content: `
# Practical Interfacing Applications

## 1. Alphanumeric LCD Interfacing
A typical 16x2 LCD (HD44780 controller) is interfaced using the 8255.
- **Hardware setup:** 8-bit Data lines (D0-D7) connect to 8255 Port A. Control lines RS, R/W, and Enable (E) connect to Port C pins.
- **RS (Register Select):** 0 for commands (clear screen, move cursor), 1 for data (ASCII characters).
- **R/W (Read/Write):** Kept at 0 for writing to the LCD.
- **E (Enable):** Requires a High-to-Low pulse to latch data.

**Assembly Flow for Command Write:**
1. Output command byte to Port A.
2. Set RS=0, R/W=0, E=1 on Port C.
3. Call small delay.
4. Set E=0 on Port C to create falling edge.
5. Call delay (LCD needs time to process).

## 2. Matrix Keyboard Interfacing
To minimize I/O pins, switches are arranged in a matrix. A 4x4 keypad (16 keys) uses 8 pins (4 rows, 4 columns).
- **Scanning:** Rows are outputs, columns are inputs with pull-up resistors. The program makes one row logic 0 at a time and reads the columns. If a column reads 0, the key at the intersection of the active row and active column is pressed.
- **Debouncing:** Mechanical contacts bounce upon closure, causing false multiple triggers. A software delay of ~20ms is implemented after a key press is detected. The key is read again to confirm it is a stable press.

---
### Viva Questions
1. **Why is debouncing necessary for mechanical keyboards?**
   *Answer:* When a mechanical switch is pressed, the metal contacts bounce against each other for a few milliseconds, creating a train of pulses. The fast microprocessor would read this as multiple key presses. Debouncing ignores these spurious pulses.
2. **What does RS=1 and R/W=1 on an LCD mean?**
   *Answer:* RS=1 (Data Register), R/W=1 (Read). The microprocessor is reading data (or busy flag status) from the LCD.

### Previous Year Questions (PYQs)
- **Q:** Explain the interfacing of a 16x2 LCD with the 8085 using an 8255 PPI. Include the necessary flowchart. (RTU 2019)
- **Q:** Describe the row scanning technique for a matrix keyboard. How is software debouncing achieved? (RTU 2018)
          `,
          topics: [
            {
              id: "u6-c1-t1",
              title: "Stepper Motor Interfacing",
              content: "A stepper motor is controlled by providing a sequential stepping pattern to its coils. The 8255 outputs this binary pattern to a motor driver IC (like ULN2003). Speed is controlled by adjusting the software delay between consecutive steps. Reversing the sequence reverses motor direction."
            }
          ],
          quiz: []
        },
        {
          id: "u6-c2",
          title: "Serial Communication & 8251 USART",
          description: "Synchronous and asynchronous serial communication, 8251 USART, RS-232C.",
          content: `
# Serial Communication

For long-distance data transfer, parallel communication is expensive (requires many wires) and prone to crosstalk and skew. Serial communication transmits data one bit at a time over a single wire.

## Asynchronous vs Synchronous
- **Asynchronous:** No shared clock line. Data is sent in small packets (frames) wrapped with a Start Bit (Logic 0) and Stop Bit(s) (Logic 1). Both transmitter and receiver must agree on the **Baud Rate** (e.g., 9600 bps).
- **Synchronous:** A shared clock synchronizes transmission. Faster, no start/stop bits overhead, used for bulk data transfer.

## 8251 USART (Programmable Communication Interface)
The Intel 8251 supports both synchronous and asynchronous modes.
- **Key Pins:** 
  - \`TxD\` (Transmit Data): Serial data output.
  - \`RxD\` (Receive Data): Serial data input.
  - \`TxC'/\`RxC'\`: Transmitter/Receiver clocks (determine baud rate).
- **Initialization:** Software must first send a Mode Word (sets baud rate factor, parity, stop bits) followed by a Command Word (enables Tx/Rx, error resets).

## RS-232C Standard
RS-232C is an EIA standard defining the physical and electrical characteristics for serial communication.
- **Logic Levels:** 
  - Logic 1 (Mark) = -3V to -15V.
  - Logic 0 (Space) = +3V to +15V.
- **MAX232 Level Converter:** Microprocessors operate at TTL levels (0V and 5V). The MAX232 IC acts as a bridge, utilizing internal charge pumps to step 5V TTL up/down to RS-232 voltage levels (+/- 10V) for safe transmission over serial cables.

---
### Viva Questions
1. **What is Baud Rate?**
   *Answer:* The rate at which the signal state changes per second. In binary RS-232 serial communication, baud rate equals bit rate (bits per second).
2. **Why do we need the MAX232 IC?**
   *Answer:* Because the 8085 outputs 5V TTL signals, but the RS-232 standard requires negative voltages for logic 1 and positive voltages for logic 0. MAX232 performs this voltage level translation.

### Previous Year Questions (PYQs)
- **Q:** Distinguish between synchronous and asynchronous serial data transmission. (RTU 2017)
- **Q:** Explain the internal block diagram of the 8251 USART. (RTU 2021)
- **Q:** What is the RS-232C standard? Draw a circuit showing an 8085 interfaced to an RS-232 line using MAX232. (RTU 2020)
          `,
          topics: [],
          quiz: [
            {
              id: "q10",
              question: "In asynchronous serial communication, what is the state of the line when idle?",
              options: ["Logic 0", "Logic 1 (Mark)", "High Impedance", "Oscillating"],
              correctOptionIndex: 1,
              explanation: "The idle state of an RS-232 line is Logic 1 (Mark state). A Start Bit is signified by dropping the line to Logic 0."
            },
            {
              id: "q11",
              question: "Which IC is used to convert TTL levels to RS-232 levels?",
              options: ["8255", "MAX232", "8259", "74LS138"],
              correctOptionIndex: 1,
              explanation: "The MAX232 is a dual driver/receiver that converts TTL/CMOS data levels to RS-232 levels and vice versa."
            }
          ]
        }
      ]
    }
  ]
};
