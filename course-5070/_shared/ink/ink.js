/* Catalyze Ink: shared handwriting layer for the course-5070 slide decks.
   Add to a deck with ONE line, just before </body>:
     <script src="../../_shared/ink/ink.js"></script>
   Needs: a #stage element (1600x900, scaled by the deck) holding <section class="slide"> elements,
   the visible one carrying .active, and a deck keydown handler for ArrowLeft / ArrowRight.
   Stage 1: drawing layer, pen + pressure, highlighter, eraser, laser, per-slide memory, autosave.
   Stage 3: handwriting -> neat text in a handwriting font (Windows recogniser via the local helper),
            shapes neatened (lines, arrows, circles, boxes), symbols (→ ⇌ ↑ ↓ Δ ✓ ✗), chemistry formatting.
   Best opened through the helper: http://localhost:5071/  (Start Ink Helper.cmd). */
(() => {
'use strict';
if (window.CatalyzeInk) return;

const VER = '0.3';
const W = 1600, H = 900, DPR = 2;
const COLORS = [
  { n: 'Navy', c: '#002141' }, { n: 'Gold', c: '#E3B55B' }, { n: 'Red', c: '#D64545' },
  { n: 'Black', c: '#111111' }, { n: 'White', c: '#FFFFFF' }];
const SIZES = [2.5, 4, 7];
const DELAYS = [600, 1000, 1500, 2500];
const HL = { c: '#E3B55B', w: 26, a: 0.42 };
/* handwriting fonts: 4 bundled OFL fonts (fonts/), Windows Ink Free, and your own fonts/my-handwriting.ttf */
const FONTS = [
  { k: 'caveat', n: 'Caveat', f: '"Catalyze Caveat"' }, { k: 'patrick', n: 'Patrick Hand', f: '"Catalyze Patrick Hand"' },
  { k: 'kalam', n: 'Kalam', f: '"Catalyze Kalam"' }, { k: 'architects', n: 'Architects Daughter', f: '"Catalyze Architects Daughter"' },
  { k: 'inkfree', n: 'Ink Free (Windows)', f: '"Ink Free"' }, { k: 'mine', n: 'My handwriting', f: '"Catalyze My Hand"' }];
const FALLBACK = '"Ink Free","Segoe Print","Comic Sans MS",cursive';
const fontOf = k => ((FONTS.find(x => x.k === k) || FONTS[4]).f) + ',' + FALLBACK;
const FONT = FALLBACK;
const INTERACTIVE = 'button,input,select,textarea,a[href],label,[data-go],.ctrl,.cink-ui';
const BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^/]*$/, '');
const SAME = location.port === '5071' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const HELPER = SAME ? '' : 'http://localhost:5071';
const READONLY = /[?&]cink=export\b/.test(location.search);              /* the PDF exporter's copy never saves */

const stage = document.getElementById('stage');
if (!stage) { console.warn('Catalyze Ink: no #stage, not loaded'); return; }

const m = decodeURIComponent(location.pathname).replace(/\\/g, '/').match(/(ch\d\d-[^/]+)\/slides\//);
const DECK = m ? m[1] : location.pathname;
const LS_DATA = 'cink:v1:' + DECK, LS_SET = 'cink:settings:v1';

/* ---------- helper libraries (recognition, chemistry, shapes) ---------- */
let libsReady = false;
function loadScript(f) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = BASE + f + '?v=' + VER; s.onload = res; s.onerror = rej; document.head.appendChild(s) }) }
(async () => {
  try { for (const f of ['vocab.js', 'corrections.js', 'chem-pick.js', 'chem-format.js', 'shapes.js']) await loadScript(f); libsReady = true }
  catch (e) { console.warn('Catalyze Ink: could not load the converter files', e) }
})();

/* ---------- settings ---------- */
const bgDark = (() => {
  const c = getComputedStyle(stage).backgroundColor.match(/\d+(\.\d+)?/g);
  if (!c) return false; const [r, g, b] = c.map(Number);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) < 110;
})();
const set = Object.assign({ color: bgDark ? 4 : 0, size: 1, mouseDraws: false, barX: 12, barY: 90, auto: true, delay: 1000, font: 'caveat' },
  safeJSON(localStorage.getItem(LS_SET)) || {});
if (bgDark && set.color === 0) set.color = 4;   /* navy is invisible on the dark Ch1 deck */
function saveSettings() { try { localStorage.setItem(LS_SET, JSON.stringify(set)) } catch (e) {} }
function safeJSON(s) { try { return s ? JSON.parse(s) : null } catch (e) { return null } }

