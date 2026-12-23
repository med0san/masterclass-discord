import { createRequire } from 'module'; const require = createRequire('/home/claude/.npm-global/lib/node_modules/playwright/'); const { chromium } = require('playwright');
export async function open({ w = 1280, h = 720, q = '?auto&nofull' } = {}) {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', proxy: { server: process.env.HTTPS_PROXY }, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows'] });
  const errs = []; const watch = (p, n) => { p.on('pageerror', e => errs.push(n + ' ' + (e.stack || e.message).slice(0, 400))); p.on('console', m => { if (m.type() === 'error') errs.push(n + ' console ' + m.text().slice(0, 300)); }); };
  const cx = await b.newContext({ viewport: { width: w, height: h } }); const tv = await cx.newPage(); watch(tv, 'tv'); await tv.goto('https://maths.zetsu.fr/soiree/tv' + q); await tv.waitForFunction(() => window.__rr && __rr.net.code && __rr.show.phase === 'lobby' && document.querySelector('#go'), null, { timeout: 30000 });
  const code = await tv.evaluate(() => __rr.net.code);
  const phone = async name => { const c = await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 }); const p = await c.newPage(); watch(p, name); await p.goto('https://maths.zetsu.fr/soiree/' + code); await p.waitForSelector('#n', { timeout: 15000 }); await p.fill('#n', name); await p.click('#ok'); return p; };
  return { b, tv, code, phone, errs };
}
