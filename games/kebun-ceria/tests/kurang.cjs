// Uji jalur "masih kurang" di tingkat 3 (server di 127.0.0.1:8765).
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  const page = await ctx.newPage(); const errs=[]; page.on('pageerror', e=>errs.push(e.message));
  await page.goto('http://127.0.0.1:8765/index.html');
  await page.evaluate(() => localStorage.setItem('kebunCeria.v1', JSON.stringify({ tingkat:3 }))); await page.reload();
  const tap = async (el) => { if (!el) return; const bb = await el.boundingBox(); if (bb) await page.touchscreen.tap(bb.x+bb.width/2, bb.y+bb.height/2); };
  await page.waitForSelector('.play', { timeout: 20000 }); await page.waitForTimeout(500); await tap(await page.$('.play'));
  await page.waitForFunction(() => document.querySelector('.visitor'), null, {timeout:8000}); await page.waitForTimeout(3500);
  await tap(await page.$('.visitor')); await page.waitForFunction(() => window.__game.screen === 'hitung'); await page.waitForTimeout(500);
  const h = await page.evaluate(() => window.__game.hitung);
  let items = await page.$$('.item.ready');
  for (let i = 0; i < h.N - 1; i++) { await tap(items[i]); await page.waitForTimeout(300); }
  await page.waitForTimeout(1500); await tap(await page.$('.animal-big')); await page.waitForTimeout(2500);
  const s1 = await page.evaluate(() => window.__game.hitung);
  await page.screenshot({ path: 'kurang.png' });
  console.log('N', h.N, 'setelah beri kurang: isi', s1.isi, 'selesai', s1.selesai);
  await page.waitForFunction(() => document.querySelectorAll('.item.ready:not(.in-basket)').length, null, {timeout:15000});
  items = await page.$$('.item.ready:not(.in-basket)'); await tap(items[0]); await page.waitForTimeout(1500); console.log("sebelum ketuk hewan", JSON.stringify(await page.evaluate(() => window.__game.hitung)));
  await tap(await page.$('.animal-big'));
  await page.waitForFunction(() => window.__game.screen === 'kebun', null, {timeout:20000}).catch(async e => { console.log("GAGAL", JSON.stringify(await page.evaluate(() => window.__game.hitung)), JSON.stringify(errs)); await page.screenshot({path:"kurang-gagal.png"}); process.exit(1); });
  const st = await page.evaluate(() => window.__game.state());
  console.log('selesai setelah ditambah 1; tingkat', st.tingkat, 'beruntun', st.beruntun, 'errors', JSON.stringify(errs));
  await b.close();
})();
