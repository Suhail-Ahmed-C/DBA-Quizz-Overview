/**
 * ════════════════════════════════════════
 * DBA LEARNING & ASSESSMENT PORTAL
 * script.js — Modular Vanilla JavaScript
 * ════════════════════════════════════════
 */

"use strict";

/* ════════════════════════════════════════
   DATA: DBA OVERVIEW TOPICS (Section 1)
   Source: Lecture 1, 1B, 2
════════════════════════════════════════ */
const overviewTopics = [
  {
    id: "intro-dba",
    icon: "bi-database",
    title: "Introduction to DBA",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "A Database Administrator (DBA) manages and maintains database systems.",
      "Core responsibilities: security, performance, backup, user access, and schema management.",
      "DBA ensures data availability, integrity, and reliability 24/7.",
      "Works closely with developers, network admins, and business analysts."
    ]
  },
  {
    id: "dba-roles",
    icon: "bi-person-gear",
    title: "Role & Responsibilities of DBA",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "Installing & configuring DBMS software (e.g., Oracle 21c).",
      "Creating and managing users, roles, and privileges.",
      "Performance monitoring, query tuning, and index management.",
      "Regular backups, recovery planning, and disaster management."
    ]
  },
  {
    id: "db-architecture",
    icon: "bi-diagram-3",
    title: "Database Architecture",
    source: "lec",
    sourceLabel: "Lecture 1B",
    exam: true,
    bullets: [
      "Oracle uses a 3-tier architecture: Client → Listener → Instance → Database.",
      "Instance = Memory (SGA/PGA) + Background Processes (DBWR, LGWR, SMON, PMON).",
      "SGA (System Global Area) is shared memory used by all Oracle processes.",
      "PGA (Program Global Area) is private memory per user session."
    ]
  },
  {
    id: "types-dba",
    icon: "bi-people-fill",
    title: "Types of DBAs",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: false,
    bullets: [
      "Administrative DBA: Focuses on installation, configuration, tuning, backup.",
      "Development DBA: Writes stored procedures, triggers, schema design.",
      "Data Warehouse DBA: Manages OLAP, ETL processes, big data pipelines.",
      "Cloud DBA: Manages databases on AWS RDS, Azure SQL, Google Cloud SQL."
    ]
  },
  {
    id: "dbms-vs-rdbms",
    icon: "bi-table",
    title: "DBMS vs RDBMS",
    source: "lec",
    sourceLabel: "Lecture 1B",
    exam: true,
    bullets: [
      "DBMS stores data as files; RDBMS stores data in structured tables with relationships.",
      "RDBMS enforces ACID properties, foreign keys, and normalization.",
      "Examples of DBMS: XML DB, IMS. RDBMS: Oracle, MySQL, PostgreSQL, SQL Server.",
      "RDBMS supports SQL — Structured Query Language for data manipulation."
    ]
  },
  {
    id: "db-users",
    icon: "bi-person-circle",
    title: "Database Users",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: false,
    bullets: [
      "End Users: Access data via application forms or reports.",
      "Application Programmers: Write programs that use the database.",
      "Database Administrator (DBA): Has full control over the database system.",
      "System Analysts: Define requirements; Database Designers create schemas."
    ]
  },
  {
    id: "data-models",
    icon: "bi-bezier2",
    title: "Data Models",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "Relational Model: Data in tables (rows & columns); most widely used.",
      "Object-Oriented Model: Data as objects with attributes and methods.",
      "Object-Relational Model: Hybrid — tables with OO features (Oracle 21c).",
      "Hierarchical & Network Models: Older models; tree/graph structures."
    ]
  },
  {
    id: "schema-instance",
    icon: "bi-layout-three-columns",
    title: "Schema & Instance",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "Schema: The structure/blueprint of the database (table definitions, constraints).",
      "Instance: The actual data stored in the database at a particular moment.",
      "Schema rarely changes; Instance changes frequently with DML operations.",
      "In Oracle: a Schema = all objects owned by a specific database user."
    ]
  },
  {
    id: "three-level",
    icon: "bi-layers",
    title: "Three-Level Architecture",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "External Level (View): What users see — customized views of the data.",
      "Conceptual Level (Logical): Overall structure — all entities and relationships.",
      "Internal Level (Physical): How data is physically stored on disk.",
      "This separation provides data independence (logical & physical)."
    ]
  },
  {
    id: "db-security",
    icon: "bi-shield-lock-fill",
    title: "Database Security Basics",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "Authentication: Verifying user identity before granting access.",
      "Authorization: Controlling what actions a user can perform (GRANT/REVOKE).",
      "Oracle roles: DBA, CONNECT, RESOURCE simplify privilege management.",
      "Auditing: Tracking user activity using Oracle Audit Trail."
    ]
  },
  {
    id: "backup-recovery",
    icon: "bi-cloud-arrow-up-fill",
    title: "Backup & Recovery Concepts",
    source: "lec",
    sourceLabel: "Lecture 2",
    exam: true,
    bullets: [
      "Physical Backup: Copy of actual database files (datafiles, redo logs, control files).",
      "Logical Backup: Export of data using tools like Oracle Data Pump (expdp/impdp).",
      "Full Backup: All data; Incremental: only changed blocks since last backup.",
      "Recovery uses archived redo logs to restore database to a specific point in time."
    ]
  },
  {
    id: "transactions",
    icon: "bi-arrow-left-right",
    title: "Transactions",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "A transaction is a logical unit of work containing one or more SQL statements.",
      "Begins with the first DML; ends with COMMIT (save) or ROLLBACK (undo).",
      "In Oracle: implicit COMMIT after DDL, but DML requires explicit COMMIT.",
      "SAVEPOINT allows partial rollback within a transaction."
    ]
  },
  {
    id: "acid",
    icon: "bi-check-circle-fill",
    title: "ACID Properties",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "Atomicity: All operations succeed or all are rolled back — no partial updates.",
      "Consistency: Database moves from one valid state to another valid state.",
      "Isolation: Concurrent transactions do not interfere with each other.",
      "Durability: Committed transactions are permanently saved even after a crash."
    ]
  },
  {
    id: "concurrency",
    icon: "bi-arrow-repeat",
    title: "Concurrency Control",
    source: "lec",
    sourceLabel: "Lecture 2",
    exam: true,
    bullets: [
      "Manages simultaneous database operations to prevent data inconsistency.",
      "Locking: Shared locks (read) and Exclusive locks (write) prevent conflicts.",
      "Oracle uses MVCC (Multi-Version Concurrency Control) for read consistency.",
      "Isolation levels: READ COMMITTED (Oracle default), SERIALIZABLE."
    ]
  },
  {
    id: "deadlock",
    icon: "bi-exclamation-triangle-fill",
    title: "Deadlock",
    source: "lec",
    sourceLabel: "Lecture 2",
    exam: true,
    bullets: [
      "Deadlock: Two transactions each wait for the other to release a lock — infinite wait.",
      "Oracle automatically detects and resolves deadlocks by rolling back one transaction.",
      "Prevention: Access tables in the same order; keep transactions short.",
      "Detection: Oracle raises ORA-00060 error when deadlock is detected."
    ]
  },
  {
    id: "integrity",
    icon: "bi-lock-fill",
    title: "Database Integrity Constraints",
    source: "lec",
    sourceLabel: "Lecture 1",
    exam: true,
    bullets: [
      "PRIMARY KEY: Uniquely identifies each row; cannot be NULL or duplicate.",
      "FOREIGN KEY: Enforces referential integrity between parent-child tables.",
      "UNIQUE: Ensures all values in a column are distinct.",
      "CHECK: Validates that column values satisfy a boolean expression.",
      "NOT NULL: Column must always have a value."
    ]
  }
];

