---
name: sales-report
description: Book sales report for a week or month from sales/orders.csv — orders, revenue, by book and format, paid vs unpaid, delivery status, against the monthly target. Use when Sakib asks how book sales are going.
---

# /sales-report

**Subagent:** `order-tracker` (counts) with `manager` (comparison to target).

## Inputs
- Period (default: this month).

## Steps
1. Read `sales/orders.csv`; filter by date.
2. Count orders, sum price of paid orders (revenue received) and of all orders (revenue booked), by book and by format.
3. Status: paid / unpaid / partial; delivered / not / returned.
4. Compare with the monthly target in `hq/goals.md` (if TODO, say so).
5. Which promos ran in the period (`sales/promos/`), and orders in the 7 days after each, as a simple observation, not a claim of cause.

## Output
`sales/reports/<YYYY-MM>.md` (or `<start>-to-<end>.md`).

## Checks before done
- Recount totals twice; numbers add up across tables.
- No customer names or phones; counts only.
- Currency as taka (৳ or "Tk") consistently.
