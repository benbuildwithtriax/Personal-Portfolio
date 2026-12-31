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

import shopHome from "@/assets/work/shop/home-desktop.webp";
import shopListing from "@/assets/work/shop/listing-desktop.webp";
import shopCart from "@/assets/work/shop/cart-desktop.webp";
import shopProduct from "@/assets/work/shop/product-desktop.webp";
import shopSearch from "@/assets/work/shop/search-desktop.webp";
import shopCompare from "@/assets/work/shop/compare-desktop.webp";
import shopLogin from "@/assets/work/shop/login-desktop.webp";
import shopAdmin from "@/assets/work/shop/admin-dashboard-desktop.webp";
import shopAnalytics from "@/assets/work/shop/admin-analytics-desktop.webp";
import shopOrders from "@/assets/work/shop/admin-orders-desktop.webp";
import shopInventory from "@/assets/work/shop/admin-inventory-desktop.webp";
import shopProductDark from "@/assets/work/shop/product-dark-desktop.webp";
import shopHomeMobile from "@/assets/work/shop/home-mobile.webp";
import shopListingMobile from "@/assets/work/shop/listing-mobile.webp";
import shopProductMobile from "@/assets/work/shop/product-mobile.webp";
import centHome from "@/assets/work/centmira/home-desktop.webp";
import centShop from "@/assets/work/centmira/shop-list-desktop.webp";
import centProduct from "@/assets/work/centmira/product-desktop.webp";
import centCollection from "@/assets/work/centmira/collection-desktop.webp";
import centAbout from "@/assets/work/centmira/about-desktop.webp";
import centHelp from "@/assets/work/centmira/help-desktop.webp";
import centNotFound from "@/assets/work/centmira/not-found-desktop.webp";
import centAdmin from "@/assets/work/centmira/admin-dashboard-desktop.webp";
import centAdminProducts from "@/assets/work/centmira/admin-products-desktop.webp";
import centAdminContent from "@/assets/work/centmira/admin-content-desktop.webp";
import centHomeMobile from "@/assets/work/centmira/home-mobile.webp";
import centShopMobile from "@/assets/work/centmira/shop-mobile.webp";
import centProductMobile from "@/assets/work/centmira/product-mobile.webp";
import centAboutMobile from "@/assets/work/centmira/about-mobile.webp";

import simSociety from "@/assets/work/simulator/society-desktop.webp";
import simStories from "@/assets/work/simulator/stories-desktop.webp";
import simNetwork from "@/assets/work/simulator/network-desktop.webp";
import simObservatory from "@/assets/work/simulator/observatory-desktop.webp";
import simGod from "@/assets/work/simulator/god-desktop.webp";
import simLab from "@/assets/work/simulator/lab-desktop.webp";
import simPaper from "@/assets/work/simulator/society-paper-desktop.webp";
import simMind from "@/assets/work/simulator/mind-panel.webp";
import simDecision from "@/assets/work/simulator/decision-panel.webp";
import simSocietyMobile from "@/assets/work/simulator/society-mobile.webp";
import simStoriesMobile from "@/assets/work/simulator/stories-mobile.webp";
import simNetworkMobile from "@/assets/work/simulator/network-mobile.webp";

import chronosHome from "@/assets/work/chronos/home-desktop.webp";
import chronosYear from "@/assets/work/chronos/year-1969-desktop.webp";
import chronosLedger from "@/assets/work/chronos/year-1969-ledger-desktop.webp";
import chronosTimeline from "@/assets/work/chronos/timeline-desktop.webp";
import chronosAtlas from "@/assets/work/chronos/atlas-desktop.webp";
import chronosConnections from "@/assets/work/chronos/connections-desktop.webp";
import chronosCompare from "@/assets/work/chronos/compare-desktop.webp";
import chronosWhatIf from "@/assets/work/chronos/what-if-desktop.webp";
import chronosFork from "@/assets/work/chronos/what-if-steps-desktop.webp";
import chronosAfrica from "@/assets/work/chronos/africa-desktop.webp";
import chronosTech from "@/assets/work/chronos/technology-desktop.webp";
import chronosHomeMobile from "@/assets/work/chronos/home-mobile.webp";
import chronosYearMobile from "@/assets/work/chronos/year-1969-mobile.webp";
import chronosAtlasMobile from "@/assets/work/chronos/atlas-mobile.webp";

import studioCompound from "@/assets/work/studio/board-compound.webp";
import studioCar from "@/assets/work/studio/board-car.webp";
import studioMamaBisi from "@/assets/work/studio/board-mama-bisi.webp";
import studioFlats from "@/assets/work/studio/set-flats.webp";
import studioCast from "@/assets/work/studio/cast-lineup.webp";
import studioExpressions from "@/assets/work/studio/cast-expressions.webp";
import studioMascotConcepts from "@/assets/work/studio/mascot-concepts.webp";
import studioMascotTurnaround from "@/assets/work/studio/mascot-turnaround.webp";

