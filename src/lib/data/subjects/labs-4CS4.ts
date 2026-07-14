// @ts-nocheck
import { LabDataset } from '../../../../src/types/academic-engine';

export const Semester4Labs: LabDataset[] = [
  {
    courseCode: "4CS4-21",
    name: "Microprocessor & Interfaces Lab",
    experiments: [
      {
        id: "MP1",
        title: "Assembly Code for Sorting",
        objective: "Write an assembly language program for the 8085 microprocessor to sort an array of numbers in ascending order.",
        algorithm: "1. Initialize memory pointer to the start of array.\n2. Load count of numbers.\n3. Compare adjacent numbers.\n4. Swap if first is greater than second.\n5. Decrement count and repeat inner loop until count is zero.\n6. Repeat outer loop until no swaps are made.",
        sourceCode: `; 8085 Assembly Code - Bubble Sort
MVI C, 05H    ; Initialize outer loop counter
OUTER: MOV D, C
       LXI H, 2000H  ; Array start address
INNER: MOV A, M
       INX H
       CMP M
       JC SKIP
       MOV B, M
       MOV M, A
       DCX H
       MOV M, B
       INX H
SKIP:  DCR D
       JNZ INNER
       DCR C
       JNZ OUTER
       HLT`,
        expectedOutput: "Input at 2000H: 05, 04, 03, 02, 01\nOutput: 01, 02, 03, 04, 05",
        vivaQuestions: [
          "What is the function of the CMP instruction?",
          "Explain the difference between JC and JNC.",
          "How many bytes are required for the MVI instruction?"
        ],
        troubleshooting: "If output is unsorted, check loop counters and the condition used for skipping the swap. Ensure LXI H points to the correct data."
      },
      {
        id: "MP2",
        title: "Traffic Light Controller Interface",
        objective: "Interface a traffic light controller using the 8255 PPI and write an assembly program to simulate traffic lights.",
        algorithm: "1. Initialize 8255 in I/O mode.\n2. Output control word for setting port A as output.\n3. Turn on Red light, delay.\n4. Turn on Green light, delay.\n5. Turn on Yellow light, delay.\n6. Repeat process.",
        sourceCode: `; Traffic Light Controller using 8255
MVI A, 80H    ; Control word for 8255 (all ports output)
OUT 83H       ; Send to control register
LOOP: MVI A, 01H ; Red Light on Port A
OUT 80H
CALL DELAY
MVI A, 04H    ; Green Light
OUT 80H
CALL DELAY
MVI A, 02H    ; Yellow Light
OUT 80H
CALL DELAY
JMP LOOP

DELAY: LXI B, FFFFH
D1: DCX B
MOV A, B
ORA C
JNZ D1
RET`,
        expectedOutput: "LEDs connected to Port A toggle in sequence: Red -> Green -> Yellow with observable delay.",
        vivaQuestions: [
          "What is the address of the control register in 8255?",
          "How is a time delay generated in assembly?",
          "Explain Mode 0 of 8255 PPI."
        ],
        troubleshooting: "If lights change too fast, increase the delay counter. If no output, verify the control word and port addresses."
      }
    ]
  },
  {
    courseCode: "4CS4-22",
    name: "DBMS Lab",
    experiments: [
      {
        id: "DB1",
        title: "SQL Queries and Joins",
        objective: "Perform basic SQL operations: creation, insertion, updates, and complex joins across multiple tables.",
        algorithm: "1. Create Student and Course tables.\n2. Insert dummy records.\n3. Execute INNER JOIN to find enrolled students.\n4. Execute LEFT JOIN for all students and their courses.\n5. Group results using aggregate functions.",
        sourceCode: `-- SQL Queries
CREATE TABLE Student (ID INT PRIMARY KEY, Name VARCHAR(50));
CREATE TABLE Course (CID INT, CName VARCHAR(50), SID INT);

INSERT INTO Student VALUES (1, 'Alice'), (2, 'Bob'), (3, 'Charlie');
INSERT INTO Course VALUES (101, 'DBMS', 1), (102, 'OS', 2);

-- Inner Join
SELECT s.Name, c.CName 
FROM Student s 
INNER JOIN Course c ON s.ID = c.SID;

-- Left Join
SELECT s.Name, c.CName 
FROM Student s 
LEFT JOIN Course c ON s.ID = c.SID;`,
        expectedOutput: "Alice | DBMS\nBob | OS\n\nAlice | DBMS\nBob | OS\nCharlie | NULL",
        vivaQuestions: [
          "What is the difference between INNER JOIN and LEFT JOIN?",
          "Explain the concept of Primary Key and Foreign Key.",
          "What are DDL and DML commands?"
        ],
        troubleshooting: "Syntax errors near JOIN clause often occur due to missing ON conditions or incorrect aliases."
      },
      {
        id: "DB2",
        title: "Database Triggers",
        objective: "Create database triggers to enforce business rules and audit changes automatically.",
        algorithm: "1. Define an audit table.\n2. Create a trigger that fires AFTER INSERT on a target table.\n3. Write the trigger body to insert a log entry into the audit table with timestamps.",
        sourceCode: `-- Database Triggers
CREATE TABLE EmployeeAudit (LogID INT AUTO_INCREMENT PRIMARY KEY, EmpID INT, ActionDate DATETIME);

DELIMITER //
CREATE TRIGGER AfterEmpInsert
AFTER INSERT ON Employee
FOR EACH ROW
BEGIN
  INSERT INTO EmployeeAudit(EmpID, ActionDate) VALUES(NEW.ID, NOW());
END; //
DELIMITER ;`,
        expectedOutput: "A new row is automatically added to EmployeeAudit whenever a record is inserted into the Employee table.",
        vivaQuestions: [
          "What is the NEW keyword in triggers?",
          "Can triggers be used for Data Definition Language (DDL) operations?",
          "What are the advantages of using triggers?"
        ],
        troubleshooting: "If trigger fails to deploy, ensure you changed the DELIMITER in MySQL before writing the trigger block."
      }
    ]
  },
  {
    courseCode: "4CS4-23",
    name: "Network Programming Lab",
    experiments: [
      {
        id: "NP1",
        title: "TCP Client-Server Communication",
        objective: "Develop a basic TCP client-server application using sockets in C.",
        algorithm: "1. Server creates a socket, binds to port, and listens.\n2. Client creates socket and connects to server IP/port.\n3. Server accepts connection.\n4. Client sends a message, server reads and echoes back.\n5. Both close sockets.",
        sourceCode: `// Server Code snippet
int server_fd = socket(AF_INET, SOCK_STREAM, 0);
bind(server_fd, (struct sockaddr*)&address, sizeof(address));
listen(server_fd, 3);
int new_socket = accept(server_fd, (struct sockaddr*)&address, (socklen_t*)&addrlen);
read(new_socket, buffer, 1024);
send(new_socket, "Hello from server", 17, 0);

// Client Code snippet
int sock = socket(AF_INET, SOCK_STREAM, 0);
connect(sock, (struct sockaddr*)&serv_addr, sizeof(serv_addr));
send(sock, "Hello from client", 17, 0);
read(sock, buffer, 1024);`,
        expectedOutput: "Server output: Received Hello from client.\nClient output: Received Hello from server.",
        vivaQuestions: [
          "What is the purpose of the bind() function?",
          "Difference between TCP and UDP sockets?",
          "Explain the socket abstraction in OS."
        ],
        troubleshooting: "If 'Address already in use' error occurs, use SO_REUSEADDR socket option or change the port."
      },
      {
        id: "NP2",
        title: "Bellman-Ford Algorithm Implementation",
        objective: "Implement Bellman-Ford algorithm to find the shortest paths from a source to all vertices in a network.",
        algorithm: "1. Initialize distances to all vertices as infinite and source as 0.\n2. Iterate (V-1) times: for each edge u-v with weight w, if dist[u]+w < dist[v], update dist[v].\n3. Check for negative weight cycles.",
        sourceCode: `// Bellman-Ford C snippet
for (int i = 0; i < V; i++) dist[i] = INT_MAX;
dist[src] = 0;
for (int i = 1; i <= V - 1; i++) {
    for (int j = 0; j < E; j++) {
        int u = graph->edge[j].src;
        int v = graph->edge[j].dest;
        int weight = graph->edge[j].weight;
        if (dist[u] != INT_MAX && dist[u] + weight < dist[v])
            dist[v] = dist[u] + weight;
    }
}`,
        expectedOutput: "Vertex Distance from Source\n0 -> 0\n1 -> -1\n2 -> 2",
        vivaQuestions: [
          "What is a negative weight cycle?",
          "Why do we relax edges V-1 times?",
          "Compare Bellman-Ford with Dijkstra."
        ],
        troubleshooting: "Ensure you check 'dist[u] != INT_MAX' before addition to prevent integer overflow."
      }
    ]
  },
  {
    courseCode: "4CS4-24",
    name: "Linux Shell Programming Lab",
    experiments: [
      {
        id: "LS1",
        title: "Bash Script - Arrays and Loops",
        objective: "Write a bash script to perform basic operations on an array using loops.",
        algorithm: "1. Declare an array of numbers.\n2. Iterate through the array using a for loop.\n3. Calculate the sum of elements.\n4. Find the maximum element.\n5. Print results.",
        sourceCode: `#!/bin/bash
arr=(10 20 30 40 50)
sum=0
max=\${arr[0]}
for i in "\${arr[@]}"
do
  sum=$((sum + i))
  if [[ $i -gt $max ]]; then
    max=$i
  fi
done
echo "Sum is: $sum"
echo "Max is: $max"`,
        expectedOutput: "Sum is: 150\nMax is: 50",
        vivaQuestions: [
          "How do you define an array in bash?",
          "What is the significance of the @ symbol when referencing an array?",
          "How are arithmetic operations performed in bash?"
        ],
        troubleshooting: "If getting syntax errors on comparison, ensure proper spacing around brackets '[[ $i -gt $max ]]'."
      },
      {
        id: "LS2",
        title: "File Operations and Text Processing",
        objective: "Write a shell script to search for a pattern in a file and count its occurrences.",
        algorithm: "1. Accept a filename and pattern as arguments.\n2. Check if file exists.\n3. Use grep to count occurrences.\n4. Display output.",
        sourceCode: `#!/bin/bash
if [ $# -ne 2 ]; then
  echo "Usage: $0 filename pattern"
  exit 1
fi
FILE=$1
PATTERN=$2
if [ -f "$FILE" ]; then
  count=$(grep -c "$PATTERN" "$FILE")
  echo "Pattern '$PATTERN' found $count times."
else
  echo "File does not exist."
fi`,
        expectedOutput: "Pattern 'error' found 5 times.",
        vivaQuestions: [
          "What do $1 and $# represent in shell scripting?",
          "What does the -f flag do in a conditional test?",
          "Explain the use of command substitution."
        ],
        troubleshooting: "Always quote variables like \"$FILE\" to prevent issues with filenames containing spaces."
      }
    ]
  },
  {
    courseCode: "4CS4-25",
    name: "Java Lab",
    experiments: [
      {
        id: "JV1",
        title: "Object-Oriented Programming (OOP) Concepts",
        objective: "Demonstrate inheritance, polymorphism, and encapsulation in Java.",
        algorithm: "1. Create a base class Shape with an abstract method area().\n2. Create subclasses Circle and Rectangle extending Shape.\n3. Override area() in subclasses.\n4. Use a Main class to instantiate objects and display area.",
        sourceCode: `abstract class Shape {
    abstract void area();
}
class Circle extends Shape {
    double radius;
    Circle(double r) { radius = r; }
    void area() {
        System.out.println("Circle Area: " + (Math.PI * radius * radius));
    }
}
class Rectangle extends Shape {
    double length, width;
    Rectangle(double l, double w) { length = l; width = w; }
    void area() {
        System.out.println("Rectangle Area: " + (length * width));
    }
}
public class Main {
    public static void main(String[] args) {
        Shape c = new Circle(5.0);
        c.area();
        Shape r = new Rectangle(4.0, 5.0);
        r.area();
    }
}`,
        expectedOutput: "Circle Area: 78.53981633974483\nRectangle Area: 20.0",
        vivaQuestions: [
          "What is the difference between an abstract class and an interface?",
          "How is method overriding an example of polymorphism?",
          "What is encapsulation?"
        ],
        troubleshooting: "If compilation fails, verify that abstract methods are properly overridden in concrete subclasses."
      },
      {
        id: "JV2",
        title: "Multithreading and Synchronization",
        objective: "Write a Java program to illustrate multithreading concepts and synchronization.",
        algorithm: "1. Create a thread class that increments a shared counter.\n2. Use the synchronized keyword on the method that updates the counter.\n3. Start multiple threads.\n4. Join threads to wait for completion.\n5. Print final counter value.",
        sourceCode: `class Counter {
    int count;
    public synchronized void increment() {
        count++;
    }
}
public class ThreadExample {
    public static void main(String[] args) throws Exception {
        Counter c = new Counter();
        Thread t1 = new Thread(() -> {
            for(int i=0; i<1000; i++) c.increment();
        });
        Thread t2 = new Thread(() -> {
            for(int i=0; i<1000; i++) c.increment();
        });
        t1.start(); t2.start();
        t1.join(); t2.join();
        System.out.println("Final Count: " + c.count);
    }
}`,
        expectedOutput: "Final Count: 2000",
        vivaQuestions: [
          "What happens if we remove the synchronized keyword?",
          "Difference between start() and run() method?",
          "What does the join() method do?"
        ],
        troubleshooting: "If counter is less than expected without 'synchronized', explain race conditions to the user."
      }
    ]
  }
];
