# Ep. 2 sync map, take 1 (Rell3.wav → work/voice_clean.wav, 59.7 s)

Voice edit (Sakib's recording only, nothing generated): `work/voice_raw.wav` (96.0 s) → stray sounds after "Academy" cut (raw 89.6 s+) → pauses 0.12 s / 0.22 s at line changes / 0.30 s around "44 … grams?" and "Bhul!" (`work/tighten.py`, 63.3 s) → reel.md chain (high-pass 85 Hz, light noise reduction, −2.5 dB 250 Hz, +3 dB 3.2 kHz, +2 dB 9.5 kHz, de-esser, 3:1 compressor) → tempo ×1.06 (the maximum, pitch unchanged) → −16 LUFS, peak −1.4 dB. No clap in the take; no clipping.

Word times: faster-whisper `small`, transcribed phrase by phrase on the raw take and mapped through the edit (`work/tmap.json`, ÷1.06), cross-checked with a whole-file pass on the clean voice (`work/clean_words.json`). They agree within about 0.1–0.2 s.

## Lines (clean-voice seconds; the video uses the same clock)
| # | Start | End | What Sakib says (best reading) | Wording / pronunciation check |
|---|---|---|---|---|
| L1 | 0.05 | 3.25 | "Mr of carbon dioxide is 44 … grams?" | OK |
| L2 | 3.70 | 9.90 | "Think again, Bhai. Exam(iners) actually test this. A student **write** g after Mr. What's wrong?" | **"write" → "writes"**; "examiners actually test this" unclear (heard "exam actualities") |
| L3 | 10.04 | 14.95 | "Mr is relative formula mass. Relative to what? One-twelfth of a carbon-12 atom." | **"relative formula mass" unclear** (heard "ready for one of us") — key word |
| L4 | 15.29 | 20.60 | "Add the Aᵣ values: carbon 12, plus 2 oxygen, 16 each: 44." | **"Add the A-r values" unclear** (heard "edit the error / added the air values") |
| L5 | 21.52 | 29.30 | "So one carbon dioxide is 44 times heavier than that tiny unit. Times heavier is a comparison." | OK |
| L6 | 29.68 | 35.50 | "Like saying your bag is twice as heavy as mine. Twice has no unit, right?" | OK |
| L7 | 35.82 | 41.60 | "So Mr is equal to 44 grams? Bhul! Mr is just 44." | OK |
| L8 | 42.11 | 50.90 | "Grams come in with the mole. One mole of carbon dioxide **with 44 gram**. That's molar mass: 44 grams per mole." | **"with 44 gram" → "has a mass of 44 grams"**; "grams per mole" unclear (heard "bar moon") — key word |
| L9 | 51.06 | 55.50 | "Mr: no unit. Molar mass: **gram** per mole. Mass: grams." | **"gram" → "grams"**; "Mr, no unit" unclear (heard "new emit") — key word |
| L10 | 56.06 | 59.10 | "So, want more traps like this? Follow Catalyze Academy." | "want more traps" unclear (heard "what more draft"); **no "WhatsApp" / "DM BATCH" spoken** |

## Key words
| Line | Key word | Time (s) | Beat (planned) |
|---|---|---|---|
| L1 | "forty-four" | 1.96 | "Mr = 44" navy |
| L1 | "grams" | 2.88 | red "g" slams + thump, "?" pulses |
| L2 | "test" | 5.60 | exam-style card pops + pop |
| L2 | "g" | 7.40 | "g" in the card highlighted |
| L3 | "relative" | 10.62 | "relative" highlighted |
| L3 | "one-twelfth" | 12.68 | carbon-12 atom splits into 12; one slice gold "1 unit" |
| L4 | "twelve" | 17.28 | C atom + "12" |
| L4 | "sixteen" | 18.86 | O + O + "16", "16" |
| L4 | "forty-four" | 20.38 | "12 + 16 + 16 = 44" |
| L5 | "forty-four times heavier" | 23.43 | balance levels with 44 slices, "44×" |
| L5 | "comparison" | 28.51 | "a comparison" |
| L6 | "twice" | 31.85 | two bags, "2×" |
| L6 | "no unit" | 34.40 | "kg" crossed out |
| L7 | "grams" | 38.08 | "Mr = 44 g" |
| L7 | "Bhul" | 38.95 | red ✗ stamp + thump + shake |
| L7 | "forty-four" | 41.16 | "Mr = 44" gold box + ✓ + ding |
| L8 | "mole" | 44.07 | "1 mol CO₂" bag drops on the scale |
| L8 | "forty-four grams" | 46.61 | display "44 g" |
| L8 | "molar mass" | 48.20 | label "molar mass" |
| L8 | "grams per mole" | 49.47 | "M = 44 g/mol" gold |
| L9 | "no unit" | 51.53 | pill "Mᵣ → no unit" + ding |
| L9 | "grams per mole" | 53.26 | pill "M → g/mol" + ding |
| L9 | "grams" | ≈55.0 | pill "mass → g" + ding (time unsure) |
| L10 | "BATCH" | — | not spoken in this take |

## Length
Voice 59.7 s at the maximum allowed tempo. With "SAME NUMBER, DIFFERENT MEANING" held 2 s and a 6–7 s end card, the reel would be about **64 s**, against the 50–53 s target. Reaching 53 s needs about 13 s less voice, which means fewer words, not faster editing.

A shorter script for a re-record (about 45 s of voice, so 51–53 s in total) is in `script_v2_proposal.md`.

## Draft 1 build (2026-12-09): `out/ep02_draft.mp4`
Faceless, 1080×1920, 30 fps, 63.93 s. Audio `assets/mix.m4a` (`work/mix.py`): voice + local SFX, no music (`video/brand/music/` is empty). −14.0 LUFS, peak −1.4 dB, 0 black frames.
Scenes: hook 0–10.0 · setup (C-12 atom → 12 slices) 9.9–15.3 · add the Aᵣ values (CO₂ builds) 15.0–21.6 · balance (44 units, then two bags) 21.2–36.5 · trap (Mᵣ = 44 g → ✗ Bhul! → Mᵣ = 44) 35.5–42.3 · 1 mol on a scale (44 g, M = 44 g/mol) 41.9–51.1 · takeaway pills + banner 50.9–58.3 · end card wipe 57.40.
Beat = the moment the visual is fully in. Every beat is within 0.15 s of its word (largest +0.14). Full table: `work/sync_table_draft1.md`.

| Line | Key word | Word time (s) | Visual | Beat time (s) | Diff (s) | Flag |
|---|---|---|---|---|---|---|
| L1 | Mr | 0.05 | Mr pops in | 0.10 | +0.05 |  |
| L1 | forty-four | 2.00 | = 44 | 2.04 | +0.04 |  |
| L1 | grams | 2.92 (onset 2.96) | red g slams + thump + shake | 2.92 | +0.00 |  |
| L2 | test | 5.60 (onsets 5.42/5.72) | exam-style card + pop | 5.60 | +0.00 |  |
| L2 | g | 7.42 | card's g marked red | 7.56 | +0.14 |  |
| L2 | What's wrong | 9.32 | ? pulses | 9.32 | +0.00 |  |
| L3 | relative | 10.66 | 'relative' marked | 10.68 | +0.02 |  |
| L3 | one-twelfth | 12.72 | atom splits into 12 | 12.74 | +0.02 |  |
| L3 | (one-twelfth) | 13.06 | gold slice + '1 unit' | 13.11 | +0.05 |  |
| L3 | carbon-12 atom | 13.94 | caption 1 unit = 1/12 | 13.98 | +0.04 |  |
| L4 | twelve | 17.26 | C atom + 12 + eq '12' | 17.30 | +0.04 |  |
| L4 | sixteen | 18.95 (mapped 18.86) | O, O + 16, 16 | 18.99 | +0.04 |  |
| L4 | forty-four | 20.36 | = 44 | 20.40 | +0.04 |  |
| L5 | forty-four times | 23.44 | beam level + 44× + pop | 23.44 | +0.00 |  |
| L5 | tiny unit | 25.92 | '1 unit' tag | 26.06 | +0.14 |  |
| L5 | comparison | 28.54 | 'a comparison' pill | 28.60 | +0.06 |  |
| L6 | twice | 31.88 | 2× slams | 31.88 | +0.00 |  |
| L6 | mine | 33.42 | kg | 33.54 | +0.12 |  |
| L6 | no unit | 34.44 | kg crossed + 'no unit' | 34.56 | +0.12 |  |
| L7 | MR | 36.58 | Mr = | 36.62 | +0.04 |  |
| L7 | 44 | 37.74 | 44 | 37.78 | +0.04 |  |
| L7 | grams | 38.16 | red g | 38.16 | +0.00 |  |
| L7 | Bhul | 39.02 (onset) | ✗ + Bhul! + thump + shake | 39.00 | -0.02 |  |
| L7 | forty-four | 41.18 | gold Mr = 44 box + ding | 41.30 | +0.12 |  |
| L8 | mole | 43.94 (onset) | 1 mol bag lands + thump | 43.94 | +0.00 |  |
| L8 | forty-four grams | 46.70 | scale shows 44 g | 46.74 | +0.04 |  |
| L8 | molar mass | 48.18 | MOLAR MASS | 48.22 | +0.04 |  |
| L8 | grams per mole | 49.52 | M = 44 g/mol + ding | 49.52 | +0.00 |  |
| L9 | no unit | 51.62 | pill Mr → no unit + ding | 51.74 | +0.12 |  |
| L9 | gram per mole | 53.32 | pill M → g/mol + ding | 53.44 | +0.12 |  |
| L9 | grams | 55.12 | pill mass → g + ding | 55.24 | +0.12 |  |
| L9 | (after grams) | ~55.4 | SAME NUMBER banner | 55.42 | +0.02 |  |
| L10 | — | 57.40 | end-card wipe (banner held 1.98 s) | 57.40 | +0.00 |  |
