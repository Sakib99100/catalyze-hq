/* Catalyze Ink: export one deck to PDF, every slide in its final state (all steps shown) with the ink on it.
   Run by the Ink helper (toolbar PDF button), or by hand while the helper is running:
     node _shared/ink/tools/export-pdf.js ch03-stoichiometry
   Output: course-5070/<deck>/exports/<deck>-annotated-YYYY-MM-DD.pdf
   Uses the workspace Playwright with the installed Chrome. Pages are 1600x900 pictures of the slides. */
'use strict';
const path = require('path'), fs = require('fs');
const ROOT = path.resolve(__dirname, '../../..');                       /* course-5070 */
const { chromium } = require(path.resolve(ROOT, '../node_modules/playwright'));
const deck = process.argv[2] || '';
if (!/^ch\d{2}-[a-z0-9-]+$/.test(deck) || !fs.existsSync(path.join(ROOT, deck, 'slides', 'index.html'))) { console.error('unknown deck: ' + deck); process.exit(2) }
const outDir = path.join(ROOT, deck, 'exports');
const status = path.join(outDir, '.export-status.json');
const say = o => { fs.mkdirSync(outDir, { recursive: true }); fs.writeFileSync(status, JSON.stringify({ deck, at: Date.now(), ...o })) };

(async () => {
  say({ state: 'running', done: 0, total: 0 });
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    await page.goto(`http://localhost:5071/${deck}/slides/index.html?cink=export`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.CatalyzeInk && CatalyzeInk.ready && CatalyzeInk.helper !== undefined, null, { timeout: 15000 });
    await page.waitForTimeout(1200);                                         /* ink.json loaded */
    await page.evaluate(() => document.fonts.ready);
    /* hide all controls: deck bar, Ink toolbar, "?" markers, help */
    await page.addStyleTag({ content: '#bar,#cinkbar,.cink-q,.cink-pop,.cink-edge,#help,#cinktoast{display:none!important}' });
    const info = () => page.evaluate(() => {
      const ss = [...document.querySelectorAll('#stage .slide')], a = document.querySelector('#stage .slide.active');
      return { i: ss.indexOf(a), n: ss.length, left: a ? a.querySelectorAll('.f:not(.on)').length : 0, key: CatalyzeInk.current };
    });
    const data = await page.evaluate(() => JSON.parse(JSON.stringify(CatalyzeInk.data.slides)));
    const boardsAfter = k => Object.keys(data).filter(x => x.startsWith(k + '+b') && !x.slice(k.length + 2).includes('+') && data[x].items.length).sort();
    const shots = [];
    let st = await info(); const total = st.n;
    const shoot = async () => { await page.waitForTimeout(900); shots.push(await page.screenshot({ type: 'jpeg', quality: 88 })); say({ state: 'running', done: shots.length, total }) };
    const press = async k => { await page.keyboard.press(k); await page.waitForTimeout(110) };
    for (let guard = 0; guard < 3000; guard++) {
      st = await info();
      if (st.left > 0) { await press('ArrowRight'); continue }
      await shoot();
      /* whiteboards Sakib added with B while teaching: recreate them in place */
      let parentKey = st.key;
      for (const bk of boardsAfter(parentKey)) {
        await press('b'); await page.waitForTimeout(300);
        await page.evaluate(k => CatalyzeInk.claimBoard(k), bk);
        await shoot();
        for (const sub of boardsAfter(bk)) { await press('b'); await page.waitForTimeout(300); await page.evaluate(k => CatalyzeInk.claimBoard(k), sub); await shoot() }
      }
      const before = await info();
      await press('ArrowRight'); await page.waitForTimeout(200);
      const after = await info();
      if (after.i === before.i && after.left === before.left) break;          /* last slide */
    }
    /* one PDF, one slide per page */
    const html = `<!doctype html><style>@page{size:1600px 900px;margin:0}html,body{margin:0}img{display:block;width:1600px;height:900px;page-break-after:always}</style>` +
      shots.map(b => `<img src="data:image/jpeg;base64,${b.toString('base64')}">`).join('');
    const pp = await ctx.newPage(); await pp.setContent(html, { waitUntil: 'load' });
    const n = new Date(), day = `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    const file = path.join(outDir, `${deck}-annotated-${day}.pdf`);
    await pp.pdf({ path: file, width: '1600px', height: '900px', printBackground: true, pageRanges: `1-${shots.length}` });
    const jpgDir = (process.argv.find(x => x.startsWith('--jpg=')) || '').slice(6);           /* checking aid: also save the pages as pictures */
    if (jpgDir) { fs.mkdirSync(jpgDir, { recursive: true }); shots.forEach((b, i) => fs.writeFileSync(path.join(jpgDir, `p${String(i + 1).padStart(2, '0')}.jpg`), b)) }
    say({ state: 'done', done: shots.length, total: shots.length, file: path.relative(ROOT, file).replace(/\\/g, '/') });
    console.log('saved ' + file + ' (' + shots.length + ' pages)');
  } catch (e) { say({ state: 'error', error: String(e && e.message || e) }); console.error(e); process.exitCode = 1 }
  finally { await browser.close() }
})();
