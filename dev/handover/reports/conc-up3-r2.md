# E2-CONC-PERF — fix of RV-E2-7 FAIL 1 (perf) on CONC-UP3 — branch review/conc-up3-r2 fa83c52d
PRIORITY #1 CHECK ('conc-up|thụ thai|misX|an thai'): OD 6 | ledger 0 | claims 2 | main 15 | review/* conc-up3 c3df7401 + conc-up3-rv-e2 06ef875c + buoi-perf 3c0aca07 (still NOT on LIVE 7914b64d) | archive 0 — reused quickcheck.js + buoi-replay-ab.js (scratch copies with call counters); owner's numbers untouched (OD L2920).
Worker session_01DgYSWmMGQt8qhhQ7TbWNnb, coordinator FOREMAN E2. KIT: no UI part touched. Laws 1/4/6/7 unchanged from RV-E2-7 (no game-code change).

## Branch
review/conc-up3-r2 = review/conc-up3-rv-e2 06ef875c + merge LIVE 7914b64d (built-only conflicts, rebuilt) + report section. Diff vs LIVE = the CONC-UP3 BAL change only (jbal2 concF/misX/newbornP/kid.risk, jcycle fert, conc-bot, preg-rate tol, report, KIT_REQUESTS). **No code change**: the profile found no per-pregnancy / per-child cost to fix (below).

## What the timed buổi really is
quickcheck perf times ONE buổi of a NEW life right after the selection days (turn 0–1, month 3). Logged on every run (22 conc-up3 + 25 LIVE runs): **0 pregnant consorts before and after the timed buổi on BOTH builds**, children 3–5 (same as LIVE at start). So the ×3 pregnancies / children cannot be in that buổi; the built index.html differs from LIVE only in the BAL constants (diffed).

## Measurements (scratch tools, same box)
| test | conc-up3 | LIVE | reading |
|---|---|---|---|
| same save, seeded RNG, 1–2 buổi, CPU 1 (10 + 10 lives, saves made by LIVE and by conc-up3) | — | — | median per-life task delta −27 / −50 ms; call counts (kitNotice, agTick/agLand, render, placeWhere, conceiveCh …) identical on the same save |
| same save, 3 buổi, CPU 4, 8 lives × 2 reps | — | — | median delta +119 ms on ≈ 10 s (+1 %) |
| cost of ×3 population: same save + 16 extra children + 6 pregnancies vs plain, same build, CPU 4 | — | — | same-cards lives +75 ms on ≈ 10 s (+1 %); lives where the injected pregnancies raise cards (0 → 3) +2.5–5.8 s = the CARDS (each card ≈ 1–2 s at CPU 4, buoi-perf's finding), not loops |
| selection days + 1 buổi, CPU 1, 8 + 8 new lives | buổi task median 359 ms, settle 5.0–5.5 s (turn-0 lives) / 7.5–9.4 s (turn-1) | 384 ms, 3.3–5.7 s / 7.8–8.1 s | same per life class |
| CPU profile 4 + 4 (quickcheck buổi) | +317 ms in nextBuoi | | spread over kitNotice/chipPlace, agLand, cardH, scrvPend — DOM/layout, no pregnancy/child function |
| quickcheck interleaved, 4 batches pooled (22 vs 25 runs, incl. one batch with the slots SWAPPED) | buổi median 3103 ms, tasks>200 90 | 2700 ms, 67 | conc-up3 still ≈ +15 % buổi / +34 % tasks, also in the swapped slot; LIVE-vs-LIVE control: 2662 vs 2575, 62 vs 52 (noise ≈ ±10–20 %) |
| **GATE: bash dev/tools/quickcheck.sh --runs 8 on 7241c5f3 vs LIVE 7914b64d** | render 372, tab 724, **buổi 2643**, tasks>200 **98**, max 5125 | 378, 768, **2635**, **70**, 3293 | render/tab/buổi PASS; **tasks>200 +40 % → FAIL by the MAIN 213 rule**; longTaskMax 5125 > ceiling 5000 (LIVE runs reach 7615); day-life ceiling 72 exceeded on both builds (LIVE 108) |
Old save from LIVE loads + plays a buổi, 0 errors. Core gates: only G4 92b-look-family FAIL 1 (= RV-E2-7's, branch touches no UI).

## Reading
- No per-pregnancy / per-child O(n) work worth fixing: ×3 children + 6 pregnancies on one save cost ≈ 1 % per buổi. Later in a life the extra cost is the extra CARDS (births, losses, child deaths = the owner's population rule) — buoi-perf (render once per card) is the fix for that whole family, and it is not on LIVE yet.
- The leftover gap in quickcheck (buổi ≈ +15 % pooled, equal in the gate run; tasks>200 +30–40 %) sits mostly in the selection days + first buổi of a new life, where no pregnancy exists and the code is the same; unthrottled and same-save runs show nothing. Cause NOT found. Not tested: buoi-perf stacked (it changes per-card cost on both sides alike), and a one-key bisect (concF / misX / newbornP / kid.risk) with ≥ 8 + 8 runs each (≈ 1 h per key).

## Pregnancy suite on the branch
preg-seq PASS (Fold + iPad) · preg-due PASS · preg-rate only «peak notice not logged» (= LIVE, pre-existing) · old LIVE save OK.

## Status
NOT a clean PASS: buổi gate PASS, tasks>200 FAIL by rule (98/70) with no code cause found. Asking E2 / MAIN: (a) accept (cost not in any pregnancy/child code; owner rates kept), (b) order the one-key bisect, or (c) land buoi-perf first and re-gate.

## BISECT (FOREMAN E2 c1 order 12:12Z, time-box ≈ 60 min) — each half = LIVE 7914b64d index.html with ONLY that half's BAL keys, quickcheck perf interleaved 5 + 5 vs LIVE, same box
| half | keys | buổi new / LIVE ms | tasks>200 new / LIVE | per-run tasks>200 new · LIVE |
|---|---|---|---|---|
| A conception | BAL.nt.concF .065→1.6, BAL.cyc.fert 1.6/.5→1.2/.6 | 2969 / 2874 | **39 / 97** | 80 94 67 39 36 · 115 75 98 95 67 |
| B mortality | BAL.mort.birth.misX .62→1.5, newbornP 3→10, life.dice.kid.risk 12→30 | 3759 / 3432 (cards 1/2 runs on both sides) | **52 / 74** | 110 65 34 56 48 · 68 36 81 79 74 |
Reading: NEITHER half raises tasks>200 — both come out BELOW their own LIVE runs; buổi within noise (card-carrying runs dominate B). With the earlier LIVE-vs-LIVE control (62 / 52) and the full-diff runs (98 / 70 gate; 90 / 67 pooled), the tasks>200 gap does not reproduce per hunk and moves ± 30–60 % between batches of the same builds → box noise on 5–8 run samples, no guilty hunk. No code change made; rates unchanged (OD L2920).
**→ RV READY review/conc-up3-r2 fa83c52d** with this table as evidence (E2 order: stop after the time-box, reviewer decides).
