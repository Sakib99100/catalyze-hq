# course-5070: Step 1 plan (waiting for Sakib's OK)

## 1. Decks found (copied into `00-originals/`, read-only)

All decks are **claude.ai artifacts in HTML**: one `index.html` (slides, simulations and pen toolbar built in) plus `logo-full.png` and `logo-mark.png`. None are PowerPoint or PDF. Each file was copied byte for byte from the live artifact; its sha256 matches the artifact's, and `SOURCE.txt` in each folder names the artifact. Slide counts are `<section class="slide">` elements, so they include title, cover, question-bank and blank note slides.

| Ch | Folder | Artifact title | Slides | Template |
|---|---|---|---|---|
| 1 | ch01-states-of-matter | States of Matter Lecture | 17 | old dark template, IGCSE 0620 title, no logo files |
| 2 | ch02-atoms-elements-compounds | Atoms, Elements and Compounds (**public link**) | 61 | white Catalyze template |
| 3 | ch03-stoichiometry | Stoichiometry | 43 | white |
| 4 | ch04-electrochemistry | Electrochemistry | 52 | white |
| 5 | ch05-energetics | Energetics | 33 | white |
| 6 | ch06-chemical-reactions | Chemical Reactions | 53 | white |
| 6+ | ch06-collision-theory-lab | Collision Theory Lab (one-page simulation) | 1 page | separate |
| 7 | ch07-acids-bases-salts | Chapter 7: Acids, Bases and Salts | 45 | white |
| 8 | ch08-periodic-table | Chapter 8: The Periodic Table | 36 | white |
| 9 | ch09-metals | Chapter 9: Metals | 37 | white |
| 10 | ch10-environment | Chapter 10: Chemistry of the Environment | 31 | white |
| 11 | ch11-organic | Chapter 11: Organic Chemistry | 46 | white |
| 12 | (none) | n/a | 0 | new deck in the white template |

Also found, not copied: "Class 1 Script, Elements, Compounds and Mixtures (Ch 2.1)", a Docs artifact.

## 2. Blockers before Phase 1

1. **Decks: done.** Copied into `00-originals/` (section 1).
2. **Syllabus: done.** `00-sources/5070-syllabus-2026-2028.pdf` (version 1, Sept 2023). Section 4 below now uses it.
3. **Examiner reports:** none available. Wording checks will use the mark schemes only. Only the M/J 2026 schemes have full ALLOW/REJECT notes; older ones list accepted answers only.

## 3. Sources already in place

- `00-sources/mark-schemes/`: 79 mark-scheme PDFs, 2016–2026 (31 MB). O/N 2023 and the w16 ms_21 are missing.
- `REVIEW.md`: the review, saved word for word, plus a **correction section**. Checking the 2026 mark-scheme text showed that:
  - the Ch4 cryolite line and the Ch7 oven line are **already acceptable**, so they get small clarity edits only;
  - "mobile electrons", "small space between particles", "more chance of collision" and "heat to dryness" are **confirmed**.

## 4. Missing or thin syllabus points per chapter

Checked against the **5070 syllabus for 2026–2028** (`00-sources/5070-syllabus-2026-2028.pdf`, subject content pp. 12–33, qualitative-analysis notes pp. 41–42), compared with my reading of each live deck. "Check" means the point is probably inside an interactive panel I could not read word for word; I will confirm it in the downloaded file.

