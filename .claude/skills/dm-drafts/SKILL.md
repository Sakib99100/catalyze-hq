---
name: dm-drafts
description: Draft WhatsApp / Messenger replies for book customers from the templates in sales/dm-templates/ — price questions, how to order, payment received, shipped, delivered. Use when Sakib pastes customer messages or asks for a reply.
---

# /dm-drafts

**Subagent:** `sales-copy`.

## Inputs
- The customer message(s) Sakib pastes, and anything he knows (book, order status).

## Steps
1. Match each message to a template in `sales/dm-templates/` (price, how-to-order, payment-received, shipped, delivered), or write a new reply in the same style.
2. Fill placeholders from `business/books.md` and what Sakib said. Unknown → leave `{{placeholder}}` or `TODO (Sakib)` visibly.
3. Keep replies short (WhatsApp length), English with light Bangla.
4. If the message is about admissions, hand to `admissions-marketer` style instead.

## Output
In the reply to Sakib, ready to copy. Not saved with customer details.

## Checks before done
- Prices/charges/payment numbers exactly from `business/books.md`.
- Never ask for passwords, PINs or OTPs; never confirm a payment Sakib hasn't confirmed.
- Spelling checked; polite tone.
- Nothing sent — Sakib sends.
