# Catalyze Ink

Write on the slides with the pen. After a short pause, your writing turns into neat text in a handwriting font. Chemistry is formatted for you (H₂O, Fe³⁺, cm³, →). Everything is free and works offline, and all 12 decks (`chNN-*/slides/index.html`) have it.

## Start

1. Double-click **`helper/Start Ink Helper.cmd`**. A black window opens (leave it open while you teach or record), and your browser opens the deck list at **http://localhost:5071/**.
2. Click a chapter and write on the slide with your pen.

Always open the slides through the helper (http://localhost:5071/…).
- Without it, the pen still draws and highlights, but writing does **not** turn into text, there is **no PDF**, and the ink is kept only in that browser.
- Write directly on the page. The Claude app's own "markup" tool only draws on a picture; the slide never sees it.

## Pen and mouse

- **The pen writes; the mouse and keyboard run the slides.** Mouse clicks still work on buttons, sliders and 3D models.
- To let the mouse draw too, use the mouse button on the toolbar.
- Tap the pen on the left or right edge of the slide to go back or forward.
- The back end of the pen (if it has one) is an eraser.

## Keys

| Key | What it does |
|---|---|
| → Space PgDn / ← PgUp | next step or slide / back. A quick **Space** tap = next |
| **hold Space** while writing | keep that writing as ink (no text) |
| **C** | convert now (also converts writing you kept with Space) |
| **Ctrl+Z** / Z | undo. Straight after a conversion, it turns the text back into ink, and that writing stays ink |
| P | pen on/off (off = the pen clicks like a mouse) |
| M | gold highlighter (never turns into text) |
| E | eraser (erases ink, text and shapes) |
| L | laser pointer |
| 1–5 | navy, gold, red, black, white |
| [ ] | thinner / thicker (3 sizes) |
| X | clear this slide (Ctrl+Z brings it back) |
| B | new blank whiteboard after this slide |
| H | hide or show the toolbars (do this before you record) |
| F | full screen |
| ? | help |

Toolbar extras:
- **Aa**: writing → text on/off.
- **1s**: the pause before converting (0.6, 1, 1.5 or 2.5 s).
- **Ff**: the handwriting font.
- **PDF**: export the lesson as a PDF.
- The dot at the bottom shows where your ink is saved: **green** = in the file, **gold** = in this browser only, **red** = not saved.
- Drag the dotted grip at the top to move the toolbar.

## What gets converted

- **Writing** becomes text in the same place, with a similar size and the same colour.
- **Chemistry:** H2O → H₂O, NH4Cl → NH₄Cl, Fe3+ → Fe³⁺, SO42- → SO₄²⁻, cm3 → cm³, dm3 → dm³, 2e- → 2e⁻, oC → °C, state symbols (aq) (s) (l) (g).
- **Symbols inside a line:** → ⇌ (two half-arrows) ↑ ↓ Δ ✓ ✗.
- **Shapes** are made neat: straight lines, arrows, circles/ovals, boxes and triangles.
- **Drawings stay ink.** So do the highlighter and anything you keep with Space.
- **Not sure? It keeps your ink** and shows a small gold **?**. Tap it to see what it read, then choose **Use it** or **Keep ink**. It never guesses chemistry. The **?** is hidden when you press H, so it never shows on camera.

The reading is done by the Windows handwriting recogniser, through the helper. A chemistry checker then uses the 324 formulas from the decks to pick the right reading (I/l, 0/O, Z/2 mix-ups).

## Fix common misreads: `corrections.js`

Open `_shared/ink/corrections.js` in Notepad:
- **`replace`**: `'what it reads': 'what you meant'`, for example `'rtp': 'r.t.p.'`.
- **`formulas`**: add formulas you write often that are not yet in the decks.

Save the file and reload the slides.

## Fonts

**Ff** on the toolbar switches the font for new writing. Text you have already converted keeps its font.

| Font | File | Licence |
|---|---|---|
| Caveat (default) | `fonts/Caveat.ttf` | SIL Open Font License 1.1 (`fonts/OFL-Caveat.txt`) |
| Patrick Hand | `fonts/PatrickHand-Regular.ttf` | OFL 1.1 |
| Kalam | `fonts/Kalam-Regular.ttf` | OFL 1.1 |
| Architects Daughter | `fonts/ArchitectsDaughter-Regular.ttf` | OFL 1.1 |
| Ink Free | built into Windows | — |
| **My handwriting** | save your own font as `fonts/my-handwriting.ttf` | yours |

To use your own handwriting as a font, make a .ttf (for example with a free handwriting-to-font website), name it `my-handwriting.ttf`, and put it in `_shared/ink/fonts/`. It then appears in the **Ff** list.

## PDF export

Press **PDF** on the toolbar. The helper makes one PDF of the whole lesson:
- every slide in its final state (all steps shown);
- with your writing on it;
- including the whiteboards you added with B.

It is saved as `chNN-…/exports/chNN-…-annotated-YYYY-MM-DD.pdf` and takes about 1.5 minutes for a 45-slide deck.

You can also run it by hand while the helper is running: `node _shared/ink/tools/export-pdf.js ch03-stoichiometry`.

## Where the ink is saved

- **`chNN-…/slides/ink.json`**: one file per deck, written by the helper about 1.5 s after each change.
- **`chNN-…/slides/ink-backups/`**: one backup per day.
- The browser also keeps a copy. If the two differ, the newer one wins.

Whiteboards added with B keep their ink in the file and appear in the PDF. When you reload the page they are not re-created, but their ink is not lost.

## Files

| File | Job |
|---|---|
| `ink.js` | the layer, pen, toolbar, conversion and saving (the one line each deck loads) |
| `shapes.js` | finds lines, arrows, circles, boxes, ✓ ✗ ⇌ in strokes |
| `chem-pick.js` | picks the best reading using chemistry knowledge; marks unsure ones |
| `chem-format.js` | subscripts, charges, units, arrows |
| `corrections.js` | your misread list (edit this) |
| `vocab.js` | the formulas from the decks (rebuild: `node _shared/ink/tools/build-vocab.js`) |
| `fonts/` | the handwriting fonts and their licences |
| `helper/` | the local helper: recogniser, saving, PDF, serving the slides |
| `tools/` | `swap-old-pen.py` (replaced each deck's old pen), `export-pdf.js`, `build-vocab.js` |
| `test/` | recogniser test page, synthetic handwriting, accuracy results |
