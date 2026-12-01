# F-TASKS-1 — TASKS-REFRESH report (01/12 ~15:50Z)

Worker F-TASKS-1 session_01UV1Szi9RB3D7LQoquEVvNZ (sonnet, child of FOREMAN F c3 session_01UV1Szi3CNJMgF4UNx5HhVz). Order MAIN 219 01/12 14:30Z (amended by MAIN 220 15:30Z). Docs only. START_CTX ~3 % (own estimate).

PRIORITY #1 CHECK ('TASKS_OPEN'): OD 8 | ledger 0 | claims 8 | main 1 | review/* 0 | archive 0   (last line of sh dev/tools/prio1.sh "TASKS_OPEN", run in the handover worktree 01/12 ~15:50Z; review/* 0 = no branch named like the docs file; the code-side check was done by hand, see below).

## How the check was done (and one limit)
- The clone is shallow (depth 30) and fetching 34 review branches timed out. So «landed» was tested with the GitHub compare API: compare main...<sha> says status behind / identical with ahead_by 0 = the sha is an ancestor of origin/main 705128c6 (same as git merge-base --is-ancestor). Branch tips come from git ls-remote.
- Where a branch is not an ancestor, content was checked on main with git grep and main dev/site/CHANGE.txt, and the state came from CLAIMS + the newest STATUS lines (MAIN_STATUS to 15:35Z).
- Not run: no quickcheck, no game test. Docs only.

## Totals
- Before: 57 (LIVE-pending 7 · AT REVIEW 6 · IN WORK 10 · NOT STARTED 26 · WAITING SẾP 8; core 12).
- After: 20 (LIVE-pending 9 · AT REVIEW 0 · IN WORK 2 · NOT STARTED 6 · WAITING SẾP 3; core 4).
- 37 rows gone: 30 landed on main + 7 sếp-answered rows (S1, S2, S4–S8) moved to an «ANSWERED, do not ask again» list (law 17). 2 more rows changed bucket (N21, N22: NOT STARTED → WAITING SẾP); S3 stays in WAITING SẾP.

## Dropped rows: row → sha on main
| row | landed as | evidence |
|---|---|---|
| L1 preg-card/due | f2dac69c | ancestor; LR-RULES-8 lr17 6a0300e6 |
| L2 mini-game bundle | f44228ee (9b14e4cf lineage) | ancestor; LC52 |
| L3 event-cull | a87e3b39 (2c51a07f) | ancestor; lr17 6a0300e6 |
| L5 whisper-tgt | 49684f17 | ancestor; WHISPER-TGT code + reports/whisper-tgt.md on main (j8.js:458, jagemp.js:67, jkring.js:361) |
| L6 prefetch | 93b74df9 | ancestor; LC51 |
| L7 bundle-z | e4d1082a (bundle-w) | ancestor; F-L7 «already LIVE» (MAIN_STATUS 30/11 18:15Z) |
| R1 sung-mark | 23491878 / r6 5b506578 | ancestor; bundle-s 27a984d8 |
| R2 talk-merge | a6372bc8 / e865452e | ancestor; LC50 1a63f5e8 |
| R3 fest-favor | 7e768fc5 | ancestor; e2-fest-budget 581e842d, le1-bundle-3 da09b0f4 |
| R4 kit tier rows | d6e1c180 (rvb3b), f8309df7 (rvb2) | ancestor; ca22fee9 |
| W1 word-clear | d2348526 | ancestor; bundle-w c0601658 |
| W2 nhv-fix | 2b6c7ab9 | ancestor; LC48b 18efd863 |
| W3 notices #1/5/6/10 | c53ecc49 / 6da4c12f | ancestor; LD-1 first bundle |
| W4 notices #2–12 | 3ebc7e9f / 4a505ef7 | ancestor; le1-bundle-5b f6fbea44 (008b69ea) |
| W5 event-budget | 5d173c2d | ancestor; 81bbda20, le1-bundle-3 |
| W6 buổi-perf + khost | 3c0aca07 (e4aca93f), 67528194 f-khost3 (63dbf936) | ancestor |
| W7 result-gọn r9 | 18fd45e8 | ancestor |
| W10 decline roads | aacac0f6 / c8286d5a | ancestor; le1-bundle-5b f6fbea44 (091b6386) |
| N1 area (a) HH + rival | 5b85a21a / c3602f7f | ancestor; le1-bundle-4 4bc3de03; main CHANGE.txt line «Phi tần, Hoàng hậu, rương của nàng…» |
| N4 servants / Phận sự / Lãnh cung | 80661e5f / d79ab72d | ancestor; CA-E5 DONE on LIVE |
| N7 maid accuse | d77cd290 (maid-accuse-r2) | in lb1-5 7a462687; main CHANGE.txt «Cung nữ nay có thể tố giác…» |
| N8 / N11 kit markTxt, one-door range | f8309df7 | ancestor |
| N9 / N10 / N12 kit iPad fit | 2f2f9aaa | ancestor |
| N18 sắc phong stage | 3e14bc6f | ancestor; le1-bundle-1 265b8b62 |
| N19 selx art | 0c665080 | ancestor; le1-bundle-1 20213983 |
| N20 loading / wait lines | c04f0105 (with N19) | ancestor; E2 listed N20 DONE with N19 (MAIN_STATUS 30/11 06:13Z) — judgement, E2 not asked again |
| N26 perf gate ruling | MAIN 213 RULE 30/11 05:28Z | ruling written: interleaved A/B vs LIVE |
| S1, S2, S4–S8 | answered (OD) | moved to the «ANSWERED» list; S6 = f-origin LIVE 482f9c25, S7 = kit-topbar LIVE, S8 = L1 LIVE |

