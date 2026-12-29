export type ProjectCategory = "all" | "backend" | "fullstack-erp";
export type ActiveModal = "everise" | "chat" | null;
export type CelestialId =
  | "hero"
  | "approach"
  | "experience"
  | "projects"
  | "system-design"
  | "tech-stack"
  | "credentials"
  | "contact";

export type SceneChapterId = CelestialId;

export interface PlanetConfig {
  id: CelestialId;
  planetName: string;
  label: string;
  shortLabel: string;
  index: string;
  tagline: string;
  orbitRadius: number;
  eccentricity: number;
  inclinationDeg: number;
  size: number;
  orbitSpeed: number;
  initialAngle: number;
  tilt: number;
  accentHex: string;
  secondaryHex: string;
  kind: "sun" | "rocky" | "venus" | "earth" | "mars" | "jupiter" | "saturn" | "neptune";
}

export const SOLAR_BODIES: PlanetConfig[] = [
  {
    id: "hero",
    planetName: "Sun",
    label: "Overview",
    shortLabel: "Hero",
    index: "00",
    tagline: "Name · Role · Resume · Intro",
    orbitRadius: 0,
    eccentricity: 0,
    inclinationDeg: 0,
    size: 1.55,
    orbitSpeed: 0,
    initialAngle: 0,
    tilt: 0.08,
    accentHex: "#ffb95f",
    secondaryHex: "#4edea3",
    kind: "sun",
  },
  {
    id: "approach",
    planetName: "Mercury",
    label: "Approach",
    shortLabel: "Approach",
    index: "01",
    tagline: "Clean Architecture & Data",
    orbitRadius: 3.1,
    eccentricity: 0.12,
    inclinationDeg: 7.0,
    size: 0.28,
    orbitSpeed: 0.24,
    initialAngle: 0.85,
    tilt: 0.05,
    accentHex: "#b8c2cc",
    secondaryHex: "#4cd7f6",
    kind: "rocky",
  },
  {
    id: "experience",
    planetName: "Venus",
    label: "Experience",
    shortLabel: "Exp",
    index: "02",
    tagline: "Stratisca · Sarvakamin · Saral ERP",
    orbitRadius: 4.35,
    eccentricity: 0.02,
    inclinationDeg: 3.4,
    size: 0.42,
    orbitSpeed: 0.18,
    initialAngle: 2.6,
    tilt: 0.08,
    accentHex: "#f4b96b",
    secondaryHex: "#e29100",
    kind: "venus",
  },
  {
    id: "projects",
    planetName: "Earth",
    label: "Projects",
    shortLabel: "Projects",
    index: "03",
    tagline: "6 Engineering Case Studies",
    orbitRadius: 5.95,
    eccentricity: 0.03,
    inclinationDeg: 0.0,
    size: 0.56,
    orbitSpeed: 0.14,
    initialAngle: 0.35,
    tilt: 0.41,
    accentHex: "#4cd7f6",
    secondaryHex: "#4edea3",
    kind: "earth",
  },
  {
    id: "system-design",
    planetName: "Mars",
    label: "Architecture",
    shortLabel: "Arch",
    index: "04",
    tagline: "4 System Design Patterns",
    orbitRadius: 7.55,
    eccentricity: 0.08,
    inclinationDeg: 1.85,
    size: 0.38,
    orbitSpeed: 0.11,
    initialAngle: 4.15,
    tilt: 0.43,
    accentHex: "#f97352",
    secondaryHex: "#ffb95f",
    kind: "mars",
  },
  {
    id: "tech-stack",
    planetName: "Jupiter",
    label: "Skills",
    shortLabel: "Skills",
    index: "05",
    tagline: "Languages · Cloud · Data",
    orbitRadius: 9.85,
    eccentricity: 0.045,
    inclinationDeg: 1.3,
    size: 0.88,
    orbitSpeed: 0.075,
    initialAngle: 2.95,
    tilt: 0.06,
    accentHex: "#e6b88a",
    secondaryHex: "#4edea3",
    kind: "jupiter",
  },
  {
    id: "credentials",
    planetName: "Saturn",
    label: "Credentials",
    shortLabel: "Creds",
    index: "06",
    tagline: "B.Tech · GATE · HackerRank",
    orbitRadius: 12.25,
    eccentricity: 0.055,
    inclinationDeg: 2.5,
    size: 0.7,
    orbitSpeed: 0.055,
    initialAngle: 1.2,
    tilt: 0.46,
    accentHex: "#ffd78a",
    secondaryHex: "#4cd7f6",
    kind: "saturn",
  },
  {
    id: "contact",
    planetName: "Neptune",
    label: "Contact",
    shortLabel: "Contact",
    index: "07",
    tagline: "Email · Socials · Dispatch",
    orbitRadius: 14.55,
    eccentricity: 0.02,
    inclinationDeg: 1.8,
    size: 0.5,
    orbitSpeed: 0.04,
    initialAngle: 5.15,
    tilt: 0.49,
    accentHex: "#4ea8ff",
    secondaryHex: "#4edea3",
    kind: "neptune",
  },
];

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-10-omega.vercel.app";

