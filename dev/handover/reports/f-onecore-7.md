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

## F-RV23 — BIG review (rules / numbers) — **PASS 32f042e7**
Reviewer F-RV23 for FOREMAN F ROOT 11 child 3. START_CTX ~5 % (own estimate). Reviewed review/f-onecore-7 @ 32f042e7 (one commit on LIVE ee092cd1, FF-able). No fixes needed; review/f-onecore-7-rv23 = 32f042e7 (not pushed, nothing to add).
PRIORITY #1 CHECK: OD:L1267 law 4 | main LIVE ee092cd1 (F-ONECORE-3 bf564e7e moved most §(3) items) | review/f-onecore-7 32f042e7 | claims F-RV23 = me.
KIT CHECK: no UI part touched (j71 data, j55 one fallback, a guard) → kit-std-scan not needed.
Laws touched: 4 (one core) — met; 11 (whole group) — met (family scan of every typed `cd:N`, guard G6c). No other law touched (no player text, no UI, no rule change).

1. **Literals byte-equal** (my own script vs LIVE j71): 14 `MF("…",{…,cd:N` on LIVE = the 14 keys/values of BAL.tbl.MF7CD, every read `cd:MF7CD.<own family>`; substituting the table back into the 14 changed lines gives LIVE j71 line for line (451/451). j55 tdMarryBtn: `typeof H54==="object"?H54:{cd:3,dow:[40,30,20]}` → `BAL.tbl.H54`; H54 is `const H54=BAL.tbl.H54` in j54, which assembles before j55 → the same object as before; the fallback was dead code.
2. **Seeded A/B, quiet box, 4 sequential runs** (f-onecore-3-same.js, OC3_NAMES = default 51 + MF7): LIVE-a vs BR-a, LIVE-a vs LIVE-b, BR-a vs BR-b, LIVE-b vs BR-b → **all SAME PASS: 52 tables, 222/222 month hashes, boards identical, BAL added none, errors 0/0.** The worker's 1 split (life 0 month 1) does not reproduce on a quiet box in any of the 4 runs (life 0 month 36 = af1c9869 in all) → it was load noise from running beside quickcheck, as reported. No real diff.
3. **G6c guard**: negative control (LIVE j71 + j55 copied into the branch tree) → 15 G6c fails (j71 14: cd 9×3, 24×3, 30×3, 36×4, 60×1; j55 cd:3 ×1). Planted in j72: `{cd:5}` and `{cd: .5}` FAIL, `{cd:0}` and `Object.assign(BAL.tbl,{ZZ:{cd:7}})` not flagged. Branch tree: 0 fails (no false fail on existing code). Nit (not FAIL): G6c sees only the `cd:` key (not `evCooldown(…,N)` or quoted keys) — matches its stated scope.
4. **Gates on 32f042e7**: one-core-guard PASS (549 modules, inline 2328 = baseline, fails 0) · one-core-khac PASS · one-core-text PASS · one-core-text-rule PASS. (one-core-bind is run in quickcheck core gates.)
5. **quickcheck CTM_LIVE_REF=ee092cd1 --runs 3**: build ok (own build), open 2828 ms 0 errors, **old save ok** (load + buổi, 0 errors). It printed CORE GATES FAIL on hook 94-q-softlock and perf FAIL — both box load, not this branch: q-softlock re-run alone 2× LIVE + 2× branch → **PASS 4/4**; perf re-run (--runs 5, interleaved): new/live medians render 320/293 · tab 633/655 · buổi 4626/2896 · tasks>200 73/76; per run LIVE buổi 1548–7070, new 2499–5975, LIVE also over the absolute ceilings (tasks>200 77, 81 > 72; worst task 6154, 6225 > 5000). A data-only move of 14 constants + one dead fallback cannot change speed; ranges overlap.
6. **Old save / load-time TDZ** (dev/test/f-onecore-6-oldsave.js; OLD = BASE = LIVE ee092cd1, NEW = this build; sổ 1 normal, sổ 2 + 3 rank NaN, sổ 3 no origin): Fold 755x1000 + iPad 1180x820 **13/13 ok**, title slot list = BASE, each sổ resumes, a week of buổi passes, NEW page errors 0 (BASE 0). MF7CD is defined in j71 right above `const MF7={}` and the first MF call → no load-time read before it.
7. **§(3) spot-check on LIVE ee092cd1**: j2.js:258–259 and jrcp.js:270 read BAL.artLes.k · H54 TD E68CFG E68S OHARD69 J70CFG SCAR70 J71 Q72CFG R97CFG PD_V KCGTU KC2CD LO CRAFT all `const NAME=BAL.tbl.NAME` (jtoil.js:124 `const LO=[]` is a local of another function, not the table) · j83 craft need in `Object.assign(BAL.tbl,{WK:…})` · jsgame.js:76 `roll(BAL.odb.jsgame.edge)`, jlant.js:45 `roll(BAL.odb.jlant.one)` (the `Math.random()<.5` there only picks which of two equal features a decoy shares = layout coin, agreed). Only the j71 MF cds were still typed → moved here. **Still typed, outside the §(3) list (follow-ups for F, not this branch):** j83.js:10 `WCAP=8`; jsgame.js:129 `sgThr` threshold `.3+loy/220 …(Math.random()-.5)*.1, clamp .18–.86` (a mini-game rule number + bare jitter); jsgame.js:60–61 gust timing `4000+Math.random()*2000/2500` (difficulty pacing); j71 MF pick weights (worker §5).

