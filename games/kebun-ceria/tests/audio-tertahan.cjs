// Uji: audio HP/iframe yang tertahan (suspended) tidak boleh membuat game macet. Jalankan: node audio-tertahan.cjs suspended (server di 127.0.0.1:8765).
// Reproduksi: audio di HP/iframe tetap "suspended" (izin audio tidak pernah diberikan).
const { chromium } = require('playwright');
const MODE = process.argv[2] || 'suspended';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  if (MODE === 'suspended') await ctx.addInitScript(() => {
    const C = window.AudioContext;
    window.AudioContext = class extends C { constructor(...a) { super(...a); this.suspend(); } resume() { return Promise.resolve(); } };
  });
  const page = await ctx.newPage(); const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto('http://127.0.0.1:8765/index.html'); await page.evaluate(() => localStorage.clear()); await page.reload();
  const tap = async (el) => { const bb = await el.boundingBox(); await page.touchscreen.tap(bb.x+bb.width/2, bb.y+bb.height/2); };
  await page.waitForSelector('.play', { timeout: 20000 }); await page.waitForTimeout(500); await tap(await page.$('.play'));
  await page.waitForFunction(() => document.querySelector('.visitor'), null, {timeout:15000}); await page.waitForTimeout(3500);
  await tap(await page.$('.visitor')); await page.waitForFunction(() => window.__game.screen === 'hitung');
  await page.waitForTimeout(800);
  const h = await page.evaluate(() => window.__game.hitung);
  for (let i = 0; i < h.N; i++) { await tap((await page.$$('.item.ready:not(.in-basket)'))[0]); await page.waitForTimeout(400); }
  const ok = await page.waitForFunction(() => window.__game.screen === 'kebun', null, {timeout:15000}).then(() => true).catch(() => false);
  const st = await page.evaluate(() => ({ screen: window.__game.screen, hitung: window.__game.hitung, ac: window.__ac }));
  console.log(MODE, '| N', h.N, '| kembali ke kebun:', ok, '|', JSON.stringify(st), '| errors', JSON.stringify(errs));
  await b.close();
})();
