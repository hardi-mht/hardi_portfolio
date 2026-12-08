export type ProjectLink = { label: string; href: string };

/**
 * What kind of work a project was. A visitor reads a portfolio asking "would
 * you do this for me?", and the answer is different for a product I own, a
 * client engagement, something built inside a salaried role, and a proof of
 * concept — so the card says which before it says anything else.
 */
export type ProjectKind =
  | "personal-product"
  | "freelance"
  | "product-work"
  | "proof-of-concept";

export const projectKindLabel: Record<ProjectKind, string> = {
  "personal-product": "Personal product",
  freelance: "Freelance project",
  "product-work": "Product work",
  "proof-of-concept": "Proof of concept",
};

export type Project = {
  id: string;
  title: string;
  tagline: string;
  year: string;
  kind: ProjectKind;
  /**
   * Overrides the label the `kind` would otherwise print on the card and the
   * detail page. For work that belongs to a named studio or product rather
   * than to the generic category — Splizo is mine, but it ships under
   * CodeDharma, and the badge should say so.
   */
  kindLabel?: string;
  role: string;
  /**
   * Cover screenshot in /public/projects. Absent for work with no public
   * surface to photograph — an internal product, an unreleased proof of
   * concept — where the card falls back to a typographic plate rather than
   * to a stock image standing in for something nobody can see.
   */
  image?: string;
  imageAlt?: string;
  /** Short meta label beside the year: "CodeDharma", "Client platform — live". */
  setting: string;

  // The case study, in the order a reader needs it.
  /** Who this was for and how the work came about. */
  context: string;
  /** The thing that actually had to be solved. */
  problem: string;
  /** How it was built — architecture first, features where they follow from it. */
  approach: string[];
  /** What changed once it shipped. Only outcomes that can be checked. */
  results: string[];
  /** What the build taught, including the decisions that were close calls. */
  learnings: string[];

  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
  /**
   * The one-line "technical impact" badge on the card.
   *
   * A measured figure where one exists, and a factual restatement of what the
   * build actually changed where one doesn't — never an invented percentage.
   * Omit the field entirely and the card omits the badge.
   */
  impact?: string;
};

