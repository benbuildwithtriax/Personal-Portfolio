/**
 * Measurements recorded in the hero. Each one is a real result, traced to
 * the document or count it comes from in the project's repository, with what
 * was measured and how. They link to the evidence on the case study.
 */
export type Measurement = {
  id: string;
  value: string;
  /** What the number is, in technical terms. */
  quantity: string;
  /** What was measured, and how. */
  method: string;
  /** Where it is recorded. */
  source: string;
  project: string;
  href: string;
};

export const measurements: Measurement[] = [
  {
    id: "routing",
    value: "95/95",
    quantity: "Routing accuracy",
    method: "Questions sent to the expected route by the deterministic router, on a 95-question evaluation set",
    source: "Routing evaluation report, 10 Nov 2026",
    project: "AI Customer Care Agent",
    href: "/work/ai-customer-care-agent#evidence",
  },
  {
    id: "retrieval",
    value: "84%",
    quantity: "Retrieval hit rate",
    method: "Answerable questions whose evidence lands inside the 600-word context: 59 of 70",
    source: "Retrieval evaluation report, 10 Nov 2026",
    project: "AI Customer Care Agent",
    href: "/work/ai-customer-care-agent#evidence",
  },
  {
    id: "lcp",
    value: "1.3 s",
    quantity: "Largest Contentful Paint, lab",
    method: "Best run on the home page under phone emulation (4× CPU, ~1.6 Mbps). An 8-run re-measure the next day put the median at 2.35 s",
    source: "UI upgrade report, 22 Oct 2026",
    project: "Triax Technologies Website",
    href: "/work/triax-website#evidence",
  },
  {
    id: "shop-tests",
    value: "360",
    quantity: "API and page tests",
    method: "pytest collects 360 tests from 303 test functions; six browser journeys run separately at two sizes",
    source: "Collected from the repository's tests/ on 30 December 2026",
    project: "Tech Shop",
    href: "/work/tech-shop#evidence",
  },
  {
    id: "habit-tests",
    value: "72",
    quantity: "Test functions",
    method: "go test: 39 unit tests and 33 integration tests against real PostgreSQL",
    source: "Counted in the repository's *_test.go files",
    project: "Triax Habit Tracker",
    href: "/work/triax-habit-tracker#evidence",
  },
];
