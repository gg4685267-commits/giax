// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS402 — Operating Systems (Semester 4).
 * Process management, scheduling numericals, synchronisation, deadlocks and
 * memory management — the highest-numerical-density paper of the year.
 */
export const operatingSystems: Subject = {
  id: "os",
  code: "CS402",
  name: "Operating Systems",
  shortName: "OS",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS"],
  color: "text-red-500",
  description:
    "How the OS multiplexes CPU, memory and I/O among competing processes: scheduling, synchronisation, deadlocks, paging, virtual memory and file systems.",
  tags: ["core", "numerical-heavy", "lab"],
  hasLab: true,
  unitCount: 4,
  topicCount: 19,
  units: [
    {
      id: "os-u1",
      number: 1,
      title: "Introduction, Processes & Threads",
      weightage: 20,
      outcomes: [
        "Describe OS structure, system calls and process life cycle",
        "Differentiate processes from threads and user from kernel threading models",
      ],
      chapters: [
        {
          id: "os-u1-c1",
          title: "OS Structure & System Calls",
          topics: [
            {
              id: "os-u1-c1-t1",
              title: "OS Functions, Types & Structures",
              objectives: [
                "List core OS services (process, memory, file, I/O, protection)",
                "Compare batch, multiprogramming, time-sharing, real-time and distributed systems",
                "Contrast monolithic, layered and microkernel architectures",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 3,
              estMinutes: 80,
              notes: [
                "The OS is a resource allocator and control program sitting between hardware and applications.",
                "Multiprogramming keeps the CPU busy by switching on I/O waits; time-sharing adds preemptive slices for interactivity.",
                "Monolithic = everything in kernel space (fast, fragile); microkernel = minimal kernel + user-space servers (robust, message-passing overhead); layered = strict level discipline.",
                "Real-time systems: hard RT misses = system failure (pacemaker); soft RT tolerates occasional misses (video streaming).",
              ],
              commonMistakes: [
                "Writing 'multiprogramming = multiprocessing' — the first is many jobs in memory on one CPU; the second is many CPUs.",
                "Describing Linux as a pure microkernel; it is monolithic (with loadable modules).",
              ],
              examTips: [
                "Definitions of the five system types with one example each is a fixed 5-marker — prepare a one-line-each answer.",
                "Draw the layered diagram (hardware → kernel → system calls → applications) whenever asked about OS structure.",
              ],
            },
            {
              id: "os-u1-c1-t2",
              title: "System Calls, Modes & Interrupts",
              objectives: [
                "Trace what happens on a system call: trap, mode switch, dispatch",
                "Explain dual mode (user/kernel) and why it exists",
                "Distinguish interrupts, traps and signals",
              ],
              prerequisites: ["os-u1-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 75,
              notes: [
                "User code cannot touch hardware directly; it TRAPS into the kernel via a system call (mode bit 1 → 0).",
                "Categories: process control (fork, exec, exit), file (open, read, write), device, information, communication.",
                "Interrupt = asynchronous hardware event; trap/exception = synchronous, caused by the running instruction (divide-by-zero, syscall).",
                "fork() returns 0 in the child and the child's PID in the parent — the classic trace question.",
              ],
              commonMistakes: [
                "Saying a system call is 'just a function call' — it involves a privilege transition and dispatch table, orders of magnitude costlier.",
                "In fork() traces, forgetting that BOTH processes continue from the same next line.",
              ],
              examTips: [
                "Practise 'how many processes does this fork() snippet create?' — n sequential forks create 2ⁿ processes total.",
                "State the mode-bit values explicitly (user = 1, kernel = 0 in Silberschatz) to show precision.",
              ],
            },
          ],
        },
        {
          id: "os-u1-c2",
          title: "Processes & Threads",
          topics: [
            {
              id: "os-u1-c2-t1",
              title: "Process States & the PCB",
              objectives: [
                "Draw the 5-state diagram and label every legal transition",
                "Enumerate PCB contents and their role in context switching",
              ],
              prerequisites: ["os-u1-c1-t2"],
              difficulty: 2,
              importance: 5,
              estMinutes: 70,
              notes: [
                "States: New → Ready → Running → (Waiting ↔) → Terminated; Running→Ready on preemption, Running→Waiting on I/O request.",
                "PCB stores: PID, state, program counter, CPU registers, scheduling info, memory limits, open-file table, accounting.",
                "Context switch = save current PCB, load next PCB — pure overhead (no useful user work).",
                "A process in Waiting NEVER goes directly to Running; it must pass through Ready.",
              ],
              commonMistakes: [
                "Drawing an arrow from Waiting → Running — the most common lost mark in the state diagram.",
                "Confusing the PCB with the process's address space; the PCB is kernel metadata.",
              ],
              examTips: [
                "The 5-state diagram with transition labels is possibly the single most repeated OS question — perfect it.",
                "When asked about context-switch cost, mention cache/TLB pollution for the extra mark.",
              ],
            },
            {
              id: "os-u1-c2-t2",
              title: "Threads & Multithreading Models",
              objectives: [
                "Contrast threads and processes on memory sharing and switch cost",
                "Explain many-to-one, one-to-one and many-to-many models",
              ],
              prerequisites: ["os-u1-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Threads of one process share code, data and open files but own their stack and registers.",
                "User-level threads: cheap, but one blocking syscall blocks all (many-to-one). Kernel threads: true parallelism, heavier (one-to-one, used by Linux/Windows).",
                "Many-to-many multiplexes M user threads over N kernel threads — flexibility of both.",
                "Benefits: responsiveness, resource sharing, economy (thread switch ≪ process switch), scalability on multicore.",
              ],
              commonMistakes: [
                "Claiming threads share their stacks — each thread has a PRIVATE stack.",
                "Saying user-level threads run in parallel on multicore — the kernel sees only one schedulable entity in many-to-one.",
              ],
              examTips: [
                "The process-vs-thread comparison table (address space, switch cost, communication, failure isolation) is a bankable 5-marker.",
                "Name real APIs (pthreads = one-to-one on Linux) to elevate your answer.",
              ],
            },
            {
              id: "os-u1-c2-t3",
              title: "Interprocess Communication (Pipes, Shared Memory, Messages)",
              objectives: [
                "Compare shared-memory and message-passing IPC",
                "Describe pipes, named pipes and message queues with use-cases",
              ],
              prerequisites: ["os-u1-c2-t1"],
              difficulty: 3,
              importance: 3,
              estMinutes: 70,
              notes: [
                "Shared memory: fastest after setup, but the OS is uninvolved in transfers — synchronisation is YOUR problem (leads to Unit 2).",
                "Message passing: kernel-mediated send/receive; slower but safe and works across machines.",
                "Ordinary pipes are unidirectional, parent-child only; FIFOs (named pipes) persist in the filesystem and connect unrelated processes.",
                "Producer–consumer over a bounded buffer is the canonical shared-memory IPC example.",
              ],
              commonMistakes: [
                "Calling pipes bidirectional — you need two pipes for two-way traffic.",
                "Ignoring that shared-memory IPC still needs mutexes/semaphores for correctness.",
              ],
              examTips: [
                "Draw the two IPC models side by side (kernel in the middle vs shared region) — the expected diagram.",
                "Link your answer forward: 'shared memory motivates the synchronisation primitives of the next unit'.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "os-u2",
      number: 2,
      title: "CPU Scheduling & Synchronisation",
      weightage: 30,
      outcomes: [
        "Solve scheduling numericals for FCFS, SJF, SRTF, Priority and Round Robin",
        "Construct correct critical-section solutions with semaphores and monitors",
      ],
      chapters: [
        {
          id: "os-u2-c1",
          title: "CPU Scheduling",
          topics: [
            {
              id: "os-u2-c1-t1",
              title: "Scheduling Criteria & Dispatcher",
              objectives: [
                "Define CPU utilisation, throughput, turnaround, waiting and response time",
                "Distinguish preemptive from non-preemptive scheduling and the dispatcher's role",
              ],
              prerequisites: ["os-u1-c2-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "TAT = Completion − Arrival; WT = TAT − Burst; RT = first-CPU-time − Arrival.",
                "Maximise utilisation & throughput; minimise TAT, WT, RT — different systems weight these differently (interactive → RT).",
                "Preemption points: a process can lose the CPU on timer interrupt or higher-priority arrival; non-preemptive only releases voluntarily.",
                "Dispatcher performs the actual switch; dispatch latency is its overhead.",
              ],
              commonMistakes: [
                "Computing WT as Completion − Burst (forgetting arrival time).",
                "Equating response time with waiting time for preemptive algorithms — they differ once a process is preempted after starting.",
              ],
              examTips: [
                "Write the three formulas at the top of every scheduling numerical before the Gantt chart — graders look for them.",
                "For non-preemptive algorithms only, RT = WT; say so when relevant.",
              ],
            },
            {
              id: "os-u2-c1-t2",
              title: "FCFS, SJF & SRTF Scheduling",
              objectives: [
                "Build Gantt charts and compute average TAT/WT for FCFS, SJF, SRTF",
                "Explain the convoy effect and SJF's optimality",
              ],
              prerequisites: ["os-u2-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 100,
              notes: [
                "FCFS: run in arrival order; convoy effect = short jobs stuck behind one long job, inflating average WT.",
                "SJF (non-preemptive): among ARRIVED processes pick the smallest burst; provably minimises average waiting time.",
                "SRTF = preemptive SJF: re-evaluate on every arrival; preempt if the newcomer's remaining time is smaller.",
                "SJF's problem: burst lengths aren't known — predicted via exponential averaging τₙ₊₁ = α·tₙ + (1−α)·τₙ; also risks starvation of long jobs.",
              ],
              commonMistakes: [
                "Scheduling a process before its arrival time in SJF — you may only choose among arrived processes.",
                "In SRTF, forgetting to re-check for preemption at EVERY arrival instant.",
              ],
              examTips: [
                "Mark arrival times under the Gantt chart timeline; most SRTF errors are missed arrival events.",
                "If asked 'which algorithm is optimal?': SJF for average WT — and immediately state the two practical caveats (unknown bursts, starvation).",
              ],
            },
            {
              id: "os-u2-c1-t3",
              title: "Priority, Round Robin & Multilevel Queues",
              objectives: [
                "Solve Priority and Round-Robin numericals with a given quantum",
                "Reason about quantum size trade-offs and aging",
                "Describe multilevel queue and multilevel feedback queue scheduling",
              ],
              prerequisites: ["os-u2-c1-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Priority scheduling starves low-priority processes; AGING (gradually raising priority with wait time) is the fix.",
                "RR: FIFO queue + time quantum q; preempted process rejoins the TAIL. q too large → FCFS; q too small → switch overhead dominates (rule of thumb: 80% of bursts < q).",
                "Multilevel queue: fixed queues by process class (foreground RR, background FCFS) — rigid; no migration.",
                "MLFQ: processes DEMOTE on using full quanta and can be boosted — approximates SJF without knowing bursts; used (with tweaks) by real OSes.",
              ],
              commonMistakes: [
                "In RR, putting a newly arrived process behind the just-preempted one incorrectly — convention: new arrivals enter the queue BEFORE the preempted process rejoins (state your convention).",
                "Mixing 'larger number = higher priority' vs lower — universities differ; the paper always states it, read carefully.",
              ],
              examTips: [
                "RR with q = 2 on 4–5 processes is the most common 7–10 marker; practise keeping a ready-queue column beside the Gantt chart.",
                "One-line gold: 'MLFQ punishes CPU-bound processes and favours I/O-bound ones, giving good response time.'",
              ],
            },
          ],
        },
        {
          id: "os-u2-c2",
          title: "Process Synchronisation",
          topics: [
            {
              id: "os-u2-c2-t1",
              title: "Race Conditions & Critical Section Problem",
              objectives: [
                "Demonstrate a race with an interleaving of counter++ / counter--",
                "State the three requirements: mutual exclusion, progress, bounded waiting",
                "Explain Peterson's solution and why hardware helps (test-and-set)",
              ],
              prerequisites: ["os-u1-c2-t3"],
              difficulty: 4,
              importance: 5,
              estMinutes: 100,
              notes: [
                "counter++ compiles to load/inc/store; interleaving two such sequences loses updates — the canonical race demonstration.",
                "A correct CS solution needs ALL THREE: mutual exclusion, progress (no eternal blocking by idle peers), bounded waiting (no starvation).",
                "Peterson's (2 processes): flag[i] = true; turn = j; wait while (flag[j] && turn == j). Satisfies all three on strict memory ordering.",
                "test_and_set / compare_and_swap are ATOMIC instructions; naive TAS spinlocks give mutual exclusion but NOT bounded waiting.",
              ],
              commonMistakes: [
                "Writing turn = i (own id) instead of turn = j in Peterson's — breaks progress.",
                "Claiming disabling interrupts works on multiprocessors — other CPUs keep running.",
              ],
              examTips: [
                "'Show counter++ is not atomic' with a 6-row interleaving table is a repeat 5-marker.",
                "Recite the three requirements verbatim before analysing ANY proposed solution — that structure is the marking scheme.",
              ],
            },
            {
              id: "os-u2-c2-t2",
              title: "Semaphores, Mutexes & Classical Problems",
              objectives: [
                "Use counting/binary semaphores with wait() and signal()",
                "Solve producer–consumer, readers–writers and dining philosophers",
              ],
              prerequisites: ["os-u2-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "wait(S): S−−, block if S < 0; signal(S): S++, wake one waiter — both atomic. Binary semaphore ≈ mutex (but a mutex has an OWNER).",
                "Producer–consumer: semaphores empty = N, full = 0, mutex = 1; producer: wait(empty); wait(mutex); …; signal(mutex); signal(full).",
                "ORDER MATTERS: wait(mutex) before wait(empty) can deadlock when the buffer is full.",
                "Readers–writers: readcount + mutex + wrt semaphore; first reader locks wrt, last reader releases — writers can starve in the reader-preference version.",
                "Dining philosophers deadlocks if all pick left forks; fixes: allow only 4 at table, pick both forks atomically, or make one philosopher pick right first (asymmetry).",
              ],
              commonMistakes: [
                "Swapping the wait order (mutex before empty) in producer–consumer — the classic deadlock exam trap.",
                "Using signal() on a semaphore the process never waited on, breaking the invariant.",
              ],
              examTips: [
                "Write all three classical solutions until you can reproduce them from memory — one of them appears almost every year for 7–10 marks.",
                "Annotate every wait/signal with WHY it is there (resource count vs mutual exclusion) for full marks.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "os-u3",
      number: 3,
      title: "Deadlocks & Memory Management",
      weightage: 30,
      outcomes: [
        "Apply the Banker's algorithm and deadlock detection/recovery",
        "Solve contiguous allocation and paging numericals including address translation",
      ],
      chapters: [
        {
          id: "os-u3-c1",
          title: "Deadlocks",
          topics: [
            {
              id: "os-u3-c1-t1",
              title: "Deadlock Characterisation & Handling Strategies",
              objectives: [
                "State the four Coffman conditions and argue their necessity",
                "Draw and interpret resource-allocation graphs",
                "Compare prevention, avoidance, detection and ignorance strategies",
              ],
              prerequisites: ["os-u2-c2-t2"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Coffman conditions (ALL required): mutual exclusion, hold-and-wait, no preemption, circular wait.",
                "RAG: request edge P→R, assignment edge R→P. Cycle with single-instance resources ⇔ deadlock; with multiple instances a cycle is only NECESSARY, not sufficient.",
                "Prevention breaks one condition by design (e.g. total ordering of resources kills circular wait).",
                "Most OSes (Linux/Windows) use the OSTRICH approach — ignore deadlocks; cheaper than prevention for rare events.",
              ],
              commonMistakes: [
                "Claiming a cycle always means deadlock — false with multi-instance resources.",
                "Listing only 3 Coffman conditions; 'no preemption' is the one usually forgotten.",
              ],
              examTips: [
                "The four conditions + which strategy breaks which is a fixed 5–7 marker; prepare it as a 4-row table.",
                "In RAG questions, explicitly check instance counts before declaring deadlock.",
              ],
            },
            {
              id: "os-u3-c1-t2",
              title: "Banker's Algorithm & Deadlock Detection",
              objectives: [
                "Compute the Need matrix and find a safe sequence",
                "Decide whether a new request can be granted safely",
                "Run the detection algorithm and identify deadlocked processes",
              ],
              prerequisites: ["os-u3-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Need = Max − Allocation. Safety: find Pᵢ with Needᵢ ≤ Work; Work += Allocationᵢ; repeat. All finish ⇒ SAFE.",
                "A request ≤ Need and ≤ Available is granted PROVISIONALLY, then the safety test decides — unsafe ⇒ roll back and block.",
                "Unsafe ≠ deadlocked: unsafe means a deadlock is POSSIBLE, not certain.",
                "Detection = safety algorithm on current allocation with Request matrix instead of Need; recovery: kill processes or preempt resources (victim selection, possible starvation).",
              ],
              commonMistakes: [
                "Using Max instead of Need when checking grantability.",
                "Stopping the safety search after one failed process instead of retrying others (order can differ).",
              ],
              examTips: [
                "Banker's numerical is a near-certain 10-marker: lay out Allocation | Max | Need | Available cleanly and show Work after each completion.",
                "Multiple safe sequences may exist — any valid one earns full marks; state 'a safe sequence is …'.",
              ],
            },
          ],
        },
        {
          id: "os-u3-c2",
          title: "Memory Management",
          topics: [
            {
              id: "os-u3-c2-t1",
              title: "Contiguous Allocation & Fragmentation",
              objectives: [
                "Place processes with first-fit, best-fit and worst-fit",
                "Differentiate internal and external fragmentation and their cures",
              ],
              prerequisites: ["os-u1-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 80,
              notes: [
                "First-fit: first hole big enough (fast, good in practice). Best-fit: smallest adequate hole (leaves tiny slivers). Worst-fit: largest hole (rarely wins).",
                "External fragmentation: total free space suffices but is non-contiguous — cured by compaction or by paging.",
                "Internal fragmentation: allocated block > requested (fixed partitions, page rounding).",
                "50% rule: for first-fit, roughly half as much space is lost to holes as is allocated.",
              ],
              commonMistakes: [
                "Swapping the definitions of internal vs external fragmentation — anchor: INternal = INside the allocation.",
                "In placement numericals, forgetting that a hole shrinks (or splits) after allocation.",
              ],
              examTips: [
                "'Place processes of 212K, 417K, 112K, 426K into holes 100K, 500K, 200K, 300K, 600K by all three strategies' is THE standard numerical — practise it.",
                "Conclude such numericals by naming which strategy fit all processes; that comparison is the intended answer.",
              ],
            },
            {
              id: "os-u3-c2-t2",
              title: "Paging & Address Translation",
              objectives: [
                "Split logical addresses into page number + offset and translate via the page table",
                "Compute effective access time with a TLB",
                "Explain multi-level paging and why it saves memory",
              ],
              prerequisites: ["os-u3-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Logical address = (p, d): p indexes the page table → frame f; physical = f × pageSize + d. Page size is a power of 2 so d = low-order bits.",
                "Paging removes EXTERNAL fragmentation entirely; internal fragmentation averages half a page per process.",
                "EAT with TLB = h·(TLB + mem) + (1−h)·(TLB + 2·mem) — a page-table lookup is itself a memory access.",
                "Two-level paging pages the page table; the outer table stays small and inner tables are allocated on demand.",
                "Number of pages = logical space / page size; page-table size = #pages × entry size — both are exam numericals.",
              ],
              commonMistakes: [
                "Forgetting the extra memory access for the page table when computing EAT without/with TLB miss.",
                "Mixing bits and bytes when sizing page tables (a 32-bit address space with 4KB pages has 2²⁰ entries).",
              ],
              examTips: [
                "EAT numericals: write the formula symbolically first, then substitute — method marks survive arithmetic slips.",
                "Draw the translation diagram (CPU → p|d → page table → f|d → memory) in every paging answer.",
              ],
            },
            {
              id: "os-u3-c2-t3",
              title: "Segmentation & Segmented Paging",
              objectives: [
                "Translate (segment, offset) pairs via base/limit tables",
                "Compare paging vs segmentation and describe their combination",
              ],
              prerequisites: ["os-u3-c2-t2"],
              difficulty: 3,
              importance: 3,
              estMinutes: 70,
              notes: [
                "Segmentation mirrors the programmer's view: code/data/stack segments of VARIABLE length with base + limit registers.",
                "Translation: check offset < limit (else trap: segmentation fault), then physical = base + offset.",
                "Paging = fixed blocks, invisible to programmer, internal fragmentation; segmentation = variable blocks, visible, EXTERNAL fragmentation.",
                "Segmented paging: each segment is itself paged (x86 heritage) — protection of segments + allocation ease of pages.",
              ],
              commonMistakes: [
                "Skipping the limit check before adding base — the check IS the protection mechanism.",
                "Attributing internal fragmentation to segmentation (it has external).",
              ],
              examTips: [
                "The paging-vs-segmentation table (block size, fragmentation type, user visibility, address form) is a recurring 5-marker.",
                "Segment-table numericals are quick marks: verify limit, then add — show both steps.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "os-u4",
      number: 4,
      title: "Virtual Memory, File Systems & Disk",
      weightage: 20,
      outcomes: [
        "Solve page-replacement numericals (FIFO, Optimal, LRU) and reason about thrashing",
        "Compare file-allocation methods and compute disk-scheduling seek totals",
      ],
      chapters: [
        {
          id: "os-u4-c1",
          title: "Virtual Memory",
          topics: [
            {
              id: "os-u4-c1-t1",
              title: "Demand Paging & Page Faults",
              objectives: [
                "Trace the page-fault service sequence",
                "Compute effective access time given fault rate and service time",
              ],
              prerequisites: ["os-u3-c2-t2"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Demand paging loads a page only on first touch; the valid–invalid bit marks residency.",
                "Fault path: trap → verify legal reference → find free frame (or evict) → schedule disk read → update tables → restart the SAME instruction.",
                "EAT = (1 − p)·memAccess + p·faultServiceTime; because service is ~ms vs ~ns, even p = 0.001 wrecks performance — compute it once to feel it.",
                "Pure demand paging starts a process with ZERO pages resident.",
              ],
              commonMistakes: [
                "Resuming at the NEXT instruction after a fault — the faulting instruction must re-execute.",
                "Mixing units (ns vs ms) in EAT numericals — convert first.",
              ],
              examTips: [
                "The 8-step fault-service sequence as a numbered list + diagram is a repeat 7-marker.",
                "EAT numericals: state the answer in the SAME unit the question used.",
              ],
            },
            {
              id: "os-u4-c1-t2",
              title: "Page Replacement: FIFO, Optimal, LRU & Thrashing",
              objectives: [
                "Count page faults for a reference string under FIFO, Optimal and LRU",
                "Exhibit Belady's anomaly and define thrashing and the working set",
              ],
              prerequisites: ["os-u4-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "FIFO evicts the OLDEST-LOADED page (arrival order, not usage). Belady's anomaly: more frames can mean MORE faults (string 1,2,3,4,1,2,5,1,2,3,4,5: 9 faults @3 frames vs 10 @4).",
                "Optimal evicts the page used FARTHEST in the future — unimplementable, serves as the benchmark.",
                "LRU evicts the least recently USED — stack algorithm, immune to Belady; implemented approximately via reference bits/clock (second chance).",
                "Thrashing: too little memory per process ⇒ constant faulting; CPU utilisation DROPS as multiprogramming rises past the knee. Cure: working-set model / page-fault frequency control.",
              ],
              commonMistakes: [
                "Running FIFO as if it were LRU (evicting least recently used instead of first loaded).",
                "Not counting the initial cold-start faults that fill empty frames.",
              ],
              examTips: [
                "The triple-algorithm fault count on one reference string is a guaranteed 10-marker: keep one frame-state row per reference.",
                "Draw the thrashing curve (CPU utilisation vs degree of multiprogramming) — the down-turn after the knee is the expected sketch.",
              ],
            },
          ],
        },
        {
          id: "os-u4-c2",
          title: "File Systems & Disk Scheduling",
          topics: [
            {
              id: "os-u4-c2-t1",
              title: "File Allocation & Free-Space Management",
              objectives: [
                "Compare contiguous, linked and indexed allocation",
                "Describe bitmap and linked free-space tracking",
              ],
              prerequisites: ["os-u3-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Contiguous: fast sequential AND direct access, but external fragmentation and hard growth.",
                "Linked: no external fragmentation, but direct access is O(n) and pointers cost space; FAT centralises the links in a table (random access becomes a table walk).",
                "Indexed: an index block of pointers per file — direct access without external fragmentation; multi-level/combined (UNIX inode: 12 direct + single/double/triple indirect) for big files.",
                "Free space: bitmap (1 bit/block, easy contiguous search) vs linked list of free blocks (no scan cost, poor locality).",
              ],
              commonMistakes: [
                "Claiming linked allocation supports efficient random access — that is exactly its weakness.",
                "Forgetting that inode indirect blocks add extra disk reads for offsets beyond the direct range.",
              ],
              examTips: [
                "The three-method comparison with one diagram each is the fixed 7-marker of this unit.",
                "Max-file-size numericals with an inode layout: compute direct + single + double + triple contributions separately, then sum.",
              ],
            },
            {
              id: "os-u4-c2-t2",
              title: "Disk Scheduling: FCFS, SSTF, SCAN, C-SCAN, LOOK",
              objectives: [
                "Compute total head movement for each algorithm on a request queue",
                "Choose an algorithm by fairness and variance considerations",
              ],
              prerequisites: ["os-u4-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "FCFS: fair, no starvation, terrible movement. SSTF: nearest request next — good average, can starve far requests.",
                "SCAN (elevator): sweep to one END servicing en route, reverse. LOOK: reverse at the LAST REQUEST, not the physical end.",
                "C-SCAN/C-LOOK: service only in ONE direction, jump back — uniform wait times (the jump distance counts per most textbooks; state your assumption).",
                "Access time = seek (dominant, what scheduling optimises) + rotational latency + transfer.",
              ],
              commonMistakes: [
                "In SCAN, forgetting to include travel to the disk end (vs LOOK which stops at the last request).",
                "Servicing the queue in given order for SSTF instead of recomputing the nearest each step.",
              ],
              examTips: [
                "Head-movement numericals for all five algorithms on one queue = the classic 10-marker; draw the zig-zag track diagram per algorithm.",
                "Always state initial head position, direction, and whether jumps count — the three assumptions that change answers.",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "os-f1", title: "Turnaround Time", expression: "TAT = CT − AT", description: "Total time a process spends in the system, submission to completion.", unitNumber: 2, tags: ["scheduling", "numerical"] },
    { id: "os-f2", title: "Waiting Time", expression: "WT = TAT − BT", description: "Time spent in the ready queue; subtract CPU burst from turnaround.", unitNumber: 2, tags: ["scheduling", "numerical"] },
    { id: "os-f3", title: "Response Time", expression: "RT = firstCPU − AT", description: "Arrival to FIRST allocation of the CPU; equals WT only for non-preemptive runs-to-completion.", unitNumber: 2, tags: ["scheduling"] },
    { id: "os-f4", title: "Exponential Burst Prediction", expression: "τₙ₊₁ = α·tₙ + (1 − α)·τₙ", description: "SJF burst estimate blending the last actual burst with history (0 ≤ α ≤ 1).", unitNumber: 2, tags: ["scheduling", "numerical"] },
    { id: "os-f5", title: "Banker's Need Matrix", expression: "Need = Max − Allocation", description: "Outstanding claim per process; a request is considered only if ≤ Need and ≤ Available.", unitNumber: 3, tags: ["deadlock", "numerical"] },
    { id: "os-f6", title: "Paging Translation", expression: "PA = frame × pageSize + offset", description: "Physical address from frame number and page offset; offset = low log₂(pageSize) bits.", unitNumber: 3, tags: ["memory", "numerical"] },
    { id: "os-f7", title: "EAT with TLB", expression: "EAT = h(t + m) + (1 − h)(t + 2m)", description: "h = TLB hit ratio, t = TLB time, m = memory access; the miss path pays the page-table walk.", unitNumber: 3, tags: ["memory", "numerical"] },
    { id: "os-f8", title: "EAT under Demand Paging", expression: "EAT = (1 − p)·m + p·faultTime", description: "p = page-fault rate; fault service (ms) dwarfs memory access (ns), so tiny p still hurts.", unitNumber: 4, tags: ["virtual-memory", "numerical"] },
    { id: "os-f9", title: "Page Count", expression: "#pages = logicalAddressSpace / pageSize", description: "Also: page-table size = #pages × entrySize — both asked in sizing numericals.", unitNumber: 3, tags: ["memory", "numerical"] },
    { id: "os-f10", title: "Disk Access Time", expression: "T = seek + rotationalLatency + transfer", description: "Average rotational latency = half a revolution = 60/(2·RPM) seconds.", unitNumber: 4, tags: ["disk", "numerical"] },
    { id: "os-f11", title: "Processes Created by n forks", expression: "total = 2ⁿ", description: "n sequential fork() calls yield 2ⁿ processes (2ⁿ − 1 children + original).", unitNumber: 1, tags: ["process", "numerical"] },
  ],
  codeSnippets: [
    {
      id: "os-cs1",
      title: "fork() — who prints what?",
      language: "c",
      code: `#include <stdio.h>
#include <unistd.h>

int main(void) {
    pid_t pid = fork();
    if (pid == 0)
        printf("child: my pid via getpid()\\n");
    else if (pid > 0)
        printf("parent: child is %d\\n", pid);
    else
        perror("fork failed");
    return 0;
}`,
      explanation:
        "fork() returns twice: 0 in the child, the child's PID in the parent. Both processes execute the code AFTER the call — the basis of every fork trace question.",
      topicId: "os-u1-c1-t2",
    },
    {
      id: "os-cs2",
      title: "Producer–Consumer with semaphores (pseudocode)",
      language: "c",
      code: `semaphore mutex = 1, empty = N, full = 0;

producer() {                     consumer() {
  while (true) {                   while (true) {
    item = produce();                wait(full);
    wait(empty);   /* order! */      wait(mutex);
    wait(mutex);                     item = remove();
    insert(item);                    signal(mutex);
    signal(mutex);                   signal(empty);
    signal(full);                    consume(item);
  }                                }
}                                }`,
      explanation:
        "wait(empty) BEFORE wait(mutex): reserving a slot while holding the mutex deadlocks on a full buffer. The symmetric consumer waits on full first.",
      topicId: "os-u2-c2-t2",
    },
    {
      id: "os-cs3",
      title: "Peterson's solution (2 processes)",
      language: "c",
      code: `/* process i; j = 1 - i */
flag[i] = true;      /* I want in            */
turn = j;            /* but you go first     */
while (flag[j] && turn == j)
    ;                /* busy wait            */
/* ---- critical section ---- */
flag[i] = false;     /* exit section         */`,
      explanation:
        "Setting turn to the OTHER process is the humble handshake that guarantees progress; both flags true resolves via whoever wrote turn last.",
      topicId: "os-u2-c2-t1",
    },
    {
      id: "os-cs4",
      title: "Banker's safety check (pseudocode)",
      language: "python",
      code: `def is_safe(available, allocation, need):
    work, finish, seq = available[:], [False]*len(need), []
    changed = True
    while changed:
        changed = False
        for i, done in enumerate(finish):
            if not done and all(need[i][r] <= work[r] for r in range(len(work))):
                for r in range(len(work)):
                    work[r] += allocation[i][r]
                finish[i], changed = True, True
                seq.append(i)
    return (all(finish), seq)`,
      explanation:
        "Repeatedly finish any process whose Need fits in Work, releasing its Allocation. If everyone finishes, the returned order is a safe sequence.",
      topicId: "os-u3-c1-t2",
    },
    {
      id: "os-cs5",
      title: "LRU page-replacement simulation",
      language: "python",
      code: `def lru_faults(refs, frames):
    mem, faults = [], 0
    for page in refs:
        if page in mem:
            mem.remove(page)      # refresh recency
        else:
            faults += 1
            if len(mem) == frames:
                mem.pop(0)        # least recently used
        mem.append(page)          # most recent at tail
    return faults`,
      explanation:
        "The list is ordered by recency: hits move a page to the tail; the head is always the LRU victim. Handy for verifying exam traces.",
      topicId: "os-u4-c1-t2",
    },
  ],
  pyqs: [
    {
      id: "os-p1",
      question: "Draw the five-state process state diagram and explain each transition. Why can a process not move directly from Waiting to Running?",
      years: [2018, 2019, 2021, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "os-u1-c2-t1",
      important: true,
      hint: "Waiting only certifies the event occurred; the scheduler must still pick the process from Ready.",
    },
    {
      id: "os-p2",
      question: "Differentiate between a process and a thread. Explain the many-to-one, one-to-one and many-to-many multithreading models with diagrams.",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "os-u1-c2-t2",
      important: true,
      hint: "Comparison table + three mapping diagrams; name pthreads/Linux as one-to-one.",
    },
    {
      id: "os-p3",
      question:
        "For processes P1..P5 with given arrival and burst times, draw Gantt charts and compute average waiting and turnaround times under FCFS, SJF (non-preemptive), SRTF and Round Robin (q = 2).",
      years: [2018, 2019, 2020, 2021, 2022, 2023, 2024],
      marks: 10,
      unitNumber: 2,
      topicId: "os-u2-c1-t3",
      important: true,
      hint: "The single most repeated OS question. Keep a ready-queue column for RR; check every arrival instant for SRTF preemption.",
    },
    {
      id: "os-p4",
      question: "What is a race condition? State the three requirements of a critical-section solution and show that Peterson's algorithm satisfies them.",
      years: [2019, 2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "os-u2-c2-t1",
      important: true,
      hint: "Interleaving table for the race; then argue mutual exclusion, progress, bounded waiting one by one.",
    },
    {
      id: "os-p5",
      question: "Write and explain the semaphore solution to the bounded-buffer producer–consumer problem. Why does the order of wait() calls matter?",
      years: [2018, 2020, 2022, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "os-u2-c2-t2",
      important: true,
      hint: "empty=N, full=0, mutex=1; swapping wait(mutex) and wait(empty) deadlocks on a full buffer.",
    },
    {
      id: "os-p6",
      question: "State the four necessary conditions for deadlock. For each, describe one prevention technique that negates it.",
      years: [2019, 2020, 2023],
      marks: 7,
      unitNumber: 3,
      topicId: "os-u3-c1-t1",
      important: true,
      hint: "Four-row table: condition → prevention (e.g. circular wait → global resource ordering).",
    },
    {
      id: "os-p7",
      question:
        "Given Allocation, Max and Available matrices for 5 processes and 3 resource types, determine whether the system is safe using the Banker's algorithm, and whether a request (1,0,2) by P1 can be granted.",
      years: [2018, 2020, 2021, 2022, 2024],
      marks: 10,
      unitNumber: 3,
      topicId: "os-u3-c1-t2",
      important: true,
      hint: "Compute Need = Max − Allocation; find a safe sequence; for the request, pretend-grant then re-run safety.",
    },
    {
      id: "os-p8",
      question:
        "Given memory partitions 100K, 500K, 200K, 300K, 600K and processes 212K, 417K, 112K, 426K, place them using first-fit, best-fit and worst-fit. Which algorithm uses memory most efficiently here?",
      years: [2019, 2022],
      marks: 7,
      unitNumber: 3,
      topicId: "os-u3-c2-t1",
      important: true,
      hint: "Track hole sizes after every placement; best-fit is the only one to fit 426K in this classic instance.",
    },
    {
      id: "os-p9",
      question:
        "A system has a TLB with access time 20ns, memory access 100ns and hit ratio 80%. Compute the effective memory access time. Recompute for 98% hit ratio.",
      years: [2020, 2023],
      marks: 5,
      unitNumber: 3,
      topicId: "os-u3-c2-t2",
      important: false,
      hint: "EAT = h(t+m) + (1−h)(t+2m) = 0.8·120 + 0.2·220 = 140ns; at 98% → 124ns.",
    },
    {
      id: "os-p10",
      question:
        "For the reference string 7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1 with 3 frames, count page faults under FIFO, Optimal and LRU.",
      years: [2018, 2019, 2021, 2023, 2024],
      marks: 10,
      unitNumber: 4,
      topicId: "os-u4-c1-t2",
      important: true,
      hint: "The Silberschatz classic: FIFO 15, Optimal 9, LRU 12 — but SHOW the frame states; counts alone earn little.",
    },
    {
      id: "os-p11",
      question:
        "A disk queue holds requests at cylinders 98,183,37,122,14,124,65,67 with the head at 53. Compute total head movement for FCFS, SSTF, SCAN, C-SCAN and LOOK (head moving toward 0 initially where applicable).",
      years: [2019, 2021, 2024],
      marks: 10,
      unitNumber: 4,
      topicId: "os-u4-c2-t2",
      important: true,
      hint: "State assumptions (direction, end-travel). Classic answers: FCFS 640, SSTF 236.",
    },
    {
      id: "os-p12",
      question: "Explain contiguous, linked and indexed file allocation with diagrams. How does the UNIX inode combine direct and indirect blocks?",
      years: [2020, 2022],
      marks: 7,
      unitNumber: 4,
      topicId: "os-u4-c2-t1",
      important: false,
      hint: "Three diagrams + inode: 12 direct, then single/double/triple indirect — compute max file size if page for it.",
    },
  ],
  quizBank: [
    {
      id: "os-q1",
      question: "Which state transition is ILLEGAL in the five-state process model?",
      options: ["Running → Ready", "Waiting → Ready", "Waiting → Running", "Ready → Running"],
      answerIndex: 2,
      explanation: "A waiting process must be re-admitted to Ready and scheduled; it cannot seize the CPU directly.",
      topicId: "os-u1-c2-t1",
      difficulty: 1,
    },
    {
      id: "os-q2",
      question: "A program executes three sequential fork() calls. How many processes exist in total?",
      options: ["3", "4", "8", "7"],
      answerIndex: 2,
      explanation: "Each fork doubles the population: 2³ = 8 processes (7 children + the original).",
      topicId: "os-u1-c1-t2",
      difficulty: 2,
    },
    {
      id: "os-q3",
      question: "Threads of the same process do NOT share:",
      options: ["Global variables", "Open files", "Heap memory", "Stack"],
      answerIndex: 3,
      explanation: "Each thread owns its stack (and registers); code, data, heap and file descriptors are shared.",
      topicId: "os-u1-c2-t2",
      difficulty: 1,
    },
    {
      id: "os-q4",
      question: "Processes P1(AT=0,BT=8), P2(AT=1,BT=4), P3(AT=2,BT=1). Under SRTF, average waiting time is:",
      options: ["3.00", "2.33", "4.33", "1.67"],
      answerIndex: 1,
      explanation: "Gantt: P1(0–1) P2(1–2) P3(2–3) P2(3–6) P1(6–13). WT: P1=5, P2=1, P3=1 → avg 7/3 ≈ 2.33.",
      topicId: "os-u2-c1-t2",
      difficulty: 4,
    },
    {
      id: "os-q5",
      question: "A very large time quantum makes Round Robin behave like:",
      options: ["SJF", "FCFS", "Priority scheduling", "MLFQ"],
      answerIndex: 1,
      explanation: "If the quantum exceeds every burst, no one is preempted — arrival order rules, i.e. FCFS.",
      topicId: "os-u2-c1-t3",
      difficulty: 1,
    },
    {
      id: "os-q6",
      question: "The fix for starvation in priority scheduling is:",
      options: ["Aging", "Shorter quantum", "Banker's algorithm", "Compaction"],
      answerIndex: 0,
      explanation: "Aging gradually raises the priority of long-waiting processes until they run.",
      topicId: "os-u2-c1-t3",
      difficulty: 1,
    },
    {
      id: "os-q7",
      question: "A counting semaphore initialised to 5 receives 7 wait() then 3 signal() calls. Its value is:",
      options: ["1", "−2", "0", "−1"],
      answerIndex: 0,
      explanation: "5 − 7 + 3 = 1. (Two of the waits blocked and were later released by signals.)",
      topicId: "os-u2-c2-t2",
      difficulty: 3,
    },
    {
      id: "os-q8",
      question: "In Peterson's algorithm, process i sets turn to:",
      options: ["i", "j (the other process)", "0 always", "a random value"],
      answerIndex: 1,
      explanation: "Yielding the turn to the other process is what guarantees progress and bounded waiting.",
      topicId: "os-u2-c2-t1",
      difficulty: 2,
    },
    {
      id: "os-q9",
      question: "Which is NOT one of the four Coffman deadlock conditions?",
      options: ["Mutual exclusion", "Hold and wait", "Preemption", "Circular wait"],
      answerIndex: 2,
      explanation: "The condition is NO preemption. Allowing preemption is a prevention technique.",
      topicId: "os-u3-c1-t1",
      difficulty: 1,
    },
    {
      id: "os-q10",
      question: "In the Banker's algorithm an UNSAFE state means:",
      options: ["Deadlock has occurred", "Deadlock is possible but not certain", "All processes are blocked", "Available is zero"],
      answerIndex: 1,
      explanation: "Unsafe = no guaranteed completion order exists; deadlock may or may not materialise.",
      topicId: "os-u3-c1-t2",
      difficulty: 2,
    },
    {
      id: "os-q11",
      question: "Paging eliminates which kind of fragmentation?",
      options: ["Internal", "External", "Both", "Neither"],
      answerIndex: 1,
      explanation: "Any frame fits any page → no external holes; rounding to page size still causes internal fragmentation.",
      topicId: "os-u3-c2-t2",
      difficulty: 2,
    },
    {
      id: "os-q12",
      question: "TLB time 20ns, memory 100ns, hit ratio 80%. EAT = ?",
      options: ["120ns", "140ns", "160ns", "220ns"],
      answerIndex: 1,
      explanation: "0.8(20+100) + 0.2(20+200) = 96 + 44 = 140ns.",
      topicId: "os-u3-c2-t2",
      difficulty: 3,
    },
    {
      id: "os-q13",
      question: "Belady's anomaly can occur with which replacement algorithm?",
      options: ["LRU", "Optimal", "FIFO", "All stack algorithms"],
      answerIndex: 2,
      explanation: "FIFO is not a stack algorithm; adding frames can increase faults. LRU and Optimal are immune.",
      topicId: "os-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "os-q14",
      question: "Thrashing sets in when:",
      options: [
        "CPU utilisation and multiprogramming both rise",
        "Processes spend more time paging than executing",
        "The TLB hit ratio exceeds 99%",
        "Disk queues are empty",
      ],
      answerIndex: 1,
      explanation: "Past the knee, each process lacks its working set; constant faulting collapses CPU utilisation.",
      topicId: "os-u4-c1-t2",
      difficulty: 2,
    },
    {
      id: "os-q15",
      question: "Which disk-scheduling algorithm reverses direction at the last request rather than the disk edge?",
      options: ["SCAN", "C-SCAN", "LOOK", "SSTF"],
      answerIndex: 2,
      explanation: "LOOK 'looks' ahead: if no requests remain in the direction of travel it turns around early.",
      topicId: "os-u4-c2-t2",
      difficulty: 2,
    },
  ],
  flashcards: [
    { id: "os-fc1", front: "TAT, WT, RT formulas", back: "TAT = CT − AT; WT = TAT − BT; RT = first CPU − AT.", topicId: "os-u2-c1-t1" },
    { id: "os-fc2", front: "Convoy effect", back: "In FCFS, one long CPU burst holds up many short jobs, inflating average waiting time.", topicId: "os-u2-c1-t2" },
    { id: "os-fc3", front: "The four Coffman conditions", back: "Mutual exclusion, hold-and-wait, no preemption, circular wait — ALL must hold for deadlock.", topicId: "os-u3-c1-t1" },
    { id: "os-fc4", front: "Need matrix", back: "Need = Max − Allocation; requests are checked against Need AND Available.", topicId: "os-u3-c1-t2" },
    { id: "os-fc5", front: "Internal vs external fragmentation", back: "Internal: waste INSIDE an allocated block (paging, fixed partitions). External: free memory exists but is non-contiguous (segmentation, contiguous allocation).", topicId: "os-u3-c2-t1" },
    { id: "os-fc6", front: "Why must page size be a power of 2?", back: "So the offset is the low-order bits and page number the high-order bits — translation becomes bit-slicing, no division.", topicId: "os-u3-c2-t2" },
    { id: "os-fc7", front: "Belady's anomaly", back: "Under FIFO, increasing frames can INCREASE page faults (e.g. string 1,2,3,4,1,2,5,1,2,3,4,5: 9→10 faults from 3→4 frames).", topicId: "os-u4-c1-t2" },
    { id: "os-fc8", front: "Working set", back: "The set of pages referenced in the last Δ references; keeping it resident prevents thrashing.", topicId: "os-u4-c1-t2" },
    { id: "os-fc9", front: "Semaphore wait/signal", back: "wait(S): S−−, block if negative. signal(S): S++, wake one waiter. Both must be atomic.", topicId: "os-u2-c2-t2" },
    { id: "os-fc10", front: "SCAN vs LOOK", back: "SCAN sweeps to the physical disk end; LOOK reverses at the outermost pending request — less wasted travel.", topicId: "os-u4-c2-t2" },
    { id: "os-fc11", front: "Mutex vs binary semaphore", back: "Functionally similar, but a mutex has ownership: only the locker may unlock. Semaphores can be signalled by anyone — enabling ordering patterns.", topicId: "os-u2-c2-t2" },
    { id: "os-fc12", front: "Page-fault instruction restart", back: "After servicing a fault, the SAME instruction re-executes — hardware must make instructions restartable.", topicId: "os-u4-c1-t1" },
  ],
  labs: [
    {
      id: "os-l1",
      title: "Shell Basics & Process Inspection",
      objective: "Explore processes with ps/top, create them with fork/exec, and reap them with wait.",
      tasks: [
        "Write a C program where a parent forks a child that exec's ls -l; parent waits and prints the exit status",
        "Demonstrate a zombie (child exits, parent sleeps before wait) and observe it in ps",
        "Demonstrate an orphan being adopted by init/systemd",
      ],
      difficulty: 2,
      estMinutes: 120,
      vivaFollowUps: [
        "What exactly does exec replace, and what survives it (fds? PID?)",
        "Why do zombies exist at all — what information is being kept?",
      ],
    },
    {
      id: "os-l2",
      title: "CPU Scheduling Simulator",
      objective: "Implement FCFS, SJF, SRTF and RR over an input process table; output Gantt chart and averages.",
      tasks: [
        "Parse (pid, arrival, burst) triples",
        "Implement the four policies behind one interface",
        "Print Gantt chart, per-process TAT/WT and averages; verify against a hand-solved case",
      ],
      difficulty: 3,
      estMinutes: 200,
      vivaFollowUps: [
        "Show where your RR implementation enqueues a process that arrives exactly at a preemption instant.",
        "Which policy gave the best average WT on your test data and why?",
      ],
    },
    {
      id: "os-l3",
      title: "Producer–Consumer with pthreads",
      objective: "Synchronise a bounded buffer using pthread mutexes and semaphores.",
      tasks: [
        "Implement the buffer with sem_t empty/full and a pthread_mutex_t",
        "Run 2 producers × 3 consumers for 1000 items; verify no loss/duplication",
        "Deliberately swap the wait order and document the deadlock",
      ],
      difficulty: 4,
      estMinutes: 180,
      vivaFollowUps: [
        "Why does swapping sem_wait(&empty) and pthread_mutex_lock deadlock only when the buffer is full?",
        "What does it mean that your final counters 'prove' correctness — do they?",
      ],
    },
    {
      id: "os-l4",
      title: "Banker's Algorithm Implementation",
      objective: "Code the safety and resource-request algorithms and test on textbook matrices.",
      tasks: [
        "Read Allocation, Max, Available from a file",
        "Print Need, the safety verdict and a safe sequence",
        "Process a stream of requests, granting or blocking each with justification",
      ],
      difficulty: 3,
      estMinutes: 150,
      vivaFollowUps: [
        "If two safe sequences exist, which does your program output and why?",
        "Show a request that is ≤ Need and ≤ Available but must still be denied.",
      ],
    },
    {
      id: "os-l5",
      title: "Page-Replacement Visualiser",
      objective: "Simulate FIFO, LRU and Optimal on reference strings and chart faults vs frames.",
      tasks: [
        "Implement the three policies over a common driver",
        "Reproduce Belady's anomaly with FIFO on the classic string",
        "Plot faults vs frame count (2..7) for all three policies",
      ],
      difficulty: 3,
      estMinutes: 160,
      vivaFollowUps: [
        "Point at your graph: where is Belady's anomaly and why can't LRU show it?",
        "How does your Optimal implementation 'see the future'?",
      ],
    },
  ],
  viva: [
    { id: "os-v1", question: "What is a context switch and why is it pure overhead?", answer: "Saving the current process's PCB and loading another's; no user instructions execute during it, and it pollutes caches/TLB afterwards." },
    { id: "os-v2", question: "Why can't we implement Optimal page replacement?", answer: "It needs future knowledge of the reference string; it is used offline as a benchmark for real algorithms like LRU." },
    { id: "os-v3", question: "Difference between deadlock and starvation?", answer: "Deadlock: a cycle of processes each waiting on another — none can EVER proceed. Starvation: a process is perpetually bypassed (e.g. low priority) but could proceed if chosen." },
    { id: "os-v4", question: "What happens on a TLB miss?", answer: "The page table in memory is consulted (extra access), the translation is cached in the TLB, and the access proceeds — a page FAULT only occurs if the page isn't resident at all." },
    { id: "os-v5", question: "Why is the quantum in RR a compromise?", answer: "Too small → context-switch overhead dominates; too large → degenerates to FCFS and response time suffers. Rule of thumb: ~80% of bursts should finish within one quantum." },
    { id: "os-v6", question: "Is a system in an unsafe state necessarily deadlocked?", answer: "No — unsafe only means no completion guarantee exists; processes may still finish if they don't request their maxima." },
    { id: "os-v7", question: "What is a zombie process?", answer: "A terminated child whose parent hasn't called wait(); the kernel keeps its exit status in the process table until reaped." },
    { id: "os-v8", question: "Semaphore vs monitor?", answer: "Semaphore: a low-level counter with wait/signal, easy to misuse. Monitor: a language construct where mutual exclusion is implicit and condition variables handle waiting — safer by construction." },
  ],
  roadmap: [
    "os-u1-c1-t1", "os-u1-c1-t2", "os-u1-c2-t1", "os-u1-c2-t2", "os-u1-c2-t3",
    "os-u2-c1-t1", "os-u2-c1-t2", "os-u2-c1-t3",
    "os-u2-c2-t1", "os-u2-c2-t2",
    "os-u3-c1-t1", "os-u3-c1-t2",
    "os-u3-c2-t1", "os-u3-c2-t2", "os-u3-c2-t3",
    "os-u4-c1-t1", "os-u4-c1-t2",
    "os-u4-c2-t1", "os-u4-c2-t2",
  ],
};
