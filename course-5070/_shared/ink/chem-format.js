/* Catalyze Ink: chemistry formatting of recognised text -> HTML.
   H2O -> H<sub>2</sub>O · NH4Cl -> NH<sub>4</sub>Cl · Fe3+ -> Fe<sup>3+</sup> · SO42- -> SO<sub>4</sub><sup>2−</sup>
   NO3- -> NO<sub>3</sub><sup>−</sup> · cm3 -> cm³ · -> -> → · <=> -> ⇌ · (aq) kept as written.
   Only tokens that parse as real formulas (valid element symbols) are formatted; words stay words.
   Works in the browser (self.CatalyzeChemFormat) and in Node. */
(function (root) {
'use strict';
const pickLib = typeof module === 'object' && module.exports ? require('./chem-pick.js') : root.CatalyzeChemPick;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const UNIT_SUP = { cm3: 'cm³', dm3: 'dm³', m3: 'm³', 'mol/dm3': 'mol/dm³', 'g/dm3': 'g/dm³', cm2: 'cm²', m2: 'm²', 'mol/dm³': 'mol/dm³' };
const SYM = { '->': '→', '-->': '→', '<=>': '⇌', '<->': '⇌', '+-': '±', '+/-': '±', '~~': '≈', '=~': '≈', 'deg': '°', 'oC': '°C', '°C': '°C' };

/* split a formula's charge off: "SO42-" -> ["SO4","2-"], "Fe3+" -> ["Fe","3+"], "NO3-" -> ["NO3","-"] */
function splitCharge(core) {
  const m = core.match(/^(.*?)(\d*)([+-])$/); if (!m) return [core, ''];
  let [, body, dig, sign] = m;
  if (dig.length >= 2) return [body + dig.slice(0, -1), dig.slice(-1) + sign];             /* SO42- */
  if (dig.length === 1) {
    const els = body.match(/[A-Z][a-z]?/g) || [];
    if (els.length === 1 && /^[A-Z][a-z]?$/.test(body)) return [body, dig + sign];          /* Fe3+, Al3+, Cu2+ */
    return [body + dig, sign];                                                              /* NO3-, NH4+ */
  }
  return [body, sign];                                                                      /* Cl-, H+ */
}

function formatFormula(t) {
  const f = pickLib.parseFormula(t); if (!f) return null;
  const [body, charge] = splitCharge(f.core);
  let h = esc(f.coef);
  h += esc(body).replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
  if (charge) h += '<sup>' + esc(charge.replace('-', '−')) + '</sup>';
  if (f.state) h += esc(f.state);
  return h;
}

/* tokens (from CatalyzeChemPick.pick) -> { html, text } */
function format(tokens) {
  const html = [], text = [];
  for (let t of tokens) {
    if (SYM[t]) t = SYM[t];
    let h;
    if (UNIT_SUP[t]) { h = esc(UNIT_SUP[t]); t = UNIT_SUP[t] }
    else if (/^[A-Z(]/.test(t) && /[\d+-]|[A-Z][a-z]?[A-Z]/.test(t) && pickLib.isFormula(t)) h = formatFormula(t);
    else if (/^\d+[A-Z(]/.test(t) && pickLib.isFormula(t)) h = formatFormula(t);                 /* 2NH3 */
    else if (/^\d*e[-⁻]$/.test(t)) h = esc(t.replace(/e[-⁻]$/, '')) + 'e<sup>−</sup>';
    h = h || esc(t);
    html.push(h); text.push(t);
  }
  /* no space before . , ; and none inside "24 000"-style numbers is already in the tokens */
  return { html: html.join(' ').replace(/ ([.,;:])/g, '$1'), text: text.join(' ') };
}

const api = { format, formatFormula, splitCharge };
if (typeof module === 'object' && module.exports) module.exports = api; else root.CatalyzeChemFormat = api;
})(typeof self !== 'undefined' ? self : this);