## Rows kept, with the real seat and state
| row | state | seat / branch | what changed vs old file |
|---|---|---|---|
| L4 | READY, gated | D owner, B lander: lc51-b b559d43b (carries d-accuse-tier d14d65c5) | old: «re-stacked, LAND READY» → now inside B's lc51-b, gated by kit-flip-move-r4 KIT READY |
| R6 | READY, gated | B: lc51-b (kk-wheel7-rv208 + act-card3 are ancestors of lc51-b) | was AT REVIEW |
| N2 | READY | E2: le2-bundle-2 9ab29b83 | was NOT STARTED (E) |
| N3 | READY | E2: e-n3-thai fde6202d in le2-bundle-2 | was NOT STARTED (E); built (E2 proof 15:30Z) |
| N5 | READY, HOLD | D: d-evid-door 4a3dc3f2 behind lc51-b | was NOT STARTED, HOLD until R4 (R4 is LIVE now) |
| N15 | READY | E2: e-n15-phuc-rv5-e2 7032a3d1, bundle 3 | was NOT STARTED |
| N16 | READY | E2: units 989495fb + e699bf6b, bundle 3 | was NOT STARTED; row text now says sếp picked all 19 (OD L2965) — only text that changed |
| N17 | READY | E2: 60ebad77 in le2-bundle-2 | was NOT STARTED |
| N23 | READY | E2: review/mock-stage 92e8f54f, upload needs MAIN | was NOT STARTED |
| W8 | RUNNING | B-COOP-THING-6 | unchanged seat, state confirmed (tip aaf7cb5d ahead 28 / behind 0) |
| N13 | RUNNING | F-QC2 (F-N13-VERIFY) | was «unassigned (verify)» → MAIN 219 order |
| R5 | PARKED | B, no seat | was AT REVIEW → B-HC-RING-4 archived 30/11 16:40Z, hc-ring-r4-rvb5 dd9e1bf7 not on main and NOT in lc51-b (compare: diverged, 21 ahead). Inferred: no later claim found. |
| W9 | PARKED | D: ev-talk-2 b1fa99df, EV-TALK-2 idle | was IN WORK |
| N6 | PARKED | E2 | rows 11 + 12 LIVE (e2-excess); rows 4–7 wait MAIN ruling |
| N14, N24, N25 | NOT STARTED | B / MAIN / MAIN | unchanged |
| S3 | HOLD | – | unchanged |
| N21, N22 | WAITING SẾP | E2 | were NOT STARTED rows; E2 DONE with options, waiting her pick (MAIN_STATUS 30/11 06:13Z) |

## Seat changes in one line each
- L4: «E lander / LC51» → D owner + B lander (lc51-b).
- N2, N3, N6, N15–N17, N23: «Foreman E» → Foreman E2 (account E2 owns all 13 E rows since 30/11 06:13Z).
- N5: was waiting on R4, now waiting on lc51-b.
- N13: unassigned → F-QC2.
- N4: E → gone (LIVE).
- N24–N26: MAIN stays; N26 gone.

## Non-row jobs that are open and NOT in the numbered tables (for MAIN to decide)
- HOME-GUEST e2-home-guest 6cd685db at RV-E2-57; E2-BLOOD-PARITY at RV-E2-58; E2-ROLL-PCT f2ad8513 PASS.
- D: EV-FACE-RESCAN RV-D-23 + EV-FACE-RESCAN-2; D-CHAIN d-chain-r2 and d-focus-gm-b eb3531d6 (PASS, held behind lc51-b); STORY-SPINE-F story-spine-c.
- B: kit-flip-move-r4, kit-talk chain, kit-hud-slot2-fold lb1-24, K-HINT-ROAD-NGHI, K-HINT-WINLOSS, K-TON-REL-2, kit-label-net-rv9 (READY).
- C: C-LOOK-1, C-WEIGHT-1, C-PLAY-1.
They are named in the OWNER SPLIT rows; they were not given ids.

## Doubts (honest)
1. N1: dropped as landed (n1-rival is on main). D's d-chain-r2 still holds «plot on rival card», but D's status says that is CA-D3, not N1.
2. N20: dropped on E2's own DONE list; the old row said «part LIVE-pending in n19».
3. R5: PARKED is inferred from the absence of any later claim, not from a status line.
4. N24: no proof the UI-tour PDF was sent after 23/11 (only the 23/11 M14 line); kept open.
5. The 3-day estimate section is rewritten as a judgement; no new measure.
6. MAIN 220 asked for an N21 «iPad 4-people check if unclaimed»; N21 is already DONE by E2 and waits her pick, so no F seat was opened by this worker.