export const PROFILE = {
  name: "Sumit Sirohi",
  wordmark: "sumit.sirohi",
  headlineRole:
    "Backend Engineer (Java & Spring Boot) · Full-Stack AI Engineer",
  status: "Open to Roles",
  location: "India",
  timezone: "IST (UTC +05:30)",
  email: "sirohisumit4@gmail.com",
  resumePath: "/Sumit_Oct_2026_Resume_Latest.pdf",
  resumeFilename: "Sumit_Sirohi_Resume.pdf",
  github: "https://github.com/S78648",
  githubLabel: "github.com/S78648",
  linkedin: "https://www.linkedin.com/in/sumit-sirohi-49458b14b/",
  linkedinLabel: "linkedin.com/in/sumit-sirohi",
  hackerrank: "https://www.hackerrank.com/profile/Sumit_Sirohi",
  hackerrankLabel: "hackerrank.com/profile/Sumit_Sirohi",
  formspreeEndpoint: "https://formspree.io/f/mdeejjnk",
  intro:
    "Software engineer with ~3 years of experience building scalable REST APIs, SQL-backed enterprise modules, real-time messaging systems, and AI-powered full-stack applications.",
  currentLeadLine:
    "Currently Technical Lead at Stratisca, shipping an autonomous product catalogue platform with Next.js, Prisma, and PostgreSQL.",
  coreStackPills: [
    "Java",
    "Spring Boot",
    "Spring Security",
    "PostgreSQL",
    "Redis Pub/Sub",
    "WebSocket",
    "Next.js & Prisma",
    "Docker",
    "AWS S3",
  ],
  quickFacts: [
    {
      label: "EXPERIENCE",
      value: "~3 Yrs",
      sub: "Jan 2024 – Present",
      accent: "primary" as const,
    },
    {
      label: "EDUCATION",
      value: "B.Tech '21",
      sub: "CS · 7.2 CGPA",
      accent: "primary" as const,
    },
    {
      label: "ACHIEVEMENT",
      value: "GATE 2022",
      sub: "CS/IT Qualified",
      accent: "secondary" as const,
    },
    {
      label: "LOCATION",
      value: "India",
      sub: "IST (UTC +05:30)",
      accent: "tertiary" as const,
    },
  ],
};

export interface ChapterNode {
  id: SceneChapterId;
  index: string;
  label: string;
  shortLabel: string;
  accentHex: string;
  angleDeg: number;
}