/* ---------- style ---------- */
const css = `
#cink{position:absolute;left:0;top:0;width:${W}px;height:${H}px;z-index:60;pointer-events:none;transition:opacity .35s}
#cink canvas{position:absolute;left:0;top:0;width:${W}px;height:${H}px}
#cink .hl{${bgDark ? '' : 'mix-blend-mode:multiply;'}}
#cink .text{position:absolute;inset:0}
#cink canvas.ghost{transition:opacity .42s ease,filter .42s ease}
#cink canvas.ghost.go{opacity:0;filter:blur(2.5px)}
.cink-t{position:absolute;white-space:nowrap;line-height:1.15;font-family:${FONT};transition:opacity .45s ease,filter .45s ease,transform .45s ease}
.cink-t.new{opacity:0;filter:blur(3px);transform:translateY(3px)}
.cink-t sub{font-size:.62em;vertical-align:-.22em;line-height:0}
.cink-t sup{font-size:.62em;vertical-align:.62em;line-height:0}
.cink-q{position:absolute;width:24px;height:24px;border-radius:50%;border:0;background:#E3B55B;color:#002141;font:800 15px system-ui,sans-serif;display:grid;place-items:center;padding:0;cursor:pointer;pointer-events:auto;box-shadow:0 2px 8px #00214140}
.cink-pop{position:absolute;pointer-events:auto;background:#fff;border:1.5px solid #E3B55B;border-radius:12px;padding:10px 12px;box-shadow:0 8px 24px #00214133;font:600 14px system-ui,sans-serif;color:#002141;z-index:2;white-space:nowrap}
.cink-pop .rd{font-family:${FONT};font-size:28px;font-weight:400;margin:2px 0 8px}
.cink-pop button{font:700 14px system-ui,sans-serif;border:1.5px solid #002141;border-radius:8px;background:#fff;color:#002141;padding:5px 12px;margin-right:6px;cursor:pointer}
.cink-pop button.pri{background:#002141;color:#fff}
body.cink-hidden .cink-q,body.cink-hidden .cink-pop{display:none}
#stage.cink-penhover{cursor:crosshair}
.cink-edge{position:absolute;top:330px;width:64px;height:240px;pointer-events:auto;display:grid;place-items:center;opacity:0;transition:opacity .2s;z-index:61}
.cink-edge.l{left:0}.cink-edge.r{right:0}
.cink-edge:hover{opacity:.45}
.cink-edge svg{width:34px;height:34px;fill:none;stroke:${bgDark ? '#F6F1E7' : '#002141'};stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
body.cink-hidden .cink-edge:hover{opacity:0}
#cinkbar{position:fixed;z-index:110;display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 5px 8px;background:#002141f2;border-radius:14px;box-shadow:0 8px 28px #00214155;opacity:.6;transition:opacity .25s,transform .25s;font-family:system-ui,sans-serif;touch-action:none;user-select:none}
#cinkbar:hover{opacity:1}
#cinkbar.hide,body.cink-hidden #cinkbar{opacity:0;pointer-events:none;transform:translateX(-14px)}
#cinkbar.two{display:grid;grid-template-columns:36px 36px;justify-items:center;column-gap:3px}
#cinkbar.two .grip,#cinkbar.two .sep,#cinkbar.two .dot,#cinkbar.two .lbl{grid-column:1/-1}
#cinkbar .grip{width:28px;height:12px;cursor:grab;display:grid;place-items:center}
#cinkbar .grip::before{content:"";width:18px;height:4px;border-top:2px dotted #F6F1E788;border-bottom:2px dotted #F6F1E788}
#cinkbar button{width:36px;height:34px;border-radius:9px;border:1.5px solid transparent;background:transparent;color:#F6F1E7;cursor:pointer;display:grid;place-items:center;padding:0;font:700 12px system-ui,sans-serif}
#cinkbar button:hover{background:#ffffff1a}
#cinkbar button.on{border-color:#E3B55B;background:#E3B55B26;color:#E3B55B}
#cinkbar button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#cinkbar .aa{font-family:${FONT};font-size:18px;font-weight:400}
#cinkbar .sw{width:18px;height:18px;border-radius:50%;display:block;box-shadow:0 0 0 1.5px #F6F1E755}
#cinkbar .sz{border-radius:50%;background:#F6F1E7;display:block}
#cinkbar .sep{width:24px;height:1px;background:#F6F1E733;margin:3px 0}
#cinkbar .pen.off{opacity:.45}
#cinkbar .dot{width:8px;height:8px;border-radius:50%;background:#888;margin-top:4px}
#cinkbar .dot.file{background:#3bb273}#cinkbar .dot.local{background:#E3B55B}#cinkbar .dot.err{background:#D64545}
#cinkbar .lbl{font-size:9px;color:#F6F1E7aa;letter-spacing:.04em;margin-top:1px}
#cinktoast{position:fixed;left:50%;top:16px;transform:translateX(-50%);background:#002141;color:#F6F1E7;font:600 14px system-ui,sans-serif;padding:8px 16px;border-radius:10px;z-index:130;opacity:0;transition:opacity .25s;pointer-events:none}
#cinktoast.on{opacity:.95}
body.cink-hidden #cinktoast{display:none}`;
const fl = document.createElement('link'); fl.rel = 'stylesheet'; fl.href = BASE + 'fonts/fonts.css'; document.head.appendChild(fl);
const st = document.createElement('style'); st.id = 'cink-style'; st.textContent = css; document.head.appendChild(st);

/* ---------- layer ---------- */
const layer = document.createElement('div'); layer.id = 'cink';
const mkCanvas = (cls, opts, where) => {
  const c = document.createElement('canvas'); c.className = cls; c.width = W * DPR; c.height = H * DPR;
  (where || layer).appendChild(c); const x = c.getContext('2d', opts); x.setTransform(DPR, 0, 0, DPR, 0, 0); return x;
};
const hlx = mkCanvas('hl'), basex = mkCanvas('base');
const textLayer = document.createElement('div'); textLayer.className = 'text'; layer.appendChild(textLayer);
const livex = mkCanvas('live', { desynchronized: true }), laserx = mkCanvas('laser', { desynchronized: true });
stage.appendChild(layer);
const ARROW = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const edgeL = document.createElement('div'); edgeL.className = 'cink-edge l cink-ui'; edgeL.innerHTML = ARROW('M15 5l-7 7 7 7'); edgeL.title = 'Back';
const edgeR = document.createElement('div'); edgeR.className = 'cink-edge r cink-ui'; edgeR.innerHTML = ARROW('M9 5l7 7-7 7'); edgeR.title = 'Next';
stage.append(edgeL, edgeR);

/* ---------- slides and keys ---------- */
const keyOf = new WeakMap(); let initDone = false;
function assignKeys() {
  const ss = [...stage.querySelectorAll('.slide')];
  ss.forEach((s, i) => {
    if (keyOf.has(s)) return;
    if (!initDone) keyOf.set(s, s.id ? '#' + s.id : 's' + i);
    else { /* a board added while teaching (B) */
      let p = i - 1; while (p >= 0 && !keyOf.has(ss[p])) p--;
      keyOf.set(s, (p >= 0 ? keyOf.get(ss[p]) : 'x') + '+b' + Date.now().toString(36));
    }
  });
}
assignKeys(); initDone = true;
const activeSlide = () => stage.querySelector('.slide.active') || stage.querySelector('.slide');
let cur = keyOf.get(activeSlide());

/* ---------- data ---------- */
/* items: stroke {k:'s',id,t:'pen'|'hl',c,w,p:[[x,y,pr]],nc?,held?}  shape {k:'g',id,g,a,c,w}
          text {k:'t',id,html,text,x,y,fs,c,w?,h?}  unsure {k:'q',id,sids,html,text,x,y,fs,c,qx,qy} */
let data = { v: 1, deck: DECK, savedAt: 0, slides: {} };
const undos = {};
let uid = 0; const newId = () => Date.now().toString(36) + (uid++).toString(36);
const slideRec = k => data.slides[k] || (data.slides[k] = { title: titleOf(k), items: [] });
const items = () => slideRec(cur).items;
function titleOf(k) {
  const s = [...stage.querySelectorAll('.slide')].find(x => keyOf.get(x) === k);
  const h = s && s.querySelector('h2,h1,.tag'); return h ? h.textContent.trim().slice(0, 60) : '';
}
function snap(k = cur, conv) {
  const u = undos[k] || (undos[k] = []);
  u.push({ j: JSON.stringify(slideRec(k).items), conv }); if (u.length > 60) u.shift();
}

