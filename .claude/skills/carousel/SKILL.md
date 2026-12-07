---
name: carousel
description: Make a Catalyze Academy carousel (3–10 slides, 1080x1350) from a topic or outline, with a caption pack. Use for concept explainers, study tips, past-paper steps or book previews.
---

# /carousel

**Subagents:** `social-manager` (slide outline and captions), `designer` (slides).

## Inputs
- Topic, pillar, number of slides (default 6).
- Optional: the content/points for each slide.

## Steps
1. **social-manager:** outline — slide 1 hook, middle slides one idea each (≤ 25 words), last slide CTA for the pillar's goal.
2. **designer:** one `slide-NN.json` per slide, render each with `social/templates/carousel.html` → `slide-NN.png` (the template shows "NN / total"). Look at every slide.
3. **social-manager:** `captions.md` (FB, IG; TikTok photo mode optional), hashtags, alt text per slide, checklist.

## Output
`social/posts/<YYYY-MM-DD>-<slug>/` → `slide-01.png` … , `slide-NN.json`, `captions.md`.

## Checks before done
- Brand colours only; logo bottom-left on every slide; consistent layout and numbering.
- Subject content correct (re-check every formula, unit and number); spelling checked.
- No invented claims; facts from `business/` only.
- Nothing posted.
