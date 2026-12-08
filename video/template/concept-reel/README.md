# Concept-reel template

A HyperFrames project that rebuilds Sakib's template reel `video/reference/reel_01.mp4` ("Isotopes").
1080×1920, 30 fps, 30.3 s. Formula: `video/formulas/concept-reel.md`.

## What you need per reel

1. **Script**, written to the formula's beats (hook, title word, normal case, change one thing, two rule chips, payoff).
2. **Voice recording** from Sakib → `assets/voice.m4a` (git-ignored).
3. **Presenter photo**, background removed → `assets/presenter.png` (transparent PNG, about 689×872, head and shoulders, cut at the bottom edge).
   Cut it out with rembg (`u2net_human_seg`, see the root `CLAUDE.md`).
   The current file is a stand-in cut from a reel_01 frame. Replace it with the original high-res photo once Sakib sends it.

## Steps

1. Copy this folder to `video/episodes/concept-NN-<slug>/` (skip `.hyperframes/`).
2. Put the voice and presenter files in `assets/`.
3. Transcribe the voice (faster-whisper, see the root `CLAUDE.md`) and note when each beat starts.
4. In `index.html`, edit each scene host's `data-variable-values` (the words on screen):

   | Host | Variables | Default time |
   |---|---|---|
   | `#hook` | `line1` (navy), `line2` (coral), `question` | 0–4 s |
   | `#title` | `word` (max 12 letters) | 4–6.1 s |
   | `#diagram` | labels and counter steps (isotope example) | 6.1–24.7 s |
   | `#rule` | `chip1`, `chip2` (max 34 characters) | 18.3–24.7 s |
   | `#pills` | `pill1`…`pill6`, one summary per beat | 4–24.7 s |
   | `#endcard` | motto, syllabus, place, button, DM line (component: `video/template/endcard/`, wipe starts 23.79 s) | 23.79–30.3 s |

   End-card facts come only from `business/academy.md`.
5. **Retime** if the voice differs from reel_01. Move each host's `data-start`/`data-duration` and the root `data-duration` (variables can't change timing). Inside a scene, the tween times are local, with 0 being that scene's start. Pill windows are in both the `data-start` attributes and the `W` list in `compositions/pills.html`.
6. **Diagram**: `compositions/diagram.html` is the topic-specific scene. Keep the layout: one object in the centre, then two side by side with one visible change and a counter. Redraw the object for the new topic.
7. Check, look, render (from inside the episode folder):
   ```
   node "<catalyze-hq>\.claude\skills\hyperframes\scripts\plugin-cli.mjs" --cli-version 0.10.20 check --json
   node "<catalyze-hq>\.claude\skills\hyperframes\scripts\plugin-cli.mjs" --cli-version 0.10.20 snapshot --at 2.5,4.8,9.5,14.5,22.5,28.5
   node "<catalyze-hq>\.claude\skills\hyperframes\scripts\plugin-cli.mjs" --cli-version 0.10.20 render --quality delivery --fps 30 -o final.mp4
   ```
8. Write `captions.md`, then run `tools\ready-to-post.ps1` (see the root `CLAUDE.md`). Sakib reviews and posts.

## Known check warnings (fine)

- `outside_safe_zone`: the hook and title sit where reel_01 put them.
- `contrast_aa_failure` on the gold "+2 neutrons": brand gold on cream, same as reel_01.
- `line_unread` on the counter's middle steps: they tick on purpose.
- `nested_structure_needs_subcomposition` / `timeline_track_too_dense`: structure hints only.

## Layers

`index.html` holds the persistent layers: cream background with a gold glow, the gold progress bar, the presenter, the logo (hidden on the end card) and the voice. Scenes live in `compositions/`.
The presenter shrinks from 0.9 to 0.6 scale at 3.9 s and floats gently.
