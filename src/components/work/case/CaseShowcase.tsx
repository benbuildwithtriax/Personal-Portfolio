import type { Project } from "@/content/projects";
import { AgentFlow } from "@/components/visuals/AgentFlow";
import { HabitTrace } from "@/components/visuals/HabitTrace";
import { SchemaDiagram } from "@/components/visuals/SchemaDiagram";
import { StreakDemo } from "@/components/visuals/StreakDemo";

import { EvalLedger } from "./EvalLedger";
import { SiteViewer } from "./SiteViewer";
import { WebsiteEvidence } from "./WebsiteEvidence";
import { StudioGallery, type Chapter } from "./StudioGallery";
import { StudioPipeline } from "./StudioPipeline";
import { ShopWalkthrough } from "./ShopWalkthrough";
import { Sequence, type Message } from "./Sequence";
import { TestBreakdown, EndpointMap } from "./HabitsEvidence";
import { shopSteps } from "./shopSteps";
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
    case "studio":
      return (
        <div data-reveal className="mt-16 md:mt-24">
          <StudioGallery chapters={studioChapters(project)} />
        </div>
      );
    case "shop":
      return (
        <div data-reveal className="container-x mt-16 md:mt-24">
          <ShopWalkthrough steps={shopSteps} />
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
    case "studio":
      return (
        <Block eyebrow="The pipeline" title="Nine stages, a gate between each." intro="The agent works as producer and must stop at every gate for an explicit, recorded approval. Direction and implementation are kept apart below.">
          <StudioPipeline />
        </Block>
      );
    case "shop":
      return (
        <Block eyebrow="Checkout, server side" title="Money moves only once it is verified." intro="What happens between the cart and a paid order. The prices, the hold and the verification all live on the server.">
          <Sequence lanes={["Browser", "Shop API", "Paystack"]} messages={shopMessages} offNote="Dashed: steps that need Paystack, not exercised in the local demo shown above" />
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
  { from: 0, to: 1, label: "POST /cart/checkout", detail: "Only for a verified email; 403 otherwise." },
  { from: 1, to: 1, label: "Reserve stock, fix the amount", detail: "Prices come from the server, in kobo. Stock is held for 30 minutes." },
  { from: 1, to: 2, label: "Initialise a transaction", detail: "NGN, amount in kobo.", off: true },
  { from: 1, to: 0, label: "201 · authorization_url", detail: "The browser goes to Paystack's page to pay.", off: true },
  { from: 0, to: 1, label: "POST /payments/verify", detail: "On return, with the payment reference.", off: true },
  { from: 1, to: 2, label: "Verify the transaction", detail: "Accepted only if status, amount, currency and reference all match.", off: true },
  { from: 2, to: 1, label: "Webhook · charge.success", detail: "HMAC-SHA512 signature checked, then verified again.", off: true },
  { from: 1, to: 1, label: "Mark paid, exactly once", detail: "A compare-and-set update: one paid order, one email. A late payment re-reserves stock or is refunded automatically." },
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

