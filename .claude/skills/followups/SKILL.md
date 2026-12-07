---
name: followups
description: Today's admissions follow-up list from academy/leads.csv — who to contact (due or overdue), why, and a suggested short message for each. Use each morning or when Sakib asks who to follow up.
---

# /followups

**Subagent:** `admissions-marketer`.

## Inputs
- Date (default today).

## Steps
1. Read `academy/leads.csv`; select rows with `next_followup` ≤ date and status not enrolled/lost.
2. Order: overdue first, then interested/trial, then new.
3. For each: row number, initials, level, status, days since enquiry, and a suggested WhatsApp message (2–3 lines, `{{parent_name}}` placeholder, facts from `business/academy.md`, CTA to book a trial/seat).
4. After Sakib reports what happened, use `/lead-update`.

## Output
`academy/followups/<date>.md` (initials and row numbers only, no phones) and the same list in the reply.

## Checks before done
- Due dates computed correctly; count matches the CSV.
- No phone numbers or full names in the file.
- Fees/dates in messages from `business/academy.md` only; no invented urgency.
- Nothing sent — Sakib sends.
