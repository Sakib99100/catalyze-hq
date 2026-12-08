# Mark Trap Ep. 1 "24 or 24 000?" — build brief (Sakib, 2026-12-09)

Voice: `voice.m4a` (from Downloads\Reels 2.wav, 87.8 s, mono 44.1 kHz). No face video → faceless layout.

## Decisions (2026-12-09, Sakib said "Yes, go ahead")
- **Voice edit:** in the trap line Sakib said "zero point zero four divided times twenty-four". Cut **"divided"** → "zero point zero four / times twenty-four".
- **Music:** `video/brand/music/` is empty → no music bed until Sakib adds a licensed track.
- **SFX:** `video/brand/sfx/` is empty → thump, pop, whoosh, ding, chime synthesised locally with FFmpeg.
- **qa-checker** subagent doesn't exist → checks done by hand in the main session.
- **Unverified references:** "Examiner Report · June 2024" and "Based on 0620/42 · May/June 2024" — TODO (Sakib): confirm both are real; otherwise use "Exam-style question". "Most students do…" stays only if the examiner report backs it.

## Chemistry check (Claude, re-checked)
- Mr(CaO) = 40 + 16 = 56 → n(CaO) = 1.12 ÷ 56 = 0.0200 mol
- CaO : NH₃ = 1 : 2 → n(NH₃) = 0.0400 mol
- 0.0400 × 24 = 0.96 (dm³) — the trap; 0.0400 × 24 000 = 960 cm³ — the answer
- CaO + 2NH₄Cl → CaCl₂ + 2NH₃ + H₂O balanced: Ca 1/1, O 1/1, N 2/2, H 8/8, Cl 2/2

---

## Sakib's prompt (verbatim)

Build Mark Trap Ep. 1 "24 or 24 000?" Follow CLAUDE.md and video/formulas/reel.md,
and match video/reference/style/. Target about 50 s including the end card.
9:16, 1080x1920, 30 fps.

STEP 1: FILES
- In Downloads, find my newest voice recording (and a face video, if there is one).
  Show me names and lengths and wait for my "yes".
- Create video/episodes/ep01-24-or-24000/ and copy them in as voice.m4a
  (and presenter.mp4 if present).
- Save this whole prompt as script.md in that folder.

STEP 2: VOICE
- Process exactly as in reel.md: high-pass 85 Hz, light noise reduction, −2.5 dB at
  250 Hz, +3 dB at 3.2 kHz, +2 dB at 9.5 kHz, de-esser, compressor 3:1, pauses
  tightened to ~0.25 s (~0.4 s at section changes), tempo +4% (pitch unchanged).
- Remove the clap at the start and any fluffed lines (keep the LAST take of a
  repeated line).
- Transcribe with faster-whisper word timestamps. Make a sync map: start and end of
  each of the 10 lines, plus the exact time of these key words: "twenty-four" (L1),
  "lost", "flagged", "centimetre cubed" (L3), "zero point zero two",
  "two" (L5), "zero point zero four" (L5), "trap", "zero point nine six", "Bhul",
  "decimetre cubed" (L6), "twenty-four thousand" (L7), "nine hundred and sixty",
  "twenty-four" (L8), "twenty-four thousand" (L9), "unit", "BATCH".
- Show me the sync map before building.

STEP 3: PRESENTER
- If presenter.mp4 exists: remove the background, sync it to the voice using the
  clap, and use the formula layout (big right side in the hook, small bottom-right
  after).
- If there is NO face video: use the faceless layout. The hook is full-screen
  animated text on cream; no presenter anywhere. Everything else (captions, logo,
  pills, end card) stays as the formula says.

STEP 4: SCENES (each beat lands on its word from the sync map)
1. HOOK: big "24 or 24 000?" in two beats: "24" appears in RED on "twenty-four",
   "or 24 000?" slams in on "lost" (thump SFX). Faint flask teaser behind.