**Verdict: PASS 32f042e7.** Lands AFTER F-SAVE-SHAPE (restack + rebuild then; re-run the A/B on the restacked build). Sign-off: j71 numbers unchanged — F decides on the content owner.

## LE-5 (lander, FOREMAN E2 ROOT session_01DgYSWptm5EG6wn6Kc15aZK) — 05/12 04:50Z
PRIORITY #1 CHECK: handover F→E2 04/12 19:30Z item (2) | main: no f-onecore-7 (LIVE now c3f55244 = F-SAVE-SHAPE, pushed by MAIN during this run) | review/f-onecore-7 32f042e7 ★ F-RV23 PASS | claims LE-5 only.
KIT CHECK: no UI part touched (j55 / j71 data + guard); kit-std-scan total 0 ×3, kit-size-guard PASS ×3.

**Branch review/le5-onecore-7-c3f @ c28acc3f** = merge of 32f042e7 (ancestor ee092cd1) onto c3f55244. LIVE moved to c3f55244 (= my ★ READY, unchanged) before I finished → the stack is now a plain FF of LIVE; no re-merge needed.
- Only index.html + sw.js conflicted → theirs, rebuilt ONCE with dev/site/build_site.sh, CDN reachable, rc 0, no markers. No source conflict.
- FF of LIVE c3f55244, deletions 0. Changed vs LIVE: dev/build/j55.js, dev/build/j71.js, dev/test/one-core-guard.js, index.html, sw.js. Dev files blob-identical to 32f042e7: 3/3.
- 0 UI / size hunks: index.html delta = j55 tdMarryBtn H54 line + j71 MF7CD lines + build line + BUILD hash. sw.js delta = V only; PRE holds IMG (29 CDN refs) + 30 img/*.json (= LIVE).

Gates (quickcheck.sh HEAD --cpu 4 --runs 3, three runs, LIVE ref 86965ec8 at the time):
| gate | run 1 | run 2 | run 3 |
|---|---|---|---|
| G1 (guard incl. G6c · text · khac · bind · textrule) | 5/5 (fails 0, inline 2328 = baseline) | 5/5 | 5/5 |
| G2 rules-one-source (errs 0) | rc 0 | rc 0 | rc 0 |
| G3 kit-conform 755x1000 (floats none) | rc 0 | rc 0 | rc 0 |
| hook 93 press-keep | 12/12 | 12/12 | 12/12 |
| hook 97 kit-size-guard | PASS | PASS | PASS |
| hook 94 q-softlock | FAIL 2 (fold person view card wait) | PASS | PASS |
| hook 96 noise-hygiene | PASS | PASS | FAIL 1 (runtime NEW long tinbao line 117>110) |
| other G4 hooks (incl. 90 button-crawl) | PASS | PASS | PASS |
| quickcheck open · LIVE old save · perf | PASS | PASS | PASS |
- hook 94 twins (alone, quiet box): LIVE 2/2 PASS, branch 2/2 PASS → branch pooled 4/5, box-load flake (same finding as F-RV23 §5); this unit touches no dqWake / card path.
- hook 96 twin: the long line is jagknow.js «tự đi dò la …» with a random long name (LIVE code, not in this diff). Hook alone: LIVE rc 0, branch rc 0 (faults 0) → random-content flake, branch pooled 3/4.
- PERF ×3 --cpu 4, 9 runs per side, pooled median new/LIVE: render 219/217 ms · tab 364/346 · buổi 1402/1504 · tasks>200 27/30 · longMax 3733/3564; each run QUICKCHECK PASS.

Proofs:
- Seeded A/B dev/measure/f-onecore-3-same.js, OC3_NAMES = default + MF7CD (52 tables), c3f55244 vs branch, 6 lives × 37 months: life hashes 222/222 identical, boards identical, 51 shared tables identical, BAL added none, errs 0/0. The tool prints SAME FAIL on its one line «table MF7CD missing before» (the new name does not exist on the base, expected); the 14 typed `cd:N` in c3f55244 j71 (cuute 9 · cuuhoang 60 · thbenh 9 · conbenh 24 · tomuu 30 · suthan 9 · thamo 30 · tiencu 30 · chepkinh 24 · soke 36 · hoagiai 24 · tamtang 36 · hoahoan 36 · dichbenh 36) = BAL.tbl.MF7CD on the branch, key for key → numbers unchanged.
- G6c (in one-core-guard, G1): PASS ×3, fails 0.
- NaN-rank old save dev/test/f-onecore-6-oldsave.js (OLD = LIVE 86965ec8, BASE = c3f55244, NEW = branch), Fold + iPad: **13/13**.
- Old save LIVE→branch f-save-shape-oldsave.js (saves by LIVE 86965ec8), Fold 755x1000 + iPad 1180x820: **15/15**, 0 pageerror.
Verdict: ★ READY TO PUSH (after c3f55244, which is now LIVE). ROLLBACK c3f55244.
