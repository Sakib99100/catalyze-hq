---
name: read-analytics
description: Read an analytics export Sakib gives (CSV/XLSX/screenshot from Facebook, Instagram, TikTok or YouTube) and summarise what worked — top posts, pillar performance, best times — with exact numbers. Use when Sakib shares an export file.
---

# /read-analytics

**Subagent:** `social-manager`.

## Inputs
- Path to the export file(s) (required). Saved untouched in `social/analytics/raw/`.
- Platform and date range (read from the file if present).

## Steps
1. Copy the file to `social/analytics/raw/` unchanged (if it isn't there already).
2. Read it; state which columns exist. Don't assume a metric the export doesn't have.
3. Match posts to pillars (by date/title from `social/posts/` and the calendar).
4. Summary: totals for the range · top 5 and bottom 3 posts (with metric) · by pillar · by weekday/hour if available · 3 concrete suggestions, each linked to a number.
5. If 4+ weeks of data exist, propose updated posting times for `social/pillars.md` (as a suggestion, not an edit).
6. Add follower/views numbers to the matching week in `hq/kpi.csv` only if the export has them.

## Output
`social/analytics/<platform>-<start>-to-<end>.md`

## Checks before done
- Every number copied exactly from the export (spot-check 5 against the file).
- No extrapolation, no "estimated reach".
- Clear about what the data can't tell.
