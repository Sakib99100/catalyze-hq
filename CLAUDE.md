# Catalyze Academy — HQ

Workspace for all five departments of Catalyze Academy: HQ, Video, Social, Sales (books) and Academy (admissions).

## Global rules

- **Claude prepares; Sakib approves.** Never post, publish, send messages, reply to customers, or handle payments or passwords. Prepare the final files and a short summary, then stop for Sakib's approval.
- **Never change, add, upgrade or remove tools without asking Sakib first.** That includes winget/npm/pip installs, new skills, and version changes to anything in the Toolchain below.
- **Real only.** Use only real results, real feedback and real student names (with permission). Never invent testimonials, reviews, results or numbers. If a fact is missing, write `TODO (Sakib)` instead of guessing.
- **Customer and lead data stays local.** Names, phones and addresses live only in `sales/orders.csv` and `academy/leads.csv`, which are git-ignored. Never copy them into other files, commits, prompts to outside services, or reports (use counts or initials in reports).
- Every piece of content points to one goal: **trust**, **books** or **admissions** (see Business model).
- For reels, follow `video/formulas/reel.md`. **Concept reels** follow `video/formulas/concept-reel.md`, built from Sakib's template reel `video/reference/reel_01.mp4` (breakdown: `video/reference/style/reel_01/`).
- **After every final render** of a video (the delivery render Sakib will post, not drafts or tests), copy the finished video and its caption into `READY-TO-POST/` with the date in the file name:
  `.\tools\ready-to-post.ps1 -Video <final.mp4> -Caption <captions.md> -Name <slug>` → `READY-TO-POST\YYYY-MM-DD_<slug>.mp4` + `YYYY-MM-DD_<slug>_caption.md`. Never overwrite (the script adds `_v2`). If the video has no caption file yet, write one first. Copying there is not posting: Sakib still reviews and posts.
- Each department folder has its own `CLAUDE.md` with its local rules; read it before working there.

## Business model

YouTube lessons + reels build **trust** → past-paper **book sales** (income now) + coaching **admissions** (main goal: the June session).

## Brand

| | |
|---|---|
| Navy | `#002141` (backgrounds, titles on light) |
| Gold | `#E3B55B` (headlines on navy, accents) |
| Cream | `#F6F1E7` (light backgrounds) |
| Accents (from reel_01; reels and science diagrams only) | coral `#D95B4F` (the one emphasis word in a hook; protons `#E86A60`), steel blue `#6F8EB1` (neutrons, "what changes") |
| Motto | "Understand Deeper. Connect Faster." |
| WhatsApp | 01826446075 |
| Address | Dhanmondi, Dhaka |
| Email | catalystacademy.bd@gmail.com |
| Facebook | facebook.com/catalyzacademy |
| Instagram | @catalyzeacademy |
| YouTube | @CatalyzeAcademy |

Brand assets live in `video/brand/` (`logo/`, `social-kit/`, `fonts/`, `music/`, `sfx/`); see `video/brand/README.md` for which logo goes where. Short rule: plain logo file on cream/light, `-dark` logo file on navy.

## Departments

| Folder | Department | Main files |
|---|---|---|
| `hq/` | HQ | `goals.md`, `kpi.csv`, `decisions.md`, `week-plans/`, `reports/` |
| `video/` | Video | reels and lessons (see Toolchain) |
| `social/` | Social | `pillars.md`, `calendar/`, `posts/`, `analytics/`, `templates/` |
| `sales/` | Books | `orders.csv` (private), `dm-templates/`, `promos/` |
| `academy/` | Admissions | `offer.md`, `leads.csv` (private), `campaigns/` |
| `business/` | Shared facts | `academy.md`, `books.md`, `audience.md`, `proof/` |
| `READY-TO-POST/` | Finished videos + captions waiting for Sakib to post | `YYYY-MM-DD_<slug>.mp4`, `YYYY-MM-DD_<slug>_caption.md` |