export const CHAPTER_NODES: ChapterNode[] = [
  { id: "hero", index: "00", label: "Overview", shortLabel: "Hero", accentHex: "#4edea3", angleDeg: 0 },
  { id: "approach", index: "01", label: "Approach", shortLabel: "Approach", accentHex: "#4cd7f6", angleDeg: 45 },
  { id: "experience", index: "02", label: "Experience", shortLabel: "Exp", accentHex: "#4edea3", angleDeg: 90 },
  { id: "projects", index: "03", label: "Projects", shortLabel: "Projects", accentHex: "#4cd7f6", angleDeg: 135 },
  { id: "system-design", index: "04", label: "Architecture", shortLabel: "Arch", accentHex: "#ffb95f", angleDeg: 180 },
  { id: "tech-stack", index: "05", label: "Skills", shortLabel: "Skills", accentHex: "#4edea3", angleDeg: 225 },
  { id: "credentials", index: "06", label: "Credentials", shortLabel: "Creds", accentHex: "#ffb95f", angleDeg: 270 },
  { id: "contact", index: "07", label: "Contact", shortLabel: "Contact", accentHex: "#4edea3", angleDeg: 315 },
];

export const NAV_ITEMS: Array<{ id: SceneChapterId; label: string }> = [
  { id: "hero", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "system-design", label: "Architecture" },
  { id: "tech-stack", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export const PHILOSOPHY_ITEMS = [
  {
    index: "01",
    icon: "layers",
    accent: "primary" as const,
    title: "Layered Design & Clear Boundaries",
    description:
      "Separating controllers, services, DTOs, and persistence layers keeps APIs maintainable as business rules grow. It also makes validation, auditing, and unit testing with JUnit and Mockito straightforward.",
    flow: ["API Layer", "Auth & Validation", "Service Logic", "Repository / Schema"],
  },
  {
    index: "02",
    icon: "query_stats",
    accent: "secondary" as const,
    title: "Query Efficiency & Practical Caching",
    description:
      "Most backend slowdowns come from avoidable database work. I focus on normalized relational schemas, proper indexing, JPA projections, fixing Hibernate N+1 issues, stored procedures, and targeted Redis caching with database fallbacks.",
    flow: ["Indexed SQL", "JPA Projections", "Redis Fallback"],
  },
];

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  badge: string;
  role: string;
  period: string;
  summary: string;
  highlights: Array<{ label: string; text: string }>;
  stack: string[];
  meta: Array<{ label: string; value: string; accent: "primary" | "secondary" | "tertiary" }>;
  accent: "primary" | "secondary" | "tertiary";
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "stratisca",
    index: "01",
    company: "Stratisca",
    badge: "CURRENT",
    role: "Technical Lead — AI & Full-Stack Engineering",
    period: "Oct 2026 – Present · Full Time",
    summary:
      "Leading technical architecture and end-to-end development of an AI-powered Autonomous Catalogue platform for structured product data management.",
    highlights: [
      {
        label: "Full-Stack Platform",
        text: "Building the Autonomous Catalogue application using Next.js, Prisma ORM, and PostgreSQL.",
      },
      {
        label: "AI-Driven Workflows",
        text: "Designing autonomous AI workflows for catalogue data processing, organization, enrichment, and orchestration to reduce manual operational effort.",
      },
      {
        label: "Data Modeling & APIs",
        text: "Developing backend data models, relational database schemas, and API integrations using Prisma and PostgreSQL.",
      },
      {
        label: "Technical Ownership",
        text: "Contributing to product architecture, technical decisions, and end-to-end feature delivery.",
      },
    ],
    stack: ["Next.js", "Prisma ORM", "PostgreSQL", "AI Workflows", "REST APIs"],
    meta: [
      { label: "Product", value: "Autonomous Catalogue", accent: "primary" },
      { label: "Focus", value: "AI & Full-Stack", accent: "secondary" },
    ],
    accent: "primary",
  },
  {
    id: "sarvakamin",
    index: "02",
    company: "Sarvakamin Consultancy Pvt. Ltd.",
    badge: "CONSULTANCY",
    role: "Backend Engineer — Java, Spring Boot & PostgreSQL",
    period: "Jan 2025 – Sept 2026",
    summary:
      "Built backend APIs, data pipelines, and real-time modules across internal workflow systems and client engagements (including Bling Inc.) on behalf of the consultancy.",
    highlights: [
      {
        label: "REST API Development",
        text: "Designed and developed REST APIs using Spring Boot and PostgreSQL for CRM and workflow systems.",
      },
      {
        label: "AWS S3 Storage Migration",
        text: "Migrated file storage to AWS S3 to reduce application-server storage dependency and improve scalability.",
      },
      {
        label: "Excel Import Pipeline",
        text: "Developed an Excel import pipeline with data validation, transformation, and bulk database persistence.",
      },
      {
        label: "Schema Design & Query Tuning",
        text: "Designed relational schemas for job referral workflows, optimized data access with database indexing and JPA projections, and refactored inefficient Hibernate queries to resolve N+1 query issues.",
      },
    ],
    stack: [
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "AWS S3",
      "JPA / Hibernate",
      "Docker",
    ],
    meta: [
      { label: "Engagement", value: "Client & CRM Systems", accent: "primary" },
      { label: "Key Focus", value: "APIs & N+1 Fixes", accent: "secondary" },
    ],
    accent: "secondary",
  },
  {
    id: "saral-erp",
    index: "03",
    company: "Saral ERP Solution Pvt. Ltd.",
    badge: "COMPLETED",
    role: "Software Developer — ASP.NET Web Forms, VB.NET & SQL Server",
    period: "Jan 2024 – Dec 2024 · Full Time",
    summary:
      "Developed and maintained enterprise ERP modules covering Inventory Management, Examination Management, and Matrimonial Management.",
    highlights: [
      {
        label: "Enterprise ERP Modules",
        text: "Built and maintained workflows across Inventory, Examination, and Matrimonial Management using ASP.NET Web Forms, VB.NET, and SQL Server.",
      },
      {
        label: "SQL Queries & Stored Procedures",
        text: "Implemented and enhanced business workflows, database operations, and data retrieval logic using SQL queries and stored procedures.",
      },
      {
        label: "Core Application Features",
        text: "Implemented CRUD operations, search, filtering, sorting, pagination, role-based access control, and formatted PDF generation across relevant modules.",
      },
    ],
    stack: [
      "ASP.NET Web Forms",
      "VB.NET",
      "MS SQL Server",
      "Stored Procedures",
      "RBAC & PDF Gen",
    ],
    meta: [
      { label: "Modules", value: "Inventory · Exam · ERP", accent: "secondary" },
      { label: "Database", value: "SQL Server", accent: "primary" },
    ],
    accent: "tertiary",
  },
];

