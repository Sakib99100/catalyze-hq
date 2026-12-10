/* Build _shared/ink/vocab.js: every chemical formula / ion that appears in the 12 decks.
   The chooser only "fixes" a misread token (CI -> Cl, H20 -> H2O, ZNH3 -> 2NH3) when the fix is
   a formula the course really uses.      node build-vocab.js                                  */
const fs = require('fs'), path = require('path');
const chem = require('../chem-pick.js');
const ROOT = path.resolve(__dirname, '../../..');
const SUB = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-' };
const found = new Map();
const KEEP_CAPS = new Set(['CO', 'NO', 'HI', 'KI', 'HF', 'KF', 'SO', 'OH', 'CN', 'HCN', 'KOH', 'KCN']);  /* real formulas with no lower-case letter or digit */
for (const d of fs.readdirSync(ROOT).filter(d => /^ch\d\d-/.test(d))) {
  const f = path.join(ROOT, d, 'slides', 'index.html'); if (!fs.existsSync(f)) continue;
  let t = fs.readFileSync(f, 'utf8')
    .replace(/<su[bp]>\s*([^<]{1,4})\s*<\/su[bp]>/g, '$1')
    .replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ');
  t = t.replace(/[₀-₉]/g, c => SUB[c]).replace(/[⁰¹²³⁴-⁹⁺⁻]/g, c => SUP[c]);
  for (let tok of t.split(/[\s,;:!?"'`=→⇌<>{}\[\]\/\\|*]+/)) {
    tok = tok.replace(/^[(.]+|[.)]+$/g, '');
    if (!tok || tok.length > 24 || !chem.isFormula(tok)) continue;
    const core = tok.replace(/^\d+/, '').replace(/\((s|l|g|aq)\)$/, '');
    const els = core.match(/[A-Z][a-z]?/g) || [];
    if (!/\d|[+-]$/.test(core) && els.length < 2) continue;      /* skip "He", "No", "I" etc. */
    if (/[A-Za-z)]1(?!\d)/.test(core)) continue;                   /* "C1" labels: chemists never write a 1 */
    if (!/[a-z\d+-]/.test(core) && !KEEP_CAPS.has(core)) continue; /* "BIN", "BB": capital words, not formulas */
    found.set(core, (found.get(core) || 0) + 1);
  }
}
const formulas = [...found.keys()].sort();
/* a .js file (not .json) so the decks can load it from file:// */
fs.writeFileSync(path.join(__dirname, '..', 'vocab.js'),
  '/* Formulas found in the course-5070 decks. Built by tools/build-vocab.js: do not edit by hand (add your own in corrections.js). */\n' +
  '(function (v) { if (typeof module === \'object\' && module.exports) module.exports = v; else self.CatalyzeInkVocab = v })(' +
  JSON.stringify({ formulas }) + ');\n');
console.log(formulas.length, 'formulas;', formulas.slice(0, 60).join(' '));
