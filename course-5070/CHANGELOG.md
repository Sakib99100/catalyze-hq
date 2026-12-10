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
