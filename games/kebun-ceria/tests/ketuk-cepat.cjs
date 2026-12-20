// Uji ketukan beruntun, ketuk saat hewan berjalan, dan putar HP di tengah aktivitas.
// Jalankan dari folder keluaran: node <path>/tests/ketuk-cepat.cjs (server di 127.0.0.1:8765)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:390,height:844}, hasTouch:true, isMobile:true });
  const page = await ctx.newPage(); const errs=[]; page.on('pageerror', e=>errs.push(e.message));
  await page.goto('http://127.0.0.1:8765/index.html'); await page.evaluate(() => localStorage.clear()); await page.reload();
  const tap = async (el) => { if (!el) return; const bb = await el.boundingBox(); if (!bb) return; await page.touchscreen.tap(bb.x+bb.width/2, bb.y+bb.height/2); };
  await page.waitForSelector('.play', { timeout: 20000 }); await page.waitForTimeout(500); await tap(await page.$('.play')); await tap(await page.$('.play'));   // dobel ketuk Main
  // ketuk hewan saat masih berjalan masuk
  await page.waitForFunction(() => document.querySelector('.visitor'), null, {timeout:8000}); await page.waitForTimeout(1000); console.log('visitor x saat diketuk', (await (await page.$('.visitor')).boundingBox()).x);
  await tap(await page.$('.visitor')); await tap(await page.$('.visitor'));
  await page.waitForFunction(() => window.__game.screen === 'hitung', null, {timeout:8000}); await page.waitForTimeout(300);
  const h = await page.evaluate(() => window.__game.hitung);
  // spam: ketuk semua benda secepat mungkin, dua kali
  const items = await page.$$('.item');
  for (const it of [...items, ...items]) { const bb = await it.boundingBox(); if (bb) await page.touchscreen.tap(bb.x+bb.width/2, bb.y+bb.height/2); }
  await page.waitForTimeout(200);
  console.log('N', h.N, 'jumlah', items.length, 'isi setelah spam', (await page.evaluate(() => window.__game.hitung)).isi);
  // putar HP di tengah aktivitas
  await page.setViewportSize({ width: 844, height: 390 }); await page.waitForTimeout(600); await page.screenshot({ path: 'spam-miring.png' });
  await page.setViewportSize({ width: 390, height: 844 }); await page.waitForTimeout(600); await page.screenshot({ path: 'spam-tegak.png' });
  if ((await page.evaluate(() => window.__game.hitung)).isi < h.N) { console.log('BELUM PENUH'); }
  await page.waitForFunction(() => window.__game.screen === 'kebun', null, {timeout:20000});
  console.log('kembali ke kebun; mekar =', (await page.evaluate(() => window.__game.state())).mekar, 'errors', JSON.stringify(errs));
  await b.close();
})();