/* ════════════════════════════════════════
   DATA: LAB TOPICS (Section 2)
   Source: Lab 1
════════════════════════════════════════ */
const labTopics = [
  {
    id: "sql-basics",
    icon: "bi-terminal",
    title: "SQL Basics",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "SQL = Structured Query Language; used to interact with relational databases.",
      "<code>SELECT SYSDATE FROM DUAL;</code> — check Oracle system date.",
      "<code>SELECT * FROM all_users;</code> — list all database users.",
      "Oracle is case-insensitive for SQL keywords; string values are case-sensitive."
    ]
  },
  {
    id: "ddl-commands",
    icon: "bi-box-seam",
    title: "DDL Commands",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<strong>CREATE:</strong> <code>CREATE TABLE emp (id NUMBER PRIMARY KEY, name VARCHAR2(30));</code>",
      "<strong>ALTER:</strong> <code>ALTER TABLE emp ADD salary NUMBER;</code> — add, modify, rename, drop column.",
      "<strong>DROP:</strong> <code>DROP TABLE emp;</code> — permanently deletes table; cannot ROLLBACK.",
      "<strong>TRUNCATE:</strong> Removes all rows instantly; DDL command — no ROLLBACK."
    ]
  },
  {
    id: "dml-commands",
    icon: "bi-pencil-square",
    title: "DML Commands",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<strong>INSERT:</strong> <code>INSERT INTO emp VALUES (1, 'Ali', 4000);</code>",
      "<strong>UPDATE:</strong> <code>UPDATE emp SET salary = 5000 WHERE id = 1;</code>",
      "<strong>DELETE:</strong> <code>DELETE FROM emp WHERE id = 2;</code> — can be ROLLBACKed.",
      "DML changes are temporary until COMMIT is issued."
    ]
  },
  {
    id: "dql-select",
    icon: "bi-search",
    title: "DQL — SELECT Queries",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<code>SELECT * FROM emp;</code> — retrieve all columns and rows.",
      "<code>SELECT name FROM emp WHERE salary > 5000;</code> — filter with WHERE.",
      "Operators: =, >, <, >=, <=, != / <>, LIKE, BETWEEN, IN.",
      "<code>ORDER BY</code> sorts results; <code>DISTINCT</code> removes duplicates."
    ]
  },
  {
    id: "constraints",
    icon: "bi-shield-check",
    title: "SQL Constraints",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<strong>PRIMARY KEY:</strong> Unique + NOT NULL; one per table.",
      "<strong>FOREIGN KEY:</strong> References PK of another table; enforces referential integrity.",
      "<strong>UNIQUE:</strong> All values must be different (NULLs allowed).",
      "<strong>CHECK:</strong> <code>CHECK (salary > 0)</code> — value must meet condition.",
      "<strong>NOT NULL:</strong> Column cannot store NULL values."
    ]
  },
  {
    id: "joins",
    icon: "bi-link-45deg",
    title: "Joins",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<strong>INNER JOIN:</strong> Returns rows where there is a match in both tables.",
      "<strong>LEFT JOIN:</strong> All rows from left table + matching rows from right (NULLs if no match).",
      "<strong>RIGHT JOIN:</strong> All rows from right table + matching rows from left.",
      "Syntax: <code>SELECT * FROM A INNER JOIN B ON A.id = B.a_id;</code>"
    ]
  },
  {
    id: "views",
    icon: "bi-eye-fill",
    title: "Views",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "A View is a virtual table based on a SELECT query — stores no data itself.",
      "<code>CREATE VIEW v_emp AS SELECT name, salary FROM emp WHERE salary > 5000;</code>",
      "Used for security (hide columns), simplify complex queries, data abstraction.",
      "<code>DROP VIEW v_emp;</code> — removes the view definition only."
    ]
  },
  {
    id: "indexes",
    icon: "bi-bookmark-fill",
    title: "Indexes",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "Index speeds up data retrieval at the cost of extra storage and slower INSERTs.",
      "<code>CREATE INDEX idx_name ON emp(name);</code> — creates index on name column.",
      "Oracle automatically creates an index on PRIMARY KEY columns.",
      "B-Tree index (default) is best for high-cardinality columns; Bitmap for low-cardinality."
    ]
  },
  {
    id: "sequences",
    icon: "bi-123",
    title: "Sequences",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: false,
    bullets: [
      "A Sequence generates unique sequential numbers automatically.",
      "<code>CREATE SEQUENCE emp_seq START WITH 1 INCREMENT BY 1;</code>",
      "Use <code>emp_seq.NEXTVAL</code> to get the next value; <code>.CURRVAL</code> for current.",
      "Commonly used to auto-generate primary key values in Oracle."
    ]
  },
  {
    id: "backup-cmds",
    icon: "bi-hdd-fill",
    title: "Backup Commands (Conceptual)",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<strong>Data Pump Export:</strong> <code>expdp user/pass DIRECTORY=dir DUMPFILE=backup.dmp</code>",
      "<strong>Data Pump Import:</strong> <code>impdp user/pass DIRECTORY=dir DUMPFILE=backup.dmp</code>",
      "RMAN (Recovery Manager) is Oracle's dedicated backup and recovery tool.",
      "<code>RMAN> BACKUP DATABASE;</code> — full database backup via RMAN."
    ]
  },
  {
    id: "users-privs",
    icon: "bi-person-lock",
    title: "User Creation & Privileges",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: true,
    bullets: [
      "<code>CREATE USER john IDENTIFIED BY pass123;</code> — create new Oracle user.",
      "<code>GRANT CONNECT, RESOURCE TO john;</code> — grant login & object creation rights.",
      "<code>GRANT SELECT ON emp TO john;</code> — specific object-level privilege.",
      "<code>REVOKE SELECT ON emp FROM john;</code> — remove a specific privilege."
    ]
  },
  {
    id: "plsql-intro",
    icon: "bi-code-square",
    title: "PL/SQL Introduction",
    source: "lab",
    sourceLabel: "Lab 1",
    exam: false,
    bullets: [
      "PL/SQL = Procedural Language extension of SQL — adds loops, conditionals, exceptions.",
      "Block structure: DECLARE → BEGIN → EXCEPTION → END;",
      "Stored Procedures: Compiled PL/SQL code stored in DB for reuse.",
      "Triggers: Auto-execute PL/SQL when an INSERT/UPDATE/DELETE event occurs."
    ]
  }
];