/* compact storage: stroke points as delta-coded integers (x,y in 1/4 px, pressure in 1/100) */
function pack(d) {
  const out = { v: 1, deck: d.deck, savedAt: d.savedAt, slides: {} };
  for (const [k, s] of Object.entries(d.slides)) {
    if (!s.items.length) continue;
    out.slides[k] = { title: s.title, items: s.items.map(it => {
      if (it.k !== 's') return it;
      const f = []; let px = 0, py = 0, pp = 0;
      for (const [x, y, p] of it.p) { const X = Math.round(x * 4), Y = Math.round(y * 4), P = Math.round(p * 100); f.push(X - px, Y - py, P - pp); px = X; py = Y; pp = P; }
      const o = { k: 's', id: it.id, t: it.t, c: it.c, w: it.w, z: f }; if (it.nc) o.nc = 1; if (it.held) o.held = 1; return o;
    }) };
  }
  return out;
}
function unpack(o) {
  const d = { v: 1, deck: DECK, savedAt: o.savedAt || 0, slides: {} };
  for (const [k, s] of Object.entries(o.slides || {})) {
    d.slides[k] = { title: s.title || '', items: (s.items || []).map(it => {
      if (!it.id) it.id = newId();
      if (it.k !== 's' || !it.z) return it;
      const p = []; let x = 0, y = 0, q = 0;
      for (let i = 0; i < it.z.length; i += 3) { x += it.z[i]; y += it.z[i + 1]; q += it.z[i + 2]; p.push([x / 4, y / 4, q / 100]); }
      const r = { k: 's', id: it.id, t: it.t, c: it.c, w: it.w, p }; if (it.nc) r.nc = 1; if (it.held) r.held = 1; return r;
    }) };
  }
  return d;
}

/* ---------- saving ---------- */
let helperOK = false, tLocal = 0, tFile = 0;
function changed() {
  if (READONLY) return;
  data.savedAt = Date.now();
  clearTimeout(tLocal); tLocal = setTimeout(saveLocal, 400);
  clearTimeout(tFile); tFile = setTimeout(saveFile, 1500);
}
function saveLocal() {
  try { localStorage.setItem(LS_DATA, JSON.stringify(pack(data))); if (!helperOK) setDot('local') }
  catch (e) { setDot('err'); toast('Browser storage full: start the Ink helper to save to file') }
}
async function saveFile(beacon) {
  if (!helperOK && !beacon) return;
  try {
    const r = await fetch(HELPER + '/save?deck=' + encodeURIComponent(DECK),
      { method: 'POST', body: JSON.stringify(pack(data)), headers: { 'content-type': 'text/plain' }, keepalive: !!beacon });
    if (!r.ok) throw new Error(r.status);
    setDot('file');
  } catch (e) { helperOK = false; setDot('local') }
}
async function loadAll() {
  const local = safeJSON(localStorage.getItem(LS_DATA));
  if (local) { data = unpack(local); render() }
  try {
    const r = await fetch(HELPER + '/load?deck=' + encodeURIComponent(DECK), { cache: 'no-store' });
    if (r.ok) {
      helperOK = true;
      const file = safeJSON(await r.text());
      if (file && (file.savedAt || 0) > data.savedAt) { data = unpack(file); render(); saveLocal() }
      else if (data.savedAt && !READONLY) saveFile();
      setDot('file');
    }
  } catch (e) { setDot(local ? 'local' : 'none') }
}
addEventListener('pagehide', () => { if (helperOK && !READONLY) saveFile(true) });

/* ---------- drawing ---------- */
const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
const widthAt = (s, p) => s.w * (0.45 + 1.1 * p);
function styleFor(x, s) { x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = s.c }
/* segment k of a pressure stroke; k = n-1 is the tail */
function drawSeg(x, s, k) {
  const P = s.p, n = P.length;
  x.beginPath();
  if (k === 0) { const b = mid(P[0], P[1]); x.lineWidth = widthAt(s, P[0][2]); x.moveTo(P[0][0], P[0][1]); x.lineTo(b[0], b[1]) }
  else if (k < n - 1) { const a = mid(P[k - 1], P[k]), b = mid(P[k], P[k + 1]); x.lineWidth = widthAt(s, P[k][2]); x.moveTo(a[0], a[1]); x.quadraticCurveTo(P[k][0], P[k][1], b[0], b[1]) }
  else { const a = mid(P[n - 2], P[n - 1]); x.lineWidth = widthAt(s, P[n - 1][2]); x.moveTo(a[0], a[1]); x.lineTo(P[n - 1][0], P[n - 1][1]) }
  x.stroke();
}
function drawStroke(x, s) {
  const P = s.p; if (!P.length) return;
  x.save(); styleFor(x, s);
  if (s.t === 'hl') {
    x.globalAlpha = HL.a; x.lineWidth = s.w; x.lineCap = 'round'; x.beginPath(); x.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) x.lineTo(P[i][0], P[i][1]);
    if (P.length === 1) x.lineTo(P[0][0] + .1, P[0][1]);
    x.stroke();
  } else if (P.length === 1) { x.beginPath(); x.arc(P[0][0], P[0][1], widthAt(s, P[0][2]) / 2, 0, 6.2832); x.fill() }
  else for (let k = 0; k < P.length; k++) drawSeg(x, s, k);
  x.restore();
}
/* neat shapes */
function shapePts(g) {
  const a = g.a;
  if (g.g === 'line' || g.g === 'arrow') return [[a[0], a[1]], [a[2], a[3]]];
  if (g.g === 'rect') return [[a[0], a[1]], [a[0] + a[2], a[1]], [a[0] + a[2], a[1] + a[3]], [a[0], a[1] + a[3]], [a[0], a[1]]];
  if (g.g === 'tri') return [[a[0], a[1]], [a[2], a[3]], [a[4], a[5]], [a[0], a[1]]];
  if (g.g === 'ellipse') { const p = []; for (let i = 0; i <= 48; i++) { const t = i / 48 * 6.2832; p.push([a[0] + a[2] * Math.cos(t), a[1] + a[3] * Math.sin(t)]) } return p }
  return [];
}
function drawShape(x, g) {
  x.save(); x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = g.c; x.lineWidth = g.w * 1.05;
  const P = shapePts(g); x.beginPath(); x.moveTo(P[0][0], P[0][1]); for (const p of P.slice(1)) x.lineTo(p[0], p[1]); x.stroke();
  if (g.g === 'arrow') {
    const [x0, y0, x1, y1] = g.a, ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), hl = Math.max(10, Math.min(24, L * 0.22));
    x.beginPath(); x.moveTo(x1 - hl * Math.cos(ang - 0.45), y1 - hl * Math.sin(ang - 0.45)); x.lineTo(x1, y1); x.lineTo(x1 - hl * Math.cos(ang + 0.45), y1 - hl * Math.sin(ang + 0.45)); x.stroke();
  }
  x.restore();
}
function clearCtx(x) { x.clearRect(0, 0, W, H) }
function render(newIds) {
  clearCtx(hlx); clearCtx(basex);
  const its = items(), alive = new Set(its.filter(i => i.k === 's').map(i => i.id));
  /* drop "?" markers whose ink was erased */
  slideRec(cur).items = its.filter(i => i.k !== 'q' || i.sids.some(id => alive.has(id)));
  for (const it of items()) {
    if (it.k === 's') drawStroke(it.t === 'hl' ? hlx : basex, it);
    else if (it.k === 'g') drawShape(basex, it);
  }
  renderText(newIds);
}
function renderText(newIds) {
  closePop(); textLayer.textContent = '';
  for (const it of items()) {
    if (it.k === 't') {
      const d = document.createElement('div'); d.className = 'cink-t'; d.dataset.id = it.id; d.innerHTML = it.html;
      Object.assign(d.style, { left: it.x + 'px', top: it.y + 'px', fontSize: it.fs + 'px', color: it.c, fontFamily: fontOf(it.f || 'inkfree') });
      if (newIds && newIds.has(it.id)) d.classList.add('new');
      textLayer.appendChild(d);
      if (!it.w) { it.w = d.offsetWidth; it.h = d.offsetHeight }
    } else if (it.k === 'q') {
      const b = document.createElement('button'); b.className = 'cink-q cink-ui'; b.textContent = '?'; b.title = 'Not sure what this says: tap';
      Object.assign(b.style, { left: it.qx + 'px', top: it.qy + 'px' });
      b.addEventListener('click', e => { e.stopPropagation(); openPop(it, b) });
      textLayer.appendChild(b);
    }
  }
  if (newIds && newIds.size) requestAnimationFrame(() => requestAnimationFrame(() => textLayer.querySelectorAll('.cink-t.new').forEach(d => d.classList.remove('new'))));
}
/* the converted ink fades out while the text fades in */
function ghost(strokes) {
  if (!strokes.length) return;
  const g = mkCanvas('ghost', null); layer.insertBefore(g.canvas, textLayer);
  for (const s of strokes) drawStroke(g, s);
  requestAnimationFrame(() => requestAnimationFrame(() => g.canvas.classList.add('go')));
  setTimeout(() => g.canvas.remove(), 600);
}

