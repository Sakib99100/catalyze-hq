# CHANGELOG: course-5070

Every change, by chapter: slide, old → new, reason, source. Slide numbers are the **original** deck's numbers (`00-originals/`). New slides are tagged `data-new="phase1"` in the HTML and named "NEW after slide N".

Abbreviations for sources (all in `00-sources/`):
- **SYL** = `5070-syllabus-2026-2028.pdf` (page = printed page number)
- **MS s26 21** = `mark-schemes/…5070_s26_ms_21.pdf` (May/June 2026, Paper 21), and so on.

## Phase 1: Ch1–Ch10 corrections

### Ch1 States of matter (`ch01-states-of-matter/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 1 (title) | "Cambridge IGCSE Chemistry 0620" → "Cambridge O Level Chemistry 5070" | wrong course on the title | SYL p. 12 |
| 2 (roadmap) | removed 5 "Core" chips, 1 "Extended: explain" chip, 1 "Extended" chip | 5070 has no Core/Extended tiers | SYL pp. 12 (1.1, 1.2 are one tier) |
| 12 (gas volume) | "Extended: explain each change…" → "Explain each change…" | same; 1.1.5 asks all students to "describe and explain" | SYL p. 12, 1.1.5 |
| 14 (Mr and diffusion) | removed "Extended" chip from the tag | 1.2.2 is for all 5070 students | SYL p. 12, 1.2.2 |
| 5 (particle model) | Solid separation "Very close together" → "Touching (close-packed)" | M1 wording is "particles are touching"; "close packed / tightly packed" allowed | MS s26 22, Q2(d) M1, p. 10 |
| NEW after 5 | "Describing particles: words that score, words that lose marks" table (solid and gas) | mark-scheme wording | MS s26 22 Q2(d) p. 10 (REJECT "small space between particles", "little or no space"; IGNORE "fixed position", rotation); MS s26 21 Q2(c) p. 11 (IGNORE "move freely/not fixed", "further apart" unless "than in a liquid") |
| footer (all slides) | "CATALYST ACADEMY" → "CATALYZE ACADEMY" | brand name | CLAUDE.md brand table |
| code comment only | "IGCSE", "Catalyst" in the style comment → "O Level 5070", "Catalyze" | consistency (not visible to students) | — |

Kept as is: the dark template and all simulations (you asked to keep the design).

### Ch2 Atoms, elements and compounds (`ch02-atoms-elements-compounds/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 56 (2.7 Properties of metals), "Conduct electricity" card | "Delocalised electrons are **free to move** through the structure…" → "The delocalised electrons are **mobile**: they move through the structure…" | "free/delocalised electrons" not sufficient for the conductivity mark | MS s26 21 Q6(b); MS s26 22 Q6(a): "mobile electrons … NOTE delocalised electrons is not sufficient / free electrons is not sufficient" |
| 56, tip | "free **electrons** … free **ions**" → "**mobile electrons** … mobile **ions**" | same | same |
| 56, NEW tip | "Exam wording: write 'mobile electrons' … use 'sea of delocalised electrons' when you describe the structure" | keeps both the syllabus structure wording and the 2026 conductivity wording | SYL p. 14, 2.7.1 ("sea of delocalised electrons"); MS s26 21/22 as above |
| QB 2.7, answers to "Zinc…" and "Na, Mg and Al…" | "free to move" / "move through the structure" → "are **mobile**: they move…" | same | same |
| 60 (summary table), Metallic "Conducts?" | "yes (electrons)" → "yes (mobile electrons)" | same | same |
| NEW before 2 | Class 1 title slide (2.1–2.2) | split the 61-slide deck into 4 classes | your instruction |
| NEW after 21 | Class 1 recap (5 points) + Class 2 title slide (2.3–2.4) | same | content from SYL pp. 12–13 |
| NEW after 37 | Class 2 recap + Class 3 title slide (2.5–2.6) | same | SYL pp. 13–14 |
| NEW after 53 | Class 3 recap + Class 4 title slide (2.7 + review) | same | SYL p. 14 |
| NEW after 60 | Class 4 recap | same | SYL p. 14 |

Class sizes: Class 1 = 20 original slides, Class 2 = 16, Class 3 = 16, Class 4 = 7 (2.7, structure detective, summary). The deck stays one file, so the pen tools and navigation keep working; the deck now has 69 slides.

Not changed: graphite "delocalised electrons move along the layers" (slide 47). The 2026 "mobile electrons" note was about metals; no mark scheme in `00-sources/` rejects "delocalised" for graphite, so it stays (see TO-VERIFY).

### Ch3 Stoichiometry (`ch03-stoichiometry/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| NEW after 41 (before the summary) | "Significant figures, units, working": 3 rules + a worked titration (0.0625 mol/dm³, 3 s.f.) + what ECF saves | your instruction | SYL p. 45 ("number of significant figures for calculated quantities should be the same as the least number … in the raw data"; "a calculated quantity must be accompanied by a correct unit"); MS s26 21 p. 3, general principle 4 (ECF); p. 4, "Calculation specific guidance" (page corrected in Phase 4) (missing/wrong unit normally loses the final mark; correct answer with no working gets full credit unless "show your working") |

