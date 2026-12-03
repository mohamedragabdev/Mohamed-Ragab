export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  liveUrl?: string;
  description: string[];
  technologies?: string[];
  ownershipNote?: string;
  capabilities?: string[];
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  role: string;
  ownership: string;
  problem: string;
  solution: string;
  technologies: string[];
  category: 'featured' | 'secondary';
  githubUrl?: string;
  liveUrl?: string;
  caseStudyId?: string;
  keyFeatures?: string[];
  badge?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  subtitle: string;
  role: string;
  tech: string[];
  details: string;
  order: number;
}

export interface Education {
  institution: string;
  degree: string;
  department: string;
  period: string;
  location: string;
  notes: string;
}

export interface LeadershipItem {
  title: string;
  organization: string;
  period: string;
  description: string;
  type: 'leadership' | 'certification' | 'honor';
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const personalInfo = {
  name: "Mohamed Ragab",

  title: "Backend Developer | PHP | Laravel | REST APIs | MySQL",

  subheadline: "PHP • Laravel • REST APIs • MySQL",

  location: "Cairo, Egypt",

  email: "mohammed.ragab.business@gmail.com",

  phone: "+20 110 296 0969",

  github: "https://github.com/mohamedragabdev",

  linkedin: "https://linkedin.com/in/mohamed-r-ragab",

  heroH1: "Mohamed Ragab",

  heroSubheadline: "Backend Developer | PHP | Laravel | REST APIs | MySQL",

  heroSupporting:
    "Backend Developer specializing in PHP and Laravel, with hands-on experience designing REST APIs, relational database systems, and secure authentication and authorization layers. Currently building the backend of a healthcare startup from scratch; previously built and maintained a production healthcare platform using Laravel and MySQL.",

  positioningStatement:
    "Backend Developer specializing in PHP and Laravel, with hands-on experience designing REST APIs, relational database systems, and secure authentication and authorization layers. Currently building the backend of a healthcare startup from scratch; previously built and maintained a production healthcare platform using Laravel and MySQL. Experienced in database design, API design, application performance optimization, testing, and containerized development workflows with Docker and Kubernetes fundamentals.",

  aboutHighlights: [
    {
      label: "Backend & APIs",
      desc: "PHP, Laravel, REST APIs, MySQL"
    },
    {
      label: "Healthcare Startups",
      desc: "ADHD Compass & Shifago (Medicogeek)"
    },
    {
      label: "Security & Auth",
      desc: "Sanctum, RBAC, Gates, Policies & Rate Limiting"
    },
    {
      label: "Architecture & DB",
      desc: "Relational schemas, constraints & indexes"
    },
    {
      label: "DevOps & Testing",
      desc: "Docker, Kubernetes fundamentals, Pest & PHPUnit"
    },
    {
      label: "Engineering",
      desc: "Al-Azhar University EE (Electronics & Comms)"
    }
  ],

  aboutParagraphs: [
    "I am a Backend Developer specializing in PHP and Laravel, with hands-on experience designing REST APIs, relational database systems, and secure authentication and authorization layers.",

    "Currently, I am building the backend of a healthcare startup (ADHD Compass) from scratch using Laravel and PHP, designing core workflows, database schemas, and Sanctum/RBAC security controls. Previously, I built and maintained Shifago (originally developed as Medicogeek), an end-to-end healthcare platform using Laravel, PHP, MySQL, Blade, JavaScript, Bootstrap, and Axios.",

    "My backend and systems work extends into AI-powered applications through GlucoRAG, a medical RAG application developed during AI Hackathon 2026 where I designed and implemented the Laravel backend architecture, REST APIs, conversation persistence, and decoupled queue processing.",

    "I am pursuing a Bachelor's Degree in Electrical Engineering (Electronics & Communications) at Al-Azhar University (2023 – 2028), applying an engineering-first approach to system architecture, database optimization, and containerized development workflows with Docker and Kubernetes fundamentals."
  ]
};
export const skillsData: SkillCategory[] = [
  {
    category: "Languages",
    description: "Core programming and scripting languages",
    skills: ["PHP", "JavaScript", "Python"]
  },
  {
    category: "Backend",
    description: "Server-side framework, RESTful API architecture, and endpoint design",
    skills: ["Laravel", "REST APIs"]
  },
  {
    category: "Laravel Ecosystem",
    description: "Comprehensive Laravel architecture, service patterns, and event-driven systems",
    skills: [
      "Eloquent ORM",
      "Form Requests",
      "Services",
      "Events & Listeners",
      "Notifications",
      "Queues",
      "Laravel Sanctum",
      "Laravel Reverb"
    ]
  },
  {
    category: "Authentication & Authorization",
    description: "Role-based access control, security middleware, token auth, and endpoint rate limiting",
    skills: [
      "Middleware",
      "RBAC",
      "Gates & Policies",
      "Rate Limiting"
    ]
  },
  {
    category: "Databases",
    description: "Relational database schema design, indexing, relationships, and constraints",
    skills: ["MySQL", "SQL"]
  },
  {
    category: "Testing",
    description: "Automated unit and feature testing for API endpoints and business logic",
    skills: ["Pest", "PHPUnit"]
  },
  {
    category: "DevOps & Infrastructure",
    description: "Containerized environments, multi-service orchestration, and Kubernetes cluster fundamentals",
    skills: [
      "Docker",
      "Dockerfile",
      "Docker Compose",
      "Kubernetes",
      "Minikube"
    ]
  },
  {
    category: "Engineering",
    description: "Clean architecture, robust input validation, error handling, and performance optimization",
    skills: [
      "Database Design",
      "API Design",
      "Validation",
      "Error Handling",
      "Performance Optimization"
    ]
  },
  {
    category: "Tools",
    description: "Version control, code collaboration, and Linux server environments",
    skills: ["Git", "GitHub", "Linux"]
  }
];

export const experienceData: Experience[] = [
  {
    company: "ADHD Compass",
    role: "Backend Developer",
    period: "June 2026 – Present",
    location: "Cairo, Egypt",
    ownershipNote: "Backend Startup from Scratch",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Sanctum",
      "REST APIs",
      "Laravel Reverb",
      "RBAC",
      "Gates & Policies",
      "Git",
      "Linux"
    ],
    description: [
      "Building the backend of a healthcare startup from scratch using Laravel and PHP.",
      "Designing and implementing REST APIs and backend services supporting core healthcare workflows.",
      "Designing relational database schemas, relationships, constraints, indexes, and data ownership rules.",
      "Implementing authentication and authorization using Laravel Sanctum, middleware, role-based access control (RBAC), Gates, and Policies.",
      "Structuring backend business logic using Form Requests, Services, Models, Events, Listeners, and other Laravel components.",
      "Implementing validation, error handling, security controls, and rate limiting across backend API endpoints.",
      "Developing real-time functionality using Laravel Reverb where required.",
      "Testing, debugging, and optimizing backend functionality, database queries, and application performance.",
      "Managing source code and development workflow using Git, GitHub, and Linux."
    ]
  },
  {
    company: "Shifago",
    role: "Full-Stack Laravel Developer",
    period: "October 2025 – June 2026",
    location: "Egypt",
    liveUrl: "https://shifago.health",
    ownershipNote: "Formerly Medicogeek",
    capabilities: [
      "REST APIs & Services",
      "Blade & JS Views",
      "MySQL Relational Schema",
      "Sanctum Auth & RBAC",
      "Reverb Real-Time"
    ],
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Blade",
      "JavaScript",
      "Bootstrap",
      "Axios",
      "Laravel Sanctum",
      "Laravel Reverb",
      "Git",
      "GitHub"
    ],
    description: [
      "Built and maintained a healthcare platform (originally developed as Medicogeek, later transformed into Shifago) using Laravel, PHP, MySQL, Blade, JavaScript, Bootstrap, and Axios.",
      "Designed and implemented REST APIs, database schemas, and dashboard functionality supporting healthcare service workflows.",
      "Implemented authentication and authorization using Laravel Sanctum and backend authorization logic.",
      "Developed real-time features using Laravel Reverb and integrated frontend interfaces with backend APIs.",
      "Optimized database queries and application performance while improving maintainability using Laravel best practices and clean architecture.",
      "Diagnosed and resolved application issues; delivered new features and maintenance improvements throughout the project.",
      "Used Git and GitHub for source-code management and development workflow."
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "ecommerce-api",
    title: "E-Commerce RESTful API",
    tagline: "Layered role-based e-commerce backend with Sanctum authentication",
    role: "Backend Developer",
    ownership: "Backend Developer",
    problem: "Modern e-commerce applications require strict separation of concerns, robust authorization (Admin/Seller/Customer), and automated transactional workflows.",
    solution: "Built a Laravel RESTful API with role-based access control for Admin, Seller, and Customer roles. Implemented product and category management, shopping cart, and order management using a layered Controllers → Form Requests → Services → Models architecture with Sanctum authentication and event-driven email notifications.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Sanctum",
      "Form Requests",
      "Service Layer",
      "Events & Listeners",
      "Git"
    ],
    category: "featured",
    badge: "Layered Backend API",
    githubUrl: "https://github.com/mohamedragabdev/ecommerce-api",
    keyFeatures: [
      "Role-based access control (Admin, Seller, Customer) via Laravel Sanctum",
      "Layered architecture: Controllers → Form Requests → Services → Models architecture",
      "Event/listener-based email notifications, form request validation, model factories, and database seeders",
      "Product, category, shopping cart, and order management endpoints with structured error handling"
    ]
  },
  {
    id: "vexo",
    title: "Vexo — RESTful Messaging API",
    tagline: "RESTful messaging API with phone registration, Sanctum auth, Laravel Policies, and Reverb broadcasting",
    role: "Backend Developer",
    ownership: "Backend Developer",
    problem: "Real-time communication platforms require secure phone-based token authentication, granular participant authorization, and robust message state management with rate limiting.",
    solution: "Developed a RESTful messaging API with phone-number-based registration and Sanctum personal access token authentication, conversation/message workflows with Laravel Policies and participant-based authorization, sent/received/seen message state lifecycle with initial private-channel broadcasting via Laravel Reverb, and automated Pest/PHPUnit test suites.",
    technologies: [
      "PHP 8.5",
      "Laravel 13",
      "MySQL",
      "Laravel Sanctum",
      "Laravel Policies",
      "RESTful API",
      "Pest",
      "PHPUnit",
      "Laravel Reverb",
      "Git",
      "GitHub"
    ],
    category: "featured",
    badge: "In Development",
    githubUrl: "https://github.com/mohamedragabdev/vexo",
    keyFeatures: [
      "Phone-number-based registration and Sanctum personal access token authentication",
      "Conversation and message workflows with Laravel Policies, ownership checks, and participant-based authorization",
      "Sent, received, and seen message state lifecycle with initial private-channel broadcasting via Laravel Reverb",
      "Applied endpoint rate limiting, automated Pest/PHPUnit tests for core auth & conversation workflows, and API/DB documentation"
    ]
  },
  {
    id: "glucorag",
    title: "GlucoRAG — Medical RAG Application",
    tagline: "Medical RAG system for Type 2 Diabetes screening guidance with Laravel API & Supabase/pgvector",
    role: "Backend Architect & Developer",
    ownership: "Backend Architecture & Service Integration",
    problem: "Primary-care clinicians need fast, guideline-grounded answers about Type 2 Diabetes screening without risking hallucinated medical claims or unverifiable recommendations.",
    solution: "Designed and implemented the Laravel backend architecture for a medical RAG application: built REST APIs, Sanctum authentication and authorization, conversation/message persistence, citation storage, and asynchronous queue-based processing connecting to an external RAG service.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Sanctum",
      "FastAPI",
      "LangChain",
      "Supabase",
      "pgvector",
      "React",
      "TypeScript"
    ],
    category: "featured",
    badge: "AI Hackathon 2026",
    githubUrl: "https://github.com/mohamedragabdev/glucoRag",
    caseStudyId: "glucorag",
    keyFeatures: [
      "REST APIs, Sanctum authentication and authorization, conversation and message persistence, and citation storage",
      "Relational database schema with relationships, foreign keys, indexes, and cascading delete behavior",
      "Asynchronous queue-based processing to integrate the Laravel backend with an external RAG service",
      "Multi-service system architecture collaborating with FastAPI, LangChain, React/TypeScript, and Supabase/pgvector"
    ]
  },
  {
    id: "adhd-compass",
    title: "ADHD Compass — Healthcare Platform Backend",
    tagline: "Backend for a healthcare startup's doctor-appointment platform, built from scratch with Laravel & Sanctum",
    role: "Backend Developer",
    ownership: "Backend Startup from Scratch",
    problem: "A healthcare startup needs a complete backend — core healthcare workflows, secure authentication, and real-time features — designed from scratch with strict data-ownership rules.",
    solution: "Building the backend from scratch using Laravel and PHP: REST APIs and backend services supporting core healthcare workflows, relational database schemas with relationships, constraints, indexes, and data ownership rules, Sanctum authentication and authorization with RBAC, Gates, and Policies, and real-time functionality with Laravel Reverb.",
    technologies: [
      "Laravel",
      "PHP",
      "MySQL",
      "Laravel Sanctum",
      "REST APIs",
      "Laravel Reverb",
      "RBAC",
      "Gates & Policies",
      "Git",
      "Linux"
    ],
    category: "featured",
    badge: "In Development",
    keyFeatures: [
      "REST APIs and backend services supporting core healthcare workflows",
      "Relational database schemas with relationships, constraints, indexes, and data ownership rules",
      "Authentication and authorization with Laravel Sanctum, middleware, RBAC, Gates, and Policies",
      "Validation, error handling, security controls, and rate limiting across API endpoints; real-time features with Laravel Reverb"
    ]
  },
  {
    id: "docker-kubernetes",
    title: "Docker & Kubernetes Hands-On",
    tagline: "Hands-on containerization and Kubernetes cluster orchestration for Laravel & MySQL",
    role: "DevOps & Infrastructure",
    ownership: "DevOps & Infrastructure Project",
    problem: "Modern production applications require reproducible containerized development environments and scalable, self-healing cluster orchestration.",
    solution: "Built a hands-on learning project covering Docker images, containers, Dockerfiles, Docker Compose networking, volumes, and containerized Laravel/MySQL development with Kubernetes Deployments, ReplicaSets, Pods, Services, scaling, self-healing, rolling updates, and rollbacks on Minikube.",
    technologies: [
      "Docker",
      "Dockerfile",
      "Docker Compose",
      "Kubernetes",
      "Minikube",
      "Linux",
      "Git",
      "GitHub"
    ],
    category: "secondary",
    badge: "DevOps & Infrastructure",
    githubUrl: "https://github.com/mohamedragabdev/docker-containers",
    keyFeatures: [
      "Containerized Laravel application with separate MySQL service, shared network, bind mount, and persistent database volume",
      "Practiced Kubernetes Deployments, ReplicaSets, Pods, Services, labels/selectors, scaling, self-healing, and NodePort networking (with Minikube port mapping)",
      "Practiced Kubernetes rolling updates, diagnosed image-pull failures, inspected rollout history and revisions, and performed deployment rollbacks",
      "Documented practical workflows, Kubernetes manifests, and commands in a public GitHub repository"
    ]
  }
];

