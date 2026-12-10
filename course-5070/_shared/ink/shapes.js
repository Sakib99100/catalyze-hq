/* Catalyze Ink: shape and symbol detection.
   classify(points) looks at ONE stroke; combine(strokes) pairs strokes into arrows, crosses and ⇌.
   Points are [x, y, pressure] in slide pixels (1600x900). Pure geometry, no recogniser needed.
   Works in the browser (self.CatalyzeShapes) and in Node (require). */
(function (root) {
'use strict';
const hyp = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
function pathLen(P) { let L = 0; for (let i = 1; i < P.length; i++) L += hyp(P[i - 1], P[i]); return L }
function bbox(P) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const p of P) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1] }
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, d: Math.hypot(x1 - x0, y1 - y0) };
}
function rdp(P, eps) {
  if (P.length < 3) return P.slice();
  const a = P[0], b = P[P.length - 1], ab = hyp(a, b);
  let iMax = 0, dMax = -1;
  for (let i = 1; i < P.length - 1; i++) {
    const d = ab < 1e-6 ? hyp(P[i], a) : Math.abs((b[0] - a[0]) * (a[1] - P[i][1]) - (a[0] - P[i][0]) * (b[1] - a[1])) / ab;
    if (d > dMax) { dMax = d; iMax = i }
  }
  if (dMax > eps) return rdp(P.slice(0, iMax + 1), eps).slice(0, -1).concat(rdp(P.slice(iMax), eps));
  return [a, b];
}
const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);            /* radians, y down */
const angDiff = (u, v) => { let d = Math.abs(u - v) % (2 * Math.PI); return d > Math.PI ? 2 * Math.PI - d : d };
const deg = r => r * 180 / Math.PI;

/* one stroke -> { type, ... } */
function classify(P) {
  const b = bbox(P), L = pathLen(P), ends = P.length > 1 ? hyp(P[0], P[P.length - 1]) : 0;
  const base = { b, L };
  if (b.d < 7) return { type: 'dot', ...base };
  if (P.length >= 2 && ends / L > 0.95 && L > 12) return { type: 'line', a: P[0], z: P[P.length - 1], ...base };
  const V = rdp(P, Math.max(2.5, 0.07 * b.d));
  /* closed shapes */
  const closed = ends < Math.max(10, 0.22 * b.d) || (ends < 0.35 * b.d && L > 2.6 * b.d);
  if (closed && b.d > 14) {
    const rx = b.w / 2, ry = b.h / 2;
    if (rx > 3 && ry > 3) {
      let dev = 0; for (const p of P) dev += Math.abs(Math.hypot((p[0] - b.cx) / rx, (p[1] - b.cy) / ry) - 1);
      dev /= P.length;
      const Vc = rdp(P, 0.09 * b.d);
      const corners = Vc.length - (hyp(Vc[0], Vc[Vc.length - 1]) < 0.2 * b.d ? 1 : 0);
      if (corners === 3) return { type: 'triangle', v: Vc.slice(0, 3), ...base };
      if (corners === 4 || corners === 5) {
        /* sides roughly horizontal / vertical? */
        let axis = 0; for (let i = 1; i < Vc.length; i++) { const t = Math.abs(deg(ang(Vc[i - 1], Vc[i]))) % 90; if (t < 22 || t > 68) axis++ }
        if (axis >= Vc.length - 2 && dev > 0.1) return { type: 'rect', ...base };
      }
      if (dev < 0.16) return { type: 'ellipse', cx: b.cx, cy: b.cy, rx, ry, ...base };
    }
  }
  if (V.length === 3) {
    const [a, m, z] = V, l1 = hyp(a, m), l2 = hyp(m, z), turn = deg(angDiff(ang(m, a), ang(m, z)));
    /* "V", "<", ">" : an arrow head drawn on its own */
    if (turn > 25 && turn < 125 && l1 / l2 > 0.4 && l1 / l2 < 2.5) {
      /* check mark: short down-stroke then long up-stroke, apex lowest */
      if (l2 / l1 > 1.4 && m[1] > a[1] && m[1] > z[1] && z[1] < a[1] && z[0] > m[0]) return { type: 'check', ...base, head: { apex: m, a, z } };
      return { type: 'head', apex: m, a, z, ...base };
    }
    /* harpoon (half arrow, as in ⇌): long straight part + short barb at the end */
    if (l1 > 2.5 * l2 && turn > 20 && turn < 75) return { type: 'harpoon', a, tip: m, barb: z, ...base };
  }
  /* arrow in ONE stroke: shaft to the tip, then the head, staying near the tip */
  if (V.length >= 4 && V.length <= 6) {
    const shaft = hyp(V[0], V[1]);
    if (shaft > 0.55 * L && V.slice(2).every(p => hyp(p, V[1]) < 0.45 * shaft)) return { type: 'arrow', a: V[0], z: V[1], ...base };
  }
  return { type: 'other', ...base };
}

/* do two segments a-b and c-d cross? */
function crosses(a, b, c, d) {
  const o = (p, q, r) => Math.sign((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]));
  return o(a, b, c) !== o(a, b, d) && o(c, d, a) !== o(c, d, b);
}