Note: the brief said "always 3 s.f.". The syllabus rule is "same s.f. as the least precise data", which is usually 3 in 5070 questions, so the slide says that.

### Ch4 Electrochemistry (`ch04-electrochemistry/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 9 (aluminium extraction), cryolite tip | "It lowers the melting point (saving energy) and improves conductivity" → "The aluminium oxide dissolves in it, which lowers the operating temperature (less energy needed) and improves conductivity. Say 'lowers the melting point of the aluminium oxide', never just 'lowers the melting point', and never call cryolite a catalyst." | unqualified "lowers the melting point" is IGNORED; "of aluminium" and "catalyst" REJECTED | MS s26 22 Q6(e)(i), p. 24 |
| QB answer (cryolite, part iv) | "lowers the melting point (saves energy); improves conductivity" → "lowers the operating temperature (or lowers the melting point of the aluminium oxide)…; increases the electrical conductivity of the electrolyte" | same | same |
| 32 (half-equations), NEW tip after "Common mark-losers" | "Exam wording for redox: write 'copper(II) ions gain electrons', not 'copper gains electrons' / 'copper is reduced' (rejected); 'iodide ions lose electrons', not 'iodine loses electrons'; a half-equation alone is not enough" | your instruction | MS s26 21 Q4(d)(ii), p. 19; MS s26 22 Q4(d)(ii), p. 18 ("NOTE ionic half equation is not sufficient") |

### Ch5 Energetics (`ch05-energetics/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| NEW after 31 (before the summary) | "Common wrong answers, and what to write instead": x-axis "time" → reaction pathway; y-axis "energy change" → energy; "more bonds made than broken" → more energy released making bonds than absorbed breaking them; "energy used to make bonds" → energy released; how to show exothermic on the diagram | your instruction | MS s26 22 Q3(a), p. 13 (REJECT time/rate of reaction for x-axis; REJECT energy change/enthalpy change/KE for y-axis); MS s26 21 Q3(a)(i)–(ii), pp. 12–13 (IGNORE more bonds made than broken; REJECT energy used for bond making) |

### Ch6 Chemical reactions (`ch06-chemical-reactions/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 8 (collision theory table), exam-wording tip | "…not just 'more collisions'" → "These do not score on their own: 'more collisions', 'more chance of collision', 'more collisions per unit volume', 'faster collisions'" | your instruction | MS s26 22, p. 14 ("more chance of collision are not sufficient") and p. 15 (IGNORE more chance of collision / faster collisions / more collisions per unit volume); MS s26 21, p. 16 (same, for "fewer") |

Checked, no change: CoCl₂ test (6.3.2) is already in the hydrated-salts panel and the question bank.

### Ch7 Acids, bases and salts (`ch07-acids-bases-salts/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 39 (water of crystallisation), tip | "Dry crystals on filter paper or in a low oven, not by strong heating…" → "Wash the crystals with a little cold distilled water, then dry them between filter papers. Never heat to dryness or 'heat in an oven'… (A warm oven is allowed only after washing, but filter paper is the safe answer.)" | lead with the safe answer; oven only after washing | MS s26 21 Q5, p. 21 (REJECT heat to dryness; REJECT heat in an oven; ALLOW (warm) oven if washed; M3 "filter off crystals, wash with water and dry with filter paper"); MS s26 22, p. 22 (same) |
| Method A animation, step "Crystallise and dry" | "Filter them off and dry between filter papers." → "Filter them off, wash with a little cold distilled water and dry between filter papers." + note "heat to the point of crystallisation (until saturated), never to dryness" | same | same |
| QB answer (nickel(II) carbonate, part iii) | added "wash with a little cold water" | same | same |

Kept: the "warm oven" option for the **insoluble** salt (PbSO₄, after washing): allowed by the same mark scheme. The "Evaporate to saturation" step already said "Do not evaporate to dryness".

### Ch8 Periodic table (`ch08-periodic-table/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 5 (across Period 3), oxide row | Cl column "—" → included in "acidic" (Si to Cl) | chlorine oxides are acidic; the deck's own question-bank answer already said "acidic (Si to Cl)" | chemistry fact; SYL 8.1 (oxides across a period) |

### Ch9 Metals (`ch09-metals/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 3 (metallic bonding), "Why?" tip | "Delocalised electrons move through the structure (conductivity)" → "The delocalised electrons are mobile: they move through the structure (conductivity; write 'mobile electrons')" | same as Ch2 | MS s26 21 Q6(b); MS s26 22 Q6(a) |

Checked, no change: cryolite wording here was already right ("lowers the operating temperature"); carbon anodes "burn … and must be replaced" (9.6.3) is covered.

### Ch10 Environment (`ch10-environment/slides/index.html`)

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| NEW after 29 (before the summary) | "Be specific: name the actual effect": acid rain (limestone buildings, metal, lakes and aquatic life, trees); burning plastics (toxic gases); plastics in the sea; landfill; climate change (burn less fossil fuel / use renewable energy) | your instruction | MS s26 21 Q7(c)(ii), p. 27 ("air / water / land pollution is not sufficient"); MS s24 22 Q6(b), p. 10 and MS s24 21 Q6(d), p. 11 (fossil fuels / renewable energy); acid-rain effects are already on the deck's slide 20 |

