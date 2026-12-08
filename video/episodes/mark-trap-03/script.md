# Mark Trap Ep. 3: "NaCl molecules?" (giant ionic lattice)

- **Pillar:** 1 Mark Trap · **Goal:** trust → books · **Post:** Tue 15 Dec 2026, 8:30 pm (YT Short 7:30 pm, TikTok 9:00 pm)
- **Formula:** `video/formulas/reel.md` (beats stretched to ~50 s) · **Template:** `video/template/concept-reel/`
- **Topic (from Sakib, 2026-12-08):** "NaCl molecules?" → giant ionic lattice
- **Status:** DRAFT script. Sakib checks every fact marked 🔬, then records. Written by Claude in the main session (no `scriptwriter` subagent exists yet).

## Facts check (Sakib ticks before recording)
- [ ] 🔬 F1: Sodium chloride is an **ionic** compound made of **Na⁺** and **Cl⁻** ions
- [ ] 🔬 F2: It forms a **giant ionic lattice**: a regular 3-D arrangement of alternating Na⁺ and Cl⁻ ions; **there are no NaCl molecules**
- [ ] 🔬 F3: The ions are held by **strong electrostatic attraction between oppositely charged ions**, acting **in all directions** (ionic bonds)
- [ ] 🔬 F4: "NaCl" is the **formula**: it shows the **ratio** of ions, **1 : 1**
- [ ] 🔬 F5: High melting point because **lots of energy is needed to overcome the strong attractions between the ions** (NaCl melts at about 801 °C; the number is only in the notes, not said)
- [ ] 🔬 F6: Writing "molecules of NaCl" or "intermolecular forces" in NaCl loses the mark in Cambridge 5070 / 0620 mark schemes (check: is this how your mark schemes treat it?)
- [ ] 🔬 F7: Conducts electricity when **molten or dissolved in water** (ions free to move), **not when solid**

## Script (138 words, ≈ 51 s at Sakib's reel_01 pace of 2.7 words/s)

| Time | Beat | Voice (Sakib reads this) | On screen | Pill |
|---|---|---|---|---|
| 0–4 | Hook | "Molecules… or ions? Only one gets the mark." | navy "NaCl molecules?" → coral "Only one gets the mark." → grey "Same salt." | — |
| 4–9 | Exam question | "Question: explain why sodium chloride has a high melting point." | Title word **NaCl** (or **IONIC LATTICE**, too long; use **NaCl**) | "Why does NaCl have a high melting point?" |
| 9–17 | The trap | "You write: strong forces between NaCl molecules. Mark gone. Sodium chloride has no molecules." | coral **"NaCl molecules" ✗** · coral **"intermolecular forces" ✗** 🔬F2 F6 | "The trap: NaCl molecules ✗" |
| 17–29 | The fix | "Sodium chloride is ionic. Sodium ions, Na-plus, and chloride ions, Cl-minus, alternate in a giant ionic lattice, in three dimensions." | lattice grid of coral Na⁺ / steel-blue Cl⁻ dots, alternating, growing 🔬F1 F2 | "Giant ionic lattice: Na⁺ and Cl⁻" |
| 29–38 | Why high melting point | "Oppositely charged ions attract strongly, in all directions. Melting means overcoming those attractions, and that takes a lot of energy." | arrows between neighbouring ions; navy **"strong electrostatic attraction" ✓** 🔬F3 F5 | "Strong attraction between ions → lots of energy" |
| 38–44 | What "NaCl" means | "So NaCl isn't a molecule. It's the ratio: one sodium ion for every chloride ion." | steel-blue chip "NaCl = ratio 1 : 1" 🔬F4 | "NaCl = 1 : 1 ratio" |
| 44–49 | 3-second check | "Ionic compound? Say ions and lattice. Never molecules." | chips: coral "molecules ✗", blue "ions + lattice ✓" | "Ionic? Ions + lattice." |
| 49–51 | Payoff | "Ions, not molecules." | — | "Ions, not molecules." |
| 51–56.5 | End card | (silent) | Navy end card: motto, "O Level 5070 · IGCSE 0620 Chemistry", "Dhanmondi, Dhaka", button "WhatsApp 01826446075", small line "Past-paper practice? Message us" | — |

F7 (conductivity) is **not** in the script to keep it to one fact; it's a good Ep. 4 or a follow-up quiz ("Does solid NaCl conduct?").

## Template values (for `index.html` when building)
- `#hook`: line1 "NaCl molecules?", line2 "Only one gets the mark.", question "Same salt."
- `#title`: word "NaCl"
- `#diagram`: redraw: wrong cards (coral "NaCl molecules ✗", "intermolecular forces ✗"), then a 2-D (or isometric) lattice of alternating Na⁺ (coral) and Cl⁻ (steel blue) circles, attraction arrows, right card (navy "strong electrostatic attraction between ions ✓"), chip "NaCl = 1 : 1"
- `#rule`: chip1 "molecules ✗", chip2 "ions + lattice ✓"
- `#pills`: the Pill column above, retimed to the voice
- `#endcard`: dm line "Past-paper practice? Message us"
- Root duration: ~56.5 s (voice ~51 s + 5.5 s end card).

## Recording notes
- Quiet room, phone 20–30 cm away, airplane mode. 2–3 takes.
- Say "Na-plus" and "Cl-minus" clearly. Stress *ions* and *lattice*.
- Pause half a second after "Mark gone." and after "in three dimensions."
- Aim for 48–51 s. If long, cut "in three dimensions" first.
- Save as `video/episodes/mark-trap-03/voice.m4a`.
