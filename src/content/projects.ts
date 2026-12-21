import type { StaticImageData } from "next/image";

import triaxHome from "@/assets/work/triax/home-desktop.webp";
import triaxAbout from "@/assets/work/triax/about-desktop.webp";
import triaxProducts from "@/assets/work/triax/products-desktop.webp";
import triaxServices from "@/assets/work/triax/services-desktop.webp";
import triaxNews from "@/assets/work/triax/news-desktop.webp";
import triaxCareers from "@/assets/work/triax/careers-desktop.webp";
import triaxLong from "@/assets/work/triax/home-long.webp";
import triaxHomeMobile from "@/assets/work/triax/home-mobile.webp";
import triaxProductsMobile from "@/assets/work/triax/products-mobile.webp";
import triaxAboutMobile from "@/assets/work/triax/about-mobile.webp";

import shopCatalog from "@/assets/work/shop/catalog-desktop.webp";
import shopCatalogDark from "@/assets/work/shop/catalog-desktop-dark.webp";
import shopProduct from "@/assets/work/shop/product-desktop.webp";
import shopCart from "@/assets/work/shop/cart-desktop.webp";
import shopAdmin from "@/assets/work/shop/admin-desktop.webp";
import shopLogin from "@/assets/work/shop/login-desktop.webp";
import shopCatalogMobile from "@/assets/work/shop/catalog-mobile.webp";
import shopProductMobile from "@/assets/work/shop/product-mobile.webp";

import studioCompound from "@/assets/work/studio/board-compound.webp";
import studioCar from "@/assets/work/studio/board-car.webp";
import studioMamaBisi from "@/assets/work/studio/board-mama-bisi.webp";
import studioFlats from "@/assets/work/studio/set-flats.webp";
import studioCast from "@/assets/work/studio/cast-lineup.webp";
import studioExpressions from "@/assets/work/studio/cast-expressions.webp";
import studioMascotConcepts from "@/assets/work/studio/mascot-concepts.webp";
import studioMascotTurnaround from "@/assets/work/studio/mascot-turnaround.webp";

export type ProjectId = "agent" | "website" | "studio" | "shop" | "habits";

export type Shot = {
  src: StaticImageData;
  alt: string;
  caption: string;
  device: "desktop" | "mobile" | "still";
};

export type Metric = { value: string; label: string; detail?: string };
export type Decision = { title: string; body: string };
export type Link = { label: string; href: string };

export type Project = {
  id: ProjectId;
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  period: string;
  status: string;
  role: string;
  summary: string;
  /** One sentence for the home page band. */
  pitch: string;
  overview: string[];
  /** States plainly what Ben did and what he did not do. */
  contribution: string;
  decisions: Decision[];
  metrics: Metric[];
  stack: string[];
  links: Link[];
  privateNote?: string;
  shots: Shot[];
  /** Optional full-page capture used in the browser-frame visual. */
  fullPage?: Shot;
  limitations: string[];
  visual: "pipeline" | "browser" | "reel" | "storefront" | "schema";
};

