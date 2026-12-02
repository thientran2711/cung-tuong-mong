# F-ODB-SWEEP — HANDOVER (not started; worker rolled over on context before any code)
Seat: session_01UV1SziJaLWwhq6HXe4e8Kf (depth 4, FOREMAN F c4) — START_CTX ~3 %, context 44 % at 02/12 00:14Z → over START+40 % → rollover (owner OD:L1217, 30/11 rule). The COORDINATOR opens the successor.
Branch review/f-odb-sweep = origin/main 918e14190 + this file only.

## Order (FOREMAN F c4, 02/12 00:13Z, verbatim scope)
Hidden typed roll(<n>) → BAL.odb.<file> keys (existing convention jbal2.js ~l.1711 «moved from inline literals, values unchanged»), BEHAVIOUR-IDENTICAL; prove with seeded runs LIVE vs branch + static scan typed roll in player code → ~0, list any left with reason. Start j8 j29 j13 j70 j10 jagacts jpet, then the rest. A typed roll that is SHOWN somewhere or differs her vs NPC (law 1): list it, do not change behaviour here. quickcheck. Report «F-ODB-SWEEP RV READY <sha>».

## State found
- typed roll(<n>) in dev/build/j*.js (all.js excluded) on this base: 229 (was 229 on 918e1419 before F-ODDS-TYPED; that branch, review/f-odds-typed 0d8e1690, moves 10 of them — if it lands first, rebase onto it; keys it added: BAL.odb.j3.letterUp, j31.betShot/congee, j34.backer/sab, j7.betBoat, j71.dice, j4.border, j20.payCut, j55.probeSeen, BAL.birthHot).
- per file (this base): top j8 25 · j29 15 · j13 14 · j70 13 · j10 13 · jagacts 12 · jpet 11 · jagharm 8 · j54 7 · j14 7 · j40 6 · jbal2 6 (jbal2 ones are inside BAL wrappers — check before moving).
- Static scan one-liner: cat $(ls dev/build/j*.js | grep -v all.js) | grep -o -E '\broll\([0-9.]+\)' | wc -l
- Seeded harness to reuse: dev/test/f-n22-omen.js on review/f-n22-omen (mulberry32 seed set BEFORE start(), Date.now/performance.now frozen → runs are exactly repeatable; LIVE vs branch gave identical counts). For this sweep: run N lives × M months of monthTick() with that seed on LIVE and branch, compare a hash of ser() (or key stats) per month — any diff = behaviour change.
- Watch-outs: roll(od(<n>+…)) / roll(odA(a,<n>…)) also count as typed (od wrappers); names: follow BAL.odb.<file> style (odO_N / rbX) or short meaning names; do not touch kit sample files (jkitpage, jksize, jcui, jkpick); 96-noise-hygiene G4 FAIL in quickcheck is pre-existing (j52.js:55, F-G4-HYG); 95-next-dead once flaked under load (passes alone).