export interface FeaturedProject {
  id: "everise" | "chat";
  index: string;
  badge: string;
  title: string;
  metaRight: string;
  accent: "primary" | "secondary";
  description: string;
  pillars: Array<{ title: string; body: string; accent: "primary" | "secondary" }>;
  stack: string[];
  flowTitle: string;
  flowProtocol: string;
  flowSteps: Array<{ label: string; tag?: string; highlight?: boolean }>;
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "everise",
    index: "01",
    badge: "CLIENT / ORG PROJECT",
    title: "Everise Referral Portal",
    metaRight: "Private Repository",
    accent: "primary",
    description:
      "Enterprise job referral backend supporting dynamic search, filtering, sorting, and pagination across candidates, employees, and referral offers with activity auditing.",
    pillars: [
      {
        title: "Dynamic Querying & Sorting",
        body: "Built reusable JPA Specifications and Criteria API subqueries for multi-criteria filtering across candidates, employees, and referral offers, plus in-memory sorting for derived DTO fields.",
        accent: "primary",
      },
      {
        title: "Auditing, Auth & Tooling",
        body: "Implemented Spring AOP-based user activity logging and auditing alongside JWT authentication, Swagger/OpenAPI API documentation, and Docker containerization.",
        accent: "secondary",
      },
    ],
    stack: [
      "Spring Boot",
      "JPA Specifications",
      "Spring AOP",
      "PostgreSQL",
      "Swagger / OpenAPI",
      "Docker",
    ],
    flowTitle: "REQUEST & QUERY FLOW",
    flowProtocol: "REST / JSON",
    flowSteps: [
      { label: "Filter / Search / Pagination Request", tag: "OpenAPI Spec" },
      { label: "JWT Authentication → Security Filter + AOP Audit Logger", tag: "Activity Logged" },
      {
        label: "JPA Specifications + Criteria API Subqueries",
        tag: "Candidates · Employees · Referral Offers",
        highlight: true,
      },
      { label: "PostgreSQL Relational Schema", tag: "DTO Response" },
    ],
  },
  {
    id: "chat",
    index: "02",
    badge: "CLIENT VIA SARVAKAMIN",
    title: "Bling Inc. — Real-Time Chat Module",
    metaRight: "Private Engagement",
    accent: "secondary",
    description:
      "Real-time messaging backend built for web and mobile clients as a client engagement for Bling Inc. through Sarvakamin Consultancy, using WebSocket, Socket.IO, and Redis Pub/Sub.",
    pillars: [
      {
        title: "Real-Time Event Distribution",
        body: "Developed real-time messaging APIs using Java, Spring Boot, WebSocket, and Socket.IO, paired with a Redis Pub/Sub layer for chat event distribution and live message delivery across clients.",
        accent: "secondary",
      },
      {
        title: "Caching & Deployment",
        body: "Integrated cached recent-message retrieval with database fallback for reliable chat history reads, and configured Docker-based application deployment.",
        accent: "primary",
      },
    ],
    stack: [
      "Java & Spring Boot",
      "WebSocket",
      "Socket.IO",
      "Redis Pub/Sub",
      "Docker",
    ],
    flowTitle: "MESSAGING FLOW",
    flowProtocol: "WebSocket / Socket.IO",
    flowSteps: [
      { label: "Web Client & Mobile Client", tag: "Live Socket Sessions" },
      {
        label: "Redis Pub/Sub + Recent-Message Cache",
        tag: "Event Distribution • Fast History Reads",
        highlight: true,
      },
      { label: "Primary Database", tag: "Fallback Read Path" },
    ],
  },
];