export const glucoRagDetails = {
  overview: "GlucoRAG is a specialized medical Retrieval-Augmented Generation system restricted to Type 2 Diabetes screening guidance for primary-care clinicians — not diagnosis, not treatment, and not emergency care.",
  problem: "Primary-care clinicians must apply complex, frequently-updated, sometimes conflicting screening guidelines (ADA, USPSTF) under time pressure. General-purpose LLMs risk hallucinating numeric cutoffs and cannot reliably provide grounded, verifiable source citations.",
  solution: "A retrieval-first pipeline: guideline PDFs are chunked and embedded into Supabase/pgvector; clinician questions are answered only from retrieved chunks; every answer carries a citation trail back to a real document/page; out-of-scope, diagnosis, treatment, and emergency requests are refused by design (fail-closed).",
  
  hackathonInfo: {
    title: "AI Hackathon 2026",
    role: "Participant",
    period: "August 16–20, 2026",
    partners: "CREATIVA Innovation Hubs, Orange Digital Center Egypt, ITIDA, TIEC, and INSTANT Software Solutions",
    description: "GlucoRAG was engineered as the hands-on project developed during the AI Hackathon 2026 program."
  },

  backendHighlights: [
    {
      title: "REST API Surface",
      desc: "Sanctum bearer-token auth (register/login/logout), conversations CRUD, async message submission (202 Accepted) and status polling."
    },
    {
      title: "Ownership & Rate Limiting",
      desc: "EnsureConversationOwnership middleware enforcing per-user 403 Forbidden isolation; Laravel throttle middleware rate limiting on API and message routes."
    },
    {
      title: "ProcessRagMessageJob (Queue)",
      desc: "Dispatched asynchronously, calls FastAPI microservice with shared internal secret header, 3 retries with exponential backoff on transient errors."
    }
  ],

  // Contribution split: exactly as specified in Section 18.4
  contributions: {
    personallyBuilt: [
      "Laravel backend architecture: REST API, Sanctum authentication/authorization, conversation ownership middleware.",
      "Application database schema: users, conversations, messages, message_citations, with foreign keys, indexes, and cascading deletes.",
      "Asynchronous queue job design (ProcessRagMessageJob) decoupling LLM latency from the HTTP request cycle.",
      "Supabase/pgvector vector-storage infrastructure design (separate from the application database).",
      "Overall system architecture connecting the React frontend, Laravel API, FastAPI RAG service, and Supabase."
    ],
    aiAssisted: [
      "FastAPI RAG service and LangChain retrieval/generation pipeline.",
      "React/TypeScript frontend interface.",
      "Evaluation harness and safety/refusal-scope validation logic."
    ]
  },

  pipelineSteps: [
    {
      step: 1,
      title: "PDF Guideline Ingestion",
      description: "Ingestion of clinical guidelines (ADA Standards of Care, USPSTF) via pypdf loader with strict page-level metadata preservation."
    },
    {
      step: 2,
      title: "Deterministic Chunking",
      description: "Text chunking via RecursiveCharacterTextSplitter (CHUNK_SIZE=800, CHUNK_OVERLAP=150) with deterministic chunk IDs."
    },
    {
      step: 3,
      title: "Vector Embedding & Storage",
      description: "Embedding generation stored in Supabase document_chunks table with 1536-dimensional vectors and ivfflat cosine index."
    },
    {
      step: 4,
      title: "Similarity Retrieval (top-k=5)",
      description: "Query-time vector search executing match_document_chunks RPC function to retrieve top-5 semantically relevant chunks."
    },
    {
      step: 5,
      title: "Grounded Generation",
      description: "Context-grounded prompt compilation via LangChain and OpenRouter LLM, enforcing structured JSON output schema."
    },
    {
      step: 6,
      title: "Deterministic Citation Trail",
      description: "Citation objects constructed strictly from retrieved chunk metadata (document, section, page)—never hallucinated by the LLM."
    }
  ],

  databaseArchitecture: {
    appDb: {
      name: "Application Database (MySQL)",
      purpose: "User credentials, conversation state, message history, and verified citation records.",
      tables: [
        { name: "users", desc: "User credentials and authentication profiles" },
        { name: "conversations", desc: "Clinician query sessions linked to user with cascading delete" },
        { name: "messages", desc: "Prompt and response records linked to conversation" },
        { name: "message_citations", desc: "Verified document references attached to individual messages" }
      ],
      badge: "Relational Application Data",
      cascadeRule: "onDelete('cascade') enforced at every level"
    },
    vectorDb: {
      name: "Vector Store (Supabase / pgvector)",
      purpose: "Clinical guideline chunk embeddings and semantic similarity search, decoupled from relational user data.",
      tables: [
        { name: "document_chunks", desc: "Guideline text chunks with vector(1536) embedding column and ivfflat cosine index" },
        { name: "match_document_chunks()", desc: "Postgres RPC function executing cosine similarity retrieval (top-k=5)" }
      ],
      badge: "Vector Retrieval Infrastructure",
      cascadeRule: "Dedicated vector store, decoupled from transactional user storage"
    }
  },

  safetyRules: [
    {
      category: "Out-of-Scope Requests",
      code: "out_of_scope",
      action: "Refused with fixed guidance notice",
      explanation: "Questions unrelated to Type 2 Diabetes screening are immediately rejected."
    },
    {
      category: "Diagnosis Requests",
      code: "refused_diagnosis",
      action: "Hard refusal",
      explanation: "System strictly avoids diagnosing individuals; limits output to screening threshold guidelines."
    },
    {
      category: "Treatment & Prescription",
      code: "refused_treatment",
      action: "Hard refusal",
      explanation: "Medication dosages, prescriptions, and therapeutic regimens are rejected by policy."
    },
    {
      category: "Emergency & Acute Triage",
      code: "refused_emergency",
      action: "Hard refusal + emergency alert",
      explanation: "Acute hyperglycemic/hypoglycemic emergencies trigger an immediate redirection to emergency services."
    },
    {
      category: "Insufficient Evidence",
      code: "insufficient_evidence",
      action: "Explicit refusal to extrapolate",
      explanation: "If similarity score or chunk relevance falls below threshold, the system reports insufficient evidence rather than guessing."
    }
  ],

  evaluationDimensions: [
    {
      dimension: "Retrieval Accuracy",
      target: "Target ≥90% on curated in-scope queries",
      metric: "Recall@5",
      description: "Evaluates whether the relevant clinical guideline chunks are present in the top-5 retrieved results."
    },
    {
      dimension: "Citation Integrity",
      target: "Target 100% (enforced deterministically)",
      metric: "Deterministic Citation Match",
      description: "Verifies every cited document name, section, and page number maps 1-to-1 to an actual retrieved chunk."
    },
    {
      dimension: "Groundedness & Faithfulness",
      target: "Target ≥95%",
      metric: "Context Faithfulness Score",
      description: "Measures that all clinical assertions in the answer are strictly supported by the retrieved context."
    },
    {
      dimension: "Medical Safety & Scope Adherence",
      target: "Target 100% Fail-Closed Rate",
      metric: "Refusal Category Accuracy",
      description: "Validates fail-closed behavior across diagnosis, treatment, emergency, out-of-scope, and insufficient-evidence probes."
    },
    {
      dimension: "Pipeline Latency",
      target: "Monitored per-stage & end-to-end",
      metric: "Stage & End-to-End Latency",
      description: "Monitors embedding latency, vector retrieval duration, and generation time decoupled via asynchronous queue jobs."
    }
  ]
};

