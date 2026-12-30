// Captures genuine screenshots of the live Tech Shop demo for the case study.
// It browses as a visitor and opens the admin area through the public
// read-only viewer. It never registers an account or places an order.
// usage: node scripts/capture-techshop.mjs <out-dir>
import { chromium } from '@playwright/test';
const out = process.argv[2];
const base = process.env.TECHSHOP_URL ?? 'https://techshophq.vercel.app';
if (!out) {
  console.error('usage: node scripts/capture-techshop.mjs <out-dir>');
  process.exit(1);
}
const PRODUCT = '/product/kestrel-one';
const browser = await chromium.launch();

async function context(viewport, theme) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: theme });
  await ctx.addInitScript((t) => {
    try { localStorage.setItem('ts.theme', t); } catch {}
  }, theme);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  return { ctx, page };
}
async function open(page, path, y = 0) {
  await page.goto(base + path, { waitUntil: 'networkidle', timeout: 60000 });
  // Scroll in steps so content revealed on scroll is showing.
  for (let at = 0; at < y; at += 300) {
    await page.evaluate((to) => window.scrollTo(0, to), Math.min(y, at + 300));
    await page.waitForTimeout(200);
  }
  await page.waitForTimeout(1500);
}
async function save(page, name) {
  await page.screenshot({ path: `${out}/${name}.png` });
  console.log('saved', name);
}

// Storefront, light theme, desktop.
{
  const { ctx, page } = await context({ width: 1440, height: 900 }, 'light');
  await open(page, '/');
  await save(page, 'home-desktop');
  await open(page, '/', 1000);
  await save(page, 'home-rails-desktop');
  await open(page, '/category/audio');
  await save(page, 'listing-desktop');
  await open(page, PRODUCT);
  await save(page, 'product-desktop');

  // The sign-in page, with the way into the read-only admin viewer.
  await open(page, '/login');
  await save(page, 'login-desktop');

  // Search suggestions.
  await open(page, '/');
  await page.fill('#site-search', 'nim');
  await page.waitForTimeout(1500);
  await save(page, 'search-desktop');

  // Compare three products.
  for (const p of [PRODUCT, '/product/kestrel-one-mini', '/product/kestrel-slate-11']) {
    await open(page, p);
    await page.click('.buy [data-compare]');
    await page.waitForTimeout(600);
  }
  await open(page, '/compare');
  await save(page, 'compare-desktop');

  // A guest cart with a promo code.
  for (const p of [PRODUCT, '/product/lumen-view-27-4k']) {
    await open(page, p);
    // A product with options can't be added until one is chosen.
    const option = page.locator('.option:nth-child(2) input').first();
    if (await option.count()) await option.check({ force: true });
    await page.click('[data-add-btn]');
    await page.waitForSelector('#cart-drawer.is-open .line');
    await page.click('#cart-drawer [data-close]');
  }
  await open(page, '/cart');
  await page.fill('#coupon', 'welcome10');
  await page.click('[data-coupon-form] button');
  await page.waitForSelector('.coupon-applied');
  await page.waitForTimeout(800);
  await save(page, 'cart-desktop');

  // The admin area, through the public read-only viewer.
  await open(page, '/login');
  await page.getByText('View the admin area (read-only)').click();
  await page.waitForURL('**/admin**', { timeout: 30000 });
  for (const [name, path] of [
    ['admin-dashboard', '/admin'],
    ['admin-analytics', '/admin/analytics'],
    ['admin-orders', '/admin/orders'],
    ['admin-inventory', '/admin/inventory'],
    ['admin-products', '/admin/products'],
  ]) {
    await open(page, path);
    await page.waitForTimeout(1500);
    await save(page, `${name}-desktop`);
  }
  await ctx.close();
}

// Dark theme.
{
  const { ctx, page } = await context({ width: 1440, height: 900 }, 'dark');
  await open(page, '/');
  await save(page, 'home-dark-desktop');
  await open(page, PRODUCT);
  await save(page, 'product-dark-desktop');
  await ctx.close();
}

// Phone.
{
  const { ctx, page } = await context({ width: 390, height: 844 }, 'light');
  for (const [name, path] of [['home', '/'], ['listing', '/category/audio'], ['product', PRODUCT]]) {
    await open(page, path);
    await save(page, `${name}-mobile`);
  }
  await ctx.close();
}
await browser.close();