/* ════════════════════════════════════════
   DATA: MINI TOPICS — Comparison Cards
   (Section 3)
════════════════════════════════════════ */
const miniTopics = [
  {
    id: "del-trunc",
    icon: "bi-scissors",
    title: "DELETE vs TRUNCATE",
    rows: [
      ["Category",   "DML (Data Manipulation)", "DDL (Data Definition)"],
      ["WHERE Clause", "Supported ✓",           "Not supported ✗"],
      ["ROLLBACK",   "Possible ✓",              "Not possible ✗"],
      ["Speed",      "Slower (row-by-row)",      "Faster (all rows at once)"],
      ["Triggers",   "Fires row-level triggers", "Does NOT fire triggers"],
      ["Use Case",   "Delete specific rows",     "Clear entire table quickly"]
    ]
  },
  {
    id: "pk-fk",
    icon: "bi-key-fill",
    title: "Primary Key vs Foreign Key",
    rows: [
      ["Category",     "PRIMARY KEY",              "FOREIGN KEY"],
      ["Purpose",      "Uniquely identifies a row", "Links to PK of another table"],
      ["NULL Allowed", "No ✗",                     "Yes (unless NOT NULL added)"],
      ["Per Table",    "Only one allowed",          "Multiple allowed"],
      ["Duplicate",    "Not allowed ✗",            "Allowed ✓"],
      ["Example",      "student_id in Students",   "dept_id references Departments"]
    ]
  },
  {
    id: "view-table",
    icon: "bi-eye",
    title: "View vs Table",
    rows: [
      ["Category",  "VIEW",                          "TABLE"],
      ["Storage",   "No data stored (virtual)",       "Physically stores data"],
      ["Data",      "Derived from SELECT query",       "Actual raw data"],
      ["Update",    "Limited (simple views only)",     "Fully updatable"],
      ["Purpose",   "Security, simplicity, abstraction","Primary data store"],
      ["Performance","Recalculated each time (unless materialized)", "Direct access"]
    ]
  },
  {
    id: "clustered-nonclustered",
    icon: "bi-bookmark",
    title: "Clustered vs Non-Clustered Index",
    rows: [
      ["Category",   "CLUSTERED",                       "NON-CLUSTERED"],
      ["Data Order", "Physically reorders table data",   "Separate structure; data unchanged"],
      ["Per Table",  "Only one allowed",                 "Multiple allowed"],
      ["Speed",      "Faster for range queries",          "Faster for specific lookups"],
      ["Storage",    "Part of the table itself",          "Separate index structure"],
      ["In Oracle",  "Equivalent: Index-Organized Table", "Regular B-Tree index"]
    ]
  },
  {
    id: "logical-physical-backup",
    icon: "bi-cloud-arrow-up",
    title: "Logical vs Physical Backup",
    rows: [
      ["Category",    "LOGICAL BACKUP",             "PHYSICAL BACKUP"],
      ["Tool",        "Oracle Data Pump (expdp)",    "RMAN or OS file copy"],
      ["What",        "SQL metadata + data export",  "Copies actual DB files"],
      ["Format",      "Binary dump file (.dmp)",     "Datafiles, redo logs, control files"],
      ["Portability", "Can move between versions",   "Platform/version dependent"],
      ["Recovery",    "Slower (import process)",     "Faster (file restore)"]
    ]
  },
  {
    id: "schema-database",
    icon: "bi-folder2-open",
    title: "Schema vs Database",
    rows: [
      ["Category",  "SCHEMA",                           "DATABASE"],
      ["Definition","Collection of objects owned by a user", "Full storage system holding data"],
      ["Scope",     "Belongs to one user/owner",         "Contains multiple schemas"],
      ["Objects",   "Tables, views, indexes, sequences", "Schemas + datafiles + redo logs"],
      ["In Oracle", "Schema name = username",            "One Oracle instance = one database"],
      ["Example",   "HR schema has EMP, DEPT tables",    "ORCL database has HR, SALES schemas"]
    ]
  },
  {
    id: "commit-rollback",
    icon: "bi-arrow-counterclockwise",
    title: "COMMIT vs ROLLBACK",
    rows: [
      ["Category",  "COMMIT",                          "ROLLBACK"],
      ["Purpose",   "Permanently saves DML changes",   "Undoes DML changes since last COMMIT"],
      ["Durability","Changes are permanent on disk",   "Changes are discarded"],
      ["After DDL", "Oracle auto-COMMITs after DDL",   "DDL changes cannot be ROLLBACKed"],
      ["Savepoint", "—",                               "ROLLBACK TO SAVEPOINT sp1;"],
      ["Syntax",    "COMMIT;",                         "ROLLBACK; or ROLLBACK TO sp_name;"]
    ]
  }
];