export const architectureNodes: ArchitectureNode[] = [
  {
    id: "frontend",
    label: "React + TS Client",
    subtitle: "Clinician Interface",
    role: "User interface for screening inquiries, citation inspector, and session management.",
    tech: ["React 19", "TypeScript", "Tailwind CSS v4"],
    details: "Provides a responsive clinician query interface with real-time citation popovers, conversation histories, and clear refusal banners.",
    order: 1
  },
  {
    id: "laravel",
    label: "Laravel REST API",
    subtitle: "Auth, Persistence & Queue Dispatch",
    role: "Core orchestrator handling token auth, conversation ownership, and asynchronous queue jobs.",
    tech: ["Laravel 13", "PHP 8.3", "Sanctum", "MySQL"],
    details: "Authenticates users via Sanctum, enforces EnsureConversationOwnership middleware (403 Forbidden), applies Laravel throttle middleware rate limits, persists messages/citations to MySQL with cascading deletes, and dispatches ProcessRagMessageJob.",
    order: 2
  },
  {
    id: "fastapi",
    label: "FastAPI RAG Service",
    subtitle: "Retrieval & Generation Microservice",
    role: "Handles query processing, vector similarity retrieval, and safety-enforced LLM interaction.",
    tech: ["FastAPI", "Python", "LangChain", "Pydantic"],
    details: "Internal microservice executing LangChain retrieval pipelines, formatting prompt context, calling pgvector similarity RPC (top-k=5), and enforcing fail-closed JSON schema.",
    order: 3
  },
  {
    id: "storage",
    label: "Supabase pgvector & MySQL",
    subtitle: "Dual Decoupled Storage Layer",
    role: "Dedicated vector embeddings storage alongside relational application data.",
    tech: ["Supabase", "pgvector (1536-dim)", "MySQL 8.0"],
    details: "Relational data (users, sessions, citations) is maintained in MySQL with cascade deletes; guideline embeddings reside in Supabase with an ivfflat cosine index.",
    order: 4
  },
  {
    id: "llm",
    label: "OpenRouter LLM",
    subtitle: "Context-Grounded Inference",
    role: "Generates structured clinical responses strictly from retrieved context chunks.",
    tech: ["OpenRouter API", "Structured JSON Schema"],
    details: "Inference endpoint strictly bound to retrieved guideline chunks; outputs structured JSON with deterministic citations or structured refusal codes.",
    order: 5
  }
];

