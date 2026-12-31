// Browser tests for the interactive parts: the project stage, previews, the
// agent diagram, the evidence map and case-study navigation.
// Usage: node scripts/interactions.mjs [base-url]   (needs a running server)
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3100";
const slugs = ["ai-customer-care-agent", "triax-website", "human-nature-simulator", "chronos", "mykaab-ai-advertising-studio", "tech-shop", "cent-mira", "triax-habit-tracker"];
const N = slugs.length;
const stages = ["Input", "Router", "Retrieval", "Model", "Validation", "Output"];
const browser = await chromium.launch();
const results = [];

async function test(name, options, fn) {
  const { path = "/", ...ctxOptions } = options;
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, ...ctxOptions });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const fails = [];
  const check = (ok, what) => {
    if (!ok) fails.push(what);
  };
  try {
    await page.goto(base + path, { waitUntil: "load" });
    await page.waitForTimeout(400);
    await fn(page, check);
  } catch (e) {
    fails.push(String(e.message).split("\n")[0]);
  }
  if (errors.length) fails.push(`console: ${errors.slice(0, 3).join(" | ")}`);
  results.push({ name, fails });
  await ctx.close();
}

// What the stage shows, read from the rendered page rather than from state.
const stage = (page) =>
  page.evaluate(() => {
    const root = document.querySelector(".project-stage");
    const shown = [...root.querySelectorAll(".stage-project")].filter((a) => {
      const copy = getComputedStyle(a.querySelector(".stage-copy"));
      const clip = getComputedStyle(a.querySelector(".stage-visual")).clipPath;
      return Number(copy.opacity) > 0.02 || clip.startsWith("inset(-10%)") ;
    });
    const rail = [...root.querySelectorAll("nav ol button")].findIndex((b) => b.getAttribute("aria-current") === "true");
    const on = [...root.querySelectorAll(".stage-project")].findIndex((a) => a.dataset.state === "on");
    return { visible: shown.length, on, rail };
  });
const settled = async (page, k, check, what) => {
  await page.waitForTimeout(1250);
  const s = await stage(page);
  check(s.visible === 1 && s.on === k && s.rail === k, `${what}: expected ${k}, got ${JSON.stringify(s)}`);
};
const railButton = (page, k) => page.locator(".project-stage nav ol button").nth(k);
const toStage = async (page, k = 0) => {
  await railButton(page, k).evaluate((b) => b.click());
  await page.waitForTimeout(1600);
};
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

