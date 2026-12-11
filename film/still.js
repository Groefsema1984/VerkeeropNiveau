const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const err = []; p.on('pageerror', e => err.push(e.message));
  const n = process.argv[2]; await p.goto('file://' + path.join(__dirname, n.includes('?') ? n.replace('?', '.html?') : n + '.html')); await p.evaluate(() => document.fonts.ready); const maat = await p.evaluate(() => window.MAAT); if (maat) await p.setViewportSize({ width: maat[0], height: maat[1] });
  for (const t of process.argv.slice(4)) { await p.evaluate(t => zet(t), +t); await p.screenshot({ path: process.argv[3] + '-' + t + '.png' }); }
  console.log(err); await b.close(); })();