export interface ProjectListItem {
  id: string;
  index: string;
  title: string;
  badge: string;
  category: Exclude<ProjectCategory, "all">;
  accent: "primary" | "secondary" | "tertiary" | "muted";
  description: string;
  points: Array<{ label: string; text: string }>;
  stack: string[];
  active?: boolean;
}

export const OTHER_PROJECTS: ProjectListItem[] = [
  {
    id: "autonomous-catalogue",
    index: "03",
    title: "Autonomous Catalogue",
    badge: "ACTIVE · STRATISCA",
    category: "fullstack-erp",
    accent: "primary",
    active: true,
    description:
      "AI-powered product catalogue platform currently being built at Stratisca to organize, enrich, and automate structured product information management.",
    points: [
      {
        label: "Data Layer",
        text: "Full-stack Next.js architecture with Prisma ORM and PostgreSQL for relational catalogue modeling and API integrations.",
      },
      {
        label: "AI Workflows",
        text: "Autonomous AI orchestration pipelines reducing manual catalogue processing and enrichment work.",
      },
    ],
    stack: ["Next.js", "Prisma ORM", "PostgreSQL", "AI Workflows", "REST APIs"],
  },
  {
    id: "calcfit-tracker",
    index: "04",
    title: "CalcFit Tracker",
    badge: "PERSONAL PROJECT",
    category: "backend",
    accent: "secondary",
    description:
      "Spring Boot REST API backend for user profiles and personalized nutrition-target calculations with normalized relational storage and automated test coverage.",
    points: [
      {
        label: "Security & DB",
        text: "Spring Security with JWT access/refresh tokens, normalized PostgreSQL schema with composite keys, and Flyway migrations.",
      },
      {
        label: "Quality & Ops",
        text: "Docker Compose setup, Swagger/OpenAPI documentation, and service tests using JUnit 5 and Mockito.",
      },
    ],
    stack: [
      "Spring Boot",
      "JWT Refresh Tokens",
      "PostgreSQL & Flyway",
      "JUnit 5 & Mockito",
      "Docker Compose",
    ],
  },
  {
    id: "sycorian-erp",
    index: "05",
    title: "Saral ERP — Sycorian Matrimonial System",
    badge: "ENTERPRISE ERP",
    category: "fullstack-erp",
    accent: "tertiary",
    description:
      "Matrimonial management ERP module featuring preference-based matchmaking, exclusion of previously shortlisted profiles, role-based access control, and formatted PDF generation.",
    points: [
      {
        label: "Application",
        text: "CRUD workflows with search, sorting, pagination, RBAC, and PDF export built on ASP.NET Web Forms and VB.NET.",
      },
      {
        label: "Database",
        text: "Created and modified Microsoft SQL Server stored procedures to support matchmaking and operational workflows.",
      },
    ],
    stack: [
      "ASP.NET Web Forms",
      "VB.NET",
      "MS SQL Server",
      "Stored Procedures",
    ],
  },
  {
    id: "springforge-ai",
    index: "06",
    title: "SpringForge AI",
    badge: "PLANNED · CONCEPT",
    category: "backend",
    accent: "muted",
    description:
      "Planned CLI and API developer tool to scaffold clean Spring Boot project structures — entities, DTOs, repositories, Flyway migrations, and Docker configs — from declarative domain schemas.",
    points: [
      {
        label: "Goal",
        text: "Cut repetitive boilerplate when starting Spring Boot services while enforcing layered conventions.",
      },
      {
        label: "Status",
        text: "On the personal roadmap (not yet started or deployed).",
      },
    ],
    stack: ["Spring Boot", "Code Scaffolding", "Flyway & Docker"],
  },
];

