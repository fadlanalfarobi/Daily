// Uji: (1) ketuk saat suara pembuka lalu diam -> petunjuk tetap muncul; (2) dua kali salah -> tingkat turun.
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  const page = await ctx.newPage(); const errs=[]; page.on('pageerror', e=>errs.push(e.message));
  await page.goto('http://127.0.0.1:8765/index.html');
  await page.evaluate(() => localStorage.setItem('kebunCeria.v1', JSON.stringify({ tingkat:3 }))); await page.reload();
  const tap = async (el) => { const bb = await el.boundingBox(); await page.touchscreen.tap(bb.x+bb.width/2, bb.y+bb.height/2); };
  await page.waitForSelector('.play', { timeout: 20000 }); await page.waitForTimeout(500); await tap(await page.$('.play'));
  await page.waitForFunction(() => document.querySelector('.visitor'), null, {timeout:8000}); await page.waitForTimeout(3500);
  await tap(await page.$('.visitor')); await page.waitForFunction(() => window.__game.screen === 'hitung');
  await page.waitForTimeout(400);
  const h = await page.evaluate(() => window.__game.hitung);
  await tap((await page.$$('.item.ready'))[0]);           // memotong suara pembuka
  const t0 = Date.now();
  await page.waitForFunction(() => document.querySelector('.item.hint'), null, {timeout:12000});
  console.log('N', h.N, '| petunjuk muncul', ((Date.now()-t0)/1000).toFixed(1), 'dtk setelah ketukan terakhir');
  // salah 1 dan 2: beri 1 saja (kalau N=1 tidak bisa kurang, lewati)
  if (h.N < 2) { console.log('N=1, lewati uji turun'); await b.close(); return; }
  await page.waitForTimeout(500); await tap(await page.$('.animal-big')); await page.waitForTimeout(7000);
  await tap(await page.$('.animal-big')); await page.waitForTimeout(7000);
  const mid = await page.evaluate(() => window.__game.hitung); console.log('setelah 2x kurang:', JSON.stringify(mid));
  for (let i = 1; i < h.N; i++) { await tap((await page.$$('.item.ready:not(.in-basket)'))[0]); await page.waitForTimeout(350); }
  await page.waitForTimeout(1500); await tap(await page.$('.animal-big'));
  await page.waitForFunction(() => window.__game.screen === 'kebun', null, {timeout:20000});
  const st = await page.evaluate(() => window.__game.state());
  console.log('tingkat', st.tingkat, '(harus 2) beruntun', st.beruntun, 'errors', JSON.stringify(errs));
  await b.close();
})();
