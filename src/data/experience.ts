// Work history, reverse-chronological. Drives the Experience timeline.
// To add a role, prepend an object. `current: true` shows the "Now" badge.

export interface ExperienceLink {
  label: string;
  href: string;
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  current?: boolean;
  location: string;
  /** one-line framing of the engagement */
  summary: string;
  highlights: string[];
  stack: string[];
  links: ExperienceLink[];
}

export const experience: Experience[] = [
  {
    company: "Synquanta",
    role: "Founder & Lead Engineer",
    start: "Dec 2025",
    end: "Present",
    current: true,
    location: "Lagos, Nigeria (Remote)",
    summary:
      "Engineering studio building client platforms, led by SecureMe and an AI lead pipeline.",
    highlights: [
      "Lead engineer on SecureMe, an identity-verification and family-safety platform built for a client: Fastify 5 + Zod + Prisma + BullMQ API with 649 OpenAPI operations and 112 data models, AWS Rekognition face matching, NIN lookup and Paystack, each behind an interface with an in-memory fake so the whole API runs and tests without credentials.",
      "Built the security baseline: argon2id, rotating JWT refresh tokens with reuse detection, organisation-scoped RBAC, field-level encryption, an append-only audit trail enforced by a database trigger, and idempotent writes; covered by 445 test files and a CI gate that fails on migration drift.",
      "Shipped the Expo iOS/Android app and a React + Vite operations console through 700+ reviewed pull requests, with staging builds on TestFlight and Google Play internal testing.",
      "Built an AI lead-research and sales pipeline (Fastify + Prisma + BullMQ) that processes 500+ businesses a night, from Google Maps ingestion to Claude-based lead scoring and a Retell AI voice agent with do-not-call compliance.",
    ],
    stack: ["Fastify 5", "Zod", "Prisma", "BullMQ", "PostgreSQL", "AWS Rekognition", "Paystack", "Expo", "React", "Vite", "Anthropic Claude", "Retell AI"],
    links: [{ label: "synquanta.com", href: "https://synquanta.com" }],
  },
  {
    company: "Elevate Youth",
    role: "QA Engineer, Mobile (Contract via Toptal)",
    start: "Jul 2026",
    end: "Aug 2026",
    location: "United States (Remote)",
    summary:
      "Mobile QA on a mental-health app for children, parents and therapists.",
    highlights: [
      "Wrote 279 test cases traced to a 71-requirement index built from the 184-page product guide, for an Expo React Native + NestJS mental-health app for children, parents and therapists.",
      "Filed 79 tracked defects (45 API, 34 mobile), including subscription-access and billing-integrity bugs, and rebuilt the Postman/Newman regression suite (63 requests, 100 assertions).",
      "Added 265 backend unit and end-to-end tests and got the development branch's CI green for the first time; verified each fix by reverting it and confirming a test failed.",
    ],
    stack: ["Expo", "React Native", "NestJS", "Postman", "Newman", "Jest", "Jira", "Requirements traceability"],
    links: [],
  },
  {
    company: "Revelo",
    role: "AI Trainer / LLM Evaluator (Contract, ongoing)",
    start: "Feb 2026",
    end: "Present",
    location: "Remote",
    summary:
      "Evaluated AI coding-agent work on real open-source Python issues.",
    highlights: [
      "Evaluated AI coding-agent work on real GitHub issues in open-source Python projects (Vyper, dlt, Pylint, Briefcase, dishka), rating paired solutions against a 13-code weakness taxonomy and 8 comparison criteria with written justifications.",
      "Built Python tooling to pick suitable issues and scaffold reproducible environments with pinned dependencies and Dockerfiles, which made each evaluation repeatable.",
    ],
    stack: ["Python", "Docker", "LLM output evaluation", "GitHub"],
    links: [{ label: "revelo.com", href: "https://www.revelo.com" }],
  },
  {
    company: "Royalti.io",
    role: "Senior Backend Engineer",
    start: "Feb 2022",
    end: "Apr 2026",
    location: "Lagos, Nigeria",
    summary:
      "Four years on a multi-tenant music-royalty SaaS processing 50K+ events a day.",
    highlights: [
      "Architected the multi-tenant music-royalty platform (TypeScript, Express, PostgreSQL on GCP App Engine) processing 50K+ events a day, with BullMQ queues, Redis caching and Stripe usage-based billing.",
      "Built the DDEX engine and BigQuery analytics pipeline integrating 200+ streaming providers (Spotify, Apple Music, YouTube) over SFTP and APIs; automatic CSV/Excel pattern recognition cut manual data curation by about 80%.",
      "Built an MCP server exposing 123+ typed tools across 14 royalty domains with Zod validation, circuit breakers and tenant-scoped caching, powering AI-driven analytics for enterprise clients.",
      "Designed the super-admin dashboard (Next.js + Vercel AI SDK) and nso.to, a multi-tenant smart-link SaaS for music marketing (Hono + Drizzle + Payload CMS).",
    ],
    stack: ["TypeScript", "Express", "PostgreSQL", "BigQuery", "GCP App Engine", "BullMQ", "Redis", "Stripe", "MCP", "Next.js", "Vercel AI SDK", "Hono", "Drizzle"],
    links: [
      { label: "royalti.io", href: "https://royalti.io" },
      { label: "nso.to", href: "https://nso.to" },
    ],
  },
  {
    company: "Blkat.io",
    role: "Software Engineering Lead (Contract)",
    start: "Dec 2023",
    end: "Present",
    location: "Atlanta, GA, USA (Remote)",
    summary:
      "Led engineering on a US social and events platform across web and mobile.",
    highlights: [
      "Led full-stack architecture of a social and events platform across five client surfaces: React web app, Express API, Socket.io chat microservice, Expo mobile app and admin console.",
      "Shipped the iOS and Android apps with Apple and Google sign-in, push notifications, in-app purchases and over-the-air updates, sharing stores, schemas and the API client with the web monorepo.",
      "Built payments on Stripe Checkout and Connect for vendor payouts plus Apple/Google in-app purchases, with reconciliation audits and webhook integrations for 4+ ticketing partners (Eventbrite, Humanitix).",
      "Built a horizontally scalable chat service on Redis pub/sub and a server-side event-pass generator (Next.js + Canvas) used across 4+ concurrent events.",
      "Led the platform full time until Aug 2026 and have been on a maintenance retainer since: built a Next.js leads hub that merges Postgres and MongoDB contacts with deduplication, suppressions and CSV export, and extended the admin console with event registration controls, door teams, email campaigns and attendance exports.",
    ],
    stack: ["React", "Vite", "Express", "Socket.io", "Expo", "Next.js", "Prisma", "Redis", "Stripe Connect", "Apple / Google IAP"],
    links: [
      { label: "blkat.org", href: "https://blkat.org" },
      { label: "App Store", href: "https://apps.apple.com/ng/app/blackat/id6762496377" },
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=org.blkat.app" },
    ],
  },
  {
    company: "HH-Holdings · ID-Certify",
    role: "Backend / Blockchain Engineer (Contract)",
    start: "Feb 2025",
    end: "Aug 2025",
    location: "Lagos, Nigeria",
    summary:
      "Built a blockchain-backed identity-verification platform with ZK proofs.",
    highlights: [
      "Architected a NestJS identity-verification platform with multi-tier KYC/AML checks, a 20-factor trust-scoring engine and a verification marketplace across 152 REST endpoints.",
      "Developed a Solidity smart contract and a zero-knowledge-proof microservice (Circom + SnarkJS) for privacy-preserving attestation, with encrypted documents anchored on IPFS.",
      "Built a domestic-staff marketplace backend (NestJS + Prisma) and Next.js frontend with a hiring state machine, Stripe payments and Firebase auth.",
    ],
    stack: ["NestJS", "Solidity", "Circom", "SnarkJS", "IPFS", "Prisma", "PostgreSQL", "Firebase", "Stripe", "Next.js"],
    links: [{ label: "idcertify.ai", href: "https://idcertify.ai/" }],
  },
  {
    company: "Sportboo · ChatNow",
    role: "Backend Engineer (Contract)",
    start: "Nov 2024",
    end: "Apr 2025 · Apr – Aug 2026",
    location: "Lagos, Nigeria",
    summary:
      "Real-time multi-sport live chat, then an offline-first Flutter chat module in 2026.",
    highlights: [
      "Designed a NestJS + Socket.io gateway for real-time multi-sport live chat with sub-100ms message latency, PostgreSQL persistence and Redis pub/sub across replicas.",
      "In 2026, built the Flutter app's offline-first chat module (Drift outbox, reply threads, invites) against the chat service behind the API gateway, and hardened the service for multiple replicas.",
    ],
    stack: ["NestJS", "Socket.io", "PostgreSQL", "Redis", "Flutter", "Drift"],
    links: [{ label: "sportboo.app", href: "https://www.sportboo.app/" }],
  },
  {
    company: "Busy2Shop",
    role: "Backend Engineer (Contract)",
    start: "Aug 2024",
    end: "Mar 2025",
    location: "Lagos, Nigeria",
    summary:
      "Built a shopper marketplace backend with real-time delivery logistics.",
    highlights: [
      "Built a shopper-marketplace backend (Express + Sequelize) with Paystack and Stripe payments, BullMQ queues, push notifications and WebRTC shopper-agent calling.",
      "Built real-time delivery logistics: agent location tracking, ShipBubble integration and a Socket.io order trail.",
    ],
    stack: ["Express", "Sequelize", "PostgreSQL", "BullMQ", "Socket.io", "WebRTC", "ShipBubble", "Paystack", "Stripe"],
    links: [{ label: "busy2shop.com", href: "https://busy2shop.com" }],
  },
  {
    company: "Shortlet Lagos",
    role: "Software Engineering Lead (Contract)",
    start: "Sep 2024",
    end: "Nov 2024",
    location: "Lagos, Nigeria",
    summary:
      "Led an 8-week build of a blockchain real-estate investment platform.",
    highlights: [
      "Led an 8-week build of a real-estate investment platform with tokenised listings, fractional ownership and on-chain settlement tied to off-chain KYC/AML checks.",
    ],
    stack: ["Solidity", "Web3 Wallets", "Smart Contracts", "Node.js", "KYC/AML"],
    links: [{ label: "shortlet-lagos.com", href: "https://www.shortlet-lagos.com" }],
  },
  {
    company: "Proudly Named Africa",
    role: "Backend Engineer (Contract)",
    start: "Apr 2024",
    end: "Jul 2024",
    location: "Lagos, Nigeria",
    summary:
      "Built a cultural-naming platform with moderation and full-text search.",
    highlights: [
      "Built a NestJS modular monolith for an African cultural-naming platform with admin moderation, content approval and full-text search; integrated analytics, push notifications, reCAPTCHA, background jobs and Supabase auth.",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Supabase", "OneSignal"],
    links: [{ label: "proudlynamed.africa", href: "https://www.proudlynamed.africa/" }],
  },
  {
    company: "Mariblock",
    role: "Frontend Engineer (Contract)",
    start: "Feb 2023",
    end: "Mar 2023",
    location: "Lagos, Nigeria",
    summary: "Built a blockchain news site on Ghost with custom theming.",
    highlights: [
      "Built a Ghost-based blockchain news site with custom themes, responsive layouts and SEO-focused loading.",
    ],
    stack: ["Ghost CMS", "Custom Theming", "SEO"],
    links: [{ label: "mariblock.com", href: "https://www.mariblock.com/" }],
  },
  {
    company: "Byinks Marketing Consulting",
    role: "Software Engineer (Contract)",
    start: "Aug 2022",
    end: "Jan 2023",
    location: "Lagos, Nigeria",
    summary:
      "Built a mobile-first marketing site and coordinated a three-person team.",
    highlights: [
      "Built a mobile-first marketing website and coordinated a three-person team from design to deployment; domain and hosting changes grew site reach by 20%.",
    ],
    stack: ["JavaScript", "Mobile-first Design", "Hosting", "Agile"],
    links: [{ label: "byinksfoundation.org", href: "https://byinksfoundation.org/" }],
  },
];