export interface SystemPattern {
  id: string;
  index: string;
  icon: string;
  title: string;
  tag: string;
  accent: "primary" | "secondary" | "tertiary";
  description: string;
  pipeline: string[];
  highlight: string;
  leftMeta: string;
  rightMeta: string;
  patternLabel: string;
  outcomeLabel: string;
}

export const SYSTEM_PATTERNS: SystemPattern[] = [
  {
    id: "chat-fanout",
    index: "01",
    icon: "chat",
    title: "Real-Time Chat Fanout",
    tag: "WebSocket + Redis Pub/Sub",
    accent: "secondary",
    description:
      "Scaling WebSocket/Socket.IO messaging across multiple backend instances by publishing chat events through Redis Pub/Sub and serving recent history from cache with database fallback.",
    pipeline: ["Clients", "Load Balancer", "App Instances"],
    highlight: "Redis Pub/Sub Channel · Recent-Message Cache",
    leftMeta: "Read Path: Cache-First",
    rightMeta: "Fallback: SQL Database",
    patternLabel: "Pattern: Pub/Sub Fanout",
    outcomeLabel: "Stateless Edge Nodes",
  },
  {
    id: "ai-catalogue",
    index: "02",
    icon: "auto_awesome",
    title: "AI Catalogue Processing Flow",
    tag: "Next.js + Prisma + AI",
    accent: "primary",
    description:
      "Reference workflow for ingesting unstructured product inputs, running AI-assisted extraction and enrichment steps, validating structured records, and persisting them to PostgreSQL.",
    pipeline: ["Raw Product Data", "AI Orchestration", "Schema Validation"],
    highlight: "Normalization · Enrichment · Human-Review Queue",
    leftMeta: "ORM: Prisma Type-Safe Layer",
    rightMeta: "Store: PostgreSQL",
    patternLabel: "Pattern: Orchestrated Workflow",
    outcomeLabel: "Structured Output",
  },
  {
    id: "excel-s3",
    index: "03",
    icon: "upload_file",
    title: "Bulk Excel Import & S3 Storage",
    tag: "Validation & Persistence",
    accent: "tertiary",
    description:
      "Decoupling file storage from application servers using AWS S3, coupled with staged parsing, row-level validation, data transformation, and bulk database persistence.",
    pipeline: ["Upload", "AWS S3", "Parse & Validate"],
    highlight: "Transform Records · Flag Invalid Rows · Batch Persist",
    leftMeta: "Storage: Stateless App Server",
    rightMeta: "Target: PostgreSQL",
    patternLabel: "Pattern: ETL Pipeline",
    outcomeLabel: "Row-Level Validation",
  },
  {
    id: "auth-audit",
    index: "04",
    icon: "verified_user",
    title: "Stateless Auth & Audit Pipeline",
    tag: "Spring Security + AOP",
    accent: "primary",
    description:
      "Combining JWT access and refresh token authentication with role-based access control, cross-cutting AOP audit logging, and versioned Flyway database migrations.",
    pipeline: ["Client", "JWT Filter", "RBAC + AOP"],
    highlight: "Access / Refresh Token Check · Activity Logging",
    leftMeta: "Docs: Swagger / OpenAPI",
    rightMeta: "Migrations: Flyway",
    patternLabel: "Pattern: Defense in Depth",
    outcomeLabel: "Role-Based Access",
  },
];