/* ---------- "?" popover ---------- */
let pop = null;
function closePop() { if (pop) { pop.remove(); pop = null } }
function openPop(q, btn) {
  closePop();
  pop = document.createElement('div'); pop.className = 'cink-pop cink-ui';
  pop.innerHTML = `<div>I read:</div><div class="rd">${q.html || '(nothing)'}</div><button class="pri" data-a="use">Use it</button><button data-a="keep">Keep ink</button>`;
  Object.assign(pop.style, { left: Math.min(W - 260, q.qx) + 'px', top: (q.qy + 30) + 'px' });
  pop.addEventListener('click', e => {
    const a = e.target.closest('button')?.dataset.a; if (!a) return; e.stopPropagation();
    const rec = slideRec(cur);
    snap(cur, a === 'use' ? q.sids : null);
    if (a === 'use') {
      const gone = rec.items.filter(i => q.sids.includes(i.id));
      rec.items = rec.items.filter(i => i !== q && !q.sids.includes(i.id));
      const t = { k: 't', id: newId(), html: q.html, text: q.text, x: q.x, y: q.y, fs: q.fs, c: q.c, f: q.f };
      rec.items.push(t); ghost(gone); render(new Set([t.id]));
    } else {
      for (const i of rec.items) if (q.sids.includes(i.id)) i.nc = 1;
      rec.items = rec.items.filter(i => i !== q); render();
    }
    changed();
  });
  textLayer.appendChild(pop);
}

/* ---------- state ---------- */
let tool = 'pen', inkOn = true, live = null, liveDrawn = 0, erasing = false, erSnap = false, laserPts = [], laserRAF = 0;
let pend = new Set(), convTimer = 0, spaceAt = 0, spaceUsed = false, holding = false;

function pt(e) {
  const r = stage.getBoundingClientRect();
  const raw = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5;
  return [Math.round((e.clientX - r.left) / r.width * W * 10) / 10, Math.round((e.clientY - r.top) / r.height * H * 10) / 10, raw];
}
function addPoint(p) {
  const P = live.p, last = P[P.length - 1];
  if (last) { if (Math.abs(p[0] - last[0]) < 0.6 && Math.abs(p[1] - last[1]) < 0.6) return; p[2] = last[2] * 0.6 + p[2] * 0.4 }
  p[2] = Math.round(p[2] * 100) / 100; P.push(p);
}
function drawLive() {
  if (!live) return;
  if (live.t === 'hl') { clearCtx(livex); drawStroke(livex, live); return }
  livex.save(); styleFor(livex, live);
  const n = live.p.length;
  if (n === 1 && liveDrawn === 0) { livex.beginPath(); livex.arc(live.p[0][0], live.p[0][1], widthAt(live, live.p[0][2]) / 2, 0, 6.2832); livex.fill() }
  while (liveDrawn < n - 1) { drawSeg(livex, live, liveDrawn); liveDrawn++ }
  livex.restore();
}
function commitLive() {
  if (!live) return;
  clearCtx(livex);
  drawStroke(live.t === 'hl' ? hlx : basex, live);
  if (live.t === 'pen') { if (holding) { live.nc = 1; live.held = 1; spaceUsed = true } else pend.add(live.id) }
  live = null; liveDrawn = 0; changed(); schedule();
}
function hitStrokeLike(P, p, R) {
  return P.some((q, i) => {
    if (Math.hypot(q[0] - p[0], q[1] - p[1]) < R) return true;
    const a = P[i - 1]; if (!a) return false;
    const dx = q[0] - a[0], dy = q[1] - a[1], L = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L));
    return Math.hypot(a[0] + t * dx - p[0], a[1] + t * dy - p[1]) < R;
  });
}
function eraseAt(p) {
  const S = items(), r = 14;
  const hit = it => {
    if (it.k === 's') return hitStrokeLike(it.p, p, r + (it.t === 'hl' ? it.w / 2 : it.w));
    if (it.k === 'g') return hitStrokeLike(shapePts(it), p, r + it.w);
    if (it.k === 't') return p[0] > it.x - 6 && p[0] < it.x + (it.w || 40) + 6 && p[1] > it.y - 4 && p[1] < it.y + (it.h || it.fs) + 4;
    return false;
  };
  const keep = S.filter(it => !hit(it));
  if (keep.length !== S.length) { if (!erSnap) { snap(); erSnap = true } slideRec(cur).items = keep; render(); changed() }
}

