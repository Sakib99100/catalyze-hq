# HQ

Planning and reporting for the whole academy. Owner subagent: **manager**.

## Files
- `goals.md`: the June admissions target and the monthly book target
- `kpi.csv`: one row per week (Monday date): followers per platform, views, book orders, leads, admissions
- `decisions.md`: dated log of decisions Sakib has made (newest first)
- `week-plans/YYYY-MM-DD.md`: plan for the week starting that Monday (`/week-plan`)
- `reports/YYYY-MM-DD.md`: weekly report (`/weekly-report`)
- `standups/YYYY-MM-DD.md`: daily standup (`/standup`)

## Rules
- Numbers in `kpi.csv` come only from real exports, `sales/orders.csv` or `academy/leads.csv`. If a number isn't known, leave the cell empty, never estimate.
- Reports use counts, not customer names or phone numbers.
- Only Sakib adds decisions. Claude may draft a decision for him to confirm, marked `DRAFT`.
- Every plan item names its goal (trust / books / admissions) and its department.
