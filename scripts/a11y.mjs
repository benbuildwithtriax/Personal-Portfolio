import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const base = process.argv[2] ?? "http://localhost:3100";
const paths = ["/", "/work/ai-customer-care-agent", "/work/triax-website", "/work/human-nature-simulator", "/work/chronos", "/work/mykaab-ai-advertising-studio", "/work/tech-shop", "/work/cent-mira", "/work/triax-habit-tracker", "/nope"];
const browser = await chromium.launch();
let total = 0;
// Each page is scanned in its own tab, a few at a time, in both motion modes.
// VIEWPORT=390x844 scans another size; THEME=light scans the light theme.
const [width, height] = (process.env.VIEWPORT ?? "1280x800").split("x").map(Number);
const jobs = ["no-preference", "reduce"].flatMap((rm) => paths.map((p) => ({ rm, p })));
const lines = [];
async function scan({ rm, p }, n) {
  const ctx = await browser.newContext({ reducedMotion: rm, viewport: { width, height } });
  if (process.env.THEME === "light") await ctx.addInitScript(() => localStorage.setItem("theme", "light"));
  const page = await ctx.newPage();
  const res = await page.goto(base + p, { waitUntil: "networkidle" });
  // reveal everything so axe sees final colours
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(900);
  const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  total += r.violations.length;
  lines[n] = [`[${rm}] ${p} ${res.status()} violations=${r.violations.length}`, ...r.violations.map(v => `   ${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes.slice(0, 3).map(n => n.target.join(" ")).join(" | ")}`)].join("\n");
  await ctx.close();
}
let nextJob = 0;
await Promise.all(Array.from({ length: 4 }, async () => { while (nextJob < jobs.length) { const n = nextJob++; await scan(jobs[n], n); } }));
console.log(lines.join("\n"));
// broken images / links
const ctx = await browser.newContext(); const page = await ctx.newPage();
const seen = new Set(); const bad = [];
for (const p of paths.slice(0, 6)) {
  await page.goto(base + p, { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("a[href]", as => as.map(a => a.href));
  const imgs = await page.$$eval("img", is => is.map(i => i.currentSrc || i.src));
  for (const u of [...hrefs, ...imgs]) {
    if (seen.has(u) || !u.startsWith(base)) continue; seen.add(u);
    const r = await page.request.get(u.split("#")[0]); if (r.status() >= 400) bad.push(`${r.status()} ${u}`);
  }
}
console.log(`internal urls checked=${seen.size} broken=${bad.length}`); bad.forEach(b => console.log("  " + b));
console.log(`total violations=${total}`);
await browser.close();