/* ---------- pointer ---------- */
function wantsInk(e) {
  if (!inkOn) return false;
  if (e.pointerType === 'pen') return true;
  return e.pointerType === 'mouse' && set.mouseDraws;
}
stage.addEventListener('pointerdown', e => {
  if (e.target.closest('.cink-edge')) {
    e.preventDefault(); e.stopPropagation(); nav(e.target.closest('.cink-edge') === edgeR ? 1 : -1); return;
  }
  if (pop && !e.target.closest('.cink-pop')) closePop();
  const eraserTip = e.pointerType === 'pen' && (e.button === 5 || (e.buttons & 32));
  if (tool === 'laser' && !eraserTip) return;
  if (!(wantsInk(e) || eraserTip) || e.target.closest(INTERACTIVE)) return;
  if (e.button !== 0 && !eraserTip) return;
  e.preventDefault(); e.stopPropagation();
  clearTimeout(convTimer);
  try { stage.setPointerCapture(e.pointerId) } catch (er) {}
  if (eraserTip || tool === 'eraser') { erasing = true; erSnap = false; eraseAt(pt(e)); return }
  snap();
  live = tool === 'hl' ? { k: 's', id: newId(), t: 'hl', c: HL.c, w: HL.w, p: [] } : { k: 's', id: newId(), t: 'pen', c: COLORS[set.color].c, w: SIZES[set.size], p: [] };
  liveDrawn = 0; slideRec(cur).items.push(live); addPoint(pt(e)); drawLive();
}, true);
stage.addEventListener('pointermove', e => {
  stage.classList.toggle('cink-penhover', e.pointerType === 'pen' && inkOn && tool !== 'laser');
  if (tool === 'laser') { laserPts.push([...pt(e), performance.now()]); if (!laserRAF) laserRAF = requestAnimationFrame(drawLaser); return }
  if (!live && !erasing) return;
  e.preventDefault(); e.stopPropagation();
  const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
  if (erasing) { for (const ev of evs) eraseAt(pt(ev)); return }
  for (const ev of (evs.length ? evs : [e])) addPoint(pt(ev));
  drawLive();
}, true);
function endPointer(e) {
  if (live) { e.stopPropagation(); commitLive() }
  if (erasing) { erasing = false; e.stopPropagation() }
}
stage.addEventListener('pointerup', endPointer, true);
stage.addEventListener('pointercancel', endPointer, true);
stage.addEventListener('pointerleave', () => { stage.classList.remove('cink-penhover') });

function drawLaser(t) {
  laserRAF = 0; clearCtx(laserx);
  laserPts = laserPts.filter(p => t - p[3] < 350); if (!laserPts.length) return;
  const x = laserx; x.lineCap = 'round';
  for (let i = 1; i < laserPts.length; i++) {
    const a = laserPts[i - 1], b = laserPts[i], k = 1 - (t - b[3]) / 350;
    x.strokeStyle = `rgba(214,69,69,${k * .7})`; x.lineWidth = 10 * k; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0], b[1]); x.stroke();
  }
  const h = laserPts[laserPts.length - 1];
  x.fillStyle = 'rgba(214,69,69,.3)'; x.beginPath(); x.arc(h[0], h[1], 18, 0, 6.2832); x.fill();
  x.fillStyle = '#D64545'; x.beginPath(); x.arc(h[0], h[1], 8, 0, 6.2832); x.fill();
  laserRAF = requestAnimationFrame(drawLaser);
}

/* ================= ink -> text ================= */
function schedule() { clearTimeout(convTimer); if (set.auto && pend.size && !holding) convTimer = setTimeout(() => convert(cur, false), set.delay) }

/* font metrics for placing text where the ink was */
const mc = document.createElement('canvas').getContext('2d');
const metricsOf = {};
function fontMetrics(k) {
  if (metricsOf[k]) return metricsOf[k];
  mc.font = `100px ${fontOf(k)}`;
  const H_ = mc.measureText('H'), Hg = mc.measureText('Hg');
  return metricsOf[k] = { cap: (H_.actualBoundingBoxAscent || 70) / 100, asc: (Hg.fontBoundingBoxAscent || 90) / 100, desc: (Hg.fontBoundingBoxDescent || 25) / 100 };
}
const pct = (a, q) => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(q * s.length))] : 0 };
const majority = arr => { const c = {}; let b = arr[0]; for (const v of arr) { c[v] = (c[v] || 0) + 1; if (c[v] > c[b]) b = v } return b };

async function recognise(strokes) {
  const body = JSON.stringify({ strokes: strokes.map(s => s.p.flatMap(q => [q[0], q[1]])), modes: ['dict', 'nodict'] });
  const r = await fetch(HELPER + '/recognize', { method: 'POST', headers: { 'content-type': 'text/plain' }, body });
  if (!r.ok) throw new Error('helper ' + r.status);
  return CatalyzeChemPick.pick(await r.json());
}

/* text placement from the ink of one line */
function placeText(strokes, html, text, c) {
  const fk = set.font, M = fontMetrics(fk);
  const bs = strokes.map(s => CatalyzeShapes.bbox(s.p));
  /* letter height = the tall letters (capitals, l, d, h), not subscripts, charges or dots */
  const capH = Math.max(10, pct(bs.map(b => b.h), 0.9));
  const base = pct(bs.filter(b => b.h >= 0.5 * capH).map(b => b.y1), 0.4) || Math.max(...bs.map(b => b.y1));
  const x0 = Math.min(...bs.map(b => b.x0)), x1 = Math.max(...bs.map(b => b.x1));
  let fs = Math.max(14, Math.min(200, capH / M.cap));
  const top = f => base - (f * 1.15 - f * (M.asc + M.desc)) / 2 - f * M.asc;
  /* keep the text about as wide as the ink */
  const probe = document.createElement('div'); probe.className = 'cink-t'; probe.style.cssText = `visibility:hidden;font-size:${fs}px;font-family:${fontOf(fk)}`;
  probe.innerHTML = html; textLayer.appendChild(probe); const wText = probe.offsetWidth, wInk = x1 - x0; probe.remove();
  if (wInk > 40 && wText > 1.4 * wInk) fs = Math.max(14, fs * 1.25 * wInk / wText);
  return { x: Math.round(x0), y: Math.round(top(fs)), fs: Math.round(fs * 10) / 10, c, html, text, x1, f: fk };
}

