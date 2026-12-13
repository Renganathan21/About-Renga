import { PortfolioData } from "../types";
import { getExperienceDetails } from "../utils/experience";

const currentExperience = getExperienceDetails();

export const defaultPortfolio: PortfolioData = {
  site: {
    title: "Renga Nathan | Full-Stack & AI Developer",
    subtitle: "Full-Stack & AI Developer • Product Thinker • Author",
    logoText: "RENGA NATHAN",
    resumeUrl: "/resume.pdf",
    availabilityStatus: "available",
    availabilityText: "AVAILABLE FOR FREELANCE PROJECTS",
    currentRole: "Lead Frontend Engineer & Full-Stack Developer",
    location: "Tirunelveli, Tamil Nadu, India",
    timezone: "IST (UTC+5:30)",
  },

  navigation: [
    { label: "Services", href: "#services", icon: "Sparkles" },
    { label: "Work", href: "#projects", icon: "FolderKanban" },
    { label: "About", href: "#about", icon: "User" },
    { label: "Experience", href: "#experience", icon: "Briefcase" },
    { label: "Books", href: "#books", icon: "BookOpen" },
    { label: "Contact", href: "#contact", icon: "Mail" },
  ],

  hero: {
    badgeText: "Renga Nathan · Full-Stack & AI Developer",
    headline: "Websites, web apps, and AI workflows built around how you work.",
    subheadline:
      "I work directly with clients to understand the problem, design the right solution, and lead delivery. I also take on focused React builds, from a single landing page to a complex form or dashboard.",
    typingWords: [
      "Full-Stack Developer",
      "React & TypeScript Engineer",
      "Technical Team Lead",
      "AI Workflow Builder",
      "Product Thinker",
      "Published Author",
    ],
    profileImage:
      "https://avatars.githubusercontent.com/u/114427016?s=400&u=e672de3a4ec8cb0848bac902c8d837c44df84669&v=4",
    ctas: [
      {
        label: "Discuss a project",
        href: "#contact",
        type: "primary",
        icon: "ArrowRight",
      },
      {
        label: "See selected work",
        href: "#projects",
        type: "secondary",
        icon: "FolderKanban",
      },
      {
        label: "Explore My Books",
        href: "#books",
        type: "accent",
        icon: "BookOpen",
      },
    ],
  },

  seo: {
    title: "Renga Nathan | Full-Stack & AI Developer",
    description:
      "Renga Nathan builds responsive websites, full-stack web apps, and AI-assisted workflows. View selected work or get in touch about a freelance project.",
    keywords: [
      "Renga Nathan",
      "Full-Stack Developer",
      "React Developer",
      "TypeScript",
      "Frontend Engineer",
      "AI Workflows",
      "Web Applications",
      "Author",
    ],
  },

  theme: {
    primaryColor: "#6D28D9",
    secondaryColor: "#0EA5E9",
    accentColor: "#D97706",
    backgroundColor: "#09090b",
    cardBackgroundColor: "#111827",
    textColor: "#FFFFFF",
    textSecondaryColor: "#CBD5E1",
    gradientStart: "#6D28D9",
    gradientEnd: "#0EA5E9",
    noiseOpacity: 0.02,
    fonts: {
      heading: "Plus Jakarta Sans",
      body: "Plus Jakarta Sans",
      mono: "JetBrains Mono",
    },
    borderRadius: "16px",
  },

  services: {
    title: "Services",
    subtitle: "What I build for clients, founders, and teams.",
    closingNote: "Start with one page, one feature, or one workflow.",
    items: [
      {
        id: "websites-react-frontend",
        title: "Websites & React frontend",
        icon: "Layout",
        description:
          "Landing pages, business websites, and focused React improvements. I can build from your design, test it on mobile, and hand it over.",
        features: [
          "Landing Pages & Company Sites",
          "React Component Refactors",
          "Mobile Responsive Testing",
          "Clean Code Handoff",
        ],
      },
      {
        id: "full-stack-web-apps",
        title: "Full-stack web apps",
        icon: "Layers",
        description:
          "Dashboards, internal tools, and workflows that connect the UI to your APIs and data.",
        features: [
          "Client & Internal Dashboards",
          "Schema-Driven Dynamic Forms",
          "REST API & Database Integration",
          "Role-Based User Flows",
        ],
      },
      {
        id: "ai-integration-automation",
        title: "AI integration & automation",
        icon: "Bot",
        description:
          "AI-assisted features and workflow prototypes. Start with one task, agree on what a useful result looks like, and test it before expanding.",
        features: [
          "LLM Feature Integration",
          "Guided Prompt Interfaces",
          "Workflow Prototypes",
          "Scoped Validation First",
        ],
      },
      {
        id: "ui-ux",
        title: "UI / UX Design",
        icon: "Palette",
        description:
          "Clear, usable interfaces designed around real user workflows and business goals.",
        features: [
          "Dashboard Layouts",
          "Design Systems",
          "Interactive Prototypes",
          "Accessibility & Contrast",
        ],
      },
      {
        id: "product-consulting",
        title: "Product Consulting",
        icon: "Lightbulb",
        description:
          "Helping founders clarify requirements, prioritize an MVP, and plan practical architecture.",
        features: [
          "MVP Scope Planning",
          "Feature Prioritization",
          "User Flow Mapping",
          "Frontend Architecture",
        ],
      },
      {
        id: "creative-consulting",
        title: "Creative Consulting",
        icon: "Sparkles",
        description:
          "Combining product thinking and storytelling to sharpen messaging, concepts, and digital experiences.",
        features: [
          "Idea Validation",
          "Product Storytelling",
          "Narrative Structure",
          "Feature Brainstorming",
        ],
      },
    ],
  },

  projects: {
    title: "Selected Work",
    subtitle:
      "Open-source engineering, client websites, enterprise systems, and full-stack applications.",
    categories: ["All", "Engineering", "Client & Agency", "Enterprise", "Personal"],
    featured: [
      {
        id: "formx",
        title: "FormX — Schema-driven React form engine",
        slug: "formx",
        category: "Engineering",
        featured: true,
        status: "Open-source engineering",
        year: "Open Source",
        description:
          "A React and TypeScript form engine for dynamic fields, dependent rules, and complex form workflows.",
        challenge:
          "When one field changes, recalculating unrelated fields wastes work.",
        solution:
          "FormX tracks dependencies so it can recalculate only the parts affected by the edit.",
        proof: [
          "Public source repository with Vitest unit tests and Playwright E2E suite",
          "Recorded 78.3 ms median for a single-cell edit updating a column-sum footer in a 1,000-row data sheet under 4× CPU throttling (Chromium, React production build; scenario budget was < 50 ms)",
        ],
        responsibilities: [
          "Dependency Graph Tracking",
          "Schema-Driven Form Rendering",
          "Performance Benchmarking",
        ],
        technologies: ["React", "TypeScript", "Vitest", "Playwright"],
        features: [
          "Dynamic Field Schemas",
          "Dependency-Tracked Recalculation",
          "Conditional Rule Evaluation",
          "Type-Safe Engine API",
        ],
        role: "Author & Core Maintainer",
        github: "https://github.com/Renganathan21/formex",
        color: "#4F46E5",
      },
      {
        id: "pipeline-builder",
        title: "Pipeline Builder",
        slug: "pipeline-builder",
        category: "Enterprise",
        featured: true,
        status: "Production",
        year: "2024",
        description:
          "Enterprise visual pipeline designer allowing teams to orchestrate, configure, and monitor workflow integration pipelines with logic mapping.",
        challenge:
          "Configuring multi-step workflow integrations through nested forms made conditional logic hard to follow and validate.",
        solution:
          "Built a node-based visual canvas with dynamic schema validation and conditional flow routing.",
        responsibilities: [
          "Frontend Architecture",
          "React Components",
          "Dynamic Flow Routing",
          "JSON Schema Validation",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "Valtio",
          "React Flow",
          "Tailwind CSS",
        ],
        features: [
          "Visual Node Drag & Drop",
          "Dynamic Validation Schema",
          "Conditional Flow Routing",
          "Realtime State Visualization",
        ],
        role: "Lead Frontend Engineer",
        color: "#00D4FF",
      },
      {
        id: "node-hub",
        title: "Node Hub",
        slug: "node-hub",
        category: "Personal",
        featured: true,
        status: "Active Build",
        year: "2026",
        description:
          "Relationship-first group task and expense tracker. Organizes collaboration around trusted personal nodes and shared networks with built-in proof-of-action confirmation.",
        challenge:
          "Groups stitch together fragmented apps (chat, expense splits, task lists) to coordinate activity, with no connection between logs, proof, and alignment.",
        solution:
          "Implemented custom confirmation states for tasks and expenses, a scoped comment timeline for proof sharing, and PWA push notifications.",
        responsibilities: [
          "Solo Creator & Architect",
          "Product Strategy & Roadmap",
          "UX/UI Design & Prototyping",
          "Full-Stack Development",
        ],
        technologies: [
          "React.js",
          "Tailwind CSS",
          "Supabase",
          "TypeScript",
          "Web Push API",
        ],
        features: [
          "Trusted Node Connections",
          "Evidence-Scoped Comments",
          "Multi-Stage Modules & Deadlines",
          "Group Spend Analytics",
        ],
        role: "Creator & Full-Stack Builder",
        color: "#38BDF8",
      },
      {
        id: "release-issue-tracker",
        title: "Organization Release & Issue Tracker",
        slug: "release-issue-tracker",
        category: "Enterprise",
        featured: true,
        status: "Private repo · Organization tool",
        year: "2025",
        description:
          "All-in-one organization issue tracker and release governance platform with RBAC approvals across testing, config, QA, development, and DevOps teams.",
        challenge:
          "Moving code across environments without structured QA/Dev lead sign-offs, release notes, return test verification, or conflict checks slows down production releases and hides regressions.",
        solution:
          "Built a role-gated workflow where issues raised by testing, config, or QA teams require QA Lead approval before reaching the Dev Lead for assignment; fixes deployed to an environment notify stakeholders with a test pass/fail report, require release notes before DevOps production handoff, support code reverts, and surface cross-feature conflicts in one dashboard.",
        proof: [
          "Private repository (architecture and workflow summarized without exposing internal code)",
        ],
        responsibilities: [
          "Role-Based Access Control (RBAC)",
          "Multi-Stage QA & Dev Lead Approval Flows",
          "Environment Promotion & Return Test Reporting",
          "Release Notes, Revert & Conflict Visibility Dashboard",
        ],
        technologies: ["React", "TypeScript", "Node.js", "RBAC"],
        features: [
          "QA Lead & Dev Lead Approval Gates",
          "Environment Promotion & Test Status Feedback",
          "Automated Release Notes for DevOps Handoff",
          "Code Revert & Cross-Feature Conflict Detection",
        ],
        role: "Full-Stack & Workflow Architect",
        color: "#6D28D9",
      },
      {
        id: "friends-chat-app",
        title: "Friends Chat App",
        slug: "friends-chat-app",
        category: "Engineering",
        featured: true,
        status: "Full-stack MERN web app",
        year: "2024",
        description:
          "A MERN stack real-time messaging web application where users can create group chats, message friends, and share files.",
        challenge:
          "Group conversations and shared attachments need immediate delivery across active sessions without full page reloads.",
        solution:
          "Built a React and Zustand client paired with an Express, MongoDB, Socket.IO, and Multer backend to support group rooms, live messaging, and file sharing.",
        proof: [
          "Public source repository with separate React frontend and Express/Socket.IO backend",
          "Live web application deployed on Netlify",
        ],
        responsibilities: [
          "MERN Stack Architecture",
          "Socket.IO Real-Time Messaging",
          "Group Creation & File Sharing (Multer)",
        ],
        technologies: [
          "MongoDB",
          "Express.js",
          "React",
          "Node.js",
          "Socket.IO",
          "Multer",
          "Tailwind CSS",
        ],
        features: [
          "Group Chat Creation",
          "Real-Time Messaging",
          "File Upload & Sharing",
          "JWT Authentication",
        ],
        role: "Full-Stack Developer",
        github: "https://github.com/Renganathan21/friends-chat-app",
        demo: "https://friends-123.netlify.app/chat",
        color: "#10B981",
      },
      {
        id: "5d-solutions",
        title: "5D Solutions / EZIRA",
        slug: "5d-solutions",
        category: "Client & Agency",
        featured: true,
        status: "Client website",
        year: "2025",
        description:
          "Built a client website that brings the agency’s services, selected work, and project inquiries into one place. The inquiry form lets prospective clients specify a service, budget range, and project brief.",
        challenge:
          "Prospective agency clients need a straightforward way to understand service scope and submit structured inquiry details without back-and-forth emails.",
        solution:
          "Designed and built a unified Next.js agency site pairing service overviews and selected work with a structured inquiry form capturing service type, budget range, and brief.",
        proof: [
          "Live digital marketing agency website deployed on Vercel",
          "Public Next.js + TypeScript + Tailwind CSS codebase",
        ],
        responsibilities: [
          "Agency Website Build",
          "Structured Inquiry Form (Service, Budget, Brief)",
          "Responsive Layout",
        ],
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        features: [
          "Services & Selected Work Showcase",
          "Service & Budget-Range Inquiry Form",
          "Responsive Client Navigation",
        ],
        role: "Frontend Developer",
        github: "https://github.com/Renganathan21/5D-Solutions",
        demo: "https://5-d-solutions.vercel.app/",
        color: "#6366F1",
      },
      {
        id: "journalist-beta",
        title: "Journalist Beta",
        slug: "journalist-beta",
        category: "Client & Agency",
        featured: true,
        status: "Client website · Editorial portfolio",
        year: "2025",
        description:
          "Built a portfolio website for a journalist, with dedicated sections for articles, interviews, and career history. Readers can browse work through a categorized archive or open an individual story, with light, dark, and reader modes available.",
        challenge:
          "Long-form journalism portfolios need fast browsing across beats alongside a distraction-free reading experience for individual stories.",
        solution:
          "Structured dedicated sections for articles, interviews, and career history with a categorized archive and light, dark, and reader modes on story pages.",
        proof: [
          "Live editorial portfolio deployed on Vercel with categorized archive and story reader modes",
        ],
        responsibilities: [
          "Editorial Portfolio Architecture",
          "Categorized Story Archive",
          "Light, Dark & Reader Modes",
        ],
        technologies: ["React", "TypeScript", "Tailwind CSS"],
        features: [
          "Articles, Interviews & Career History",
          "Categorized Story Archive",
          "Light, Dark & Reader Modes",
        ],
        role: "Frontend Developer",
        demo: "https://journalist-beta.vercel.app/",
        color: "#8B5CF6",
      },
      {
        id: "sipfinity",
        title: "Sipfinity — Custom ordering experience",
        slug: "sipfinity",
        category: "Client & Agency",
        featured: true,
        status: "Interactive web app demo",
        year: "Demo",
        description:
          "A juice-shop ordering experience where customers can mix their own drink from available ingredients and see an order summary.",
        challenge:
          "A custom order is easy to miscommunicate when the customer has to explain every ingredient.",
        solution:
          "I built a drink mixer and order summary so customers can show the exact order to staff.",
        proof: [
          "Interactive drink mixer allowing custom ingredient selection",
          "Live on-screen order summary built for staff review",
        ],
        responsibilities: [
          "Interactive UI Architecture",
          "Custom Drink Mixer Flow",
          "Order Summary State",
        ],
        technologies: ["React", "Vite", "JavaScript", "CSS"],
        features: [
          "Ingredient Mixer",
          "On-Screen Order Summary",
          "Responsive Ordering UI",
        ],
        role: "Frontend & Interactive UI",
        demo: "https://sipfinity.netlify.app/",
        color: "#6D28D9",
      },
      {
        id: "story-forge",
        title: "Story Forge — AI story generator interface",
        slug: "story-forge",
        category: "Client & Agency",
        featured: true,
        status: "Client prototype · UI only",
        year: "Prototype",
        description:
          "A prototype for turning a short idea into a story. The interface lets a user describe the idea, shape the characters, and choose a genre.",
        challenge: "A blank prompt gives users little direction.",
        solution:
          "I designed the interface around story choices people already understand.",
        proof: [
          "Structured input flow covering premise, character shaping, and genre selection in the live UI prototype",
        ],
        responsibilities: [
          "Guided Prompt UX Design",
          "Character & Genre Form Flow",
          "Frontend Prototype Build",
        ],
        technologies: ["React", "Vite", "Tailwind CSS"],
        features: [
          "Idea Prompt Input",
          "Character Shaping Controls",
          "Genre Selection Flow",
        ],
        role: "UI Design & React Build",
        demo: "https://epic-story-force.netlify.app/",
        color: "#8B5CF6",
      },
      {
        id: "invoice-app",
        title: "Invoice App",
        slug: "invoice-app",
        category: "Engineering",
        featured: true,
        status: "React utility build",
        year: "2024",
        description:
          "A React app for creating customized invoices with business details, client information, and itemized charges.",
        challenge:
          "Manually formatting business details, client billing info, and itemized lines in spreadsheets makes invoice updates repetitive.",
        solution:
          "Built a structured React interface separating sender details, client fields, and repeatable itemized charge rows.",
        responsibilities: [
          "React Component Design",
          "Structured Business & Client Forms",
          "Itemized Charge Line Management",
        ],
        technologies: ["React", "JavaScript", "CSS"],
        features: [
          "Custom Business Details",
          "Client Information Fields",
          "Itemized Charges Entry",
        ],
        role: "Frontend Developer",
        color: "#475569",
      },
      {
        id: "racket-hub",
        title: "RacketHub",
        slug: "racket-hub",
        category: "Personal",
        featured: true,
        status: "Completed (Phase 1)",
        year: "2025",
        description:
          "Racket sports portal delivering live scoring, match-by-match analytical tracking, 9-zone court heatmap diagnostics, and performance timelines.",
        challenge:
          "Local racket sports matches are rarely recorded digitally, resulting in lost match histories and lack of structured player stats.",
        solution:
          "Designed a digital match tracker with automated set/winner logic and granular shot event logging (smash, drop, unforced errors).",
        responsibilities: [
          "Lead Developer",
          "Frontend Architect",
          "Analytics Engine Designer",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "Tailwind CSS",
          "D3.js",
          "Recharts",
        ],
        features: [
          "Match Scoring & Sync",
          "Shot Event Analytics",
          "9-Zone Court Heatmap",
          "Quick Result Logger",
        ],
        role: "Lead Developer",
        color: "#4ADE80",
      },
      {
        id: "enterprise-ui",
        title: "Enterprise Core UI",
        slug: "enterprise-ui",
        category: "Enterprise",
        featured: true,
        status: "Production",
        year: "2023 - Present",
        description:
          "High-performance enterprise portal focused on customizable business modules and responsive UI systems.",
        challenge:
          "Develop scalable frontend architecture capable of handling dynamic enterprise modules and responsive data rendering.",
        solution:
          "Built reusable React components with configurable business logic and tuned application state for complex enterprise screens.",
        responsibilities: [
          "Frontend Architecture",
          "UI Optimization",
          "Visual Logic Processors",
          "Dynamic Form Engines",
          "Performance Tuning",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "PrimeReact",
          "Material UI",
          "Redux",
          "REST API",
          "GraphQL",
        ],
        features: [
          "Dynamic Forms",
          "Process Visualizer",
          "Role Based Access",
          "Analytics Dashboard",
          "Configurable Modules",
          "Responsive UI",
        ],
        role: "Lead Frontend Engineer",
        color: "#5B6CFF",
      },
      {
        id: "interactive-flow",
        title: "Interactive Flow Designer",
        slug: "interactive-flow",
        category: "Enterprise",
        featured: true,
        status: "Production",
        year: "2024",
        description:
          "Visual canvas designer for interactive automation flow orchestration.",
        technologies: ["React.js", "TypeScript", "React Flow"],
        features: [
          "Node Editor",
          "Flow Automation",
          "Conditional Logic",
          "Drag & Drop",
        ],
        role: "Frontend Engineer",
        color: "#FFB800",
      },
      {
        id: "crypto-dashboard",
        title: "Crypto Dashboard",
        category: "Personal",
        featured: true,
        status: "Completed",
        year: "2023",
        description:
          "Cryptocurrency market interface with TradingView chart widgets and responsive layout.",
        technologies: [
          "React.js",
          "Tailwind CSS",
          "TradingView",
          "Framer Motion",
        ],
        features: [
          "Market Watchlist",
          "Trading Charts",
          "Dark Mode",
          "Responsive Design",
        ],
        role: "Frontend Developer",
        color: "#14B8A6",
      },
    ],
    moreWorkTitle: "More work",
    secondary: [
      {
        id: "spendwise",
        title: "SpendWise",
        status: "Full-stack app · Live demo & code",
        summary:
          "Personal finance and recurring expense tracker built with Next.js App Router, authenticated API routes, and MongoDB persistence.",
        architecture: {
          ui: "Next.js App Router, React, TypeScript, Tailwind CSS, Recharts analytics, CSV import, and CSV/PDF export.",
          api: "Next.js Route Handlers with jose HTTP-only JWT session cookies and bcryptjs auth.",
          persistence:
            "MongoDB with Mongoose schemas for users, transactions, budgets, categories, and recurring items.",
        },
        technologies: ["Next.js", "React", "TypeScript", "MongoDB"],
        demo: "https://tracker-chi-orcin.vercel.app",
        github: "https://github.com/Renganathan21/tracker",
      },
      {
        id: "chicken-city",
        title: "Chicken City",
        status: "Ordering prototype",
        summary: "Restaurant ordering prototype. My first project after college.",
        technologies: ["React", "Tailwind CSS", "Firebase"],
        demo: "https://chicken-city.netlify.app/",
        github: "https://github.com/Renganathan21/Kizza",
      },
      {
        id: "dentalist",
        title: "Dentalist",
        status: "Landing page UI",
        summary: "Early client landing page for a dental appointment product.",
        technologies: ["React", "CSS"],
        demo: "https://dental-appoitment-app.netlify.app/",
      },
    ],
  },

  about: {
    title: "About Me",
    subtitle: "Engineering Ideas. Designing Experiences. Writing Stories.",
    introduction:
      "I’m Renga Nathan, a developer and team lead. I work directly with clients to clarify requirements, work out what’s worth building, and guide the team through delivery. I’m comfortable owning a feature across the interface, integrations, and handoff.",
    description: [
      "Over the past few years, I've worked on enterprise applications where performance, maintainability, and user experience are equally important. Every feature I build focuses on solving real business problems while delivering a seamless experience.",
      "Outside client and product engineering, I enjoy building side projects, experimenting with AI workflows, and writing fiction novels. Whether it's developing software, scoping an MVP, or writing a story, my approach stays the same—understand the problem deeply, simplify complexity, and build something reliable.",
    ],
    profileImage:
      "https://avatars.githubusercontent.com/u/114427016?s=400&u=e672de3a4ec8cb0848bac902c8d837c44df84669&v=4",
    highlights: [
      {
        title: "Enterprise Frontend Development",
        description:
          "Building scalable React and TypeScript applications for enterprise teams.",
        icon: "Building2",
      },
      {
        title: "Product Thinking",
        description:
          "Turning ambiguous requirements into focused, shippable digital products.",
        icon: "Lightbulb",
      },
      {
        title: "AI Exploration",
        description:
          "Integrating practical LLM and automation workflows into web applications.",
        icon: "Bot",
      },
      {
        title: "Creative Writing",
        description:
          "Published author exploring emotional and science-fiction storytelling.",
        icon: "BookOpen",
      },
    ],
  },

  experience: {
    title: "Experience",
    subtitle:
      "Building enterprise applications and leading frontend delivery.",
    items: [
      {
        id: "vivant360",
        company: "Vivant360 Software Services",
        position: "Lead Frontend Engineer",
        employmentType: "Full Time",
        location: "Tirunelveli, Tamil Nadu, India",
        workMode: "Hybrid",
        duration: currentExperience.sinceLabel,
        experience: currentExperience.displayYears,
        current: true,
        description:
          "Leading frontend development for enterprise product suites. Recognized with the Rising Star Award and Outstanding Excellence Award for UI performance optimization, modular component systems, and delivery ownership.",
        responsibilities: [
          "Lead product UI development and feature delivery with cross-functional product and QA teams.",
          "Build modular, reusable React and TypeScript component systems.",
          "Design and implement schema-driven dynamic form systems.",
          "Develop interactive logic routing and visual canvas interfaces.",
          "Implement role-based access control flows and performance optimizations.",
        ],
        technologies: [
          "React.js",
          "TypeScript",
          "JavaScript",
          "Material UI",
          "PrimeReact",
          "Redux",
          "Valtio",
          "REST API",
          "GraphQL",
          "Docker",
          "Vite",
          "Git",
        ],
        projects: [
          "Enterprise UI Platform",
          "Dynamic Layout Engine",
          "Interactive Process Designer",
          "IAM Access Control",
          "Form Orchestrator",
          "Analytics Portal",
        ],
      },
    ],
  },

  books: {
    title: "Books",
    subtitle: "Stories that explore emotions, imagination and possibilities.",
    items: [
      {
        id: "when-we-meet-again",
        featured: true,
        title: "When We Meet Again",
        status: "Published",
        type: "Novel",
        genre: ["Romance", "Drama", "Emotional Fiction"],
        description:
          "A heartfelt story exploring love, destiny and the unexpected moments that reconnect two lives.",
        shortDescription: "A story about love, memories and second chances.",
        published: true,
        publishYear: "2025",
        pages: 106,
        language: "English",
        purchaseLinks: {
          amazon: "https://amzn.in/d/0dat733U",
          kindle: "https://amzn.in/d/0dat733U",
        },
      },
      {
        id: "soulstone",
        featured: true,
        title: "Soulstone",
        status: "Writing",
        type: "Novel",
        genre: ["Science Fiction", "Fantasy", "Adventure"],
        description:
          "An ambitious science-fantasy universe exploring mysterious powers, civilizations and the connection between humanity and the unknown.",
        progress: 35,
      },
      {
        id: "when-we-meet-again-2",
        featured: true,
        title: "When We Meet Again - Sequel",
        status: "Planning",
        type: "Novel",
        genre: ["Romance", "Drama"],
        description:
          "Continuing the emotional journey of the characters from the first novel.",
        progress: 10,
      },
    ],
  },

  skills: {
    title: "Skills",
    subtitle:
      "Core focus on React, TypeScript, Node.js, and API integration, alongside supporting tools.",
    categories: [
      {
        title: "Core Stack",
        icon: "Code2",
        skills: [
          "React",
          "TypeScript",
          "Node.js",
          "API Integration",
          "Next.js",
          "JavaScript (ES6+)",
        ],
      },
      {
        title: "Frontend & UI",
        icon: "Monitor",
        skills: [
          "HTML5",
          "CSS3",
          "Tailwind CSS",
          "Material UI",
          "PrimeReact",
          "Redux Toolkit",
          "Valtio",
          "React Flow",
          "React Hook Form",
        ],
      },
      {
        title: "Backend & Data",
        icon: "Server",
        skills: [
          "Express.js",
          "REST API",
          "GraphQL",
          "MongoDB",
          "Firebase",
          "Supabase",
          "SQL",
        ],
      },
      {
        title: "AI & Automation",
        icon: "Bot",
        skills: [
          "OpenAI API",
          "Google Gemini API",
          "Prompt Design",
          "Workflow Automation",
        ],
      },
      {
        title: "Testing & Tooling",
        icon: "Settings",
        skills: [
          "Vitest",
          "Playwright",
          "Git",
          "GitHub",
          "Docker",
          "Vite",
          "Postman",
        ],
      },
    ],
  },

  timeline: {
    title: "Journey",
    subtitle:
      "Key milestones across software engineering, product learning, and writing.",
    items: [
      {
        year: "2020",
        title: "Started Computer Science",
        category: "Education",
        description:
          "Began my Bachelor's degree in Computer Science and focused on software engineering fundamentals.",
        icon: "GraduationCap",
      },
      {
        year: "2022",
        title: "Built Early Web Projects",
        category: "Projects",
        description:
          "Developed early React applications including Chicken City and client landing pages.",
        icon: "Laptop",
      },
      {
        year: "2023",
        title: "Joined Vivant360",
        category: "Career",
        description:
          "Started in June 2023 as a Frontend Developer building enterprise applications with React.js and TypeScript.",
        icon: "Building2",
      },
      {
        year: "2024",
        title: "Started MBA in Product Management",
        category: "Education",
        description:
          "Pursuing an MBA in Product Management to align engineering execution with business outcomes.",
        icon: "Briefcase",
      },
      {
        year: "2025",
        title: "Published First Novel",
        category: "Writing",
        description:
          "Published 'When We Meet Again' (106 pages, available on Amazon and Kindle).",
        icon: "BookOpen",
      },
      {
        year: "2026",
        title: "Open-Source Form Engine & AI Workflows",
        category: "Engineering",
        description:
          "Building FormX, SpendWise, AI workflow prototypes, and writing 'Soulstone'.",
        icon: "Bot",
      },
    ],
  },

  workProcess: {
    title: "How I Work",
    steps: [
      {
        step: 1,
        title: "Discovery",
        description:
          "Clarify business goals, user workflows, and what actually needs to be built first.",
      },
      {
        step: 2,
        title: "Planning",
        description:
          "Agree on scope, data flow, and technical structure before writing code.",
      },
      {
        step: 3,
        title: "Design",
        description:
          "Shape clean interfaces and interactive flows around how users work.",
      },
      {
        step: 4,
        title: "Development",
        description:
          "Build maintainable React, TypeScript, API, and AI features in tight milestones.",
      },
      {
        step: 5,
        title: "Testing",
        description:
          "Verify responsive mobile behavior, edge cases, and interactive states.",
      },
      {
        step: 6,
        title: "Handoff",
        description:
          "Deploy cleanly and hand over documented code your team can own.",
      },
    ],
  },

  faq: {
    title: "Common Questions",
    subtitle: "Frequently Asked Questions",
    items: [
      {
        question: "What types of freelance projects do you take on?",
        answer:
          "I build focused React and Next.js frontends, landing pages, full-stack web apps and internal tools, and scoped AI workflow prototypes. We can start with a single page, feature, or workflow.",
        category: "Services",
      },
      {
        question: "How do you work with clients or small teams?",
        answer:
          "I work directly with founders and agencies to clarify requirements, design the right technical solution, and either build it hands-on or lead delivery across UI, API integrations, and handoff.",
        category: "Collaboration",
      },
      {
        question: "Does every project need AI?",
        answer:
          "No. AI is one capability when it genuinely improves a workflow. Most projects succeed with clean interfaces, reliable APIs, and clear user flows.",
        category: "Approach",
      },
    ],
  },

  contact: {
    title: "Tell me what you’re building.",
    subtitle:
      "Share what you need, your rough timing, and a link to your existing site or design if you have one.",
    email: "sathishsatish2002@gmail.com",
    location: "Tirunelveli, Tamil Nadu, India",
    timezone: "IST (UTC+5:30)",
    ctaText: "Open Email Draft",
  },

  socials: [
    {
      platform: "GitHub",
      username: "Renganathan21",
      url: "https://github.com/Renganathan21/",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      username: "renga-nathan-a",
      url: "https://www.linkedin.com/in/renga-nathan-a-596899226/",
      icon: "Linkedin",
    },
  ],

  footer: {
    brand: "Renga Nathan",
    tagline: "Full-Stack & AI Developer · Product Thinker · Author",
    description:
      "Websites, full-stack web apps, and AI-assisted workflows built around how you work.",
    copyright: {
      text: "© 2026 Renga Nathan. All Rights Reserved.",
      showCurrentYear: true,
    },
    quickLinks: [
      { title: "Services", href: "#services" },
      { title: "Work", href: "#projects" },
      { title: "About", href: "#about" },
      { title: "Experience", href: "#experience" },
      { title: "Books", href: "#books" },
      { title: "Contact", href: "#contact" },
    ],
    quote: "Understand the problem deeply, simplify complexity, and build something reliable.",
  },
};
