# F-ODB-SWEEP — report (F-ODB-SWEEP-2, session_01UV1SzjVzTK3kMEPeCR7wbF, depth 5, START_CTX ~6 %)
Branch review/f-odb-sweep = origin/main 918e1419 (LIVE) + handover 27c1c191 + work. FF of LIVE 918e1419.
(Previous seat session_01UV1SziJaLWwhq6HXe4e8Kf rolled over at 44 % before any code; its handover is replaced by this report.)

PRIORITY #1 CHECK: OD law 4 / OD:L1267 (ONE CORE) | main dev/measure/one-core-odb-move.js (od(N…) / roll(N±…) mover, BAL.odb table jbal2.js ~l.1711) — reused: same table, same site naming, same proof script one-core-dup2-same.js (NS 'odb') | review/* review/f-odds-typed 0d8e1690 (10 shown-odds sites, keys j3.letterUp, j31.betShot/congee, j34.backer/sab, j7.betBoat, j71.dice, j4.border, j20.payCut, j55.probeSeen, BAL.birthHot) — its sites are SHOWN odds, mine are hidden bare roll(<n>): no shared call site; both rewrite the jbal2 odb table → a rebase conflict there is mechanical (rerun the mover) | claims FOREMAN_F_STATUS 02/12 00:14Z CLAIM F (this seat).

## Order (FOREMAN F c4, 02/12 00:13Z, verbatim scope)
Hidden typed roll(<n>) → BAL.odb.<file> keys (existing convention jbal2.js ~l.1711 «moved from inline literals, values unchanged»), BEHAVIOUR-IDENTICAL; prove with seeded runs LIVE vs branch + static scan typed roll in player code → ~0, list any left with reason. Start j8 j29 j13 j70 j10 jagacts jpet, then the rest. A typed roll that is SHOWN somewhere or differs her vs NPC (law 1): list it, do not change behaviour here. quickcheck. Report «F-ODB-SWEEP RV READY <sha>».

## What changed
- dev/measure/odb-roll-lit-move.js (new; extends one-core-odb-move.js to the family it skipped): roll(<n>) → roll(BAL.odb.<file>.rl<Site>[_k]); roll(<n>*x) → roll(BAL.odb.<file>.rm<Site>*x) (j55 ×4, j8 ×2). Every site gets its OWN key (two roll(30) in one file are two odds; no sharing by text). Only the `Object.assign(BAL,{odb:{…}})` table in jbal2.js is rewritten (the old mover replaced everything after its marker; this one keeps the rest of jbal2.js). Kit sample files (jkitpage, jksize, jcui, jkpick) skipped (they had none).
- 202 sites in 44 modules + the table. Full per-site list (file:line, key, value, context): dev/measure/odb-roll-lit-move.out.tsv.
- Left on purpose: roll(100*…) ×2 (j8 seat share, jpq inquiry) — a fraction → percent conversion, not an odds base. Load-time sites: 0.
- Rebuilt: index.html, sw.js.

## Static scan (AST, code only, comments excluded) — before → after
| kind | LIVE 918e1419 | branch |
|---|---|---|
| roll(<n>) | 196 | 0 |
| roll(<n>*x), n≠100 | 6 | 0 |
| kit sample files | 0 | 0 |
The order's grep one-liner reads 229 → 33: the 33 left are all comments («was roll(50)» notes in jagacts/jagharm/jagstaff/jbal/jbal2/j68…) — no code. (jagacts 12 / jagharm 8 in the handover table were comment hits.)

