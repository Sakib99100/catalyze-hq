/* Make synthetic handwriting for the Catalyze Ink recogniser test.
   Each character is a list of pen strokes drawn in natural writing order and direction
   (a small hand-made "stroke font"), then 5 imaginary writers vary slant, width, size,
   spacing and wobble. Same JSON format as samples.html. A proxy only: the real test is
   Sakib's own writing.      node make-synthetic.js                                        */
const fs = require('fs'), path = require('path');
const HERE = __dirname, OUT = path.join(HERE, 'samples');
const TARGETS = JSON.parse(fs.readFileSync(path.join(HERE, 'targets.json'), 'utf8'));

/* glyph units: cap top y=0, x-height y=5, baseline y=10, descender y=13 */
const L = (...p) => ({ L: p });                        // polyline x0,y0,x1,y1,...
const A = (cx, cy, rx, ry, a0, a1) => ({ A: [cx, cy, rx, ry, a0, a1] });  // arc, degrees, y down
const G = {
  a: [[A(2.5, 7.5, 2.2, 2.5, -30, -370), L(4.7, 5, 4.7, 10)]],
  b: [[L(0.5, 0, 0.5, 10, 0.5, 7.5), A(2.6, 7.5, 2.1, 2.5, 180, 540)]],
  c: [[A(2.6, 7.5, 2.4, 2.5, -40, -320)]],
  d: [[A(2.5, 7.5, 2.2, 2.5, -30, -370), L(4.7, 0, 4.7, 10)]],
  e: [[L(0.3, 7.5, 4.8, 7.5), A(2.55, 7.5, 2.25, 2.5, 0, -315)]],
  f: [[A(3.1, 2, 1.7, 1.8, -20, -180), L(1.4, 10)], [L(0, 5, 3, 5)]],
  g: [[A(2.5, 7.5, 2.2, 2.5, -30, -370), L(4.7, 5, 4.7, 11.2), A(2.6, 11.2, 2.1, 1.8, 0, 160)]],
  h: [[L(0.5, 0, 0.5, 10, 0.5, 7.3), A(2.3, 7.3, 1.8, 2.1, 180, 360), L(4.1, 10)]],
  i: [[L(1, 5, 1, 10)], [L(1, 3, 1.15, 3.2)]],
  l: [[L(1, 0, 1, 10)]],
  m: [[L(0.5, 5, 0.5, 10, 0.5, 7.2), A(1.9, 7.2, 1.4, 2, 180, 360), L(3.3, 10, 3.3, 7.2), A(4.7, 7.2, 1.4, 2, 180, 360), L(6.1, 10)]],
  n: [[L(0.5, 5, 0.5, 10, 0.5, 7.3), A(2.3, 7.3, 1.8, 2.1, 180, 360), L(4.1, 10)]],
  o: [[A(2.5, 7.5, 2.4, 2.5, -90, -450)]],
  p: [[L(0.5, 5, 0.5, 13, 0.5, 7.5), A(2.6, 7.5, 2.1, 2.5, 180, 540)]],
  r: [[L(0.5, 5, 0.5, 10, 0.5, 7.6), A(2.3, 7.4, 1.8, 2.2, 180, 300)]],
  s: [[A(2.5, 6.3, 2, 1.3, -20, -270), A(2.5, 8.8, 2, 1.2, -90, 160)]],
  t: [[L(1.5, 1.5, 1.5, 9), A(2.4, 9, 0.9, 1, 180, 70)], [L(0, 5, 3.3, 5)]],
  u: [[L(0.5, 5, 0.5, 8), A(2.3, 8, 1.8, 2, 180, 0), L(4.1, 5, 4.1, 10)]],
  w: [[L(0, 5, 1.2, 10, 2.5, 6.5, 3.8, 10, 5, 5)]],
  H: [[L(0.5, 0, 0.5, 10)], [L(4.5, 0, 4.5, 10)], [L(0.5, 5, 4.5, 5)]],
  O: [[A(3, 5, 2.8, 5, -90, -450)]],
  C: [[A(3, 5, 2.8, 5, -40, -320)]],
  N: [[L(0.5, 10, 0.5, 0, 4.5, 10, 4.5, 0)]],
  M: [[L(0.5, 10, 0.8, 0, 3, 7, 5.2, 0, 5.5, 10)]],
  F: [[L(0.5, 0, 0.5, 10)], [L(0.5, 0, 4, 0)], [L(0.5, 4.8, 3.2, 4.8)]],
  0: [[A(2.5, 5, 2.3, 5, -90, -450)]],
  2: [[A(2.4, 3, 2.1, 2.4, -160, 20), L(0.3, 10, 4.8, 10)]],
  3: [[A(2.3, 2.6, 2, 2.4, -150, 90), A(2.3, 7.5, 2.3, 2.5, -90, 150)]],
  4: [[L(3.2, 0, 0.2, 7, 5, 7)], [L(3.6, 2.5, 3.6, 10)]],
  7: [[L(0.3, 0, 4.8, 0, 1.8, 10)]],
  '.': [[L(0.5, 9.7, 0.7, 10)]],
  '+': [[L(0, 7, 4, 7)], [L(2, 5, 2, 9)]],
  '=': [[L(0, 6.5, 4, 6.5)], [L(0, 8.5, 4, 8.5)]],
  '→': [[L(0, 7.5, 9, 7.5)], [L(7.5, 6.2, 9, 7.5, 7.5, 8.8)]],
};
const WRITERS = [
  { name: 'neat', slant: -0.08, sx: 1.0, wob: 0.12, gap: 1.3, size: 4.6 },
  { name: 'slanted', slant: -0.22, sx: 0.92, wob: 0.18, gap: 1.0, size: 4.2 },
  { name: 'wide', slant: 0.0, sx: 1.18, wob: 0.15, gap: 1.6, size: 5.0 },
  { name: 'quick', slant: -0.15, sx: 0.88, wob: 0.32, gap: 0.8, size: 3.8 },
  { name: 'small', slant: -0.05, sx: 1.0, wob: 0.22, gap: 1.1, size: 3.2 },
];
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296) }

