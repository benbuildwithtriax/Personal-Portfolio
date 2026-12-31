// Captures genuine screenshots of the live Cent Mira store for the case study.
// It browses as a visitor. With CENTMIRA_ADMIN_EMAIL and CENTMIRA_ADMIN_PASSWORD
// set, it also signs in to the admin and captures a few screens there. It only
// looks: it never saves, orders or subscribes. Credentials are read from the
// environment and are never written anywhere.
// usage: node scripts/capture-centmira.mjs <out-dir>
import { chromium } from '@playwright/test';
const out = process.argv[2];
const base = process.env.CENTMIRA_URL ?? 'https://centmirahq.vercel.app';
const email = process.env.CENTMIRA_ADMIN_EMAIL;
const password = process.env.CENTMIRA_ADMIN_PASSWORD;
if (!out) {
  console.error('usage: node scripts/capture-centmira.mjs <out-dir>');
  process.exit(1);
}
// [name, path, how far down the page the capture starts]
const desktop = [
  ['home', '/', 0],
  ['home-story', '/', 900],
  ['home-pieces', '/', 1800],
  ['home-lower', '/', 2700],
  ['shop', '/shop', 0],
  ['shop-list', '/shop', 420],
  ['collections', '/collections', 0],
  ['collection', '/collections/free-lifestyle', 0],
  ['product', '/products/look-01-black-tee', 0],
  ['product-lower', '/products/look-01-black-tee', 800],
  ['product-2', '/products/look-02-ash-signature-singlet', 0],
  ['about', '/about', 0],
  ['about-lower', '/about', 900],
  ['help', '/help', 0],
  ['bag', '/bag', 0],
  ['login', '/login', 0],
  ['not-found', '/nothing-here', 0],
];
const mobile = [
  ['home', '/', 0],
  ['shop', '/shop', 0],
  ['product', '/products/look-01-black-tee', 0],
  ['about', '/about', 0],
];
const admin = [
  ['admin-dashboard', '/admin'],
  ['admin-products', '/admin/products'],
  ['admin-inventory', '/admin/inventory'],
  ['admin-content', '/admin/content'],
  ['admin-shipping', '/admin/shipping'],
  ['admin-settings', '/admin/settings'],
];

const browser = await chromium.launch();
async function open(page, path, y = 0) {
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 60000 });
  // Scroll in steps so content revealed on scroll is showing.
  for (let at = 0; at < y; at += 300) {
    await page.evaluate((to) => window.scrollTo(0, to), Math.min(y, at + 300));
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(1800);
}
async function shoot(viewport, suffix, list) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  for (const [name, path, y] of list) {
    await open(page, path, y);
    await page.screenshot({ path: `${out}/${name}-${suffix}.png` });
    console.log('saved', `${name}-${suffix}`);
  }
  return { ctx, page };
}
const { ctx, page } = await shoot({ width: 1440, height: 900 }, 'desktop', desktop);
if (email && password) {
  await open(page, '/login');
  const form = page.locator('#main form');
  await form.locator('input[name="email"]').fill(email);
  await form.locator('input[name="password"]').fill(password);
  await form.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL((u) => !u.pathname.startsWith('/login'), { timeout: 30000 });
  for (const [name, path] of admin) {
    await open(page, path);
    await page.screenshot({ path: `${out}/${name}-desktop.png` });
    console.log('saved', `${name}-desktop`);
  }
}
await ctx.close();
await (await shoot({ width: 390, height: 844 }, 'mobile', mobile)).ctx.close();
await browser.close();
