// @ts-nocheck
import { SubjectDataset } from '../../../../src/types/academic-engine';

export const NetworksDataset: SubjectDataset = {
  id: "4cs4-07",
  title: "Data Communication and Computer Networks",
  courseCode: "4CS4-07",
  semester: 4,
  description: "Comprehensive study of data communication and computer networks covering OSI model, protocols, error detection, routing algorithms, and application layer protocols.",
  units: [
    {
      id: "unit-1",
      title: "Introduction",
      description: "Basics of data communication, networks, internet, and protocols.",
      chapters: [
        {
          id: "chapter-1-1",
          title: "Introduction to Data Communication",
          topics: [
            {
              id: "topic-1-1-1",
              title: "Components and Data Representation",
              content: `
# Data Communication Basics
Data communications are the exchange of data between two devices via some form of transmission medium such as a wire cable. For data communications to occur, the communicating devices must be part of a communication system made up of a combination of hardware and software.

## Components of Data Communication
1. **Message**: The information (data) to be communicated. Popular forms of information include text, numbers, pictures, audio, and video.
2. **Sender**: The device that sends the data message. It can be a computer, workstation, telephone handset, video camera, and so on.
3. **Receiver**: The device that receives the message. It can be a computer, workstation, telephone handset, television, and so on.
4. **Transmission medium**: The physical path by which a message travels from sender to receiver.
5. **Protocol**: A set of rules that govern data communications. It represents an agreement between the communicating devices.

## Data Flow
Communication between two devices can be simplex, half-duplex, or full-duplex.
- **Simplex**: Unidirectional communication (e.g., Keyboard to Monitor).
- **Half-Duplex**: Both can transmit and receive, but not simultaneously (e.g., Walkie-Talkies).
- **Full-Duplex**: Both can transmit and receive simultaneously (e.g., Telephone network).
              `
            },
            {
              id: "topic-1-1-2",
              title: "Network Topologies",
              content: `
# Network Topologies
The term physical topology refers to the way in which a network is laid out physically. Two or more devices connect to a link; two or more links form a topology.

## Types of Topologies
1. **Mesh Topology**: Every device has a dedicated point-to-point link to every other device. Reliable but highly complex and costly to wire.
2. **Star Topology**: Each device has a dedicated point-to-point link only to a central controller, usually called a hub. Easy to install but hub failure takes down the network.
3. **Tree Topology**: A variation of a star topology, nodes are arranged in a hierarchical structure.
4. **Bus Topology**: A multipoint topology where one long cable acts as a backbone to link all the devices in a network.
5. **Ring Topology**: Each device has a dedicated point-to-point connection with only the two devices on either side of it. Tokens are often used to manage transmission.
              `
            }
          ]
        }
      ]
    },
    {
      id: "unit-2",
      title: "OSI Model, TCP/IP & Physical Layer",
      description: "Network models, layers, physical transmission of data.",
      chapters: [
        {
          id: "chapter-2-1",
          title: "Network Models",
          topics: [
            {
              id: "topic-2-1-1",
              title: "The OSI Model",
              content: `
# The OSI Model
The Open Systems Interconnection (OSI) model is a conceptual model created by the International Organization for Standardization (ISO) which enables diverse communication systems to communicate using standard protocols.

## The Seven Layers
1. **Physical Layer**: Bit transmission over physical medium. Defines electrical, mechanical, and procedural specifications.
2. **Data Link Layer**: Node-to-node data transfer (frames) and error handling. Defines MAC and LLC sublayers.
3. **Network Layer**: Routing packets from source to destination. Handles logical addressing (IP addresses).
4. **Transport Layer**: End-to-end communication, reliability (segments). Uses ports for process addressing.
5. **Session Layer**: Managing sessions, dialog control, and synchronization.
6. **Presentation Layer**: Data formatting, encryption, decryption, and compression.
7. **Application Layer**: Network applications (HTTP, FTP, SMTP) providing network services to users.
              `
            },
            {
              id: "topic-2-1-2",
              title: "TCP/IP Protocol Suite",
              content: `
# TCP/IP Protocol Suite
The TCP/IP protocol suite was developed prior to the OSI model. Therefore, the layers in the TCP/IP protocol suite do not exactly match those in the OSI model. The original TCP/IP protocol suite was defined as having four layers: host-to-network, internet, transport, and application.

## TCP/IP Layers Explained
- **Network Access / Link Layer**: Corresponds to Physical and Data Link layers of OSI.
- **Internet Layer**: Equivalent to Network layer. Core protocol is IP.
- **Transport Layer**: Equivalent to Transport layer. Core protocols are TCP and UDP.
- **Application Layer**: Combines Session, Presentation, and Application layers of OSI. Core protocols include HTTP, FTP, SMTP.
              `
            }
          ]
        },
        {
          id: "chapter-2-2",
          title: "Physical Layer & Signals",
          topics: [
            {
              id: "topic-2-2-1",
              title: "Digital and Analog Signals",
              content: `
# Digital and Analog Signals
Data can be analog or digital. The term analog data refers to information that is continuous; digital data refers to information that has discrete states.

## Analog Signals
An analog signal has infinitely many levels of intensity over a period of time. As the value moves from A to B, it passes through and includes an infinite number of values along its path. Examples include human voice and video.

## Digital Signals
A digital signal, on the other hand, can have only a limited number of defined values. Although each value can be any number, it is often as simple as 1 and 0. Examples include computer data.

## Transmission Impairments
Signals travel through transmission media, which are not perfect. Impairments include:
1. **Attenuation**: Loss of energy as the signal travels outward.
2. **Distortion**: Alteration of the signal shape, common in composite signals.
3. **Noise**: Thermal, induced, crosstalk, and impulse noise.
              `
            }
          ]
        }
      ]
    },
    {
      id: "unit-3",
      title: "Data Link Layer",
      description: "Error detection, ARQ, ALOHA, CSMA.",
      chapters: [
        {
          id: "chapter-3-1",
          title: "Data Link Control & Error Detection",
          topics: [
            {
              id: "topic-3-1-1",
              title: "Error Detection and Correction",
              content: `
# Error Detection and Correction
Data can be corrupted during transmission. Some applications require that errors be detected and corrected.

## Types of Errors
1. **Single-bit error**: Only 1 bit of a given data unit is changed.
2. **Burst error**: 2 or more bits in the data unit have changed.

## Detection Methods
- **Parity Check**: A parity bit is added to every data unit so that the total number of 1s is even (or odd).
- **Cyclic Redundancy Check (CRC)**: Based on binary division. A sequence of redundant bits is appended to the data. Extremely robust for burst errors.
- **Checksum**: A block of data is divided into equal-sized segments, which are summed using 1s complement arithmetic.

## Automatic Repeat Request (ARQ)
Error control mechanism where the receiver sends acknowledgments (ACKs) or negative acknowledgments (NACKs), and the sender retransmits erroneous frames.
- **Stop-and-Wait ARQ**: Sender sends one frame and waits for an ACK before sending the next.
- **Go-Back-N ARQ**: Sender can transmit N frames before needing an ACK. If an error occurs, it retransmits that frame and all subsequent ones.
- **Selective Repeat ARQ**: Only the specific erroneous frame is retransmitted.
              `
            }
          ]
        },
        {
          id: "chapter-3-2",
          title: "Multiple Access Protocols",
          topics: [
            {
              id: "topic-3-2-1",
              title: "ALOHA and CSMA",
              content: `
# Multiple Access Protocols

## ALOHA
ALOHA, the earliest random access method, was developed at the University of Hawaii in early 1970. 
- **Pure ALOHA**: Stations transmit whenever they have data to send. Collisions can occur. The vulnerable time is 2 * Frame Transmission Time. Efficiency is 18.4%.
- **Slotted ALOHA**: Time is divided into discrete slots. Stations transmit only at the beginning of a slot. Efficiency improves to 36.8%.

## CSMA (Carrier Sense Multiple Access)
CSMA requires that each station listen to the medium before sending (Sense before Transmit).
- **CSMA/CD (Collision Detection)**: Used in traditional Ethernet. Stations monitor the medium while transmitting. If a collision is detected, transmission stops, and a jam signal is sent.
- **CSMA/CA (Collision Avoidance)**: Used in wireless networks (802.11). Collisions are avoided through Interframe Space (IFS), contention windows, and acknowledgments.
              `
            }
          ]
        }
      ]
    },
    {
      id: "unit-4",
      title: "Network Layer",
      description: "Routing algorithms, IPv4, IPv6.",
      chapters: [
        {
          id: "chapter-4-1",
          title: "IP Addressing",
          topics: [
            {
              id: "topic-4-1-1",
              title: "IPv4 and IPv6",
              content: `
# Internet Protocol

## IPv4
IPv4 addresses are 32 bits in length, providing approximately 4.3 billion unique addresses. They use dotted-decimal notation.
- **Classful Addressing**: Divided into Classes A, B, C, D (multicast), and E (experimental).
- **CIDR (Classless Inter-Domain Routing)**: Allows flexible allocation of IP addresses, represented as IP/Prefix (e.g., 192.168.1.0/24).
- **NAT (Network Address Translation)**: Alleviates address depletion by mapping private IPs to a public IP.

## IPv6
IPv6 was designed to overcome the address exhaustion of IPv4. 
- **Format**: 128 bits long, written in hexadecimal colon notation (e.g., 2001:0db8:85a3:0000:0000:8a2e:0370:7334).
- **Features**: Massive address space, built-in IPSec, simplified header, no checksum at network layer, and elimination of broadcast addresses in favor of multicast/anycast.
              `
            }
          ]
        },
        {
          id: "chapter-4-2",
          title: "Routing Algorithms",
          topics: [
            {
              id: "topic-4-2-1",
              title: "Distance Vector and Link State",
              content: `
# Routing Algorithms

## Distance Vector Routing
In distance vector routing, each router periodically shares its knowledge about the entire network with its immediate neighbors. 
- **Algorithm**: Uses Bellman-Ford algorithm.
- **Issues**: Count-to-infinity problem.
- **Protocol**: Routing Information Protocol (RIP).

## Link State Routing
Each router shares its knowledge of its direct links with every other router in the network through Link State Packets (LSPs).
- **Algorithm**: Dijkstra's Shortest Path algorithm.
- **Advantage**: Fast convergence, complete topology map.
- **Protocol**: Open Shortest Path First (OSPF).
              `
            }
          ]
        }
      ]
    },
    {
      id: "unit-5",
      title: "Transport Layer",
      description: "UDP, TCP, Congestion Control, Leaky Bucket.",
      chapters: [
        {
          id: "chapter-5-1",
          title: "Transport Protocols",
          topics: [
            {
              id: "topic-5-1-1",
              title: "UDP and TCP",
              content: `
# Transport Layer Protocols

## User Datagram Protocol (UDP)
UDP is a connectionless, unreliable transport protocol. 
- **Characteristics**: No handshake, no guarantees of delivery, no ordering, low overhead.
- **Use Cases**: Video streaming, VoIP, DNS lookups, where speed is prioritized over reliability.

## Transmission Control Protocol (TCP)
TCP is a connection-oriented, reliable protocol.
- **Characteristics**: Explicit connection establishment (3-way handshake), reliable data transfer, flow control, congestion control, and connection teardown.
- **Use Cases**: Web browsing (HTTP), Email (SMTP), File Transfer (FTP), where data accuracy is critical.
              `
            }
          ]
        },
        {
          id: "chapter-5-2",
          title: "Congestion Control",
          topics: [
            {
              id: "topic-5-2-1",
              title: "Leaky Bucket Algorithm",
              content: `
# Congestion Control Algorithms
Congestion occurs when the load on the network is greater than its capacity.

## Leaky Bucket Algorithm
The leaky bucket algorithm is used in packet-switched networks for traffic shaping and policing.
- **Concept**: Imagine a bucket with a hole at the bottom. Water (packets) pours into the bucket at an irregular rate, but it leaks out at a constant rate.
- **Purpose**: It converts bursty traffic into smooth, constant-rate traffic.
- **Limitation**: If the bucket fills up (due to excessive bursts), incoming packets are discarded.

## Token Bucket Algorithm
An improvement over the Leaky Bucket. Tokens are generated at a fixed rate into a bucket. A packet must grab a token to be transmitted. This allows for bursty traffic as long as tokens are available, while still capping the maximum average rate.
              `
            }
          ]
        }
      ]
    },
    {
      id: "unit-6",
      title: "Application Layer",
      description: "WWW, DNS, FTP, HTTP, SMTP.",
      chapters: [
        {
          id: "chapter-6-1",
          title: "Application Protocols",
          topics: [
            {
              id: "topic-6-1-1",
              title: "WWW and DNS",
              content: `
# Web and Naming Systems

## World Wide Web (WWW)
The WWW is an information space where documents and other web resources are identified by URLs, interlinked by hypertext links, and accessible via the Internet.

## Domain Name System (DNS)
DNS is a hierarchical and decentralized naming system for computers, services, or other resources connected to the Internet. 
- **Function**: Translates readily memorized domain names (e.g., example.com) to the numerical IP addresses (e.g., 93.184.216.34).
- **Structure**: Root servers, Top-Level Domain (TLD) servers, and Authoritative Name servers.
              `
            },
            {
              id: "topic-6-1-2",
              title: "HTTP, FTP, and SMTP",
              content: `
# Application Layer Protocols

## Hypertext Transfer Protocol (HTTP)
HTTP is an application protocol for distributed, collaborative, and hypermedia information systems. It functions as a request-response protocol in the client-server model. HTTP is stateless, but cookies can be used for session management.

## File Transfer Protocol (FTP)
FTP is used for the transfer of computer files between a client and server. 
- **Ports**: Uses Port 21 for Control connection (commands) and Port 20 for Data connection (actual file payload).

## Simple Mail Transfer Protocol (SMTP)
SMTP is an Internet standard for email transmission. 
- **Operation**: It is a push protocol used to send emails from client to server and server to server. 
- **Ports**: Typically uses Port 25. For retrieving mail, IMAP or POP3 is used instead.
              `
            }
          ]
        }
      ]
    }
  ],
  mcqs: [
    {
      question: "Which layer is responsible for process-to-process delivery in the OSI model?",
      options: ["Network layer", "Transport layer", "Session layer", "Data link layer"],
      correctAnswerIndex: 1,
      explanation: "The transport layer is responsible for process-to-process delivery using port numbers."
    },
    {
      question: "Which routing algorithm uses Dijkstra's shortest path algorithm?",
      options: ["Distance Vector Routing", "Link State Routing", "Path Vector Routing", "None of the above"],
      correctAnswerIndex: 1,
      explanation: "Link state routing uses Dijkstra's algorithm to calculate the shortest path to each destination in its topology map."
    },
    {
      question: "IPv6 addresses are how many bits in length?",
      options: ["32 bits", "64 bits", "128 bits", "256 bits"],
      correctAnswerIndex: 2,
      explanation: "An IPv6 address is 128 bits long, written in hexadecimal."
    },
    {
      question: "What is the primary function of the Leaky Bucket Algorithm?",
      options: ["Error detection", "Routing", "Traffic shaping", "Encryption"],
      correctAnswerIndex: 2,
      explanation: "The leaky bucket algorithm is a traffic shaping mechanism used to control the rate and burstiness of data injected into a network."
    },
    {
      question: "Which multiple access protocol requires stations to listen to the medium before transmitting?",
      options: ["Pure ALOHA", "Slotted ALOHA", "CSMA", "Token Ring"],
      correctAnswerIndex: 2,
      explanation: "Carrier Sense Multiple Access (CSMA) requires 'sensing' the carrier (listening) before transmitting."
    },
    {
      question: "In which OSI layer does encryption and decryption typically occur?",
      options: ["Application Layer", "Presentation Layer", "Session Layer", "Transport Layer"],
      correctAnswerIndex: 1,
      explanation: "The Presentation Layer handles data formatting, encryption, and compression."
    },
    {
      question: "Which ARQ mechanism retransmits only the specific frame that was lost or corrupted?",
      options: ["Stop-and-Wait ARQ", "Go-Back-N ARQ", "Selective Repeat ARQ", "None of the above"],
      correctAnswerIndex: 2,
      explanation: "Selective Repeat ARQ retransmits only the explicitly corrupted or lost frame, saving bandwidth compared to Go-Back-N."
    },
    {
      question: "Which protocol operates at Port 25?",
      options: ["HTTP", "FTP", "SMTP", "DNS"],
      correctAnswerIndex: 2,
      explanation: "SMTP (Simple Mail Transfer Protocol) uses Port 25 for sending email over TCP."
    }
  ],
  vivaQuestions: [
    {
      question: "What is the main difference between TCP and UDP?",
      answer: "TCP is a connection-oriented, reliable protocol that guarantees delivery, ordering, and handles flow/congestion control. UDP is connectionless, unreliable, has low overhead, and is faster—making it suitable for live streaming or VoIP."
    },
    {
      question: "Explain the concept of CIDR.",
      answer: "CIDR (Classless Inter-Domain Routing) replaced classful IP addressing. It allows arbitrary-length subnet masks (e.g., /24, /20), enabling more efficient allocation of IPv4 addresses and reducing routing table sizes."
    },
    {
      question: "What is the role of the DNS?",
      answer: "The Domain Name System (DNS) acts as the phonebook of the Internet. It translates human-readable domain names (e.g., google.com) into IP addresses (e.g., 142.250.190.46) that computers use to identify each other."
    },
    {
      question: "Differentiate between pure ALOHA and slotted ALOHA.",
      answer: "In Pure ALOHA, stations transmit data at any time, leading to high collision probabilities. In Slotted ALOHA, time is divided into discrete slots, and stations can only begin transmission at the start of a slot, effectively doubling the maximum channel utilization."
    },
    {
      question: "What is a MAC address?",
      answer: "A Media Access Control (MAC) address is a physical, unique hardware identifier assigned to a network interface controller (NIC) for communications at the data link layer of a network segment."
    }
  ],
  pyqs: [
    {
      year: 2023,
      question: "Explain the OSI Reference Model in detail, clearly defining the functions of each layer.",
      answer: "The OSI model consists of 7 layers:\n1. Physical: Raw bit transmission over media.\n2. Data Link: Node-to-node frame delivery, MAC addressing, error detection.\n3. Network: Logical addressing (IP), routing packets.\n4. Transport: End-to-end reliability, segmentation, port numbers (TCP/UDP).\n5. Session: Connection management, synchronization.\n6. Presentation: Data translation, encryption, compression.\n7. Application: User interfaces, network apps (HTTP, FTP)."
    },
    {
      year: 2022,
      question: "Compare and contrast Distance Vector Routing and Link State Routing algorithms.",
      answer: "Distance Vector Routing involves routers sharing their entire routing table with their immediate neighbors periodically (e.g., RIP). It's simpler but suffers from slow convergence and count-to-infinity problems. Link State Routing involves routers sharing information about their direct links with all routers in the network (e.g., OSPF). It converges faster and avoids loops but requires more CPU and memory to run Dijkstra's algorithm."
    },
    {
      year: 2021,
      question: "Discuss the Leaky Bucket algorithm for congestion control with a suitable diagrammatic explanation.",
      answer: "The Leaky Bucket algorithm is a traffic shaping method that takes bursty incoming traffic and outputs it at a steady, constant rate. Conceptually, it is a bucket with a hole at the bottom. Packets enter the bucket at a variable rate. If the bucket overflows, packets are discarded. The bucket leaks packets onto the network at a fixed, constant rate, smoothing out bursts and preventing network congestion."
    },
    {
      year: 2021,
      question: "What are the key differences between IPv4 and IPv6?",
      answer: "IPv4 uses 32-bit addresses in decimal format, whereas IPv6 uses 128-bit addresses in hexadecimal format. IPv6 has a massively larger address space. IPv6 simplifies the packet header, removes the network-layer checksum, and natively supports IPSec. IPv4 relies on NAT for address preservation, which is largely unnecessary in IPv6."
    }
  ]
};
