# Mark Trap Ep. 2: "Mr has no units" (relative formula mass)

- **Pillar:** 1 Mark Trap · **Goal:** trust → books · **Post:** Sun 13 Dec 2026, 8:30 pm (YT Short 7:30 pm, TikTok 9:00 pm)
- **Formula:** `video/formulas/reel.md` (beats stretched to ~50 s) · **Template:** `video/template/concept-reel/`
- **Topic (from Sakib, 2026-12-08):** "Mr has no units"
- **Status:** DRAFT script. Sakib checks every fact marked 🔬, then records. Written by Claude in the main session (no `scriptwriter` subagent exists yet).

## Facts check (Sakib ticks before recording)
- [ ] 🔬 F1: Relative atomic mass **Ar** and relative formula mass **Mr** have **no units**
- [ ] 🔬 F2: "Relative" means compared with **1/12 of the mass of a carbon-12 atom**, so the units cancel
- [ ] 🔬 F3: Mr = sum of the Ar values in the formula. CO₂: C = 12, O = 16 → 12 + 16 + 16 = **44**
- [ ] 🔬 F4: Writing "Mr = 44 g" or "Mr = 44 g/mol" loses the mark in Cambridge 5070 / 0620 mark schemes (check: is this how your mark schemes treat it?)
- [ ] 🔬 F5: The mass of **1 mol** of CO₂ is **44 g**; **molar mass** = **44 g/mol** (this one has units)
- [ ] 🔬 F6: moles = mass ÷ molar mass, e.g. 88 g ÷ 44 g/mol = **2 mol**

## Script (138 words, ≈ 51 s at Sakib's reel_01 pace of 2.7 words/s)

| Time | Beat | Voice (Sakib reads this) | On screen | Pill |
|---|---|---|---|---|
| 0–4 | Hook | "Forty-four… or forty-four grams? Only one gets the mark." | navy "44 or 44 g?" → coral "Only one gets the mark." → grey "Same CO₂." | — |
| 4–9 | Exam question | "Question: calculate the relative formula mass, M-r, of carbon dioxide." | Title word **Mr** (or **FORMULA MASS**) with gold underline | "Calculate Mr of CO₂" |
| 9–17 | The working | "Carbon is twelve, oxygen is sixteen, two oxygens. Twelve plus thirty-two: forty-four." | C = 12, O = 16 × 2 → **12 + 32 = 44** 🔬F3 | "C = 12 · O = 16 → 44" |
| 17–24 | The trap | "Then you write forty-four grams. Mark gone." | coral **Mr = 44 g ✗** 🔬F4 | "The trap: Mr = 44 g ✗" |
| 24–34 | The fix | "M-r is *relative*: compared with one-twelfth of a carbon-twelve atom, so the units cancel. No units. Just forty-four." | navy **Mr = 44 ✓** · small: "relative to 1/12 of a ¹²C atom" 🔬F1 F2 | "Relative = compared → no units" |
| 34–43 | When grams DO appear | "Grams come in with one mole. One mole of carbon dioxide is forty-four grams. Molar mass: forty-four grams per mole." | steel-blue chip "1 mol CO₂ = 44 g" → "molar mass = 44 g/mol" 🔬F5 | "Mr = 44 · molar mass = 44 g/mol" |
| 43–48 | 3-second check | "So check the word. Relative? No units. Per mole? Grams per mole." | chips: coral "Relative → no units", blue "Per mole → g/mol" | "Relative? No units." |
| 48–50 | Payoff | "Read the word. Then the unit." | — | "Read the word. Then the unit." |
| 50–55.5 | End card | (silent) | Navy end card: motto, "O Level 5070 · IGCSE 0620 Chemistry", "Dhanmondi, Dhaka", button "WhatsApp 01826446075", small line "Past-paper practice? Message us" | — |

## Template values (for `index.html` when building)
- `#hook`: line1 "44 or 44 g?", line2 "Only one gets the mark.", question "Same CO₂."
- `#title`: word "Mr" (or "FORMULA MASS", 12 characters, the maximum)
- `#diagram`: redraw: working (C 12 + O 16 + O 16 = 44), wrong card (coral, "Mr = 44 g ✗"), right card (navy, "Mr = 44 ✓"), then steel-blue "1 mol = 44 g / molar mass 44 g/mol"
- `#rule`: chip1 "Relative → no units", chip2 "Per mole → g/mol"
- `#pills`: the Pill column above, retimed to the voice
- `#endcard`: dm line "Past-paper practice? Message us" (no book titles or prices: `business/books.md` is still TODO)
- Root duration: ~55.5 s (voice ~50 s + 5.5 s end card); all scene timings stretch from the 30 s template.

## Recording notes
- Quiet room, phone 20–30 cm away, airplane mode. 2–3 takes.
- Say "M-r" as two letters. Stress *relative* in the fix line: that word is the whole trap.
- Pause half a second after "Mark gone." and after "Just forty-four."
- Aim for 47–50 s. If long, cut "Twelve plus thirty-two" first.
- Save as `video/episodes/mark-trap-02/voice.m4a`.
