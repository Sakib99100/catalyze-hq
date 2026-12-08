# Social

Facebook, Instagram, TikTok, YouTube (Shorts + Community). Owner subagents: **social-manager** (calendar, captions, hashtags, timing) and **designer** (images).

## Files
- `pillars.md`: the six content pillars, how often, which goal
- `calendar/YYYY-MM.md`: month calendar, one row per planned post
- `posts/<YYYY-MM-DD>-<slug>/`: one folder per post: `image.png` (or `slide-01.png`…), `captions.md`, `source.html`
- `analytics/`: exports Sakib downloads (raw, untouched) and `/read-analytics` summaries
- `templates/`: HTML templates + `render.mjs` (Playwright → PNG)

## Rules
- Brand: navy `#002141`, gold `#E3B55B`, cream `#F6F1E7`. Only these plus white and near-black text, plus the reel accents (coral `#D95B4F`, steel blue `#6F8EB1`) for one emphasis word or science diagrams, as in reel_01.
- Every post names its pillar and its goal (trust / books / admissions) and ends with one clear call to action that matches that goal.
- Prices, dates, fees, results: copy from `business/` exactly. Missing → `TODO (Sakib)`, never guess.
- Never post or schedule. A post is "ready" when its folder has the image, captions and a filled checklist; Sakib posts it.
- Posting times in `pillars.md` are starting guesses until `/read-analytics` has real data; say so when using them.
- Render images: `node social/templates/render.mjs <template> <data.json> <out.png>` from the workspace root.