export const projects: Project[] = [
  {
    id: "splizo",
    kind: "personal-product",
    kindLabel: "CodeDharma product",
    image: "/projects/splizo.jpg",
    imageAlt:
      "The Splizo home page — ‘Every rupee, tracked and understood’ beside a printed-receipt panel showing the shared household ledger",
    title: "Splizo",
    tagline: "Where did our money actually go? Not mine — ours",
    year: "2026",
    role: "Sole engineer, end to end",
    setting: "Live",
    context:
      "Splizo started as the spreadsheet I kept for my own household and outgrew it. It is built and shipped under CodeDharma, my own studio, which means the data model, the import formats and what goes out next are all mine to decide and mine to answer for.",
    problem:
      "Most trackers assume one person, one account. Real households run on two salaries, a joint account, five cards, a rented flat in one city, a home loan on another, and money lent to family that isn’t an expense at all.",
    approach: [
      "A Postgres schema through Prisma that treats accounts, people and buckets as first-class, so a transaction belongs to a household rather than to a single user",
      "Imports bank and card statements — CSV, plus ICICI and Google Pay PDFs — so the ledger matches what actually happened",
      "Auto-categorises every transaction with a vendor rule engine that learns from each correction",
      "Tracks spend by category, by bucket (flat, home, car, parents), by account or by person",
      "Keeps the family lending ledger separate, so loans never distort the spending totals",
    ],
    results: [
      "One ledger covering several accounts and cards across two cities, in daily use for my own household",
      "Imported statements reconcile against the real bank record, so the totals aren’t a hand-typed approximation",
      "Live at splizo.codedharma.com, with the CodeDharma site catching up to it",
    ],
    learnings: [
      "The hard part of a money tracker isn’t the charts — it’s parsing what banks actually hand you. Every new statement format is a small reverse-engineering job.",
      "Categorisation only earns trust if correcting it teaches the rule engine. A classifier that forgets gets abandoned inside a week.",
      "Keeping family loans out of the spending totals was a schema decision, not a reporting one. The shape of the data decides which questions you can still ask a year later.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "Postgres", "Tailwind CSS"],
    impact: "One shared ledger for the whole household, not one account per person",
    links: [{ label: "splizo.codedharma.com", href: "https://splizo.codedharma.com" }],
    featured: true,
  },
  {
    id: "a-chosen-son",
    kind: "freelance",
    image: "/projects/a-chosen-son.jpg",
    imageAlt:
      "The AChosenson home page — ‘Transform your life here and now’ over traditional painted deity artwork",
    title: "AChosenson",
    tagline: "A Vedic astrology practice, online end to end",
    year: "2024",
    role: "Full-stack, in a team",
    setting: "Client platform — live",
    context:
      "A freelance engagement for a Gujarat-based Vedic astrologer and numerologist, built with a small team in 2024 and live since. The practice already had an audience. What it didn’t have was anything behind that audience — no catalogue, no booking system, no payment trail, and nobody in-house who could maintain code.",
    problem:
      "Everything ran through Instagram DMs and manual UPI screenshots. One site had to describe a dozen services, take a booking with birth details and payment, sell gemstones, show the studio’s art, and let a small non-technical team keep the catalogue and content fresh.",
    approach: [
      "A React storefront on Chakra UI, Redux Toolkit and React Router, split into a public package and a shared component library inside a Lerna monorepo",
      "An Express API on Node backed by MariaDB rather than a document store, because users, addresses, products, orders, order items and consultation slots are genuinely relational",
      "Razorpay end to end in INR with tax on the cart line — the order created server-side, the signature verified server-side, and the receipt mailed through Nodemailer",
      "Birth-place coordinates resolved to a timezone with geo-tz, so lagna and navamsa charts compute against the right frame",
      "A separate studio admin for the catalogue, blog, art gallery, careers and orders, so the practice runs its day-to-day without touching the codebase",
    ],
    results: [
      "Twenty-plus services, consultations, a gemstone store and the studio’s gallery all selling through one platform",
      "Payments taken and reconciled through Razorpay instead of UPI screenshots, with receipts mailed automatically",
      "The practice has run its own catalogue, blog and orders from the admin since launch, with no developer in the loop",
    ],
    learnings: [
      "Choosing MariaDB over a document store looked conservative at the time and paid for itself the moment orders, order items and consultation slots had to be reported on together.",
      "Birth-time astrology is a timezone problem in disguise. Resolving the birth place to a timezone before computing anything is the difference between charts that are right and charts that are nearly right.",
      "The admin panel is part of the deliverable, not an extra. The engagement ends; the catalogue keeps changing.",
    ],
    stack: [
      "React",
      "Chakra UI",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MariaDB",
      "Razorpay",
      "Lerna",
    ],
    impact:
      "Twenty-plus services on one platform, running the practice’s whole online surface since 2024",
    links: [{ label: "achosenson.com", href: "https://achosenson.com" }],
  },
  {
    id: "thefifthcusp",
    kind: "freelance",
    image: "/projects/thefifthcusp.jpg",
    imageAlt:
      "The Fifth Cusp home page — the brand card on a cosmic purple field, with the eight service verticals across the top nav",
    title: "TheFifthCusp",
    tagline: "Eight service verticals, one booking flow",
    year: "2026",
    role: "Full-stack, in a team",
    setting: "Client platform — live",
    context:
      "A freelance engagement for a spiritual-services practice selling across eight distinct verticals, built with a team. Three applications sit on one API: a public site, an admin, and the backend behind both.",
    problem:
      "The practice ran on manual operations: bookings taken over the phone, remedies emailed by hand, and no single source of truth for the practitioners’ calendar. All eight verticals had to sell and take payment online, each with its own shape of booking.",
    approach: [
      "Three apps against one Express + TypeScript + MongoDB API — a Next.js public site rendered server-side so the service verticals rank, a Vite + React 19 admin, and the backend behind both",
      "A polymorphic booking model, so a new service vertical is a database entry rather than a new route",
      "Razorpay embedded checkout on every vertical and Google Calendar behind the consultations, so a booking completes without a human in the loop",
      "An admin with twenty-two feature areas — services, orders, customers, coupons, content, calendar events, recurring orders and page SEO — plus cron jobs for recurring orders, remedy reminders and stale-payment cleanup",
      "RBAC across admin, manager and employee, JWT access with refresh tokens held in the database so a logout genuinely ends the session, and Zod validation on every request",
    ],
    results: [
      "All eight verticals sell and take payment online through the same booking flow",
      "Consultations land in the practitioners’ Google Calendar unattended, and recurring orders, remedy reminders and stale payments are handled by cron rather than by someone remembering",
      "The practice runs services, orders, customers, coupons, content and page SEO from the admin itself",
    ],
    learnings: [
      "The polymorphic booking model was the decision the whole project rested on. Eight verticals modelled separately would have been eight codebases wearing one domain name.",
      "Server-rendering the public site mattered commercially rather than technically — these are services people go looking for.",
      "Holding refresh tokens in the database is slightly more work and the only way a logout actually ends a session.",
    ],
    stack: [
      "Next.js",
      "React 19",
      "TypeScript",
      "Express",
      "MongoDB",
      "Razorpay",
      "Google Calendar API",
    ],
    impact:
      "Eight verticals selling through one booking flow, with the practice running its day-to-day from the browser",
    links: [{ label: "thefifthcusp.com", href: "https://thefifthcusp.com" }],
  },
  {
    id: "clara",
    kind: "product-work",
    title: "Clara",
    tagline: "An in-product AI assistant, re-architected as an agent",
    year: "2026",
    role: "Architect & lead engineer",
    setting: "AppVentory — production",
    context:
      "Clara is AppVentory’s in-product AI assistant. I picked the work up as it was hitting the ceiling of its original design and led the re-architecture — from a scripted pipeline to an agent that chooses its own next step.",
    problem:
      "Clara ran on a rigid fixed pipeline: every question took the same path, so it could not combine sources, follow up on itself, or handle anything its authors had not scripted in advance.",
    approach: [
      "Replaced the fixed pipeline with a ReAct loop — the model reasons, picks a tool, observes the result, and decides again",
      "Exposed product capabilities as LLM function-calling tools behind a router, so new capabilities are registered rather than hard-wired",
      "Added retrieval over a Qdrant vector store so answers are grounded in product and tenant data",
      "Used Redis for conversation memory and to keep multi-step tool runs fast under load",
    ],
    results: [
      "Questions that span several sources resolve in one conversation, instead of dying on the pipeline’s single path",
      "A new capability now ships as a registered tool rather than as a change to the pipeline itself",
      "Answers are grounded in product and tenant data through retrieval, so the assistant speaks about what the tenant actually has",
    ],
    learnings: [
      "A fixed pipeline fails quietly — it answers, just not the question that was asked. Letting the model observe its own tool results is what made those failures visible.",
      "The tool boundary is the real design work. A tool that returns too much makes the model wander; one that returns too little makes it guess.",
      "Conversation memory is a latency problem before it is a quality problem. Multi-step runs only feel usable if the state they read is already warm.",
    ],
    stack: ["LLM function-calling", "ReAct", "RAG", "Qdrant", "Node.js", "Redis", "AWS"],
    impact: "Replaced a fixed pipeline with a ReAct loop that reasons, acts and observes",
    links: [],
    featured: true,
  },
  {
    id: "screening-agent",
    kind: "proof-of-concept",
    title: "AI Application-Screening Agent",
    tagline: "Reviewable candidate evaluations for a hiring team",
    year: "2025",
    role: "Frontend & dashboard",
    setting: "Collaboration",
    context:
      "A proof of concept built with a backend engineer. Applications arrive through a Telegram bot, a Python pipeline evaluates them against the role criteria, and a dashboard puts the result in front of a person. I built the frontend and the dashboard.",
    problem:
      "An automated screening pipeline is only useful if a human can audit what it decided — raw model output is not a hiring decision.",
    approach: [
      "Built a Next.js and TypeScript dashboard for viewing screened applications and evaluation results from MongoDB",
      "Designed the UI to present candidate evaluations and outcomes in a clear, reviewable format for the hiring team",
      "Worked with a backend engineer on the Python screening pipeline — ingestion via the Telegram Bot API, evaluation against role criteria",
    ],
    results: [
      "Screened applications and their evaluations read as one reviewable list, with the reasoning attached to each outcome",
      "A working path from application to reviewed shortlist, proven far enough to judge whether it was worth building properly",
    ],
    learnings: [
      "For a screening tool the interface is the product. A score is worth nothing to a hiring manager who can’t see what the model read to get there.",
      "Proof of concept means deciding what not to build. No auth model, no multi-tenancy — just enough to answer the question that was asked.",
    ],
    stack: ["Next.js", "TypeScript", "Python", "MongoDB", "Telegram Bot API"],
    impact: "Model output surfaced as reviewable evaluations, not raw decisions",
    links: [],
  },
];

/** The badge text for a project: its own override, else its kind's label. */
export function projectLabel(project: Project) {
  return project.kindLabel ?? projectKindLabel[project.kind];
}
