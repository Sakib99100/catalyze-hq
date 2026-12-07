---
name: parent-post
description: Make a Facebook-first post aimed at parents (image + caption) about the academy — how classes work, progress updates, safety/location, the June batch. Use when Sakib wants admissions content for parents.
---

# /parent-post

**Subagents:** `admissions-marketer` (message and caption), `designer` (image).

## Inputs
- Angle (e.g. "how we track progress", "June batch details", "a real result with permission").
- Optional: real photo or proof item from `business/proof/`.

## Steps
1. Pick one parent worry from `business/audience.md` and answer it with facts from `business/academy.md`.
2. **admissions-marketer:** caption (FB main, IG short version): hook, 3 facts, CTA "WhatsApp 01826446075". Light Bangla greeting allowed.
3. **designer:** `image.png` from `post.html` (cream or navy), title ≤ 8 words.
4. Checklist at the end of `captions.md`.

## Output
`social/posts/<YYYY-MM-DD>-parent-<slug>/` → `image.png`, `data.json`, `captions.md`.

## Checks before done
- Every fact from `business/academy.md`; proof only if permitted for public use.
- No pressure or fear tactics about children; no invented numbers.
- Brand colours, logo bottom-left, spelling checked.
- Nothing posted.