export const projects: Project[] = [
  {
    id: "agent",
    slug: "ai-customer-care-agent",
    index: "01",
    title: "AI Customer Care Agent",
    shortTitle: "AI Agent",
    category: "AI systems · Retrieval · Voice",
    period: "Oct – Nov 2026",
    status: "Working prototype · not yet deployed",
    role: "Sole developer: architecture, implementation and evaluation",
    summary:
      "A customer-care agent for Triax Technologies that answers only from approved company knowledge, by text, push-to-talk or a live voice call in the browser, and hands the conversation to a person when it should.",
    pitch:
      "Retrieval-grounded answers, deterministic safety gates and interruptible voice calls, with every change measured against an evaluation set.",
    overview: [
      "Customers ask Triax about MyKaab fares, the Marketplace, products that are still in development and their own accounts. A general chatbot will happily invent answers to all of these. The goal was an agent that knows the edge of what it knows.",
      "The agent ingests the public Triax, MyKaab and Triax Marketplace websites into structured Markdown, retrieves the most relevant passages for each question and asks a language model to answer only from them. Anything about a personal account, a payment or a request for a human is routed away from the model entirely.",
      "It runs as a command-line chat, a push-to-talk voice client, an HTTP API built for the Triax website, and a real-time voice call over WebRTC that the caller can interrupt.",
    ],
    contribution:
      "Designed and built end to end by Ben: ingestion, retrieval, prompting, routing, voice, the API, the call server, the evaluation harness and the test suite (96 commits). The repository is private to Triax.",
    decisions: [
      {
        title: "Rules before the model",
        body: "Every message is classified by deterministic rules first. Requests about personal accounts, actions, handovers and the agent's identity never reach the language model: they get fixed, safe replies with the right contact details. Routing reads only the current message, so earlier turns cannot talk a request past these gates.",
      },
      {
        title: "Hybrid retrieval, tuned on evidence",
        body: "A hand-written BM25 index and MiniLM sentence embeddings are merged with reciprocal rank fusion; the keyword weight (0.75) was chosen on the evaluation sets. Passages are added until a 600-word budget is filled rather than taking a fixed top-k, because hit@3 turned out to reward oversized chunks.",
      },
      {
        title: "A fallback that knows why it failed",
        body: "The main model (gpt-oss-120b on Groq) gets one retry. The smaller gpt-oss-20b is tried once, and only for rate limits, server errors, timeouts or dropped connections, never for request errors that would simply fail again. If both fail, the customer hears a polite apology instead of an exception.",
      },
      {
        title: "Validation is its own stage",
        body: "Between the model and the reply, code checks every generated answer. It removes speed promises the knowledge does not support (\"immediately\"), unconditional refund promises and refusals that contradict an answer, and makes sure the right contact details are present.",
      },
      {
        title: "Voice that can be interrupted",
        body: "Browser calls use Pipecat over WebRTC with Silero voice-activity detection. Callers can talk over the agent; saying \"wait\" and then \"continue\" resumes from the sentence that was cut off, found with a playback clock. Speech-to-text is Whisper with a product-name prompt; replies use Azure's Nigerian English neural voice.",
      },
      {
        title: "Measured, not assumed",
        body: "Routing, retrieval, answer quality and speech recognition each have their own harness and datasets, including 40 realistic customer questions with Pidgin and typos. Model and voice choices were made from hand-scored comparisons, recorded in 80 dated reports.",
      },
    ],
    metrics: [
      { value: "95/95", label: "Routing accuracy", detail: "95-question evaluation set, 10 Nov 2026; the first baseline scored 44/52 on an earlier, smaller set" },
      { value: "84%", label: "Retrieval hit rate", detail: "59 of 70 answerable questions have their evidence inside the 600-word context (10 Nov 2026)" },
      { value: "36/40", label: "Realistic questions", detail: "hand-scored good, 4 partial, 0 wrong; one run, 11 Nov 2026" },
      { value: "13.3%", label: "Speech word error rate", detail: "down from 28.6%; product names 19/26 vs 4/26" },
      { value: "509", label: "Offline test functions", detail: "1,102 cases once parametrised; no network or API keys needed" },
    ],
    stack: [
      "Python 3.13",
      "FastAPI",
      "sentence-transformers",
      "BM25 (hand-written)",
      "scikit-learn",
      "Groq · gpt-oss",
      "Whisper",
      "Azure Speech",
      "NVIDIA Riva",
      "Pipecat · WebRTC",
      "Resend",
      "pytest",
    ],
    links: [],
    privateNote: "Private repository owned by Triax Technologies.",
    shots: [],
    limitations: [
      "A prototype: it runs locally and is not deployed yet. The website widget that talks to it lives on an unmerged branch of the Triax website.",
      "The fallback model is on the same provider, so a full Groq outage is not covered. That is logged in the project backlog.",
      "Time to first sound on calls is about 3.5 seconds, and reducing it is the next voice task.",
    ],
    visual: "pipeline",
  },
  {
    id: "website",
    slug: "triax-website",
    index: "02",
    title: "Triax Technologies Website",
    shortTitle: "Triax Website",
    category: "Enterprise web · Frontend · Performance & SEO",
    period: "Oct – Dec 2026",
    status: "Live at triax.com.ng",
    role: "Sole developer of the revamp",
    summary:
      "The corporate website of Triax Technologies, an enterprise software company in Nigeria, taken over as an existing codebase and rebuilt into a fast, animated, searchable site with its own content management.",
    pitch:
      "An inherited Next.js codebase hardened, redesigned and measured: a hand-built canvas globe, structured data on every page type, and hero imagery cut from 16.6 MB to 2.7 MB.",
    overview: [
      "The site already existed when the work began. The first commit imports the original codebase, including an admin portal and its API routes. The brief was to turn it into a site that represents an enterprise software company: credible, fast and easy for the team to keep up to date.",
      "Work ran in deliberate phases: security and reliability first, then a design system, page-by-page redesigns, motion, a light theme, SEO and structured data, performance, and finally accessibility milestones tested with automated tools and two independent test rounds.",
    ],
    contribution:
      "Everything after the initial import is Ben's work (267 commits). The original codebase, and who wrote it, predates the repository's history and is not claimed here.",
    decisions: [
      {
        title: "Harden before redesigning",
        body: "On the first day the imported code went through six phases of fixes: an admin guard and authorisation on server actions, XSS and open-redirect fixes, upload validation, rate limits and security headers, bundled fonts, lint errors from 37 to 0, unit and end-to-end tests, and a CI pipeline.",
      },
      {
        title: "Motion without a motion library",
        body: "A canvas globe of continent dots with Nigeria lit gold runs at 15 fps on a shared clock, under a seeded node network that drifts in time with it. Six drawn hero scenes give each section its own idea. It is all hand-written CSS, SVG and canvas: paused off screen, still under reduced motion, with a site-wide control that pauses all motion.",
      },
      {
        title: "Performance as a feature",
        body: "Hero images went from 16.6 MB to 2.7 MB, the first-visit download on Home was roughly halved, backdrop SVGs are drawn on the client so pages ship 20–30% less HTML, and per-render caching cut Home from 9 database queries to 6.",
      },
      {
        title: "Searchable by design",
        body: "A dynamic sitemap with real modification dates, per-page metadata, admin-editable SEO fields, clean-URL redirects, and JSON-LD for the organisation and its offices, articles, products as software applications, and job postings, escaped against injection.",
      },
      {
        title: "A CMS shaped to the company",
        body: "A custom admin over PostgreSQL and Prisma with three roles. Bloggers can only edit their own posts. It also covers products, services, page copy, careers and applications, the newsletter, the gallery, visitor comments and site settings.",
      },
      {
        title: "Accessibility tested, reported honestly",
        body: "Playwright and axe-core scan every page in the sitemap in both themes at desktop and phone sizes against WCAG 2.2 A/AA. The draft conformance report records 527 checks passing. It is a draft, not a certification, and the site does not claim conformance.",
      },
    ],
    metrics: [
      { value: "16.6 → 2.7 MB", label: "Hero imagery" },
      { value: "~50%", label: "Smaller first visit", detail: "about 1,066 KB to 517 KB on Home" },
      { value: "527", label: "Automated a11y checks passing", detail: "draft report, 0 failed" },
      { value: "1.3 s", label: "Home LCP, best lab run", detail: "phone emulation, from 2.1–4.6 s (22 Oct 2026); an 8-run re-measure next day found a median of 2.35 s and no clear change" },
      { value: "267", label: "Commits", detail: "21 Oct – 18 Dec 2026" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma 7",
      "PostgreSQL",
      "Hand-written CSS",
      "Canvas 2D · SVG",
      "jose (JWT)",
      "Resend",
      "Playwright",
      "axe-core",
      "GitHub Actions",
      "Railway · Cloudflare",
    ],
    links: [{ label: "Visit triax.com.ng", href: "https://triax.com.ng/" }],
    privateNote: "Private repository owned by Triax Technologies.",
    shots: [
      { src: triaxHome, alt: "Triax Technologies home page with a dotted globe and orbiting product tiles", caption: "Home: the globe hero with Triax products in orbit", device: "desktop" },
      { src: triaxProducts, alt: "Triax products page with a rotating glass-panel carousel", caption: "Products: a rotating glass-panel carousel", device: "desktop" },
      { src: triaxServices, alt: "Triax services page with a circuit-board delivery engine illustration", caption: "Services: the circuit-board \"delivery engine\"", device: "desktop" },
      { src: triaxAbout, alt: "Triax about page with points gathering into the Triax mark", caption: "About: points gathering into the Triax mark", device: "desktop" },
      { src: triaxNews, alt: "Triax news page with a beacon and live headline ticker", caption: "News: a beacon and a ticker of the latest real headline", device: "desktop" },
      { src: triaxCareers, alt: "Triax careers page with an orbit of seats", caption: "Careers: \"a seat for you\"", device: "desktop" },
      { src: triaxHomeMobile, alt: "Triax home page on a phone", caption: "Home on a phone", device: "mobile" },
      { src: triaxProductsMobile, alt: "Triax products page on a phone", caption: "Products on a phone", device: "mobile" },
      { src: triaxAboutMobile, alt: "Triax about page on a phone", caption: "About on a phone", device: "mobile" },
    ],
    fullPage: {
      src: triaxLong,
      alt: "Full-length capture of the Triax Technologies home page",
      caption: "The live home page, top to bottom",
      device: "desktop",
    },
    limitations: [
      "Accessibility fixes from December sit on a branch awaiting merge, and the conformance report is still a draft.",
      "The Content Security Policy is report-only for now. Moving hosting closer to users (EU West) is recommended in the performance notes.",
    ],
    visual: "browser",
  },
  {
    id: "studio",
    slug: "mykaab-ai-advertising-studio",
    index: "03",
    title: "MyKaab AI Advertising Studio",
    shortTitle: "MyKaab Studio",
    category: "AI-assisted production · Procedural animation",
    period: "Nov 2026",
    status: "In-house · episodes approved, publication awaiting legal clearance",
    role: "Designed and directed the workflow; built the rendering engine with Claude Code",
    summary:
      "An advertising studio run inside Claude Code for MyKaab, the Triax ride-hailing service: a brief-to-film workflow with a human approval gate at every stage, and a code-driven 2D animation engine that renders finished ad films.",
    pitch:
      "A gated, claims-checked production pipeline plus an animation engine written in Python, where every frame is drawn by code.",
    overview: [
      "MyKaab needed a steady stream of advertising: an animated sitcom-style series, campaign spots in three aspect ratios, and a mascot. The studio treats that as an engineering problem, with a repeatable pipeline, a single source of truth for every claim, and output that can be rebuilt exactly.",
      "Seven Claude Code skills (creative direction, scriptwriting, storyboarding, AI video preparation, motion graphics, post-production and social advertising) drive the stages from brief to final film. The agent acts as producer and must stop at every gate for explicit approval.",
      "Generative image and video tools were prepared but never needed. The finished films come from a Python animation engine: parametric characters, sets and props drawn as vector graphics, frame by frame.",
    ],
    contribution:
      "Ben designed the workflow, its rules and approval gates, and directed the work; the documents and the roughly 25,000-line engine were produced with Claude Code under that direction. Voices were designed and generated with Azure and ElevenLabs. The videos themselves are not published here while legal checks on voices and the mascot are pending.",
    decisions: [
      {
        title: "Gates, not autopilot",
        body: "Brief → Concept → Script → Storyboard → Prompts → Footage → Motion graphics → Final → Distribution. Each stage keeps a status file as its source of truth, and nothing moves forward without a recorded approval.",
      },
      {
        title: "Every claim has evidence",
        body: "Product facts carry evidence labels (client-confirmed, website, in-app, unknown) and are checked against an approved claims file before they can appear in a script, so the ads never promise more than MyKaab does.",
      },
      {
        title: "Animation as code",
        body: "A parametric character rig with three expression intensities, hand anchors solved with two-bone inverse kinematics and a planted-foot walk; a cue-driven performer adds blinks, gaze, idles and loudness-driven lip-sync.",
      },
      {
        title: "A render path with no new dependencies",
        body: "Frames are written as SVG, rasterised by headless Chrome over the DevTools Protocol (Node's built-in WebSocket, no npm packages) and assembled by FFmpeg with captions and audio in 16:9, 9:16 and 4:5. A 1080p frame takes about a quarter of a second.",
      },
      {
        title: "Sound from code too",
        body: "The original score and effects are synthesised with numpy rather than licensed samples, and logged in a licence register alongside every voice line.",
      },
    ],
    metrics: [
      { value: "4 + 2", label: "Episodes and campaigns rendered" },
      { value: "6", label: "Recurring characters", detail: "plus the Kaabi mascot" },
      { value: "~0.25 s", label: "Per 1080p frame" },
      { value: "3", label: "Aspect ratios per export" },
    ],
    stack: [
      "Claude Code skills",
      "Python",
      "numpy",
      "SVG",
      "Headless Chrome (CDP)",
      "Node.js",
      "FFmpeg",
      "Azure Speech",
      "ElevenLabs",
    ],
    links: [],
    privateNote: "Private repository; stills shown with permission.",
    shots: [
      { src: studioCompound, alt: "Animated storyboard frame of a two-storey Lagos compound with characters on the stairs", caption: "Episode 004 storyboard: the compound", device: "still" },
      { src: studioCar, alt: "Animated frame of Emeka smiling in the back of a car", caption: "Episode 004: Emeka on a ride", device: "still" },
      { src: studioMamaBisi, alt: "Animated frame of Mama Bisi holding a phone", caption: "Episode 004: Mama Bisi", device: "still" },
      { src: studioCast, alt: "Character sheet showing the six-character cast in a line-up with silhouettes", caption: "Cast system v1.0: line-up and silhouette test", device: "still" },
      { src: studioExpressions, alt: "Grid of facial expressions for every cast member", caption: "Expression matrix: twelve emotions per character", device: "still" },
      { src: studioMascotConcepts, alt: "Four concept variants of the Kaabi mascot", caption: "Kaabi mascot: four concept directions", device: "still" },
      { src: studioMascotTurnaround, alt: "Kaabi mascot turnaround from front, three-quarter, side and back", caption: "Kaabi turnaround with automated consistency checks", device: "still" },
      { src: studioFlats, alt: "Rendered set of a block of flats with the cast placed for scale", caption: "Set preview: the flats, cast at scale", device: "still" },
    ],
    limitations: [
      "Nothing has been published yet: voice licences, the mascot's name and number plates are going through legal checks.",
      "The AI video and image generation stages were prepared (cost estimation, job validation) but deliberately not used.",
    ],
    visual: "reel",
  },
  {
    id: "shop",
    slug: "triax-tech-shop",
    index: "04",
    title: "Triax Tech Shop",
    shortTitle: "Tech Shop",
    category: "Full-stack e-commerce · Payments · Security",
    period: "Jul – Oct 2026",
    status: "Complete and tested locally · not deployed",
    role: "Sole developer: backend, frontend and design",
    summary:
      "An online electronics store with a real checkout: Paystack payments, stock reservations, automatic refunds and an admin back office, built with Flask and PostgreSQL and a hand-written frontend.",
    pitch:
      "A storefront where money only moves once it is verified: Paystack webhooks, held stock, automatic refunds and revocable sessions, backed by 219 test functions.",
    overview: [
      "The Tech Shop was Ben's first substantial application, started in his first week at Triax. It grew from a simple catalogue into a complete store: accounts with email verification, a catalogue with categories and galleries, wishlists, reviews from verified buyers, a cart, Nigerian delivery details, Paystack checkout, order history, refunds and an admin dashboard.",
      "In October the project went through a one-day hardening pass, about 25 commits, followed the next day by payments, refunds and email verification. That pass turned a working app into one that is careful about money, stock and sessions.",
    ],
    contribution:
      "Built entirely by Ben over 79 commits, from the first scaffold to the payment flow. The screenshots come from a local copy running against demo data.",
    decisions: [
      {
        title: "Money only moves once it's verified",
        body: "An order is marked paid only after Paystack confirms the exact amount, and webhooks are signature-checked. A payment that lands after the hold expires re-reserves the stock if it is still available. If it isn't, the order is refunded automatically.",
      },
      {
        title: "Stock is held, not oversold",
        body: "Unpaid orders hold their stock for 30 minutes. Decrements are atomic and use server-side prices, which fixed a check-then-act race. Status transitions use compare-and-set, so a cancellation restocks exactly once.",
      },
      {
        title: "Sessions that can be revoked",
        body: "JWTs live in httpOnly cookies with CSRF double-submit protection. Access tokens last 15 minutes and refresh silently. Logout revokes the session's tokens, and a token-version bump ends every session after a password change or reset.",
      },
      {
        title: "Abuse-aware by default",
        body: "Logins are rate-limited per IP and per account, and take the same time whether or not the email exists. Reset tokens are hashed and expire after 15 minutes, uploads are checked by content and re-encoded to strip EXIF data, and production refuses to start with unsafe settings.",
      },
      {
        title: "Rules that live in the database",
        body: "Sixteen Alembic migrations, CHECK constraints, prices in whole naira (decimals rejected), case-insensitive emails, indexed foreign keys, and archiving instead of deletion for products that have order history.",
      },
    ],
    metrics: [
      { value: "219", label: "Test functions", detail: "253 cases once parametrised; isolated database per test" },
      { value: "16", label: "Database migrations" },
      { value: "11", label: "API blueprints" },
      { value: "30 min", label: "Stock hold per unpaid order" },
    ],
    stack: [
      "Python",
      "Flask 3",
      "SQLAlchemy 2",
      "Alembic",
      "PostgreSQL",
      "Marshmallow",
      "Flask-JWT-Extended",
      "Flask-Limiter",
      "Paystack",
      "Pillow",
      "pytest",
      "HTML · CSS · JavaScript",
    ],
    links: [],
    privateNote: "Private repository.",
    shots: [
      { src: shopCatalog, alt: "Triax Tech Shop catalogue with a featured Bluetooth speaker", caption: "Catalogue with the featured-product banner", device: "desktop" },
      { src: shopProduct, alt: "Product page for wireless headphones with a gallery and add-to-cart", caption: "Product page with gallery and reviews", device: "desktop" },
      { src: shopCart, alt: "Cart with Nigerian delivery details and a Paystack payment button", caption: "Cart and delivery details before Paystack", device: "desktop" },
      { src: shopAdmin, alt: "Admin dashboard with stock, revenue and an add-item form", caption: "Admin: inventory, stats and catalogue management", device: "desktop" },
      { src: shopCatalogDark, alt: "Tech Shop catalogue in dark mode", caption: "Dark mode", device: "desktop" },
      { src: shopLogin, alt: "Tech Shop sign-in page", caption: "Sign in", device: "desktop" },
      { src: shopCatalogMobile, alt: "Tech Shop catalogue on a phone", caption: "Catalogue on a phone", device: "mobile" },
      { src: shopProductMobile, alt: "Tech Shop product page on a phone", caption: "Product page on a phone", device: "mobile" },
    ],
    limitations: [
      "Not deployed. The README has a deployment checklist (gunicorn or waitress, Redis-backed rate limits, a live webhook URL) that hasn't been run yet.",
      "The frontend has no build step, which keeps it simple but means no bundling or type checking.",
    ],
    visual: "storefront",
  },
  {
    id: "habits",
    slug: "triax-habit-tracker",
    index: "05",
    title: "Triax Habit Tracker",
    shortTitle: "Habit Tracker",
    category: "Backend engineering · Go · API design",
    period: "Sep – Nov 2026",
    status: "Backend only · open source",
    role: "Personal project to learn Go; sole developer",
    summary:
      "A JSON API for tracking daily and weekly habits, written in Go with the standard library and PostgreSQL. There is no frontend: the product is the API, its data model and its rules.",
    pitch:
      "A standard-library Go API where streaks are pure functions, dates are calendar days in the user's own timezone, and the database itself enforces who owns what.",
    overview: [
      "Ben started the tracker in September to learn Go properly, by building something with real rules rather than following a tutorial. The first version was a basic CRUD and authentication API.",
      "In November he audited it and rebuilt it in one long session: bug fixes, a hardened HTTP server, unit and integration tests, completions and streaks, managed migrations, hashed session tokens and CSRF protection, account management, categories, and an OpenAPI 3.1 specification.",
      "It is strictly a backend. There is no user interface, and none is implied.",
    ],
    contribution:
      "Personal project, built entirely by Ben over 16 commits. The repository is public.",
    decisions: [
      {
        title: "Standard library first",
        body: "Routing uses net/http with method patterns, queries use database/sql with hand-written SQL, and logging uses slog. The only dependencies are the Postgres driver, goose for migrations, bcrypt and a token-bucket rate limiter.",
      },
      {
        title: "Dates are calendar days, not instants",
        body: "Each user's IANA timezone decides what \"today\" means. Dates go to and from the database as YYYY-MM-DD strings, never as timestamps, so a session timezone can never shift a check-in by a day. Timezone data is embedded in the binary.",
      },
      {
        title: "Streaks as pure functions",
        body: "streaks() and progress() take completions and \"today\", with no database and no clock, so leap days, year boundaries and ISO weeks are unit-tested directly. An unfinished current period never breaks a streak, and a weekly habit created on a Sunday isn't an instant miss.",
      },
      {
        title: "The database enforces ownership",
        body: "A composite foreign key on (category_id, user_id) makes it impossible for a habit to use another user's category. The (habit_id, completed_on) primary key makes completions idempotent. Deleting a user removes all of their data in one cascade.",
      },
      {
        title: "Sessions done carefully",
        body: "Session tokens are 32 random bytes, and only their SHA-256 hashes are stored. Cookies are HttpOnly and SameSite, and Go's cross-origin protection guards against CSRF. Changing a password signs out every other session in the same transaction.",
      },
      {
        title: "Spec and tests keep each other honest",
        body: "A test checks the OpenAPI 3.1 spec against the server's route table. Integration tests run against real PostgreSQL, refuse any database not named *_test, and run migrations up, down and up again.",
      },
    ],
    metrics: [
      { value: "23", label: "Endpoints" },
      { value: "72", label: "Test functions", detail: "39 unit, 33 integration against real PostgreSQL" },
      { value: "8", label: "Migrations", detail: "managed with goose" },
      { value: "772", label: "Lines of OpenAPI 3.1" },
    ],
    stack: [
      "Go 1.26",
      "net/http",
      "database/sql",
      "PostgreSQL",
      "goose",
      "bcrypt",
      "slog",
      "OpenAPI 3.1",
    ],
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/benokwulu-lgtm/triax-habit-tracker",
      },
    ],
    shots: [],
    limitations: [
      "No frontend, deliberately for now.",
      "Rate limiting is in-memory, so it is only correct for a single instance and doesn't read proxy headers. The code comments say so.",
      "There is no Dockerfile or CI configuration yet.",
    ],
    visual: "schema",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