/* ════════════════════════════════════════
   DATA: QUIZ QUESTIONS — 30 MCQs
   Categories: theory | sql | architecture | lab
════════════════════════════════════════ */
const allQuestions = [
  // ── THEORY ──
  {
    id: 1, cat: "Theory", difficulty: "Easy",
    q: "What does ACID stand for in database transactions?",
    opts: [
      "Atomicity, Consistency, Isolation, Durability",
      "Automation, Concurrency, Integration, Data",
      "Atomicity, Continuity, Isolation, Distribution",
      "Accuracy, Consistency, Integrity, Durability"
    ],
    ans: 0,
    exp: "ACID = Atomicity, Consistency, Isolation, Durability — the four key properties that guarantee valid transactions."
  },
  {
    id: 2, cat: "Theory", difficulty: "Medium",
    q: "Which ACID property ensures that a committed transaction remains saved even after a system crash?",
    opts: ["Atomicity", "Consistency", "Isolation", "Durability"],
    ans: 3,
    exp: "Durability guarantees that once a transaction is committed, it is permanently stored even if the system crashes."
  },
  {
    id: 3, cat: "Theory", difficulty: "Easy",
    q: "In Oracle, a Schema is best defined as:",
    opts: [
      "A physical backup of the database",
      "A collection of database objects owned by a user",
      "The same thing as a database",
      "A special type of table"
    ],
    ans: 1,
    exp: "In Oracle, a schema = all objects (tables, views, indexes, etc.) owned by a specific database user. Schema name = username."
  },
  {
    id: 4, cat: "Theory", difficulty: "Medium",
    q: "Which of the following best describes the Three-Level Database Architecture?",
    opts: [
      "Hardware, Software, Network",
      "External, Conceptual, Internal",
      "Client, Application, Database",
      "Schema, Instance, View"
    ],
    ans: 1,
    exp: "The three levels are: External (user views), Conceptual (logical structure), and Internal (physical storage)."
  },
  {
    id: 5, cat: "Theory", difficulty: "Medium",
    q: "What is a Deadlock in database systems?",
    opts: [
      "A query that runs too slowly",
      "A database that is offline",
      "Two transactions each waiting for the other to release a lock",
      "A failed backup operation"
    ],
    ans: 2,
    exp: "Deadlock occurs when two or more transactions are each waiting for locks held by the other — resulting in an infinite wait. Oracle detects and resolves it automatically."
  },
  {
    id: 6, cat: "Theory", difficulty: "Easy",
    q: "The difference between a Database Schema and a Database Instance is:",
    opts: [
      "They are the same thing",
      "Schema = structure/blueprint; Instance = actual data at a point in time",
      "Instance = structure; Schema = stored data",
      "Schema is physical; Instance is logical"
    ],
    ans: 1,
    exp: "Schema defines the structure (table definitions, constraints); Instance is the actual data stored in the database at any given moment."
  },
  {
    id: 7, cat: "Theory", difficulty: "Hard",
    q: "Which isolation level is Oracle's default transaction isolation level?",
    opts: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "SERIALIZABLE"],
    ans: 1,
    exp: "Oracle's default isolation level is READ COMMITTED. This means a query only sees data committed before the query began."
  },
  {
    id: 8, cat: "Theory", difficulty: "Medium",
    q: "OLTP databases are optimized for:",
    opts: [
      "Complex analytical queries and reporting",
      "High-volume short transactions like INSERT, UPDATE, DELETE",
      "Historical data warehousing",
      "Batch processing of large datasets"
    ],
    ans: 1,
    exp: "OLTP (Online Transaction Processing) handles many short, fast transactions typical in operational systems like banking, retail, etc."
  },
  {
    id: 9, cat: "Theory", difficulty: "Easy",
    q: "Which SQL command grants a user the ability to connect to the Oracle database?",
    opts: ["ALLOW CONNECT TO user", "GRANT CONNECT TO user", "GIVE ACCESS TO user", "PERMIT LOGIN TO user"],
    ans: 1,
    exp: "GRANT CONNECT TO username; gives the user the CREATE SESSION privilege allowing them to log in to Oracle."
  },
  {
    id: 10, cat: "Theory", difficulty: "Hard",
    q: "What is the correct order of operations during a CHECKPOINT in Oracle?",
    opts: [
      "Write redo log → flush buffer cache → update control file",
      "Flush dirty buffer cache to disk → update datafile headers → update control file",
      "Update control file → flush buffer cache → write redo log",
      "Write archive log → update control file → flush buffer cache"
    ],
    ans: 1,
    exp: "During a checkpoint: DBWR flushes dirty blocks to datafiles → datafile headers are updated with checkpoint SCN → control file is updated."
  },
  // ── ARCHITECTURE ──
  {
    id: 11, cat: "Architecture", difficulty: "Medium",
    q: "What does SGA stand for, and what is its purpose?",
    opts: [
      "Structured Grid Area — stores raw data files",
      "System Global Area — shared memory structure for all Oracle processes",
      "Storage Group Allocator — manages disk space",
      "Session Global Address — maps user sessions to memory"
    ],
    ans: 1,
    exp: "SGA = System Global Area. It is shared memory used by all Oracle instance processes and contains Buffer Cache, Shared Pool, Redo Log Buffer, etc."
  },
  {
    id: 12, cat: "Architecture", difficulty: "Medium",
    q: "Which Oracle background process is responsible for writing dirty buffers from the Buffer Cache to disk?",
    opts: ["LGWR", "SMON", "DBWR", "PMON"],
    ans: 2,
    exp: "DBWR (Database Writer) writes modified (dirty) buffers from the SGA Buffer Cache to the datafiles on disk."
  },
  {
    id: 13, cat: "Architecture", difficulty: "Easy",
    q: "Oracle RAC (Real Application Clusters) provides which key benefits?",
    opts: [
      "Only faster query execution",
      "High availability, scalability, and load balancing across multiple nodes",
      "Only data compression",
      "Better SQL parsing"
    ],
    ans: 1,
    exp: "Oracle RAC allows multiple servers to run one database simultaneously, providing high availability (if a node fails, others continue), horizontal scalability, and load balancing."
  },
  {
    id: 14, cat: "Architecture", difficulty: "Hard",
    q: "In Oracle, what is the difference between PFILE and SPFILE?",
    opts: [
      "PFILE is for primary database; SPFILE is for secondary standby",
      "PFILE is a text-based parameter file; SPFILE is binary and server-managed",
      "They are identical in function",
      "SPFILE is used only in RAC environments"
    ],
    ans: 1,
    exp: "PFILE is a plain text file (init.ora) edited manually. SPFILE is a binary server-side file that supports dynamic parameter changes without restart."
  },
  {
    id: 15, cat: "Architecture", difficulty: "Medium",
    q: "What is ASM (Automatic Storage Management) in Oracle?",
    opts: [
      "A backup utility for logical exports",
      "A network protocol for database connections",
      "An Oracle feature that automates disk management, striping, and mirroring",
      "A query optimization tool"
    ],
    ans: 2,
    exp: "ASM automatically manages database storage by organizing disks into disk groups and handling striping (parallel I/O) and mirroring (fault tolerance) without manual file management."
  },
  // ── SQL / LAB ──
  {
    id: 16, cat: "SQL Lab", difficulty: "Easy",
    q: "Which Oracle SQL command retrieves the current date and time?",
    opts: ["SELECT NOW() FROM DUAL;", "SELECT GETDATE();", "SELECT SYSDATE FROM DUAL;", "SELECT CURRENT_TIME;"],
    ans: 2,
    exp: "SELECT SYSDATE FROM DUAL; is the Oracle way to get the current date/time. DUAL is a special single-row table used for expressions."
  },
  {
    id: 17, cat: "SQL Lab", difficulty: "Easy",
    q: "Which command is used to add a new column to an existing Oracle table?",
    opts: [
      "CREATE COLUMN age NUMBER ON emp;",
      "ALTER TABLE emp ADD age NUMBER;",
      "INSERT COLUMN age INTO emp;",
      "MODIFY TABLE emp ADD age NUMBER;"
    ],
    ans: 1,
    exp: "ALTER TABLE tablename ADD columnname datatype; adds a new column to an existing table. ALTER is a DDL command."
  },
  {
    id: 18, cat: "SQL Lab", difficulty: "Easy",
    q: "What is the key difference between DELETE and TRUNCATE?",
    opts: [
      "DELETE is faster than TRUNCATE",
      "TRUNCATE can be rolled back; DELETE cannot",
      "DELETE can use WHERE and be rolled back; TRUNCATE cannot be rolled back",
      "They are functionally identical"
    ],
    ans: 2,
    exp: "DELETE (DML) removes rows one-by-one, supports WHERE clause, and can be rolled back. TRUNCATE (DDL) removes all rows instantly and CANNOT be rolled back."
  },
  {
    id: 19, cat: "SQL Lab", difficulty: "Medium",
    q: "Given: UPDATE emp SET salary = 50000 WHERE emp_id = 4;\nWhat does this query do?",
    code: "UPDATE emp SET salary = 50000 WHERE emp_id = 4;",
    opts: [
      "Deletes employee with id 4",
      "Inserts a new record with salary 50000",
      "Updates the salary of the employee with emp_id 4 to 50000",
      "Changes emp_id 4 to value 50000"
    ],
    ans: 2,
    exp: "UPDATE changes existing records. This sets salary = 50000 for only the row where emp_id = 4. No other rows are affected."
  },
  {
    id: 20, cat: "SQL Lab", difficulty: "Medium",
    q: "Which Oracle data type stores a variable-length string up to 4000 characters?",
    opts: ["CHAR", "TEXT", "VARCHAR2", "STRING"],
    ans: 2,
    exp: "VARCHAR2(n) stores variable-length character strings up to n characters (max 4000 in SQL, 32767 in PL/SQL). It is the preferred string type in Oracle."
  },
  {
    id: 21, cat: "SQL Lab", difficulty: "Medium",
    q: "What does DESC emp; do in Oracle SQL?",
    opts: [
      "Drops the emp table",
      "Shows the structure (column names, types, nullability) of the emp table",
      "Sorts emp table in descending order",
      "Displays the last 10 rows of emp"
    ],
    ans: 1,
    exp: "DESC (DESCRIBE) tablename; shows the column names, data types, and nullable constraints of a table — very useful for understanding table structure."
  },
  {
    id: 22, cat: "SQL Lab", difficulty: "Hard",
    q: "Which SQL query retrieves all employees with a salary greater than 5000?",
    code: "SELECT * FROM emp WHERE emp_salary > 5000;",
    opts: [
      "SELECT emp_salary > 5000 FROM emp;",
      "SELECT * FROM emp WHERE emp_salary > 5000;",
      "SELECT * FROM emp HAVING salary > 5000;",
      "FILTER emp WHERE salary > 5000;"
    ],
    ans: 1,
    exp: "The WHERE clause filters rows. SELECT * FROM emp WHERE emp_salary > 5000; returns all columns for rows where salary exceeds 5000."
  },
  {
    id: 23, cat: "SQL Lab", difficulty: "Medium",
    q: "What is the correct syntax to create a Primary Key constraint in Oracle?",
    code: "emp_id NUMBER PRIMARY KEY",
    opts: [
      "emp_id NUMBER UNIQUE NOT NULL",
      "emp_id NUMBER INDEX PRIMARY",
      "emp_id NUMBER PRIMARY KEY",
      "emp_id NUMBER CONSTRAINT PK"
    ],
    ans: 2,
    exp: "NUMBER PRIMARY KEY defines emp_id as the primary key — automatically ensures NOT NULL and UNIQUE. Oracle creates a unique index automatically."
  },
  {
    id: 24, cat: "SQL Lab", difficulty: "Easy",
    q: "Which DML command permanently removes specific rows from a table using a condition?",
    opts: ["DROP", "TRUNCATE", "REMOVE", "DELETE"],
    ans: 3,
    exp: "DELETE FROM tablename WHERE condition; removes specific rows. It is DML so it can be rolled back. DROP removes the entire table structure."
  },
  {
    id: 25, cat: "SQL Lab", difficulty: "Hard",
    q: "What does the following query return?\nSELECT * FROM all_users;",
    code: "SELECT * FROM all_users;",
    opts: [
      "All tables in the database",
      "All registered users in the Oracle database",
      "The currently logged-in user only",
      "All objects in the current schema"
    ],
    ans: 1,
    exp: "all_users is a data dictionary view that displays all users (schemas) registered in the Oracle database — username, user_id, and created date."
  },
  {
    id: 26, cat: "SQL Lab", difficulty: "Medium",
    q: "Which ALTER TABLE operation changes the data type of an existing column?",
    opts: [
      "ALTER TABLE t ADD col type;",
      "ALTER TABLE t MODIFY col new_type;",
      "ALTER TABLE t CHANGE col type;",
      "ALTER TABLE t UPDATE col type;"
    ],
    ans: 1,
    exp: "ALTER TABLE tablename MODIFY columnname new_datatype; changes the data type or size of an existing column in Oracle."
  },
  {
    id: 27, cat: "SQL Lab", difficulty: "Easy",
    q: "What is a View in Oracle SQL?",
    opts: [
      "A physical copy of a table stored on disk",
      "A virtual table based on a SELECT query; stores no data itself",
      "A backup of a table",
      "A type of index"
    ],
    ans: 1,
    exp: "A View is a stored SELECT query — it acts like a virtual table but holds no data. It is used for security, abstraction, and simplifying complex queries."
  },
  {
    id: 28, cat: "Architecture", difficulty: "Hard",
    q: "Which Oracle dynamic performance view would you query to check DBWR statistics?",
    code: "SELECT name, value FROM v$sysstat WHERE name LIKE 'DBWR%';",
    opts: [
      "SELECT * FROM all_tables WHERE name = 'DBWR';",
      "SELECT name, value FROM v$sysstat WHERE name LIKE 'DBWR%';",
      "DESC DBWR;",
      "SHOW DBWR STATUS;"
    ],
    ans: 1,
    exp: "v$sysstat is the Oracle dynamic performance view for system statistics. Using LIKE 'DBWR%' filters results to Database Writer process statistics."
  },
  {
    id: 29, cat: "Theory", difficulty: "Medium",
    q: "What type of backup exports Oracle data using the expdp utility?",
    opts: [
      "Physical backup",
      "RMAN backup",
      "Logical backup (Data Pump Export)",
      "Incremental backup"
    ],
    ans: 2,
    exp: "Oracle Data Pump (expdp/impdp) performs logical backups — exporting metadata and data into binary .dmp dump files. These are portable between database versions."
  },
  {
    id: 30, cat: "SQL Lab", difficulty: "Hard",
    q: "In Oracle, which statement about the FOREIGN KEY constraint is correct?",
    opts: [
      "A table can have only one foreign key",
      "Foreign key values cannot be NULL",
      "A foreign key references the primary key of the same or another table",
      "Foreign key columns must be unique in the child table"
    ],
    ans: 2,
    exp: "A FOREIGN KEY establishes a relationship by referencing the PRIMARY KEY of a parent table. A table can have multiple FKs. FK values CAN be NULL unless NOT NULL is added."
  }
];

