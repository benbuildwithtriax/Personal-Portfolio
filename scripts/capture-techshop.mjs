// Captures genuine screenshots of Triax Tech Shop running locally (isolated copy, demo account).
import { chromium } from '@playwright/test';
const out = process.argv[2];
const base = process.env.TECHSHOP_URL ?? 'http://127.0.0.1:5500';
// A demo account in a local, throwaway copy of the shop's database.
const email = process.env.TECHSHOP_DEMO_EMAIL;
const password = process.env.TECHSHOP_DEMO_PASSWORD;
if (!out || !email || !password) {
  console.error('usage: TECHSHOP_DEMO_EMAIL=... TECHSHOP_DEMO_PASSWORD=... node scripts/capture-techshop.mjs <out-dir>');
  process.exit(1);
}
const browser = await chromium.launch();
async function session(viewport, scheme) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: scheme });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.log('pageerror', e.message));
  await page.goto(base + '/login.html');
  await page.fill('#email', email);
  await page.fill('#password', password);
  await page.click('#auth-submit-btn');
  await page.waitForURL(/index\.html|\/$/, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2500);
  return { ctx, page };
}
async function shot(page, path, name) {
  await page.goto(base + path); await page.waitForTimeout(2200);
  // dismiss the one-off welcome card if present
  await page.keyboard.press('Escape').catch(() => {});
  await page.waitForTimeout(400);
  await page.evaluate(() => { window.scrollTo(0, 0); document.querySelectorAll('main, .main, .content, [class*=main]').forEach(e => { e.scrollTop = 0; }); });
  await page.waitForTimeout(300);
  await page.screenshot({ path: `${out}/${name}.png` }); console.log('saved', name);
}
let { ctx, page } = await session({ width: 1440, height: 900 }, 'light');
await shot(page, '/login.html', 'login-desktop');
await shot(page, '/index.html', 'catalog-desktop');
await shot(page, '/product.html?id=4', 'product-desktop');
await page.evaluate(async () => { await authFetch(`${API_BASE_URL}/cart/add`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item_id: 4, quantity: 1 }) }); await authFetch(`${API_BASE_URL}/cart/add`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ item_id: 1, quantity: 2 }) }); });
await shot(page, '/cart.html', 'cart-desktop');
await shot(page, '/admin.html', 'admin-desktop');
await ctx.close();
({ ctx, page } = await session({ width: 1440, height: 900 }, 'dark'));
await page.evaluate(() => { localStorage.setItem('theme', 'dark'); });
await shot(page, '/index.html', 'catalog-desktop-dark');
await ctx.close();
({ ctx, page } = await session({ width: 390, height: 844 }, 'light'));
await shot(page, '/index.html', 'catalog-mobile');
await shot(page, '/product.html?id=4', 'product-mobile');
await ctx.close();
await browser.close();