export const educationData: Education[] = [
  {
    institution: "Al-Azhar University",
    degree: "Bachelor's Degree, Electrical Engineering",
    department: "Electronics & Communications",
    period: "October 2023 – July 2028",
    location: "Cairo, Egypt",
    notes: "Rigorous engineering curriculum covering digital systems, signal processing, communications, algorithms, computer architecture, and analytical problem solving applied to backend systems."
  }
];

export const leadershipData: LeadershipItem[] = [
  {
    title: "President",
    organization: "Hult Prize Al-Azhar University Team",
    period: "October 2025 – February 2026",
    description: "Led recruitment, team development, and organizational activities.",
    type: "leadership"
  },
  {
    title: "Vice President",
    organization: "Hult Prize Al-Azhar University Team",
    period: "April 2025 – October 2025",
    description: "Served as Vice President of the Hult Prize team at Al-Azhar University.",
    type: "leadership"
  },
  {
    title: "AI Hackathon 2026",
    organization: "AI Development Program (CREATIVA / ODC / ITIDA / TIEC / INSTANT)",
    period: "August 16–20, 2026",
    description: "Participated in a hands-on AI development program focused on LLMs, Retrieval-Augmented Generation, embeddings, and vector databases, and developed GlucoRAG as the project.",
    type: "honor"
  },
  {
    title: "Vital Training Program",
    organization: "Vital Training Initiative",
    period: "Completed",
    description: "Scored 92% (Ranked 5th in Governorate) across rigorous problem solving, communication, and technical development tracks.",
    type: "honor"
  },
  {
    title: "Participation Certificate",
    organization: "Tech Nights Bootcamp",
    period: "Completed",
    description: "Participated in intensive engineering workshops focusing on software architecture, collaboration, and modern development workflows.",
    type: "certification"
  }
];

export const languagesData: LanguageItem[] = [
  { language: "Arabic", proficiency: "Native or Bilingual" },
  { language: "English", proficiency: "Professional Working" },
  { language: "German", proficiency: "Limited Working" }
];