const tests = [
  ["stage: rail selects every project, both ways", {}, async (page, check) => {
    await toStage(page);
    for (const k of [0, 1, 2, 3, 4, 2, 0]) {
      await railButton(page, k).click();
      await settled(page, k, check, `rail ${k}`);
    }
  }],
  ["stage: previous and next, clamped at the ends", {}, async (page, check) => {
    await toStage(page);
    const next = page.getByRole("button", { name: "Next project" });
    const prev = page.getByRole("button", { name: "Previous project" });
    check((await prev.getAttribute("aria-disabled")) === "true", "previous is off at the first");
    await prev.click({ force: true });
    await settled(page, 0, check, "prev at start");
    for (let k = 1; k < N; k++) {
      await next.click();
      await settled(page, k, check, `next ${k}`);
    }
    check((await next.getAttribute("aria-disabled")) === "true", "next is off at the last");
    await prev.click();
    await settled(page, N - 2, check, "prev from end");
  }],
  ["stage: rapid changes settle on the last one", {}, async (page, check) => {
    await toStage(page);
    for (const k of [4, 1, 3, 0, 2, 4, 0, 3]) await railButton(page, k).evaluate((b) => b.click());
    await settled(page, 3, check, "rapid rail");
    const prev = page.getByRole("button", { name: "Previous project" });
    for (let i = 0; i < 6; i++) {
      await prev.evaluate((b) => b.click());
      await page.waitForTimeout(60);
    }
    await settled(page, 0, check, "rapid previous");
  }],
  ["stage: a jump never shows the projects in between", {}, async (page, check) => {
    await toStage(page);
    const seen = await page.evaluate(async () => {
      const seen = new Set();
      const items = [...document.querySelectorAll(".stage-project")];
      document.querySelectorAll(".project-stage nav ol button")[4].click();
      const end = performance.now() + 1100;
      while (performance.now() < end) {
        items.forEach((a, i) => a.dataset.state === "on" && seen.add(i));
        await new Promise(requestAnimationFrame);
      }
      return [...seen];
    });
    check(!seen.some((i) => i === 1 || i === 2 || i === 3), `saw ${seen}`);
  }],
  ["stage: arrow keys, Home and End", {}, async (page, check) => {
    await toStage(page);
    await railButton(page, 0).focus();
    for (const [key, k] of [["ArrowRight", 1], ["ArrowRight", 2], ["ArrowLeft", 1], ["End", N - 1], ["Home", 0]]) {
      await page.keyboard.press(key);
      await settled(page, k, check, key);
      const f = await page.evaluate(() => [...document.querySelectorAll(".project-stage nav ol button")].indexOf(document.activeElement));
      check(f === k, `${key}: focus on ${f}`);
    }
  }],
  ["stage: tabbing brings each project on stage", {}, async (page, check) => {
    await toStage(page);
    await page.locator(".stage-project h3 a").first().focus();
    const met = new Set();
    for (let i = 0; i < 160; i++) {
      const k = await page.evaluate(() => {
        const a = document.activeElement?.closest(".stage-project");
        return a ? [...document.querySelectorAll(".stage-project")].indexOf(a) : -1;
      });
      if (k < 0) break;
      if (!met.has(k)) {
        met.add(k);
        await settled(page, k, check, `tab into ${k}`);
      }
      await page.keyboard.press("Tab");
    }
    check(met.size === N, `reached ${[...met]}`);
    const out = await page.evaluate(() => !!document.activeElement?.closest(".project-stage nav"));
    check(out, "focus leaves the projects for the rail");
  }],
  ["stage: scrolling through and back", {}, async (page, check) => {
    await toStage(page);
    const top = await page.evaluate(() => document.querySelector(".project-stage").getBoundingClientRect().top + scrollY);
    for (const k of [1, 2, 3, 4, 3, 1]) {
      await page.evaluate(([y]) => window.scrollTo({ top: y, behavior: "instant" }), [top + ((k + 0.5) / N) * 0.78 * 900 * N]);
      await settled(page, k, check, `scroll ${k}`);
    }
  }],
  ["stage: swipe on a touch screen", { hasTouch: true, viewport: { width: 1180, height: 820 } }, async (page, check) => {
    await toStage(page);
    const cdp = await page.context().newCDPSession(page);
    const swipe = async (from, to) => {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: from, y: 420 }] });
      for (let i = 1; i <= 5; i++) await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: from + ((to - from) * i) / 5, y: 420 }] });
      await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    };
    await swipe(420, 120);
    await settled(page, 1, check, "swipe left");
    await swipe(120, 420);
    await settled(page, 0, check, "swipe right");
  }],
  ["stage: reduced motion works, without animating", { reducedMotion: "reduce" }, async (page, check) => {
    await toStage(page);
    for (const k of [3, 0, 4]) {
      await railButton(page, k).click();
      await page.waitForTimeout(120);
      const s = await stage(page);
      check(s.visible === 1 && s.on === k && s.rail === k, `at once ${k}: ${JSON.stringify(s)}`);
    }
    await railButton(page, 0).click();
    const a = await page.locator(".project-stage [role=tab][aria-selected=true]").textContent();
    await page.waitForTimeout(2300);
    check(a === (await page.locator(".project-stage [role=tab][aria-selected=true]").textContent()), "diagram does not play by itself");
  }],
  ["previews: every view of every project loads", {}, async (page, check) => {
    await toStage(page);
    let n = 0;
    for (let k = 1; k < N; k++) {
      await railButton(page, k).click();
      await page.waitForTimeout(1100);
      const box = page.locator(".stage-project").nth(k);
      const buttons = box.getByRole("group", { name: /preview$/ }).getByRole("button");
      for (let i = 0; i < (await buttons.count()); i++) {
        await buttons.nth(i).click();
        n++;
        const name = await buttons.nth(i).textContent();
        await page.waitForTimeout(650);
        const bad = await box.evaluate(async (el) => {
          const imgs = [...el.querySelectorAll(".preview-body img")];
          await Promise.race([Promise.all(imgs.map((im) => im.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 8000))]);
          const body = el.querySelector(".preview-body").getBoundingClientRect();
          const rail = document.querySelector(".project-stage nav").getBoundingClientRect();
          const controls = el.querySelector(".preview-body").nextElementSibling.getBoundingClientRect();
          return { broken: imgs.filter((im) => !im.naturalWidth).length, low: controls.bottom > rail.top, high: body.top < 70 };
        });
        check(!bad.broken && !bad.low && !bad.high, `${name}: ${JSON.stringify(bad)}`);
        check((await buttons.nth(i).getAttribute("aria-pressed")) === "true", `${name} not marked`);
      }
    }
    check(n === 42, `views seen: ${n}`);
    await settled(page, N - 1, check, "still on the last project");
  }],
  ["agent: six stages, same names, on home and case study", {}, async (page, check) => {
    const read = (root) => page.locator(`${root} [role=tab]`).evaluateAll((els) => els.map((e) => e.querySelector("span + span > span").textContent.trim()));
    // The previews are built only when the stage is near.
    await page.locator(".project-stage").scrollIntoViewIfNeeded();
    await page.locator(".project-stage [role=tab]").first().waitFor({ state: "attached" });
    check(JSON.stringify(await read(".project-stage")) === JSON.stringify(stages), "home stages");
    await page.goto(`${base}/work/ai-customer-care-agent`);
    check(JSON.stringify(await read("main")) === JSON.stringify(stages), "case-study stages");
  }],
  ["agent: each request takes its real path", { path: "/work/ai-customer-care-agent" }, async (page, check) => {
    const flow = page.locator(".agent-flow");
    await flow.scrollIntoViewIfNeeded();
    await flow.getByRole("button", { name: "An account action" }).click();
    check((await flow.getByText("Not reached", { exact: true }).count()) === 3, "fixed reply skips retrieval, model and validation");
    await flow.getByRole("button", { name: /^Play/ }).click();
    const seen = [];
    for (let i = 0; i < 26; i++) {
      const t = await flow.locator("[role=tab][aria-selected=true]").getAttribute("id");
      const id = t.split("-tab-")[1];
      if (seen.at(-1) !== id) seen.push(id);
      await page.waitForTimeout(250);
    }
    check(seen.slice(0, 3).join() === "input,router,output", `path was ${seen}`);
    await flow.getByRole("button", { name: /^Pause/ }).click();
    await flow.getByRole("button", { name: "A model outage" }).click();
    check((await flow.getByText("Not reached", { exact: true }).count()) === 0, "fallback runs all six");
    const tab = flow.locator("[role=tab]").first();
    await tab.focus();
    await page.keyboard.press("End");
    check(await flow.locator("[role=tab]").nth(5).evaluate((e) => e === document.activeElement && e.ariaSelected === "true"), "End reaches Output");
  }],
  ["case nav: forward through every project and round again", { path: `/work/${slugs[0]}` }, async (page, check) => {
    for (let k = 1; k <= N; k++) {
      const slug = slugs[k % N];
      await page.getByRole("navigation", { name: "Case studies" }).getByRole("link", { name: /^Next project/ }).click();
      await page.waitForURL(`**/work/${slug}`);
      await page.waitForTimeout(800);
      const h1 = await page.locator("h1:visible").textContent();
      check((await page.title()).startsWith(h1), `title for ${slug}: ${await page.title()}`);
      check((await page.locator("link[rel=canonical]").getAttribute("href")).endsWith(slug), `canonical for ${slug}`);
      check((await page.evaluate(() => scrollY)) < 5, `${slug} starts at the top`);
      check((await page.locator("nav[aria-label='Case studies'] [aria-current=page]:visible").textContent()).startsWith(`0${(k % N) + 1}`), `current for ${slug}`);
    }
  }],
  ["case nav: end links, browser back/forward, refresh", { path: `/work/${slugs[1]}` }, async (page, check) => {
    const end = page.getByRole("navigation", { name: "Continue to another project" });
    await end.getByRole("link", { name: /^Next project/ }).click();
    await page.waitForURL(`**/work/${slugs[2]}`);
    await page.waitForTimeout(700);
    await end.getByRole("link", { name: /Habit Tracker/ }).first().click();
    await page.waitForURL(`**/work/${slugs[N - 1]}`);
    await page.waitForTimeout(700);
    await page.goBack();
    await page.waitForURL(`**/work/${slugs[2]}`);
    await page.goBack();
    await page.waitForURL(`**/work/${slugs[1]}`);
    await page.goForward();
    await page.waitForURL(`**/work/${slugs[2]}`);
    await page.reload();
    check((await page.locator("h1:visible").textContent()) === "The Human Nature Simulator", "refresh keeps the project");
  }],
  ["case nav: All projects returns to that project", { path: `/work/${slugs[3]}` }, async (page, check) => {
    await page.getByRole("link", { name: /All projects/ }).first().click();
    await page.waitForFunction(() => location.pathname === "/");
    await page.waitForTimeout(900);
    await settled(page, 3, check, "returned");
    check(!(await page.evaluate(() => location.hash)), "hash is dropped");
    await page.locator(".stage-project[data-state=on]").getByRole("link", { name: /Read the case study/ }).click();
    await page.waitForURL(`**/work/${slugs[3]}`);
    await page.waitForTimeout(700);
    await page.goBack();
    await page.waitForFunction(() => location.pathname === "/");
    await page.waitForTimeout(900);
    await settled(page, 3, check, "browser back");
    // Restored in one step, not by scrolling down from the top.
    await page.goForward();
    await page.waitForURL(`**/work/${slugs[3]}`);
    await page.waitForTimeout(700);
    await page.goBack();
    await page.waitForFunction(() => location.pathname === "/");
    await page.waitForTimeout(250);
    const y = await page.evaluate(() => scrollY);
    await page.waitForTimeout(500);
    check(y > 2000 && Math.abs(y - (await page.evaluate(() => scrollY))) < 5, `back restores at once (${y})`);
  }],
  ["case nav: direct link to a project on the home page", { path: `/#project-${slugs[2]}` }, async (page, check) => {
    await settled(page, 2, check, "direct hash");
  }],
  ["table: a tap filters, and stays", { hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } }, async (page, check) => {
    const sum = page.getByText("View everything as a table");
    await sum.scrollIntoViewIfNeeded();
    await sum.tap();
    const b = page.getByRole("button", { name: "Habits", exact: true });
    await b.tap();
    check((await b.getAttribute("aria-pressed")) === "true", "filter stays on");
    const rows = await page.locator("table tbody tr:visible th[scope=row]").count();
    check(rows === 4, `rows shown: ${rows}`);
  }],
];