/* markup -> [{ch, kind}] ; _digits = subscript, ^x = superscript run, -> = arrow */
function chars(markup) {
  const out = []; let i = 0;
  while (i < markup.length) {
    if (markup.startsWith('->', i)) { out.push({ ch: '→', k: 'n' }); i += 2; continue }
    const c = markup[i];
    if (c === '_' || c === '^') { let j = i + 1; while (j < markup.length && /[0-9+-]/.test(markup[j])) out.push({ ch: markup[j++], k: c === '_' ? 'b' : 'p' }); i = j; continue }
    out.push({ ch: c, k: 'n' }); i++;
  }
  return out;
}
function glyphPoints(prims) {
  const pts = [];
  for (const p of prims) {
    if (p.L) { for (let i = 0; i < p.L.length; i += 2) pts.push([p.L[i], p.L[i + 1]]) }
    else { const [cx, cy, rx, ry, a0, a1] = p.A; const n = Math.max(6, Math.round(Math.abs(a1 - a0) / 12));
      for (let i = 0; i <= n; i++) { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]) } }
  }
  return pts;
}
const width = g => Math.max(...g.flatMap(s => glyphPoints(s).map(p => p[0])));

function write(markup, w, seed) {
  const R = rng(seed), strokes = []; let x = 0;
  const ox = 180 + R() * 80, oy = 380 + R() * 120;
  for (const { ch, k } of chars(markup)) {
    if (ch === ' ') { x += 3 * w.sx + w.gap; continue }
    const g = G[ch]; if (!g) throw new Error('no glyph ' + ch);
    const sc = k === 'n' ? 1 : 0.6, dy = k === 'b' ? 3.2 : k === 'p' ? -1.5 : 0;
    const jx = (R() - .5) * .4, jy = (R() - .5) * .5;
    for (const s of g) {
      const P = glyphPoints(s), ph = R() * 6.28, dense = [];
      for (let i = 0; i < P.length; i++) {
        const a = P[i], b = P[i + 1] || a, n = b === a ? 1 : Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * sc * w.size / 2.5));
        for (let t = 0; t < n; t++) dense.push([a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n]);
      }
      const flat = [];
      dense.forEach(([gx, gy], i) => {
        const yy = gy * sc + dy + jy, xx = gx * sc * w.sx + jx;
        const X = ox + (x + xx + w.slant * (yy - 10)) * w.size + w.wob * w.size * Math.sin(i / 5 + ph);
        const Y = oy + yy * w.size + w.wob * w.size * Math.cos(i / 6 + ph);
        flat.push(Math.round(X * 10) / 10, Math.round(Y * 10) / 10);
      });
      strokes.push(flat);
    }
    x += width(g) * sc * w.sx + (k === 'n' ? w.gap : w.gap * 0.5);
  }
  return strokes;
}

fs.mkdirSync(OUT, { recursive: true });
WRITERS.forEach((w, wi) => {
  const data = { writer: 'synthetic-' + w.name, kind: 'synthetic', samples: TARGETS.map((t, ti) => ({ id: t.id, target: t.target, strokes: write(t.markup, w, wi * 1000 + ti) })) };
  fs.writeFileSync(path.join(OUT, `synthetic-${w.name}.json`), JSON.stringify(data));
  console.log('wrote', w.name, data.samples.reduce((a, s) => a + s.strokes.length, 0), 'strokes');
});
