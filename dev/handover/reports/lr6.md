# LR-RULES-6 (play-stopper lander) — report / handover
Session session_018GAZkBTUD4mB46jGBQUftS (depth 5). START_CTX ~6 % → roll ~31 %.
PRIORITY #1 CHECK: OD flight plan 28/11 | main LIVE 31eb85de (G3) | review/lr5-unitE2 966b4db5, review/d-ps-oan-rv 29b8b570, review/playstop-dayq2 5d71797b | claims: LR-RULES-6 lane (MAIN 194→198).

## Units
| unit | branch / sha | base | state |
|---|---|---|---|
| BANHOA-KEEP4 | review/lr6-banhoa bcb32772 | R-BUNDLE a7bae559 | VOID — banhoa went into LR-RULES-4 unit G (landed in G3) |
| D-PS-oan | review/lr6-oan 652c589b | G3 31eb85de | superseded by the combined unit |
| E2 + D-PS-oan (combined, MAIN 198 ask) | review/lr6-e2oan **a6572640** | LIVE 9732569c (FF) | **READY TO PUSH sent to MAIN 198 ~04:50Z** (QUICKCHECK PASS vs 9732569c, core gates 1601 s; perf 309/292 · 458/429 · 1675/1624) |

## Gates on the oan unit
- FF on LIVE, 0 LIVE deletions, every merge 2-parent, MODGATE (assemble.py quoted *.js) ⊇ LIVE / E2 / d-ps-oan-rv.
- tuantang-warn-r2 38/38 · oan-pace ALL PASS 33 · ob-oan 24/24 (flaky on base too: 21–24, seed-random) · d-ps-oan-sweep Fold ALL PASS 33 cards + C1 (G base FAILs C1).
- Sweep harness: R-BUNDLE sideline-dlg-6 dialogue scenes broke the sweep (every card «never came on screen»); same on base G2 → harness. Unit carries the fixed sweep = review/playstop-dayq2 5d71797b copy (test only).
- iPad empnight «cut-scene would not close» = HARNESS timing (alone: PASS; PLAYSTOP-DAYQ-2 3/3 PASS). Its d1a890c3 widens the tap budgets (tests only).
- Quickcheck: on this box core gates take ~1600 s → use a 3600 s cap.

## Queue after (each ALONE, stack on newest chain sha)
B tuẫn táng (B-ROW12 r5, review/row12-leave-r5, B's own BIG rv) · D-PS-heir review/d-ps-heir-r1 4c2f221e (D BIG rv FgqxATNy) · playstop-dayq2 c178ab1a/5d71797b (tests-only, RV-198). dayq-ring 4f18ae40 OUT (RV-198 FAIL).
## Method notes
Worktree /home/user/wt/lr6b (sparse). Re-merge: `git merge --no-ff <base>`, `git checkout --theirs index.html sw.js`, write CHANGE.txt, `bash dev/site/build_site.sh`, commit; build again + commit «rebuilt». Tests take `index.html` (not dev/index.html). ob-oan takes the worktree ROOT. A killed quickcheck leaves index.html dirty → `git checkout -- index.html sw.js` before the next merge.

## Rollover 29/11 ~04:50Z (ctx 28.6 %)
Successor: wait for MAIN's push of a6572640 (if LIVE moves first: merge LIVE into review/lr6-e2oan, built-only, quickcheck ×1, re-send READY). LR-RULES-4 stacks unit Q (B-QCARD-RELOAD) on a6572640. LR-RULES-5 session is INACTIVE (unit F f-giftpick-rv2 has no lander). Next in this lane: B tuẫn táng (B-ROW12 r5 → B BIG rv LAND sha in MAIN_STATUS), D-PS-heir 4c2f221e (D BIG rv FgqxATNy LAND), playstop-dayq2 d1a890c3 (tests only, low).
Freeze 06:00Z (play-stoppers allowed), LAST PUSH 12:00Z.
