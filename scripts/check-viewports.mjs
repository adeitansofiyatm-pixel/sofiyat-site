// Checks every page on phone, tablet and desktop: screenshots, horizontal overflow, and the phone menu.
// Usage: npm run build, then npm run check  (screenshots land in ./screenshots)
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const PORT = 4173;
const BASE = `http://localhost:${PORT}`;
const pages = ['/', '/work/', '/work/grant/', '/case-studies/lead-scoring/', '/services/', '/case-studies/', '/case-studies/grant/', '/about/', '/contact/'];
const sizes = { phone: { width: 390, height: 844 }, tablet: { width: 820, height: 1180 }, desktop: { width: 1440, height: 900 } };

const server = spawn('npx', ['next', 'start', '-p', String(PORT)], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 4000));
fs.mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
let problems = 0;
try {
  for (const [device, viewport] of Object.entries(sizes)) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: device === 'phone', hasTouch: device !== 'desktop' });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    for (const p of pages) {
      await page.goto(BASE + p, { waitUntil: 'load' });
      const res = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll('body *')].filter((el) => {
          const r = el.getBoundingClientRect();
          const cs = getComputedStyle(el);
          return r.width > 0 && (r.right > vw + 1 || r.left < -1) && cs.position !== 'fixed' && !el.closest('.drawer, .hp, .skip');
        }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`);
        return { overflow: document.documentElement.scrollWidth - vw, wide };
      });
      const name = `${device}${p === '/' ? '-home' : p.replace(/\//g, '-').replace(/-$/, '')}`;
      await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
      const bad = res.overflow > 0 || res.wide.length;
      if (bad) problems++;
      console.log(`${bad ? 'FIX ' : 'ok  '} ${device.padEnd(7)} ${p.padEnd(11)} overflow=${res.overflow}px ${res.wide.join(' ')}`);
    }
    if (device === 'phone') {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      const linksHidden = await page.locator('.nav-links').isHidden();
      await page.click('.menu-btn[aria-controls="mobile-menu"]');
      await page.waitForTimeout(500);
      const box = await page.locator('#mobile-menu').boundingBox();
      const drawerOpen = (await page.locator('#mobile-menu.open').isVisible()) && !!box && box.height >= viewport.height - 2 && box.x >= 0;
      await page.screenshot({ path: 'screenshots/phone-menu-open.png' });
      await page.click('#mobile-menu .drawer-links a[href="/services/"], #mobile-menu .drawer-links a[href="/services"]');
      await page.waitForURL('**/services/**');
      await page.waitForTimeout(500);
      const closed = !(await page.locator('#mobile-menu.open').count());
      const ok = linksHidden && drawerOpen && closed;
      if (!ok) problems++;
      console.log(`${ok ? 'ok  ' : 'FIX '} phone   menu       desktop links hidden=${linksHidden} sidebar opens=${drawerOpen} closes after nav=${closed}`);
    }
    if (errors.length) { problems++; console.log(`FIX  ${device} page errors: ${errors.join(' | ')}`); }
    await ctx.close();
  }
} finally {
  await browser.close();
  server.kill();
}
console.log(problems ? `\n${problems} problem(s) found.` : '\nAll pages pass on phone, tablet and desktop.');
process.exit(problems ? 1 : 0);
