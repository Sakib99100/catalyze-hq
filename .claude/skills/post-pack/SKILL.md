---
name: post-pack
description: Make a ready-to-post pack for one topic — a brand image plus captions and hashtags for Facebook, Instagram, TikTok and YouTube Community, with posting times. Use when Sakib gives a post topic, e.g. "/post-pack Mark Trap Ep. 1".
---

# /post-pack

**Subagents:** `designer` (image), `social-manager` (captions, hashtags, times).

## Inputs
- Topic / title (required), pillar (infer from `social/pillars.md` if not given).
- Optional: subtitle, key point, the reel or lesson it goes with, post date, output folder.

## Steps
1. Pick the pillar and goal (trust / books / admissions) and the call to action from `social/pillars.md`.
2. Collect facts only from `business/`, `video/formulas/`, and what Sakib said. Anything else needed → `TODO (Sakib)`.
3. **designer:** write `data.json` (eyebrow, title, subtitle, footer) and render `social/templates/post.html` → `image.png`; for stories use `story.html` → `story.png`. Look at the PNG.
4. **social-manager:** write `captions.md` with sections Facebook, Instagram, TikTok, YouTube Community (each: caption, CTA, 3–8 hashtags, suggested time marked "starting guess"), plus alt text for the image.
5. Add the checklist below to the end of `captions.md`, ticked.

## Output
`social/posts/<YYYY-MM-DD>-<slug>/` → `data.json`, `image.png`, `captions.md`.

## Checks before done
- Colours only navy #002141, gold #E3B55B, cream #F6F1E7 (+ white); logo bottom-left; no cut-off text.
- Spelling checked on image and captions, letter by letter.
- Every fact, number, price and date traceable to `business/` or Sakib's words; no invented claims, results or reviews.
- One clear CTA matching the goal; WhatsApp number exactly 01826446075.
- Nothing posted or scheduled — Sakib posts.