Checked, no change: 10.1.3 (distilled vs tap water) is already on the "Is the water pure?" slide; methane, particulates, livestock and hydrogen are in the pollutant cards, the sorter and the question bank.

## Phase 1 check (browser)

All 10 decks opened in headless Chromium (Playwright 1.65.2) at 1600×900 and 390×844: **0 console errors, 0 page errors**. Every new or changed slide was shown with all steps revealed: nothing runs into the footer. Slide counts: Ch1 18, Ch2 69, Ch3 44, Ch4 52, Ch5 34, Ch6 53, Ch7 45, Ch8 36, Ch9 37, Ch10 32.

## Phase 2: Ch11 Organic chemistry (`ch11-organic/slides/index.html`)

Every new slide carries `data-new="phase2" data-notes="NEW (Phase 2)"` and an HTML comment `<!-- NEW (Phase 2): … -->`. The deck has no speaker-notes panel, so this is the "slide notes" marker; students don't see it. The deck goes from 46 to 64 slides.

### Fixes to existing slides

| Slide | Old → new | Reason | Source |
|---|---|---|---|
| 16 (substitution with chlorine) | "Substitute again" button hidden (it went up to tetrachloromethane); tip "With more Cl₂, further H atoms can be replaced" → "5070 asks only for monosubstitution: one H replaced by one Cl" | outside the syllabus | SYL p. 28, 11.4.4 ("limited to monosubstitution") |

Checked, no change: salt names (magnesium/sodium/calcium ethanoate) and their formulae are correct; the condensation-polymer animation is correct. The amino acid general structure was not drawn anywhere, so it is now on a new slide (below).

### New slides

| Position (original numbering) | New slide | Covers | Source |
|---|---|---|---|
| after 7 | Naming by position: but-1-ene/but-2-ene, propan-1-ol/propan-2-ol, butan-1-ol/butan-2-ol (displayed + structural formulae) | the "thin" naming points | SYL p. 27, 11.2.1(b)(c), 11.1.4 |
| after 7 | Displayed formulae: show every atom and every bond ("✓ scores / ✗ rejected" ethanol) + checklist | drawing practice | SYL p. 27, 11.1.2; MS s26 22 Q8(b), p. 27 ("REJECT –OH since no bond between O and H") |
| after 8 | Naming esters step by step (4 steps, structure → name and name → structure) | ester naming | SYL p. 27, 11.2.3; MS s26 22 Q8(d)(i), p. 27 ("REJECT but-1-yl propanoate"; spelling must be correct) |
| after 40 | Condensation polymers: monomers → repeat unit (polyamide, polyester, box notation) | polymers, one direction | SYL p. 30, 11.8.4, 11.8.9 |
| after 40 | Condensation polymers: repeat unit → monomers | polymers, the other direction | SYL p. 30, 11.8.4 ("and vice versa") |
| after 40 | Proteins: amino acid general structure, amide link, protein section | 11.8.11–12 | SYL p. 30 |
| after 40 | Addition or condensation? Identify four examples + exam wording | addition vs condensation | SYL p. 30, 11.8.5; MS s26 21 Q7(a), p. 26 (small molecule formed); MS s24 21, p. 14 (empirical formula) |
| after 44 (before the summary) | Cover: "Exam-style worked examples" | — | — |
| after 44 | 10 worked examples: (1) isomers of C₄H₈; (2) ethane + chlorine; (3) propene + bromine / steam; (4) combustion of propan-1-ol; (5) salts of propanoic acid; (6) making methyl propanoate, Mr 88; (7) alcohol from Mr 74 → C₄H₉OH; (8) addition polymers both ways; (9) condensation polymers both ways; (10) fermentation vs hydration | ≥ 8 worked examples | Original questions (no past-paper text). Conditions from SYL p. 29 (11.6.1: 25–35 °C, yeast, no oxygen; 300 °C, 6000 kPa/60 atm, acid catalyst) |

Answers checked by hand: 2C₃H₇OH + 9O₂ → 6CO₂ + 8H₂O (C 6 = 6, H 16 = 16, O 2 + 18 = 12 + 8); Mr of C₄H₈O₂ = 48 + 8 + 32 = 88; alcohol 14n + 18 = 74 gives n = 4.

### Phase 2 check (browser)

The Ch11 deck opened in headless Chromium at 1600×900 and 390×844: **0 console errors, 0 page errors**. All 18 new slides were shown with every step revealed and screenshotted; nothing runs into the footer.

## Phase 3: Ch12 Experimental techniques (`ch12-experimental-techniques/slides/index.html`)

A new deck. It uses the same white-deck engine as Ch10 (fixed 1600×900 stage, pen bar, footer, question bank) and the same logos. Every slide is marked `data-new="phase3" data-notes="NEW (Phase 3)"` and there is an HTML comment at the top. 26 slides. Question-bank slides are headed "Practice", not "Past paper practice", because all the questions are original.