2. HOOK: small card "Examiner Report · June 2024" pops in on "flagged" (pop SFX).
3. SETUP (whoosh): exam-question card:
   "1.12 g of calcium oxide reacts with excess ammonium chloride.
    CaO + 2NH₄Cl → CaCl₂ + 2NH₃ + H₂O
    Calculate the volume of ammonia, in cm³, at r.t.p."
   small label "Based on 0620/42 · May/June 2024".
   Then a flask of white CaO powder fizzes and NH₃ molecules float up;
   "cm³" in the question is circled in GOLD on "centimetre cubed".
4. EXPLAIN 1: "n(CaO) = 1.12 ÷ 56" writes on; "= 0.0200 mol" counts up and lands
   on "zero point zero two".
5. EXPLAIN 2: one CaO pictogram → splits into TWO NH₃ molecules on "two";
   "1 : 2" ratio label; "n(NH₃) = 0.0400 mol" lands on "zero point zero four".
6. EXPLAIN 3 (THE TRAP): "0.0400 × 24 = 0.96" writes on; big RED ✗ stamp on
   "Bhul" (thump + screen shake 3 px); red tag "← dm³!" on "decimetre cubed".
7. EXPLAIN 4 (THE FIX): a 1 dm³ cube breaks into 1000 small cm³ cubes
   (pops, staggered); "0.0400 × 24 000" writes on; "= 960 cm³" lands on
   "nine hundred and sixty", boxed in GOLD with ✓ (ding).
8. TAKEAWAY 1: white pill, left column: "dm³ → × 24" (ding) on "twenty-four".
9. TAKEAWAY 2: second pill "cm³ → × 24 000" (ding); then a gold banner
   "UNIT FIRST" on "unit"; key particles pulse.
10. END CARD: navy wipe up (whoosh), chime on the logo; standard end card from reel.md
   (logo lockup, motto, divider, levels + location, WhatsApp 01826446075 button,
   DM "BATCH"). Corner logo hidden.

STYLE
- Cream background #F6F1E7, flat Cognito-style illustration; navy #002141,
  gold #E3B55B.
- RED (#D64545) only for the wrong path (24 in the hook, 0.96, ✗, "← dm³!").
  GOLD only for the correct path (cm³ circle, 960 box, ✓, UNIT FIRST).
- Molecule colours: Ca light grey, O red-coral, N blue, H white with a grey
  outline. Keep them consistent.
- Write 24 000 with a thin space; proper subscripts and superscripts
  (NH₃, NH₄Cl, CaCl₂, H₂O, cm³, dm³).
- Captions: navy band at the top, white bold, ≤ 2 lines, English. "Bhul!" →
  "Bhul! (Wrong!)"; leave "Bhai" out of captions.
- Biggest on-screen emphasis: 24, Bhul!, 24 000, 960.
- Gold progress bar along the top; corner logo per reel.md; keep text out of the
  Instagram/TikTok UI zones.

STEP 5: AUDIO MIX
- Music bed from brand/music (C major, 96 BPM style), ducked about 15 dB under the voice.
- SFX exactly on the cues above.
- Final −14 LUFS, true peak −1 dB.

STEP 6: TIMING
- If the voice runs longer or shorter than ~50 s, stretch or squeeze the Explain
  scenes only. Hook about 4–5 s; end card 6–7 s.

STEP 7: DRAFT AND CHECK
- Render a low-res draft to out/ep01_draft.mp4.
- Run qa-checker: frames vs video/reference/style/; every number correct
  (1.12 ÷ 56 = 0.0200; ×2 = 0.0400; 0.0400 × 24 = 0.96; 0.0400 × 24 000 = 960);
  equation balanced; subscripts correct; safe zones; loudness.
- Show me key frames: hook, question card, cm³ circle, trap ✗, cube split,
  960 box, both pills, end card, plus the duration.
- Wait for my feedback. Only when I say "final": render full quality to
  out/mark_trap_ep01.mp4, run /post-pack, and copy the video and captions to
  READY-TO-POST/2026-12-10_2030_mark-trap-ep01/.
- Commit to git.

Sakib's note on the voice: "one thing in that line Now / the trap. // Most students do / zero point zero four / times twenty-four: / zero point nine six. // Bhul! // That answer / is in decimetre cubed. i tell in voice zero point zero four divided times twenty-four. you omit divided from my voice. which is wrong."
