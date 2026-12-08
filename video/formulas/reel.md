# Reel formula: Mark Trap (pillar 1)

One common exam mistake, the trap and the fix, in about 30 seconds. Goal: **trust → books**.
Same look and machinery as the concept reel (`video/formulas/concept-reel.md`, template `video/template/concept-reel/`): cream background, gold progress bar, navy caption pills, presenter bottom-right, logo bottom-left, navy end card. Only the beats and the colour meaning change.

Written 2026-12-08 for Mark Trap Ep. 1 (gas volume units). Adjust after the first episodes are reviewed.

## v2.7 (2026-12-09, Sakib's review of Ep. 1 draft 1): these rules override anything below
- **No top caption band; on-screen text is part of the animation.** Key words must be readable without sound because the content itself shows them (question card, the working, the pills, "Bhul!", "UNIT FIRST"). Keep the gold progress bar.
- **Layout:** content area y 200–1500. Keep the bottom ~350 px clear, and the right ~150 px clear from y 1100 (the corner logo is the only exception). 80 px side margins, 920 px content column. Centre each scene's main element vertically in the area; no scene with an empty bottom half. Within a scene, align everything either left or centred, the same way throughout.
- **Pills appear only when spoken.** No empty placeholder pills. Decorative molecules go in one neat row, not scattered.
- **End card:** always `video/template/endcard/` (the reel_01 end card, measured frame by frame). Its `data-start` is the wipe start; whoosh at −0.17 s, chime at +0.92 s; length 6.51 s. It may start under the spoken CTA line, timed so the WhatsApp button lands on "WhatsApp".
- **Sync:** every beat lands on its spoken word within 0.1 s (word times from faster-whisper, checked against the edit map). No dead air: shorten a scene that is longer than its line, extend the animation when a line is longer than its scene.
- **Voice edit limits:** trim breaths, tighten or lengthen pauses (about 0.12 s between phrases, 0.22 s at section changes, 0.3 s around the trap word), remove repeats, tempo up to ±6 % (pitch unchanged). Never generate or replace Sakib's voice; if a line needs fixing, ask him to re-record it.

## Format
- 1080×1920, 30 fps, about 30 s: ~24 s voice + ~5.5 s silent end card.
- Voice: Sakib, about 70–75 words, short sentences, talks to the student ("you").
- One trap per reel. Every number and unit on screen is checked against the syllabus before recording.

## Colour meaning (Mark Trap only)
- **Coral `#D95B4F`** = the wrong answer / the trap (with a ✗).
- **Gold `#E3B55B` on navy, or navy text** = the right answer (with a ✓).
- Steel blue `#6F8EB1` = the thing that changes (e.g. the unit, the conversion factor).

## Beats (seconds are a guide; time them to the voice)

| Time | Beat | Voice | On screen (template scene) |
|---|---|---|---|
| 0–3 | **Hook: the two answers** | The two numbers side by side, "only one gets the mark" | Hook: line 1 navy (the right-looking answer pair), line 2 coral ("Only one gets the mark."), small grey question |
| 3–6 | **The exam question** | Read the question as the exam would ask it | Title scene: the topic in one word or two (≤ 12 letters), pill with the question |
| 6–11 | **The trap** | What most students write, and why it loses the mark | Diagram: the wrong answer in coral with ✗ |
| 11–18 | **The fix** | The right answer and the one fact behind it | Diagram: the right answer with ✓, then the visual proof (e.g. the cube, the conversion) |
| 18–23 | **The 3-second check** | A habit the student can use in the exam | Rule scene: two chips (coral dot = the trap rule, blue dot = the fix rule) |
| 23–24.5 | **Payoff line** | Four to six words to remember | Pill only |
| 24.5–30 | **End card** | (silent) | Navy end card. CTA for books: "Past-paper practice? WhatsApp 01826446075". No titles, prices or offers until `business/books.md` has them |

## Script rules
- Hook names no topic: just the two answers and "only one gets the mark".
- Say units the way students write them in the exam (spoken: "decimetres cubed", on screen: dm³).
- One fact only. No "always/never" unless it is true in the syllabus.
- The pills summarise the beat; they don't copy the voice word for word.
- Facts and CTA: only from `business/` and the syllabus. No results, no "most students fail" numbers.

## Files per episode
`video/episodes/mark-trap-NN/`: `script.md`, `voice.m4a` (Sakib), the HyperFrames project copied from `video/template/concept-reel/` (diagram scene redrawn for the trap), `final.mp4`, then the post-pack in `social/posts/<date>-mark-trap-NN/`.
After the final render: `tools/voice-polish.ps1` (if needed) → `tools/ready-to-post.ps1` → `READY-TO-POST/`.
