import { liveLink, type Project } from "@/content/projects";
import { AgentFlow } from "@/components/visuals/AgentFlow";
import { BrowserFrame } from "@/components/visuals/BrowserFrame";
import { HabitTrace } from "@/components/visuals/HabitTrace";
import { SchemaDiagram } from "@/components/visuals/SchemaDiagram";
import { SocietyMap } from "@/components/visuals/SocietyMap";
import { StreakDemo } from "@/components/visuals/StreakDemo";
import { YearRuler } from "@/components/visuals/YearRuler";

import { EvalLedger } from "./EvalLedger";
import { SiteViewer } from "./SiteViewer";
import { WebsiteEvidence } from "./WebsiteEvidence";
import { StudioGallery, type Chapter } from "./StudioGallery";
import { StudioPipeline } from "./StudioPipeline";
import { DayLoop, MindStudy, SimChecks } from "./SimulatorEvidence";
import { Walkthrough, type Step } from "./Walkthrough";
import { Sequence, type Message } from "./Sequence";
import { TestBreakdown, EndpointMap } from "./HabitsEvidence";
import { BeforeAfterBlock } from "./BeforeAfterBlock";
import { Block } from "./Block";

/**
 * Each project gets its own treatment, built from its own material:
 * CaseLead sits under the title, CaseFeature after the overview.
 */
export function CaseLead({ project }: { project: Project }) {
  switch (project.id) {
    case "agent":
      return (
        <Lead label="Choose a request to follow through the system, or a stage to see what it does.">
          <AgentFlow />
        </Lead>
      );
    case "website": {
      const long = project.fullPage!;
      const phones = project.shots.filter((s) => s.device === "mobile");
      return (
        <div data-reveal className="container-x mt-16 md:mt-24">
          <SiteViewer long={long} phones={phones} />
        </div>
      );
    }
    case "simulator":
      return (
        <Lead label="One society, founded in the live app from the seed “harmattan”, at five days in its first year. Point at a person to see their ties.">
          <SocietyMap />
        </Lead>
      );
    case "chronos":
      return (
        <div data-reveal className="container-x mt-16 md:mt-24">
          <Walkthrough steps={chronosTour(project)} url={host(project)} note={`Seven ways into one archive. Captured from the live site, ${CAPTURED}.`} />
        </div>
      );
    case "studio":
      return (
        <div data-reveal className="mt-16 md:mt-24">
          <StudioGallery chapters={studioChapters(project)} />
        </div>
      );
    case "shop":
      return (
        <div data-reveal className="container-x mt-16 md:mt-24">
          <Walkthrough
            steps={shopTour(project)}
            url={host(project)}
            note={`A visit to the live demo, then its admin area through the public read-only viewer. Sample data and simulated payments; no account was created and no order placed. Captured ${CAPTURED}.`}
          />
        </div>
      );
    case "cent":
      return (
        <div data-reveal className="container-x mt-16 md:mt-24">
          <Walkthrough
            steps={centTour(project)}
            url={host(project)}
            note="The live store ahead of launch, then its back office, signed in as the owner. Nothing was saved, ordered or subscribed. Captured 31 December 2026."
          />
        </div>
      );
    case "habits":
      return (
        <Lead label="One request, traced through the real middleware chain. Choose a case.">
          <HabitTrace />
        </Lead>
      );
  }
}

