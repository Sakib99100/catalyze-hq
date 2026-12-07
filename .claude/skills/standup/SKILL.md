---
name: standup
description: Quick daily standup for Catalyze Academy — today's planned items, what's ready for Sakib to approve or post, orders and follow-ups due, and blockers. Use at the start of a working day.
---

# /standup

**Subagent:** `manager` (with `order-tracker` and `admissions-marketer` counts).

## Inputs
- Date (default today).

## Steps
1. From this week's plan in `hq/week-plans/`, list today's items and yesterday's unfinished ones.
2. List what is ready to approve/post (post folders with image + captions + checklist done).
3. Count orders needing action in `sales/orders.csv` and leads with `next_followup` ≤ today in `academy/leads.csv`.
4. Blockers and "Needs Sakib" (max 5 bullets).

## Output
`hq/standups/<date>.md` (keep it under 20 lines) and the same text in the reply.

## Checks before done
- Counts rechecked; no names or phones.
- Only items that really exist marked "ready".
- Date and weekday correct.
