---
name: book-promo
description: Make a book promotion pack for one past-paper book — a short reel script, a feed post (image + captions), a story image, and WhatsApp catalog text. Use when Sakib wants to promote a book or an offer.
---

# /book-promo

**Subagents:** `sales-copy` (script, captions, catalog text), `designer` (post + story images).

## Inputs
- Book title (must exist in `business/books.md`), angle (e.g. a Mark Trap from that paper, new year added, exam countdown).
- Optional: real offer and its end date (must be in `business/books.md`).

## Steps
1. Read the book's row in `business/books.md`; list any TODO fields that block the promo.
2. **sales-copy:** reel script per `video/formulas/reel.md` (hook, value, book as the solution, CTA), 30–45 s.
3. **sales-copy:** feed captions (FB, IG, TikTok) + WhatsApp catalog text (title, what's inside, price, format, delivery, how to order).
4. **designer:** `post.png` (post.html) and `story.png` (story.html) with title, one benefit, price (only if known), WhatsApp CTA.
5. Checklist at the end of `promo.md`.

## Output
`sales/promos/<YYYY-MM-DD>-<book-slug>/` → `promo.md` (script, captions, catalog text, checklist), `post.png`, `story.png`, `*.json`.

## Checks before done
- Price, format, years, syllabus code, delivery charge match `business/books.md` character for character.
- No invented reviews, sales counts, scarcity or deadlines.
- Brand colours, logo bottom-left, spelling checked.
- Nothing posted or sent.