| # | Slide | Source |
|---|---|---|
| 1 | Title | — |
| 2 | Cover 12.1 | — |
| 3 | Pick the right apparatus (stop-watch, thermometer, balance, burette, volumetric pipette, measuring cylinder, gas syringe) + advantages/disadvantages | SYL p. 31, 12.1.1–2 |
| 4 | Six definitions: solvent, solute, solution, saturated solution, residue, filtrate | SYL p. 31, 12.1.3 (syllabus wording) |
| 5 | Titration stepper (5 steps, labelled burette, pipette, filler, flask, tile; mean of concordant titres = 24.15 cm³) | SYL p. 31, 12.2 |
| 6 | Practice: apparatus and titration (2 MCQ + 1 structured) | original |
| 7 | Cover 12.3 | — |
| 8 | Run a chromatogram: pencil baseline, solvent below it, lid, solvent front; locating agent reveals a colourless spot; measure R<sub>f</sub>; "mistake" button shows solvent above the baseline | SYL p. 31, 12.3.1–4 |
| 9 | Four rules and the R<sub>f</sub> equation (example 3.6 ÷ 8.0 = 0.45) | SYL p. 31, 12.3.4 |
| 10 | Practice: chromatography | original |
| 11 | Cover 12.4 | — |
| 12 | Four separation methods with labelled apparatus: filtration, crystallisation, simple distillation, fractional distillation | SYL p. 32, 12.4.1 |
| 13 | Choosing a method (6 mixtures) | SYL p. 32, 12.4.2 |
| 14 | Purity from melting and boiling points (aspirin example) | SYL p. 32, 12.4.3 |
| 15 | Practice: separation and purity | original |
| 16 | Cover 12.5 | — |
| 17 | Cation tests: pick ion + NaOH or NH₃, add a few drops, then excess | SYL p. 41 (qualitative analysis notes) |
| 18 | Full cation table (both reagents) | SYL p. 41 (syllabus wording) |
| 19 | Anion tests: 7 anions, animated test, result and ionic equation | SYL p. 41 |
| 20 | Flame tests (Li⁺, Na⁺, K⁺, Ca²⁺, Ba²⁺, Cu²⁺) | SYL p. 42 |
| 21 | All six gas tests on one slide | SYL p. 42 |
| 22 | Exam wording: "white precipitate", "soluble in excess", reagent + result, table colour words | MS s26 21 Q5(g), p. 22 ("IGNORE goes milky/cloudy precipitate"; "soluble white precipitate = 1 mark unless the solubility is linked to excess sodium hydroxide"); SYL p. 41–42 |
| 23–24 | Practice: tests for ions and gases (2 pages) | original |
| 25 | Chapter summary | — |
| 26 | Blank notes board | — |

Gas-test wording also matches older mark schemes ("relights" w21 21; "pops with a lighted splint" w25 22; "limewater goes milky" w25 21; "bleached" s16 22, s18 21; "damp red litmus turns blue" w16 22, w18 22).

Hand checks: R<sub>f</sub> values 3.6/8.0 = 0.45, 6.4/8.0 = 0.80, 1.6/8.0 = 0.20; practice 4.2/7.0 = 0.6; mean titre (24.20 + 24.10)/2 = 24.15 cm³; ionic equations balanced (Ag⁺ + X⁻ → AgX; Ba²⁺ + SO₄²⁻ → BaSO₄; CO₃²⁻ + 2H⁺ → CO₂ + H₂O).

### Phase 3 check (browser)

The Ch12 deck opened in headless Chromium at 1600×900 and 390×844: **0 console errors, 0 page errors**, 26 slides, all content above the footer. Every interactive part was clicked through (titration steps, chromatogram run + locating agent + R<sub>f</sub> + mistake, all four separation diagrams, Cu²⁺/NH₃ excess, NH₄⁺ warming, Fe²⁺, four anion tests, flame test) and screenshotted. Fixed during the check: a flask-liquid drawing bug, a negative burner height, and overlapping labels on the titration and anion slides.

## Phase 4: premium notes, model chapter Ch3 (`ch03-stoichiometry/`)

All files are new and marked "NEW (Phase 4)". Ch3 is the model chapter for approval before other chapters.

| File | What it is |
|---|---|
| `_shared/notes.css`, `_shared/notes.js` | Shared component library: navy bar with logo, sidebar contents with progress ticks (saved in the browser), definition / exam-wording / common-mistakes / tip boxes, worked-example steppers, quick checks, quiz engine with instant feedback, mobile drawer, A4 print styles |
| `_shared/brand/` | Copies of the Catalyze logos (dark version on navy, plain version in print) |
| `ch03-stoichiometry/notes-interactive/index.html` | Interactive notes for 3.1–3.3: 21 contents entries, 9 worked examples, 7 tools (atom counter / M<sub>r</sub>, formula builder, equation balancer, mole calculator, gas and concentration converters, limiting reactant, empirical formula solver), SVG diagrams, 15-question quiz |
| `ch03-stoichiometry/notes-pdf/ch03-stoichiometry-notes.pdf` | 15 A4 pages printed from the same page (tools replaced by worked text, quiz answer key at the end) |
| `ch03-stoichiometry/practice/ch03-practice.html` | Source for the practice paper (open with `#answers` for the mark scheme) |
| `ch03-stoichiometry/practice/ch03-practice.pdf`, `ch03-practice-answers.pdf` | 20 original questions, 60 marks; separate answers PDF |

