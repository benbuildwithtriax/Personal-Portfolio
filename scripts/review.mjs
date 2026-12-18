// Visual review: screenshots at a series of scroll positions + console errors.
import { chromium } from '@playwright/test';
const [, , out, base = 'http://localhost:3100', width = '1440', height = '900', path = '/', tag = 'd'] = process.argv;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: +width, height: +height }, deviceScaleFactor: 1 });
// THEME=light previews the light theme (as if the visitor had chosen it).
if (process.env.THEME === 'light') await ctx.addInitScript(() => localStorage.setItem('theme', 'light'));
const page = await ctx.newPage();
const errors = [];
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${m.type()}: ${m.text()}`); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
await page.goto(base + path, { waitUntil: 'networkidle' });
await page.waitForTimeout(2200);
const total = await page.evaluate(() => document.documentElement.scrollHeight);
const vh = +height;
let n = 0;
for (let y = 0; y < total; y += Math.round(vh * 0.9)) {
  // scroll in small steps so scroll-linked effects and reveals fire
  await page.evaluate(async (target) => {
    const start = window.scrollY; const steps = 6;
    for (let i = 1; i <= steps; i++) { window.scrollTo(0, start + (target - start) * i / steps); await new Promise(r => setTimeout(r, 40)); }
  }, y);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${out}/${tag}-${String(n++).padStart(2, '0')}.png` });
}
console.log('shots', n, 'height', total);
console.log(errors.join('\n') || 'no console errors');
await browser.close();
