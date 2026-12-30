// Captures genuine screenshots of the live Human Nature Simulator, and the
// society's own saved state at a few days, for the case study.
//
// The simulator is seeded: the same seed always founds the same hundred people
// and, without interventions, the same history. Everything captured here can
// be replayed by founding a society with SEED in the live app's God Mode.
//
// usage: node scripts/capture-hns.mjs <out-dir>
import { writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const out = process.argv[2];
const base = process.env.HNS_URL ?? 'https://human-nature-simulator.vercel.app';
const SEED = process.env.HNS_SEED ?? 'harmattan';
const DAYS = [0, 30, 90, 180, 365];
if (!out) {
  console.error('usage: node scripts/capture-hns.mjs <out-dir>');
  process.exit(1);
}

const browser = await chromium.launch();

async function open(viewport, theme) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  await ctx.addInitScript((t) => {
    try {
      localStorage.setItem('human-nature-simulator.welcomed', '1');
      localStorage.setItem('human-nature-simulator.theme', t);
    } catch {}
  }, theme);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  await page.goto(base + '/#/god', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForTimeout(1500);
  return { ctx, page };
}

/** Found a fresh society from SEED, through the app's own God Mode form. */
async function found(page) {
  const field = page.locator('input.field.num[maxlength="48"]');
  await field.scrollIntoViewIfNeeded();
  await field.fill(SEED);
  await page.getByRole('button', { name: 'Reset society…' }).click();
  await page.getByRole('button', { name: 'Erase and begin again' }).click();
  await page.waitForTimeout(1200);
}

/** The saved world, as the app itself wrote it to IndexedDB. */
async function world(page) {
  await page.waitForTimeout(900);
  const raw = await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const req = indexedDB.open('human-nature-simulator', 1);
        req.onerror = () => reject(req.error);
        req.onsuccess = () => {
          const get = req.result.transaction('society', 'readonly').objectStore('society').get('current');
          get.onsuccess = () => resolve(get.result);
          get.onerror = () => reject(get.error);
        };
      }),
  );
  return JSON.parse(raw);
}

async function advance(page, days) {
  for (const n of [30, 7, 1]) {
    while (days >= n) {
      await page.locator(`button[title^="Advance ${n} day"]`).first().click();
      await page.waitForTimeout(n === 30 ? 700 : 250);
      days -= n;
    }
  }
}

async function go(page, key, y = 0, wait = 1800) {
  await page.evaluate((k) => {
    location.hash = `#/${k}`;
  }, key);
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(wait);
  // Sections scroll inside the app's own main column.
  if (y) await page.evaluate((to) => {
    const boxes = [document.scrollingElement, ...document.querySelectorAll('main, [class*="overflow-y-auto"]')];
    for (const el of boxes) if (el && el.scrollHeight > el.clientHeight + 40) el.scrollTop = to;
  }, y);
  if (y) await page.waitForTimeout(700);
}
async function shot(page, name) {
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log('saved', name);
}

// Desktop, night theme: found the society, record its state as the year passes.
let { ctx, page } = await open({ width: 1440, height: 900 }, 'night');
await found(page);
let day = 0;
for (const d of DAYS) {
  await advance(page, d - day);
  day = d;
  const w = await world(page);
  if (w.seed !== SEED || w.day !== d) throw new Error(`expected ${SEED} day ${d}, saved ${w.seed} day ${w.day}`);
  writeFileSync(`${out}/world-day-${d}.json`, JSON.stringify(w));
  console.log('world', w.name, 'day', w.day, 'people', Object.keys(w.people).length, 'ties', Object.keys(w.rels).length);
}

await go(page, 'society');
await shot(page, 'society-desktop');
await go(page, 'stories', 250);
await shot(page, 'stories-desktop');
await go(page, 'relationships', 330, 6000);
await shot(page, 'network-desktop');
await go(page, 'observatory');
await shot(page, 'observatory-desktop');
await go(page, 'archive');
await shot(page, 'archive-desktop');
await go(page, 'god');
await shot(page, 'god-desktop');

// One person's dossier: what they remember, and one decision opened.
await go(page, 'society');
await page.locator('[data-testid="watchlist"] button, [data-testid="watchlist"] a').first().click();
await page.waitForTimeout(900);
await page.getByRole('tab', { name: 'Mind' }).click();
await page.waitForTimeout(900);
await shot(page, 'mind-desktop');
await page.getByRole('tab', { name: 'Life' }).click();
await page.waitForTimeout(700);
const why = await page.getByRole('button', { name: /Inspect the decision/ }).first().elementHandle();
if (why) {
  await why.click();
  await page.waitForTimeout(700);
  await why.evaluate((el) => el.parentElement.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(500);
}
await shot(page, 'decision-desktop');
await page.keyboard.press('Escape');

// The Laboratory: the default design, run on copies of this town.
await go(page, 'lab');
await page.getByRole('button', { name: 'Run the experiment' }).click();
await page.locator('[data-testid="lab-results"]').waitFor({ timeout: 240000 });
await page.waitForTimeout(1200);
await shot(page, 'lab-setup-desktop');
await page.locator('[data-testid="lab-results"]').scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
await shot(page, 'lab-desktop');

const state = await ctx.storageState({ indexedDB: true });
await ctx.close();

// The same town in the paper theme, and on a phone.
async function again(viewport, theme) {
  const c = await browser.newContext({ viewport, deviceScaleFactor: 2, storageState: state });
  await c.addInitScript((t) => {
    try { localStorage.setItem('human-nature-simulator.theme', t); } catch {}
  }, theme);
  const p = await c.newPage();
  await p.goto(base + '/#/society', { waitUntil: 'networkidle', timeout: 60000 });
  await p.waitForTimeout(1500);
  return { c, p };
}
{
  const { c, p } = await again({ width: 1440, height: 900 }, 'paper');
  await shot(p, 'society-paper-desktop');
  await c.close();
}
{
  const { c, p } = await again({ width: 390, height: 844 }, 'night');
  await shot(p, 'society-mobile');
  await go(p, 'stories');
  await shot(p, 'stories-mobile');
  await go(p, 'relationships', 420, 6000);
  await shot(p, 'network-mobile');
  await c.close();
}
await browser.close();
