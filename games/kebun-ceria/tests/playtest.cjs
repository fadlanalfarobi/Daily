const { chromium } = require('playwright');
(async () => {
// Pemakaian: python3 -m http.server 8765 --bind 127.0.0.1  (di folder kebun-ceria), lalu
// node tests/playtest.cjs <folder-keluaran> [390x844] [jumlah-putaran]   (SALAH=1 untuk mencoba jalur "kebanyakan")
const out = process.argv[2]; const vp = (process.argv[3] || '390x844').split('x').map(Number);
const fs = require('fs'); fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: vp[0], height: vp[1] }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('requestfailed', r => errors.push('reqfail: ' + r.url()));
const shot = (n) => page.screenshot({ path: `${out}/${n}.png` });
const g = (expr) => page.evaluate(expr);
const tapSel = async (sel) => { const el = typeof sel === 'string' ? await page.$(sel) : sel; const b = await el.boundingBox(); await page.touchscreen.tap(b.x + b.width/2, b.y + b.height/2); };
await page.goto('http://127.0.0.1:8765/index.html');
await page.evaluate(() => localStorage.clear());
await page.reload();
await page.waitForSelector('.play', { timeout: 20000 }); await page.waitForTimeout(800); await shot('01-mulai');
await tapSel('.play');
await page.waitForFunction(() => window.__game.screen === 'kebun', null, { timeout: 20000 });
await page.waitForTimeout(400); await shot('02-kebun');
await page.waitForTimeout(2200); await shot('03-tamu');
const rounds = Number(process.argv[4] || 1);
for (let r = 0; r < rounds; r++) {
  await page.waitForFunction(() => window.__game.screen === 'kebun' && document.querySelector('.visitor'), null, { timeout: 15000 });
  await page.waitForTimeout(1700);
  await tapSel('.visitor');
  await page.waitForFunction(() => window.__game.screen === 'hitung', null, { timeout: 8000 });
  await page.waitForTimeout(600);
  const h = await g(() => window.__game.hitung);
  await shot('h' + String(r+1).padStart(2,'0'));
  const items = await page.$$('.item.ready');
  for (let i = 0; i < h.N; i++) { await tapSel(items[i]); await page.waitForTimeout(250); }
  if (!h.otomatis && process.env.SALAH && !globalThis.salahDone) {
    globalThis.salahDone = true;
    // kurang: beri N-1 dulu (sudah N, kembalikan satu tidak bisa) -> pakai: setelah N, tambah 1 (kebanyakan)
    const more = await page.$$('.item.ready'); await tapSel(more[0]); await page.waitForTimeout(300);
    await shot('salah-kebanyakan-sebelum');
    await tapSel('.animal-big'); await page.waitForTimeout(1500); await shot('salah-kebanyakan');
    console.log('  kebanyakan dicoba', JSON.stringify(await g(() => window.__game.hitung)));
  } else if (!h.otomatis) { await page.waitForTimeout(500); await tapSel('.animal-big'); }
  await page.waitForTimeout(900);
  const after = await g(() => window.__game.hitung);
  await shot('f' + String(r+1).padStart(2,'0'));
  console.log(`round ${r+1}: N=${h.N} T=${h.tingkat} items=${items.length} isi=${after.isi} selesai=${after.selesai}`);
  await page.waitForFunction(() => window.__game.screen === 'kebun', null, { timeout: 15000 });
  await page.waitForTimeout(1600); await shot('k' + String(r+1).padStart(2,'0'));
}
console.log('state', JSON.stringify(await g(() => window.__game.state())));
console.log('errors', JSON.stringify(errors.filter(e => !/404/.test(e))));
await browser.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