/* strokes: [{id, p:[[x,y,pr]...]}] -> list of parts:
   { kind:'arrow', a, z, ids }  { kind:'eq', ids, b }  (⇌)  { kind:'cross', ids, b }  { kind:'check', ids, b }
   { kind:'ellipse'|'rect'|'triangle'|'line', ids, ... }  { kind:'stroke', ids:[id], c } (anything else: text or drawing) */
function combine(strokes) {
  const C = strokes.map(s => ({ s, c: classify(s.p), used: false }));
  const parts = [];
  /* line + separate head = arrow */
  for (const h of C.filter(x => x.c.type === 'head' || x.c.type === 'check')) {
    if (h.used) continue;
    const H = h.c.head || h.c;
    let best = null;
    for (const l of C) {
      if (l.used || l === h || l.c.type !== 'line') continue;
      const len = hyp(l.c.a, l.c.z);
      for (const [tail, tip] of [[l.c.a, l.c.z], [l.c.z, l.c.a]]) {
        const dist = hyp(tip, H.apex);
        if (dist > Math.max(14, 0.3 * len)) continue;
        /* both arms of the head point back along the shaft */
        const back = ang(tip, tail), a1 = angDiff(ang(H.apex, H.a), back), a2 = angDiff(ang(H.apex, H.z), back);
        if (a1 < 1.25 && a2 < 1.25 && hyp(H.apex, H.a) < 0.8 * len + 20) { if (!best || dist < best.dist) best = { l, tail, tip, dist } }
      }
    }
    if (best) { h.used = best.l.used = true; parts.push({ kind: 'arrow', a: best.tail, z: best.tip, ids: [best.l.s.id, h.s.id] }) }
  }
  for (const x of C) if (!x.used && x.c.type === 'arrow') { x.used = true; parts.push({ kind: 'arrow', a: x.c.a, z: x.c.z, ids: [x.s.id] }) }
  /* two harpoons stacked, pointing opposite ways = ⇌ */
  const hp = C.filter(x => !x.used && x.c.type === 'harpoon');
  for (let i = 0; i < hp.length; i++) for (let j = i + 1; j < hp.length; j++) {
    const A = hp[i].c, B = hp[j].c; if (hp[i].used || hp[j].used) continue;
    const dA = Math.sign(A.tip[0] - A.a[0]), dB = Math.sign(B.tip[0] - B.a[0]);
    const ov = Math.min(A.b.x1, B.b.x1) - Math.max(A.b.x0, B.b.x0), w = Math.max(A.b.w, B.b.w);
    if (dA !== dB && ov > 0.5 * w && Math.abs(A.b.cy - B.b.cy) < 0.6 * w) {
      hp[i].used = hp[j].used = true;
      parts.push({ kind: 'eq', ids: [hp[i].s.id, hp[j].s.id], b: bbox(hp[i].s.p.concat(hp[j].s.p)) });
    }
  }
  /* two crossing diagonal lines of similar length = ✗ */
  const ln = C.filter(x => !x.used && x.c.type === 'line');
  for (let i = 0; i < ln.length; i++) for (let j = i + 1; j < ln.length; j++) {
    const A = ln[i].c, B = ln[j].c; if (ln[i].used || ln[j].used) continue;
    const la = hyp(A.a, A.z), lb = hyp(B.a, B.z), ta = Math.abs(deg(ang(A.a, A.z))) % 180, tb = Math.abs(deg(ang(B.a, B.z))) % 180;
    const diag = t => (t > 25 && t < 70) || (t > 110 && t < 155);
    if (la / lb < 1.8 && lb / la < 1.8 && diag(ta) && diag(tb) && crosses(A.a, A.z, B.a, B.z) && angDiff(ang(A.a, A.z) * 2, ang(B.a, B.z) * 2) > 0.9) {
      ln[i].used = ln[j].used = true;
      parts.push({ kind: 'cross', ids: [ln[i].s.id, ln[j].s.id], b: bbox(ln[i].s.p.concat(ln[j].s.p)) });
    }
  }
  for (const x of C) {
    if (x.used) continue;
    const t = x.c.type;
    if (t === 'check') parts.push({ kind: 'check', ids: [x.s.id], b: x.c.b });
    else if (t === 'ellipse') parts.push({ kind: 'ellipse', ids: [x.s.id], cx: x.c.cx, cy: x.c.cy, rx: x.c.rx, ry: x.c.ry, b: x.c.b });
    else if (t === 'rect') parts.push({ kind: 'rect', ids: [x.s.id], b: x.c.b });
    else if (t === 'triangle') parts.push({ kind: 'triangle', ids: [x.s.id], v: x.c.v, b: x.c.b });
    else if (t === 'line') parts.push({ kind: 'line', ids: [x.s.id], a: x.c.a, z: x.c.z, b: x.c.b });
    else parts.push({ kind: 'stroke', ids: [x.s.id], b: x.c.b, t });
  }
  for (const p of parts) if (!p.b) p.b = bbox([p.a, p.z]);
  return parts;
}

const api = { classify, combine, bbox, rdp, pathLen };
if (typeof module === 'object' && module.exports) module.exports = api; else root.CatalyzeShapes = api;
})(typeof self !== 'undefined' ? self : this);