/* group strokes into text lines + shapes + symbols, recognise, and return a plan */
async function buildPlan(strokes) {
  const S = CatalyzeShapes, byId = new Map(strokes.map(s => [s.id, s]));
  const parts = S.combine(strokes.map(s => ({ id: s.id, p: s.p })));
  const plain = parts.filter(p => p.kind === 'stroke' && p.t !== 'dot');
  /* typical letter height: from this writing, but never bigger than real board writing (a drawing is not a letter) */
  const h = plain.length ? Math.max(12, Math.min(80, pct(plain.map(p => p.b.h), 0.6))) : 40;
  const size = p => Math.max(p.b.w, p.b.h);
  const ops = [], textParts = [], inline = [];
  for (const p of parts) {
    const small = size(p) <= 1.9 * h;
    if (p.kind === 'arrow') {
      const dx = p.z[0] - p.a[0], dy = p.z[1] - p.a[1];
      if (Math.abs(dy) < 0.4 * Math.abs(dx)) inline.push({ ...p, sym: dx > 0 ? '→' : '←', horiz: true });
      else if (Math.abs(dx) < 0.4 * Math.abs(dy) && size(p) <= 3.2 * h) inline.push({ ...p, sym: dy < 0 ? '↑' : '↓' });
      else ops.push({ type: 'shape', ids: p.ids, g: 'arrow', a: [p.a[0], p.a[1], p.z[0], p.z[1]] });
    }
    else if (p.kind === 'eq') inline.push({ ...p, sym: '⇌', horiz: true });
    else if (p.kind === 'triangle' && small) inline.push({ ...p, sym: 'Δ' });
    else if ((p.kind === 'check' || p.kind === 'cross') && !small) inline.push({ ...p, sym: p.kind === 'check' ? '✓' : '✗', lone: true });
    else if (p.kind === 'stroke' && !small && p.t !== 'dot') ops.push({ type: 'keep', ids: p.ids });                       /* drawing */
    else if (p.kind === 'ellipse' && !small) ops.push({ type: 'shape', ids: p.ids, g: 'ellipse', a: [p.cx, p.cy, p.rx, p.ry] });
    else if (p.kind === 'rect' && !small) ops.push({ type: 'shape', ids: p.ids, g: 'rect', a: [p.b.x0, p.b.y0, p.b.w, p.b.h] });
    else if (p.kind === 'triangle') ops.push({ type: 'shape', ids: p.ids, g: 'tri', a: p.v.flatMap(v => [v[0], v[1]]) });
    else if (p.kind === 'line' && size(p) > 2.6 * h && size(p) > 50) ops.push({ type: 'shape', ids: p.ids, g: 'line', a: [p.a[0], p.a[1], p.z[0], p.z[1]] });
    else textParts.push(p);                                                       /* letters, digits, + = - . and small marks */
  }
  /* cluster text parts AND inline symbols into lines, left to right, so a symbol links the text on both sides */
  const lines = [];
  const all = textParts.concat(inline.map(s => ({ ...s, isSym: true }))).sort((a, b) => a.b.x0 - b.b.x0);
  for (const p of all) {
    let best = null;
    for (const L of lines) {
      const tol = p.isSym ? 0.7 * h : 0.45 * h;
      const gap = p.b.x0 - L.x1;
      if (p.b.cy > L.y0 - tol && p.b.cy < L.y1 + tol && gap < (p.isSym || L.lastSym ? 4 : 3.5) * h) { if (!best || gap < best.gap) best = { L, gap } }
    }
    const tallish = !p.isSym && p.b.h > 0.4 * h;
    if (best) {
      const L = best.L; L.parts.push(p); L.x1 = Math.max(L.x1, p.b.x1); L.lastSym = !!p.isSym;
      if (tallish) { if (!L.hasText) { L.y0 = p.b.y0; L.y1 = p.b.y1 } else { L.y0 = Math.min(L.y0, p.b.y0); L.y1 = Math.max(L.y1, p.b.y1) } L.hasText = true }
    } else lines.push({ parts: [p], x0: p.b.x0, x1: p.b.x1, lastSym: !!p.isSym, hasText: tallish,
      y0: tallish ? p.b.y0 : p.b.cy - h / 2, y1: tallish ? p.b.y1 : p.b.cy + h / 2 });
  }
  for (let i = lines.length - 1; i >= 0; i--) {
    const L = lines[i];
    if (L.parts.every(p => p.isSym)) {
      L.symOnly = true;
      /* a lone horizontal arrow is a drawing arrow, not a symbol */
      if (L.parts.length === 1 && L.parts[0].horiz && L.parts[0].sym !== '⇌') { const s = L.parts[0]; ops.push({ type: 'shape', ids: s.ids, g: 'arrow', a: [s.a[0], s.a[1], s.z[0], s.z[1]] }); lines.splice(i, 1) }
    }
  }
  /* recognise each line: text runs between symbols are read separately */
  for (const L of lines) {
    L.parts.sort((a, b) => a.b.x0 - b.b.x0);
    const runs = []; let run = null;
    for (const p of L.parts) {
      if (p.isSym) { run = null; runs.push({ sym: p.sym, ids: p.ids }) }
      else { if (!run) runs.push(run = { ids: [] }); run.ids.push(...p.ids) }
    }
    const tokens = [], ids = [];
    let sure = true, minScore = 9;
    for (const r of runs) {
      ids.push(...r.ids);
      if (r.sym) { tokens.push(r.sym); continue }
      const res = await recognise(r.ids.map(id => byId.get(id)));
      tokens.push(...res.tokens); sure = sure && res.sure; minScore = Math.min(minScore, res.score);
    }
    const strokesL = ids.map(id => byId.get(id));
    const c = majority(strokesL.map(s => s.c));
    const f = CatalyzeChemFormat.format(tokens);
    if (!tokens.length) { ops.push({ type: 'keep', ids }); continue }
    const place = placeText(L.symOnly ? strokesL.concat([{ p: [[L.x0, L.y1 - h, 0], [L.x0, L.y1, 0]] }]) : strokesL, f.html, f.text, c);
    if (sure) ops.push({ type: 'text', ids, ...place });
    else if (minScore >= 0.55) ops.push({ type: 'q', ids, ...place });            /* looks like writing, but not sure */
    else ops.push({ type: 'keep', ids });                                         /* probably a drawing: leave it */
  }
  return ops;
}

let busy = Promise.resolve();
function convert(key, manual) {
  clearTimeout(convTimer);
  const rec = slideRec(key);
  let ids = key === cur ? [...pend] : [];
  if (key === cur) pend.clear();
  if (manual) for (const i of rec.items) if (i.k === 's' && i.held) { ids.push(i.id); delete i.held; delete i.nc }
  const strokes = rec.items.filter(i => i.k === 's' && i.t === 'pen' && !i.nc && ids.includes(i.id));
  if (!strokes.length) return;
  if (!libsReady) { toast('Converter is still loading'); return }
  busy = busy.then(async () => {
    const t0 = performance.now();
    let ops;
    if (!(await fontReady(set.font))) { set.font = 'inkfree'; ui() }     /* never measure a font that is not loaded */
    try { ops = await buildPlan(strokes) }
    catch (e) { helperOK = false; toast('Cannot reach the Ink helper: start it to convert writing'); setDot('local'); return }
    const alive = new Set(rec.items.map(i => i.id));
    ops = ops.filter(o => o.ids.every(id => alive.has(id)));
    const conv = ops.filter(o => o.type !== 'keep');
    if (!conv.length) return;
    snap(key, conv.filter(o => o.type !== 'q').flatMap(o => o.ids));
    const gone = [], fresh = new Set();
    for (const o of conv) {
      const strokesO = rec.items.filter(i => o.ids.includes(i.id));
      const c = majority(strokesO.map(s => s.c)), w = strokesO.reduce((a, s) => a + s.w, 0) / strokesO.length;
      if (o.type === 'q') {
        rec.items.push({ k: 'q', id: newId(), sids: o.ids, html: o.html, text: o.text, x: o.x, y: o.y, fs: o.fs, c: o.c, f: o.f,
          qx: Math.min(W - 30, o.x1 + 6), qy: Math.max(4, o.y - 6) });
        for (const s of strokesO) s.nc = 1;
        continue;
      }
      gone.push(...strokesO);
      rec.items = rec.items.filter(i => !o.ids.includes(i.id));
      const it = o.type === 'text'
        ? { k: 't', id: newId(), html: o.html, text: o.text, x: o.x, y: o.y, fs: o.fs, c: o.c, f: o.f }
        : { k: 'g', id: newId(), g: o.g, a: o.a.map(v => Math.round(v * 10) / 10), c, w };
      rec.items.push(it); fresh.add(it.id);
    }
    if (key === cur) { ghost(gone); render(fresh) }
    changed();
    window.CatalyzeInk.lastMs = Math.round(performance.now() - t0);
  });
  return busy;
}

