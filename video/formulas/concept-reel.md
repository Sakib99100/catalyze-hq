# Concept reel formula ("Concept in 60 seconds" pillar)

Every concept reel follows `reel_01` (Isotopes). Full breakdown and key frames: `video/reference/style/reel_01/`.
Pillar 2 (`social/pillars.md`), goal: trust → admissions (the end card sells the batch).

## Format
- 1080×1920, 30 fps, **28–35 s** (reel_01: 30.3 s). Voice about 24 s plus a ~5.5 s silent end card.
- One continuous animated canvas, no hard cuts. Made in HyperFrames (`/hyperframes`).
- Loudness -14 LUFS. Voice first; any music or sting stays well under it (reel_01's end card is about 16 dB below the voice).

## Fixed layout (never changes)
- Cream background `#F6F0E7` with soft gold radial glows.
- Thin gold progress bar on the top edge, filling over the whole reel.
- Navy caption pill at the top: a short summary of the current beat (not word-by-word subtitles).
- Presenter cut-out bottom-right: a **still photo** with its background removed (rembg `u2net_human_seg`, ~1 s), gently floating and zooming, never a video. Large during the hook, then about 40% smaller in the corner. The same photo can be reused across reels. TODO (Sakib): add the original, high-resolution presenter photo to `video/brand/presenter/` (reel_01's copy is too compressed to reuse well).
- Horizontal logo bottom-left.
- Bold geometric sans; headlines navy, the one surprising word coral `#D95B4F`.
- Science colours: protons coral `#E86A60`, neutrons steel blue `#6F8EB1`, electrons gold. For non-chemistry topics: coral = "the thing that stays / the trap", blue = "the thing that changes".

## Beats (seconds are reel_01's; keep the proportions)

| # | Beat | Time | Voice | Screen |
|---|---|---|---|---|
| 1 | Paradox hook | 0–4 | One contradiction + "How is that even possible?" | Line 1 navy → line 2 coral with "?!" → small grey question |
| 2 | Name it | 4–6 | "Let's talk ___." | One big word + gold underline; presenter shrinks to the corner |
| 3 | Normal case | 6–11 | Show the standard example with real numbers | Build it piece by piece; label with the numbers |
| 4 | Change one thing | 12–18 | "Now watch…" change exactly one quantity; ask "Why?" | Side-by-side copy; visible counter; gold "+N" label |
| 5 | The rule | 18–23.5 | "Same ___ means ___, but more ___ means ___." | Two chips appear one by one (coral dot, blue dot) |
| 6 | Payoff | 24–24.7 | "That's a(n) ___." | Pill repeats the rule + concept name |
| 7 | End card | 24.7–end | (silent) | Navy; stacked logo; "Understand Deeper." / gold "Connect Faster."; syllabus line; "Dhanmondi, Dhaka"; gold WhatsApp button; "DM "BATCH" for batch times & fees" |

## Script rules
- About 65 spoken words in total, short sentences, talking to the viewer.
- Every number on screen must be scientifically correct and match the voice exactly.
- The caption pill text is checked letter by letter (it's what silent viewers read).
- End-card facts (syllabus line, place, WhatsApp, "DM BATCH") come from `business/academy.md`. No fees or dates on the card unless they are written there.

## Files per reel
`video/episodes/concept-NN-<slug>/`: `script.md` (beats + voice + pill text), the HyperFrames project, `voice.m4a` (Sakib's recording), `final.mp4`, `captions.md`.
After the final render: `tools/ready-to-post.ps1` → `READY-TO-POST/`.

## Build it from the template
Start every concept reel by copying `video/template/concept-reel/` (HyperFrames project that rebuilds reel_01). All copy is in the scene hosts' `data-variable-values` in its `index.html`; only the diagram scene is redrawn per topic. Steps: `video/template/concept-reel/README.md`.
