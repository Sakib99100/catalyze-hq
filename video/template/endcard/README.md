# Catalyze end card (reusable, from reel_01)

This is the one end card every reel uses. It is a frame-by-frame copy of the end card in `video/reference/reel_01.mp4` (the isotopes reel). `video/reference/build/` had no code, so it was rebuilt from measurements of the video (2026-12-09). Positions match within about 2–6 px, and timings within about 1 frame.

- Component: `compositions/endcard.html` (HyperFrames sub-composition, id `endcard`)
- Logo: `assets/catalyze-logo-dark.svg` (same file as `video/brand/logo/catalyze-logo-dark.svg`)
- Preview: `index.html` (1 s cream "last scene", then the card). Draft render: `out/endcard_preview.mp4` (not in git)
- Comparison with reel_01: `video/episodes/ep01-24-or-24000/out/endcard_compare.png`

## Use it in a reel

1. Copy `compositions/endcard.html` into the reel's `compositions/`, and copy `assets/catalyze-logo-dark.svg` into its `assets/`.
2. Mount it on top of everything except the progress bar (and the presenter, if the reel has one). **`data-start` is the moment the navy wipe starts**:

```html
<div id="endcard" data-composition-id="endcard" data-composition-src="compositions/endcard.html"
  data-start="<wipe start>" data-duration="6.51" data-track-index="1"
  data-width="1080" data-height="1920"></div>
```

3. Hide the corner logo from `<wipe start> + 0.72` (when the wipe has covered the frame).
4. SFX in the reel's mix: **whoosh at wipe start − 0.17 s**, **chime at wipe start + 0.92 s** (`sfx/whoosh.wav`, `sfx/chime.wav`; synthesised placeholders until `video/brand/sfx/` has the real ones).
5. Text can be changed with `data-variable-values` (keys `motto1`, `motto2`, `syllabus`, `place`, `button`, `dm`). Keep the defaults unless Sakib asks; facts must come from `business/`.

## Measured from reel_01 (wipe start = 23.79 s in reel_01)

| t (s) | What | How |
|---|---|---|
| 0.00 | Navy wipe up from the bottom | `yPercent 100 → 0`, 0.72 s, `sine.inOut` |
| 0.71 | Stacked logo (574 × 500, top 228, centred) | scale 0 → 1, 0.6 s, `back.out(1.7)` (peaks about 1.10 at +0.33 s) |
| 0.92 | Chime | audio |
| 1.64 | "Understand Deeper." white, Inter 700 62 px, top 807 | fade 0.3 s |
| 1.91 | "Connect Faster." gold, Inter 700 62 px, top 887 | fade 0.3 s |
| 2.31 | Divider 320 × 3 px, #A59B75, y 998.5 | scaleX 0 → 1, 0.5 s |
| 2.64 | "O Level 5070  ·  IGCSE 0620 Chemistry" white, Inter 500 38.2 px (two spaces each side of the dot, `white-space: pre`) | fade 0.3 s |
| 2.91 | "Dhanmondi, Dhaka" #C6DAF2, Inter 400 38 px | fade 0.3 s |
| 3.29 | Gold pill #E2B35A 760 × 100 at y 1172, "WhatsApp 01826446075" navy Inter 700 46.5 px | scale 0 → 1, 0.45 s, `back.out(1.7)`, no fade |
| 3.84 | DM line #C6DAF2, Inter 400 34.6 px, top 1292 | fade 0.3 s |
| 6.51 | End of video | |

Differences from reel_01: no presenter photo or gold glow at the bottom right. They belong to the presenter, so a faceless reel leaves them out; a reel with a presenter keeps its presenter layer above the card, as reel_01 does.
