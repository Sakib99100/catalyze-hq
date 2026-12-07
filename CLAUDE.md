# Catalyze Academy — HQ

Video production workspace for Catalyze Academy.

## Rules

- **Never change, add, upgrade or remove tools without asking Sakib first.** That includes winget/npm/pip installs, new skills, and version changes to anything in the Toolchain below.
- **Never post, publish, send messages or handle payments.** Prepare the final files and a short summary, then stop so Sakib can review and approve.
- For reels, follow `video/formulas/reel.md`.

## Brand

| | |
|---|---|
| Navy | `#002141` (backgrounds) |
| Gold | `#E3B55B` (headlines, accents) |
| WhatsApp | 01826446075 |
| Location | Dhanmondi |
| Motto | "Understand Deeper. Connect Faster." |

Brand assets live in `video/brand/` (`logo/`, `fonts/`, `music/`, `sfx/`).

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

Reinstall Python packages: `.venv\Scripts\python.exe -m pip install -r requirements.txt`

### Notes

- Use the venv's Python directly (`.venv\Scripts\python.exe`); `Activate.ps1` may be blocked by the execution policy.
- **Why rembg, not Robust Video Matting:** RVM needs PyTorch on a CUDA GPU. The 940MX has 4 GB VRAM and is no longer supported by current PyTorch CUDA builds, so rembg on the CPU is the reliable choice. Expect it to be slow on long clips (cut out only the frames you need).
- faster-whisper `small` on the CPU: about 13 s to load, then roughly real-time or faster.
- HyperFrames renders HTML + GSAP to MP4 in a headless browser. A 3 s 1080x1920 clip renders in about 50 s (mostly browser start-up). Brand test: `video/test/engine-test/`.
- `video/reference/build/` was empty at setup, so HyperFrames was chosen as the animation engine.

## Folders

```
video/
  formulas/          reel.md (the reel formula)
  reference/         reel_01.mp4 and other reference videos
  reference/style/   style frames, screenshots
  reference/build/   old build code from reel_01
  brand/             logo/ fonts/ music/ sfx/
  template/          reusable HyperFrames templates
  episodes/          one folder per reel/episode
  test/              scratch tests (not in git)
.claude/agents/      sub-agents
.claude/skills/      skills (HyperFrames pack)
```
