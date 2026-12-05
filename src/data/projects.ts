// Projects: own products, open-source work and shipped client products.
// Screenshots are imported so Astro can optimize them (WebP/AVIF, srcset).
// OSS tools without a screenshot render a code-motif card instead (image: null).

import type { ImageMetadata } from "astro";
import blkat from "../assets/projects/blkat.png";
import byinks from "../assets/projects/byinksmarketing.png";
import citrava from "../assets/projects/citravaglobal.png";
import gritgateway from "../assets/projects/gritgateway.png";
import hommesalon from "../assets/projects/hommesalon.png";
import hopedelivery from "../assets/projects/hopedelivery.png";
import podx from "../assets/projects/podx.png";
import royalti from "../assets/projects/royalti.png";
import shortlet from "../assets/projects/shortlet.png";
import sportboo from "../assets/projects/sportboo.png";
import umbrelar from "../assets/projects/umbrelar.png";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "repo" | "demo" | "npm";
}

export interface Project {
  slug: string;
  name: string;
  type: "oss" | "product";
  tag: string;
  period: string;
  summary: string;
  description: string;
  stack: string[];
  image: ImageMetadata | null;
  links: ProjectLink[];
  featured: boolean;
}

export const projects: Project[] = [
  // ── Own products ─────────────────────────────────────────────────────────
  {
    slug: "umbrelar",
    name: "Umbrelar",
    type: "product",
    tag: "AI marketing platform",
    period: "Jul 2026 – Present",
    summary: "An AI marketing platform that creates, publishes and sells for small businesses. US company registered in Wyoming.",
    description:
      "My own AI marketing company, registered in Wyoming, US. It turns a business brief into branded flyers, videos and captions, publishes them to Facebook, Instagram, TikTok, Threads, YouTube and LinkedIn, launches ad campaigns and runs a WhatsApp AI sales inbox. 14 agent specs on the Vercel AI SDK are routed through Cloudflare AI Gateway and OpenRouter with model fallback, per-tenant cost tagging and budget caps. Every generated asset passes a vision-QA loop scored in Langfuse, and a TypeScript monorepo with 470+ test files keeps it honest.",
    stack: ["TypeScript", "Vercel AI SDK", "Cloudflare AI Gateway", "OpenRouter", "Langfuse", "Sentry"],
    image: umbrelar,
    links: [
      { label: "Visit site", href: "https://umbrelar.com", kind: "demo" },
      { label: "App", href: "https://app.umbrelar.com", kind: "demo" },
    ],
    featured: true,
  },
  {
    slug: "hommesalon",
    name: "HommeSalon",
    type: "product",
    tag: "Escrow booking marketplace",
    period: "Aug – Dec 2026",
    summary: "Book barbers, stylists and beauticians, with payment held in escrow until the job is done.",
    description:
      "A marketplace for booking barbers, stylists and beauticians, with payment held in escrow until the job is done (Express + Drizzle + PostgreSQL + Redis/BullMQ, React + TanStack Query, 34 tables). All money rules live in one package shared by API and web. Every transfer checks five invariants inside the transaction, partial unique indexes make a double release impossible, and an idempotent reconcile sweep replaces timers so crashed workers lose nothing.",
    stack: ["Express", "Drizzle", "PostgreSQL", "Redis", "BullMQ", "React", "TanStack Query"],
    image: hommesalon,
    links: [{ label: "Visit site", href: "https://hommesalon.com", kind: "demo" }],
    featured: true,
  },

  // ── Open source ──────────────────────────────────────────────────────────
  {
    slug: "fyngarin",
    name: "Fyngarin",
    type: "oss",
    tag: "Hand-gesture control for macOS",
    period: "Nov – Dec 2026",
    summary: "A native macOS app that turns the camera into a touchscreen.",
    description:
      "About 9.7K lines of Swift on Apple Vision and AVFoundation: pinch to click, drag, scroll and zoom, plus on-device voice commands. A safety layer guards against accidental input, with 86 XCTest cases and CI.",
    stack: ["Swift", "Apple Vision", "AVFoundation", "XCTest", "GitHub Actions"],
    image: null,
    links: [{ label: "GitHub", href: "https://github.com/iEmmanuel104/fyngarin", kind: "repo" }],
    featured: true,
  },
  {
    slug: "deployx",
    name: "DeployX",
    type: "oss",
    tag: "Self-hosted PaaS",
    period: "Apr 2026 – Present",
    summary: "A self-hosted deployment platform, built secure by design.",
    description:
      "A self-hosted deployment platform (Fastify + SvelteKit + Drizzle + Docker + Traefik) with automatic TLS, container hardening and encrypted per-project secrets. The build pipeline closes 7 of 11 known vulnerability classes found in a comparable tool.",
    stack: ["Fastify", "SvelteKit", "Drizzle", "Docker", "Traefik"],
    image: null,
    links: [{ label: "GitHub", href: "https://github.com/iEmmanuel104/deployx", kind: "repo" }],
    featured: true,
  },
  {
    slug: "ragcontext",
    name: "RAGContext",
    type: "oss",
    tag: "Multi-tenant retrieval infrastructure",
    period: "Feb – Mar 2026",
    summary: "Multi-tenant RAG infrastructure for AI search over a business's own data.",
    description:
      "A multi-tenant retrieval platform with pgvector and Qdrant backends, Postgres row-level security for tenant isolation, semantic chunking, BullMQ ingestion workers and an MCP server.",
    stack: ["PostgreSQL", "pgvector", "Qdrant", "Drizzle", "BullMQ", "MCP"],
    image: null,
    links: [{ label: "GitHub", href: "https://github.com/iEmmanuel104/ragcontext", kind: "repo" }],
    featured: true,
  },
  {
    slug: "expo-shipkit",
    name: "expo-shipkit",
    type: "oss",
    tag: "Expo deployment CLI · npm",
    period: "Jan – May 2026",
    summary: "Open-source CLI automating Expo/EAS builds and App Store / Play Store submission.",
    description:
      "A published TypeScript CLI (npm v2.1.0, MIT) that automates Expo/EAS builds and App Store / Play Store submission, with version tracking and credential management.",
    stack: ["TypeScript", "Expo", "EAS Build", "Commander.js", "npm"],
    image: null,
    links: [
      { label: "npm", href: "https://www.npmjs.com/package/expo-shipkit", kind: "npm" },
      { label: "GitHub", href: "https://github.com/iEmmanuel104/expo-shipkit", kind: "repo" },
    ],
    featured: true,
  },
  {
    slug: "podx",
    name: "PodX",
    type: "oss",
    tag: "On-chain video meetings",
    period: "Feb – Mar 2025",
    summary: "Web3 video conferencing with token-gated calls and on-chain tipping.",
    description:
      "A Web3 video-conferencing app (Next.js + Express) with smart wallets, gasless token-gated calls, on-chain tipping and attendee NFTs.",
    stack: ["Next.js", "Express", "Privy", "Coinbase OnchainKit", "Stream.io", "Viem", "Solidity"],
    image: podx,
    links: [
      { label: "Live demo", href: "https://www.podx.fun", kind: "demo" },
      { label: "GitHub", href: "https://github.com/iEmmanuel104/PODX", kind: "repo" },
    ],
    featured: false,
  },
  {
    slug: "autovidit",
    name: "AutoVidit",
    type: "oss",
    tag: "Automated short-video generation",
    period: "Feb 2026",
    summary: "A pipeline that writes, illustrates and voices short videos automatically.",
    description:
      "A video pipeline (Node API + Python worker, BullMQ) chaining LLM script generation, image generation and text-to-speech with a quota-aware job dispatcher.",
    stack: ["Node.js", "Python", "BullMQ", "Gemini", "Groq", "edge-tts"],
    image: null,
    links: [{ label: "GitHub", href: "https://github.com/iEmmanuel104/autovidit", kind: "repo" }],
    featured: false,
  },

  // ── Shipped products (client work) ─────────────────────────────────────────
  {
    slug: "gritgateway",
    name: "Grit Gateway",
    type: "product",
    tag: "AI mentorship platform · client",
    period: "Apr – Jun 2026",
    summary: "AI scoring and admin tooling for a talent platform serving African students.",
    description:
      "Rebuilt the platform's AI scoring on Next.js 16 Server Actions, Firebase and the Vercel AI SDK with Claude, and fixed structured-output failures by moving to the gateway's native Anthropic endpoint. Cut Firestore quota pressure with shared Redis caches and batched reads, and added a self-draining scoring queue, AI cost tracking, multi-cohort admin tools and Playwright end-to-end tests.",
    stack: ["Next.js 16", "Firebase", "Vercel AI SDK", "Anthropic Claude", "Redis", "Playwright"],
    image: gritgateway,
    links: [{ label: "Visit site", href: "https://gritgateway.com", kind: "demo" }],
    featured: false,
  },
  {
    slug: "citrava-global",
    name: "Citrava Global",
    type: "product",
    tag: "Company site & CMS · client, Netherlands",
    period: "Oct – Dec 2026",
    summary: "Server-rendered company site and CMS for a Dutch training business.",
    description:
      "A server-rendered site and CMS (Fastify + Nunjucks + Prisma/PostgreSQL, React admin) with a Cloudflare Worker + R2 media pipeline, scroll-driven GSAP/Three.js motion, Playwright checks and a Docker deploy.",
    stack: ["Fastify", "Nunjucks", "Prisma", "PostgreSQL", "React", "Cloudflare R2", "GSAP", "Three.js"],
    image: citrava,
    links: [{ label: "Visit site", href: "https://www.citravaglobal.nl", kind: "demo" }],
    featured: false,
  },
  {
    slug: "hope-delivery",
    name: "The Hope Delivery Foundation",
    type: "product",
    tag: "Nonprofit donation platform · Canada",
    period: "Aug 2026",
    summary: "Donation and content platform for a Canadian nonprofit.",
    description:
      "A Fastify + Prisma + PostgreSQL API with Stripe Checkout and idempotent webhook reconciliation, argon2 admin auth with an audit log, and a CMS-style admin console, hosted for near-zero cost.",
    stack: ["Fastify", "Prisma", "PostgreSQL", "Stripe Checkout", "argon2"],
    image: hopedelivery,
    links: [{ label: "Visit site", href: "https://thehopedeliveryfoundation.ca", kind: "demo" }],
    featured: false,
  },
  {
    slug: "royalti",
    name: "Royalti.io",
    type: "product",
    tag: "Music royalty platform",
    period: "Shipped",
    summary: "Multi-tenant music-royalty SaaS with DDEX distribution and BigQuery analytics.",
    description:
      "A multi-tenant music-royalty platform processing 50K+ events a day: a DDEX engine across 200+ streaming providers, a BigQuery analytics pipeline and an MCP server with 123+ typed tools for AI-driven analytics.",
    stack: ["TypeScript", "Express", "PostgreSQL", "BigQuery", "GCP", "Stripe"],
    image: royalti,
    links: [{ label: "Visit site", href: "https://royalti.io", kind: "demo" }],
    featured: false,
  },
  {
    slug: "blkat",
    name: "Blkat",
    type: "product",
    tag: "Social + events platform",
    period: "Shipped · iOS · Android",
    summary: "A US social and events network across web, iOS and Android.",
    description:
      "A social and events platform spanning web, iOS, Android and admin, with real-time chat, Stripe and in-app purchase payments, and ticketing integrations. Live on the App Store and Play Store.",
    stack: ["React", "Expo", "Express", "Socket.io", "Prisma", "Stripe"],
    image: blkat,
    links: [{ label: "Visit site", href: "https://blkat.org", kind: "demo" }],
    featured: false,
  },
  {
    slug: "shortlet-lagos",
    name: "Shortlet Lagos",
    type: "product",
    tag: "Web3 real estate",
    period: "Shipped",
    summary: "Blockchain real-estate investment platform with fractional ownership.",
    description:
      "A real-estate investment platform with tokenised listings, fractional ownership and on-chain settlement tied to off-chain KYC/AML checks.",
    stack: ["Solidity", "Web3", "Node.js", "Smart Contracts"],
    image: shortlet,
    links: [{ label: "Visit site", href: "https://www.shortlet-lagos.com", kind: "demo" }],
    featured: false,
  },
  {
    slug: "sportboo",
    name: "Sportboo",
    type: "product",
    tag: "Real-time sports chat",
    period: "Shipped",
    summary: "Multi-sport live chat with sub-100ms message latency.",
    description:
      "Real-time multi-sport live chat on a NestJS + Socket.io gateway with Redis pub/sub across replicas, plus an offline-first chat module in the Flutter app.",
    stack: ["NestJS", "Socket.io", "PostgreSQL", "Redis", "Flutter"],
    image: sportboo,
    links: [{ label: "Visit site", href: "https://www.sportboo.app/", kind: "demo" }],
    featured: false,
  },
  {
    slug: "byinks",
    name: "Byinks Marketing",
    type: "product",
    tag: "Digital marketing site",
    period: "Shipped",
    summary: "Mobile-first marketing site delivered as project coordinator.",
    description:
      "A mobile-first marketing website delivered with a three-person team from design to deployment; domain and hosting changes grew site reach by 20%.",
    stack: ["JavaScript", "Mobile-first", "Hosting"],
    image: byinks,
    links: [{ label: "Visit site", href: "https://byinksfoundation.org/", kind: "demo" }],
    featured: false,
  },
];
