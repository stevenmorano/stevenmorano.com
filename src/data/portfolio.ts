export type PortfolioCategoryId =
  | "ai-automation"
  | "business-systems"
  | "product-development"
  | "data-visualization"
  | "marketing-ecommerce"
  | "browser-extensions";

export type PortfolioKind = "project" | "case-study";

export type DevelopmentStatus =
  | "Active"
  | "Functional Beta"
  | "Prototype"
  | "In Development"
  | "Case Study";

export type PortfolioMedia = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type PortfolioVideo = {
  src: string;
  poster: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

export type TechnicalBreakdown = {
  languagesAndFrameworks: string[];
  databasesAndAuth?: string[];
  apisAndIntegrations?: string[];
  aiModelsAndPlatforms?: string[];
  hostingAndInfrastructure?: string[];
  automationAndWorkflows?: string[];
  developmentTools: string[];
};

export type PortfolioItem = {
  slug: string;
  name: string;
  kind: PortfolioKind;
  eyebrow: string;
  shortDescription: string;
  detailedDescription: string[];
  problem: string;
  solution: string;
  myContribution: string;
  categories: PortfolioCategoryId[];
  status: DevelopmentStatus;
  accessNote?: string;
  coverImage: PortfolioMedia;
  screenshots: PortfolioMedia[];
  videoPreview?: PortfolioVideo;
  repoUrl?: string;
  liveDemoUrl?: string;
  featured: boolean;
  featuredOrder?: number;
  technical: TechnicalBreakdown;
};

export const portfolioCategories: readonly {
  id: PortfolioCategoryId;
  label: string;
}[] = [
  { id: "ai-automation", label: "AI & Automation" },
  { id: "business-systems", label: "Business Systems" },
  { id: "product-development", label: "Product & App Dev" },
  { id: "data-visualization", label: "Data Visualization" },
  { id: "marketing-ecommerce", label: "Marketing & Ecommerce" },
  { id: "browser-extensions", label: "Browser Extensions & Utilities" },
] as const;

export function getCategoryLabel(id: PortfolioCategoryId): string {
  return (
    portfolioCategories.find((category) => category.id === id)?.label ?? id
  );
}

export const portfolioItems: readonly PortfolioItem[] = [
  {
    slug: "visibilityiq",
    name: "VisibilityIQ",
    kind: "project",
    eyebrow: "SEO, AEO & GEO Audit Platform",
    shortDescription:
      "A technical website audit prototype that inspects observable SEO, accessibility, and AI-search (AEO/GEO) readiness signals across single pages or bounded same-host samples.",
    detailedDescription: [
      "VisibilityIQ evaluates how both traditional search engines and modern AI answer engines interpret a website's HTML structure, metadata, semantic hierarchy, and crawlable evidence.",
      "The application supports single-page audits as well as bounded multi-page site sampling (up to 15 internal pages), backed by deterministic HTML parsing with Cheerio, public fixture sample reports, and a Supabase-backed worker queue architecture for saved sites.",
    ],
    problem:
      "Marketing teams increasingly need to evaluate not only classic technical SEO and accessibility, but also whether their pages present clear, structured signals for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) without relying on opaque black-box scores.",
    solution:
      "Built an evidence-first audit tool that runs transparent, check-by-check HTML inspections, categorizes findings by severity, and separates SEO, AEO, and GEO perspectives with clear remediation guidance.",
    myContribution:
      "Designed the audit rubric, user experience, multi-page sampling workflow, fixture-based sample reports, and Supabase-backed persistence architecture through iterative AI-assisted development.",
    categories: ["marketing-ecommerce", "ai-automation", "data-visualization"],
    status: "Prototype",
    accessNote: "Local prototype · Sample report captured from built-in HTML fixtures",
    coverImage: {
      src: "/portfolio/visibilityiq/cover.webp",
      alt: "VisibilityIQ audit overview showing SEO, AEO, and GEO scores for a sample website",
      caption: "VisibilityIQ overview highlighting SEO, AEO, and GEO audit perspectives on a fixture sample.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/visibilityiq/landing.webp",
        alt: "VisibilityIQ landing screen with URL input and internal page sampling option",
        caption: "Audit entry workflow with single-page or bounded same-host sampling controls.",
        width: 1440,
        height: 900,
      },
      {
        src: "/portfolio/visibilityiq/checks.webp",
        alt: "VisibilityIQ detailed audit perspectives and technical check coverage",
        caption: "Three-perspective breakdown separating search, answer engine, and generative AI signals.",
        width: 1440,
        height: 900,
      },
    ],
    featured: true,
    featuredOrder: 1,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
      databasesAndAuth: ["Supabase (PostgreSQL & Auth)", "PGlite (local testing)"],
      apisAndIntegrations: ["Cheerio HTML parser", "Same-host HTTP sampler"],
      aiModelsAndPlatforms: ["AEO / GEO readiness heuristics"],
      hostingAndInfrastructure: ["Local Node.js worker queue", "Next.js App Router"],
      automationAndWorkflows: ["Bounded multi-page crawl queue", "Fixture-based regression checks"],
      developmentTools: ["Codex", "ESLint", "TypeScript compiler", "tsx"],
    },
  },
  {
    slug: "mission-control",
    name: "Mission Control",
    kind: "project",
    eyebrow: "AI & Development Command Center",
    shortDescription:
      "A private, local-first command center for tracking AI coding allowances, reset cycles, local development workspaces, and cross-platform infrastructure in one operational view.",
    detailedDescription: [
      "Mission Control was built to solve a real operational workflow problem: managing dozens of active projects, multiple AI coding platforms, subscription reset windows, and cloud deployment states across GitHub, Vercel, Supabase, and Cloudflare.",
      "The application combines a Next.js 16 interface with local SQLite persistence, Windows DPAPI owner authentication, a silent local companion service, reset-cycle analytics, a personalized model advisor, and live Google Calendar synchronization for AI reset reminders.",
    ],
    problem:
      "Working across multiple AI assistants and dozens of local and hosted repositories creates constant context-switching overhead, opaque rate-limit resets, and fragmented visibility into project status.",
    solution:
      "Built a unified local-first dashboard with read-only infrastructure discovery, structured project handoffs, reset-cycle tracking, and a safe synthetic demo mode for non-sensitive previews.",
    myContribution:
      "Conceived the product architecture, data model, local-first privacy boundaries, calendar sync workflow, and UI/UX across 7 roadmap phases using AI-assisted engineering.",
    categories: ["ai-automation", "business-systems", "product-development"],
    status: "Active",
    accessNote: "Private repository · Local-only internal tool (screenshots captured in synthetic demo mode)",
    coverImage: {
      src: "/portfolio/mission-control/cover.webp",
      alt: "Mission Control overview dashboard in synthetic demo mode showing AI capacity and active projects",
      caption: "Overview dashboard running in synthetic demo mode with project continuity and allowance tracking.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/mission-control/models.webp",
        alt: "Mission Control Models and Tools view in synthetic demo mode",
        caption: "Models & Tools directory for comparing AI platforms and launching workflows.",
        width: 1440,
        height: 900,
      },
      {
        src: "/portfolio/mission-control/ai-usage.webp",
        alt: "Mission Control AI Usage analytics view in synthetic demo mode",
        caption: "AI Usage view structured around reset cycles and provider-specific quotas.",
        width: 1440,
        height: 900,
      },
    ],
    featured: true,
    featuredOrder: 2,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zod"],
      databasesAndAuth: ["Node.js SQLite (local-first)", "Windows DPAPI owner auth", "Supabase"],
      apisAndIntegrations: [
        "Google Calendar API",
        "GitHub CLI discovery",
        "Vercel & Supabase snapshots",
        "Cloudflare read-only monitoring",
      ],
      aiModelsAndPlatforms: ["Multi-provider AI allowance & model advisor tracking"],
      hostingAndInfrastructure: ["Local loopback service (127.0.0.1)", "Windows background companion"],
      automationAndWorkflows: ["Automated workspace discovery", "Live Google Calendar reset sync"],
      developmentTools: ["Codex", "Antigravity", "ESLint", "Node.js test runner"],
    },
  },
  {
    slug: "threads-content-engine",
    name: "Threads Content Engine",
    kind: "project",
    eyebrow: "Human-Gated Marketing AI Workflow",
    shortDescription:
      "An AI-assisted research and drafting workspace for Meta Threads that discovers public posts via official APIs, analyzes sources with OpenAI, checks lexical similarity, and routes drafts through manual approval.",
    detailedDescription: [
      "Threads Content Engine is a Phase 1 private research studio designed around strict compliance, provenance, and editorial control rather than automated spam publishing.",
      "It connects to Meta's official Threads API using OAuth with CSRF protection and AES-256-GCM encrypted token storage, stores deduplicated discoveries in Supabase with Row Level Security, generates structured analysis and original drafts through the OpenAI Responses API, runs a deterministic lexical similarity gate, and holds every draft for human review.",
    ],
    problem:
      "Social content teams want AI leverage for topic research and drafting without risking unoriginal copy, opaque source attribution, or automated publishing mistakes.",
    solution:
      "Engineered a human-in-the-loop research and drafting pipeline where unavailable Meta API engagement metrics stay explicitly nullable, every draft retains source provenance, and nothing publishes automatically in Phase 1.",
    myContribution:
      "Defined the editorial workflow, compliance and privacy architecture (including signed Meta deauthorization and data-deletion callbacks), ranking logic, similarity safeguards, and database schema.",
    categories: ["ai-automation", "marketing-ecommerce", "business-systems"],
    status: "Prototype",
    accessNote: "Public repository · Phase 1 pending Meta App Review (no open public demo)",
    coverImage: {
      src: "/portfolio/threads-content-engine/cover.webp",
      alt: "Threads Content Engine Phase 1 system architecture diagram",
      caption: "Verified Phase 1 pipeline from Threads API keyword search through OpenAI synthesis and manual approval.",
      width: 1440,
      height: 900,
    },
    screenshots: [],
    repoUrl: "https://github.com/stevenmorano/threads-content-engine",
    featured: true,
    featuredOrder: 3,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zod"],
      databasesAndAuth: ["Supabase (PostgreSQL, Auth & RLS)", "AES-256-GCM token encryption"],
      apisAndIntegrations: ["Meta Threads API (OAuth & keyword search)", "Signed Meta webhook callbacks"],
      aiModelsAndPlatforms: ["OpenAI Responses API (structured Zod outputs)"],
      hostingAndInfrastructure: ["Vercel", "Supabase Cloud"],
      automationAndWorkflows: ["Deduplicated discovery pipeline", "Lexical similarity gate", "Manual review queue & audit log"],
      developmentTools: ["Codex", "Vitest", "ESLint", "TypeScript compiler"],
    },
  },
  {
    slug: "field-atlas",
    name: "Field Atlas",
    kind: "project",
    eyebrow: "Geospatial Mapping Application",
    shortDescription:
      "A local-first geospatial web app that anchors historic, illustrated, trail, and park image maps to real-world coordinates so users can view live GPS and warped comparisons directly on them.",
    detailedDescription: [
      "Field Atlas brings live browser GPS to non-standard raster maps whose scale, projection, or illustration style does not match standard street maps.",
      "Users can upload high-resolution map images, place numbered landmark pairs against MapLibre street/satellite basemaps, refine alignment progressively with similarity, affine, and triangulated piecewise-affine transforms (powered by d3-delaunay), store drafts offline in IndexedDB, and optionally back up or publish maps through Supabase and S3-compatible storage.",
    ],
    problem:
      "Trailhead kiosks, historic atlases, and illustrated park maps contain rich local context that standard map apps lack, but they cannot show your live GPS location without specialized desktop GIS software.",
    solution:
      "Created a browser-native georeferencing studio and discovery shelf with deep-zoom anchoring, triangulated warping, offline-first IndexedDB storage, and account-gated cloud publishing.",
    myContribution:
      "Led product design, geospatial alignment UX (including mobile two-finger gestures), offline-first storage architecture, and iterative implementation with AI-assisted development.",
    categories: ["product-development", "data-visualization"],
    status: "Functional Beta",
    coverImage: {
      src: "/portfolio/field-atlas/cover.webp",
      alt: "Field Atlas landing page showing community georeferenced maps and anchor pins",
      caption: "Field Atlas homepage introducing landmark-based image map georeferencing.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/field-atlas/discover.webp",
        alt: "Field Atlas public map discovery shelf",
        caption: "Public map discovery shelf with search and offline/compare access.",
        width: 1440,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/field-atlas",
    liveDemoUrl: "https://field-atlas-phi.vercel.app",
    featured: true,
    featuredOrder: 4,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "MapLibre GL", "d3-delaunay"],
      databasesAndAuth: ["IndexedDB (local-first drafts)", "Supabase (Auth & metadata)"],
      apisAndIntegrations: ["Browser Geolocation API", "AWS S3 SDK presigned storage", "Sharp image processing"],
      hostingAndInfrastructure: ["Vercel", "Supabase", "S3-compatible object storage"],
      automationAndWorkflows: ["Debounced offline autosave", "Piecewise-affine coordinate transforms"],
      developmentTools: ["Codex", "Vitest", "ESLint", "TypeScript compiler"],
    },
  },
  {
    slug: "floorplan-digitizer",
    name: "Floorplan Digitizer & CAD Engine",
    kind: "project",
    eyebrow: "Browser-Native CAD & Vision AI",
    shortDescription:
      "A browser-based vector CAD tool that turns uploaded floorplan images into calibrated, editable layouts with manual wall/room drawing, snapping grids, and optional Gemini vision auto-tracing.",
    detailedDescription: [
      "Floorplan Digitizer & CAD Engine lets users upload a raw blueprint or listing floorplan, calibrate a real-world pixel-to-foot scale, and build clean, editable vector layouts directly in the browser.",
      "It supports manual wall drawing, resizable room blocks with live dimension readouts, configurable snapping grids, a full Undo/Redo history stack, JSON project save/load, PNG blueprint export, and optional Google Gemini multimodal auto-tracing.",
    ],
    problem:
      "Real estate floorplans and apartment sketches are usually static, uneditable images that make space planning and room measurement tedious without heavyweight CAD software.",
    solution:
      "Built a lightweight React + Vite vector canvas combining precise manual CAD controls (scale calibration, orthogonal shift-drawing, snapping grids) with optional Gemini vision room extraction.",
    myContribution:
      "Designed the CAD interaction model, coordinate scaling math, snapping grid UX, JSON/PNG portability, and Gemini vision integration.",
    categories: ["ai-automation", "product-development", "data-visualization"],
    status: "Prototype",
    coverImage: {
      src: "/portfolio/floorplan-digitizer/cover.webp",
      alt: "Floorplan Digitizer & CAD Engine workspace with uploaded blueprint and drawing tools",
      caption: "Browser CAD workspace with uploaded floorplan, snapping controls, and room/wall tool palette.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/floorplan-digitizer/editor.webp",
        alt: "Floorplan Digitizer canvas during manual wall and room block placement",
        caption: "Interactive canvas supporting wall drawing, room blocks, undo/redo, and PNG/JSON export.",
        width: 1440,
        height: 900,
      },
    ],
    videoPreview: {
      src: "/portfolio/floorplan-digitizer/demo.webm",
      poster: "/portfolio/floorplan-digitizer/cover.webp",
      alt: "Short walkthrough showing floorplan upload, room block placement, and wall drawing",
      caption: "Live local recording demonstrating blueprint upload and manual CAD drawing tools.",
      width: 1280,
      height: 800,
    },
    repoUrl: "https://github.com/stevenmorano/floorplan-digitizer",
    liveDemoUrl: "https://floorplan-digitizer.vercel.app",
    featured: true,
    featuredOrder: 5,
    technical: {
      languagesAndFrameworks: ["React 19", "Vite 8", "JavaScript", "HTML5 Canvas / Vector CAD", "CSS"],
      apisAndIntegrations: ["Google Generative AI SDK (@google/generative-ai)", "File & Canvas Export APIs"],
      aiModelsAndPlatforms: ["Google Gemini Vision (gemini-2.0-flash)"],
      hostingAndInfrastructure: ["Vercel (static client bundle)"],
      automationAndWorkflows: ["AI blueprint auto-trace", "Browser-native Undo/Redo state stack"],
      developmentTools: ["Antigravity", "Vite", "Oxlint"],
    },
  },
  {
    slug: "above-ave-crm-automation",
    name: "Above Ave — CRM & Marketing Automation",
    kind: "case-study",
    eyebrow: "Professional Case Study · 2022–2023",
    shortDescription:
      "Built GoHighLevel CRM and marketing automation systems from scratch while overseeing ~10 team members and $100K–$300K in monthly ad spend as Director of Marketing Operations.",
    detailedDescription: [
      "At Above Ave, an online education and consulting business, I served as Director of Marketing Operations responsible for connecting paid acquisition, funnel development, CRM infrastructure, and sales follow-up into one accountable operating system.",
      "I architected and implemented the company's GoHighLevel systems from scratch—integrating lead capture, CRM pipelines, email and SMS automation, lead routing, appointment scheduling, and sales workflows—while managing and overseeing approximately 10 team members across video production, appointment setting, funnel development, and advertising operations.",
    ],
    problem:
      "High monthly ad spend ($100K–$300K/mo) and multiple creative, funnel, and appointment-setting teams require tight CRM discipline; without unified routing and automated follow-up, leads leak between marketing and sales.",
    solution:
      "Built an end-to-end GoHighLevel CRM and lifecycle automation architecture from the ground up, standardizing lead ingestion, speed-to-lead SMS/email workflows, calendar booking, pipeline hygiene, and cross-team handoffs.",
    myContribution:
      "Owned marketing operations strategy and hands-on GoHighLevel system buildout while directly overseeing ~10 team members across video production, funnel development, ad operations, and appointment setting.",
    categories: ["marketing-ecommerce", "business-systems", "ai-automation"],
    status: "Case Study",
    accessNote: "Professional employment case study · Diagram illustrates verified system architecture (no confidential client data)",
    coverImage: {
      src: "/portfolio/above-ave-crm-automation/cover.webp",
      alt: "Architecture diagram of Above Ave CRM, lead routing, and marketing automation system",
      caption: "Operational architecture connecting paid media, funnels, GoHighLevel CRM, lifecycle automation, and sales workflows.",
      width: 1440,
      height: 900,
    },
    screenshots: [],
    featured: true,
    featuredOrder: 6,
    technical: {
      languagesAndFrameworks: ["Funnel & landing page architecture", "Webhook & field-mapping logic"],
      databasesAndAuth: ["GoHighLevel CRM database & pipeline stages"],
      apisAndIntegrations: ["Paid media lead ingestion", "Calendar scheduling", "SMS & email delivery"],
      automationAndWorkflows: [
        "GoHighLevel built from scratch",
        "Automated lead routing",
        "Email & SMS lifecycle sequences",
        "Appointment scheduling & sales handoff workflows",
      ],
      developmentTools: ["Cross-functional team oversight (~10 members)", "Ad operations & funnel QA"],
    },
  },
  {
    slug: "dayline",
    name: "Dayline",
    kind: "project",
    eyebrow: "Adaptive Daily Planner & Scheduler",
    shortDescription:
      "An adaptive task, habit, and calendar scheduling prototype designed to combine task management and intelligent time-blocking in one calm, low-friction daily workspace.",
    detailedDescription: [
      "Dayline explores combining structured task management with adaptive calendar time-blocking so users can decide what to work on next without manually rebuilding their schedule every time plans shift.",
      "The local prototype supports drag-and-drop and edge-resizable calendar blocks across Day, 3-Day, and Week views, universal Start Now rescheduling around locked commitments, an optional Focus mode, browser-local IndexedDB persistence, account-isolated Supabase cloud sync with conflict checks, and read-only external Google Calendar event rendering.",
    ],
    problem:
      "Many adults juggle separate task lists and calendars—when a meeting runs long or priorities change, rigid schedules collapse and require tedious manual replanning.",
    solution:
      "Built an interactive scheduling engine with locked vs. flexible blocks, instant replanning around fixed commitments, clean keyboard/mobile controls, and offline-first local storage with optional cloud sync.",
    myContribution:
      "Defined product architecture, scheduling rules, manual drag/resize interactions, conflict-safe sync model, and automated test coverage across 40+ iterative milestones.",
    categories: ["product-development", "business-systems", "ai-automation"],
    status: "In Development",
    accessNote: "Private repository · Local prototype (screenshots captured using built-in synthetic Sample Day)",
    coverImage: {
      src: "/portfolio/dayline/cover.webp",
      alt: "Dayline Today workspace in synthetic Sample Day mode showing tasks and split calendar",
      caption: "Today view combining daily availability, prioritized tasks, and a live split calendar.",
      width: 1440,
      height: 920,
    },
    screenshots: [
      {
        src: "/portfolio/dayline/calendar.webp",
        alt: "Dayline calendar view showing locked commitments and flexible task blocks",
        caption: "Calendar view with locked commitments, resizable blocks, and conflict awareness.",
        width: 1440,
        height: 920,
      },
      {
        src: "/portfolio/dayline/editor.webp",
        alt: "Dayline block and task details editor",
        caption: "Task and schedule detail controls supporting quick time/duration adjustments.",
        width: 1440,
        height: 950,
      },
    ],
    featured: false,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
      databasesAndAuth: ["IndexedDB (idb)", "Supabase (Auth & RLS cloud workspace sync)"],
      apisAndIntegrations: ["Google Calendar read-only event integration"],
      automationAndWorkflows: ["Adaptive schedule regeneration", "Universal Start Now replanning", "Conflict-safe sync checksums"],
      developmentTools: ["Codex", "Playwright", "Node.js test runner", "fake-indexeddb", "ESLint"],
    },
  },
  {
    slug: "homekeep",
    name: "HomeKeep",
    kind: "project",
    eyebrow: "Home Operations & Maintenance OS",
    shortDescription:
      "A homeowner operating system prototype for tracking major property systems, service passports, completed maintenance history, and missing asset details.",
    detailedDescription: [
      "HomeKeep organizes a property's physical infrastructure—HVAC, roof, water heater, appliances, and service records—into a clear visual home-health dashboard.",
      "Built on Next.js and Supabase with Row Level Security, the prototype supports authenticated multi-property setups, duplicate asset prevention, system detail passports, and completed maintenance and repair logging.",
    ],
    problem:
      "Homeowners rarely keep structured records of appliance install dates, service history, or upcoming checks, turning routine upkeep and repairs into guesswork.",
    solution:
      "Designed a mobile-first home health dashboard and asset passport model that surfaces missing system details and records maintenance history in a structured relational database.",
    myContribution:
      "Designed the asset-health scoring UX, Supabase RLS schema, mobile-first workflows, and QA test suite using AI-assisted development.",
    categories: ["product-development", "business-systems"],
    status: "Prototype",
    accessNote: "Public repository · Prototype (mobile QA captures use synthetic Testville property data)",
    coverImage: {
      src: "/portfolio/homekeep/cover.webp",
      alt: "HomeKeep mobile interface showcase displaying Home Health score, Home Systems list, and Service Passport",
      caption: "Three-screen mobile overview: Home Health dashboard, Systems inventory, and Service Passport.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/homekeep/dashboard-mobile.webp",
        alt: "HomeKeep mobile home health dashboard",
        caption: "Home Health summary highlighting systems that need attention or missing info.",
        width: 390,
        height: 740,
      },
      {
        src: "/portfolio/homekeep/systems-mobile.webp",
        alt: "HomeKeep systems inventory view",
        caption: "Categorized property systems list with service tracking status.",
        width: 390,
        height: 740,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/home-management-app",
    featured: false,
    technical: {
      languagesAndFrameworks: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Zod"],
      databasesAndAuth: ["Supabase (PostgreSQL, Auth & RLS)"],
      apisAndIntegrations: ["Radix UI primitives", "Lucide icons"],
      hostingAndInfrastructure: ["Vercel", "Supabase Cloud"],
      automationAndWorkflows: ["Duplicate asset prevention", "Asset-health status evaluation"],
      developmentTools: ["Codex", "Vitest", "Playwright", "ESLint"],
    },
  },
  {
    slug: "civicreceipt",
    name: "CivicReceipt",
    kind: "project",
    eyebrow: "Local Tax Transparency & Data Viz",
    shortDescription:
      "A source-backed civic tax-transparency prototype that translates municipal and school budget PDFs into a clear visual breakdown of where household property and state income taxes go.",
    detailedDescription: [
      "CivicReceipt turns dense municipal, school-district, and state budget records for Rye Brook and Port Chester into an approachable, household-level explanation.",
      "Built as a zero-dependency web application with reviewed local budget trails, it starts with an accessible default example, supports an optional four-line tax-bill entry for exact household splits (stored only in the browser), and links directly back to official public records.",
    ],
    problem:
      "Local property-tax and school budgets are published in lengthy PDFs that make it difficult for ordinary residents to see how their actual tax dollars are allocated across services.",
    solution:
      "Created a lightweight, privacy-preserving visual breakdown with plain-language explanations, explicit distinction between reviewed figures and illustrative estimates, and direct links to official source documents.",
    myContribution:
      "Designed the information architecture, data verification pipeline, calculation scripts, plain-language taxonomy, and editorial UI.",
    categories: ["data-visualization", "product-development"],
    status: "Prototype",
    accessNote: "Public repository · Prototype (screenshots captured from local run)",
    coverImage: {
      src: "/portfolio/civicreceipt/cover.webp",
      alt: "CivicReceipt homepage asking Where does my money go with Rye Brook and Port Chester selector",
      caption: "CivicReceipt entry view allowing residents to explore local municipal and school tax allocations.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/civicreceipt/breakdown.webp",
        alt: "CivicReceipt visual tax breakdown and source-linked budget categories",
        caption: "Source-linked budget breakdown keeping personal inputs strictly client-side.",
        width: 1440,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/where-taxes-go",
    featured: false,
    technical: {
      languagesAndFrameworks: ["Vanilla JavaScript (ES Modules)", "HTML5", "CSS3", "Node.js"],
      databasesAndAuth: ["Static reviewed JSON datasets (no backend user storage)"],
      hostingAndInfrastructure: ["Vercel (static deployment)"],
      automationAndWorkflows: ["Budget source registry & calculation validation scripts"],
      developmentTools: ["Codex", "Node.js validation scripts"],
    },
  },
  {
    slug: "chatgpt-bulk-delete",
    name: "ChatGPT Bulk Delete",
    kind: "project",
    eyebrow: "Local-First Chrome Extension (MV3)",
    shortDescription:
      "A Manifest V3 Chrome extension that caches ChatGPT conversation metadata locally in IndexedDB so users can search, filter, sort, and safely bulk-delete large chat histories.",
    detailedDescription: [
      "ChatGPT Bulk Delete injects a draggable management trigger into the ChatGPT interface and opens a dedicated local dashboard for organizing large conversation archives.",
      "It syncs conversation metadata into browser-local IndexedDB, supports search, date-range filtering, project/folder filtering, multi-column sorting, and confirmation-gated sequential deletion to avoid triggering API rate limits.",
    ],
    problem:
      "Power users accumulate hundreds or thousands of ChatGPT threads, but deleting old conversations one by one in the native sidebar is slow and lacks multi-select or date/folder filtering.",
    solution:
      "Built a zero-backend Manifest V3 extension that keeps all cached metadata locally in IndexedDB and processes confirmed bulk deletions sequentially with live progress feedback.",
    myContribution:
      "Designed the extension architecture, IndexedDB schema, sequential rate-limit-safe deletion flow, and dark dashboard UI.",
    categories: ["browser-extensions", "ai-automation"],
    status: "Prototype",
    accessNote: "Public repository · Unpacked Chrome MV3 extension (screenshots shown with fictional sample rows)",
    coverImage: {
      src: "/portfolio/chatgpt-bulk-delete/cover.webp",
      alt: "ChatGPT Bulk Delete local dashboard showing searchable conversation table",
      caption: "Local-first dashboard indexing conversation metadata in browser IndexedDB.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/chatgpt-bulk-delete/selection.webp",
        alt: "ChatGPT Bulk Delete multi-select state with floating Delete Selected action bar",
        caption: "Multi-select workflow with confirmation-gated bulk deletion controls.",
        width: 1440,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/ce-chatgpt-bulk-delete",
    featured: false,
    technical: {
      languagesAndFrameworks: ["JavaScript", "HTML5", "CSS3", "Chrome Extensions Manifest V3"],
      databasesAndAuth: ["Browser IndexedDB (local-first cache)"],
      apisAndIntegrations: ["Chrome Extension Runtime & Storage APIs", "Active browser session integration"],
      automationAndWorkflows: ["Sequential rate-limit-aware bulk deletion", "Client-side search & date filtering"],
      developmentTools: ["Antigravity", "Chrome DevTools"],
    },
  },
  {
    slug: "print-frame-visualizer",
    name: "Print & Frame Visualizer",
    kind: "project",
    eyebrow: "Precision Geometry Utility",
    shortDescription:
      "A private, local-first browser planner for comparing exact print dimensions, mat borders, and custom or standard frame cavities at true scale before buying.",
    detailedDescription: [
      "Print & Frame Visualizer solves the surprisingly tricky math of framing odd-sized art prints and photographs.",
      "Users can enter fractional inch print sizes, search common frame cavity presets or save custom sizes, calculate mat borders from advertised 'with mat' openings, upload artwork locally with zoom/pan/rotation controls, and export annotated PNG framing snapshots.",
    ],
    problem:
      "Online frame listings mix cavity sizes, mat opening sizes, and moulding widths inconsistently, making it hard to visualize how much of a print will actually be covered before ordering.",
    solution:
      "Built a true-proportion interactive visualizer with synchronized decimal inputs, sliders, portrait/landscape switching, local project storage, and annotated PNG export.",
    myContribution:
      "Designed the proportional rendering engine, framing math, responsive mobile/desktop controls, and automated geometry unit tests.",
    categories: ["product-development", "browser-extensions"],
    status: "Prototype",
    coverImage: {
      src: "/portfolio/print-frame-visualizer/cover.webp",
      alt: "Print and Frame Visualizer showing proportional frame preview with dimension sliders",
      caption: "True-proportion frame and mat visualizer with synchronized dimension controls.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/print-frame-visualizer/controls.webp",
        alt: "Print and Frame Visualizer mat border and custom size controls",
        caption: "Detailed mat-opening calculator and preset frame search controls.",
        width: 1440,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/print-frame-visualizer",
    liveDemoUrl: "https://print-frame-visualizer.vercel.app",
    featured: false,
    technical: {
      languagesAndFrameworks: ["React 19", "TypeScript", "Vite 7", "CSS"],
      databasesAndAuth: ["Browser localStorage (private local projects)"],
      apisAndIntegrations: ["HTML5 Canvas PNG snapshot export"],
      hostingAndInfrastructure: ["Vercel (static client bundle)"],
      developmentTools: ["Codex", "Vitest", "ESLint", "TypeScript compiler"],
    },
  },
  {
    slug: "port-chester-ledger",
    name: "Port Chester Development Ledger",
    kind: "project",
    eyebrow: "Civic Data & Public-Record Dossiers",
    shortDescription:
      "A static-first public-record guide tracking major local development proposals, official approvals, public assistance, and source-linked evidence freshness.",
    detailedDescription: [
      "Port Chester Development Ledger structures fragmented municipal planning records into plain-language project dossiers and side-by-side proposal-to-approval comparisons.",
      "Built with Astro and Zod schema validation, it enforces explicit unknown and conflict states (never treating 'not researched' as zero) and pairs a static public site with a separate human-gated AI research workflow.",
    ],
    problem:
      "Tracking multi-year municipal real estate developments across planning board minutes, IDA filings, and public notices is difficult for residents and local stakeholders.",
    solution:
      "Created a schema-validated static ledger with structured project dossiers, source locators, freshness dates, and transparent methodology rules.",
    myContribution:
      "Designed the editorial data model, Zod validation schemas, Astro static architecture, and human-gated research workflow.",
    categories: ["data-visualization", "ai-automation"],
    status: "Prototype",
    accessNote: "Local prototype · Static Astro build with verified public-record sample dossiers",
    coverImage: {
      src: "/portfolio/port-chester-ledger/cover.webp",
      alt: "Port Chester Development Ledger homepage showing launch sample summary",
      caption: "Editorial public-record index tracking development proposals and verified record states.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/port-chester-ledger/dossier.webp",
        alt: "Port Chester Development Ledger individual project dossier page",
        caption: "Structured dossier comparing original proposals against later reviewed records.",
        width: 1440,
        height: 900,
      },
    ],
    featured: false,
    technical: {
      languagesAndFrameworks: ["Astro", "TypeScript", "Zod", "HTML/CSS"],
      databasesAndAuth: ["Schema-validated local public-record data files"],
      automationAndWorkflows: ["Human-gated AI research & promotion CLI workflow", "Schema & dist validation"],
      developmentTools: ["Codex", "Vitest", "Astro Check", "ESLint"],
    },
  },
  {
    slug: "jobquest",
    name: "JobQuest",
    kind: "project",
    eyebrow: "Workflow & Accountability Dashboard",
    shortDescription:
      "A browser-local job-search accountability dashboard that organizes applications, networking, and follow-ups into structured daily missions, pipeline views, and JSON backups.",
    detailedDescription: [
      "JobQuest is a zero-dependency front-end prototype built to make multi-stage pipeline tracking more visible and actionable.",
      "It pairs a daily mission loop (Apply, Network, Follow Up) with an application log, stage filtering, historical date backfill, optional fictional demo data for walkthroughs, and validated JSON export/import backups.",
    ],
    problem:
      "Spreadsheets capture application rows well, but they rarely highlight which follow-up or networking action will move a pipeline forward today.",
    solution:
      "Built a responsive, local-first dashboard with clean pipeline health visualization, role-mix tracking, and structured daily execution prompts.",
    myContribution:
      "Designed the workflow model, visual hierarchy, pipeline stage tracking, local persistence, and backup import/export validation.",
    categories: ["product-development", "business-systems", "data-visualization"],
    status: "Prototype",
    coverImage: {
      src: "/portfolio/jobquest/cover.webp",
      alt: "JobQuest application log and achievements view in fictional demo mode",
      caption: "Application pipeline log and progress milestones shown in fictional demo mode.",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/portfolio/jobquest/pipeline.webp",
        alt: "JobQuest pipeline and role mix tracking interface",
        caption: "Local-first opportunity tracker with JSON backup export and validated import.",
        width: 1440,
        height: 900,
      },
    ],
    repoUrl: "https://github.com/stevenmorano/gamified-job-applications",
    liveDemoUrl: "https://gamified-job-applications.vercel.app",
    featured: false,
    technical: {
      languagesAndFrameworks: ["Vanilla JavaScript", "HTML5", "CSS3"],
      databasesAndAuth: ["Browser localStorage", "Validated JSON backup import/export"],
      hostingAndInfrastructure: ["Vercel (static deployment)"],
      developmentTools: ["Codex", "Node.js syntax checks"],
    },
  },
  {
    slug: "basis-autobrush-growth",
    name: "Basis / Autobrush — Early Ecommerce Growth",
    kind: "case-study",
    eyebrow: "Professional Case Study · 2017–2019",
    shortDescription:
      "Promoted from Business Development & Media Buyer to Senior Media Buyer at Basis, managing up to $6M in annual ad spend with Meta advertising as primary paid media expertise—including Autobrush's early growth phase.",
    detailedDescription: [
      "At Basis, I progressed from Business Development & Media Buyer (June 2017 – December 2018) to Senior Media Buyer (December 2018 – December 2019), managing high-budget direct-response acquisition for ecommerce and consumer-product brands.",
      "My core paid media expertise was Meta advertising, supported by multichannel exposure across platforms such as Google, YouTube, Amazon, TikTok, and Pinterest. I worked closely on Autobrush during its early growth phase while directing creative iteration and managing virtual assistants supporting campaign execution.",
    ],
    problem:
      "Scaling an early-stage direct-to-consumer hardware brand requires tight coordination between paid social media buying, high-velocity creative testing, and day-to-day operational execution.",
    solution:
      "Built disciplined Meta acquisition structures paired with ongoing creative direction, virtual assistant delegation, and structured campaign pacing across up to $6M in annual advertising spend.",
    myContribution:
      "Led Meta media buying, creative direction, and virtual assistant management across ecommerce accounts, with dedicated focus on Autobrush during its early growth stage.",
    categories: ["marketing-ecommerce"],
    status: "Case Study",
    accessNote: "Professional employment case study · Diagram reflects verified responsibilities without confidential client metrics",
    coverImage: {
      src: "/portfolio/basis-autobrush-growth/cover.webp",
      alt: "Architecture diagram of Basis and Autobrush Meta-led ecommerce growth system",
      caption: "Meta-centered paid media architecture, creative direction loop, and role progression at Basis.",
      width: 1440,
      height: 900,
    },
    screenshots: [],
    featured: false,
    technical: {
      languagesAndFrameworks: ["Direct-response landing & offer testing"],
      apisAndIntegrations: ["Meta Ads Manager (primary paid media platform)", "Supporting channel exposure (Google, YouTube, Amazon, TikTok, Pinterest)"],
      automationAndWorkflows: ["Creative testing & iteration workflows", "Campaign budget pacing up to $6M/yr"],
      developmentTools: ["Virtual assistant management", "Creative direction & ad QA"],
    },
  },
  {
    slug: "soul-ahimsa-ecommerce",
    name: "Soul Ahimsa — DTC Brand & Shopify Operations",
    kind: "case-study",
    eyebrow: "Founder Case Study · 2020–2022",
    shortDescription:
      "Founded and operated a direct-to-consumer ecommerce brand from scratch—owning positioning, Shopify storefront operations, digital acquisition, photography, email, inventory, and fulfillment.",
    detailedDescription: [
      "Soul Ahimsa gave me firsthand business-owner perspective across every function of a direct-to-consumer ecommerce operation.",
      "Rather than operating inside a single marketing silo, I built the brand from the storefront outward: positioning, Shopify setup and merchandising, product photography, creative production, paid acquisition, lifecycle email, customer communication, inventory planning, and order fulfillment.",
    ],
    problem:
      "Launching an independent DTC brand requires connecting brand storytelling, conversion-ready storefront UX, customer acquisition, and physical fulfillment under tight founder resources.",
    solution:
      "Built a cohesive Shopify-powered DTC operating stack integrating brand identity, merchandising, acquisition creative, email lifecycle communication, and fulfillment operations.",
    myContribution:
      "Sole founder responsible for brand strategy, Shopify implementation, photography, paid acquisition, email marketing, customer support, and inventory/fulfillment operations.",
    categories: ["marketing-ecommerce", "business-systems"],
    status: "Case Study",
    accessNote: "Founder case study · Diagram illustrates end-to-end DTC operating model",
    coverImage: {
      src: "/portfolio/soul-ahimsa-ecommerce/cover.webp",
      alt: "Architecture diagram of Soul Ahimsa DTC brand and Shopify operations stack",
      caption: "End-to-end founder operating stack spanning brand, Shopify storefront, acquisition, and fulfillment.",
      width: 1440,
      height: 900,
    },
    screenshots: [],
    featured: false,
    technical: {
      languagesAndFrameworks: ["Shopify storefront customization", "Storefront merchandising & UX"],
      apisAndIntegrations: ["Shopify Ecommerce Platform", "Email lifecycle & customer communication tools", "Paid social acquisition"],
      automationAndWorkflows: ["Order management & fulfillment workflows", "Lifecycle email flows"],
      developmentTools: ["Product photography & creative production", "Inventory & operational P&L management"],
    },
  },
];

export function getFeaturedPortfolioItems(): PortfolioItem[] {
  return portfolioItems
    .filter((item) => item.featured)
    .sort((a, b) => (a.featuredOrder ?? 999) - (b.featuredOrder ?? 999));
}

export function getPortfolioItemBySlug(slug: string): PortfolioItem | undefined {
  return portfolioItems.find((item) => item.slug === slug);
}

export type TechnologyGroup = {
  title: string;
  description: string;
  items: string[];
};

export const aggregatedTechnologyShowcase: readonly TechnologyGroup[] = [
  {
    title: "Languages & Web Frameworks",
    description: "Application code implemented across portfolio builds",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js (App Router)",
      "React",
      "Astro",
      "Vite",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Node.js",
      "Zod",
    ],
  },
  {
    title: "Databases, Storage & Auth",
    description: "Persistence, local-first caching, and security models",
    items: [
      "Supabase (PostgreSQL & RLS)",
      "SQLite (Node.js local-first)",
      "IndexedDB",
      "PGlite",
      "S3 / Presigned Object Storage",
      "AES-256-GCM Token Encryption",
      "Windows DPAPI",
    ],
  },
  {
    title: "AI Models, APIs & Integrations",
    description: "Applied AI, geospatial, browser, and third-party APIs",
    items: [
      "OpenAI Responses API",
      "Google Gemini Vision",
      "Meta Threads API",
      "Google Calendar API",
      "MapLibre GL & d3-delaunay",
      "Chrome Extensions (MV3)",
      "Cheerio HTML Parsing",
      "Sharp Image Processing",
    ],
  },
  {
    title: "Marketing, CRM & Ecommerce Systems",
    description: "Production marketing and business platforms from career roles",
    items: [
      "GoHighLevel (built from scratch)",
      "Meta Ads Manager",
      "Shopify",
      "Email & SMS Automation",
      "Lead Routing & Sales Workflows",
      "SEO / AEO / GEO Auditing",
      "Analytics & Attribution",
    ],
  },
  {
    title: "Development, QA & Infrastructure Tools",
    description: "Tools used to build, test, and host applications",
    items: [
      "Codex & Antigravity (AI-assisted dev)",
      "Git & GitHub",
      "Vercel",
      "Playwright",
      "Vitest",
      "ESLint & Oxlint",
      "Chrome DevTools",
    ],
  },
] as const;