Sources: definitions are syllabus wording (SYL p. 14, 3.1.2–3.1.3; p. 15, 3.2.1–3.2.2, 3.3). Exam-wording boxes: MS s26 21 p. 3 (general principle 4, ECF), p. 4 ("Calculation specific guidance"; "Guidance for chemical equations"), Q2(a) p. 8 (3 s.f.). No past-paper text is used in the practice questions.

Hand checks (notes and practice): M<sub>r</sub> Ca(NO₃)₂ 164, CaCO₃ 100, (NH₄)₂SO₄ 132, CuSO₄·5H₂O 250; % N in NH₄NO₃ 35.0%; 25.0 g CaCO₃ → 14.0 g CaO; 11.0 g CO₂ = 0.250 mol = 1.51 × 10²³ molecules = 6.00 dm³; 5.85 g NaCl in 500 cm³ = 0.200 mol/dm³ (11.7 g/dm³); 0.480 g Mg → 480 cm³ H₂; 2.70 g Al + 7.10 g Cl₂ → Cl₂ limiting, 8.90 g AlCl₃; KOH titration 0.200 mol/dm³; CH₃ → C₂H₆; ZnSO₄·7H₂O; yield 80.0%; purity 80.0%; 40 cm³ CO + 30 cm³ O₂ → 50 cm³.

Correction: the Phase 1 row "Significant figures, units, working" cited "Calculation specific guidance" as p. 3; it is on p. 4 (ECF stays p. 3). Fixed in that row.

### Phase 4 check

Notes page opened in headless Chromium at 1440×900 and 390×844: 0 console errors, 0 page errors, no page wider than the screen (wide diagrams scroll sideways inside their box on phones). Every tool and diagram was screenshotted. All three PDFs were rendered to images and checked. Fixed during the check: mobile overflow from a 4-column grid and a no-wrap equation, overlapping mole-map labels, limiting-reactant labels cut off, formula-builder drawing too small on phones and missing in print, practice paper missing answer space in Q1, 5, 6, 7.

## Phase 4 (continued): premium notes for Ch1, Ch2 and Ch4–Ch12

All files are new and follow the approved Ch3 pattern. Each chapter folder gets the same three things:
- `notes-interactive/index.html`: offline, works on phones, sidebar contents with ticks, SVG diagrams, "Try it" tools, exam-wording boxes, common-mistakes boxes, quiz with instant feedback, print styles;
- `notes-pdf/<folder>-notes.pdf`: A4, printed from the same page;
- `practice/chNN-practice.html` with `chNN-practice.pdf` and `chNN-practice-answers.pdf` (the HTML opened with `#answers`).

Every practice question is original: no past-paper text is used.

| Ch | Interactive tools | Contents / quiz / worked examples | Notes PDF | Practice |
|---|---|---|---|---|
| 1 States of matter | particle viewer; heating and cooling curves of water; gas in a syringe; NH₃ + HCl diffusion tube | 10 / 12 / 2 | 11 pp | 16 q, 46 marks (4 pp) |
| 2 Atoms, elements and compounds | atom and ion builder; A<sub>r</sub> from isotopes; dot-and-cross diagrams; "which structure?" | 9 / 15 / 2 | 14 pp | 18 q, 54 marks (4 pp) |
| 4 Electrochemistry | electrolysis cell with 7 electrolytes and moving ions; electroplating and fuel-cell figures | 8 / 12 / 1 | 9 pp | 13 q, 48 marks (3 pp) |
| 5 Energetics | thermometer exo/endo; reaction pathway builder (ΔH, E<sub>a</sub>, catalyst); bond energy calculator | 5 / 13 / 1 | 8 pp | 15 q, 40 marks (3 pp) |
| 6 Chemical reactions | collision simulator; rate graphs; equilibrium shifter (Haber); oxidation-number finder | 9 / 15 / 1 | 11 pp | 17 q, 53 marks (4 pp) |
| 7 Acids, bases and salts | pH scale with 4 indicators; oxide classifier; salt-method chooser | 9 / 15 / 1 | 10 pp | 17 q, 49 marks (3 pp) |
| 8 Periodic table | clickable table, Z 1–20; Group I + water; halogen displacement grid | 8 / 14 / 1 | 9 pp | 15 q, 42 marks (3 pp) |
| 9 Metals | alloy layers (pure vs alloy); metal displacement grid; rusting tubes; blast furnace steps | 9 / 15 / 0 | 11 pp | 15 q, 41 marks (3 pp) |
| 10 Environment | water treatment stages; % N in fertilisers; pollutant files; greenhouse effect slider; air pie chart | 8 / 15 / 1 | 10 pp | 16 q, 43 marks (3 pp) |
| 11 Organic | displayed-formula builder (4 series, 1–4 C); fractionating column; ester namer; addition polymers | 10 / 15 / 0 | 15 pp | 18 q, 51 marks (4 pp) |
| 12 Experimental techniques | apparatus chooser; titration end-point; chromatogram with R<sub>f</sub>; separation chooser; cation test lab | 9 / 15 / 1 | 11 pp | 16 q, 50 marks (4 pp) |

