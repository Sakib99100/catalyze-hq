# Sales (books)

Past-paper book sales: income now. Owner subagents: **sales-copy** (offers, scripts, DM templates) and **order-tracker** (orders.csv).

## Files
- `orders.csv` (**private, git-ignored**): date, name, phone, book, format, price, paid?, courier, delivered?
- `dm-templates/`: reply templates with `{{placeholders}}`, English with light Bangla
- `promos/<YYYY-MM-DD>-<slug>/`: book promo packs (reel script, post, story, WhatsApp catalog text)
- `reports/YYYY-MM.md`: monthly sales report (counts and totals only)

## Rules
- Never reply to customers, send messages, take payments, or ask for passwords or PINs. Draft replies; Sakib sends.
- Prices, payment methods and delivery charges come only from `business/books.md`. If it says TODO, the draft keeps a `TODO (Sakib)` placeholder.
- Customer names and phones never leave `orders.csv`: not in reports, commits, promos or prompts. Reports use counts and order numbers.
- `orders.csv` columns: `date` (YYYY-MM-DD), `name`, `phone`, `book`, `format` (print/pdf), `price` (taka, number only), `paid` (yes/no/partial), `courier`, `delivered` (yes/no/returned).
- A change to `orders.csv` is only made from information Sakib gives; never mark something paid or delivered on a guess.
