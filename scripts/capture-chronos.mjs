// Captures genuine screenshots of the live Chronos site for the case study.
// usage: node scripts/capture-chronos.mjs <out-dir>
import { chromium } from '@playwright/test';
const out = process.argv[2];
const base = process.env.CHRONOS_URL ?? 'https://chronos-time-travel-ten.vercel.app';
if (!out) {
  console.error('usage: node scripts/capture-chronos.mjs <out-dir>');
  process.exit(1);
}
// [name, path, how far down the page the capture starts]
const desktop = [
  ['home', '/', 0],
  ['year-1969', '/time-machine/1969', 0],
  ['year-1969-ledger', '/time-machine/1969', 900],
  ['timeline', '/timeline', 330],
  ['atlas', '/atlas', 190],
  ['connections', '/connections', 430],
  ['compare', '/compare', 190],
  ['what-if', '/what-if/apollo-11-fails', 0],
  ['what-if-steps', '/what-if/apollo-11-fails', 1150],
  ['africa', '/africa', 200],
  ['technology', '/technology/computers', 0],
];
const mobile = [
  ['home', '/', 0],
  ['year-1969', '/time-machine/1969', 0],
  ['atlas', '/atlas', 330],
];

const browser = await chromium.launch();
async function shoot(viewport, suffix, list) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: 'dark' });
  // The opening sequence plays once per session; these captures are of the pages themselves.
  await ctx.addInitScript(() => {
    try { sessionStorage.setItem('chronos-entered', '1'); } catch {}
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  for (const [name, path, y] of list) {
    // The Atlas keeps the network busy, so wait for load rather than for idle.
    await page.goto(base + path, { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(3500);
    // Scroll in steps so content revealed on scroll is showing.
    for (let at = 0; at < y; at += 300) {
      await page.evaluate((to) => window.scrollTo(0, to), Math.min(y, at + 300));
      await page.waitForTimeout(250);
    }
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${out}/${name}-${suffix}.png` });
    console.log('saved', `${name}-${suffix}`);
  }
  await ctx.close();
}
await shoot({ width: 1440, height: 900 }, 'desktop', desktop);
await shoot({ width: 390, height: 844 }, 'mobile', mobile);
await browser.close();