### Sources for the exam-wording boxes (all checked against the page in `00-sources/mark-schemes/`)

| Ch | Source |
|---|---|
| 1 | MS s26 22 Q2(d), p. 10 (solid); MS s26 21 Q2(c), p. 11 (gas) |
| 2 | MS s26 21 Q2(b)(i), p. 9; Q2(d), p. 11; Q2(e), p. 12; Q6(b), p. 23; MS s26 22 Q6(a), p. 22 ("mobile electrons") |
| 4 | MS s26 22 Q4(a)–(c), p. 17 (Cu vs graphite electrodes); MS s26 21 Q3(c), p. 15 (fuel cell) |
| 5 | MS s26 22 Q3(a), p. 13 (diagram axes); MS s26 21 Q3(b), p. 14 (E<sub>a</sub>); Q3(a)(ii), p. 13 (bonds) |
| 6 | MS s26 22 Q3(d), p. 15 and Q3(e), p. 16 (collisions); Q4(d)(ii), p. 18; MS s26 21 Q4(d)(ii), p. 19 ("copper(II) ions gain electrons") |
| 7 | MS s26 21 Q5(b), p. 19; Q5(d), p. 20; Q5(e), p. 21 (salt preparation) |
| 8 | MS s26 22 Q6(b)(i)–(ii), p. 22 (Al vs transition metals) |
| 9 | MS s26 22 Q6(c)(ii), p. 23 (alloys); Q6(d)(i), p. 23 (oxide layer); Q6(d)(ii), p. 24 (uses); Q6(e)(i)–(ii), pp. 24–25 (cryolite, anodes); MS s26 21 Q6(c)(iii), p. 25 (blast furnace) |
| 10 | MS s26 21 Q7(c)(ii), p. 27 ("pollution" not sufficient); Q3(c), p. 15 ("green / non-polluting" ignored) |
| 11 | MS s26 22 Q8(b)–(c), p. 27 (O–H bond, isomers); Q8(a), p. 27 (vinegar); Q8(d)(i)–(iii), pp. 27–28 (ester name, conditions); Q7(b)–(c), p. 26 (plastics); MS s26 21 Q8(a), p. 28 (ethanol from ethene); Q8(c)(iii), p. 29; Q7(a), p. 26 (condensation) |
| 12 | MS s26 21 Q5(g), p. 22 (Al³⁺ + NaOH); Q5(d)–(e), pp. 20–21 (crystallisation); test results from SYL pp. 41–42 |

Definitions and lists elsewhere use syllabus wording (SYL pp. 9–32, cited on each section).

Page check: a script found where each cited question sits in the mark-scheme text and compared it with the page in the box. All 37 citations match. Two pages were corrected during this check: Ch9 (uses p. 24; cryolite/anodes pp. 24–25) and Ch11 (Paper 22 Q7–Q8 and Paper 21 Q7–Q8 were one page too early). Page breaks were confirmed by rendering MS 22 p. 24.

### Hand checks (calculations in notes and practice)

- Ch4: 4OH⁻ → O₂ + 2H₂O + 4e⁻; 40 cm³ H₂ ↔ 20 cm³ O₂.
- Ch5:
  - H₂ + Cl₂ −184 kJ/mol;
  - CH₄ combustion −818 (2648 − 3466);
  - NH₃ −93 (2253 − 2346);
  - 2H₂ + O₂ −486;
  - HBr −103 (629 − 732);
  - C₂H₄ combustion −1318 (3758 − 5076);
  - 2NH₃ decomposition +93; H–F bond 566; 2HCl decomposition +184;
  - pathway diagram E<sub>a</sub> 180, ΔH +70.
- Ch6: oxidation numbers Cr₂O₃ +3, SO₂ +4, PO₄³⁻ +5, KMnO₄ +7; rate 56/60 = 0.933 cm³/s.
- Ch7: CuSO₄·5H₂O 36.0% water; MgSO₄·7H₂O 51.2%; 2.50 g CuSO₄·5H₂O → 1.60 g anhydrous.
- Ch9: Zn + Cu²⁺ → Zn²⁺ + Cu; Mg + H₂O → MgO + H₂; blast furnace equations balanced.
- Ch10:
  - % N: NH₄NO₃ 28/80 = 35.0%; (NH₄)₂SO₄ 28/132 = 21.2%; KNO₃ 14/101 = 13.9%; (NH₄)₃PO₄ 42/149 = 28.2%;
  - 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂; 2CO + 2NO → 2CO₂ + N₂.