export const TECH_STACK_GROUPS = [
  {
    index: "01",
    icon: "code",
    title: "Programming Languages",
    accent: "primary" as const,
    items: [
      { name: "Java", note: "Backend" },
      { name: "SQL", note: "PostgreSQL / T-SQL" },
      { name: "TypeScript / JavaScript", note: "Full-Stack" },
      { name: "VB.NET", note: "Enterprise ERP" },
    ],
  },
  {
    index: "02",
    icon: "token",
    title: "Backend & Frameworks",
    accent: "primary" as const,
    items: [
      { name: "Spring Boot & Spring MVC", note: "REST APIs" },
      { name: "Spring Security (JWT, RBAC)", note: "Auth" },
      { name: "Spring Data JPA & Hibernate", note: "ORM" },
      { name: "Next.js & Prisma ORM", note: "Full-Stack AI" },
      { name: "ASP.NET Web Forms", note: "ERP" },
    ],
  },
  {
    index: "03",
    icon: "memory",
    title: "Core Java & CS Fundamentals",
    accent: "secondary" as const,
    items: [
      { name: "OOP & SOLID Principles", note: "Design" },
      { name: "IoC, DI & Spring AOP", note: "Framework" },
      { name: "Collections, Reflection & Serialization", note: "Core Java" },
      { name: "DSA & DBMS", note: "GATE Qualified" },
    ],
  },
  {
    index: "04",
    icon: "database",
    title: "Databases & Optimization",
    accent: "tertiary" as const,
    items: [
      { name: "PostgreSQL", note: "Relational" },
      { name: "Microsoft SQL Server", note: "Stored Procs" },
      { name: "Redis (Pub/Sub & Caching)", note: "In-Memory" },
      { name: "Indexing & Query Optimization", note: "Performance" },
    ],
  },
  {
    index: "05",
    icon: "cloud_queue",
    title: "Real-Time, Cloud & DevOps",
    accent: "secondary" as const,
    items: [
      { name: "WebSocket & Socket.IO", note: "Real-Time" },
      { name: "AWS (S3) & Azure", note: "Cloud" },
      { name: "Docker & Docker Compose", note: "Containers" },
      { name: "API Gateway & CI/CD Concepts", note: "Delivery" },
    ],
  },
  {
    index: "06",
    icon: "build",
    title: "Testing & Tooling",
    accent: "primary" as const,
    items: [
      { name: "JUnit 5 & Mockito", note: "Testing" },
      { name: "Swagger / OpenAPI", note: "API Docs" },
      { name: "Flyway Migrations", note: "Schema" },
      { name: "Git, Gradle, Code Reviews & Agile", note: "Workflow" },
    ],
  },
];

