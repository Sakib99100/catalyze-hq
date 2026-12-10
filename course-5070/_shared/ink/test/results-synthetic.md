# Catalyze Ink: recogniser accuracy (2026-12-10 19:43)

Sample sets: synthetic-neat, synthetic-quick, synthetic-slanted, synthetic-small, synthetic-wide

Score = samples read exactly right (spaces ignored) out of 5; in brackets the share of characters wrong.

| Sample | Windows (new API) | Windows classic, dictionary | Windows classic, no dictionary | Classic + chemistry chooser |
|---|---|---|---|---|
| H2O | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) |
| CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | 0/5 (21%) | 0/5 (22%) | 0/5 (19%) | 0/5 (4%) |
| 0.0400 mol | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) |
| 24 000 cm3 | 5/5 (0%) | 4/5 (3%) | 4/5 (3%) | 5/5 (0%) |
| Fe3+ | 0/5 (50%) | 0/5 (50%) | 5/5 (0%) | 5/5 (0%) |
| pH = 7 | 3/5 (10%) | 4/5 (5%) | 5/5 (0%) | 5/5 (0%) |
| endothermic | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) |
| r.t.p. | 0/5 (17%) | 0/5 (17%) | 5/5 (0%) | 5/5 (0%) |
| Magnesium burns with a bright white flame | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) | 5/5 (0%) |
| **All** | **28/45** (11%) | **28/45** (11%) | **39/45** (2%) | **40/45** (0%) |

Equation with the arrow position ignored (Stage 3 detects arrows as drawn shapes, not letters): Windows (new API): 0/5 · Windows classic, dictionary: 0/5 · Windows classic, no dictionary: 0/5 · Classic + chemistry chooser: 3/5

Speed: all 3 recognisers together, 248 ms average on the helper (max 741 ms), 252 ms round trip.

## Every reading

| Writer | Target | Windows (new API) | Windows classic, dictionary | Windows classic, no dictionary | Classic + chemistry chooser | Chooser sure? |
|---|---|---|---|---|---|---|
| synthetic-neat | H2O | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | yes |
| synthetic-neat | CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | `CaO + 2NH4CI = CaCa + 2NH3+H20` | `CaO + 2NH4CI = CaCa + 2NH3+H20` | `CaO + 2NH4CI = CaC12 + 2NH3+H20` | `CaO + 2NH4Cl = CaCl2 + 2NH3 + H2O` | yes |
| synthetic-neat | 0.0400 mol | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | yes |
| synthetic-neat | 24 000 cm3 | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000 cm3` | yes |
| synthetic-neat | Fe3+ | `Fe` | `Fe` | ✅ `Fe3+` | ✅ `Fe3+` | yes |
| synthetic-neat | pH = 7 | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH = 7` | yes |
| synthetic-neat | endothermic | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | yes |
| synthetic-neat | r.t.p. | `r.tp.` | `r.tp.` | ✅ `r.t.p.` | ✅ `r.t.p.` | yes |
| synthetic-neat | Magnesium burns with a bright white flame | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | yes |
| synthetic-quick | H2O | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | yes |
| synthetic-quick | CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | `CaO + 2NH4CI > CaCa + 2NH3+H20` | `CaO + ZNH4CI > CaCa + 2NH3+H20` | `CaO + ZNH4CI > CaCa + 2NH3+H20` | `CaO + 2NH4Cl s CaCl2 + 2NH3 + H2O` | no → keep ink + ? |
| synthetic-quick | 0.0400 mol | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | yes |
| synthetic-quick | 24 000 cm3 | ✅ `24000cm3` | `24000cm?` | `24000cm?` | ✅ `24000 cm3` | yes |
| synthetic-quick | Fe3+ | `Fe` | `Fe` | ✅ `Fe3+` | ✅ `Fe3+` | yes |
| synthetic-quick | pH = 7 | `p/H=7` | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH = 7` | yes |
| synthetic-quick | endothermic | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | yes |
| synthetic-quick | r.t.p. | `r.tp.` | `r.tp.` | ✅ `r.t.p.` | ✅ `r.t.p.` | yes |
| synthetic-quick | Magnesium burns with a bright white flame | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | yes |
| synthetic-slanted | H2O | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | yes |
| synthetic-slanted | CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | `CaO + 2NH4CI > CaCa + 2NH3+H20` | `CaO + 2NH4CI > CaCa + ZNH3 +H20` | `CaO + 2NH4CI > CaCa + 2NH3 +H20` | `CaO + 2NH4Cl s CaCl2 + 2NH3 + H2O` | no → keep ink + ? |
| synthetic-slanted | 0.0400 mol | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | yes |
| synthetic-slanted | 24 000 cm3 | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000 cm3` | yes |
| synthetic-slanted | Fe3+ | `Fe` | `Fe` | ✅ `Fe3+` | ✅ `Fe3+` | yes |
| synthetic-slanted | pH = 7 | `p/H=7` | `p/H=7` | ✅ `pH=7` | ✅ `pH = 7` | yes |
| synthetic-slanted | endothermic | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | yes |
| synthetic-slanted | r.t.p. | `r.tp.` | `r.tp.` | ✅ `r.t.p.` | ✅ `r.t.p.` | yes |
| synthetic-slanted | Magnesium burns with a bright white flame | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | yes |
| synthetic-small | H2O | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | yes |
| synthetic-small | CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | `CaO + ZNH4CI = CaCa + 2NH3+H20` | `CaO + 2NH4CI = CaCa + ZNH3 +H20` | `CaO + 2NH4CI = CaCla + 2NH3 +H20` | `CaO + 2NH4Cl = CaCl2 + 2NH3 + H2O` | yes |
| synthetic-small | 0.0400 mol | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | yes |
| synthetic-small | 24 000 cm3 | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000 cm3` | yes |
| synthetic-small | Fe3+ | `Fe` | `Fe` | ✅ `Fe3+` | ✅ `Fe3+` | yes |
| synthetic-small | pH = 7 | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH = 7` | yes |
| synthetic-small | endothermic | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | yes |
| synthetic-small | r.t.p. | `r.tp.` | `r.tp.` | ✅ `r.t.p.` | ✅ `r.t.p.` | yes |
| synthetic-small | Magnesium burns with a bright white flame | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | yes |
| synthetic-wide | H2O | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | ✅ `H2O` | yes |
| synthetic-wide | CaO + 2NH4Cl → CaCl2 + 2NH3 + H2O | `CaO + ZNH4CI = CaC/2 + ZNH3+ H2O` | `CaO + ZNH4CI = CaC/2 + ZNH3 + H2O` | `CaO + ZNH4CI = CaC12 + 2NH3 + H20` | `CaO + 2NH4Cl = CaCl2 + 2NH3 + H2O` | yes |
| synthetic-wide | 0.0400 mol | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | ✅ `0.0400 mol` | yes |
| synthetic-wide | 24 000 cm3 | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000cm3` | ✅ `24000 cm3` | yes |
| synthetic-wide | Fe3+ | `Fe` | `Fe` | ✅ `Fe3+` | ✅ `Fe3+` | yes |
| synthetic-wide | pH = 7 | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH=7` | ✅ `pH = 7` | yes |
| synthetic-wide | endothermic | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | ✅ `endothermic` | yes |
| synthetic-wide | r.t.p. | `r.tp.` | `r.tp.` | ✅ `r.t.p.` | ✅ `r.t.p.` | yes |
| synthetic-wide | Magnesium burns with a bright white flame | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | ✅ `Magnesium burns with a bright white flame` | yes |
