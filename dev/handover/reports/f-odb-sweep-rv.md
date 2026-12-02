# F-RV15 — review of F-ODB-SWEEP (review/f-odb-sweep 95893e0b) → review/f-odb-sweep-rv
reviewer F-RV15 · child of FOREMAN F c4 (session_01UV1SzjKxCfHKkJABXmWZPW) · 12/02/2026
PRIORITY #1 CHECK: law 4 / OD:L1267 | main BAL.odb table jbal2 + dev/measure/one-core-odb-move.js | review/f-odb-sweep 95893e0b (FF of 918e1419); f-odds-typed-rv 06e9ea84 lands first (queue) | LIVE now ba9c62c8 | claims F-ODB-SWEEP-2 session_01UV1SzjVzTK3kMEPeCR7wbF; reviewer F-RV15.
KIT CHECK: no UI part made or changed (hidden roll numbers only).

## VERDICT: PASS — final sha in FOREMAN_F_STATUS (review/f-odb-sweep-rv)
review/f-odb-sweep-rv = f-odds-typed-rv 06e9ea84 + LIVE ba9c62c8 (built-only) + f-odb-sweep 95893e0b (merged by hand, below) + one reviewer fix (j54). FF of LIVE ba9c62c8. It carries f-odds-typed, so it ships after (or with) f-odds-typed-rv.

## Checks on the branch as delivered (95893e0b vs LIVE 918e1419)
- Seeded harness re-run by me (dev/test/f-odb-sweep.js, 8 lives × 48 months): LIVE vs branch byte-identical (155 731 rolls, 384 month hashes, 0 errors, 0 exceptions).
- Mutation: rlEpidemic 1.2→60 + rlIllMonthP_2 10→90 in the built page → all 8 lives differ (roll count and every month hash), so the keys really drive the rolls.
- Every one of the 202 tsv rows checked by script, not just 10 by hand: the key sits in the right file's module, table value = old literal, the LIVE line had roll(<value>), the branch line has roll(<key>). 0 bad. Keys used twice (j42.rlSrvAffairCaught_2, jkc.rlO_2, jkc.rlKcElope) are LIVE, not this branch.
- My own AST scan (acorn): roll(<number>) / roll(<number> op x) LIVE 214 → branch 12. The 2 roll(100*…) are percent conversions = OK. Ten more are scale conversions (/2, /4, /12, want*4, (ag-50)*.5) = OK. **Missed 2 of the same family:** j54 h54NpcArts roll(P*30) / roll(P*60): the literal is on the right, so the mover (left operand only) skipped them. Fixed by me (BAL.odb.j54.rmH54NpcArts / _2 = 30 / 60; NPC-only rolls).
- npc-purpose-rows.json: the 15 rewritten texts are «done»/fp code fingerprints read only by dev/test/npc-purpose-scan.js (jagwhy only names it in a comment); no player text.
- Harness Date / crypto freeze lives inside page.evaluate of the test; 0 Date/crypto lines added to dev/build.

## Faults found in the delivered branch (fixed here in the merge; for the worker's notes)
1. **Report claim wrong: «no shared call site» with f-odds-typed.** 10 sites are shared: j3:186, j31:21/22, j34:28/37, j4:20, j20:14, j55:68, j7:122, j71:125. The sweep also turned each of these rolls into rlGo / rlPayCuts / … while the SHOWN word kept the typed number (e.g. j3 word(50) next to roll(BAL.odb.j3.rlGo)). The report's «SHOWN: 0» scan missed them. Resolved: these lines keep the f-odds-typed keys (shown = rolled), and the 10 sweep keys are dropped (j20.rlPayCuts, j3.rlGo, j31.rlGo/_2, j34.rlNpcContestAct/rlGo, j4.rlMonth, j55.rlTdProbe, j7.rlGo, j71.rlGo). dev/measure/odb-roll-lit-move.out.tsv still lists them (a record of the move run).
2. **The mover wipes the BAL.odb table comments.** It regenerates the whole table with JSON.stringify. LIVE's 5 comments became 0 on the branch (j71 tomuu, j78 odO_18 note, j8 taint family, jtsb «Báo lên Hoàng hậu», «Thu làm tai mắt»). The worker's rebase recipe («rerun the mover») would also wipe f-odds-typed's 8 comments. Resolved: no mover re-run; the table was merged by script (f-odds-typed text kept, sweep keys inserted, LIVE comments restored). Result: 13 comments, 520 keys = typed ∪ sweep − 10, 0 value diffs. Advice: make odb-roll-lit-move.js insert keys instead of rewriting the table before anyone reuses it.

## Checks on the final branch
- dev/measure/one-core-dup2-same.js b01ccf8c (base = typed-rv + LIVE): {"modules":41,"refs":193,"fails":0} PASS.
- Seeded harness base b01ccf8c vs final: byte-identical (155 731 rolls, 0 errors, 0 exceptions).
- dev/test/f-odds-typed.js Fold + iPad PASS (static typed shown odds 0). My shown = rolled spy + mutation script 6/6 OK.
- AST scan: 10 left, all conversions (above).

## Law-1 list (worker table, not changed; for F to route) + j54 h54NpcArts (NPC-only tutor / teach rolls).

## quickcheck (bash dev/tools/quickcheck.sh, run alone on 4b4dfc02 vs LIVE ba9c62c8, 2167 s)
QUICKCHECK PASS part: open 2654 ms 0 errors, old save ok, perf median new/live render 271/298 ms, tab 469/483, buổi 1965/1758, tasks>200ms 34/32.
CORE GATES: only G4 96-noise-hygiene FAIL = TEXT-HYGIENE static «leak why j52.js:55 (cần §, có §)», the known LIVE fault (F-G4-HYG) + noise-day advisory. 70-npc-purpose-scan passes.

## LIVE moved again: ba9c62c8 → 726c4b1c (f-pnum-2: jlooks + tests)
Merged (built-only conflict, rebuilt). jlooks adds no roll; AST scan still 10 (all conversions); f-odds-typed.js PASS. quickcheck above is on 4b4dfc02 (content unchanged by this merge).
