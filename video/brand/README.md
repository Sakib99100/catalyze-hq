# Brand assets

Received from Sakib on 2026-12-08 (`Catalyze-Academy-Logo-Pack.zip`, `Catalyze-Academy-Social-Kit.zip`). Originals unchanged.

## logo/

Rule: **plain name = navy logo on a transparent background → use on cream/white/light.**
**`-dark` = white/gold logo on a solid navy (#002141) box → use on navy only** (the box matches brand navy exactly, so it disappears there).

| File | Shape | Use |
|---|---|---|
| `catalyze-logo-horizontal.svg/.png` | icon left, name right | **Default on cream** (post/story/carousel footers) |
| `catalyze-logo-horizontal-dark.svg/.png` | same, for navy | **Default on navy** |
| `catalyze-logo-horizontal-tagline(-dark)` | + "Understand Deeper • Connect Faster" | Large placements only (≥ 600 px wide), e.g. end cards, banners |
| `catalyze-logo(-dark)` | stacked: icon above name | Square/centred placements, video end cards |
| `catalyze-logo-tagline(-dark)` | stacked + tagline | Posters, title cards |
| `catalyze-icon(-dark)` | flask-in-C icon only | Watermark, favicon, small corners, reel overlays |
| `Catalyze-Academy-profile-*.png` | 1000×1000 profile images (navy / white, with/without name) | Profile pictures on each platform |

Prefer the `.svg` in HTML templates and HyperFrames (sharp at any size); use `.png` where SVG isn't accepted.
Minimum size: keep the horizontal logo at least ~300 px wide so "ACADEMY" stays readable.

## social-kit/

| File | Use |
|---|---|
| `Facebook-cover-1640x856.png` | Facebook page cover |
| `YouTube-banner-2560x1440.png` | YouTube channel banner |
| `X-Twitter-header-1500x500.png` | X / Twitter header |
| `IG-highlight-*.png` (Concepts, Contact, Courses, FAQ, Free-Demo, Past-Papers, Results) | Instagram story highlight covers |
| `Catalyze-Academy-profile-name-navy.png`, `Catalyze-Academy-profile-navy.png` | Profile pictures (same as in `logo/`) |

## Still to add
- `fonts/`: brand font files (the logo's serif and the sans used for "ACADEMY") if available. Templates use Segoe UI until then.
- `music/`, `sfx/`
