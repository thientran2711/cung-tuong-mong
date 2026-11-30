# RV-E2-24 — re-review of review/e2-n1-rival b15b8e33 (E2-N1-RIVAL-4; RE-REVIEW of RV-E2-19 FAIL)

PRIORITY #1 CHECK: brief line present (OD law 2/3 tier sets + N1 rival/HH merge rulings | main none | review/e2-n1-rival b15b8e33, rv base e2-n1-rival-rv2-e2 d84d1cf7, kit-tier-rows-r5 a45b90ab/181b1092 | claims E2-N1-RIVAL-4 RV READY, RV-E2-24). Reviewer grep: LIVE origin/main e4aca93f; kit-tier-rows r5 NOT on main and **FAIL at B-RV-3 16:52Z** (kitPickOrder keys a set by title prefix → real talk sets with a different name per tier split; fix pending with keeper B-KIT-ROWS-5); B-RV-3 merge of r5 on LIVE = review/kit-tier-rows-rvb3b 5b0a5b88 (reused for the item-2 probe; r5 a45b90ab alone conflicts with LIVE jkpick/jkhand).
KIT CHECK: reuses kitPick plaques (jkpick), plaque face §98.20b (kitFaceOf), tier range reader §28.6r kitLineRange, kitLineOf, jaccr (4b) «<span class="g">» gain convention. Diff read: dev/build/jone.js (fGain / fLine, data only) + dev/test/e2-n1-rival-face.js — no CSS, no frame, no new part (law 9 OK).
Reviewer: RV-E2-24 session_01DgYSWm3qQWx98BDPMbcFac (opus, BIG), depth 4, START_CTX ≈ 3 %. Not the author.
Reading: START_CORE ★18 laws, START_WORKER, START_REVIEWER, REVIEWER.txt, E2-RV-COMMON, RV-E2-19 report, author report § E2-N1-RIVAL-4, END of MAIN_STATUS / FOREMAN_E_STATUS.

## Verdict: **FAIL** (1 author item; item 2 = kit dependency, still not landable until r5 is fixed)
Rv branch: **review/e2-n1-rival-rv3-e2 d267d211** = b15b8e33 + merge LIVE e4aca93f (conflicts: CHANGE.txt union, index.html/sw.js rebuilt). origin/main ancestor ✓. Take d267d211 as the base of r5.