/* ════════════════════════════════════════
   APP STATE
════════════════════════════════════════ */
const state = {
  readTopics: new Set(JSON.parse(localStorage.getItem("dba_read") || "[]")),
  history: JSON.parse(localStorage.getItem("dba_history") || "[]"),
  quiz: {
    questions: [],
    current: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    skipped: 0,
    answered: false,
    timer: null,
    timeLeft: 30,
    catStats: {}
  }
};

/* ════════════════════════════════════════
   THEME
════════════════════════════════════════ */
function setTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  document.getElementById("btnLight").classList.toggle("active", mode === "light");
  document.getElementById("btnDark").classList.toggle("active",  mode === "dark");
  localStorage.setItem("dba_theme", mode);
}

/* ════════════════════════════════════════
   NAVIGATION
════════════════════════════════════════ */
function switchSection(id) {
  // Hide all sections
  document.querySelectorAll(".content-section").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));

  // Show target section
  const sec = document.getElementById(`section-${id}`);
  if (sec) sec.classList.add("active");

  // Highlight nav item
  const navItem = document.querySelector(`.nav-item[data-section="${id}"]`);
  if (navItem) navItem.classList.add("active");

  // Close mobile sidebar
  closeSidebar();

  // Section-specific renders
  if (id === "overview") updateOverviewProgress();
  if (id === "history")  renderHistory();
}

