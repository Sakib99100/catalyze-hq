/* Catalyze Ink: chemistry-aware chooser.
   Given recogniser alternates (dictionary and no-dictionary passes), pick the reading that best
   fits chemistry + English, and say whether we are sure. It never invents text: it chooses among
   the recogniser's readings, and only "fixes" a token (CI -> Cl, H20 -> H2O, ZNH3 -> 2NH3) when the
   fixed token is a formula that really appears in the course decks (vocab.js).
   Works in the browser (self.CatalyzeChemPick) and in Node (require). */
(function (root) {
'use strict';
const ELEMENTS = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr ' +
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg ' +
  'Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og').split(' '));
const UNITS = new Set(['mol', 'g', 'kg', 'mg', 'cm3', 'dm3', 'm3', 'cm³', 'dm³', 's', 'min', 'h', 'K', 'J', 'kJ', '°C', 'oC', 'kPa', 'Pa', 'atm',
  'mol/dm3', 'g/dm3', 'g/mol', 'kJ/mol', 'mol/dm³', 'g/dm³', '%', 'cm', 'mm', 'm', 'V', 'A']);
const ABBR = new Set(['r.t.p.', 's.t.p.', 'pH', 'conc.', 'dil.', 'e.g.', 'i.e.', 'ppt', 'e⁻', '→', '⇌', '±', '≈', '°', 'Δ', '↑', '↓', '✓', '✗']);
const ARROWS = [['<=>', '⇌'], ['<->', '⇌'], ['-->', '→'], ['->', '→'], ['—>', '→'], ['–>', '→']];
/* letters the recogniser mixes up, and what they may really be */
const CONFUSE = { I: 'l1', l: 'I1', 1: 'lI', '|': 'lI1', '/': 'l1', 0: 'O', O: '0', o: 'O0', Z: '2', z: '2', 2: 'Z', S: '5', 5: 'S', s: '5', B: '8', 8: 'B', q: '9', g: '9', G: '6', b: '6', c: 'C', C: 'c', k: 'K', K: 'k', P: 'p', p: 'P' };

let KNOWN = new Set(), REPLACE = {};
function setVocab(v) { for (const f of (v && v.formulas) || []) KNOWN.add(f) }
/* Sakib's corrections.js: { replace: {read: meant}, formulas: [...] } */
function setCorrections(c) { REPLACE = Object.assign({}, (c && c.replace) || {}); setVocab({ formulas: (c && c.formulas) || [] }) }
if (typeof module === 'object' && module.exports) { try { setVocab(require('./vocab.js')) } catch (e) {} try { setCorrections(require('./corrections.js')) } catch (e) {} }
else { if (root.CatalyzeInkVocab) setVocab(root.CatalyzeInkVocab); if (root.CatalyzeInkCorrections) setCorrections(root.CatalyzeInkCorrections) }

function normArrows(s) { for (const [a, b] of ARROWS) s = s.split(a).join(b); return s }

