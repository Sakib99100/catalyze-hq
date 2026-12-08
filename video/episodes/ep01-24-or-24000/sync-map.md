# Ep. 1 sync map, draft v2 (voice_clean_v2.wav, 62.6 s; video 63.2 s)

Voice edit (Sakib's recording only, nothing generated): `work/voice_raw.wav` → "divided" cut (raw 45.10–45.88 s) → pauses tightened to 0.12 s between phrases, 0.22 s at section changes, 0.30 s around "Bhul!" (`work/tighten_v2.py`) → same clean-up chain as v1 → tempo ×1.06 (the maximum allowed, pitch unchanged) → −16 LUFS. The final mix (`work/mix_v2.py`) is −14.0 LUFS, peak −1.6 dB.

Word times are from faster-whisper `small` on the v2 voice (`work/clean_words_v2.json`). They were cross-checked against v1's hand-checked times mapped through the edit (`work/map_v1_v2.py`); the two agree within 0.1 s except "two" (L5), where Whisper's time is used. Beat time is when the element **lands** (the end of a slam or pop, or the moment a count stops).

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

## Beats
| Line | Start | End | Key word | Key word time | Beat | Beat time | Difference |
|---|---|---|---|---|---|---|---|
| L1 | 0.00 | 2.68 | "twenty-four" | 0.00 | "24" in red | 0.00 | 0.00 |
| L1 | | | "lost" | 1.80 | "or 24 000?" slams + thump | 1.80 | 0.00 |
| L2 | 3.00 | 6.21 | "flagged" | 4.52 | Examiner card pops + pop | 4.52 | 0.00 |
| L3 | 6.73 | 12.75 | (line start) | 6.73 | Question card (whoosh 6.50) | 6.55 | −0.18 (lands as he starts) |
| L3 | | | "centimetre cubed" | 12.06 | Gold circle on cm³ | 12.06 | 0.00 |
| L4 | 13.03 | 20.70 | "zero point zero two" | 18.68 → "two" 19.98 | "= 0.0200 mol" counts, lands | 18.68 → 19.98 | 0.00 |
| L5 | 21.12 | 27.71 | "two" | 24.06 | CaO splits into 2 NH₃ | 24.06 | 0.00 |
| L5 | | | "zero point zero four" | 25.24 → "four" 26.36 | "n(NH₃) = 0.0400 mol" counts, lands | 25.24 → 26.36 | 0.00 |
| L6 | 27.89 | 38.61 | "trap" | 28.12 | "THE TRAP" | 28.12 | 0.00 |
| L6 | | | "zero point nine six" | 33.46 | "= 0.96" writes on | 33.46 | 0.00 |
| L6 | | | "Bhul" | 35.24 | Red ✗ + "Bhul!" slam, thump, 3 px shake | 35.24 | 0.00 |
| L6 | | | "decimetre cubed" | 37.18 | Red tag "← dm³!" | 37.18 | 0.00 |
| L7 | 39.02 | 47.43 | (line start) | 39.02 | Strike-through + 1 dm³ cube | 39.00 | −0.02 |
| L7 | | | "twenty-four thousand" | 42.10 | Cube splits (ticks as it re-forms) + "V = 0.0400 × 24 000" | 42.10 | 0.00 |
| L7 | | | "centimetre cubed" | 42.96 | "= 1000 cm³" | 42.96 | 0.00 |
| L7 | | | "nine hundred and sixty" | 44.72 | "= 960 cm³" gold box + ding (✓ 44.87) | 44.72 | 0.00 |
| L8 | 47.61 | 50.97 | "decimetre cubed" | 48.38 | Pill 1 "dm³ →" slides in | 48.38 | 0.00 |
| L8 | | | "twenty-four" | 50.08 | "× 24" lands + ding | 50.08 | 0.00 |
| L9 | 51.10 | 54.05 | "centimetre cubed" | 51.58 | Pill 2 "cm³ →" slides in | 51.58 | 0.00 |
| L9 | | | "twenty-four thousand" | 52.98 | "× 24 000" lands + ding | 52.98 | 0.00 |
| L10 | 54.57 | 62.16 | "unit" | 55.60 | "UNIT FIRST" banner + molecules pulse | 55.62 | +0.02 |
| L10 | | | "Want more traps" | 56.54 | End card: whoosh 56.52, navy wipe 56.69 | 56.69 | +0.15 |
| L10 | | | (logo) | | Logo pops 57.40, chime 57.61 | | |
| L10 | | | "WhatsApp" | 60.00 | WhatsApp button pops | 59.98 | −0.02 |
| L10 | | | "BATCH" | 61.54 | DM "BATCH" line shown (from 60.53) | 60.53 | (already on screen) |

All word beats are within 0.1 s. The end-card timing is fixed by the reel_01 component, so it is set to land the WhatsApp button on "WhatsApp". The whoosh starts on "Want".

"divided" check: L6 reads "zero point zero four times twenty-four". "divided by 56" in L4 is kept on purpose.
Unclear: near 59.6 s, Whisper hears "Done only" before "WhatsApp". It isn't shown on screen. If it's a slip, re-record only the last line (L10).
