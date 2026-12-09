# Mark Trap Ep. 2 "44… grams?" (Mr has no units) — build brief (Sakib, 2026-12-09)

Voice: `voice.m4a` (from Downloads\Rell3.wav, 96.0 s, mono 44.1 kHz; lossless copy `work/voice_raw.wav`). No face video → faceless layout. Sakib said "yes go with reel 3" (2026-12-09).

Sakib's extra note with the prompt (verbatim): "fitting this voice cover   if need to polish   perfectwording and pronounciation check if feel erro upgrade to professional pronounciation"
→ Claude cleans, tightens and paces the voice (±6 % max) and checks every line's wording and pronunciation. Claude never generates or replaces the voice: lines with real errors are listed for Sakib to re-record.

---

## Sakib's prompt (verbatim)

Build Mark Trap Ep. 2 "44… grams?" (Mr has no units).
Follow CLAUDE.md and video/formulas/reel.md (v2.7+), match video/reference/style/,
and apply every lesson from ep01 v3. Target 50–53 s including the end card.
9:16, 1080x1920, 30 fps.

STEP 1: FILES
- In Downloads, find my newest voice recording (and a face video, if any). Show me
  names and lengths and wait for my "yes".
- Create video/episodes/ep02-mr-no-units/ and copy them in as voice.m4a
  (and presenter.mp4). Save this prompt there as script.md.

STEP 2: VOICE
- Process exactly as in reel.md (EQ, de-ess, 3:1 compression, pauses ~0.25 s,
  ~0.4 s at section changes, tempo +4%, pitch unchanged).
- Remove the clap and fluffed lines (keep the LAST take).
- You may trim breaths, adjust pauses, and speed or slow a line by max ±6% to fit.
  Never generate or replace my voice; tell me which line to re-record if needed.
- Transcribe with faster-whisper word timestamps. Sync map: start and end of all
  10 lines plus these key words:
  L1 "forty-four", "grams" · L2 "test", "g" · L3 "relative", "one-twelfth" ·
  L4 "twelve", "sixteen", "forty-four" · L5 "forty-four times heavier",
  "comparison" · L6 "twice", "no unit" · L7 "grams", "Bhul", "forty-four" ·
  L8 "mole", "forty-four grams", "molar mass", "grams per mole" ·
  L9 "no unit", "grams per mole", "grams" · L10 "BATCH".
- Show me the sync map before building.

STEP 3: PRESENTER
- If presenter.mp4 exists: remove the background, sync by the clap, formula layout.
- If not: faceless layout (full-screen animation, no presenter).

STEP 4: SCENES (every beat lands on its word, within 0.1 s)
1. HOOK: big "Mr = 44" in navy; on "grams" a RED "g" slams in after it and
   shakes (thump). Below it: "?" pulses.
2. HOOK: small card pops in on "test": "Exam-style · A student writes
   Mr = 44 g. Explain the error." (pop SFX)
3. SETUP (whoosh): a carbon-12 atom (large, centred) splits into 12 equal slices
   on "one-twelfth"; one slice glows GOLD, labelled "1 unit". The word
   "relative" is highlighted on "relative".
4. EXPLAIN 1: a CO₂ molecule builds atom by atom: C on "twelve" (label 12),
   O + O on "sixteen" (labels 16, 16); "12 + 16 + 16" writes on;
   "= 44" pops in already correct on "forty-four". (No count-up.)
5. EXPLAIN 2: a balance scale: one CO₂ molecule on the left; 44 gold
   "1 unit" slices drop onto the right (fast stagger) until it levels; "44×" pops up
   on "forty-four times heavier"; caption-style label "a comparison" on
   "comparison".
6. EXPLAIN 3 (analogy): two school bags on the same balance; the left bag is
   bigger; "2×" appears on "twice"; a small "kg" appears next to "2×" and gets
   crossed out on "no unit".
7. EXPLAIN 4 (trap): "Mr = 44 g" appears; big RED ✗ stamp on "Bhul" (thump +
   3 px shake); the "g" flies off screen; a clean "Mr = 44" with a GOLD box and ✓
   lands on "forty-four" (ding).
8. EXPLAIN 5 (fix): a bag labelled "1 mol CO₂" (filled with tiny CO₂ molecules)
   drops onto a digital scale on "mole"; the display shows "44 g" on
   "forty-four grams"; "M = 44 g/mol" appears in GOLD on "grams per mole",
   with the label "molar mass" on "molar mass".
9. TAKEAWAY: three pills, centred and stacked, each appearing on its word:
   "Mr → no unit" · "M → g/mol" · "mass → g" (ding each); then a gold banner
   "SAME NUMBER, DIFFERENT MEANING", on screen at least 2 s.
10. END CARD: the reusable isotopes end-card component from video/template/
   (navy wipe, chime on logo, gold divider). Corner logo hidden.

STYLE AND LAYOUT
- No top caption band. Key words are carried by the animation itself.
- Cream #F6F1E7, flat Cognito style, navy #002141, gold #E3B55B,
  RED #D64545 only for the wrong idea (the "g" after Mr, ✗).
- Atom colours: C dark grey #4A4A4A, O coral (same as ep01). Keep consistent.
- Content centred vertically in y 250–1500; 80 px side margins; nothing in the
  Instagram/TikTok UI zones except the corner logo. No empty lower half.
- Proper subscripts (CO₂, Mr with r as a subscript: Mᵣ, Aᵣ).
- No blank screens: every scene hands over directly to the next (crossfade
  ≤ 0.3 s or a morph). Each element enters once in its final position (no jumps).
- Biggest emphasis on: "g?", "44×", "Bhul!", "Mr = 44", "M = 44 g/mol".

STEP 5: AUDIO MIX
- Music bed from brand/music, ducked about 15 dB under the voice; SFX on the cues
  above. Final −14 LUFS, true peak −1 dB. Trim the final silence to 0.3 s.

STEP 6: TIMING
- 50–53 s total. Hook ≤ 5 s; end card 6–7 s. If the voice runs long, tighten
  pauses first, then shorten the Explain animations.

STEP 7: DRAFT AND CHECK
- Render out/ep02_draft.mp4.
- qa-checker: frames vs video/reference/style/; safe zones; loudness; subscripts.
- OCR check on EVERY frame: the only numbers allowed on screen are
  44, 12, 16, 2, 1, 01826446075 (plus 5070 and 0620 on the end card).
  No other number may ever be visible.
- Show me a contact sheet (1 frame per second with timestamps), the duration,
  loudness and true peak, and the sync table (line | key word time | beat time |
  difference). Flag any difference over 0.15 s.
- Wait for my feedback. When I say "final": render out/mark_trap_ep02.mp4, run
  /post-pack, and copy to READY-TO-POST/2026-12-13_2030_mark-trap-ep02/.
- Commit to git.
