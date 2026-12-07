---
name: weekly-report
description: Write Catalyze Academy's weekly report — what was planned vs done, the week's numbers (followers, views, book orders, leads, admissions), what worked, what's late. Use at the end of each week.
---

# /weekly-report

**Subagent:** `manager` (numbers from `order-tracker` counts and `social-manager` analytics).

## Inputs
- Week start (Monday). Default: the week that just ended.
- Analytics exports or follower numbers Sakib provides (in `social/analytics/`).

## Steps
1. Read the week plan `hq/week-plans/<monday>.md`; mark each item done / not done by checking its output path exists.
2. Numbers: book orders and leads/admissions counted from `sales/orders.csv` and `academy/leads.csv` for that week; followers and views only from exports or Sakib's message.
3. Append one row to `hq/kpi.csv` (empty cells for unknowns).
4. Write: Summary (3 lines) · Plan vs done · Numbers (with last week's for comparison) · What worked (with evidence) · Late / blocked · Needs Sakib.

## Output
`hq/reports/<monday>.md` and one new row in `hq/kpi.csv`.

## Checks before done
- Every number traceable to a file or export; recount the CSVs twice.
- No estimates; unknown = empty / `TODO (Sakib)`.
- No customer or lead names/phones.
- Week dates correct; spelling correct.