## Behaviour-identical proof
1. `node dev/measure/one-core-dup2-same.js origin/main` → `{"modules":44,"refs":201,"fails":0}` PASS: every BAL.odb ref folded back to its value gives the LIVE AST, statement for statement (jbal2's one site roll(60) → rlTop checked by diff: that line + the table).
2. `node dev/test/f-odb-sweep.js <index.html> 8 48` (new; the f-n22-omen seeded harness + `new Date()` and crypto also frozen — without that, two runs of the SAME build differed): 8 lives × 48 months of monthTick(), per month a hash of ser() and the running list of every roll() argument value. LIVE 918e1419 vs branch: byte-identical JSON (155 731 rolls, 384 month hashes, 0 page errors, 0 exceptions). Same build twice: identical (repeatable).
3. Coverage: the 8×48 monthly run reads 35 of the 202 keys (COVER=1); the rest sit in her own action handlers / rare branches — covered by proof 1 (static, every site): a key is a plain number read in a function body, nothing writes BAL.odb at run time.
4. Load order: no roll() is called before window load on either build (init-script probe: 0 early calls), so no site can read BAL.odb before jbal2 defines it.

## Listed, behaviour NOT changed (law 1 her ≠ NPC / one side only) — for F to route
| site | key(s) | what |
|---|---|---|
| j28.js:108 test.run | j28.rlOk 60 / rlOk_2 50 | `t===S?roll(60):roll(50)` — same deed, her odds 60, an NPC target's 50 (law 1 differs) |
| j70.js:592 j70Face | j70.rlJ70Face 20 | face-scar care: her step = S.doctor (no roll), NPC = p.doc or roll(20) |
| jtsb.js:43 tsbHeal | jtsb.rlTsbHeal 20 | scar heal: her = S.doctor, NPC = roll(20) (same family as j70Face) |
| j70.js:593 j70Face | j70.rlJ70Face_2 8 | NPC-only paid cure (no her side) |
| j29.js:94–101 servTraitMonth | j29.rlServTraitMonth, _5, _6, rlSvMarket, rlSvSpy, rlSvLeave | servant traits learned / market / spy / leave: `me&&…` her side only |
| j10.js:102–103 servMonth | j10.rlServMonth_2 10 / _3 2 | NPC-only servant spy / plant (her side = day-plan options jagacts2, as the comment says) |
| j21.js:26 | j21.rlFull 60 | Kính sự phòng full report: her only |
| jface.js:133, j54.js:103/105/126, j8.js:673/711 | jface.rlPzWeek, j54.rlH54Gift/Sad/Hoa_2, j8.rlNpcMonthly_9 / rlRivalsMonth_3 | NPC-only rolls (p!==S) — parity check for F |

SHOWN: no moved site has its number printed as an odds word in the same function (scan: word/oddsWord/kitOdds/oddsChip with the same literal → 0). The only odds word near a moved roll (j55.js:126 rlN 70) belongs to another roll (o), not to 70 (a rank pick).

## quickcheck
quickcheck 329d679d vs live 918e1419 (2174 s): QUICKCHECK PASS part — open 2211 ms, old save ok, perf median new/live render 300/309 ms, tab 422/436, buổi 2392/2183, tasks>200ms 29/40.
CORE GATES: only G4 96-noise-hygiene FAIL = text-hygiene static «j52.js:55 data-why … (cần §, có §)», the same FAIL on LIVE 918e1419 (`node dev/test/text-hygiene.js --static` identical on both; j52 untouched; owned by F-G4-HYG) + noise-day advisory.
First run found G4 70-npc-purpose-scan FAIL (15): dev/test/npc-purpose-rows.json quotes code lines with roll(<n>) → fixed in 329d679d by dev/measure/odb-roll-lit-rows.js (15 fp/done texts now quote roll(BAL.odb.<file>.<key>), the key holding the same value; scan PASS 419 rows, LIVE 0 fails).

## Rebase note (review/f-odds-typed)
Not landed at 329d679d. If it lands first: rebase; conflicts only in the jbal2 odb table (+ index.html/sw.js) → take theirs, rerun `node dev/measure/odb-roll-lit-move.js` (idempotent: 0 sites left, it rewrites the table with both key sets), rebuild, rerun f-odb-sweep.js LIVE vs branch.
