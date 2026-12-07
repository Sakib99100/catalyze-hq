---
name: lead-update
description: Add or update admission enquiries in academy/leads.csv from what Sakib says (new enquiry, contacted, trial booked, enrolled, not now), and set the next follow-up date. Use when Sakib reports lead news.
---

# /lead-update

**Subagent:** `admissions-marketer`.

## Inputs
- Sakib's update, e.g. "new lead: <student>, parent <name>, <phone>, O Level, from Facebook" or "row 3 enrolled".

## Steps
1. Copy `academy/leads.csv` → `academy/leads.backup.csv`.
2. Add/update rows exactly as described. Default `status` new; default `next_followup` = date + 2 days for new, + 3 days for contacted/interested, empty for enrolled/lost (Sakib can override).
3. Show before → after of each changed row (in the reply only).
4. Summary: leads by status and by source (counts).

## Output
Updated `academy/leads.csv` (private, git-ignored) + short reply.

## Checks before done
- Columns and formats intact; status and source from the allowed lists in `academy/CLAUDE.md`.
- Only Sakib's information; nothing guessed.
- Lead data not copied elsewhere; nothing staged in git.