`business/` is the single source of truth for fees, prices, schedules and proof. Never state a fact in content that isn't there.

Subagents: `.claude/agents/` (manager, social-manager, designer, sales-copy, order-tracker, admissions-marketer). Slash commands: `.claude/skills/`.

## Command cheat sheet

**Start here:** `/hq <anything, English or Bangla>`. The manager picks the department and command, runs them in order, and ends with what was made, where, and what Sakib must do. Nothing is ever posted, sent or paid.

| Dept | Command | What it does | Owner | Output |
|---|---|---|---|---|
| All | `/hq <request>` | One entry point: routes, runs the chain, reports | manager → others | depends on the request |
| HQ | `/standup` | Today's items, what's ready to approve/post, orders and follow-ups due, blockers | manager | `hq/standups/<date>.md` |
| HQ | `/week-plan` | Next week day by day across all departments | manager | `hq/week-plans/<monday>.md` |
| HQ | `/weekly-report` | Planned vs done, the week's real numbers, a new KPI row | manager | `hq/reports/<monday>.md`, `hq/kpi.csv` |
| Video | concept reel (via `/hq`) | Reel built from the reel_01 template | main session | `video/episodes/concept-NN-<slug>/` |
| Video | `.\tools\voice-polish.ps1 -In <v> -Out <new>` | Removes hum and hiss, makes the voice clearer, -14 LUFS | main session | new `.mp4` (original kept) |
| Video | `.\tools\ready-to-post.ps1 -Video -Caption -Name` | Copies a final render + caption with the date | main session | `READY-TO-POST/` |
| Video | `/hyperframes`, `/hyperframes-cli`, `/media-use`, `/hyperframes-registry` | HyperFrames: compose, check/snapshot/render, media, ready-made blocks | main session | project folder |
| Video | `/reverse-any-video`, `/style-sampling`, `/figma`, `/slideshow`, `/remotion-to-hyperframes` | Other HyperFrames tools (rebuild a video, styles, Figma, decks, imports) | main session | project folder |
| Social | `/post-pack` | Brand image + captions/hashtags for FB, IG, TikTok, YT Community + times | designer, social-manager | `social/posts/<date>-<slug>/` |
| Social | `/carousel` | 3–10 slide carousel + captions | social-manager, designer | `social/posts/<date>-<slug>/` |
| Social | `/comment-drafts` | Reply drafts for comments Sakib pastes | social-manager | in the reply |
| Social | `/read-analytics` | Summary of an analytics export: what worked | social-manager | `social/analytics/` |
| Books | `/book-promo` | Promo reel script, post, story, WhatsApp catalog text for one book | sales-copy, designer | `sales/promos/<date>-<book>/` |
| Books | `/dm-drafts` | WhatsApp/Messenger reply drafts for book customers | sales-copy | in the reply |
| Books | `/order-update` | Add/update orders from what Sakib says; flags unpaid/undelivered | order-tracker | `sales/orders.csv` (private) |
| Books | `/sales-report` | Week/month book sales against target | order-tracker, manager | `sales/reports/` |
| Academy | `/lead-update` | Add/update admission enquiries, set next follow-up | admissions-marketer | `academy/leads.csv` (private) |
| Academy | `/followups` | Today's follow-up list with a suggested message each | admissions-marketer | `academy/followups/<date>.md` |
| Academy | `/parent-post` | Facebook-first post for parents (image + caption) | admissions-marketer, designer | `social/posts/<date>-parent-<slug>/` |
| Academy | `/campaign` | Week-by-week admission campaign for a batch (default June) | admissions-marketer | `academy/campaigns/<batch>.md` |
| Social | `node social/templates/render.mjs <template> <data.json> <out.png>` | Render one post template to PNG | designer | PNG |

## Toolchain

Set up and tested on 2026-12-08. Machine: Windows 11, Intel i5-8250U (4C/8T), 16 GB RAM, NVIDIA GeForce 940MX 4 GB (too old for current CUDA builds, so all AI tools run on the CPU).

