---
name: hq
description: Sakib's single entry point for Catalyze Academy. Takes any request in plain English or Bangla, has the manager subagent route it to the right department (Video, Social, Books, Academy, HQ) and command, runs the steps in order passing each output along, and ends with what was made, where it is saved, and what Sakib must do next. Use whenever Sakib types /hq, or gives a business request without naming a command.
---

# /hq — one door for everything

`/hq <request>` in English, Bangla or a mix. Examples:
`/hq new concept reel on covalent bonding` · `/hq ei shoptaher plan banao` · `/hq a parent asked about fees, draft a reply` · `/hq Rahim paid for the 5070 book`

## Never
Post, publish, schedule, send messages, reply to customers, or handle payments or passwords. Every step ends in files or drafts for Sakib to approve. If the request asks for one of these ("post it", "send it to the parent", "take the payment"), prepare everything up to that point and put the action under **Sakib must**.

## Steps

### 1. Route (manager subagent)
Call the `manager` subagent with the request word for word and the line "Route this /hq request". It answers with the routing block from its "Routing for /hq" section: departments in order, commands, and the plan. Do not re-route it yourself unless the manager's answer is missing a department the request clearly names.

If the request is too vague to route (no topic, no department can be inferred), ask Sakib **one** short question and stop.

### 2. Tell Sakib, in one line
```
Department: <Video → Social → HQ> | Command: </post-pack, …> | Plan: <one sentence>
```
Write it in the language Sakib used (Bangla in, Bangla out; the file contents stay in English unless he asks).

### 3. Run the chain
Run each step in order. For each step, read that command's `SKILL.md` (or the Video procedure below) and follow it, using its owner subagent as the skill says. Pass the previous step's output paths into the next step, for example the reel's `video/episodes/<slug>/` folder and its script go into `/post-pack`, and the post folder goes into the calendar entry.

- If a step is blocked (a `TODO (Sakib)` fact it needs, a missing voice recording or photo), do everything that is not blocked, mark the step **Blocked: <what is missing>**, and carry on with the rest of the chain where it still makes sense.
- If a step fails twice, stop and tell Sakib what failed (global rule).
- Facts (fees, prices, dates, results) only from `business/`. Customer and lead names and phones stay in the private CSVs.

### 4. Finish with the report
```
Made
- <thing> → <path>
Saved / updated
- <path> (what changed)
Blocked
- <step>: <what is missing>          (omit if none)
Sakib must
- Approve: …   Record: …   Post: …   Reply: …   Fill: …
```
Only list files that really exist now. "Sakib must" is never empty when something was made: at minimum, approve it.

## Video procedure (no single command)
Video work is done in the main session (renders need PowerShell), following:
- **Concept reel:** `video/formulas/concept-reel.md` + copy `video/template/concept-reel/` to `video/episodes/concept-NN-<slug>/`, steps in its `README.md`. Without Sakib's voice recording: write `script.md`, build and check the visuals with the reel_01 voice as a timing stand-in, mark "Record voice" for Sakib.
- **Other reels / lessons:** `video/formulas/reel.md` (if it exists; if not, say so and use the concept-reel formula's structure) and the HyperFrames skills (`/hyperframes`, `/hyperframes-cli`, `/media-use`).
- **Clean up a voice:** `.\tools\voice-polish.ps1 -In <video> -Out <new>`.
- **Final render** (the version Sakib will post, after he approves it): `.\tools\ready-to-post.ps1` → `READY-TO-POST/`.

## Routing table (summary; the manager has the full one)

| Department | Typical requests | Command(s) |
|---|---|---|
| Video | reel, concept reel, short, lesson video, render, voice clean-up | Video procedure above |
| Social | post, image, carousel, captions, hashtags, comments, analytics | `/post-pack`, `/carousel`, `/comment-drafts`, `/read-analytics` |
| Books | book promo, book order, paid, shipped, DM about a book, sales numbers | `/book-promo`, `/order-update`, `/dm-drafts`, `/sales-report` |
| Academy | admission, enquiry, lead, parent post, follow-ups, June batch campaign | `/lead-update`, `/followups`, `/parent-post`, `/campaign` |
| HQ | plan the week, standup, weekly report, calendar, decisions, "what's next" | `/week-plan`, `/standup`, `/weekly-report`, calendar entry |

Common chains:
- **New reel:** Video (build) → Social `/post-pack` (cover image + captions for the reel) → HQ (add to `social/calendar/YYYY-MM.md` and this week's `hq/week-plans/` row).
- **New book:** Books `/book-promo` → HQ (calendar).
- **Admission enquiry:** Academy `/lead-update` → (if asked) `/followups` draft message.
- **Analytics export:** Social `/read-analytics` → HQ (kpi row via `/weekly-report` if it is the week's numbers).