/* ════════════════════════════════════════
   SIDEBAR MOBILE TOGGLE
════════════════════════════════════════ */
document.getElementById("sidebarToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("open");
});

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");
}

/* ════════════════════════════════════════
   RENDER: OVERVIEW TOPICS
════════════════════════════════════════ */
function renderOverview() {
  const grid = document.getElementById("overviewGrid");
  grid.innerHTML = overviewTopics.map(topic => `
    <div class="topic-card ${state.readTopics.has(topic.id) ? "read" : ""}" id="card-${topic.id}">
      <div class="topic-card-head">
        <div class="topic-icon"><i class="bi ${topic.icon}"></i></div>
        <div class="topic-title">${topic.title}</div>
        <span class="read-badge">✓ Read</span>
      </div>
      <ul class="topic-bullets">
        ${topic.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
      <div class="topic-footer">
        <span class="topic-source-tag tag-${topic.source}">${topic.sourceLabel}</span>
        <button class="btn-mark-read" onclick="toggleRead('${topic.id}', this)">
          ${state.readTopics.has(topic.id) ? "✓ Read" : "Mark Read"}
        </button>
      </div>
    </div>
  `).join("");
  updateOverviewProgress();
}

/* ════════════════════════════════════════
   RENDER: LAB TOPICS
════════════════════════════════════════ */
function renderLabs() {
  const grid = document.getElementById("labsGrid");
  grid.innerHTML = labTopics.map(topic => `
    <div class="topic-card ${state.readTopics.has(topic.id) ? "read" : ""}" id="card-${topic.id}">
      <div class="topic-card-head">
        <div class="topic-icon" style="background:#d1fae5;color:#065f46;"><i class="bi ${topic.icon}"></i></div>
        <div class="topic-title">${topic.title}</div>
        <span class="read-badge">✓ Read</span>
      </div>
      <ul class="topic-bullets">
        ${topic.bullets.map(b => `<li>${b}</li>`).join("")}
      </ul>
      <div class="topic-footer">
        <span class="topic-source-tag tag-lab">${topic.sourceLabel}</span>
        <button class="btn-mark-read" onclick="toggleRead('${topic.id}', this)">
          ${state.readTopics.has(topic.id) ? "✓ Read" : "Mark Read"}
        </button>
      </div>
    </div>
  `).join("");
}