export const CREDENTIALS = [
  {
    index: "01",
    icon: "school",
    accent: "secondary" as const,
    title: "B.Tech — Computer Science",
    org: "S.C.R.I.E.T, CCS University",
    meta: "2017 – 2021 · 7.2 CGPA",
  },
  {
    index: "02",
    icon: "workspace_premium",
    accent: "primary" as const,
    title: "GATE 2022 Qualified",
    org: "Graduate Aptitude Test in Engineering — Computer Science & Information Technology.",
    meta: "DSA · DBMS · CS Fundamentals",
  },
  {
    index: "03",
    icon: "military_tech",
    accent: "tertiary" as const,
    title: "HackerRank Gold Badges",
    org: "Earned Gold Badges in both Java and Problem Solving (Algorithms).",
    meta: "Java · Problem Solving",
    href: "https://www.hackerrank.com/profile/Sumit_Sirohi",
    hrefLabel: "View Profile ↗",
  },
];

export const CERTIFICATIONS = [
  {
    icon: "verified",
    accent: "primary" as const,
    title: "Certified Core Java",
    meta: "Internshala · 2021",
  },
  {
    icon: "verified",
    accent: "secondary" as const,
    title: "Certified in SQL",
    meta: "University of Michigan · 2020",
  },
];

// Camera and color states for the persistent 3D WebGL stage
export const SCENE_CHAPTERS: Record<
  SceneChapterId,
  {
    camX: number;
    camY: number;
    camZ: number;
    coreX: number;
    coreY: number;
    coreScale: number;
    distortion: number;
    colorHex: string;
    secondaryHex: string;
    gridOpacity: number;
  }
> = {
  hero: {
    camX: 0,
    camY: 0.2,
    camZ: 8.6,
    coreX: 2.3,
    coreY: 0.15,
    coreScale: 1.12,
    distortion: 0.24,
    colorHex: "#4edea3",
    secondaryHex: "#4cd7f6",
    gridOpacity: 0.22,
  },
  approach: {
    camX: -1.1,
    camY: 0.8,
    camZ: 9.8,
    coreX: 2.9,
    coreY: -0.2,
    coreScale: 0.96,
    distortion: 0.14,
    colorHex: "#4cd7f6",
    secondaryHex: "#4edea3",
    gridOpacity: 0.16,
  },
  experience: {
    camX: 1.3,
    camY: -0.35,
    camZ: 10.6,
    coreX: -3.2,
    coreY: 0.25,
    coreScale: 0.88,
    distortion: 0.18,
    colorHex: "#4edea3",
    secondaryHex: "#ffb95f",
    gridOpacity: 0.12,
  },
  projects: {
    camX: -0.6,
    camY: 0.1,
    camZ: 9.2,
    coreX: 3.1,
    coreY: 0.0,
    coreScale: 1.04,
    distortion: 0.34,
    colorHex: "#4cd7f6",
    secondaryHex: "#4edea3",
    gridOpacity: 0.18,
  },
  "system-design": {
    camX: 0,
    camY: 1.6,
    camZ: 7.4,
    coreX: 0,
    coreY: -0.1,
    coreScale: 1.24,
    distortion: 0.28,
    colorHex: "#ffb95f",
    secondaryHex: "#4cd7f6",
    gridOpacity: 0.34,
  },
  "tech-stack": {
    camX: 1.5,
    camY: 0.3,
    camZ: 11.2,
    coreX: -3.0,
    coreY: -0.2,
    coreScale: 0.85,
    distortion: 0.16,
    colorHex: "#4edea3",
    secondaryHex: "#4cd7f6",
    gridOpacity: 0.14,
  },
  credentials: {
    camX: -0.9,
    camY: 0.5,
    camZ: 10.2,
    coreX: 3.0,
    coreY: 0.1,
    coreScale: 0.9,
    distortion: 0.12,
    colorHex: "#ffb95f",
    secondaryHex: "#4edea3",
    gridOpacity: 0.12,
  },
  contact: {
    camX: 0,
    camY: 0.1,
    camZ: 8.2,
    coreX: 0,
    coreY: 0.35,
    coreScale: 1.18,
    distortion: 0.26,
    colorHex: "#4edea3",
    secondaryHex: "#4cd7f6",
    gridOpacity: 0.28,
  },
};