for (const [w, h] of [[320, 640], [360, 740], [375, 667], [390, 844], [430, 932], [768, 1024], [820, 1180], [1024, 768]]) {
  const mobile = w < 1024;
  tests.push([`layout ${w}: no overflow, evidence and panels work`, { hasTouch: true, isMobile: mobile, viewport: { width: w, height: h } }, async (page, check) => {
    check((await overflow(page)) <= 0, "home overflows");
    if (mobile) {
      const ex = page.locator("#expertise");
      await ex.scrollIntoViewIfNeeded();
      for (const t of ["Built", "Foundations", "Production"]) {
        await ex.getByRole("tab", { name: new RegExp(`^${t}`) }).tap();
        check((await ex.getByRole("tab", { name: new RegExp(`^${t}`) }).getAttribute("aria-selected")) === "true", `${t} tab`);
      }
      const row = ex.getByRole("button", { name: /^TypeScript/ });
      await row.tap();
      check((await row.getAttribute("aria-expanded")) === "true", "skill opens");
      check(await ex.getByRole("link", { name: /Triax Technologies Website/ }).first().isVisible(), "evidence link shown");
      await ex.getByRole("button", { name: "By project" }).tap();
      await ex.getByRole("button", { name: /Triax Habit Tracker/ }).tap();
      check(await ex.getByText("Go (standard library)").first().isVisible(), "project shows its skills");
      const small = await ex.evaluate((el) => [...el.querySelectorAll("button, summary")].filter((b) => b.offsetHeight && b.offsetHeight < 44).map((b) => b.textContent));
      check(!small.length, `small targets: ${small}`);
      await page.getByRole("navigation", { name: "Projects", exact: true }).scrollIntoViewIfNeeded();
      for (const k of [4, 2, 3]) {
        const b = page.getByRole("navigation", { name: "Projects", exact: true }).getByRole("button").nth(k);
        await b.tap();
        await page.waitForTimeout(1900);
        check((await b.getAttribute("aria-current")) === "true", `panel rail ${k}`);
      }
      const shop = page.locator("#project-tech-shop");
      for (const v of ["Cart", "Phone"]) {
        await shop.getByRole("button", { name: v, exact: true }).tap();
        await page.waitForTimeout(200);
      }
      check((await overflow(page)) <= 0, "home overflows after use");
    }
    await Promise.all(slugs.map(async (s) => {
      const p = await page.context().newPage();
      await p.goto(`${base}/work/${s}`, { waitUntil: "load" });
      check((await overflow(p)) <= 0, `${s} overflows`);
      await p.close();
    }));
  }]);
}

// Four at a time: enough to be quick, not enough to starve the animations.
const only = process.env.ONLY;
const queue = tests.filter(([n]) => !only || n.includes(only));
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const [name, options, fn] = queue.shift();
    await test(name, options, fn);
  }
}));
await browser.close();
for (const r of results) console.log(`${r.fails.length ? "FAIL" : "ok  "} ${r.name}${r.fails.map((f) => `\n       ${f}`).join("")}`);
const failed = results.filter((r) => r.fails.length).length;
console.log(`${results.length - failed}/${results.length} passed`);
process.exitCode = failed ? 1 : 0;