export function CaseFeature({ project }: { project: Project }) {
  switch (project.id) {
    case "agent":
      return (
        <Block eyebrow="Evaluation record" title="Every change, measured against a set." intro="Routing, retrieval, answers and speech each have their own harness and dataset. These are the latest dated results, with what each one leaves out.">
          <EvalLedger />
        </Block>
      );
    case "website":
      return (
        <>
          <BeforeAfterBlock />
          <Block eyebrow="Performance, accessibility, search" title="Faster, tested, findable." intro="What changed, as the project's own reports record it.">
            <WebsiteEvidence />
          </Block>
        </>
      );
    case "simulator":
      return (
        <>
          <Block eyebrow="One simulated day" title="Eighteen phases, in a fixed order." intro="A day is one function call. The order matters: people feel before they decide, decide before the economy settles, and the record is written last, from what actually happened.">
            <DayLoop />
          </Block>
          <Block eyebrow="Inside one mind" title="Any decision can be asked why." intro="The interface does not explain behaviour after the fact. It shows the calculation that produced it.">
            <MindStudy mind={shot(project, "mind tab")} decision={shot(project, "one decision")} />
          </Block>
          <Block eyebrow="The interface" title="Built for watching, then for interfering." intro="The same town as above, on day 365, in the sections a visitor moves between.">
            <div data-reveal>
              <Walkthrough steps={simulatorTour(project)} url={host(project)} note={`Captured from the live app, ${CAPTURED}. Seed “harmattan”, day 365.`} />
            </div>
          </Block>
          <Block eyebrow="Verification" title="Tested as an engine, then as behaviour." intro="A simulation can run without errors and still be wrong. Three scripts check three different things: that the books balance, that character shows up in conduct, and that the interface tells the truth about both.">
            <SimChecks />
          </Block>
        </>
      );
    case "chronos": {
      const [record, fork] = [shot(project, "documented record"), shot(project, "the fork")];
      return (
        <>
          <Block eyebrow="The collection" title="A century on one line." intro="Every year from 1900 to 2025 is a graduation, and each of the archive's 89 events is a mark over its year. Drag along it, or use the arrow keys.">
            <div data-reveal>
              <YearRuler />
            </div>
          </Block>
          <Block eyebrow="Fact and speculation" title="Where the record ends." intro="A counterfactual is only useful if the reader can tell which part is history. Each scenario gives the documented record first, names a single point of departure, and grades every step after it.">
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {[record, fork].map((s, k) => (
                <figure key={s.caption} data-reveal style={{ "--reveal-i": k } as React.CSSProperties} className="min-w-0">
                  <BrowserFrame src={s.src} alt={s.alt} url={`${host(project)}/${s.url}`} scrollable={false} sizes="(min-width: 768px) 45vw, 92vw" />
                  <figcaption className="mt-4 font-mono text-xs text-mute">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Block>
        </>
      );
    }
    case "studio":
      return (
        <Block eyebrow="The pipeline" title="Nine stages, a gate between each." intro="The agent works as producer and must stop at every gate for an explicit, recorded approval. Direction and implementation are kept apart below.">
          <StudioPipeline />
        </Block>
      );
    case "shop":
      return (
        <Block eyebrow="Checkout, server side" title="Money moves only once it is verified." intro="What happens between the cart and a paid order. The prices, the hold and the verification all live on the server.">
          <Sequence lanes={["Browser", "Shop API", "Payment provider"]} messages={shopMessages} offNote="Dashed: steps that involve the provider. On the live demo a simulated provider stands in for Paystack and the visitor chooses the outcome" />
        </Block>
      );
    case "cent":
      return (
        <Block eyebrow="Stock, per size and colour" title="Reserved first, sold only when paid." intro="Each variant counts what is on hand and what is reserved. Every movement below is one conditional update, so the database itself refuses to oversell, and each writes a line to the inventory ledger.">
          <StockMoves />
        </Block>
      );
    case "habits":
      return (
        <>
          <Block eyebrow="Sessions" title="Authentication, step by step." intro="Only a hash of each session token is ever stored. Changing a password signs out every other session in the same transaction.">
            <Sequence lanes={["Client", "Go API", "PostgreSQL"]} messages={authMessages} />
          </Block>
          <Block eyebrow="Streaks and schema" title="Rules the code and the database share." intro="Streaks are pure functions of completions and “today”. Ownership and idempotency are enforced by keys in the schema itself.">
            <div className="space-y-10">
              <div data-reveal>
                <StreakDemo />
              </div>
              <div data-reveal>
                <SchemaDiagram />
              </div>
            </div>
          </Block>
          <Block eyebrow="Surface and tests" title="23 endpoints, 72 test functions.">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-12">
              <div data-reveal>
                <EndpointMap />
              </div>
              <div data-reveal>
                <TestBreakdown />
              </div>
            </div>
          </Block>
        </>
      );
  }
}

function Lead({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="container-x mt-16 md:mt-24">
      <p className="mb-6 font-mono text-[11px] text-mute">{label}</p>
      {children}
    </div>
  );
}

/** When the two live projects were captured. */
const CAPTURED = "30 December 2026";

const host = (project: Project) => new URL(liveLink(project)!.href).host;
const shot = (project: Project, word: string) => project.shots.find((s) => s.caption.toLowerCase().includes(word))!;

function centTour(project: Project): Step[] {
  return tour(project, [
    ["home:", "Home", "The label's line on its own green, with the founder's photography. The server sends this page with its content and share tags already in place.", "home on a phone"],
    ["shop:", "Shop", "Two pieces so far. A catalogue this small is laid out as a lookbook, and each piece carries its real state.", "listing on a phone"],
    ["product:", "A piece", "Look 01 has no sizes yet, so it cannot be ordered. The buy button gives way to a sign-up for first access.", "piece on a phone"],
    ["collection:", "Collection", "Free Lifestyle, the label's first collection, with its statement and the pieces in it."],
    ["our story", "Story", "The brand in its own words. Lagos-only copy and unverified policy claims were removed in the same pass.", "story on a phone"],
    ["help:", "Help", "How to order, delivery, returns and sizing. Sections the store cannot yet answer are left out rather than filled with placeholders."],
    ["not found", "Not found", "Even a wrong address stays in the brand's voice."],
    ["back office: the dashboard", "Back office", "Paid revenue and orders, straight from the order book. Zero, because the store has not opened."],
    ["back office: products", "Products", "The two pieces as the owner sees them: price, stock, variants and whether each is published."],
    ["back office: the homepage", "Content", "The homepage hero, campaign, story and announcement bar are edited here and go live when saved."],
  ]);
}

/** The five stock movements in Cent Mira's inventory service (app/services/inventory.py). */
function StockMoves() {
  const moves: [string, string, string, string][] = [
    ["reserve", "reserved + n", "Order placed, awaiting payment", "only if on hand − reserved ≥ n"],
    ["release", "reserved − n", "Unpaid order cancelled or expired", "only if reserved ≥ n"],
    ["sale", "on hand − n, reserved − n", "Payment verified", "only if both are ≥ n"],
    ["restock", "on hand + n", "Paid order cancelled or returned", "always"],
    ["adjust", "on hand ± n", "Manual correction in the back office", "never below what is reserved"],
  ];
  return (
    <div data-reveal role="region" aria-label="Stock movements" tabIndex={0} className="overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-line-strong font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            <th scope="col" className="py-3 pr-6 font-normal">Movement</th>
            <th scope="col" className="py-3 pr-6 font-normal">Change</th>
            <th scope="col" className="py-3 pr-6 font-normal">When</th>
            <th scope="col" className="py-3 font-normal">Guard</th>
          </tr>
        </thead>
        <tbody>
          {moves.map(([name, change, when, guard]) => (
            <tr key={name} className="border-b border-line align-top">
              <th scope="row" className="py-4 pr-6 font-mono text-[13px] font-normal text-lime">{name}</th>
              <td className="py-4 pr-6 font-mono text-[13px] text-ivory">{change}</td>
              <td className="py-4 pr-6 text-ivory-2">{when}</td>
              <td className="py-4 text-ivory-2">{guard}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 font-mono text-[11px] text-mute">available = on hand − reserved</p>
    </div>
  );
}

function shopTour(project: Project): Step[] {
  return tour(project, [
    ["home:", "Storefront", "Featured products, categories, brands and deals, rendered on the server. A banner on every page says the store is a demonstration.", "home on a phone"],
    ["listing:", "Listing", "Filter by brand, price, rating, availability and offers. Each filter is part of the address, so a result can be shared or bookmarked.", "listing on a phone"],
    ["product page", "Product", "Options such as storage carry their own price and stock. A product with options cannot be added until one is chosen.", "product on a phone"],
    ["compare:", "Compare", "Up to four products with their specifications lined up in rows."],
    ["cart:", "Cart", "Works before signing in and merges into the account afterwards. The promo code and free delivery here were applied by the server."],
    ["sign in", "The way in", "Checkout needs an account. For anyone curious about the other side, one button opens the admin area as a viewer."],
    ["admin dashboard", "Admin", "Revenue, orders and what needs attention, over sample orders. The viewer can open every screen; the server refuses every write."],
    ["analytics:", "Analytics", "Any period compared with the one before it, with revenue by category and delivery state and a CSV export."],
    ["orders,", "Orders", "Status, payment and fulfilment for each order. Names, emails and addresses are masked for the viewer."],
    ["inventory:", "Inventory", "Stock per product and option, low-stock alerts, and a history of every change with its reason."],
  ]);
}

/** Walkthrough steps drawn from a project's captured screens: [caption word, name, body, phone caption word]. */
function tour(project: Project, list: [string, string, string, string?][]): Step[] {
  return list.map(([word, name, body, phone]) => {
    const desktop = shot(project, word);
    return {
      name,
      title: desktop.caption,
      body,
      desktop,
      mobile: phone ? shot(project, phone) : undefined,
      url: desktop.url ? `${host(project)}/${desktop.url}` : host(project),
    };
  });
}

const chronosTour = (project: Project) =>
  tour(project, [
    ["time navigator", "By year", "The dial on the home page. Drag the hand, use the arrow keys, or let it travel on its own. Each year's headline is already in the page; the fuller context is fetched once.", "dial on a phone"],
    ["a year page", "Into a year", "Every year from 1900 to 2025 has its own page: the world and Nigeria that year, and a ledger of what someone born then went on to live through.", "1969 on a phone"],
    ["timeline:", "In order", "All 89 events, filtered by theme, region and decade at three levels of zoom. The filters live in the URL, so a view can be shared."],
    ["atlas:", "By place", "84 of the 89 events sit where they happened, on a map drawn without a map library. Replaying the century adds them year by year.", "atlas on a phone"],
    ["connections:", "By connection", "Put one entry at the centre to see what came before it and what followed. Every link states its reason."],
    ["compare:", "Side by side", "Two years, two decades or two centuries, read against each other."],
    ["africa through time", "Africa, on its own terms", "Fourteen kingdoms, empires and histories from before 1900, on a time band that reaches back five thousand years."],
  ]);

const simulatorTour = (project: Project) =>
  tour(project, [
    ["the society:", "The Society", "The front page: a reading of the town written from its figures, its whole history on one line with the turning points marked, and a map of where everyone is.", "town on a phone"],
    ["stories:", "Stories", "Feuds, courtships, households under strain, rises and falls. A thread is opened, advanced and closed only by events that occurred.", "stories on a phone"],
    ["relationships:", "Relationships", "A force-directed network written by hand: allies drawn together, enemies pushed apart, ties filtered by kind and strength.", "network on a phone"],
    ["observatory:", "Observatory", "Indicators over time, on hand-written SVG charts."],
    ["god mode:", "God Mode", "Economic decrees, crises, opportunities and interventions on one person. Each is entered in the record, with an account of what it changed."],
    ["laboratory:", "Laboratory", "Three copies of this town run for 180 days: left alone, with a boom, with a collapse. Running the same design again reproduces it exactly."],
    ["paper theme", "Paper", "The same front page in the light theme."],
  ]);

function studioChapters(project: Project): Chapter[] {
  const by = (...words: string[]) => project.shots.filter((s) => words.some((w) => s.caption.toLowerCase().includes(w)));
  return [
    { name: "Storyboards", note: "Frames drawn by the engine from the approved storyboard: sets, staging and performance.", shots: by("storyboard", "emeka", "mama bisi") },
    { name: "Sets", note: "Locations built as code, the cast placed for scale.", shots: by("set preview") },
    { name: "Cast", note: "The approved cast system: a line-up with a silhouette test, and twelve emotions per character.", shots: by("cast system", "expression") },
    { name: "Mascot", note: "Kaabi, from four concept directions to a turnaround checked for consistency.", shots: by("mascot", "turnaround") },
  ];
}

const shopMessages: Message[] = [
  { from: 0, to: 1, label: "POST /api/cart/quote", detail: "The cart preview. Priced by the same function that prices the order." },
  { from: 0, to: 1, label: "POST /api/cart/checkout", detail: "Signed in, delivery details validated first. A bad address never reserves stock." },
  { from: 1, to: 1, label: "Reserve stock, fix the amount", detail: "Server prices only. Each line is a conditional update that cannot go below zero. Held for 30 minutes." },
  { from: 0, to: 1, label: "POST /api/payments/orders/:id/pay", detail: "Asks for a payment page for this order." },
  { from: 1, to: 2, label: "Initialise a transaction", detail: "Amount in kobo, with the order's reference.", off: true },
  { from: 0, to: 1, label: "POST /api/payments/verify", detail: "On return, with the reference. The return itself proves nothing.", off: true },
  { from: 1, to: 2, label: "Verify the transaction", detail: "Accepted only for exactly the expected amount.", off: true },
  { from: 2, to: 1, label: "Webhook", detail: "HMAC-SHA512 signature checked against the raw body.", off: true },
  { from: 1, to: 1, label: "Mark paid, exactly once", detail: "A compare-and-set update. A payment that lands after the hold expired re-reserves stock or is refunded." },
];

const authMessages: Message[] = [
  { from: 0, to: 1, label: "POST /api/register", detail: "Password from 8 characters to 72 bytes; rate-limited by IP." },
  { from: 1, to: 2, label: "INSERT user · bcrypt hash", detail: "The email is normalised first." },
  { from: 0, to: 1, label: "POST /api/login", detail: "Rate-limited by IP and by email." },
  { from: 1, to: 2, label: "INSERT session · SHA-256(token)", detail: "32 random bytes; only the hash is stored. 24 hours." },
  { from: 1, to: 0, label: "Set-Cookie: session_token", detail: "HttpOnly, SameSite=Lax, Secure when configured." },
  { from: 0, to: 1, label: "PUT /api/habits/42/completions/…", detail: "Cross-origin writes are rejected before routing." },
  { from: 1, to: 2, label: "Hash the cookie, find the session", detail: "401 if it is missing or expired." },
  { from: 0, to: 1, label: "POST /api/me/password", detail: "The current password is checked again." },
  { from: 1, to: 2, label: "One transaction", detail: "Update the hash; delete every other session." },
];

