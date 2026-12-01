# EV-POP-CLAMP — after-tap stat labels = the REAL change after clamp (law 3, law 11) · review/ev-pop-clamp **1427cecc**
Worker session_01964izE6iLw7tdUW4BfF62M (opus), order FOREMAN D c4 session_01964izFdVJRm2vBKhDEMHT8, 01/12.
PRIORITY #1 CHECK: OD law 3 | main 482f9c25 j1 core apply + j67 ALT67 | review/* none (no alt67/clamp branch) | claims row by Foreman D c4.
KIT CHECK: no kit / CSS change; labels stay kitStatFx (KIT §57.1, jstatfx) — the fix is the number core apply hands it.
Branch FROM LIVE 482f9c25 (not from ev-choice3-r2). 3 files vs LIVE (j1.js, dev/test/pop-clamp-scan.js, index.html), **0 deletions**; sw.js = LIVE (CDN 403, lander rebuilds).

## Fix (dev/build/j1.js `apply`, the one source)
Before: apply queued popNum(k, v) with the ASKED value, then clamped (0..100, sucCap, Bạc ≥ 0, maid Lòng 0..100) → a rise past the cap / a drop past the floor flew a number that never happened.
After: apply reads each stat before (b0), clamps, then pops `at(k) − b0[k]` (only non-zero). Every caller of apply / ap(S,…) (j67 ap67, chooseM fx, every go) gets it.

## Family (law 11) — every place that flies a stat label (static part of the scan; a new caller FAILS until checked)
| site | number it flies | real Δ? |
|---|---|---|
| j1 apply → popNum | before: asked v · after: at(k)−b0 | **fixed** |
| j11 apply wrapper → feedback("coin") | S.bac − b | yes |
| j76 «Ngủ một đêm» | min(sucCap, …) − s0 | yes |
| jagknow mat | S.mat − before | yes |
| jfx kfNumbers (result card) | S[k] − before[k] | yes (but see KIT REQUEST) |
| jfx coin / stipend KFX.pay | p.bac − b | yes |
| jstatfx sample page | no game state | — |

## Before / after (core sweep, 53 cases per device; real mouse taps)
| case | LIVE 482f9c25 (label) | branch (label) | real Δ |
|---|---|---|---|
| Sủng/Danh/Sức/Sắc/Tài/Tâm cơ/Đức/Lòng 98 +10 | +10 | +2 | +2 |
| same at 3 −10 | −10 | −3 | −3 |
| at cap +4 / at floor −4 | +4 / −4 | none | 0 |
| Bạc 3 −10 / 0 −4 | −10 / −4 | −3 / none | −3 / 0 |
| tap «Sức past cap» (Sức cap−3, +12) | +12 | +3 | +3 |
| tap «Bạc past 0» (Bạc 25, fx −25 then go −15) | −40 | −25 | −25 |
| j67 ALT67 rd:rc-nc-o14#open twin (probe on ev-choice3-r2 + this j1) | −28 | −14 (3/3 reps) | −14 |
| j7-035 «Sức +5» at a full bar | +5 | none | 0 |

## Tests (offline box, STUB_CDN=1 + 1×1 png)
- `STUB_CDN=1 node dev/test/pop-clamp-scan.js <out> fold,ipadAir [index.html]` — branch **ALL PASS 7** (static 8 sites all checked; core 53/53 Fold + iPad; mouse taps 3/3 Fold 755x1000 + iPad 1180x820; no page errors).
- LIVE build: **FAILS** (core 34 wrong, taps 2 wrong). Mutation `MUT=prepop` (page apply wrapped back to the asked-value pop): **FAILS** (36 wrong + 2 taps).
- oldsave-r1 (LIVE 482f9c25 as old) **16/16** · one-core-guard **PASS** · kit-std REPORT_ONLY SUBS=0 branch **6 = LIVE 6** · quickcheck step 1 not runnable here (CDN 403).
- Probe (scratch, not pushed): ev-choice3-r2 21c711f6 + this j1, ev-choice3-scan EXTRA=1 PLAY=1 DLGS_STEP=10 (270 units, 560 taps): the clamp class is gone; 2 label mismatches left = finding K below; 1 law-3 face item = finding F.

## Findings NOT fixed here
- **K — KIT REQUEST K-LABEL-NET (Foreman B keeper; jstatfx kitStatFx / jfx kfNumbers):** when an outcome moves ONE stat in two steps (fx Sức −20, then the outcome Sức +8), apply flies −20 and +8 (both real), then the result card's kfNumbers flies the NET −12 (src "card") — the dedup key is k:dv, −12 matches neither step, so it flies too: labels −24 for a real −12 (j68c-myst-025 / -035 «… không dùng bạc» twins; rd:muoi_tuoc#5 −10 for −5). Ask: kitStatFx skips a src "card" item whose dv equals the SUM of the same stat's src "apply" labels in the last 2.2 s (the existing «same change announced by two paths shows once» rule, summed). Not edited here (law 9: kit part).
- **F — law 3 face (ev-choice3 lane / kit hint):** rd:thd_sach#7 «Nhờ người dò kẻ đốt»: Tốn Bạc 20, Bại row shows «Bạc −» with no number, a failed roll takes 30 in all (10 more) — the extra loss is unnumbered on the face.

~ctx 44 % (estimate). No handover needed if the review asks only small changes; else roll.
