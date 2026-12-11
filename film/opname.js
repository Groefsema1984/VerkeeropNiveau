// Neemt film/<naam>.html op als mp4: node film/opname.js promo uit.mp4 [fps]
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const [naam, uit, fpsArg] = process.argv.slice(2); const fps = Number(fpsArg) || 30;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.join(__dirname, naam.includes('?') ? naam.replace('?', '.html?') : naam + '.html')); await p.evaluate(() => document.fonts.ready); const maat = await p.evaluate(() => window.MAAT); if (maat) await p.setViewportSize({ width: maat[0], height: maat[1] }); await p.waitForTimeout(300);
  const duur = await p.evaluate(() => window.DUUR), n = Math.ceil(duur * fps);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-movflags', '+faststart', uit], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { await p.evaluate(t => zet(t), i / fps); ff.stdin.write(await p.screenshot({ type: 'jpeg', quality: 92 })); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('klaar', n, 'beelden');
})();
