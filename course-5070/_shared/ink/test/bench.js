/* Catalyze Ink Stage 2 bench: run every recogniser on every sample set and write an accuracy table.
   Needs the Ink helper running (Start Ink Helper.cmd).   node bench.js [samples-file-prefix]   */
const fs = require('fs'), path = require('path');
const chem = require('../chem-pick.js');
const HERE = __dirname, DIR = path.join(HERE, 'samples');
const only = process.argv[2] || '';

const norm = s => chem.normArrows(String(s || '')).replace(/\s+/g, '').replace(/−/g, '-');
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const ENGINES = {
  'Windows (new API)': r => r.winrt?.top,
  'Windows classic, dictionary': r => r.dict?.top,
  'Windows classic, no dictionary': r => r.nodict?.top,
  'Classic + chemistry chooser': r => chem.pick(r).text,
};

(async () => {
  const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json') && f.startsWith(only)).sort();
  const rows = [], stats = {}, times = [];
  for (const f of files) {
    const set = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
    for (const s of set.samples) {
      if (!s.strokes?.length) continue;
      const t0 = Date.now();
      const r = await (await fetch('http://localhost:5071/recognize', { method: 'POST', headers: { 'content-type': 'text/plain' },
        body: JSON.stringify({ strokes: s.strokes, modes: ['dict', 'nodict', 'winrt'] }) })).json();
      times.push({ round: Date.now() - t0, server: r.ms, n: s.strokes.length });
      const row = { writer: set.writer, id: s.id, target: s.target, out: {} };
      for (const [e, fn] of Object.entries(ENGINES)) {
        const got = fn(r) || '', T = norm(s.target), G = norm(got);
        const cer = lev(T, G) / T.length, ok = T === G;
        row.out[e] = { got, ok, cer };
        const k = (stats[e] ||= {}); const kk = (k[s.id] ||= { ok: 0, n: 0, cer: 0 });
        kk.ok += ok; kk.n++; kk.cer += cer;
      }
      row.sure = chem.pick(r).sure;
      rows.push(row);
    }
  }
  const E = Object.keys(ENGINES), ids = [...new Set(rows.map(r => r.id))];
  const tgt = id => rows.find(r => r.id === id).target;
  let md = `# Catalyze Ink: recogniser accuracy (${new Date().toISOString().slice(0, 16).replace('T', ' ')})\n\n`;
  md += `Sample sets: ${files.map(f => f.replace('.json', '')).join(', ')}\n\n`;
  md += `Score = samples read exactly right (spaces ignored) out of ${files.length}; in brackets the share of characters wrong.\n\n`;
  md += `| Sample | ${E.join(' | ')} |\n|---|${E.map(() => '---').join('|')}|\n`;
  for (const id of ids) md += `| ${tgt(id)} | ${E.map(e => { const s = stats[e][id]; return `${s.ok}/${s.n} (${Math.round(100 * s.cer / s.n)}%)` }).join(' | ')} |\n`;
  const tot = e => { let ok = 0, n = 0, c = 0; for (const id of ids) { ok += stats[e][id].ok; n += stats[e][id].n; c += stats[e][id].cer } return `**${ok}/${n}** (${Math.round(100 * c / n)}%)` };
  md += `| **All** | ${E.map(tot).join(' | ')} |\n\n`;
  const noArrow = x => norm(x).replace(/[→=>]/g, '');
  md += `Equation with the arrow position ignored (Stage 3 detects arrows as drawn shapes, not letters): ${E.map(e => `${e}: ${rows.filter(r => r.id === 'equation' && noArrow(r.out[e].got) === noArrow(r.target)).length}/${rows.filter(r => r.id === 'equation').length}`).join(' · ')}\n\n`;
  const avg = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
  md += `Speed: all 3 recognisers together, ${avg(times.map(t => t.server))} ms average on the helper (max ${Math.max(...times.map(t => t.server))} ms), ${avg(times.map(t => t.round))} ms round trip.\n\n`;
  md += `## Every reading\n\n| Writer | Target | ${E.join(' | ')} | Chooser sure? |\n|---|---|${E.map(() => '---').join('|')}|---|\n`;
  for (const r of rows) md += `| ${r.writer} | ${r.target} | ${E.map(e => (r.out[e].ok ? '✅ ' : '') + '`' + r.out[e].got.replace(/\|/g, '\\|') + '`').join(' | ')} | ${r.sure ? 'yes' : 'no → keep ink + ?'} |\n`;
  const out = path.join(HERE, `results-${only || 'all'}.md`);
  fs.writeFileSync(out, md); console.log('wrote', out);
})().catch(e => { console.error(e); process.exit(1) });