| Tool | Version | How to run |
|---|---|---|
| Git | 2.56.1 | `git` |
| Node.js (LTS) | 26.14.0 (npm 11.21.3) | `node`, `npm` |
| Python | 3.12.10 | `py -3.12`; project packages live in `.venv` |
| FFmpeg / ffprobe | 9.1 (gyan.dev full build) | `ffmpeg`, `ffprobe` |
| HyperFrames CLI | 0.10.20 | `node .claude/skills/hyperframes/scripts/plugin-cli.mjs --cli-version 0.10.20 <command>` from inside a HyperFrames project folder |
| HyperFrames skills | installed in `.claude/skills/` | `/hyperframes`, `/hyperframes-cli`, `/media-use`, `/hyperframes-registry`, etc. |
| faster-whisper | 1.2.1 (ctranslate2 4.9.2), model `small` | `.venv\Scripts\python.exe` → `WhisperModel("small", device="cpu", compute_type="int8")` |
| PyAV | **15.1.0 (pinned)** | used by faster-whisper; 19.x breaks it (`metadata_errors` error) — do not upgrade |
| rembg | 2.0.89 (onnxruntime 1.32.0, CPU) | `.venv\Scripts\python.exe` → `rembg.remove(img, session=new_session("u2net_human_seg"))` |
| numpy / Pillow | 2.5.5 / 13.0.0 | `.venv` |
| Playwright (npm) | 1.65.2, Chromium 159.0.8154.6 (Chrome for Testing) | `node social/templates/render.mjs <template.html> <data.json> <out.png>` from the workspace root; reinstall with `npm ci` then `npx playwright install chromium` |

Reinstall Python packages: `.venv\Scripts\python.exe -m pip install -r requirements.txt`

### Notes

- Use the venv's Python directly (`.venv\Scripts\python.exe`); `Activate.ps1` may be blocked by the execution policy.
- **Why rembg, not Robust Video Matting:** RVM needs PyTorch on a CUDA GPU. The 940MX has 4 GB VRAM and is no longer supported by current PyTorch CUDA builds, so rembg on the CPU is the reliable choice. Expect it to be slow on long clips (cut out only the frames you need).
- faster-whisper `small` on the CPU: about 13 s to load, then roughly real-time or faster. Real test: reel_01's 30 s voice transcribed in 12 s (English, word timings), a few words wrong, so hand-check scripts.
- rembg real test on reel_01 (60 frames, 1080×1920): clean person cutout at 1.25 s per frame. Presenters in concept reels are still photos, so one cutout per reel is enough.
- HyperFrames renders HTML + GSAP to MP4 in a headless browser. A 3 s 1080x1920 clip renders in about 50 s (mostly browser start-up). Brand test: `video/test/engine-test/`.
- `video/reference/build/` was empty at setup, so HyperFrames was chosen as the animation engine.
- Playwright is installed in this workspace (`package.json`, `node_modules/`); its Chromium lives in `%LOCALAPPDATA%\ms-playwright`. Templates: `social/templates/` (`post.html` 1080×1350, `story.html` 1080×1920, `carousel.html` 1080×1350). Fonts are Windows system fonts (Segoe UI, Nirmala UI for Bangla) until brand font files are added to `video/brand/fonts/`.

## Folders

```
video/
  formulas/          reel.md (the reel formula)
  reference/         reel_01.mp4 and other reference videos
  reference/style/   style frames, screenshots
  reference/build/   old build code from reel_01
  brand/             logo/ fonts/ music/ sfx/
  template/          reusable HyperFrames templates (concept-reel/ = reel_01 rebuilt; start concept reels here)
  episodes/          one folder per reel/episode
  test/              scratch tests (not in git)
.claude/agents/      sub-agents
.claude/skills/      skills (HyperFrames pack)
```
