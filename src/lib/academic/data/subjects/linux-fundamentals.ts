// @ts-nocheck
import type { Subject } from "../../types";

export const linuxFundamentals: Subject = {
  id: "linux",
  code: "CS305",
  name: "Linux Fundamentals",
  shortName: "Linux",
  semester: 3,
  credits: 3,
  branches: ["CSE", "IT", "AIML", "DS", "ECE"],
  color: "text-emerald-500",
  description:
    "An in-depth exploration of the Linux operating system, covering system architecture, shell commands, text processing, shell scripting, and system administration.",
  tags: ["core", "scripting", "lab", "cli"],
  hasLab: true,
  unitCount: 5,
  topicCount: 15,
  units: [
    {
      id: "linux-u1",
      number: 1,
      title: "Linux Architecture and Environment",
      weightage: 15,
      outcomes: [
        "Understand the history, open-source philosophy, and architecture of Linux.",
        "Navigate the file system and use basic commands.",
        "Use text editors efficiently in the CLI."
      ],
      chapters: [
        {
          id: "linux-u1-c1",
          title: "Introduction and Architecture",
          topics: [
            {
              id: "linux-u1-c1-t1",
              title: "Linux Architecture, Kernel, and Shell",
              objectives: [
                "Explain the layered architecture of Linux (Hardware, Kernel, Shell, Applications).",
                "Differentiate between various shells (bash, sh, zsh).",
                "Understand the open-source philosophy and GNU project."
              ],
              prerequisites: [],
              difficulty: 1,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Linux Architecture consists of 4 main layers: Hardware, Kernel, Shell, and Utilities/Applications.",
                "Kernel: The core of the OS; manages memory, processes, devices, and system calls.",
                "Shell: The command interpreter that acts as an interface between the user and the kernel. Bash is the default on most systems.",
                "GNU/Linux: Linux is just the kernel; the utilities and compilers were provided by the GNU project.",
                "Open Source: Free to use, modify, and distribute. Governed by licenses like GPL."
              ],
              commonMistakes: [
                "Confusing Linux (the kernel) with a full Linux distribution (Ubuntu, Fedora, which include GNU utilities).",
                "Thinking the shell is the same as the terminal (terminal is the wrapper application, shell is the interpreter inside it)."
              ],
              examTips: [
                "Draw the 4-layer architecture diagram whenever asked about Linux architecture.",
                "Be ready to list at least 3 features of Linux (Multi-user, Multitasking, Security, Portability)."
              ]
            },
            {
              id: "linux-u1-c1-t2",
              title: "Basic Commands and Documentation",
              objectives: [
                "Use basic commands for system info and date/time.",
                "Access built-in manuals and help pages."
              ],
              prerequisites: ["linux-u1-c1-t1"],
              difficulty: 1,
              importance: 3,
              estMinutes: 45,
              notes: [
                "`man <command>`: Displays the manual page for a command. Very detailed.",
                "`<command> --help` or `-h`: Shows quick usage flags.",
                "`date`, `cal`: View system time and calendar.",
                "`whoami`, `who`, `w`: Check current user and logged-in users.",
                "`echo`: Print text to standard output.",
                "`history`: View previously executed commands."
              ],
              commonMistakes: [
                "Forgetting how to exit the `man` page (just press 'q').",
                "Not using tab-completion when typing commands."
              ],
              examTips: [
                "Remember the difference between `who` (who is logged in) and `whoami` (current user ID).",
                "Section 1 of man pages is for user commands, Section 8 is for admin commands."
              ]
            }
          ]
        },
        {
          id: "linux-u1-c2",
          title: "The CLI Environment",
          topics: [
            {
              id: "linux-u1-c2-t1",
              title: "Directory Navigation and File Management Basics",
              objectives: [
                "Navigate the directory tree using absolute and relative paths.",
                "Create, copy, move, and remove files and directories."
              ],
              prerequisites: ["linux-u1-c1-t2"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "`pwd`: Print Working Directory.",
                "`cd`: Change directory. `cd ~` goes to home, `cd -` goes to previous, `cd ..` goes up one level.",
                "`ls`: List directory contents. `ls -l` (long format), `ls -a` (all, including hidden).",
                "`mkdir` / `rmdir`: Create/remove directories. Use `mkdir -p` to create parent directories.",
                "`cp`: Copy files. `cp -r` for directories.",
                "`mv`: Move or rename files.",
                "`rm`: Remove files. `rm -r` for directories. `rm -f` forces removal."
              ],
              commonMistakes: [
                "Using `rm` instead of `rm -r` to delete directories and getting an error.",
                "Confusing absolute paths (starting with `/`) and relative paths (starting from current directory)."
              ],
              examTips: [
                "Be explicit about `-r` flags when writing command sequences for directory operations in exams.",
                "Hidden files in Linux start with a dot (`.`)."
              ]
            },
            {
              id: "linux-u1-c2-t2",
              title: "Text Editors: Vi and Nano",
              objectives: [
                "Understand vi modes (Command, Insert, ex/Last Line).",
                "Perform basic editing, saving, and exiting in vi."
              ],
              prerequisites: [],
              difficulty: 3,
              importance: 4,
              estMinutes: 60,
              notes: [
                "vi has 3 main modes: Command mode (default, for navigation/deletion), Insert mode (for typing text, entered via `i`, `a`, `o`), and Last Line / ex mode (for saving/quitting, entered via `:`).",
                "Switch to command mode by pressing `Esc`.",
                "Basic commands: `:wq` (save and quit), `:q!` (quit without saving), `dd` (delete line), `yy` (yank/copy line), `p` (paste).",
                "nano is simpler, modeless, and relies on Ctrl key shortcuts (e.g., Ctrl+O to save, Ctrl+X to exit)."
              ],
              commonMistakes: [
                "Trying to type text while still in command mode in vi, accidentally deleting or messing up the file.",
                "Forgetting to press `Esc` before trying to type `:wq`."
              ],
              examTips: [
                "vi modes and transitions are frequently asked. Draw a simple state machine: Command <--(Esc/i)--> Insert, Command <--(Esc/:)--> Last Line.",
                "Know at least 5 command-mode shortcuts (dd, yy, p, u, x)."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "linux-u2",
      number: 2,
      title: "File System and Permissions",
      weightage: 20,
      outcomes: [
        "Explain the Linux File Hierarchy Standard (FHS).",
        "Manage file ownership and permissions effectively.",
        "Create and distinguish between hard and soft links."
      ],
      chapters: [
        {
          id: "linux-u2-c1",
          title: "File System Structure and Links",
          topics: [
            {
              id: "linux-u2-c1-t1",
              title: "File Hierarchy Standard (FHS) and File Types",
              objectives: [
                "Identify the purpose of standard directories (/etc, /bin, /var, /home, /dev).",
                "Identify Linux file types (regular, directory, block, character, link, socket, pipe)."
              ],
              prerequisites: ["linux-u1-c2-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 50,
              notes: [
                "In Linux, everything is a file.",
                "`/bin`: Essential user binaries; `/sbin`: System administration binaries.",
                "`/etc`: Configuration files.",
                "`/var`: Variable data (logs, spools).",
                "`/dev`: Device files.",
                "`/tmp`: Temporary files.",
                "File types shown in `ls -l` first char: `-` (regular), `d` (directory), `l` (symlink), `b` (block device), `c` (char device), `s` (socket), `p` (pipe)."
              ],
              commonMistakes: [
                "Thinking executable files must have extensions like `.exe`. In Linux, executability is determined by permissions, not extensions."
              ],
              examTips: [
                "Match the directory to its purpose (e.g., configurations go in /etc).",
                "Remember the phrase 'Everything is a file' as the fundamental UNIX philosophy."
              ]
            },
            {
              id: "linux-u2-c1-t2",
              title: "Hard Links and Soft (Symbolic) Links",
              objectives: [
                "Create hard and soft links using `ln`.",
                "Explain how inodes relate to links and the differences between hard and soft links."
              ],
              prerequisites: ["linux-u2-c1-t1"],
              difficulty: 4,
              importance: 5,
              estMinutes: 60,
              notes: [
                "An inode is a data structure storing file metadata (permissions, blocks, timestamps) but NOT the file name or data.",
                "Hard link (`ln target linkname`): Multiple filenames pointing to the SAME inode. Cannot cross file systems, cannot link directories.",
                "Soft/Symbolic link (`ln -s target linkname`): A special file containing the PATH to the target. Has its own inode. Can cross file systems, can link directories.",
                "Deleting a target file breaks a soft link (dangling link) but leaves a hard link's data intact (until link count hits 0)."
              ],
              commonMistakes: [
                "Thinking a hard link is a copy. It's not; it's just another name for the exact same physical data blocks.",
                "Forgetting the `-s` flag and accidentally creating a hard link when a symlink is intended."
              ],
              examTips: [
                "The comparison table between Hard and Soft links is a guaranteed 5-mark question. Note down inode sharing, cross-partition capability, directory linking, and deletion behaviour."
              ]
            }
          ]
        },
        {
          id: "linux-u2-c2",
          title: "Security and Permissions",
          topics: [
            {
              id: "linux-u2-c2-t1",
              title: "Users, Groups, and the Permission Model",
              objectives: [
                "Read the `ls -l` output to determine read (r), write (w), and execute (x) permissions.",
                "Understand User (u), Group (g), and Others (o) boundaries."
              ],
              prerequisites: ["linux-u2-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 50,
              notes: [
                "Permissions are grouped into three sets of three: user(owner), group, others (ugo).",
                "r = read (4), w = write (2), x = execute (1).",
                "For files: r = read content, w = modify content, x = run as program.",
                "For directories: r = list contents (ls), w = create/delete files inside (if x is also present), x = enter directory (cd) and access files inside.",
                "Superuser (root) bypasses all permission checks."
              ],
              commonMistakes: [
                "Thinking write permission on a file allows you to delete it. File deletion requires write permission on the PARENT DIRECTORY, not the file itself."
              ],
              examTips: [
                "Directory permissions are tricky. Emphasize that 'x' is required to do anything meaningful in a directory."
              ]
            },
            {
              id: "linux-u2-c2-t2",
              title: "Modifying Permissions (chmod, chown, umask)",
              objectives: [
                "Use `chmod` with symbolic and absolute (octal) modes.",
                "Use `chown` and `chgrp` to change ownership.",
                "Calculate default permissions using `umask`."
              ],
              prerequisites: ["linux-u2-c2-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 70,
              notes: [
                "`chmod`: Change mode. Octal method uses numbers (e.g., `chmod 755 file` gives rwxr-xr-x). Symbolic method uses letters (e.g., `chmod u+x,go-w file`).",
                "`chown user:group file`: Changes owner and group.",
                "`umask`: Determines default permissions by SUBTRACTING from base permissions. Base for files is 666, directories 777.",
                "If umask is 022, default file = 666 - 022 = 644 (rw-r--r--). Default dir = 777 - 022 = 755 (rwxr-xr-x)."
              ],
              commonMistakes: [
                "Calculating umask as standard subtraction instead of masking (bitwise AND NOT). E.g., 666 - 033 isn't 633, it's 644 because odd numbers drop execute bits which files never have by default.",
                "Trying to use `chown` as a regular user; it usually requires root privileges."
              ],
              examTips: [
                "Octal permission problems are common. Memorize: 7=rwx, 6=rw-, 5=r-x, 4=r--, 0=---.",
                "Always show the subtraction from 666 (file) and 777 (dir) when calculating umask defaults."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "linux-u3",
      number: 3,
      title: "Text Processing, Filters, and Redirection",
      weightage: 20,
      outcomes: [
        "Redirect I/O and construct pipelines.",
        "Use simple and advanced text filters (grep, sed, awk).",
        "Use regular expressions for pattern matching."
      ],
      chapters: [
        {
          id: "linux-u3-c1",
          title: "I/O Redirection and Basic Filters",
          topics: [
            {
              id: "linux-u3-c1-t1",
              title: "Standard I/O, Redirection, and Piping",
              objectives: [
                "Understand stdin (0), stdout (1), and stderr (2).",
                "Use `>`, `>>`, `<`, `2>`, and `&>` to redirect streams.",
                "Chain commands using the pipe `|`."
              ],
              prerequisites: ["linux-u1-c2-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 60,
              notes: [
                "Linux processes have 3 default file descriptors: 0 (stdin), 1 (stdout), 2 (stderr).",
                "`>` overwrites, `>>` appends stdout to a file.",
                "`2>` redirects stderr. `2>&1` or `&>` redirects both stdout and stderr.",
                "`<` redirects stdin from a file.",
                "`|` (pipe) connects stdout of one command directly to stdin of the next, avoiding temporary files.",
                "`tee`: reads from stdin and writes to both stdout and a file simultaneously."
              ],
              commonMistakes: [
                "Using `>` instead of `>>` and accidentally destroying the contents of an existing log file.",
                "Piping a command into something that doesn't read from stdin (like `cp` without `xargs`)."
              ],
              examTips: [
                "The concept of linking small, single-purpose utilities via pipes is central to the Unix philosophy. Mention this when explaining pipes.",
                "Questions often ask to suppress errors: use `command 2> /dev/null`."
              ]
            },
            {
              id: "linux-u3-c1-t2",
              title: "Basic Text Filters (head, tail, cut, tr, sort, uniq)",
              objectives: [
                "Extract specific lines or columns using head, tail, and cut.",
                "Translate or delete characters using tr.",
                "Sort data and remove duplicates."
              ],
              prerequisites: ["linux-u3-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 70,
              notes: [
                "`head -n 5` / `tail -n 5`: First/last 5 lines. `tail -f` follows growing files (logs).",
                "`cut -d':' -f1 /etc/passwd`: Cuts out the first field using ':' as delimiter (extracts usernames).",
                "`tr 'a-z' 'A-Z' < file`: Translates lowercase to uppercase. `tr -d ' '`: Deletes spaces.",
                "`sort`: Sorts lines alphabetically. `-n` for numeric, `-r` for reverse.",
                "`uniq`: Removes ADJACENT duplicate lines. Usually requires `sort` first (`sort file | uniq`). `-c` counts occurrences."
              ],
              commonMistakes: [
                "Using `uniq` without sorting first — it only compares consecutive lines.",
                "Forgetting the `-d` delimiter flag in `cut` and getting no output change."
              ],
              examTips: [
                "Combine them in pipelines for exams: e.g., 'Find top 3 most logged-in users' -> `who | cut -d' ' -f1 | sort | uniq -c | sort -nr | head -n 3`."
              ]
            }
          ]
        },
        {
          id: "linux-u3-c2",
          title: "Advanced Text Processing (grep, sed, awk)",
          topics: [
            {
              id: "linux-u3-c2-t1",
              title: "Regular Expressions and grep",
              objectives: [
                "Write basic regular expressions (^, $, ., *, []).",
                "Search text using `grep`, `egrep` (grep -E)."
              ],
              prerequisites: ["linux-u3-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 60,
              notes: [
                "`grep` globally searches for a regular expression and prints matching lines.",
                "Regex basics: `^` (start of line), `$` (end of line), `.` (any single char), `*` (zero or more of preceding char), `[abc]` (any of a,b,c).",
                "Flags: `-i` (ignore case), `-v` (invert match), `-n` (line numbers), `-r` (recursive), `-c` (count).",
                "`grep '^root' /etc/passwd` finds lines starting with 'root'."
              ],
              commonMistakes: [
                "Confusing file globbing (`*.txt` meaning all txt files) with regex (`.*` meaning any characters in a file)."
              ],
              examTips: [
                "Regex questions are guaranteed. Memorize anchors (`^`, `$`) as they solve 90% of basic matching tasks."
              ]
            },
            {
              id: "linux-u3-c2-t2",
              title: "Stream Editor (sed) and Pattern Scanning (awk)",
              objectives: [
                "Perform string substitution using `sed`.",
                "Use `awk` for advanced field processing and reporting."
              ],
              prerequisites: ["linux-u3-c2-t1"],
              difficulty: 4,
              importance: 4,
              estMinutes: 80,
              notes: [
                "`sed` operates on streams. Most common use: substitution `sed 's/old/new/g' file` (replaces all occurrences globally).",
                "`sed -i` edits the file in-place.",
                "`awk` is a full programming language for text processing. Operates on records (lines) and fields (columns).",
                "awk syntax: `awk 'pattern {action}' file`.",
                "`awk -F':' '{print $1, $NF}' /etc/passwd`: Sets delimiter to ':', prints field 1 and last field."
              ],
              commonMistakes: [
                "Forgetting the `g` flag in `sed s/old/new/` and wondering why only the first occurrence on each line changed.",
                "Using zero-indexed fields in awk. Fields start at `$1`; `$0` is the entire line."
              ],
              examTips: [
                "For exams, `awk '{print $n}'` is your best friend for column extraction, easier than `cut` because awk handles multiple spaces natively."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "linux-u4",
      number: 4,
      title: "Shell Scripting",
      weightage: 25,
      outcomes: [
        "Write bash scripts to automate repetitive tasks.",
        "Use variables, command substitution, and positional parameters.",
        "Implement conditionals and loops in bash."
      ],
      chapters: [
        {
          id: "linux-u4-c1",
          title: "Bash Scripting Basics",
          topics: [
            {
              id: "linux-u4-c1-t1",
              title: "Variables, Positional Parameters, and Shebang",
              objectives: [
                "Create a script with a shebang and execute it.",
                "Define variables, use command substitution, and read input.",
                "Use $1, $2, $#, $? special variables."
              ],
              prerequisites: ["linux-u3-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 60,
              notes: [
                "Shebang `#!/bin/bash` at line 1 tells the OS which interpreter to use.",
                "To execute, must add execute permission: `chmod +x script.sh` then `./script.sh`.",
                "Variables: `VAR=\"value\"` (No spaces around =). Access via `$VAR`.",
                "Command substitution: storing command output via `VAR=$(date)` or `VAR=\\`date\\``.",
                "Positional parameters: `$1`, `$2` are arguments. `$0` is script name. `$#` is number of args. `$?` is exit status of last command (0 means success)."
              ],
              commonMistakes: [
                "Putting spaces around the equals sign: `VAR = \"value\"` throws a command not found error.",
                "Forgetting `./` when running a script in the current directory."
              ],
              examTips: [
                "Always start written scripts in exams with `#!/bin/bash` for completeness.",
                "Remember that `$?` is the key to checking if a previous command succeeded (useful for error handling)."
              ]
            },
            {
              id: "linux-u4-c1-t2",
              title: "Conditionals, Test Operations, and Loops",
              objectives: [
                "Use `if-then-else` and `case` statements.",
                "Evaluate file, string, and integer conditions.",
                "Use `for`, `while`, and `until` loops."
              ],
              prerequisites: ["linux-u4-c1-t1"],
              difficulty: 3,
              importance: 5,
              estMinutes: 90,
              notes: [
                "If syntax: `if [ condition ]; then ... elif [ cond ]; then ... else ... fi`.",
                "Notice spaces inside brackets `[ condition ]` are mandatory.",
                "Tests: Integer (`-eq`, `-ne`, `-gt`, `-lt`), String (`=`, `!=`, `-z` for empty), File (`-e` exists, `-f` is file, `-d` is directory).",
                "For loop: `for i in {1..5}; do ... done` or `for file in *.txt; do ... done`.",
                "While loop: `while [ condition ]; do ... done`.",
                "Math operations need syntax like `$(( 5 + 3 ))` or `expr 5 + 3`."
              ],
              commonMistakes: [
                "Missing spaces inside `[ ]`. `[1 -eq 1]` fails, `[ 1 -eq 1 ]` works.",
                "Using `<` or `>` for integer comparison instead of `-lt` / `-gt`."
              ],
              examTips: [
                "Practice writing a script that checks if a file exists, and if not, creates it. This hits conditionals, file tests, and basic commands.",
                "A `for` loop iterating over arguments `for arg in \"$@\"` is a common script pattern."
              ]
            }
          ]
        }
      ]
    },
    {
      id: "linux-u5",
      number: 5,
      title: "Process Management and System Administration",
      weightage: 20,
      outcomes: [
        "Monitor, manage, and schedule processes.",
        "Perform basic system administration tasks.",
        "Manage software packages and archives."
      ],
      chapters: [
        {
          id: "linux-u5-c1",
          title: "Process Control and Scheduling",
          topics: [
            {
              id: "linux-u5-c1-t1",
              title: "Process Management (ps, top, kill, nice)",
              objectives: [
                "View running processes using `ps` and `top`.",
                "Send signals to processes using `kill`.",
                "Adjust process priorities using `nice` and `renice`.",
                "Manage foreground and background jobs."
              ],
              prerequisites: ["linux-u1-c2-t1"],
              difficulty: 2,
              importance: 5,
              estMinutes: 70,
              notes: [
                "A process is an executing program. Every process has a PID (Process ID) and PPID (Parent PID). init/systemd is PID 1.",
                "`ps`: Snapshot of processes. `ps aux` or `ps -ef` shows all processes.",
                "`top`, `htop`: Real-time, interactive process monitors.",
                "`kill PID`: Sends SIGTERM (15) to politely ask process to terminate. `kill -9 PID` sends SIGKILL for forced termination.",
                "Job control: append `&` to a command to run in background. `jobs` lists them. `fg %1` brings to foreground, `bg` resumes in background. `Ctrl+Z` suspends.",
                "`nice -n 10 cmd`: Starts command with lower priority. Niceness ranges from -20 (highest priority, root only) to 19 (lowest)."
              ],
              commonMistakes: [
                "Typing `Ctrl+C` to try and background a task. `Ctrl+C` sends SIGINT (kills it). `Ctrl+Z` sends SIGTSTP (suspends it) allowing it to be backgrounded with `bg`."
              ],
              examTips: [
                "Know the difference between SIGTERM (15, catchable) and SIGKILL (9, uncatchable).",
                "Explain how `top` differs from `ps` (real-time vs snapshot)."
              ]
            },
            {
              id: "linux-u5-c1-t2",
              title: "Task Scheduling with Cron and At",
              objectives: [
                "Schedule one-time tasks using `at`.",
                "Schedule recurring tasks using `crontab`."
              ],
              prerequisites: ["linux-u4-c1-t1"],
              difficulty: 2,
              importance: 4,
              estMinutes: 45,
              notes: [
                "`at time`: Schedules a job to run once at a specific time (e.g., `at now + 1 hour`).",
                "`cron`: Daemon for executing scheduled commands.",
                "`crontab -e`: Edits the user's cron file.",
                "Cron format: `Minute Hour DayOfMonth Month DayOfWeek Command`. (5 asterisks).",
                "`* * * * * command` runs every minute.",
                "`0 12 * * 1-5 script.sh` runs at noon on weekdays."
              ],
              commonMistakes: [
                "Assuming cron jobs run in the same environment as your interactive shell. Cron has a very restricted PATH; always use absolute paths in scripts."
              ],
              examTips: [
                "Memorize the 5 fields of cron. You will likely have to write a cron expression from a description.",
                "Field order mnemonic: 'Min, Hr, Dom, Mon, Dow'"
              ]
            }
          ]
        },
        {
          id: "linux-u5-c2",
          title: "System Administration Basics",
          topics: [
            {
              id: "linux-u5-c2-t1",
              title: "Archiving, Compression, and Package Management",
              objectives: [
                "Archive files using `tar`.",
                "Compress files using `gzip`, `bzip2`, `xz`.",
                "Understand package management concepts (APT, RPM)."
              ],
              prerequisites: ["linux-u2-c1-t1"],
              difficulty: 2,
              importance: 3,
              estMinutes: 60,
              notes: [
                "`tar` (Tape Archive) bundles multiple files into one `.tar` file. Does not compress by default.",
                "Common tar flags: `-c` (create), `-x` (extract), `-v` (verbose), `-f` (file).",
                "Compression flags for tar: `-z` (gzip, .tar.gz), `-j` (bzip2, .tar.bz2), `-J` (xz, .tar.xz).",
                "To extract: `tar -xzvf archive.tar.gz`.",
                "Package Managers: handle installing, updating, and removing software along with dependencies. Debian/Ubuntu uses `apt` (dpkg), RHEL/Fedora uses `dnf`/`yum` (rpm).",
                "Commands: `apt update` (refreshes lists), `apt upgrade` (installs updates), `apt install pkg`."
              ],
              commonMistakes: [
                "Thinking `tar` compresses files automatically. It only bundles them unless `-z` or `-j` is supplied.",
                "Forgetting the `-f` flag must be the LAST flag before the filename (e.g., `tar -cvf file.tar` is correct, `tar -cfv file.tar` is wrong)."
              ],
              examTips: [
                "Always remember `-cvf` for creating, and `-xvf` for extracting archives.",
                "Mention dependency resolution as the primary benefit of high-level package managers like `apt` over low-level ones like `dpkg`."
              ]
            }
          ]
        }
      ]
    }
  ],
  formulas: [],
  codeSnippets: [
    {
      id: "linux-snip-1",
      title: "Basic Bash For-Loop",
      language: "bash",
      code: `#!/bin/bash\n# Iterate over numbers\nfor i in {1..5}; do\n  echo "Welcome $i times"\ndone\n\n# Iterate over files\nfor file in *.txt; do\n  mv "$file" "\${file%.txt}.bak"\ndone`,
      explanation: "Shows two common for-loop patterns: iterating over a sequence of numbers, and iterating over files in a directory to perform a bulk rename operation.",
      topicId: "linux-u4-c1-t2"
    },
    {
      id: "linux-u4-snip-2",
      title: "File Testing and Conditional",
      language: "bash",
      code: `#!/bin/bash\nFILE="/etc/hosts"\nif [ -f "$FILE" ]; then\n    echo "$FILE exists and is a regular file."\nelse\n    echo "$FILE does not exist."\nfi`,
      explanation: "A standard if-statement checking for file existence using the `-f` test operator. Notice the spaces inside the brackets.",
      topicId: "linux-u4-c1-t2"
    },
    {
      id: "linux-u3-snip-3",
      title: "Awk Column Extraction",
      language: "bash",
      code: "awk -F':' '{print $1, $3}' /etc/passwd",
      explanation: "Sets the field separator to a colon, then prints the 1st (username) and 3rd (User ID) fields from the /etc/passwd file.",
      topicId: "linux-u3-c2-t2"
    },
    {
       id: "linux-u3-snip-4",
       title: "Sed Substitution",
       language: "bash",
       code: "sed 's/foo/bar/g' input.txt > output.txt",
       explanation: "Reads input.txt, substitutes all occurrences of 'foo' with 'bar' globally on every line, and writes to output.txt.",
       topicId: "linux-u3-c2-t2"
    }
  ],
  pyqs: [
    {
      id: "linux-pyq-1",
      question: "Explain the architecture of the Linux operating system with a neat diagram.",
      years: [2021, 2022, 2023],
      marks: 7,
      unitNumber: 1,
      topicId: "linux-u1-c1-t1",
      important: true,
      hint: "Draw Hardware -> Kernel -> Shell -> Applications. Briefly explain the role of each layer."
    },
    {
      id: "linux-pyq-2",
      question: "Differentiate between hard links and soft links in Linux.",
      years: [2020, 2022],
      marks: 5,
      unitNumber: 2,
      topicId: "linux-u2-c1-t2",
      important: true,
      hint: "Compare based on inode sharing, cross-partition capability, linking to directories, and behavior when the source is deleted."
    },
    {
      id: "linux-pyq-3",
      question: "Explain the absolute and symbolic modes of changing file permissions using the `chmod` command with examples.",
      years: [2021, 2023],
      marks: 7,
      unitNumber: 2,
      topicId: "linux-u2-c2-t2",
      important: true,
      hint: "Octal mode: chmod 755 file. Symbolic mode: chmod u+x,g-w file. Explain the calculation of octal values (r=4, w=2, x=1)."
    },
    {
      id: "linux-pyq-4",
      question: "Write a shell script to find the factorial of a given number.",
      years: [2019, 2021, 2023],
      marks: 10,
      unitNumber: 4,
      topicId: "linux-u4-c1-t2",
      important: true,
      hint: "Use a while loop. read num; fact=1; while [ $num -gt 1 ]; do fact=$((fact * num)); num=$((num - 1)); done"
    },
    {
      id: "linux-pyq-5",
      question: "What are pipes and filters in Linux? Explain `grep` and `sort` commands with various options.",
      years: [2020, 2022],
      marks: 7,
      unitNumber: 3,
      topicId: "linux-u3-c1-t2",
      important: true,
      hint: "Explain | symbol. Provide examples of grep (-i, -v, -c) and sort (-r, -n)."
    }
  ],
  quizBank: [
    {
      id: "linux-q1",
      question: "Which of the following commands is used to view the manual pages of a command?",
      options: ["help", "info", "man", "doc"],
      answerIndex: 2,
      explanation: "The 'man' command is the primary and standard tool to view detailed system documentation and manual pages.",
      topicId: "linux-u1-c1-t2",
      difficulty: 1
    },
    {
      id: "linux-q2",
      question: "What does the command `cd ~` do?",
      options: ["Changes to the root directory", "Changes to the previous directory", "Changes to the user's home directory", "Displays the current directory"],
      answerIndex: 2,
      explanation: "The tilde (~) character is a shell expansion that evaluates to the current user's home directory path (e.g., /home/user).",
      topicId: "linux-u1-c2-t1",
      difficulty: 1
    },
    {
      id: "linux-q3",
      question: "If a file has permissions `rwxr-xr--`, what is its octal equivalent?",
      options: ["744", "754", "774", "755"],
      answerIndex: 1,
      explanation: "rwx = 4+2+1 = 7. r-x = 4+0+1 = 5. r-- = 4+0+0 = 4. Therefore, 754.",
      topicId: "linux-u2-c2-t1",
      difficulty: 2
    },
    {
      id: "linux-q4",
      question: "Which file contains the default cron jobs scheduled for a user?",
      options: ["/etc/crontab", "User specific spool files in /var/spool/cron", "/etc/cron.d", "~/.cronrc"],
      answerIndex: 1,
      explanation: "User crontabs are stored in a spool area, typically /var/spool/cron/crontabs or similar, managed via `crontab -e`.",
      topicId: "linux-u5-c1-t2",
      difficulty: 3
    },
    {
      id: "linux-q5",
      question: "In bash, what does the special variable `$?` hold?",
      options: ["The process ID of the last background command", "The exit status of the last executed command", "The name of the shell script", "The number of arguments passed"],
      answerIndex: 1,
      explanation: "$? holds the exit status (return code) of the most recently executed command. 0 usually means success, non-zero indicates an error.",
      topicId: "linux-u4-c1-t1",
      difficulty: 2
    }
  ],
  flashcards: [
    {
      id: "linux-fc-1",
      front: "What is the Linux Kernel?",
      back: "The core component of the OS that manages CPU, memory, devices, and acts as a bridge between applications and hardware.",
      topicId: "linux-u1-c1-t1"
    },
    {
      id: "linux-fc-2",
      front: "What is an inode?",
      back: "A data structure on a filesystem that stores metadata about a file (permissions, owner, block locations), but NOT its name or data.",
      topicId: "linux-u2-c1-t2"
    },
    {
      id: "linux-fc-3",
      front: "Octal permission 644 means?",
      back: "User has read/write, Group has read, Others have read (rw-r--r--). Typical default for files.",
      topicId: "linux-u2-c2-t2"
    },
    {
      id: "linux-fc-4",
      front: "What does `grep -v` do?",
      back: "Inverts the match. It prints lines that DO NOT match the pattern.",
      topicId: "linux-u3-c2-t1"
    },
    {
      id: "linux-fc-5",
      front: "What signal does `kill -9` send?",
      back: "SIGKILL. It forces the kernel to terminate the process immediately; the process cannot catch or ignore it.",
      topicId: "linux-u5-c1-t1"
    }
  ],
  labs: [
    {
      id: "linux-lab-1",
      title: "File System Navigation and Manipulation",
      objective: "Familiarize with the Linux directory structure and basic file operations.",
      tasks: [
        "Create a directory tree `labs/lab1/data` using a single command.",
        "Create three empty text files inside the data directory.",
        "Copy all text files to a new directory called `backup`.",
        "Rename one file and delete the original data directory."
      ],
      difficulty: 1,
      estMinutes: 30,
      vivaFollowUps: [
        "What flag did you use with mkdir to create the nested directories?",
        "Why did rm on the directory fail if you didn't use -r?"
      ]
    },
    {
      id: "linux-lab-2",
      title: "Permissions and Ownership",
      objective: "Understand and modify file access rights.",
      tasks: [
        "Create a file named 'secret.txt' and change its permissions so only the owner can read it.",
        "Create a directory 'shared' with permissions such that anyone can read and enter, but only the owner can create files.",
        "Determine the umask of your system and explain how it affects default creation."
      ],
      difficulty: 2,
      estMinutes: 40,
      vivaFollowUps: [
        "What is the octal equivalent of the permissions you set on secret.txt?",
        "If a directory lacks execute (x) permission, can you `ls` its contents?"
      ]
    },
    {
      id: "linux-lab-3",
      title: "Bash Scripting Basics",
      objective: "Write a script utilizing variables, arguments, and loops.",
      tasks: [
        "Write a script `greet.sh` that takes a name as a positional argument and prints a greeting.",
        "Modify the script to check if an argument was provided. If not, print an error message and exit.",
        "Write a script that loops through numbers 1 to 10 and prints only the even numbers."
      ],
      difficulty: 3,
      estMinutes: 60,
      vivaFollowUps: [
        "How do you check the number of arguments passed to a script?",
        "What happens if you forget to give execute permission to the script?"
      ]
    }
  ],
  viva: [
    {
      id: "linux-viva-1",
      question: "What is the difference between a shell and a terminal?",
      answer: "A terminal is simply a text-based interface or wrapper application (like GNOME Terminal) that takes user input and displays output. The shell (like Bash) is the actual program running inside the terminal that interprets those commands and interacts with the kernel."
    },
    {
      id: "linux-viva-2",
      question: "Why can't you create a hard link to a directory?",
      answer: "Creating hard links to directories is disabled in most modern Linux file systems to prevent loops in the file system tree, which would confuse filesystem traversal tools like `find` and `fsck`."
    },
    {
      id: "linux-viva-3",
      question: "What does `2>&1` mean in bash?",
      answer: "It redirects standard error (file descriptor 2) to the same place as standard output (file descriptor 1). This is commonly used to log both normal output and errors to the same file."
    }
  ],
  roadmap: [
    "linux-u1-c1-t1",
    "linux-u1-c1-t2",
    "linux-u1-c2-t1",
    "linux-u1-c2-t2",
    "linux-u2-c1-t1",
    "linux-u2-c1-t2",
    "linux-u2-c2-t1",
    "linux-u2-c2-t2",
    "linux-u3-c1-t1",
    "linux-u3-c1-t2",
    "linux-u3-c2-t1",
    "linux-u3-c2-t2",
    "linux-u4-c1-t1",
    "linux-u4-c1-t2",
    "linux-u5-c1-t1",
    "linux-u5-c1-t2",
    "linux-u5-c2-t1"
  ]
};