- Ch11:
  - C₁₀H₂₂ → C₈H₁₈ + C₂H₄; C₁₂H₂₆ → C₈H₁₈ + 2C₂H₄;
  - C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O; C₃H₇OH + 4½O₂ → 3CO₂ + 4H₂O;
  - C₇H₁₆; C₄H₉COOH = C₅H₁₀O₂;
  - every formula from the builder (CₙH₂ₙ₊₂, CₙH₂ₙ, CₙH₂ₙ₊₁OH, acids) checked for 1–4 C.
- Ch12:
  - 0.100 × 20.00/1000 = 0.00200 mol → NaOH 0.0800 mol/dm³;
  - quiz 0.200 × 15.00/1000 ÷ 0.0250 = 0.120 mol/dm³;
  - Na₂CO₃: 0.00450 mol HCl → 0.00225 mol → 0.0900 mol/dm³ × 106 = 9.54 g/dm³;
  - R<sub>f</sub> 2.0/8.0 = 0.25, 4.0/8.0 = 0.50, 6.0/8.0 = 0.75, 4.2/7.0 = 0.60.

### Fixes to Ch3 and the practice-paper template (changed after commit f933b78)

- **Answer lines were invisible in every printed practice paper.** The striped background did not print, so `.lines` is now a real 1.5px line (`#8a826f`) and `x2`/`x3` blocks are built from 2 or 3 single lines. Fixed in `ch03-practice.html` (the template) and in Ch1, Ch2 and Ch4. `ch03-practice.pdf` and `ch03-practice-answers.pdf` were reprinted.
- **Ch3 answers heading** split across two lines; fixed with `body.answers span.only-ans{display:inline}`.
- The practice builder (scratch tool, not in the repo) now expands `<div class="lines x2/x3">` into separate lines before writing, so every later paper has visible lines.

### Print fallbacks

Every "Try it" box must show something on paper: either a fixed copy of its diagram or a short printed summary. Ch6 (oxidation numbers), Ch7 (oxides) and Ch8 (Group I + water) were missing one; the summaries were added and the PDFs reprinted. A scan of all 12 pages in the browser now finds **no** "Try it" box without a print fallback. In Ch11 the molecule builder prints smaller, with a key of the two-carbon members.

### Phase 4 (continued) check

Every notes page opened in headless Chromium at 1440×900 and 390×844: **0 console errors, 0 page errors** for all 11 new chapters, and no page wider than the screen. On phones, the wide figures in Ch1–Ch3 scroll sideways inside their own box, as designed. Every interactive was screenshotted on a phone; at least one notes page and one practice or answers page per chapter were rendered to images and checked.

Fixed during the check:
- Ch4: ions overlapping (moved to a grid).
- Ch5: bond-table section rows aligned right; diagram labels tiny on phones.
- Ch6: misleading catalyst option on the CaCO₃ rate graph (replaced with "higher temperature").
- Ch7: pH tube labels overlapped; HTML tags in quiz text.
- Ch8: displacement grid overflowed on phones; ion charges ("Al3⁺" → "Al³⁺").
- Ch9: furnace labels hidden behind the equation box; layer "force" arrow unclear.
- Ch11: "C₁H₄O" → "CH₄O".
- Ch12: burette scale overlapped the flask; baseline label hit spot "X"; a double full stop.

## Catalyze Ink (handwriting tool for the decks)

### Stage 1: drawing layer and per-slide memory (Ch3 only, 2026-12-11)

