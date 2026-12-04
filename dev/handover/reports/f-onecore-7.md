# F-ONECORE-7 — main-audit-1 §(3) outside-guard debt (law 4 + law 11)

Worker session_01UV1SzgupaZ4ZTraKt1LrrZ for FOREMAN F ROOT 11 child 3 (session_01UV1SzkUzTUZPhxowCrm2fF). depth 2. START_CTX ~5 % (own estimate).
Branch **review/f-onecore-7 @ 32f042e7** on origin/main ee092cd1.
PRIORITY #1 CHECK: OD:L1267 law 4 | main LIVE ee092cd1: BAL.tbl pattern (F-ONECORE-3..6), G6/G6b guard; F-ONECORE-3 bf564e7e already did most of the list | review/* f-onecore-3..6 landed | claims none | list: reports/main-audit-1.md §(3) items 1–3.
KIT CHECK: no UI part touched.

## 1. Recheck of the §(3) list on LIVE ee092cd1
| item | LIVE state | action |
|---|---|---|
| typed khắc j2.js:257, jrcp.js:270 | both read BAL.artLes.k (F-ONECORE-3) | none |
| H54 TD E68CFG E68S OHARD69 J70CFG SCAR70 J71 Q72CFG R97CFG PD_V KCGTU KC2CD LO CRAFT | all `Object.assign(BAL.tbl,{NAME:…});const NAME=BAL.tbl.NAME` (F-ONECORE-3) | none |
| j83 craft need 2–6 | in BAL.tbl.WK (F-ONECORE-3) | none |
| **j71 MF lập công cooldowns cd:9…60 (j71.js:187–307)** | **14 typed `cd:N`** | **moved (below)** |
| jlant.js:45 (.7), jsgame.js:76 (.6) | roll(BAL.odb.jlant.one / jsgame.edge) (F-ONECORE-3) | none |

Kept on purpose: jlant.js:45 `Math.random()<.5` picks WHICH of the two equal features (shape or colour) a decoy shares with the sample — a symmetric layout coin, not a difficulty threshold (difficulty = BAL.odb.jlant.one). The other bare Math.random calls (shuffles, positions, cosmetic variety) are not rule thresholds.

## 2. Change (numbers unchanged)
- j71: `Object.assign(BAL.tbl,{MF7CD:{cuute:9,cuuhoang:60,thbenh:9,conbenh:24,tomuu:30,suthan:9,thamo:30,tiencu:30,chepkinh:24,soke:36,hoagiai:24,tamtang:36,hoahoan:36,dichbenh:36}});const MF7CD=BAL.tbl.MF7CD;` right above `const MF7={}`; each MF call reads `cd:MF7CD.<family>`. Defined in the same module before the first MF call → no load-time (TDZ) read. Static: the 14 old literals = the table (script), the only other changed lines are those 14 reads.
- Family scan (law 11), every non-zero `cd:N` in code of all modules: the rest are inside `Object.assign(BAL…)` (jpq, jemoact, jration, jbaleff, jrash RASH, jht HT, jface FXF, j54 H54, jlost LO, j68 E68CFG, j55 TD) or `cd:0` (jworld/jworld2 = no cooldown). One more found: **j55.js:196 tdMarryBtn** typed a fallback `{cd:3,dow:[40,30,20]}` = a second copy of H54 (j54 always loads before j55, index 72 < 73) → now `BAL.tbl.H54`.
- one-core-guard **G6c**: a non-zero `cd:N` typed in code outside an `Object.assign(BAL…)` literal fails. Negative control (LIVE j71 + j55 in the tree): 15 G6c fails (14 + 1); with the change 0.

## 3. Proof
- one-core-guard PASS (inline 2328 = baseline, 0 fails) · one-core-bind PASS (1511 prints, 0 mismatches) · one-core-khac PASS · one-core-text PASS · one-core-text-rule PASS.
- Seeded A/B (dev/measure/f-onecore-3-same.js, OC3_NAMES = its default 51 tables + MF7; MF7 serialised with cd values, so every family's cooldown is compared): LIVE ee092cd1 index.html vs this build — tables 52/52 identical (MF7 included), BAL minus tbl identical, BAL added: none, boards identical, page errors 0/0, 222 month hashes: 221 identical, 1 split (life 0 month 1). That split is run noise: life 0 re-run twice on each build (4 runs, 4 months) → all 4 runs give the same hashes (fd5deb60 b4476430 3f5687d7 58903122), and both full runs differ from their OWN build's re-runs at month 1 (same build, two hashes — the unseeded-source noise F-RV20 described).
- quickcheck (--runs 3, vs origin/main): quickcheck 32f042e7 vs LIVE ee092cd1: **CORE GATES PASS** (one-core-guard, rules-one-source, kit-conform, coop-one-world; 19 hooks) · open 2686 ms, 0 errors · **old save ok** (load + buổi, 0 errors). Line reads FAIL only on the absolute perf ceiling: one of 3 day lives had longTasks200 81 > 72 (runs 57/37/81). The box was loaded (the seeded A/B ran beside it); medians new/live: render 334/308 · tab 523/514 · buổi 2418/2425 · tasks>200 57/47 · worst task 4541/6961. Data-only move of 14 numbers + one fallback → not this branch; reviewer please re-run on a quiet box. one-core-text-rule re-run after the j55 change: PASS.

## 4. Sign-off
j68 / j70 / j72 / jkc / jkc2 not touched → no D / E2 sign-off needed. j71 (lập công families) changed: numbers unchanged; F decides whether its content owner signs.

## 5. Open
- j71 MF event weights (`w:()=>.6`, `?4:0`, `.8` …) are relative pick weights typed in each family; not in the §(3) list and not counted by the guard. If F wants them in BAL, it is a next batch of the same shape (BAL.tbl.MF7W).
