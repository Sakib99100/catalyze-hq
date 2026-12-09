# Ep. 1 sync map, draft v5 (voice_clean_v2.wav, 62.16 s of voice; video 62.47 s)

v5 = v4 + polish pass (Sakib, 2026-12-09): same voice, mix (`assets/mix_v4.m4a`) and beat times; new beats are added below. Measured on `out/ep01_draft_v5.mp4`: −14.0 LUFS, true peak −1.7 dBTP, 62.47 s, no black frames.

v4 = v3 with a shorter "UNIT FIRST" hold (Sakib, 2026-12-09): it lands 55.62 and holds 1.09 s; the navy wipe starts 56.71 so the WhatsApp button lands on "WhatsApp". The corner logo fades at the wipe start, as in reel_01.

Voice: unchanged from v2 (Sakib's recording only; `work/tighten_v2.py`, tempo ×1.06, see v2 notes in git history). Mix: `work/mix_v4.py` → `assets/mix_v4.m4a`. Measured on `out/ep01_draft_v4.mp4`: −14.0 LUFS integrated, true peak −1.7 dBTP, 62.47 s, no black frames.

Word times: faster-whisper `small` on the v2 voice (`work/clean_words_v2.json`), cross-checked against v1's hand-checked times. **Beat time = the moment the element is readable on screen** (end of a pop, peak of a back.out, end of a slam). Text pops (`POP`) start 0.08 s before the word and finish 0.04 s after it.

## Lines
| # | Start | End | What Sakib says |
|---|---|---|---|
| L1 | 0.00 | 2.68 | "Twenty-four, Bhai, and you just lost the mark." |
| L2 | 3.00 | 6.21 | "Cambridge examiners actually flagged this in June 2024." |
| L3 | 6.73 | 12.75 | "Here is the question: 1.12 grams of calcium oxide makes ammonia. Find the volume in centimetre cubed." |
| L4 | 13.03 | 20.70 | "Step one: moles of calcium oxide, 1.12 divided by 56, zero point zero two moles." |
| L5 | 21.12 | 27.71 | "The ratio: one calcium oxide, two ammonia, so zero point zero four moles of ammonia." |
| L6 | 27.89 | 38.61 | "The trap. Most students do zero point zero four times twenty-four: zero point nine six. Bhul! That answer is in decimetre cubed." |
| L7 | 39.02 | 47.43 | "The question wants centimetre cubed. One mole of gas is twenty-four thousand centimetre cubed, so the answer is nine hundred and sixty centimetre cubed." |
| L8 | 47.61 | 50.97 | "Answer in decimetre cubed? Multiply by twenty-four." |
| L9 | 51.10 | 54.05 | "Answer in centimetre cubed? Multiply by twenty-four thousand." |
| L10 | 54.57 | 62.16 | "Always check the unit first. Want more traps like this? Catalyze Academy … WhatsApp us or DM BATCH." |

## Beats (line | key word time | beat time | difference)
| Line | Key word | Key word time | Beat | Beat time | Difference |
|---|---|---|---|---|---|
| L1 | "twenty-four" | 0.00 | "24" in red | 0.00 | 0.00 |
| L1 | "lost" | 1.80 | "or 24 000?" slams + thump | 1.80 | 0.00 |
| L2 | "flagged" | 4.52 | Examiner card pops + pop | 4.52 | 0.00 |
| L3 | (line start) | 6.73 | Question card fades in, already in place (whoosh 6.45) | 6.78 | +0.05 |
| L3 | "centimetre cubed" | 12.06 | Card dims, gold marker under cm³ (11.98–12.20), hand-drawn ring closes (12.04–12.46), cm³ pulses | 12.06 | 0.00 |
| L3→L4 | (line end 12.75) | | Card holds to 13.02; CaO rises out of the flask as it fades (12.98–13.40) | 13.02 | |
| L4 | "moles of calcium oxide" | 14.12 | "n(CaO) =" | 14.16 | +0.04 |
| L4 | "1.12" | 15.42 | "1.12" | 15.46 | +0.04 |
| L4 | "divided" | 16.24 | "÷" | 16.28 | +0.04 |
| L4 | "56" | 17.38 | "56" | 17.42 | +0.04 |
| L4 | "zero point zero two" | 18.68 | "= 0.0200 mol" pops in complete (no count-up); gold marker under it 18.80 | 18.72 | +0.04 |
| L5 | "ratio" | 21.44 | "CaO : NH₃ =" | 21.48 | +0.04 |
| L5 | "one" | 21.86 | "1" | 21.90 | +0.04 |
| L5 | "two" | 24.06 | CaO splits straight into 2 NH₃ with a gold burst (23.94 → 24.38), ": 2" pops | 24.10 | +0.04 |
| L5 | "zero point zero four" | 25.24 | "n(NH₃) = 0.0400 mol" pops in complete; gold marker 25.36 | 25.28 | +0.04 |
| L6 | "trap" | 28.12 | "THE TRAP" badge | 28.12 | 0.00 |
| L6 | "zero point zero four" | 30.24 | "V = 0.0400" + gas jar "0.0400 mol NH₃" (jar 30.16–30.48) | 30.28 | +0.04 |
| L6 | "times" | 32.10 | "×" | 32.14 | +0.04 |
| L6 | "twenty-four" | 32.44 | "24" + chip "1 mol gas = 24 dm³" | 32.48 | +0.04 |
| L6 | "zero point nine six" | 33.46 | "= 0.96" | 33.50 | +0.04 |
| L6 | "Bhul" | 35.24 | Red ✗ + "Bhul!" slam, thump, 3 px shake | 35.24 | 0.00 |
| L6 | "decimetre cubed" | 37.18 | Red tag "← dm³!" | 37.22 | +0.04 |
| L7 | (line start) | 39.02 | Strike-through + 1 dm³ cube | 39.05 | +0.03 |
| L7 | "twenty-four thousand" | 42.10 | Cube splits + "V = 0.0400 × 24 000" (ticks as it re-forms from 42.48) | 42.14 | +0.04 |
| L7 | "centimetre cubed" | 42.96 | "1 dm³" slides left, "= 1000 cm³" fades in | 43.00 | +0.04 |
| L7 | "nine hundred and sixty" | 44.72 | "= 960 cm³" gold box + ding + gold pulse ring (✓ 44.87, shine 45.05) | 44.72 | 0.00 |
| L8 | "decimetre cubed" | 48.38 | 960 box shrinks up while pill 1 "dm³ →" slides in | 48.42 | +0.04 |
| L8 | "twenty-four" | 50.08 | "× 24" lands + ding | 50.08 | 0.00 |
| L9 | "centimetre cubed" | 51.58 | Pill 2 "cm³ →" slides in | 51.62 | +0.04 |
| L9 | "twenty-four thousand" | 52.98 | "× 24 000" lands + ding | 52.98 | 0.00 |
| L10 | "unit" | 55.60 | "UNIT FIRST" banner + molecules pulse | 55.62 | +0.02 |
| L10 | "Want more traps" | 56.54 | End card: whoosh 56.54, navy wipe starts | 56.71 | +0.17 (whoosh on the word; the wipe follows the reel_01 −0.17 s cue) |
| L10 | (logo) | | Logo pops 57.42, chime 57.63 | | |
| L10 | "WhatsApp" | 60.00 | WhatsApp button pops | 60.00 | 0.00 |
| L10 | "BATCH" | 61.54 | DM "BATCH" line shown (from 60.55) | 60.55 | (already on screen) |
| | (last word ends) | 62.16 | Video ends | 62.47 | 0.30 s silence |

Over 0.15 s: only the wipe, by 0.17 s. The whoosh lands on "Want"; the wipe starts 0.17 s later because the end-card component pairs them that way (reel_01). End card is 5.76 s (reel_01: 6.51 s); the DM line is on screen 1.92 s (HyperFrames wants 2.0 s for a closing line).

"divided" check: L6 reads "zero point zero four times twenty-four". "divided by 56" in L4 is kept on purpose.
Unclear: near 59.6 s, Whisper hears "Done only" before "WhatsApp". It isn't shown on screen. If it's a slip, re-record only the last line (L10).

Chemistry added in v5 for Sakib to check: the gas jar label "0.0400 mol NH₃" and the chip "1 mol gas = 24 dm³" (molar volume at r.t.p., 0620 syllabus).
