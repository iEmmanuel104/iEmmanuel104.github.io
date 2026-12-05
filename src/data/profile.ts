// ───────────────────────────────────────────────────────────────────────────
// SINGLE SOURCE OF TRUTH: top-level profile / identity.
// Edit this file to update the hero, about section, contact and meta tags.
// ───────────────────────────────────────────────────────────────────────────

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  /** lucide-style key used to pick an inline SVG in components/Icon.astro */
  icon: "github" | "linkedin" | "twitter" | "devto" | "mail";
}

export const profile = {
  name: "Emmanuel Umukoro",
  fullName: "Umukoro Emmanuel Oghenerukevwe",
  // Short role label used in the hero rotator
  roles: [
    "Senior Software Engineer",
    "Web3 Engineer",
    "AI / LLM Systems Builder",
    "Backend & Microservices Architect",
  ],
  title: "Senior Software Engineer",
  tagline: "TypeScript · Mobile · AI/LLM Platforms",
  location: "Lagos, Nigeria",
  availability: "Open to remote roles & relocation",
  email: "Emmanuel.umukoro22@gmail.com",
  cv: "/cv/UmukoroEmmanuel.pdf",

  // The canonical professional summary (verbatim from the CV).
  bio: "Software engineer with nearly five years building and running production systems in TypeScript, Node.js and PostgreSQL, across multi-tenant SaaS, payments, identity verification, mobile apps and AI pipelines. Led engineering on a US social and events platform (Blkat) and spent four years on a music-royalty SaaS (Royalti.io) that processes 50K+ events a day from 200+ streaming providers. Most recently architected SecureMe, an identity-verification platform with 649 API operations and 445 test files, and built Umbrelar, an AI marketing platform whose 14 model-routed agents create and publish content across six social networks.",

  // A few headline narrative paragraphs for the About section.
  about: [
    "I build the systems behind the product. For nearly five years I've architected and shipped production platforms across payments, identity verification, real-time communication, music royalties, mobile and AI, usually owning the backend end-to-end and often the full stack, mobile app and admin console too.",
    "Most of my work is TypeScript, Node.js and PostgreSQL: multi-tenant SaaS, queue-driven pipelines, Stripe and in-app purchase payments, and Expo apps on iOS and Android. On the AI side I build MCP servers, model-routed agents and evaluation loops that catch bad output before a user sees it. I also do QA properly: I've written 279 test cases and filed 79 defects on a Toptal mobile engagement, and I verify fixes by reverting them and watching a test fail.",
    "I'm currently running Synquanta, where I lead engineering on client platforms like SecureMe, and building Umbrelar, an AI marketing platform for small businesses. On the side I open-source tools like Fyngarin, DeployX and expo-shipkit.",
  ],

  // Headline metrics surfaced near the hero / about.
  stats: [
    { value: "12", label: "Engineering roles delivered" },
    { value: "50K+", label: "Daily events processed" },
    { value: "649", label: "API operations on SecureMe" },
    { value: "14", label: "AI agents in Umbrelar" },
  ],

  // The strengths the user explicitly wants outlined clearly.
  strengths: [
    {
      title: "Scalable Microservices",
      blurb:
        "Event-driven backends, multi-tenant SaaS, BullMQ/Kafka pipelines, and horizontally-scalable real-time messaging with Socket.io + Redis pub/sub.",
      icon: "layers",
    },
    {
      title: "Web3 & Blockchain",
      blurb:
        "Solidity smart contracts, ZK-SNARK proofs (Circom + SnarkJS), account abstraction, gasless transactions, on-chain settlement and IPFS-anchored identity.",
      icon: "blocks",
    },
    {
      title: "AI / LLM Agents",
      blurb:
        "Production MCP servers (123+ typed tools), model-routed agents on the Vercel AI SDK with OpenRouter fallback, multi-tenant RAG, and Langfuse-scored evaluation loops.",
      icon: "sparkles",
    },
    {
      title: "Full-Stack & Mobile",
      blurb:
        "Next.js/React/SvelteKit web, React Native + Expo cross-platform apps with native auth, IAP and OTA updates, plus admin dashboards, shipped across web, iOS and Android.",
      icon: "smartphone",
    },
  ],

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/iEmmanuel104",
      handle: "iEmmanuel104",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/iEmmanuel104",
      handle: "iEmmanuel104",
      icon: "linkedin",
    },
    {
      label: "X / Twitter",
      href: "https://twitter.com/EmmanuelUmukor0",
      handle: "@EmmanuelUmukor0",
      icon: "twitter",
    },
    {
      label: "dev.to",
      href: "https://dev.to/iEmmanuel104",
      handle: "iEmmanuel104",
      icon: "devto",
    },
  ] satisfies SocialLink[],
} as const;

export type Profile = typeof profile;
