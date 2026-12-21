/**
 * The AI Customer Care Agent's request path, stage by stage, as implemented.
 * This is the one definition of the architecture: the home page and the case
 * study both draw these six stages. Validation and Output are separate:
 * validation edits the model's answer in code; output only delivers it.
 * Facts come from the agent's repository (routing, retrieval, model client
 * and post-processing code) and its evaluation reports. No credentials,
 * internal endpoints or customer data are described.
 */
export type FlowStage = {
  id: string;
  name: string;
  /** Short line shown on the diagram node. */
  short: string;
  /** One line for the home page. */
  brief: string;
  /** What the stage is responsible for. */
  role: string;
  tech: string[];
  /** One concrete failure this stage exists to prevent. */
  guards: string;
};

export const agentFlow: FlowStage[] = [
  {
    id: "input",
    name: "Input",
    short: "Text, push-to-talk or a live call",
    brief: "Takes a typed message, a push-to-talk recording or a live call, and turns speech into text.",
    role: "Accepts a customer message from the command-line chat, the HTTP API built for the Triax website, a push-to-talk client or a real-time browser call, and turns speech into text.",
    tech: ["FastAPI", "Pipecat · WebRTC", "Silero VAD", "Whisper"],
    guards: "Product names being misheard: speech recognition is prompted with MyKaab and Triax product names (product names recognised 19/26, up from 4/26).",
  },
  {
    id: "router",
    name: "Router",
    short: "Deterministic rules first",
    brief: "Fixed rules decide the request's category and its path before any model sees it.",
    role: "Classifies every message with deterministic rules before any model sees it. Questions about personal accounts, actions on an account, requests for a human and questions about the agent itself get fixed, safe replies with the right contact details.",
    tech: ["Python", "Rule-based classifier"],
    guards: "A conversation talking a request past the gate: routing reads only the current message, so earlier turns cannot change the outcome.",
  },
  {
    id: "retrieval",
    name: "Retrieval",
    short: "BM25 ⊕ MiniLM, fused by RRF",
    brief: "Keyword and embedding search find the approved passages that fit a 600-word budget.",
    role: "Finds the passages of approved company knowledge most relevant to the question: a hand-written BM25 index and MiniLM sentence embeddings, merged with reciprocal rank fusion, filling a 600-word context budget.",
    tech: ["BM25 (hand-written)", "sentence-transformers", "Reciprocal rank fusion"],
    guards: "Answers drawn from outside what Triax has published: the model is only given retrieved passages, and the keyword weight (0.75) was chosen on the evaluation sets.",
  },
  {
    id: "model",
    name: "Model",
    short: "gpt-oss-120b on Groq",
    brief: "Writes an answer from those passages only, with a smaller model as the fallback.",
    role: "Writes the answer from the retrieved passages only. The main model gets one retry; a smaller model is tried once for rate limits, server errors, timeouts or dropped connections.",
    tech: ["Groq", "gpt-oss-120b", "gpt-oss-20b (fallback)"],
    guards: "A provider error reaching the customer: if both models fail, the customer gets a polite apology instead of an exception. Request errors are never retried, since they would fail again.",
  },
  {
    id: "validation",
    name: "Validation",
    short: "Rules enforced in code",
    brief: "Code removes unsupported promises and contradictions, and adds missing contact details.",
    role: "Post-processes every answer in code: removes speed promises the knowledge does not support, unconditional refund promises and refusals that contradict the answer, and makes sure the right contact details are present.",
    tech: ["Python post-processing"],
    guards: "A prompt rule being ignored: instructions alone did not reliably stop over-promising, so these rules are enforced by code after the model has answered.",
  },
  {
    id: "output",
    name: "Output",
    short: "Text, or spoken aloud",
    brief: "Delivers the reply as text, or speaks it in a voice the caller can interrupt.",
    role: "Delivers the validated reply, or the router's fixed one, as text, or speaks it with Azure's Nigerian English neural voice. On calls the customer can interrupt; saying “wait” and then “continue” resumes from the sentence that was cut off.",
    tech: ["Azure Speech", "Pipecat", "Playback clock"],
    guards: "Talking over the caller: voice-activity detection stops playback when the caller speaks.",
  },
];

/**
 * Paths a request can take through the six stages (agent.py: answer() and
 * generate_answer()). The example messages were run through the real router.
 */
export type FlowRoute = {
  id: string;
  label: string;
  message: string;
  /** Stage ids visited, in order. */
  path: string[];
  note: string;
  /** The stage whose side path this route takes. */
  branchAt?: string;
};

export const agentRoutes: FlowRoute[] = [
  {
    id: "grounded",
    label: "A question",
    message: "Can I book a ride in Kano?",
    path: ["input", "router", "retrieval", "model", "validation", "output"],
    note: "Routed to the knowledge base: all six stages run.",
  },
  {
    id: "fixed",
    label: "An account action",
    message: "Cancel my ride",
    path: ["input", "router", "output"],
    note: "The router answers with a fixed reply and contact details. No model is called.",
    branchAt: "router",
  },
  {
    id: "fallback",
    label: "A model outage",
    message: "Can I book a ride in Kano?",
    path: ["input", "router", "retrieval", "model", "validation", "output"],
    note: "The main model times out, so the smaller one answers. Its reply is validated the same way.",
    branchAt: "model",
  },
];
