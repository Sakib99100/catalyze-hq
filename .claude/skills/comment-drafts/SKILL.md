---
name: comment-drafts
description: Draft replies to comments on Catalyze Academy posts that Sakib pastes in — answers to questions, thanks, book/admission enquiries moved to WhatsApp. Use when Sakib shares comments to reply to.
---

# /comment-drafts

**Subagent:** `social-manager` (`sales-copy` style for book questions, `admissions-marketer` style for admission questions).

## Inputs
- Comments pasted by Sakib (text or screenshot), and which post they are on.

## Steps
1. Sort each comment: subject question / praise / book enquiry / admission enquiry / complaint / spam.
2. Draft a short public reply for each (1–3 sentences). Subject questions: answer correctly or say "Great question — full answer in our next video" only if that's planned. Price/fee questions: give the public price only if it's in `business/`, else invite to WhatsApp 01826446075.
3. Complaints: calm, take it to private message; flag to Sakib.
4. Spam/abuse: suggest hide/ignore, no reply.

## Output
In the reply to Sakib (and `social/posts/<folder>/comment-drafts.md` if the post folder exists). Commenter names only as shown publicly; never phone numbers.

## Checks before done
- Facts from `business/` only; subject answers double-checked.
- Polite, light Bangla where natural; spelling checked.
- Nothing posted — Sakib replies.