/* ════════════════════════════════════════
   RENDER: MINI TOPICS (Accordion)
════════════════════════════════════════ */
function renderMini() {
  const grid = document.getElementById("miniGrid");
  grid.innerHTML = miniTopics.map((t, i) => `
    <div class="mini-card">
      <div class="mini-card-header" onclick="toggleMini(${i})">
        <i class="bi ${t.icon} mini-icon"></i>
        <span class="mini-title">${t.title}</span>
        <span class="exam-star">★ Exam</span>
        <i class="bi bi-chevron-down ms-2" id="mini-chevron-${i}"></i>
      </div>
      <div class="mini-body" id="mini-body-${i}">
        <table class="compare-table">
          <thead>
            <tr>${t.rows[0].map(h => `<th>${h}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${t.rows.slice(1).map(row => `
              <tr>${row.map((cell, ci) => `<td>${cell}</td>`).join("")}</tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `).join("");
}

function toggleMini(i) {
  const body     = document.getElementById(`mini-body-${i}`);
  const chevron  = document.getElementById(`mini-chevron-${i}`);
  const isOpen   = body.classList.contains("open");
  body.classList.toggle("open", !isOpen);
  chevron.className = isOpen ? "bi bi-chevron-down ms-2" : "bi bi-chevron-up ms-2";
}

/* ════════════════════════════════════════
   MARK READ TOGGLE
════════════════════════════════════════ */
function toggleRead(id, btn) {
  const card = document.getElementById(`card-${id}`);
  if (state.readTopics.has(id)) {
    state.readTopics.delete(id);
    card.classList.remove("read");
    btn.textContent = "Mark Read";
  } else {
    state.readTopics.add(id);
    card.classList.add("read");
    btn.textContent = "✓ Read";
  }
  localStorage.setItem("dba_read", JSON.stringify([...state.readTopics]));
  updateOverviewProgress();
  updateSidebarStats();
}

/* ════════════════════════════════════════
   PROGRESS TRACKING
════════════════════════════════════════ */
function updateOverviewProgress() {
  const totalTopics = overviewTopics.length + labTopics.length;
  const readCount   = state.readTopics.size;
  const pct         = totalTopics > 0 ? Math.round((readCount / totalTopics) * 100) : 0;

  // Header pill
  const fillEl = document.getElementById("headerProgressFill");
  const pctEl  = document.getElementById("headerProgressPct");
  if (fillEl) fillEl.style.width = pct + "%";
  if (pctEl)  pctEl.textContent  = pct + "%";

  // Overview ring (circumference = 125.66 for r=20)
  const circumference = 125.66;
  const overviewRead  = overviewTopics.filter(t => state.readTopics.has(t.id)).length;
  const overviewPct   = overviewTopics.length > 0 ? Math.round((overviewRead / overviewTopics.length) * 100) : 0;
  const ring = document.getElementById("overviewRing");
  const ringLabel = document.getElementById("overviewRingLabel");
  if (ring) ring.style.strokeDashoffset = circumference - (circumference * overviewPct / 100);
  if (ringLabel) ringLabel.textContent = overviewPct + "%";
}

function updateSidebarStats() {
  const totalTopics = overviewTopics.length + labTopics.length;
  const readCount   = state.readTopics.size;
  document.getElementById("sideTopicsRead").textContent = `${readCount} / ${totalTopics}`;
  document.getElementById("sideAttempts").textContent = state.history.length;

  if (state.history.length > 0) {
    const best = Math.max(...state.history.map(h => h.pct));
    document.getElementById("sideBestScore").textContent = best + "%";
  }
}

/* ════════════════════════════════════════
   QUIZ ENGINE
════════════════════════════════════════ */

/** Shuffle array using Fisher-Yates */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  // Reset state
  const q = state.quiz;
  q.questions = shuffle(allQuestions).slice(0, 30);
  q.current   = 0;
  q.score     = 0;
  q.correct   = 0;
  q.wrong     = 0;
  q.skipped   = 0;
  q.answered  = false;
  q.catStats  = {};

  // UI switch
  document.getElementById("quizStart").style.display   = "none";
  document.getElementById("quizResults").style.display = "none";
  document.getElementById("quizActive").style.display  = "block";

  renderQuestion();
}

function renderQuestion() {
  const q   = state.quiz;
  const qData = q.questions[q.current];
  q.answered = false;

  // Update progress
  const pct = Math.round((q.current / q.questions.length) * 100);
  document.getElementById("qCurrent").textContent      = q.current + 1;
  document.getElementById("qTotal").textContent        = q.questions.length;
  document.getElementById("quizProgressBar").style.width = pct + "%";
  document.getElementById("liveScore").textContent     = q.score;

  // Question meta
  const tag = document.getElementById("qTag");
  const diff = document.getElementById("qDifficulty");
  tag.textContent   = qData.cat;
  diff.textContent  = qData.difficulty;
  diff.className    = "q-difficulty diff-" + qData.difficulty.toLowerCase();

  // Question text
  document.getElementById("qText").textContent = qData.q;

  // Code block (optional)
  const codeBlock = document.getElementById("qCode");
  if (qData.code) {
    codeBlock.style.display = "block";
    codeBlock.textContent   = qData.code;
  } else {
    codeBlock.style.display = "none";
  }

  // Options using map()
  const optionsWrap = document.getElementById("optionsWrap");
  const letters = ["A", "B", "C", "D"];
  optionsWrap.innerHTML = qData.opts.map((opt, i) => `
    <button class="option-btn" onclick="selectAnswer(${i})" id="opt-${i}">
      <span class="option-letter">${letters[i]}</span>
      ${opt}
    </button>
  `).join("");

  // Feedback & next
  const fb = document.getElementById("feedbackBar");
  fb.style.display = "none";
  fb.className = "feedback-bar";
  document.getElementById("btnNext").style.display = "none";

  // Start timer
  startTimer();
}

/* ── TIMER ── */
function startTimer() {
  clearInterval(state.quiz.timer);
  state.quiz.timeLeft = 30;
  updateTimerUI();

  state.quiz.timer = setInterval(() => {
    state.quiz.timeLeft--;
    updateTimerUI();
    if (state.quiz.timeLeft <= 0) {
      clearInterval(state.quiz.timer);
      if (!state.quiz.answered) autoSkip();
    }
  }, 1000);
}

function updateTimerUI() {
  const t   = state.quiz.timeLeft;
  const el  = document.getElementById("timerDisplay");
  const box = document.getElementById("timerBox");
  if (el)  el.textContent = t;
  if (box) {
    box.className = "timer-box";
    if (t <= 10 && t > 5) box.classList.add("warning");
    if (t <= 5)           box.classList.add("danger");
  }
}

function autoSkip() {
  state.quiz.skipped++;
  state.quiz.answered = true;
  // Reveal correct answer
  const qData = state.quiz.questions[state.quiz.current];
  const correctBtn = document.getElementById(`opt-${qData.ans}`);
  if (correctBtn) correctBtn.classList.add("show-correct");
  // Disable all
  document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);
  // Show feedback
  showFeedback(false, "⏱ Time's up! " + qData.exp, true);
  document.getElementById("btnNext").style.display = "inline-block";
}

/* ── ANSWER SELECTION ── */
function selectAnswer(selectedIdx) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  clearInterval(state.quiz.timer);

  const qData   = state.quiz.questions[state.quiz.current];
  const isRight = selectedIdx === qData.ans;
  const cat     = qData.cat;

  // Track category stats using filter() concept
  if (!state.quiz.catStats[cat]) state.quiz.catStats[cat] = { correct: 0, total: 0 };
  state.quiz.catStats[cat].total++;

  // Disable all buttons
  document.querySelectorAll(".option-btn").forEach(b => b.disabled = true);

  // Highlight correct/wrong
  const selectedBtn = document.getElementById(`opt-${selectedIdx}`);
  const correctBtn  = document.getElementById(`opt-${qData.ans}`);

  if (isRight) {
    selectedBtn.classList.add("correct");
    state.quiz.score   += 1;
    state.quiz.correct += 1;
    state.quiz.catStats[cat].correct++;
    showFeedback(true, "✓ Correct! " + qData.exp, false);
  } else {
    selectedBtn.classList.add("wrong");
    correctBtn.classList.add("show-correct");
    state.quiz.wrong++;
    showFeedback(false, "✗ Incorrect. " + qData.exp, false);
  }

  document.getElementById("liveScore").textContent = state.quiz.score;
  document.getElementById("btnNext").style.display = "inline-block";
}