### FAIL items
1. **Law 3 (+ law 11) — the «Khiêu khích» way puts HER OWN LOSS under «Được» on every «Làm nhục · vừa» locked plaque.** RV-E2-19 item 1 is fixed for the rest of the family (G0 = 0, Được never empty), but `fGain` skips any «thành» piece that is ALREADY wrapped in `<span class="g">`, and the Khiêu khích kit line (talk provoke, jaudit.js:190 / BAL.talk.provoke) wraps the whole piece: «thành: <g>Danh +, thiện cảm −−−, oán ta ++, nàng ta ghen ++[, cớ: ghen 31]</g>». Rendered (Fold 755×1000, lifted locked «Làm nhục · vừa», cao rival, shot looked at; same DOM text iPad 1180×820): **ĐƯỢC «Danh +, thiện cảm −−, oán ta ++, nàng ta ghen ++ · nàng ta quỳ phạt: Sức −−, đi lại chậm một tuần» · MẤT «thiện cảm −−−, nàng oán ta ++ · chỉ uổng công · không mất gì khác · nàng quý ta −−, oán ta ++, ghen ++»** → she reads «thiện cảm −−, oán ta ++» as a gain AND as a loss (RV-E2-19 fix asked: target's loss = Được, her own risk = Mất). The con scenario also shows the raw internal number «cớ: ghen 31» under Được (not a word she can read; law 3/7 wording).
   Scan (reviewer G1 = Được row holds «thiện cảm −», «oán ta/ngươi +», «ghen +», «quý ta −»; copy of e2-n1-rival-face.js + one check, rv branch): **Fold 19 locked / 0 open · iPad 36 locked / 0 open**, every hit = way Khiêu khích (with or without Phạt quỳ in the tier). All other members of P6–P10/P13: 0.
   FIX (author, data side): (a) fGain must split her own cost (thiện cảm / oán / quý ta − / her ghen) out of a «thành» piece even when it is already green, or better (b) fix the Khiêu khích line at its source so «thành» = the deed (Danh +, nàng ta ghen ++) and her own cost sits in «kèm» (red) — and word or drop «cớ: ghen N». Law 11: scan EVERY act line the flat faces read (and the act card of Khiêu khích outside the flat set) for an already-green «thành» holding her own loss; add the G1 check to dev/test/e2-n1-rival-face.js (fail on any hit, open + locked).
   Also seen (same family, please check vs LIVE in the same scan): Fold locked «Làm nhục · nặng» (way Hạ nhục) face reads «Danh nàng ta **ta** −−» (doubled «ta»; the test's T() folds «nàng ta»→«nàng» so it cannot see it) — add a «ta ta» check.
2. **Law 2 set split = KIT DEPENDENCY only (not an author fault), still blocking LAND.** Probe = rv d267d211 + review/kit-tier-rows-rvb3b 5b0a5b88 (r5 a45b90ab on LIVE, B-RV-3): `ORDER=1 e2-n1-rival-face.js` **ALL PASS both devices, O1 0, P1 0, G0 0** (Fold 483 plaques, iPad 431). Shots: Fold + iPad «Làm nhục · nhẹ | · vừa | · nặng» stand together, locked tier dimmed in place. Without the kit (rv alone): O1 Fold 123–142 / iPad 123–135, P1 123–133. BUT r5 is FAIL at B-RV-3 (kitPickOrder by title prefix splits real talk sets) → this unit lands only WITH/AFTER the FIXED r5; re-run ORDER=1 on that r5.

## What passes
| check | result |
|---|---|
| RV-E2-19 item 1 (empty Được, one-way/locked raw line) | FIXED except Khiêu khích: G0 0 open / 0 locked Fold + iPad (rv branch); lifted faces read the labelled kit line, e.g. «Hạ uy thế · nặng» locked ĐƯỢC «nàng ta bị giáng một phẩm»; «Lấy của · nhẹ» ĐƯỢC «lấy một hộp son phấn của nàng ta» |
| law 1 two-way | NPC path unchanged in r4 (fGain only on her face); e2-n1-rival NPC grouped 179 |
| law 2 | flat sets ≤3, no nested tiers (F1 0); on-screen adjacency = kit r5 (item 2) |
| law 4 / 7 | no typed number / no % in the diff; odds words from the kit (F5 0). «cớ: ghen 31» = item 1 |
| law 9 | no UI part in the diff |
| law 12 | Fold 755×1000 + iPad 1180×820 shots looked at (scratch, deleted): pop-up board, lifted open + locked plaques, chest; no horizontal overflow, 0 page errors |

## Tests (0 page errors in every run)
- e2-n1-rival-face.js rv d267d211: **ALL PASS** — Fold 508 plaques / iPad 475, G0 0, F1–F5 0 (O1/P1 report-only as above). Probe + r5 ORDER=1: ALL PASS (above).
- reviewer G1 scan: Fold 19 / iPad 36 (item 1).
- e2-n1-rival.js: **ALL PASS** — 272 flat · 150 real taps · 150 named · 17 faces changed · NPC grouped 179.
- door-onetap.js: **PASS** — 13 437 doors, 206 196 picks, 17 real taps; members 95 / picked 94, never-picked 2 dominated.
- quickcheck.sh (interleaved A/B vs LIVE e4aca93f, iPad CPU ×4, runs 5) ×2: round 1 render 250/269 · tab 528/489 · buổi 1526/1802 · tasks>200 34/32, worst task 3010 vs 1855 (limit 2968) FAIL; round 2 render 221/243 · tab 490/492 · buổi 1427/1738 · tasks 32/32, worst 2860/2561 **PASS** → worst-task is noise (LIVE worst 1855–2561 between rounds), no regression. **Old save (LIVE → new) ok ×2**, open ok. Core gates: round 1 G4 92b-look-family FAIL, round 2 look-family PASS but G4 95-next-dead FAIL (FIX-6) — flaky, files not touched by this unit (known LIVE look-family FAIL per MAIN 217 15:45Z).
