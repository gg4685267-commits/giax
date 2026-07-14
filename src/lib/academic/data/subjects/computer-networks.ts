// @ts-nocheck
import type { Subject } from "../../types";

/**
 * CS403 — Computer Networks (Semester 4).
 * Principles of data communication and computer networking, focusing on the OSI
 * and TCP/IP models, subnetting numericals, routing algorithms, transport mechanisms,
 * and application layer services.
 */
export const computerNetworks: Subject = {
  id: "cn",
  code: "CS403",
  name: "Computer Networks",
  shortName: "CN",
  semester: 4,
  credits: 4,
  branches: ["CSE", "IT", "AIML", "DS", "ECE"],
  color: "text-emerald-500",
  description:
    "The core principles of computer networking, exploring how data travels across the globe. Covers the OSI and TCP/IP models, subnetting, routing, transport protocols like TCP/UDP, and application services.",
  tags: ["core", "networking", "lab", "numerical-heavy"],
  hasLab: true,
  unitCount: 4,
  topicCount: 16,
  units: [
    {
      id: "cn-u1",
      number: 1,
      title: "Physical & Data Link Layers",
      weightage: 25,
      outcomes: [
        "Explain the layered architecture of networks (OSI & TCP/IP)",
        "Apply error detection (CRC) and correction (Hamming Code) techniques",
        "Solve numericals on flow control (Sliding Window, Go-Back-N, Selective Repeat)",
        "Analyse multiple access protocols (CSMA/CD for Ethernet, CSMA/CA for WiFi)",
      ],
      chapters: [
        {
          id: "cn-u1-c1",
          title: "Introduction & Physical Layer",
          topics: [
            {
              id: "cn-u1-c1-t1",
              title: "Network Topologies & Reference Models (OSI vs TCP/IP)",
              objectives: [
                "Contrast LAN, MAN, and WAN topologies (Star, Mesh, Bus, Ring)",
                "List the 7 layers of the OSI model and 4 layers of the TCP/IP model",
                "Map specific protocols and devices to their corresponding layers",
              ],
              prerequisites: [],
              difficulty: 2,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Mesh topology has n(n-1)/2 links; highly reliable but expensive.",
                "OSI is a 7-layer theoretical framework: Physical, Data Link, Network, Transport, Session, Presentation, Application. (Please Do Not Throw Sausage Pizza Away).",
                "TCP/IP is a 4-layer practical model: Network Access, Internet, Transport, Application.",
                "Hubs/Repeaters operate at Layer 1 (Physical); Switches/Bridges at Layer 2 (Data Link); Routers at Layer 3 (Network).",
                "Encapsulation: Data (L7) → Segment (L4) → Packet/Datagram (L3) → Frame (L2) → Bits (L1).",
              ],
              commonMistakes: [
                "Confusing the Session and Presentation layers; OSI has them explicitly, TCP/IP rolls them into Application.",
                "Saying a switch is a Layer 3 device (traditional switches are L2, they use MAC addresses, not IP addresses).",
              ],
              examTips: [
                "Draw the OSI vs TCP/IP comparison diagram with protocols listed alongside each layer — an easy 5-7 marks.",
                "Always write the PDU (Protocol Data Unit) name for layers (Frame, Packet, Segment) when explaining them.",
              ],
            },
            {
              id: "cn-u1-c1-t2",
              title: "Transmission Media & Switching",
              objectives: [
                "Differentiate between guided (Twisted pair, Coaxial, Fiber) and unguided media",
                "Calculate channel capacity using Nyquist and Shannon formulas",
                "Compare Circuit Switching, Packet Switching, and Message Switching",
              ],
              prerequisites: ["cn-u1-c1-t1"],
              difficulty: 3,
              importance: 3,
              estMinutes: 80,
              notes: [
                "Nyquist Bit Rate (noiseless): C = 2 * B * log2(L), where L is number of signal levels.",
                "Shannon Capacity (noisy): C = B * log2(1 + SNR). SNR must be in absolute power ratio, not dB, for the formula.",
                "Circuit Switching: Dedicated path, fixed bandwidth, no congestion after setup (e.g., traditional PSTN telephony).",
                "Packet Switching: Data broken into packets, routed independently, high efficiency, can suffer from variable delays.",
                "Virtual Circuit is a hybrid: path setup required, but resources are shared among packets.",
              ],
              commonMistakes: [
                "Using SNR in decibels (dB) directly in Shannon's formula. Must convert: SNR_dB = 10 * log10(SNR).",
                "Assuming circuit switching has zero delay; it has initial setup delay, but zero queueing delay thereafter.",
              ],
              examTips: [
                "Shannon/Nyquist numericals are standard 5-markers. Show the formula, then substitution, then final answer with units (bps).",
              ],
            },
          ],
        },
        {
          id: "cn-u1-c2",
          title: "Data Link Layer & Error Control",
          topics: [
            {
              id: "cn-u1-c2-t1",
              title: "Framing & Error Detection/Correction (CRC, Hamming)",
              objectives: [
                "Describe bit stuffing and byte stuffing techniques",
                "Compute CRC checksums given a generator polynomial",
                "Apply Hamming Code to detect and correct single-bit errors",
              ],
              prerequisites: ["cn-u1-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 120,
              notes: [
                "Bit stuffing: Insert a '0' after five consecutive '1's to prevent accidental flag sequences (01111110).",
                "CRC is based on polynomial modulo-2 arithmetic (XOR). If generator has 'k' bits, append 'k-1' zeros to the message.",
                "The remainder of the modulo-2 division is the CRC appended to the sent frame.",
                "Hamming Code: r redundant bits must satisfy 2^r >= m + r + 1. Parity bits are placed at positions that are powers of 2 (1, 2, 4, 8...).",
              ],
              commonMistakes: [
                "Using normal subtraction instead of XOR in CRC division.",
                "In Hamming codes, numbering bit positions from left-to-right or starting at 0. Positions must be 1-indexed for parity calculations.",
              ],
              examTips: [
                "CRC numericals are practically guaranteed. Practise division by hand without skipping XOR steps.",
                "In Hamming code numericals, explicitly state whether you are assuming Even or Odd Parity.",
              ],
            },
            {
              id: "cn-u1-c2-t2",
              title: "Flow Control: Sliding Window, Go-Back-N, Selective Repeat",
              objectives: [
                "Calculate link utilization for Stop-and-Wait ARQ",
                "Compare Go-Back-N (GBN) and Selective Repeat (SR) protocols",
                "Determine the maximum window sizes for GBN and SR based on sequence numbers",
              ],
              prerequisites: ["cn-u1-c2-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 100,
              notes: [
                "Transmission time (Tt) = Length / Bandwidth; Propagation time (Tp) = Distance / Velocity.",
                "Stop-and-Wait Efficiency = Tt / (Tt + 2Tp) = 1 / (1 + 2a), where a = Tp / Tt.",
                "Go-Back-N: Sender window = 2^m - 1, Receiver window = 1. If frame N is lost, retransmit N and all subsequent frames.",
                "Selective Repeat: Sender window = 2^(m-1), Receiver window = 2^(m-1). Re-transmits only the lost frame. Requires buffers and sorting at receiver.",
                "Piggybacking: Attaching ACKs to outgoing data frames to save bandwidth.",
              ],
              commonMistakes: [
                "Confusing window sizes. SR sender window is 2^(m-1), while GBN sender window is 2^m - 1.",
                "Failing to convert speeds correctly (e.g., kbps = 10^3 bps, not 2^10 bps in network speeds!).",
              ],
              examTips: [
                "Utilization/Efficiency numericals: Always draw the timeline showing the sender, receiver, Tp, and Tt. It secures partial marks.",
                "Create a comparison table for Stop&Wait, GBN, and SR covering window sizes, ACK types, and retransmission behavior.",
              ],
            },
          ],
        },
        {
          id: "cn-u1-c3",
          title: "Medium Access Control",
          topics: [
            {
              id: "cn-u1-c3-t1",
              title: "Multiple Access Protocols: ALOHA & CSMA",
              objectives: [
                "Calculate the vulnerable time and efficiency of Pure and Slotted ALOHA",
                "Explain the CSMA/CD protocol and calculate minimum frame size",
                "Describe why CSMA/CA is used in wireless networks instead of CSMA/CD",
              ],
              prerequisites: ["cn-u1-c1-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "Pure ALOHA vulnerable time = 2*Tt; Max efficiency = 18.4%.",
                "Slotted ALOHA vulnerable time = Tt; Max efficiency = 36.8%. (Doubles efficiency by synchronising to slots).",
                "CSMA/CD (Ethernet): Listen before talk. If collision detected, transmit jam signal and back off exponentially.",
                "Minimum frame size for CSMA/CD: Tt >= 2*Tp. Length >= Bandwidth * 2 * Tp.",
                "CSMA/CA (WiFi): Can't detect collisions easily (hidden terminal problem). Uses RTS/CTS (Request/Clear To Send) and acknowledgments.",
              ],
              commonMistakes: [
                "Thinking CSMA/CA completely prevents collisions; it only reduces them (avoids).",
                "Forgetting the factor of 2 in minimum frame size Tt >= 2*Tp for CSMA/CD.",
              ],
              examTips: [
                "Minimum frame size numericals are a staple. Just remember L = 2 * Tp * B.",
                "The 'Hidden Station / Terminal' problem is a frequent 4-mark short note. Illustrate with nodes A-B-C where A and C cannot hear each other.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "cn-u2",
      number: 2,
      title: "Network Layer",
      weightage: 30,
      outcomes: [
        "Perform classful and classless (CIDR) IP subnetting",
        "Explain IPv4 header fields and IPv6 transition strategies",
        "Simulate Distance Vector and Link State routing algorithms",
        "Compare interior and exterior routing protocols (RIP, OSPF, BGP)",
      ],
      chapters: [
        {
          id: "cn-u2-c1",
          title: "IP Addressing & Subnetting",
          topics: [
            {
              id: "cn-u2-c1-t1",
              title: "IPv4 Classes & CIDR Subnetting",
              objectives: [
                "Identify IPv4 classes (A, B, C, D, E) and their default masks",
                "Calculate network address, broadcast address, and host ranges for a given CIDR block",
                "Perform Variable Length Subnet Masking (VLSM) given host requirements",
              ],
              prerequisites: ["cn-u1-c1-t1"],
              difficulty: 5,
              importance: 5,
              estMinutes: 150,
              notes: [
                "Class A: 1-126 (0...), Class B: 128-191 (10...), Class C: 192-223 (110...), Class D: 224-239 (Multicast). Loopback is 127.0.0.0/8.",
                "CIDR notation (e.g., /26) indicates the number of contiguous 1s in the subnet mask.",
                "Number of usable hosts per subnet = 2^h - 2 (subtract network and broadcast addresses).",
                "To find the network address, perform a bitwise AND between the IP address and the Subnet Mask.",
                "VLSM allows allocating subnets of varying sizes to prevent IP address wastage.",
              ],
              commonMistakes: [
                "Forgetting to subtract 2 when asked for USABLE hosts.",
                "Thinking /32 has usable hosts (it identifies a single specific interface/host route, not a network with multiple hosts).",
                "Messing up binary conversions for the last octet (e.g., .192 is 11000000).",
              ],
              examTips: [
                "Subnetting is the heart of networking exams. Memorize the powers of 2 up to 2^8 and block sizes for /24 to /30.",
                "When allocating VLSM, always sort the requirements in descending order (largest subnet first) to avoid overlapping blocks.",
              ],
            },
            {
              id: "cn-u2-c1-t2",
              title: "IPv4 Header, Fragmentation & IPv6",
              objectives: [
                "Sketch the IPv4 header and explain the role of TTL, Protocol, and Checksum",
                "Calculate fragment offsets and lengths for IP fragmentation",
                "Contrast IPv4 and IPv6 headers and describe tunneling/dual-stack transitions",
              ],
              prerequisites: ["cn-u2-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 100,
              notes: [
                "IPv4 Header: 20 bytes min. Time To Live (TTL) decrements per hop to prevent infinite routing loops.",
                "Fragmentation occurs when IP datagram exceeds MTU. Fields involved: Identification, Flags (DF, MF), Fragment Offset.",
                "Fragment Offset is in units of 8 bytes. All fragments except the last must have a payload length divisible by 8.",
                "IPv6: 128-bit addresses (hexadecimal), fixed 40-byte base header, no fragmentation by routers (only at source), no header checksum.",
                "Transition methods: Dual Stack (run both), Tunneling (IPv6 inside IPv4), Translation (NAT-PT).",
              ],
              commonMistakes: [
                "Calculating Fragment Offset in bytes instead of 8-byte blocks. Offset = (cumulative data bytes sent so far) / 8.",
                "Including the IP header length in the payload when calculating fragment offsets.",
              ],
              examTips: [
                "Fragmentation numericals: Subtract the 20-byte IP header from MTU to get max payload. Divide payload by 8, take floor, multiply by 8 for fragment payload.",
                "For IPv6, a comparison table (address size, header complexity, IPsec support, fragmentation) is a highly probable theory question.",
              ],
            },
          ],
        },
        {
          id: "cn-u2-c2",
          title: "Routing & Network Protocols",
          topics: [
            {
              id: "cn-u2-c2-t1",
              title: "Routing Algorithms (Distance Vector & Link State)",
              objectives: [
                "Simulate Distance Vector routing (Bellman-Ford) and explain Count-to-Infinity",
                "Simulate Link State routing (Dijkstra) and build a shortest path tree",
              ],
              prerequisites: ["cn-u1-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Distance Vector (DV): Nodes share their entire routing table only with neighbors. Distributed Bellman-Ford algorithm.",
                "Count-to-Infinity problem in DV: Routing loops cause costs to increment endlessly. Fixes: Split Horizon, Route Poisoning.",
                "Link State (LS): Nodes flood the entire network with their local link states. Everyone builds a complete topology map.",
                "LS uses Dijkstra's Shortest Path First (SPF) algorithm locally. Scales better and converges faster than DV.",
              ],
              commonMistakes: [
                "In Dijkstra simulations, forgetting to update the tentative distances of non-visited neighbors when a shorter path is found.",
                "Thinking DV nodes know the full network topology (they only know what neighbors tell them: 'routing by rumor').",
              ],
              examTips: [
                "Trace Dijkstra's algorithm step-by-step using a table (Node, Distance, Previous Node) — this is a classic 10-marker.",
                "Split horizon rule: Do not advertise a route back to the neighbor from whom you learned it.",
              ],
            },
            {
              id: "cn-u2-c2-t2",
              title: "Routing Protocols (RIP, OSPF, BGP) & ICMP/ARP",
              objectives: [
                "Map RIP, OSPF, and BGP to their corresponding algorithms (DV, LS, Path Vector)",
                "Explain the function of ARP, RARP, DHCP, and ICMP",
              ],
              prerequisites: ["cn-u2-c2-t1"],
              difficulty: 3,
              importance: 4,
              estMinutes: 90,
              notes: [
                "RIP (Routing Information Protocol): Interior, uses DV, metric is hop count (max 15).",
                "OSPF (Open Shortest Path First): Interior, uses LS (Dijkstra), metric is cost (bandwidth), hierarchical areas.",
                "BGP (Border Gateway Protocol): Exterior (between ASes), Path Vector, implements routing policies.",
                "ARP (Address Resolution Protocol): Finds MAC address given an IP address (broadcast request, unicast reply).",
                "ICMP (Internet Control Message Protocol): Error reporting and diagnostics (ping, traceroute). Uses IP datagrams.",
                "DHCP (Dynamic Host Configuration Protocol): Automates IP assignment (DORA process: Discover, Offer, Request, Acknowledge).",
              ],
              commonMistakes: [
                "Calling ICMP a Transport Layer protocol. It operates at the Network Layer (IP).",
                "Confusing ARP (IP to MAC) with DNS (Name to IP).",
              ],
              examTips: [
                "BGP is uniquely policy-based rather than purely cost-based; emphasize this in comparison questions.",
                "Memorize the DORA process for DHCP. It's a very common short-note topic.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "cn-u3",
      number: 3,
      title: "Transport Layer",
      weightage: 25,
      outcomes: [
        "Explain port numbers and multiplexing/demultiplexing",
        "Describe the TCP connection setup (3-way handshake) and teardown",
        "Analyze TCP's flow control and retransmission timer estimations",
        "Trace TCP congestion control phases (Slow Start, Congestion Avoidance)",
      ],
      chapters: [
        {
          id: "cn-u3-c1",
          title: "Transport Protocols (TCP & UDP)",
          topics: [
            {
              id: "cn-u3-c1-t1",
              title: "Process-to-Process Delivery, UDP & TCP Setup",
              objectives: [
                "Define sockets, ports, and multiplexing",
                "Compare UDP (connectionless) with TCP (connection-oriented)",
                "Diagram the TCP 3-way handshake and 4-way teardown",
              ],
              prerequisites: ["cn-u2-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "Transport layer provides process-to-process delivery using Port Numbers (0-1023 well-known, 1024-49151 registered).",
                "UDP: 8-byte header, no reliability, no flow control. Good for streaming, DNS, VoIP.",
                "TCP: 20-byte min header, reliable, in-order byte stream, full-duplex.",
                "3-way Handshake: SYN -> SYN-ACK -> ACK. Establishes sequence numbers and MSS.",
                "Teardown: FIN -> ACK, FIN -> ACK. Includes a TIME_WAIT state to ensure the final ACK arrives.",
              ],
              commonMistakes: [
                "Assuming UDP is faster because it travels faster on the wire. No, it's faster because it lacks handshake and retransmission overhead.",
                "Forgetting that SYN and FIN packets consume one sequence number each, even if they carry no data.",
              ],
              examTips: [
                "The 3-way handshake diagram with state names (SYN_SENT, SYN_RCVD, ESTABLISHED) is a guaranteed question.",
                "TCP vs UDP comparison table is fundamental; include header size, reliability, ordering, and use-cases.",
              ],
            },
            {
              id: "cn-u3-c1-t2",
              title: "TCP Reliability, Flow Control & Timers",
              objectives: [
                "Explain the sliding window mechanism used in TCP flow control",
                "Calculate TCP RTT using Jacobson/Karels exponential averaging algorithms",
              ],
              prerequisites: ["cn-u3-c1-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 90,
              notes: [
                "TCP Flow Control uses the 'rwnd' (Receive Window) field to prevent the sender from overwhelming the receiver's buffer.",
                "TCP is a byte-stream protocol: Sequence numbers represent bytes, not packets. ACK numbers represent the NEXT expected byte.",
                "Silly Window Syndrome: Receiver advertises tiny windows, sender sends tiny segments. Solved by Nagle's Algorithm (sender) and Clark's Solution (receiver).",
                "Timeout Estimation: EstimatedRTT = (1-α)*EstimatedRTT + α*SampleRTT (typically α = 0.125).",
                "TimeoutInterval = EstimatedRTT + 4*DevRTT.",
              ],
              commonMistakes: [
                "Thinking ACK 1000 means byte 1000 was just received. It means bytes up to 999 are received, and 1000 is EXPECTED next.",
                "Not factoring in DevRTT in the timeout formula — the variance is crucial for network stability.",
              ],
              examTips: [
                "RTT estimation numericals: apply the formulas carefully step-by-step for each new SampleRTT provided.",
                "Short notes on Nagle's algorithm and Silly Window Syndrome appear frequently.",
              ],
            },
          ],
        },
        {
          id: "cn-u3-c2",
          title: "TCP Congestion Control",
          topics: [
            {
              id: "cn-u3-c2-t1",
              title: "Congestion Control (Slow Start, AIMD, Fast Recovery)",
              objectives: [
                "Differentiate between Flow Control and Congestion Control",
                "Graph and trace the cwnd (Congestion Window) over time",
                "Explain TCP Tahoe vs TCP Reno (Fast Retransmit / Fast Recovery)",
              ],
              prerequisites: ["cn-u3-c1-t2"],
              difficulty: 5,
              importance: 5,
              estMinutes: 110,
              notes: [
                "Flow Control protects the receiver; Congestion Control protects the network.",
                "Actual Window = min(rwnd, cwnd).",
                "Slow Start: cwnd doubles every RTT (exponential growth) until it hits ssthresh (slow start threshold).",
                "Congestion Avoidance (AIMD): cwnd increments by 1 MSS every RTT (linear growth).",
                "Loss by Timeout (Tahoe & Reno): severe congestion. ssthresh = cwnd/2, cwnd = 1, enter Slow Start.",
                "Loss by 3 Duplicate ACKs (Reno): mild congestion. Fast Retransmit. ssthresh = cwnd/2, cwnd = ssthresh + 3, enter Fast Recovery.",
              ],
              commonMistakes: [
                "Thinking 'Slow Start' is actually slow. It's exponential growth! It's only 'slow' because it starts at cwnd=1 rather than blasting.",
                "Forgetting that 3 duplicate ACKs + the original ACK means 4 ACKs total for the same sequence number.",
              ],
              examTips: [
                "Tracing cwnd size over 10-15 transmission rounds is a standard 10-marker. Mark transitions (threshold crossed, timeout, 3 dup ACKs) clearly.",
                "Draw the sawtooth graph of AIMD to visually explain congestion avoidance.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "cn-u4",
      number: 4,
      title: "Application Layer & Security",
      weightage: 20,
      outcomes: [
        "Explain the architecture and resolution process of DNS",
        "Compare HTTP/1.0, HTTP/1.1, FTP, and Email protocols (SMTP/POP3/IMAP)",
        "Understand fundamental network security concepts (Cryptography, Firewalls)",
      ],
      chapters: [
        {
          id: "cn-u4-c1",
          title: "Application Layer Protocols",
          topics: [
            {
              id: "cn-u4-c1-t1",
              title: "DNS, HTTP, and FTP",
              objectives: [
                "Differentiate between recursive and iterative DNS queries",
                "Compare persistent and non-persistent HTTP connections",
                "Describe out-of-band control in FTP (Port 20 vs 21)",
              ],
              prerequisites: ["cn-u3-c1-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 90,
              notes: [
                "DNS (Port 53): Distributed database mapping hostnames to IP addresses. Root -> TLD -> Authoritative servers.",
                "Iterative DNS: Server replies with a referral. Recursive: Server takes burden of finding the answer.",
                "HTTP (Port 80): Stateless, request-response. Non-persistent (HTTP/1.0) opens a new TCP connection per object. Persistent (HTTP/1.1) reuses connections.",
                "FTP (Ports 20, 21): Uses 'out-of-band' control. Port 21 is for control commands, Port 20 is for data transfer.",
              ],
              commonMistakes: [
                "Believing HTTP handles state. It doesn't; cookies are used at the application layer to maintain state.",
                "Thinking DNS exclusively uses UDP. It uses UDP for standard queries (fast) but TCP for zone transfers (reliable).",
              ],
              examTips: [
                "The HTTP persistent vs non-persistent timing diagram (showing RTTs required for multiple objects) is a great numerical/diagram question.",
                "Explain the two FTP ports explicitly. Examiners look for the terms 'Out-of-band' and 'Control vs Data'.",
              ],
            },
            {
              id: "cn-u4-c1-t2",
              title: "Electronic Mail (SMTP, POP3, IMAP)",
              objectives: [
                "Trace the journey of an email from sender to receiver",
                "Differentiate between push (SMTP) and pull (POP3/IMAP) protocols",
              ],
              prerequisites: ["cn-u4-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 60,
              notes: [
                "SMTP (Port 25): Push protocol used to send mail from user agent to mail server, and between mail servers.",
                "POP3 (Port 110): Pull protocol, simple download-and-delete. Doesn't sync across devices easily.",
                "IMAP (Port 143): Pull protocol, keeps state on the server, allows folder management and multi-device sync.",
                "MIME: Extension to SMTP to allow non-text (binary) attachments, images, and non-ASCII text.",
              ],
              commonMistakes: [
                "Assuming SMTP is used by the receiver to download email. SMTP is strictly for sending/pushing.",
              ],
              examTips: [
                "Draw a block diagram: Sender UA ->(SMTP)-> Sender Server ->(SMTP)-> Receiver Server ->(IMAP/POP3)-> Receiver UA.",
              ],
            },
          ],
        },
        {
          id: "cn-u4-c2",
          title: "Network Security Basics",
          topics: [
            {
              id: "cn-u4-c2-t1",
              title: "Cryptography & Network Security",
              objectives: [
                "Contrast Symmetric (AES, DES) and Asymmetric (RSA) cryptography",
                "Explain Digital Signatures, Firewalls, and IPsec/SSL basics",
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 4,
              estMinutes: 80,
              notes: [
                "CIA Triad: Confidentiality (encryption), Integrity (hashing/MAC), Availability.",
                "Symmetric Key: One shared secret key for encryption and decryption. Fast but key distribution is hard.",
                "Asymmetric Key (Public Key): Public key encrypts, Private key decrypts. Slow, used for key exchange and signatures.",
                "Digital Signature: Encrypt a document's hash with the sender's PRIVATE key. Proves authenticity and prevents repudiation.",
                "Firewall: Filters traffic based on rules. Packet-filter (Network layer), Stateful (Transport), Application Gateway.",
              ],
              commonMistakes: [
                "Saying public key cryptography is used to encrypt bulk data. It's too slow! It's used to securely exchange a symmetric session key.",
                "Confusing who's key to use: For confidentiality, encrypt with receiver's PUBLIC key. For signatures, encrypt with sender's PRIVATE key.",
              ],
              examTips: [
                "The table differentiating symmetric and asymmetric encryption is a universal 5-mark question.",
                "Clearly differentiate between packet-filtering firewalls (fast, dumb) and stateful firewalls (slower, track connection state).",
              ],
            },
          ],
        },
      ],
    },
  ],
  formulas: [
    { id: "cn-f1", title: "Nyquist Bit Rate", expression: "C = 2 * B * log2(L)", description: "Max bit rate for a noiseless channel with bandwidth B and L signal levels.", unitNumber: 1, tags: ["physical-layer", "numerical"] },
    { id: "cn-f2", title: "Shannon Capacity", expression: "C = B * log2(1 + SNR)", description: "Theoretical max capacity for a noisy channel. SNR must be absolute, not dB.", unitNumber: 1, tags: ["physical-layer", "numerical"] },
    { id: "cn-f3", title: "Transmission Delay", expression: "Tt = L / B", description: "Time to push all bits of a packet onto the link. L = length in bits, B = bandwidth in bps.", unitNumber: 1, tags: ["data-link", "numerical"] },
    { id: "cn-f4", title: "Propagation Delay", expression: "Tp = d / v", description: "Time for one bit to travel physical distance d at velocity v.", unitNumber: 1, tags: ["data-link", "numerical"] },
    { id: "cn-f5", title: "Stop-and-Wait Efficiency", expression: "Efficiency = 1 / (1 + 2a)", description: "Where a = Tp / Tt. Max utilization of the link.", unitNumber: 1, tags: ["flow-control", "numerical"] },
    { id: "cn-f6", title: "CSMA/CD Minimum Frame Size", expression: "L_min = 2 * Tp * B", description: "Minimum frame length to guarantee collision detection.", unitNumber: 1, tags: ["mac", "numerical"] },
    { id: "cn-f7", title: "Usable Subnet Hosts", expression: "Hosts = 2^h - 2", description: "h is the number of host bits (32 - subnet prefix). Subtract 2 for network and broadcast IPs.", unitNumber: 2, tags: ["network-layer", "subnetting"] },
    { id: "cn-f8", title: "TCP Estimated RTT", expression: "ERTT = (1 - α)*ERTT + α*SRTT", description: "Exponential moving average of Round Trip Time. Standard α = 0.125.", unitNumber: 3, tags: ["transport-layer", "tcp"] },
    { id: "cn-f9", title: "TCP Timeout Interval", expression: "Timeout = ERTT + 4*DevRTT", description: "Timer value taking into account RTT variance.", unitNumber: 3, tags: ["transport-layer", "tcp"] },
  ],
  codeSnippets: [
    {
      id: "cn-cs1",
      title: "TCP Echo Server (Socket Programming)",
      language: "python",
      code: `import socket

server_socket = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
server_socket.bind(('127.0.0.1', 8080))
server_socket.listen(1) # Backlog of 1
print("Listening on port 8080...")

while True:
    conn, addr = server_socket.accept()
    print(f"Connected to {addr}")
    data = conn.recv(1024)
    if not data: break
    conn.sendall(data) # Echo back
    conn.close()`,
      explanation:
        "The standard TCP server sequence: socket() -> bind() -> listen() -> accept() -> recv()/send() -> close(). Demonstrates connection-oriented streams.",
      topicId: "cn-u3-c1-t1",
    },
    {
      id: "cn-cs2",
      title: "CRC Division (XOR Modulo 2 Simulation)",
      language: "python",
      code: `def xor(a, b):
    return ''.join(['0' if x == y else '1' for x, y in zip(a, b)])

def crc_remainder(msg, poly):
    msg = msg + '0' * (len(poly) - 1)
    pick = len(poly)
    tmp = msg[0:pick]
    
    while pick < len(msg):
        if tmp[0] == '1':
            tmp = xor(poly, tmp)[1:] + msg[pick]
        else:
            tmp = xor('0'*pick, tmp)[1:] + msg[pick]
        pick += 1
        
    if tmp[0] == '1':
        tmp = xor(poly, tmp)[1:]
    else:
        tmp = xor('0'*pick, tmp)[1:]
    return tmp`,
      explanation:
        "Simulates polynomial division using bitwise XOR. If the first bit is 1, XOR with the divisor. If 0, shift and pull the next bit.",
      topicId: "cn-u1-c2-t1",
    },
    {
      id: "cn-cs3",
      title: "Distance Vector Routing (Bellman-Ford Update)",
      language: "python",
      code: `def update_dv(node, neighbors, dist_table):
    updated = False
    for dest in dist_table.keys():
        min_cost = dist_table[node][dest]
        # Check routes through all neighbors
        for n in neighbors:
            cost_thru_n = cost_to(node, n) + dist_table[n][dest]
            if cost_thru_n < min_cost:
                min_cost = cost_thru_n
                updated = True
        dist_table[node][dest] = min_cost
    return updated`,
      explanation:
        "The core logic of RIP. A node computes its shortest distance to a destination by asking 'is it cheaper to go through neighbor N?'",
      topicId: "cn-u2-c2-t1",
    },
  ],
  pyqs: [
    {
      id: "cn-p1",
      question: "Draw the OSI reference model. Explain the functions of the Data Link Layer and Transport Layer.",
      years: [2018, 2020, 2022],
      marks: 7,
      unitNumber: 1,
      topicId: "cn-u1-c1-t1",
      important: true,
      hint: "List all 7 layers. Focus on framing/MAC for DLL, and multiplexing/reliability for Transport.",
    },
    {
      id: "cn-p2",
      question: "Given a message polynomial 1010011110 and generator 10111, compute the CRC checksum that will be appended.",
      years: [2019, 2021, 2023],
      marks: 6,
      unitNumber: 1,
      topicId: "cn-u1-c2-t1",
      important: true,
      hint: "Append four 0s to the message. Perform modulo-2 division using XOR. Remainder is the answer.",
    },
    {
      id: "cn-p3",
      question: "Explain the Go-Back-N and Selective Repeat ARQ protocols. What are their sender and receiver window sizes?",
      years: [2019, 2022, 2024],
      marks: 8,
      unitNumber: 1,
      topicId: "cn-u1-c2-t2",
      important: true,
      hint: "GBN: Sender 2^m-1, Receiver 1. SR: Sender 2^(m-1), Receiver 2^(m-1). Explain retransmission strategies upon NAK/timeout.",
    },
    {
      id: "cn-p4",
      question: "A network uses CSMA/CD. The bandwidth is 10 Mbps, and the maximum cable length is 2500m. Propagation speed is 2x10^8 m/s. Find the minimum frame size.",
      years: [2018, 2021],
      marks: 5,
      unitNumber: 1,
      topicId: "cn-u1-c3-t1",
      important: true,
      hint: "Tp = 2500 / (2*10^8). L_min = 2 * Tp * 10^7. Don't forget units (bits or bytes).",
    },
    {
      id: "cn-p5",
      question: "You are given an IP block 192.168.1.0/24. Subnet it into 4 equal networks. Find the subnet mask, and list the network ID, broadcast IP, and valid host range for the first two subnets.",
      years: [2018, 2019, 2020, 2022, 2023],
      marks: 10,
      unitNumber: 2,
      topicId: "cn-u2-c1-t1",
      important: true,
      hint: "Borrow 2 bits. New mask /26 (255.255.255.192). Block size is 64. Subnet 1: 0-63. Subnet 2: 64-127.",
    },
    {
      id: "cn-p6",
      question: "Differentiate between IPv4 and IPv6. Explain dual stack and tunneling transition mechanisms.",
      years: [2021, 2024],
      marks: 7,
      unitNumber: 2,
      topicId: "cn-u2-c1-t2",
      important: false,
      hint: "Address size, header size, fragmentation rules. Tunneling = IPv6 inside IPv4 packet.",
    },
    {
      id: "cn-p7",
      question: "What is the Count-to-Infinity problem in Distance Vector Routing? How is it solved?",
      years: [2019, 2022, 2023],
      marks: 6,
      unitNumber: 2,
      topicId: "cn-u2-c2-t1",
      important: true,
      hint: "Explain routing loops when a link fails. Solutions: Route Poisoning (metric=16) and Split Horizon.",
    },
    {
      id: "cn-p8",
      question: "Explain the TCP 3-way handshake for connection establishment with a neat timing diagram.",
      years: [2018, 2020, 2021, 2024],
      marks: 7,
      unitNumber: 3,
      topicId: "cn-u3-c1-t1",
      important: true,
      hint: "SYN -> SYN+ACK -> ACK. Mention Initial Sequence Numbers (ISNs).",
    },
    {
      id: "cn-p9",
      question: "Describe TCP Congestion Control algorithms: Slow Start, Congestion Avoidance, and Fast Recovery. Use a graph of cwnd vs Time.",
      years: [2019, 2020, 2022, 2023],
      marks: 10,
      unitNumber: 3,
      topicId: "cn-u3-c2-t1",
      important: true,
      hint: "Draw the sawtooth wave. Exponential growth until ssthresh, linear after. Drop to 1 on timeout, drop to ssthresh on 3 dup ACKs.",
    },
    {
      id: "cn-p10",
      question: "Explain how DNS resolves a hostname to an IP address. Differentiate between Iterative and Recursive resolution.",
      years: [2018, 2021],
      marks: 6,
      unitNumber: 4,
      topicId: "cn-u4-c1-t1",
      important: true,
      hint: "Draw the hierarchy: Root, TLD, Authoritative. Iterative returns referrals; Recursive fetches the final answer.",
    },
  ],
  quizBank: [
    {
      id: "cn-q1",
      question: "Which layer of the OSI model is responsible for routing packets across multiple networks?",
      options: ["Data Link Layer", "Transport Layer", "Network Layer", "Session Layer"],
      answerIndex: 2,
      explanation: "The Network Layer (Layer 3) handles logical addressing and routing.",
      topicId: "cn-u1-c1-t1",
      difficulty: 1,
    },
    {
      id: "cn-q2",
      question: "In CRC, if the generator polynomial is x^3 + x + 1, how many bits will be appended to the message?",
      options: ["2", "3", "4", "5"],
      answerIndex: 1,
      explanation: "The polynomial translates to 1011, which is 4 bits. We append (k-1) zeros, so 3 bits.",
      topicId: "cn-u1-c2-t1",
      difficulty: 3,
    },
    {
      id: "cn-q3",
      question: "If the sender window size in Go-Back-N is 15, what is the sequence number space requirement (in bits)?",
      options: ["3", "4", "5", "16"],
      answerIndex: 1,
      explanation: "In GBN, window size W = 2^m - 1. 15 = 2^m - 1 => 2^m = 16 => m = 4 bits.",
      topicId: "cn-u1-c2-t2",
      difficulty: 4,
    },
    {
      id: "cn-q4",
      question: "Which multiple access protocol requires stations to listen to the carrier before transmitting and detect collisions while transmitting?",
      options: ["ALOHA", "CSMA/CA", "CSMA/CD", "Token Ring"],
      answerIndex: 2,
      explanation: "CSMA/CD (Collision Detection) listens before and during transmission. CSMA/CA avoids collisions.",
      topicId: "cn-u1-c3-t1",
      difficulty: 2,
    },
    {
      id: "cn-q5",
      question: "What is the broadcast address of the subnet 192.168.1.64/26?",
      options: ["192.168.1.255", "192.168.1.127", "192.168.1.128", "192.168.1.64"],
      answerIndex: 1,
      explanation: "A /26 has a block size of 64. The subnet is .64 to .127. The last address (.127) is the broadcast address.",
      topicId: "cn-u2-c1-t1",
      difficulty: 3,
    },
    {
      id: "cn-q6",
      question: "Which of the following routing algorithms does OSPF use?",
      options: ["Distance Vector", "Link State", "Path Vector", "Spanning Tree"],
      answerIndex: 1,
      explanation: "OSPF uses Link State routing based on Dijkstra's Shortest Path First algorithm.",
      topicId: "cn-u2-c2-t2",
      difficulty: 2,
    },
    {
      id: "cn-q7",
      question: "During TCP connection establishment, what flags are set in the second packet of the 3-way handshake?",
      options: ["SYN", "ACK", "SYN and ACK", "FIN and ACK"],
      answerIndex: 2,
      explanation: "The server replies to the client's SYN with a packet containing both SYN and ACK flags set.",
      topicId: "cn-u3-c1-t1",
      difficulty: 1,
    },
    {
      id: "cn-q8",
      question: "If TCP receives 3 duplicate ACKs, what congestion control phase does it enter in TCP Reno?",
      options: ["Slow Start", "Fast Recovery", "Congestion Avoidance", "Time Wait"],
      answerIndex: 1,
      explanation: "3 duplicate ACKs indicate mild congestion. TCP Reno halves ssthresh and enters Fast Recovery.",
      topicId: "cn-u3-c2-t1",
      difficulty: 4,
    },
    {
      id: "cn-q9",
      question: "Which port is used by FTP for sending data?",
      options: ["20", "21", "22", "80"],
      answerIndex: 0,
      explanation: "FTP uses port 21 for control commands and port 20 for data transfer.",
      topicId: "cn-u4-c1-t1",
      difficulty: 2,
    },
    {
      id: "cn-q10",
      question: "In asymmetric cryptography, if Bob wants to send a confidential message to Alice, whose key should he use to encrypt it?",
      options: ["Bob's Public Key", "Bob's Private Key", "Alice's Public Key", "Alice's Private Key"],
      answerIndex: 2,
      explanation: "To ensure only Alice can read it, Bob encrypts the message with Alice's Public Key. Alice will decrypt it with her Private Key.",
      topicId: "cn-u4-c2-t1",
      difficulty: 3,
    },
  ],
  flashcards: [
    {
      id: "cn-f1",
      front: "What are the 7 layers of the OSI Model?",
      back: "Physical, Data Link, Network, Transport, Session, Presentation, Application (Bottom to Top)",
      topicId: "cn-u1-c1-t1",
    },
    {
      id: "cn-f2",
      front: "Shannon Capacity Formula",
      back: "C = B * log2(1 + SNR)  [SNR must be absolute, not dB]",
      topicId: "cn-u1-c1-t2",
    },
    {
      id: "cn-f3",
      front: "Difference between Hub and Switch",
      back: "Hub is Layer 1 (repeats to all ports, half-duplex). Switch is Layer 2 (forwards based on MAC address, full-duplex).",
      topicId: "cn-u1-c1-t1",
    },
    {
      id: "cn-f4",
      front: "Go-Back-N Window Sizes",
      back: "Sender Window = 2^m - 1. Receiver Window = 1.",
      topicId: "cn-u1-c2-t2",
    },
    {
      id: "cn-f5",
      front: "Minimum Frame Size for CSMA/CD",
      back: "L = 2 * Tp * Bandwidth",
      topicId: "cn-u1-c3-t1",
    },
    {
      id: "cn-f6",
      front: "IPv4 vs IPv6 Header Size",
      back: "IPv4 is variable (20-60 bytes). IPv6 is fixed (40 bytes base header).",
      topicId: "cn-u2-c1-t2",
    },
    {
      id: "cn-f7",
      front: "Distance Vector vs Link State Algorithms",
      back: "DV uses Bellman-Ford (routing by rumor). LS uses Dijkstra (builds full topology).",
      topicId: "cn-u2-c2-t1",
    },
    {
      id: "cn-f8",
      front: "What is ARP?",
      back: "Address Resolution Protocol: Maps an IP address to a MAC address.",
      topicId: "cn-u2-c2-t2",
    },
    {
      id: "cn-f9",
      front: "TCP 3-Way Handshake",
      back: "SYN (Client) -> SYN+ACK (Server) -> ACK (Client)",
      topicId: "cn-u3-c1-t1",
    },
    {
      id: "cn-f10",
      front: "TCP Slow Start",
      back: "Congestion window (cwnd) doubles every RTT until it hits ssthresh. (Exponential growth)",
      topicId: "cn-u3-c2-t1",
    },
    {
      id: "cn-f11",
      front: "HTTP/1.0 vs HTTP/1.1 connections",
      back: "1.0 uses non-persistent connections (new TCP connection per object). 1.1 uses persistent connections by default.",
      topicId: "cn-u4-c1-t1",
    },
    {
      id: "cn-f12",
      front: "SMTP vs IMAP/POP3",
      back: "SMTP is for pushing/sending emails. IMAP/POP3 are for pulling/retrieving emails.",
      topicId: "cn-u4-c1-t2",
    },
  ],
  labs: [
    {
      id: "cn-l1",
      title: "Wireshark Packet Analysis",
      objective: "Capture and analyse HTTP, TCP, UDP, and ICMP traffic using Wireshark.",
      tasks: [
        "Install Wireshark and capture local interface traffic",
        "Filter for HTTP traffic and identify GET/POST requests",
        "Observe the 3-way TCP handshake packets (SYN, SYN-ACK, ACK)",
        "Ping a website and analyse the ICMP Echo Request/Reply packets",
      ],
      difficulty: 2,
      estMinutes: 60,
      vivaFollowUps: [
        "What filter command shows only traffic to/from port 80?",
        "Why do you see ARP packets immediately before the first ping to a new IP?",
      ],
    },
    {
      id: "cn-l2",
      title: "Socket Programming: Echo Server",
      objective: "Implement a client-server echo application using TCP sockets.",
      tasks: [
        "Write a Python/C TCP server that binds to a port and listens",
        "Write a client that connects, sends a string, and waits for reply",
        "Modify the server to handle multiple clients concurrently (using threads or fork)",
      ],
      difficulty: 3,
      estMinutes: 90,
      vivaFollowUps: [
        "What is the difference between bind() and connect()?",
        "Why do we need a backlog parameter in the listen() call?",
      ],
    },
    {
      id: "cn-l3",
      title: "Subnetting and Routing Configuration (Cisco Packet Tracer)",
      objective: "Design a topology with multiple routers and apply VLSM and static/RIP routing.",
      tasks: [
        "Calculate subnets for 3 departments requiring 50, 20, and 10 hosts",
        "Assign IP addresses to router interfaces and PCs in Packet Tracer",
        "Configure RIP version 2 on all routers",
        "Ping between PCs in different subnets to verify connectivity",
      ],
      difficulty: 4,
      estMinutes: 120,
      vivaFollowUps: [
        "What happens if you forget to configure a default gateway on the PC?",
        "How do you view the routing table in the Cisco CLI?",
      ],
    },
  ],
  viva: [
    {
      id: "cn-v1",
      question: "Why does the Data Link Layer perform framing, whereas the Network Layer does not?",
      answer: "The Physical layer delivers a raw stream of bits without boundaries. The DLL must frame them to know where a packet starts and ends. The Network layer relies on the DLL to handle this.",
    },
    {
      id: "cn-v2",
      question: "What is the difference between Flow Control and Congestion Control?",
      answer: "Flow control prevents a fast sender from overwhelming a slow receiver (point-to-point). Congestion control prevents senders from overwhelming the network routers/switches.",
    },
    {
      id: "cn-v3",
      question: "Explain the hidden terminal problem in wireless networks.",
      answer: "Nodes A and C can both see Node B, but cannot see each other. They both sense the medium is idle and transmit to B simultaneously, causing a collision at B.",
    },
    {
      id: "cn-v4",
      question: "Why do we need both MAC addresses and IP addresses?",
      answer: "MAC addresses are physical and used for local delivery on a single link (Layer 2). IP addresses are logical and hierarchical, used for routing across multiple different networks globally (Layer 3).",
    },
    {
      id: "cn-v5",
      question: "What is NAT and why is it used?",
      answer: "Network Address Translation maps multiple private IP addresses to a single public IP address. It is primarily used to conserve the limited pool of IPv4 public addresses.",
    },
  ],
  roadmap: [
    "cn-u1-c1-t1",
    "cn-u1-c1-t2",
    "cn-u1-c2-t1",
    "cn-u1-c2-t2",
    "cn-u1-c3-t1",
    "cn-u2-c1-t1",
    "cn-u2-c1-t2",
    "cn-u2-c2-t1",
    "cn-u2-c2-t2",
    "cn-u3-c1-t1",
    "cn-u3-c1-t2",
    "cn-u3-c2-t1",
    "cn-u4-c1-t1",
    "cn-u4-c1-t2",
    "cn-u4-c2-t1",
  ],
};