function showFeedback(correct, msg, isSkip) {
  const fb = document.getElementById("feedbackBar");
  fb.className   = "feedback-bar " + (isSkip ? "feedback-wrong" : (correct ? "feedback-correct" : "feedback-wrong"));
  fb.textContent = msg;
  fb.style.display = "block";
}

/* ── NEXT QUESTION ── */
function nextQuestion() {
  state.quiz.current++;
  if (state.quiz.current >= state.quiz.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

/* ── QUIT QUIZ ── */
function quitQuiz() {
  clearInterval(state.quiz.timer);
  document.getElementById("quizActive").style.display = "none";
  document.getElementById("quizStart").style.display  = "block";
}

/* ════════════════════════════════════════
   QUIZ RESULTS
════════════════════════════════════════ */
function showResults() {
  clearInterval(state.quiz.timer);

  const q    = state.quiz;
  const total = q.questions.length;
  const pct   = Math.round((q.correct / total) * 100);

  // Determine grade
  let grade, title, msg, gradeColor;
  if (pct >= 90) {
    grade = "A+"; title = "Outstanding! 🏆"; msg = "Excellent DBA Knowledge — You're exam-ready!";
    gradeColor = "#16a34a";
  } else if (pct >= 80) {
    grade = "A";  title = "Excellent! 🎉"; msg = "Strong understanding of DBA concepts.";
    gradeColor = "#2563eb";
  } else if (pct >= 70) {
    grade = "B";  title = "Good Work 👍"; msg = "Good but revise labs and architecture topics.";
    gradeColor = "#0891b2";
  } else if (pct >= 60) {
    grade = "C";  title = "Average 📚"; msg = "Needs improvement — focus on SQL and theory.";
    gradeColor = "#d97706";
  } else if (pct >= 50) {
    grade = "D";  title = "Below Average ⚠️"; msg = "Revise all sections, especially mini topics.";
    gradeColor = "#f97316";
  } else {
    grade = "F";  title = "Needs Improvement 🔄"; msg = "Revisit all topics and retake the quiz.";
    gradeColor = "#dc2626";
  }

  // Update UI
  document.getElementById("gradeLetter").textContent = grade;
  document.getElementById("gradeLetter").style.color = gradeColor;
  document.getElementById("gradePct").textContent    = pct + "%";
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMsg").textContent   = msg;
  document.getElementById("resCorrect").textContent  = q.correct;
  document.getElementById("resWrong").textContent    = q.wrong;
  document.getElementById("resSkipped").textContent  = q.skipped;
  document.getElementById("resTotal").textContent    = total;

  // Animate score circle
  const circle  = document.getElementById("resultCircle");
  const circum  = 339.29;
  circle.style.strokeDashoffset = circum - (circum * pct / 100);
  circle.style.stroke = gradeColor;
  circle.style.transition = "stroke-dashoffset 1s ease, stroke 0.5s";

  // Category breakdown using Object.entries()
  const cats  = Object.entries(q.catStats);
  const catEl = document.getElementById("catBreakdown");
  catEl.innerHTML = `<div class="mb-2" style="font-size:0.78rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.05em;">Category Breakdown</div>` +
    cats.map(([cat, stats]) => {
      const catPct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      return `
        <div class="cat-row">
          <span class="cat-label">${cat}</span>
          <div class="cat-bar"><div class="cat-bar-fill" style="width:${catPct}%"></div></div>
          <span class="cat-pct">${catPct}%</span>
        </div>
      `;
    }).join("");

  // Save to history
  const attempt = {
    date: new Date().toLocaleString(),
    score: q.correct,
    total: total,
    pct: pct,
    grade: grade,
    wrong: q.wrong,
    skipped: q.skipped
  };
  state.history.unshift(attempt);
  if (state.history.length > 10) state.history.pop(); // Keep max 10
  localStorage.setItem("dba_history", JSON.stringify(state.history));

  // Update sidebar
  updateSidebarStats();

  // Show results screen
  document.getElementById("quizActive").style.display  = "none";
  document.getElementById("quizResults").style.display = "block";
}

/* ════════════════════════════════════════
   HISTORY
════════════════════════════════════════ */
function renderHistory() {
  const container = document.getElementById("historyList");

  if (state.history.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="bi bi-clock-history"></i>
        No quiz attempts yet. Take your first quiz!
      </div>`;
    return;
  }

  // Use map() to render history items
  container.innerHTML = state.history.map((h, i) => `
    <div class="history-item">
      <div class="history-grade" style="background:${gradeColor(h.grade)}">${h.grade}</div>
      <div class="history-meta">
        <div class="history-score">${h.score} / ${h.total} — ${h.pct}%</div>
        <div class="history-date"><i class="bi bi-calendar3 me-1"></i>${h.date}</div>
      </div>
      <div class="history-bars">
        <div class="hb-item"><span class="hb-dot" style="background:#16a34a"></span> ${h.score} Correct</div>
        <div class="hb-item"><span class="hb-dot" style="background:#dc2626"></span> ${h.wrong} Wrong</div>
        <div class="hb-item"><span class="hb-dot" style="background:#d97706"></span> ${h.skipped || 0} Skipped</div>
      </div>
    </div>
  `).join("");
}

function gradeColor(g) {
  const colors = { "A+": "#16a34a", "A": "#2563eb", "B": "#0891b2", "C": "#d97706", "D": "#f97316", "F": "#dc2626" };
  return colors[g] || "#6b7280";
}

function clearHistory() {
  if (!confirm("Clear all attempt history?")) return;
  state.history.length = 0;
  localStorage.removeItem("dba_history");
  updateSidebarStats();
  renderHistory();
}

/* ════════════════════════════════════════
   NAV CLICK LISTENERS
════════════════════════════════════════ */
document.querySelectorAll(".nav-item[data-section]").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();
    switchSection(item.dataset.section);
  });
});

/* ════════════════════════════════════════
   INIT
════════════════════════════════════════ */
(function init() {
  // Restore theme
  const savedTheme = localStorage.getItem("dba_theme") || "light";
  setTheme(savedTheme);

  // Render all sections
  renderOverview();
  renderLabs();
  renderMini();
  renderHistory();

  // Set initial sidebar stats
  updateSidebarStats();
  updateOverviewProgress();

  // Make sure overview is active on load
  switchSection("overview");

  console.log("✅ DBA Learning Portal initialized");
  console.log(`📚 ${overviewTopics.length} overview topics, ${labTopics.length} lab topics, ${miniTopics.length} mini topics, ${allQuestions.length} quiz questions`);
})();
