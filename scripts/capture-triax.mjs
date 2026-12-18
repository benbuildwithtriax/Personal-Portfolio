// Captures genuine screenshots of the live Triax website for the case study.
import { chromium } from '@playwright/test';
const out = process.argv[2];
const pages = [
  ['home', '/'], ['about', '/about'], ['products', '/products'],
  ['services', '/services'], ['news', '/news'], ['careers', '/careers'],
];
const browser = await chromium.launch();
async function shoot(viewport, suffix, list, fullHeight) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: 'dark' });
  const page = await ctx.newPage();
  for (const [name, path] of list) {
    await page.goto('https://triax.com.ng' + path, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(3000);
    const opts = { path: `${out}/${name}-${suffix}.png` };
    if (fullHeight) {
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      // scroll through so reveal-on-scroll content is visible
      for (let y = 0; y < Math.min(h, fullHeight); y += 600) { await page.mouse.wheel(0, 600); await page.waitForTimeout(250); }
      await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(800);
      opts.fullPage = true; opts.clip = { x: 0, y: 0, width: viewport.width, height: Math.min(h, fullHeight) };
    }
    await page.screenshot(opts);
    console.log('saved', opts.path);
  }
  await ctx.close();
}
await shoot({ width: 1440, height: 900 }, 'desktop', pages, 0);
await shoot({ width: 1440, height: 900 }, 'desktop-long', [['home', '/']], 4200);
await shoot({ width: 390, height: 844 }, 'mobile', [['home', '/'], ['products', '/products'], ['about', '/about']], 0);
await browser.close();