| Where | Old → new | Reason |
|---|---|---|
| `_shared/ink/ink.js` (new) | — → shared Catalyze Ink module: ink layer inside the 1600×900 stage (scales with the slide), pen with pressure, gold highlighter, eraser (E or the pen's back end), laser, 5 colours (navy, gold, red, black, white), 3 sizes, floating toolbar (H hides), pen tap on the left/right slide edge = back/next | one shared pen for every deck instead of 12 copies |
| `_shared/ink/ink.js` | writing lost on reload → saved per slide in the browser and in `<deck>/slides/ink.json` | Sakib asked for annotations that survive a refresh |
| `_shared/ink/helper/` (new) | — → `ink-helper.ps1` + `Start Ink Helper.cmd`: local server on localhost:5071 (local pages only) that saves/loads `ink.json`, one dated backup per day in `ink-backups/` | browsers cannot write files on their own; nothing installed (Windows PowerShell) |
| `_shared/ink/tools/swap-old-pen.py` (new) | — → script that removes a deck's old inline pen and adds the one-line include | for the Stage 4 roll-out |
| Ch3 `slides/index.html` | old inline pen (ink/laser canvases, tool buttons, ink JS, keys P M E L V 1–5 [ ] Z C) → removed; `<script src="../../_shared/ink/ink.js"></script>` added; help panel updated | replaced by Catalyze Ink |
| Ch3 hotkeys | C = clear slide → X = clear slide (C is kept free for "convert now" in Stage 3); Z / Ctrl+Z undo kept; V cursor removed (the mouse never draws now, the pen does) | Sakib's spec |

### Stage 2: recogniser test (2026-12-11)

| Where | Old → new | Reason |
|---|---|---|
| `_shared/ink/helper/recognize.ps1` (new) | — → Windows handwriting recognition (built into Windows, nothing installed): modern API, classic API with and without dictionary, whole-line and word-by-word alternatives | the offline, free recogniser to test |
| `_shared/ink/helper/ink-helper.ps1` | save/load only → also `POST /recognize` and `POST /samples` | slides and the test page reach the recogniser through the helper |
| `_shared/ink/chem-pick.js` (new) | — → chemistry-aware chooser: picks the best reading among the recogniser's alternatives; fixes a misread (CI → Cl, H20 → H₂O, ZNH3 → 2NH₃) only when the fix is a formula used in the course; otherwise marks it "not sure" (ink stays) | never guess chemistry |
| `_shared/ink/vocab.js` + `tools/build-vocab.js` (new) | — → 324 formulas and ions collected from the 12 decks | the course's own vocabulary for the chooser |
| `_shared/ink/test/` (new) | — → `samples.html` (Sakib writes the 9 test samples twice), `make-synthetic.js` + `targets.json` (synthetic handwriting), `bench.js` (accuracy table → `results-*.md`) | Stage 2 accuracy test |

### Stage 3: ink → text, shapes, symbols, chemistry formatting (Ch3, 2026-12-11)

| Where | Old → new | Reason |
|---|---|---|
| `_shared/ink/ink.js` | ink only → after a pause (1 s; 0.6/1/1.5/2.5 s on the toolbar) the last writing is recognised and fades into text in a handwriting font (Windows "Ink Free", Stage 4 adds the 4 bundled fonts) at the same place, size and colour | Sakib's main request |
| `_shared/ink/ink.js` | — → Ctrl+Z turns text back into ink (and it stays ink); hold Space while writing = keep as ink (a quick Space tap still goes to the next step); C = convert now; "Aa" toolbar switch turns conversion off | control while recording |
| `_shared/ink/ink.js` | — → unsure readings keep the ink and get a small gold "?" (tap: "Use it" / "Keep ink"); "?" is hidden when the toolbar is hidden (H), so never on camera | never guess chemistry |
| `_shared/ink/shapes.js` (new) | — → straight lines, arrows (one stroke, or line + separate head), circles/ellipses, boxes and triangles are neatened; inside a line of writing: → ⇌ ↑ ↓ Δ ✓ ✗ become symbols; big or unclear drawings stay ink | diagrams stay diagrams |
| `_shared/ink/chem-format.js` (new) | — → H2O → H₂O, NH4Cl → NH₄Cl, Fe3+ → Fe³⁺, SO42- → SO₄²⁻, NO3- → NO₃⁻, cm3 → cm³, dm3 → dm³, -> → →, <=> → ⇌, 2e- → 2e⁻, state symbols kept | chemistry formatting |
| `_shared/ink/corrections.js` (new) | — → Sakib's own list of misread → meant, plus extra formulas | his common misreads |
| `_shared/ink/helper/ink-helper.ps1` | — → also serves the decks read-only at http://localhost:5071/ (deck list at /); `Start Ink Helper.cmd` opens it | the page and helper on one address: no browser "local network" blocking (Sakib's test page could not save from file://) |
| Ch3 help panel | — → C, hold Space, Ctrl+Z text-to-ink lines | new keys |

### Stage 4: fonts, PDF export, all 12 decks (2026-12-11)

| Where | Old → new | Reason |
|---|---|---|
| `_shared/ink/fonts/` (new) | — → Caveat, Patrick Hand, Kalam, Architects Daughter (.ttf, SIL OFL 1.1, licence files beside them, from github.com/google/fonts) + `fonts.css`; slot for Sakib's own `my-handwriting.ttf` | 4 free handwriting fonts, offline; Sakib OK'd the download ("go Stage 4") |
| `_shared/ink/ink.js` | Ink Free only → **Ff** button picks the font for new text (default Caveat) | look |
| `_shared/ink/ink.js`, `tools/export-pdf.js` (new), helper `/export` | — → **PDF** button: whole lesson, every slide in its final state with ink (+ added whiteboards), saved to `chNN-…/exports/chNN-…-annotated-<date>.pdf` | export per lesson |
| `_shared/ink/ink.js` | toolbar one column → two columns when the screen is short | it no longer ran off a 720 px screen |
| `_shared/ink/ink.js` | pen drew on `.ctrl` panels → pen works the controls there (as the old pen did) | Ch1–Ch12 sliders |
| `_shared/ink/chem-pick.js` | "2NH3+ H2O" → NH₃⁺ → "2NH₃ + H₂O" (a + stuck to a known neutral formula before another species is the plus sign) | seen in the PDF test |
| `ch01`, `ch02`, `ch04`–`ch12` `slides/index.html` | old built-in pen (canvas#ink, laser, pen buttons, P M E L V Z C keys) → removed; Catalyze Ink loaded with one line; help panel lists the new keys. C (was clear) → X clears; C converts | one shared pen for every deck |
| `_shared/ink/tools/swap-old-pen.py` | — → also handles Ch1's older layout and Ch2's laser line inside its animation loop | rollout |
| `_shared/ink/README.md` (new) | — → how to start, keys, conversion, corrections, fonts, PDF, saving | README |