/* words -> tokens; split glued "2NH3+H2O", "24000cm3", but keep charges "Fe3+" */
function tokens(s) {
  const out = [];
  for (let w of normArrows(String(s)).trim().split(/\s+/)) {
    if (!w) continue;
    w = w.replace(/([=→⇌])/g, ' $1 ').replace(/\+(?!\((?:s|l|g|aq)\))(?=[A-Za-z0-9(])/g, ' + ');
    for (const p of w.trim().split(/\s+/)) {
      const m = p.match(/^(\d+(?:[.,]\d+)?)([a-zA-Z°%].*)$/);
      if (m && UNITS.has(m[2])) out.push(m[1], m[2]); else out.push(p);
      const k = out.length - 1; if (Object.prototype.hasOwnProperty.call(REPLACE, out[k])) out[k] = REPLACE[out[k]];
    }
  }
  /* "2NH3+ H2O": a "+" stuck to a known neutral formula, with another species after it, is the plus sign, not a charge */
  for (let i = 0; i < out.length - 1; i++) {
    const m = out[i].match(/^(\d*)([A-Z(][^+-]*)\+$/);
    if (m && KNOWN.has(m[2]) && !KNOWN.has(m[2] + '+') && /^\d*[A-Z(]/.test(out[i + 1])) out.splice(i, 1, m[1] + m[2], '+');
  }
  return out;
}

/* "2CaCl2(aq)" -> { coef:'2', core:'CaCl2', state:'(aq)' } or null if not a formula */
function parseFormula(t) {
  const st = (t.match(/\((s|l|g|aq)\)$/) || [''])[0];
  let s = st ? t.slice(0, -st.length) : t;
  const m = s.match(/^(\d*)(.*)$/); const coef = m[1]; s = m[2];
  if (!s || !/^[A-Z(]/.test(s)) return null;
  const ch = s.match(/^(.*?)(\d*[+-])?$/); const body = ch[1];
  let depth = 0, i = 0, els = [];
  while (i < body.length) {
    const c = body[i];
    if (c === '(') { depth++; i++; continue }
    if (c === ')') { if (!depth--) return null; i++; while (/\d/.test(body[i] || '')) i++; continue }
    if (/[A-Z]/.test(c)) {
      const two = body.slice(i, i + 2);
      if (/^[A-Z][a-z]$/.test(two) && ELEMENTS.has(two)) { els.push(two); i += 2 }
      else if (ELEMENTS.has(c)) { els.push(c); i += 1 } else return null;
      if (body[i] === '0' || body[i] === '1' && !/\d/.test(body[i + 1] || '')) return null;   /* H0, Cl1: never written */
      while (/\d/.test(body[i] || '')) i++; continue;
    }
    return null;
  }
  if (depth || !els.length) return null;
  return { coef, core: s, state: st, els };
}
const isFormula = t => !!parseFormula(t);

function tokenScore(t, src, prev) {
  if (/^[+=→⇌-]$/.test(t)) return 1;
  if (/^\d+([.,]\d+)?$/.test(t)) return 1;
  if (UNITS.has(t) && t.length === 1 && !/^\d+([.,]\d+)?$/.test(prev || '')) return 0.5;   /* lone "s", "g" not after a number: probably a misread */
  if (UNITS.has(t) || ABBR.has(t)) return 1.05;
  if (/^\d*e[-⁻]$/.test(t)) return 1.05;                                        /* electrons: e-, 2e- */
  const f = parseFormula(t);
  if (f) {
    if (KNOWN.has(f.core)) return 1.25;
    if (f.els.some((e, i) => e === f.els[i + 1])) return 0.3;          /* "CaCa", "OO": not how formulas are written */
    if (f.els.length === 1 && !/\d|[+-]/.test(f.core)) return 1;        /* a lone element symbol: Fe, Cl */
    return 0.85;                                                       /* valid but not used in the course: not sure */
  }
  if (/^[A-Za-z][a-z]+[.,;:!?]?$/.test(t)) return src === 'dict' ? 1 : 0.7;   /* English word */
  if (/^(a|A|I)$/.test(t) && src === 'dict') return 1;                    /* the words "a" and "I" */
  if (/^[a-zA-Z]$/.test(t) && src === 'dict') return 0.9;
  return 0;
}

/* misread chemistry token -> course formula, if exactly one confusion-fix (max 2 letters) gives one */
function fixToken(t) {
  if (t.length > 14 || !/[A-Z0-9]/.test(t.slice(1)) && !/^[A-Z0-9]{2,}$/.test(t)) return null;
  const hits = new Set(), pos = [...t].map((c, i) => CONFUSE[c] ? i : -1).filter(i => i >= 0);
  const tryIt = s => { const f = parseFormula(s); if (f && (KNOWN.has(f.core) || (f.els.length === 1 && f.core === f.els[0] && f.core.length === 2))) hits.add(s) };
  for (const i of pos) for (const r of CONFUSE[t[i]]) {
    const a = t.slice(0, i) + r + t.slice(i + 1); tryIt(a);
    for (const j of pos) if (j > i) for (const r2 of CONFUSE[t[j]]) tryIt(a.slice(0, j) + r2 + a.slice(j + 1));
  }
  return hits.size === 1 ? [...hits][0] : null;      /* two possible fixes = not sure: leave it */
}

/* results: { dict:{alts:[]}, nodict:{alts:[]}, winrt:{top} } -> { text, tokens, score, sure, from, fixed } */
function pick(results) {
  const cands = [];
  for (const src of ['dict', 'nodict']) (results[src]?.alts || []).forEach((a, r) => cands.push({ text: a, src, rank: r }));
  if (results.winrt?.top) cands.push({ text: results.winrt.top, src: 'dict', rank: 1 });
  /* mixed candidate: best reading of each word, from each pass's word-by-word alternates */
  for (const src of ['nodict', 'dict']) {
    const W = results[src]?.words; if (!W || !W.length) continue;
    const parts = W.map(alts => {
      let b = null;
      alts.forEach((a, r) => {
        const tk = tokens(a); if (!tk.length) return;
        const s = tk.map((t, i) => { const v = tokenScore(t, src, tk[i - 1]); return v < 1.2 && fixToken(t) ? 1.24 : v })
          .reduce((x, y) => x + y, 0) / tk.length - 0.02 * r - (r ? 0.1 : 0);   /* another reading must be clearly better than the top one */
        if (!b || s > b.s) b = { a, s };
      });
      return b ? b.a : alts[0];
    });
    cands.push({ text: parts.join(' '), src, rank: 0.5 });
  }
  let best = null;
  for (const c of cands) {
    const tk = tokens(c.text); if (!tk.length) continue;
    const fixed = [], sc = tk.map((t, i) => {
      let s = tokenScore(t, c.src, tk[i - 1]);
      if (s < 1.2) { const f = fixToken(t); if (f) { fixed.push(t + '→' + f); tk[i] = f; s = 1.24 } }
      return s;
    });
    const score = sc.reduce((a, b) => a + b, 0) / sc.length - 0.02 * c.rank;
    if (!best || score > best.score) best = { tokens: tk, score, min: Math.min(...sc), from: c.src + '#' + c.rank, fixed };
  }
  if (!best) return { text: '', tokens: [], score: 0, sure: false, from: '', fixed: [] };
  best.text = best.tokens.join(' ');
  best.sure = best.min >= 0.85 && best.score >= 0.95;
  /* one or two letters on their own (a zigzag read as "W"): only if the recogniser itself is confident */
  const conf = results.dict?.conf || results.nodict?.conf;
  best.conf = conf;
  if (best.text.replace(/\s/g, '').length <= 2 && conf && conf !== 'Strong') { best.sure = false; best.score = Math.min(best.score, 0.7) }
  return best;
}

const api = { pick, tokens, parseFormula, isFormula, tokenScore, fixToken, normArrows, setVocab, setCorrections, ELEMENTS, UNITS };
if (typeof module === 'object' && module.exports) module.exports = api; else root.CatalyzeChemPick = api;
})(typeof self !== 'undefined' ? self : this);
