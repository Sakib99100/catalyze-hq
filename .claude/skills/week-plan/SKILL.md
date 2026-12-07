---
name: week-plan
description: Plan next week (or a given week) for all Catalyze Academy departments — what to film, post, promote and follow up, day by day, each tied to trust, books or admissions. Use when Sakib asks to plan the week.
---

# /week-plan

**Subagent:** `manager` (with `social-manager` for the post list).

## Inputs
- Week start (Monday, YYYY-MM-DD). Default: next Monday.
- Optional: focus for the week, days off, anything already booked.

## Steps
1. Read `CLAUDE.md`, `hq/goals.md`, `hq/decisions.md`, the last week plan and report in `hq/`, `social/pillars.md`, `social/calendar/`, `business/*.md`, `academy/campaigns/`.
2. Count (don't list) open items: unpaid/undelivered orders in `sales/orders.csv`, leads due for follow-up in `academy/leads.csv`.
3. Build a day-by-day table: Day | Department | Item (pillar / task) | Goal | Owner subagent | Output path | Status.
   Follow the pillar frequencies; skip pillar 5 if `business/proof/` has nothing new.
4. List blockers: every fact or file the plan needs that is still `TODO (Sakib)` or missing.
5. End with "Needs Sakib" (decisions, approvals, files to add).

## Output
`hq/week-plans/<monday>.md`

## Checks before done
- Every item has a goal and an output path; mix covers trust, books and admissions.
- No invented numbers, prices, dates or results; unknowns say `TODO (Sakib)`.
- No customer or lead names/phones.
- Dates and weekdays are correct for that week (check the calendar).
- Spelling and brand names correct (Catalyze Academy, motto exact).