/* ---------- slide change ---------- */
function onSlideChange() {
  const k = keyOf.get(activeSlide());
  if (!k || k === cur) return;
  if (live) commitLive();
  const old = cur; if (pend.size) convert(old, false);
  erasing = false; cur = k; pend = new Set(); closePop();
  layer.style.transition = 'none'; layer.style.opacity = '0'; render();
  requestAnimationFrame(() => { layer.style.transition = ''; layer.style.opacity = '1' });
}
let pendObs = false;
new MutationObserver(muts => {
  if (muts.some(m => m.type === 'childList' && m.target === stage)) assignKeys();
  if (!pendObs) { pendObs = true; queueMicrotask(() => { pendObs = false; onSlideChange() }) }
}).observe(stage, { childList: true, subtree: false, attributes: true, attributeFilter: ['class'], attributeOldValue: false });
/* class changes on the slides themselves (subtree) without watching our own layer */
new MutationObserver(() => { if (!pendObs) { pendObs = true; queueMicrotask(() => { pendObs = false; onSlideChange() }) } })
  .observe(stage, { subtree: true, attributes: true, attributeFilter: ['class'] });

function nav(dir) {
  document.dispatchEvent(new KeyboardEvent('keydown', { key: dir > 0 ? 'ArrowRight' : 'ArrowLeft', bubbles: true, cancelable: true }));
}

/* ---------- actions ---------- */
function setTool(t) { tool = t; if (t !== 'laser') { laserPts = []; clearCtx(laserx) } inkOn = true; ui() }
function togglePen() { inkOn = !inkOn; if (inkOn && tool === 'laser') tool = 'pen'; ui(); toast(inkOn ? 'Pen on' : 'Pen off: the pen clicks like a mouse') }
function setColor(i) { set.color = i; if (tool !== 'pen') tool = 'pen'; inkOn = true; saveSettings(); ui() }
function setSize(i) { set.size = Math.max(0, Math.min(2, i)); saveSettings(); ui() }
function undo() {
  const u = undos[cur]; if (!u || !u.length) return;
  const e = u.pop(); slideRec(cur).items = JSON.parse(e.j);
  if (e.conv) for (const i of slideRec(cur).items) if (e.conv.includes(i.id)) i.nc = 1;   /* back to ink, and stays ink */
  pend = new Set([...pend].filter(id => items().some(i => i.id === id)));
  render(); changed();
}
function clearSlide() { if (!items().length) return; snap(); slideRec(cur).items = []; pend.clear(); render(); changed(); toast('Slide cleared (Ctrl+Z brings it back)') }
function toggleBar() { document.body.classList.toggle('cink-hidden') }
function toggleMouse() { set.mouseDraws = !set.mouseDraws; saveSettings(); ui(); toast(set.mouseDraws ? 'Mouse draws too' : 'Only the pen draws; the mouse controls the slides') }
function toggleAuto() { set.auto = !set.auto; saveSettings(); ui(); toast(set.auto ? 'Writing turns into text' : 'Writing stays as ink (C converts)'); schedule() }
async function fontReady(k) {
  if (k === 'inkfree') return true;                                   /* a Windows font: always there */
  try { const r = await document.fonts.load('40px ' + (FONTS.find(x => x.k === k) || FONTS[4]).f); return r.length > 0 } catch (e) { return false }
}
async function cycleFont() {
  let i = FONTS.findIndex(x => x.k === set.font);
  for (let n = 0; n < FONTS.length; n++) {
    i = (i + 1) % FONTS.length; const F = FONTS[i];
    if (await fontReady(F.k)) { set.font = F.k; saveSettings(); ui(); toast('New writing: ' + F.n); return }
    if (F.k === 'mine') toast('No custom font yet: save it as _shared/ink/fonts/my-handwriting.ttf');
  }
}
/* PDF of the whole lesson: every slide in its final state with the ink (made by the helper) */
let exporting = false;
async function exportPdf() {
  if (exporting) { toast('PDF export is already running'); return }
  if (!SAME) { toast('To export, open the slides through the Ink helper: http://localhost:5071/'); return }
  if (pend.size) await convert(cur, false);
  clearTimeout(tFile); await saveFile();
  if (!helperOK) { toast('Start the Ink helper to export'); return }
  const t0 = Date.now(); exporting = true;
  try {
    const r = await fetch('/export?deck=' + encodeURIComponent(DECK), { method: 'POST' });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.status);
    toast('Making the PDF…');
    for (let i = 0; i < 600; i++) {
      await new Promise(res => setTimeout(res, 1500));
      const s = await (await fetch('/export-status?deck=' + encodeURIComponent(DECK), { cache: 'no-store' })).json();
      if (!s.at || s.at < t0 - 1000) continue;
      if (s.state === 'running') { if (s.total) toast(`Making the PDF… ${s.done} / ${s.total}`); continue }
      if (s.state === 'done') { toast('PDF saved: ' + s.file); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 6000); return }
      throw new Error(s.error || 'failed');
    }
  } catch (e) { toast('PDF export failed: ' + e.message) }
  finally { exporting = false }
}
/* used by the exporter: give a freshly added whiteboard the key of a saved one */
function claimBoard(k) { const a = activeSlide(); if (!a) return; keyOf.set(a, k); cur = k; pend = new Set(); render() }
function cycleDelay() { set.delay = DELAYS[(DELAYS.indexOf(set.delay) + 1) % DELAYS.length] || 1000; saveSettings(); ui(); toast('Convert after ' + set.delay / 1000 + ' s pause') }

