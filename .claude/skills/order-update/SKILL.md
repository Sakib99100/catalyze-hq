---
name: order-update
description: Add or update book orders in sales/orders.csv from what Sakib says (new order, paid, shipped with courier, delivered, returned), then flag unpaid or undelivered orders. Use when Sakib reports order news.
---

# /order-update

**Subagent:** `order-tracker`.

## Inputs
- Sakib's update, e.g. "new order: <name>, <phone>, <book>, print, paid via bKash" or "row 4 delivered".

## Steps
1. Copy `sales/orders.csv` → `sales/orders.backup.csv`.
2. Add/update the rows exactly as described; price from `business/books.md` if not given (ask if the book's price is TODO).
3. Show the before → after of each changed row (in the reply only).
4. Flag: unpaid, paid-not-delivered, delivered-unpaid, older than the delivery time in `business/books.md`.

## Output
Updated `sales/orders.csv` (private, git-ignored) and a short reply: changes + flags (row numbers and initials only).

## Checks before done
- Columns and formats intact (date YYYY-MM-DD, price number, paid yes/no/partial, delivered yes/no/returned); file still opens as CSV.
- Only Sakib's information used; nothing marked on a guess.
- Customer data not copied anywhere else; nothing staged in git.