export type ProjectId = "agent" | "website" | "simulator" | "chronos" | "studio" | "shop" | "cent" | "habits";

export type Shot = {
  src: StaticImageData;
  alt: string;
  caption: string;
  device: "desktop" | "mobile" | "still";
  /** The address a captured screen was taken from, shown in its frame. */
  url?: string;
};

export type Metric = { value: string; label: string; detail?: string };
export type Decision = { title: string; body: string };
/** `live` opens the running software; `source` its public repository. */
export type Link = { label: string; href: string; kind: "live" | "source" };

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
  /** Main implementation language, for a project whose source is public. */
  language?: string;
  links: Link[];
  privateNote?: string;
  shots: Shot[];
  /** Optional full-page capture used in the browser-frame visual. */
  fullPage?: Shot;
  limitations: string[];
  visual: "pipeline" | "browser" | "society" | "archive" | "reel" | "storefront" | "schema";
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
      "Everything after the initial import is Ben's work (283 commits). The original codebase, and who wrote it, predates the repository's history and is not claimed here.",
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
      { value: "283", label: "Commits", detail: "21 Oct – 21 Dec 2026" },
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
    links: [{ label: "Visit triax.com.ng", href: "https://triax.com.ng/", kind: "live" }],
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
    id: "simulator",
    slug: "human-nature-simulator",
    index: "03",
    title: "The Human Nature Simulator",
    shortTitle: "Simulator",
    category: "Simulation · Behavioural modelling · Systems design",
    period: "Dec 2026",
    status: "Live · open source",
    role: "Independent project: concept and direction; built with Claude Code",
    summary:
      "An artificial society of a hundred simulated people that runs entirely in the browser. Each has a temperament, ambitions, memories and private motives. They befriend, quarrel, marry, grieve and raise children, and any decision can be opened to see how it was weighed.",
    pitch:
      "A seeded, rule-based society: a hundred minds each weigh up to 27 actions a day, money is conserved, causes are recorded as they happen, and any intervention can be set against the history it replaced.",
    overview: [
      "The question behind it: how much of what a community does can be produced by individuals who each simply follow their own character? The simulator answers by construction. Nothing is scripted and there is no language model. Behaviour comes from a programmed engine of personality-weighted decisions, relationships, a closed economy and chance.",
      "A hundred founders, some of them kin, are generated from a seed. Each simulated day runs eighteen phases in a fixed order, from grief and mood through decisions, the economy and politics to the written record. People act on thirteen traits, six moods, their goals, what they remember of one another, and seven private drives that stay hidden until their own conduct gives them away.",
      "The interface is built for watching and for asking why: a front page that reads the town from its figures, story threads opened and closed only by events that occurred, a dossier for every resident, a live relationship network, and a God Mode and a Laboratory for interfering and measuring what changed.",
    ],
    contribution:
      "An independent project. Ben conceived it and directed the build through written briefs; the code was written with Claude Code under that direction, and all 13 commits (22–24 December 2026) record the co-authorship. The repository is public.",
    decisions: [
      {
        title: "An engine that knows nothing about the screen",
        body: "The simulation is 8,360 lines of plain TypeScript with no React and no DOM, and the whole world is one JSON-serialisable object. The interface only reads it. That is what lets the same engine run headless in the test scripts and in side-by-side copies in the Laboratory.",
      },
      {
        title: "Seeded, so it can be replayed",
        body: "A seed word is hashed into a mulberry32 generator whose state is saved with the world. Private drives and kinship draw from their own streams, so adding one never disturbs the other. The same seed founds the same hundred people and, left alone, the same history: the society shown on this page was run twice and matched tie for tie.",
      },
      {
        title: "Decisions that can explain themselves",
        body: "Each option is scored as a sum of named terms: traits, mood, goals, drives, memories of the person involved, grief, money. The choice is a softmax whose temperature rises with impulsiveness and falls with conscientiousness, so deliberate people nearly always take the best option and impulsive ones do not. The top factors, the alternatives and the measured outcome are kept, and the interface shows that calculation rather than a reconstruction.",
      },
      {
        title: "Minds with a past",
        body: "A person holds up to 32 memories that fade unless reinforced; the strongest never quite go, and agreeable people forgive sooner. A private drive is revealed only after three choices in which it weighed. Loss is modelled in stages, and whether a death brings grief or relief depends on what the tie had become.",
      },
      {
        title: "Invariants checked every simulated day",
        body: "Money is conserved by construction: every flow is a paired transfer, and the supply changes only through God Mode or migration. A soak test runs 400 days on three seeds and asserts it daily, along with bounds on moods and memory, symmetric partners and kin, and that a recorded cause never comes after its effect.",
      },
      {
        title: "Interfere, then ask what would have happened",
        body: "Every God Mode act keeps a copy of the world as it was, which can be stepped forward to today and compared with what actually followed. The Laboratory runs up to four copies of a society with different interventions, once or 5 to 20 times over, and calls a difference consistent only when at least 90% of runs agree in direction.",
      },
    ],
    metrics: [
      { value: "100", label: "Simulated residents", detail: "13 traits, 6 moods and 7 private drives each" },
      { value: "18", label: "Phases in a simulated day", detail: "a fixed order, from grief to the written record" },
      { value: "80", label: "Behaviour checks", detail: "statistical tests over 8 seeded societies, counted in scripts/behaviour.ts" },
      { value: "61", label: "Browser checks", detail: "against the production build at three widths, counted in scripts/e2e.mjs" },
      { value: "8,360", label: "Lines of engine", detail: "plain TypeScript, no React or DOM" },
    ],
    stack: [
      "TypeScript",
      "React 19",
      "Vite 8",
      "Zustand",
      "Tailwind CSS 4",
      "SVG (hand-written charts and force layout)",
      "IndexedDB",
      "Web Audio",
      "tsx test scripts",
      "puppeteer-core",
      "Vercel",
    ],
    language: "TypeScript",
    links: [
      { label: "Open the simulator", href: "https://human-nature-simulator.vercel.app/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/benbuildwithtriax/human-nature-simulator", kind: "source" },
    ],
    shots: [
      { src: simSociety, alt: "The Society front page for the town of Wolds Hollow on day 365: population, happiness and wealth figures, a year-long record line and a town map", caption: "The Society: the town read from its own figures", device: "desktop", url: "#/society" },
      { src: simStories, alt: "Stories section listing unfolding threads such as the rise of Bess Pike and a feud between Kurt Hale and Tay Hale, with concluded threads alongside", caption: "Stories: threads opened and closed only by events", device: "desktop", url: "#/stories" },
      { src: simNetwork, alt: "Relationships section showing a force-directed network of about a hundred residents with coloured ties and counts for each kind of tie", caption: "Relationships: the live social network", device: "desktop", url: "#/relationships" },
      { src: simObservatory, alt: "Observatory section with indicator tiles and line charts for mood, stability, wealth and unemployment", caption: "Observatory: indicators over time", device: "desktop", url: "#/observatory" },
      { src: simGod, alt: "God Mode section with controls for time, economic conditions, events, opportunities and crises", caption: "God Mode: every way to interfere", device: "desktop", url: "#/god" },
      { src: simLab, alt: "Laboratory results comparing three copies of the society, left alone, with a boom and with a collapse, as a table and a chart of happiness over 180 days", caption: "Laboratory: three copies of one town, compared", device: "desktop", url: "#/lab" },
      { src: simPaper, alt: "The Society front page in the light paper theme", caption: "The paper theme", device: "desktop", url: "#/society" },
      { src: simMind, alt: "Dossier for Kurt Hale, Mind tab: two private motivations revealed, desire for recognition and desire for control, and a list of what he remembers with strengths", caption: "A dossier's Mind tab: revealed motives and memories", device: "still" },
      { src: simDecision, alt: "Dossier for Kurt Hale, Life tab, with one decision opened to show the factors that were weighed, the alternatives considered with their scores and what followed that day", caption: "One decision, opened", device: "still" },
      { src: simSocietyMobile, alt: "The Society front page on a phone", caption: "The town on a phone", device: "mobile" },
      { src: simStoriesMobile, alt: "The Stories section on a phone", caption: "Stories on a phone", device: "mobile" },
      { src: simNetworkMobile, alt: "The relationship network on a phone", caption: "The network on a phone", device: "mobile" },
    ],
    limitations: [
      "It is a model built from rules that were chosen, not one fitted to data about people. The tests show the engine behaves as designed; they do not show that people do.",
      "The what-would-have-happened replay is a single alternate history, and the interface declines it beyond 720 days. Laboratory runs share the main thread; there is no Web Worker.",
      "By the project's own measurements a day takes about 20 ms to compute at first and 30 to 40 ms after a thousand days, so very long histories slow down.",
      "Its notes record one mechanic, suspicion, as implemented but not yet verified by a behaviour test, and the browser tests run in Chrome only.",
    ],
    visual: "society",
  },
  {
    id: "chronos",
    slug: "chronos",
    index: "04",
    title: "Chronos",
    shortTitle: "Chronos",
    category: "Interactive history · Information design · Next.js",
    period: "Dec 2026",
    status: "Live · open source",
    role: "Independent project: concept and direction; built with Claude Code",
    summary:
      "Chronos, the Internet Time Machine, is an interactive museum of world history. Turn a dial to step into any year from 1900 to 2025, follow the links between events, watch a century fill a map, set two moments side by side, or walk a road history did not take.",
    pitch:
      "A time machine built as an instrument: a hand-drawn year dial, an atlas with no map library, connections that are stated rather than inferred, and alternate histories that mark exactly where the record ends.",
    overview: [
      "Most history on the web is a page to read. Chronos is built to be operated: the visitor chooses a year, a place, a link or a question, and the archive arranges itself around that choice.",
      "The collection is curated rather than complete: 89 events with their background, consequences and sources, a page for each of 126 years, 13 decades, 42 people, seven technology galleries, 14 African kingdoms and histories reaching back five thousand years, and six what-if scenarios. African and Nigerian history is treated as part of the main story, not as a footnote to it.",
      "Every page is prerendered. The working parts (the dial, the atlas, the connections explorer, the compare tool and search) are written by hand on React and SVG, with no map, graph or search library underneath.",
    ],
    contribution:
      "An independent project. Ben conceived Chronos, set its editorial standards and directed the build through written briefs; the code and the historical entries were written with Claude Code under that direction, and all 19 commits (22–23 December 2026) record the co-authorship. The repository is public.",
    decisions: [
      {
        title: "A dial, not a date picker",
        body: "The Time Navigator is a hand-drawn SVG dial with one graduation per year. Dragging reads the pointer's angle, with a dead zone so the hand cannot jump across the gap; to a keyboard or screen reader it is a slider, moving a year with the arrows and a decade with Page Up and Page Down. It can also travel on its own at 2, 5 or 12 years a second.",
      },
      {
        title: "Certainty is part of the data",
        body: "The data model has four levels of certainty: established, interpretation, disputed and hypothetical. A what-if scenario states its point of departure, gives the documented record first, then grades each later step as likely, plausible or speculative, and draws everything past the departure with a dashed rule.",
      },
      {
        title: "Connections stated, never inferred",
        body: "The connections engine holds no scores and makes no guesses. A link exists only where the content declares one, and each carries its reason. The live explorer shows 161 entries joined by 396 connections, finds the shortest route between two of them with a hand-written breadth-first search, and keeps its state in the URL.",
      },
      {
        title: "An atlas with no map library",
        body: "A build script projects Natural Earth coastlines and rivers with a hand-coded Equal Earth projection into one SVG, and the markers use the same maths. The map shows points and never borders, a stated decision for a century in which borders moved. The African time band uses a piecewise scale so that five thousand years fit on one line.",
      },
      {
        title: "Search that retrieves, never generates",
        body: "Search is a hand-written index with normalisation, synonyms and a small stemmer, weighted towards titles. It understands years, decades and questions such as \"when I was born\", and answers only by quoting records from the archive. The index is fetched the first time search is opened, not before.",
      },
      {
        title: "Content held to checks",
        body: "A content check fails if a cross-link does not resolve, a year between 1900 and 2025 is missing, an event is unplaced without saying so, or a coordinate is off the globe. Photographs pass a licence check against the Wikimedia Commons API, which refuses non-free files and records each credit.",
      },
    ],
    metrics: [
      { value: "126", label: "Years to step into", detail: "1900 to 2025, each with its own page and share card" },
      { value: "89", label: "Events, with sources", detail: "background, what happened, why it mattered, disputed points and references" },
      { value: "396", label: "Stated connections", detail: "between 161 entries, as shown on the live Connections page" },
      { value: "610", label: "Pages in the sitemap", detail: "counted on the live site, 30 Dec 2026; all prerendered" },
      { value: "72", label: "Playwright tests", detail: "test() calls in 7 files, run on desktop and phone profiles" },
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Framer Motion",
      "SVG (hand-written dial and atlas)",
      "Natural Earth data",
      "Wikimedia Commons API",
      "Web Audio",
      "next/og",
      "Playwright",
      "Vercel",
    ],
    language: "TypeScript",
    links: [
      { label: "Open Chronos", href: "https://chronos-time-travel-ten.vercel.app/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/benbuildwithtriax/chronos", kind: "source" },
    ],
    shots: [
      { src: chronosHome, alt: "Chronos home page: the headline Turn the dial, step into any year of the modern world, beside a circular gold year dial set to 1960", caption: "The Time Navigator: a dial with a graduation for every year", device: "desktop", url: "" },
      { src: chronosYear, alt: "The world in 1969: a large orange year over a photograph of an astronaut on the Moon", caption: "A year page: the world in 1969", device: "desktop", url: "time-machine/1969" },
      { src: chronosLedger, alt: "Further down the 1969 page: numbered world events and a section for Nigeria in that year", caption: "The same year, further down: the world, then Nigeria", device: "desktop", url: "time-machine/1969" },
      { src: chronosTimeline, alt: "Timeline page with filters for theme, region and decade above entries for 1903 and 1914 with photographs", caption: "Timeline: 89 events, filtered by theme, region and decade", device: "desktop", url: "timeline" },
      { src: chronosAtlas, alt: "Atlas page: a dark world map with gold points where events happened, a list of recent events and a year slider at 2025", caption: "Atlas: the century filling the map", device: "desktop", url: "atlas" },
      { src: chronosConnections, alt: "Connections page centred on Nigeria's Independence, with what came before listed on the left and what followed on the right", caption: "Connections: one entry at the centre, its neighbours either side", device: "desktop", url: "connections" },
      { src: chronosCompare, alt: "Compare page setting 1960 beside 2020, with the line 60 years apart", caption: "Compare: two years side by side", device: "desktop", url: "compare" },
      { src: chronosWhatIf, alt: "What if Apollo 11 had failed: a scenario marked hypothetical, opening with part one, the record, marked established fact", caption: "A what-if scenario opens with the documented record", device: "desktop", url: "what-if/apollo-11-fails" },
      { src: chronosFork, alt: "The point of departure on 21 July 1969, and a fork diagram: a solid line for what actually happened and a dashed line with five steps graded likely, plausible and speculative", caption: "The fork: a solid line for the record, a dashed one for what never happened", device: "desktop", url: "what-if/apollo-11-fails" },
      { src: chronosAfrica, alt: "Africa through time: a map of Africa beside a time band of kingdoms and city-states, set to 1350 CE", caption: "Africa through time: five thousand years on one band", device: "desktop", url: "africa" },
      { src: chronosTech, alt: "Technology gallery for computers, opening on a photograph of ENIAC", caption: "A technology gallery: computers, from ENIAC on", device: "desktop", url: "technology/computers" },
      { src: chronosHomeMobile, alt: "The Chronos year dial on a phone", caption: "The dial on a phone", device: "mobile" },
      { src: chronosYearMobile, alt: "The 1969 year page on a phone", caption: "1969 on a phone", device: "mobile" },
      { src: chronosAtlasMobile, alt: "The Atlas on a phone", caption: "The Atlas on a phone", device: "mobile" },
    ],
    limitations: [
      "The collection is curated, not complete: 89 events and a selective snapshot of each year, and the centuries before 1900 are thin.",
      "By the repository's own editorial review, only the year snapshots have had a second, independent fact-check. The events, decades and people profiles have not, and the review lists the claims still to be confirmed against primary sources.",
      "The link checker cannot reach some sources that block scripts, and does not yet cover the references on people's pages.",
      "Dark theme only.",
    ],
    visual: "archive",
  },
  {
    id: "studio",
    slug: "mykaab-ai-advertising-studio",
    index: "05",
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
    slug: "tech-shop",
    index: "06",
    title: "Tech Shop",
    shortTitle: "Tech Shop",
    category: "Full-stack e-commerce · Payments · Security",
    period: "Jul – Dec 2026",
    status: "Live demo · open source",
    role: "Sole developer of the original; December rebuild directed, built with Claude Code",
    summary:
      "A complete online store for technology products: a server-rendered storefront, a checkout that reserves stock and confirms payment on the server, and an admin area for running the business. The public demo runs on sample data with simulated payments.",
    pitch:
      "A store where prices, stock and payment are all decided on the server, with an admin area anyone can open read-only. 360 tests, and live to try.",
    overview: [
      "The shop was Ben's first substantial application, started in his first week at Triax as the Triax Tech Shop. By October it had accounts, a cart, Paystack checkout, stock holds, automatic refunds and a one-day security hardening pass, but it only ever ran on a local machine.",
      "In December it was rebuilt as Tech Shop, a general technology store, and deployed. Pages are now rendered on the server with Jinja. The catalogue gained brands, product options with their own price and stock, search with suggestions, filters that live in the URL, compare, promo codes and delivery pricing. The admin area grew into a dashboard, analytics, orders, an inventory ledger, customers, promo codes and settings.",
      "The live site is a demonstration. Its 34 products, 10 brands, customers and orders are invented, every page says so, and checkout ends on a simulated payment page where the visitor picks the outcome. The sign-in page lets anyone open the admin area as a viewer that can look at every screen and change nothing.",
    ],
    contribution:
      "Ben built the original shop over 79 commits from July to October; 35 of those were co-authored with Claude Code. The December rebuild and deployment were directed by Ben through written briefs and written with Claude Code, and its six commits record the co-authorship. The repository is public.",
    decisions: [
      {
        title: "One function prices everything",
        body: "The cart preview and the real order are priced by the same server function, including option prices, the promo code and delivery. Prices sent by the browser are ignored, so the total a customer sees is the total the order carries.",
      },
      {
        title: "Stock is a ledger",
        body: "Every change to stock goes through one service. Taking stock is a single conditional update that cannot go below zero, and each change writes a movement record with its reason. Placing an order reserves its stock for 30 minutes; expiry, cancellation and refund return it.",
      },
      {
        title: "Payment is confirmed by the server",
        body: "An order is marked paid only after the provider confirms it for exactly the expected amount, by signed webhook or by server-side verification. The browser's return from the payment page is never trusted. Paystack and the simulated provider sit behind the same interface.",
      },
      {
        title: "A demo that can't be changed",
        body: "The read-only viewer is enforced on the server: every admin route that writes refuses it, rather than the interface hiding a button. Customer names, emails, phones and addresses are masked for it, and search by customer is switched off so masked details cannot be guessed.",
      },
      {
        title: "No build step, strict policy",
        body: "Pages arrive as complete HTML and plain ES modules add the cart, search and admin screens. Because nothing is inlined, the Content-Security-Policy allows scripts and styles only from the site itself.",
      },
      {
        title: "It refuses to start unsafe",
        body: "In production the app checks its own configuration at start-up and will not run with a placeholder secret, SQLite, debug mode, insecure cookies, a test payment key, or simulated payments outside demo mode. On Vercel the failure page names the settings to fix, never their values.",
      },
    ],
    metrics: [
      { value: "360", label: "API and page tests", detail: "collected by pytest from 303 test functions, 30 Dec 2026" },
      { value: "6", label: "Browser journeys", detail: "Playwright, each at desktop and phone size" },
      { value: "17", label: "Database migrations" },
      { value: "34", label: "Demo products", detail: "9 categories, 10 invented brands" },
      { value: "30 min", label: "Stock hold per unpaid order" },
    ],
    stack: [
      "Python",
      "Flask 3",
      "SQLAlchemy 2",
      "Alembic",
      "PostgreSQL",
      "Jinja",
      "Marshmallow",
      "Flask-JWT-Extended",
      "Flask-Limiter",
      "Paystack",
      "Pillow",
      "pytest",
      "Playwright",
      "HTML · CSS · ES modules",
      "Vercel",
    ],
    language: "Python",
    links: [
      { label: "Open Tech Shop", href: "https://techshophq.vercel.app/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/benbuildwithtriax/Tech-Shop", kind: "source" },
    ],
    shots: [
      { src: shopHome, alt: "Tech Shop home page with the headline Technology, considered and a featured phone, under a banner saying the store is a demonstration", caption: "Home: the storefront, labelled as a demonstration", device: "desktop" },
      { src: shopListing, alt: "Audio category listing with filters for brand, price, rating and availability beside product cards", caption: "Listing: filters that live in the URL", device: "desktop", url: "category/audio" },
      { src: shopCart, alt: "Cart with a phone and a monitor, the promo code WELCOME10 applied, free delivery unlocked and a total of ₦1,129,500", caption: "Cart: priced by the server, promo code applied", device: "desktop", url: "cart" },
      { src: shopProduct, alt: "Product page for the Kestrel One phone with a gallery, storage options, price and add-to-cart", caption: "Product page with options and live stock", device: "desktop", url: "product/kestrel-one" },
      { src: shopSearch, alt: "Search box with live suggestions for the letters nim", caption: "Search with live suggestions", device: "desktop" },
      { src: shopCompare, alt: "Compare page with three products side by side and their specifications in rows", caption: "Compare: up to four products side by side", device: "desktop", url: "compare" },
      { src: shopLogin, alt: "Sign-in page with a button labelled View the admin area (read-only)", caption: "Sign in, or open the admin area read-only", device: "desktop", url: "login" },
      { src: shopAdmin, alt: "Admin dashboard under a read-only demo banner: revenue, orders, average order value, a revenue chart and orders needing attention", caption: "Admin dashboard, through the read-only viewer", device: "desktop", url: "admin" },
      { src: shopAnalytics, alt: "Admin analytics with revenue and orders per day compared with the previous period", caption: "Analytics: a period against the one before", device: "desktop", url: "admin/analytics" },
      { src: shopOrders, alt: "Admin orders list with statuses and payment states, customer details masked", caption: "Orders, with customer details masked", device: "desktop", url: "admin/orders" },
      { src: shopInventory, alt: "Admin inventory with stock levels per product and low-stock alerts", caption: "Inventory: stock levels and the movement ledger", device: "desktop", url: "admin/inventory" },
      { src: shopProductDark, alt: "The Kestrel One product page in the dark theme", caption: "Dark theme", device: "desktop", url: "product/kestrel-one" },
      { src: shopHomeMobile, alt: "Tech Shop home page on a phone", caption: "Home on a phone", device: "mobile" },
      { src: shopListingMobile, alt: "Audio listing on a phone", caption: "Listing on a phone", device: "mobile" },
      { src: shopProductMobile, alt: "Kestrel One product page on a phone", caption: "Product on a phone", device: "mobile" },
    ],
    limitations: [
      "The live site is a demonstration: sample data and simulated payments. By the project's own notes it has not been run against live Paystack, a real SMTP server or Vercel Blob.",
      "One currency and market: prices are in naira and delivery covers Nigerian states. Customers cannot cancel their own orders; staff do it from the admin area.",
      "Search is simple text matching, and recommendations are simple counts. Catalogue pictures are generated illustrations, not photographs.",
      "Rate-limit counters on Vercel are kept per function instance unless Redis is connected, which is weaker than on a single server.",
      "The pinned Pillow release has an open advisory with no fixed version yet; uploads are limited to administrators and re-encoded.",
    ],
    visual: "storefront",
  },
  {
    id: "cent",
    slug: "cent-mira",
    index: "07",
    title: "Cent Mira",
    shortTitle: "Cent Mira",
    category: "Fashion e-commerce · React · Brand integration",
    period: "Jun – Dec 2026",
    status: "Live · pre-launch · open source",
    role: "Concept and early backend; December build directed, built with Claude Code",
    summary:
      "A store for a Nigerian fashion label: an editorial storefront in the label's own colours and photography, customer accounts, checkout through Paystack and a back office. It is live ahead of launch, with its first two pieces shown as coming soon.",
    pitch:
      "A real label's store, built to say only what it can stand behind: a React storefront that search engines can read, stock that cannot be oversold, and pieces marked coming soon until they can be ordered.",
    overview: [
      "Cent Mira began in June as a small Flask backend, one of Ben's first projects. In the last days of December it was built out into a complete store: a React and TypeScript storefront, a customer account area, checkout, and a back office of fifteen screens covering orders, products, inventory, coupons, homepage content, delivery and settings.",
      "Then the brand arrived. The founder's logo, colours and 195 photographs replaced the placeholder design. Each photograph was opened, measured and given a recorded decision: 28 were placed across the site, most used exactly as shot, and none had a garment or a person altered.",
      "The store is live but has not opened for orders. Its two pieces have no sizes yet, so each is shown as coming soon with a sign-up for first access. Until they are real, the site leaves out contact details, delivery offers, size charts and email promises rather than show placeholders.",
    ],
    contribution:
      "Ben started the backend in June (three commits) and directed the December build through written briefs; that build was written with Claude Code, and its eight commits record the co-authorship. The logo, colours and photographs are the label's own. The repository is public.",
    decisions: [
      {
        title: "A React app that arrives as a page",
        body: "The storefront is a single-page app, but Flask sends each public URL with its real content, title, description, share image and structured data already in the first response. A product page is readable before any script runs, and the sitemap lists every piece and collection.",
      },
      {
        title: "Honest states over a full-looking shop",
        body: "A piece without sizes is not sold out and not for sale: it is coming soon, with a first-access sign-up in place of the buy button. A small catalogue is laid out as a lookbook rather than a sparse grid. Anything the store cannot yet stand behind is hidden.",
      },
      {
        title: "Stock is on hand and reserved",
        body: "Each size and colour counts stock on hand and stock reserved. Checkout reserves, a verified payment turns the reservation into a sale, and cancelling, expiring or refunding gives it back. Every movement is one conditional update, so two shoppers cannot buy the last item, and each writes a line to a ledger.",
      },
      {
        title: "Paid only when the gateway says so",
        body: "The server asks the payment provider for the outcome, on the shopper's return and again by webhook, checks amount and currency against the order, and applies the result once. A browser test forges a payment callback and confirms nothing is marked paid. Money is stored as whole kobo.",
      },
      {
        title: "Photography with a paper trail",
        body: "A script builds responsive WebP files and a manifest from the originals, and every file has a row in an inventory with the decision and the reason. Images carry a focus point and can take a separate crop for phones. Two backgrounds were replaced and two colour casts reduced; the rest are as shot.",
      },
      {
        title: "One origin, no readable tokens",
        body: "Flask serves the built storefront and the API from the same address. Sessions are httpOnly cookies with CSRF tokens on every write, the admin role is read from the database on each request, and production will not start with missing or weak secrets.",
      },
    ],
    metrics: [
      { value: "68", label: "Backend tests", detail: "collected by pytest, 31 Dec 2026" },
      { value: "25", label: "Browser tests", detail: "Playwright: a 14-step customer journey, guest, admin and phone" },
      { value: "27", label: "Frontend unit tests", detail: "Vitest" },
      { value: "15", label: "Back-office screens" },
      { value: "28 / 195", label: "Photographs placed", detail: "each of the 195 supplied has a recorded decision" },
    ],
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "React Router",
      "Hand-written CSS",
      "Python",
      "Flask 3",
      "SQLAlchemy",
      "PostgreSQL",
      "Flask-JWT-Extended",
      "Flask-Limiter",
      "Paystack",
      "Pillow",
      "pytest",
      "Vitest",
      "Playwright",
      "Vercel",
    ],
    language: "TypeScript",
    links: [
      { label: "Open Cent Mira", href: "https://centmirahq.vercel.app/", kind: "live" },
      { label: "Source on GitHub", href: "https://github.com/benbuildwithtriax/Cent-Mira", kind: "source" },
    ],
    shots: [
      { src: centHome, alt: "Cent Mira home page: the headline Wear your story, live your freedom on deep green, beside an arched photograph of a model among branded packaging", caption: "Home: the brand's line, colours and photography", device: "desktop" },
      { src: centShop, alt: "Shop listing with two pieces, a grey singlet and a black tee, each tagged coming soon", caption: "Shop: a small catalogue shown as a lookbook", device: "desktop", url: "shop" },
      { src: centProduct, alt: "Product page for Look 01, a black tee, with a photo gallery, the price and a coming soon panel asking for an email", caption: "Product: coming soon, with first access", device: "desktop", url: "products/look-01-black-tee" },
      { src: centCollection, alt: "Free Lifestyle collection page with its statement and lookbook", caption: "Collection: Free Lifestyle", device: "desktop", url: "collections/free-lifestyle" },
      { src: centAbout, alt: "Our story page with the heading We are more than what we wear", caption: "Our story", device: "desktop", url: "about" },
      { src: centHelp, alt: "Help page titled Good to know, with a four-step guide to ordering", caption: "Help: how ordering works", device: "desktop", url: "help" },
      { src: centNotFound, alt: "Not-found page reading This page has wandered off, with a photograph set inside the number 404", caption: "Not found, in the brand's voice", device: "desktop", url: "nothing-here" },
      { src: centAdmin, alt: "Back-office dashboard with paid revenue, orders and customers, all at zero before launch", caption: "Back office: the dashboard before launch", device: "desktop", url: "admin" },
      { src: centAdminProducts, alt: "Back-office product list with the two pieces, their prices, stock and status", caption: "Back office: products", device: "desktop", url: "admin/products" },
      { src: centAdminContent, alt: "Back-office homepage editor with fields for the hero headline, supporting line and links", caption: "Back office: the homepage, edited without code", device: "desktop", url: "admin/content" },
      { src: centHomeMobile, alt: "Cent Mira home page on a phone", caption: "Home on a phone", device: "mobile" },
      { src: centShopMobile, alt: "Cent Mira shop on a phone", caption: "Listing on a phone", device: "mobile" },
      { src: centProductMobile, alt: "Look 01 product page on a phone", caption: "Piece on a phone", device: "mobile" },
      { src: centAboutMobile, alt: "Our story page on a phone", caption: "Story on a phone", device: "mobile" },
    ],
    limitations: [
      "Not open for orders. The catalogue has two pieces, neither with sizes or stock, and no delivery options are set up, so checkout and payment have not been used on the live site.",
      "Checkout, payment and fulfilment are exercised by the test suites against a sandbox gateway, not against live Paystack.",
      "Email is not configured, so the site makes no email promises yet; the first-access sign-ups are only collected.",
      "The React storefront needs a build step, and its first response is filled in by the server rather than rendered by React on the server.",
    ],
    visual: "storefront",
  },
  {
    id: "habits",
    slug: "triax-habit-tracker",
    index: "08",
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
    language: "Go",
    links: [
      {
        label: "Source on GitHub",
        href: "https://github.com/benokwulu-lgtm/triax-habit-tracker",
        kind: "source",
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

/** Where the running software can be opened, if it is public. */
export const liveLink = (p: Project) => p.links.find((l) => l.kind === "live");
export const sourceLink = (p: Project) => p.links.find((l) => l.kind === "source");

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