/* ---------- toolbar ---------- */
const I = {
  pen: 'M4 20l4-1 11-11-3-3L5 16z M14 6l3 3', hl: 'M9 15l-3 3h5l1-1 M9 15l8-11 4 3-8 11z', eraser: 'M8 20h12 M4 15l9-9 6 6-7 7H8z',
  laser: 'M12 9a3 3 0 100 6 3 3 0 100-6 M12 2v3M12 19v3M2 12h3M19 12h3', undo: 'M9 14L4 9l5-5 M4 9h10a6 6 0 010 12h-3',
  clear: 'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3', mouse: 'M12 3a6 6 0 00-6 6v6a6 6 0 0012 0V9a6 6 0 00-6-6z M12 7v4',
  hide: 'M15 6l-6 6 6 6'
};
const svg = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const bar = document.createElement('div'); bar.id = 'cinkbar'; bar.className = 'cink-ui';
bar.innerHTML = `<div class="grip" title="Drag to move"></div>
<button data-a="pen" class="pen" title="Pen on/off (P)">${svg(I.pen)}</button>
<button data-a="hl" title="Gold highlighter (M), never converts">${svg(I.hl)}</button>
<button data-a="eraser" title="Eraser (E, or the pen's back end)">${svg(I.eraser)}</button>
<button data-a="laser" title="Laser pointer (L)">${svg(I.laser)}</button>
<span class="sep"></span>
${COLORS.map((c, i) => `<button data-c="${i}" title="${c.n} (${i + 1})"><span class="sw" style="background:${c.c}"></span></button>`).join('')}
<span class="sep"></span>
${SIZES.map((s, i) => `<button data-s="${i}" title="Size ${i + 1} ([ ])"><span class="sz" style="width:${3 + s * 1.6}px;height:${3 + s * 1.6}px"></span></button>`).join('')}
<span class="sep"></span>
<button data-a="auto" class="aa" title="Writing turns into text (C = convert now, hold Space = keep as ink)">Aa</button>
<button data-a="delay" title="Pause before converting">1s</button>
<button data-a="font" class="aa" title="Handwriting font for new text">Ff</button>
<span class="sep"></span>
<button data-a="undo" title="Undo (Ctrl+Z); also turns text back into ink">${svg(I.undo)}</button>
<button data-a="clear" title="Clear this slide (X)">${svg(I.clear)}</button>
<button data-a="pdf" title="Save the whole lesson as a PDF with your writing (in the chapter's exports folder)">PDF</button>
<button data-a="mouse" title="Let the mouse draw too">${svg(I.mouse)}</button>
<button data-a="hide" title="Hide toolbar (H)">${svg(I.hide)}</button>
<span class="dot" title="Saving"></span><span class="lbl">INK</span>`;
document.body.appendChild(bar);
function placeBar() {
  bar.classList.remove('two'); if (bar.offsetHeight > innerHeight - 16) bar.classList.add('two');   /* short screens: two columns */
  const x = Math.max(4, Math.min(innerWidth - 50, set.barX)), y = Math.max(4, Math.min(innerHeight - bar.offsetHeight - 4, set.barY));
  bar.style.left = x + 'px'; bar.style.top = y + 'px';
}
placeBar(); addEventListener('resize', placeBar);
bar.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const a = b.dataset.a;
  if (b.dataset.c) setColor(+b.dataset.c); else if (b.dataset.s) setSize(+b.dataset.s);
  else if (a === 'pen') { if (tool !== 'pen') setTool('pen'); else togglePen() }
  else if (a === 'hl' || a === 'eraser' || a === 'laser') setTool(tool === a ? 'pen' : a);
  else ({ undo, clear: clearSlide, mouse: toggleMouse, hide: toggleBar, auto: toggleAuto, delay: cycleDelay, font: cycleFont, pdf: exportPdf })[a]?.();
  b.blur();
});
['pointerdown', 'pointerup'].forEach(t => bar.addEventListener(t, e => e.stopPropagation()));
const grip = bar.querySelector('.grip'); let drag = null;
grip.addEventListener('pointerdown', e => { drag = [e.clientX - bar.offsetLeft, e.clientY - bar.offsetTop]; grip.setPointerCapture(e.pointerId) });
grip.addEventListener('pointermove', e => { if (!drag) return; set.barX = e.clientX - drag[0]; set.barY = e.clientY - drag[1]; placeBar() });
grip.addEventListener('pointerup', () => { if (drag) { drag = null; saveSettings() } });
function ui() {
  bar.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('on', (b.dataset.a === tool && inkOn) || (b.dataset.a === 'mouse' && set.mouseDraws) || (b.dataset.a === 'auto' && set.auto)));
  bar.querySelector('.pen').classList.toggle('off', !inkOn);
  bar.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('on', +b.dataset.c === set.color && tool === 'pen'));
  bar.querySelectorAll('[data-s]').forEach(b => b.classList.toggle('on', +b.dataset.s === set.size));
  bar.querySelector('[data-a="delay"]').textContent = (set.delay / 1000) + 's';
  const fb = bar.querySelector('[data-a="font"]'); fb.style.fontFamily = fontOf(set.font); fb.title = 'Handwriting font for new text: ' + (FONTS.find(x => x.k === set.font) || FONTS[4]).n;
}
function setDot(s) {
  const d = bar.querySelector('.dot'); d.className = 'dot ' + s;
  d.title = { file: 'Saved to ink.json (helper running)', local: 'Saved in this browser only (start the Ink helper to save to file)', err: 'Not saved: browser storage full', none: 'Nothing saved yet' }[s];
}
const toastEl = document.createElement('div'); toastEl.id = 'cinktoast'; document.body.appendChild(toastEl); let tT = 0;
function toast(s) { toastEl.textContent = s; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toastEl.classList.remove('on'), 1800) }

/* ---------- keys ---------- */
document.addEventListener('keydown', e => {
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (e.key === ' ' && inkOn && !e.ctrlKey && !e.altKey && !e.metaKey) {      /* tap = next, hold = keep writing as ink */
    e.preventDefault(); e.stopImmediatePropagation();
    if (!spaceAt) { spaceAt = performance.now(); spaceUsed = false; holding = true; clearTimeout(convTimer) }
    return;
  }
  const k = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && k === 'z' && !e.shiftKey) { e.preventDefault(); e.stopImmediatePropagation(); undo(); return }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const act = { p: togglePen, m: () => setTool(tool === 'hl' ? 'pen' : 'hl'), e: () => setTool(tool === 'eraser' ? 'pen' : 'eraser'),
    l: () => setTool(tool === 'laser' ? 'pen' : 'laser'), x: clearSlide, z: undo, h: toggleBar, c: () => convert(cur, true),
    '[': () => setSize(set.size - 1), ']': () => setSize(set.size + 1) }[k];
  if (act) { act(); return }
  if (k >= '1' && k <= '5') setColor(+k - 1);
}, true);
document.addEventListener('keyup', e => {
  if (e.key !== ' ' || !spaceAt) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const held = performance.now() - spaceAt; spaceAt = 0; holding = false;
  if (held < 300 && !spaceUsed) nav(1); else if (spaceUsed) toast('Kept as ink (C converts it)');
  schedule();
}, true);

/* ---------- start ---------- */
ui(); setDot('none'); render(); loadAll();
window.CatalyzeInk = { version: VER, deck: DECK, get data() { return data }, get current() { return cur }, get ready() { return libsReady },
  render, undo, clearSlide, claimBoard, exportPdf, setTool, setColor, setSize, togglePen, pack, unpack, convert: () => convert(cur, true),
  get helper() { return helperOK }, get pending() { return [...pend] }, lastMs: 0, idle: () => busy };
})();