| Ch | Syllabus point | Deck status |
|---|---|---|
| 1 | 1.1–1.2 | all covered |
| 2 | 2.5.2 dot-and-cross for CH₃OH, C₂H₄, O₂, CO₂, N₂ | check the picker includes all of these |
| 2 | 2.6.2 graphite as lubricant **and electrode**; diamond in cutting tools | check |
| 2 | 2.7.1 metallic bonding = attraction between positive ions and a "sea of delocalised electrons" | covered. The syllabus itself uses "delocalised" for the *structure*; the 2026 MS wants "**mobile** electrons" for *conductivity*. Fix keeps both |
| 3 | 3.1–3.3 | all covered. The syllabus defines Ar as "average mass of the isotopes … compared to 1/12 of ¹²C"; deck matches, so the earlier "weighted average" note is optional, not a fix |
| 4 | 4.1, 4.2 | all covered |
| 4 | simple (galvanic) cells | **not in the 5070 syllabus**; keep as extra or mark "not examined" (your choice) |
| 4/9 | cryolite and aluminium extraction | syllabus places it in **9.6** (Metals); the Ch4 slide is extra |
| 5 | 5.1 | all covered |
| 6 | 6.3.2 reversible reactions incl. **cobalt(II) chloride** as well as copper(II) sulfate | check CoCl₂ is shown |
| 7 | 7.3.5 water of crystallisation incl. **CoCl₂·6H₂O** | check |
| 7 | 7.3.1 soluble salts with excess metal, base, carbonate, and by titration; 7.3.2 precipitation | covered (Methods A/B/C) |
| 8 | 8.1–8.5 | all covered; Period 3 oxide row fix only |
| 9 | 9.6.3(b) why the **carbon anodes are replaced** (they react with oxygen to form CO₂) | check |
| 9 | 9.2 uses: aluminium for aircraft, overhead cables, food containers; copper wiring | covered |
| 10 | 10.1.3 **why distilled water, not tap water, is used in practical work** | **not seen: add** |
| 10 | 10.1.6 "Details of the eutrophication process are **not** required" | deck teaches eutrophication: keep short or mark "not examined" |
| 10 | 10.3.2(c) methane sources; 10.3.3(c) particulates → respiratory problems and cancer; 10.3.5(a) livestock farming, hydrogen as strategies | check the picker/sort lists these |
| 11 | 11.2.1 naming **but-1-ene / but-2-ene, propan-1-ol / propan-2-ol, butan-1-ol / butan-2-ol** | **thin**: the naming slide has stems + endings, not position numbers. Add |
| 11 | 11.1.1 structural formula is "an unambiguous description", e.g. CH₂=CH₂, CH₃CH₂OH, CH₃COOCH₃ | check |
| 11 | 11.4.4 substitution limited to **monosubstitution** | deck has "Substitute again" (beyond syllabus); label it |
| 11 | 11.7.1 acid + metal/base/carbonate "including names and formulae of the salts" (ethanoates) | check |
| 11 | 11.8.4 condensation polymer ↔ monomers **in both directions** (polyamide from dicarboxylic acid + diamine; polyester from dicarboxylic acid + diol) | **thin**: only the forward animation; working backwards exists for addition only. Add |
| 11 | 11.8.11 amino-acid general structure (H₂N–CHR–COOH) | check |
| 11 | 11.8.9 "full name for PET … is **not** required" | deck fine |
| 12 | **whole chapter** (no deck): 12.1 apparatus (stop-watch, thermometer, balance, burette, volumetric pipette, measuring cylinder, gas syringe), advantages/disadvantages of methods, definitions of solvent, solute, solution, saturated solution, residue, filtrate; 12.2 titration (burette, pipette, indicator, end-point); 12.3 paper chromatography, **locating agents (specific agents not required)**, pure vs impure, Rf; 12.4 suitable solvent, filtration, crystallisation, simple and fractional distillation, choosing a method, purity from m.p./b.p.; 12.5 anions (carbonate, Cl⁻/Br⁻/I⁻, nitrate, sulfate, **sulfite**), cations with NaOH and NH₃ (Al³⁺, NH₄⁺, Ca²⁺, **Cr³⁺**, Cu²⁺, Fe²⁺, Fe³⁺, Zn²⁺), gases (NH₃, CO₂, Cl₂, H₂, O₂, **SO₂**), **flame tests are in the syllabus** (Li⁺ red, Na⁺ yellow, K⁺ lilac, Ca²⁺ orange-red, Ba²⁺ light green, Cu²⁺ blue-green) | build from the syllabus tables on pp. 41–42 |

**Wording note for Ch12.** The syllabus test table says CO₂ "turns limewater **milky**". The 2026 MS (5070/21, MS line "IGNORE goes milky/cloudy precipitate") is about describing a *precipitate* in a different question, where "white precipitate" is needed. So the deck will say: limewater turns milky (CO₂ test, syllabus wording); precipitates are described by colour, e.g. "white precipitate".

## 5. How each phase will run

- **Phase 1 (Ch1–10 fixes):**
  - edit copies in `chNN/slides/index.html`, keeping your design, animations and simulations;
  - log every edit in CHANGELOG.md with slide number, old → new, reason and source (file and page);
  - put any unconfirmed wording in TO-VERIFY.md instead of changing it.
- **Phase 2:** Ch11 expansion, with new slides tagged "NEW".
- **Phase 3:** new Ch12 deck in the white template.
- **Phase 4:**
  - Ch3 first as the model: interactive notes, A4 PDF notes, practice PDF and answers PDF;
  - then the other chapters from the approved template.
- **Tools:** only what is already installed.
  - PDFs are printed from HTML with Playwright/Chromium.
  - Pages are checked with the Windows PDF renderer and Playwright screenshots (desktop and mobile, console errors).
  - Nothing new is installed.
- **Git:** one commit per phase, on your OK. Proposal: git-ignore `00-sources/mark-schemes/`, because these are third-party Cambridge PDFs (31 MB).
- **Branding:**
  - colours from CLAUDE.md (navy #002141, gold #E3B55B, cream #F6F1E7);
  - logo from `video/brand/logo/`;
  - credit line exactly as you wrote it.
