/* Catalyze Ink: YOUR corrections. Edit this file freely (Notepad is fine), save, then reload the slides.

   replace   : when the recogniser reads the left side, use the right side instead.
               Whole words only, capitals matter. One pair per line:  'what it reads': 'what you meant',
   formulas  : extra formulas or ions you use that are not on the slides yet (written plainly:
               H2SO4, Fe3+, SO42-, NH4+). The tool only auto-fixes misreads into formulas it knows.

   Keep the commas and quotes exactly as in the examples. */
(function (c) { if (typeof module === 'object' && module.exports) module.exports = c; else self.CatalyzeInkCorrections = c })({

  replace: {
    'rtp': 'r.t.p.',
    'r.t.p': 'r.t.p.',
    'stp': 's.t.p.',
    's.t.p': 's.t.p.',
    'oC': '°C',
    'Oc': '°C',
    'ph': 'pH',
    'PH': 'pH',
    'e-': 'e⁻',
  },

  formulas: [
    'H2SO4', 'HNO3', 'NaOH', 'KOH', 'CaCO3', 'MgO', 'CuSO4', 'NH4+', 'NO3-', 'CO32-', 'SO42-', 'Cl-', 'OH-', 'H+',
  ],

});
