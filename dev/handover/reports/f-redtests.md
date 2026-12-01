# F-REDTESTS — report (worker of FOREMAN F c4, session_01UV1SzjaNNeafAEXek6JgS5)
depth 5 · START_CTX ~4 % of 1M (roll at ~44 %, ceiling 60 %) · branch review/f-redtests from origin/main 4cece446 (LIVE)
PRIORITY #1 CHECK: OD balance-core / BAL.start.o (OD:L1485, review/f-origin) | main dev/test/balance-core.js, dev/test/perf.js + perf-budget.json, dev/test/r10e-save-size.js, dev/site/assets.py ALWAYS rule, dev/build/jil.js ilUsedUp/ilStock, jstack boxFold | review/* boot-life-family(-2) (test-only boot helper, not on main), balance-core(-r2,-r3) old/stale | claims none other than this seat.

## Cause table (before coding)
| # | test | cause | fix side |
|---|---|---|---|
| 1 | balance-core | STALE TEST. Start values moved to ONE table BAL.start.o (review/f-origin, OD:L1485, ORIGINS keep no start number). The test still computes 30/40/10/30 + ORIGINS[k].o (now undefined) → expects the old common start. Game = BAL.start.o exactly (tt 50/66/23/45 in tt row [37,76]/[45,75]/[13,26]/45; td Tâm cơ 43 in [38,51]; ch / thd Đức 45 / 40). | test: read origStartRow(k) (BAL.start.o) — every roll in [lo,hi], every fixed value equal; mutation proof = game drifts from BAL (j2 hard-codes a value) → red |
| 2 | perf | REAL REGRESSION in the asset split. dev/site/assets.py ALWAYS keeps every img/kit/ file core except mg-/ne-/podium/cf-/emo-anim/th-. Only the first person-set seal clips (th-) were excluded; 14 more sets added later (bt pt cl hh emp tt qu nn ty tv cc cy bg tg, 63 clips each = 882 files, 380 MB) fell into core and block the title. | build: exclude the whole family emo-anim/<set>-act-* (on use; jemoseal kesPre probes + falls back) |
| 3 | r10e-save-size (WATCH) | REAL LEAK. jseason ssCeil (stipend ceiling → silver) took full hair-oil bottles / son phấn boxes out of the chest with no route unless they came out of the counted stock (e.stk); the weekly census then parked one «net» record per piece in the store (they are what the test counts). ilOldMove folds net records into S.il.used now and then, so the number swings with the snapshot time (not kept forever, but a leak on every issue). | game: any ledger-known piece (e.iu) → ilStock (counted stock, law 6c); consume-scan derives its file list (it missed jseason.js) |

## Result — review/f-redtests f185d6da (FF of LIVE 918e1419; commits 2517e0fd, 53932329, merge f185d6da built-only)
### 1 balance-core (test only)
| | LIVE test | branch test |
|---|---|---|
| start stats check | FAIL 5 origins (expects old 30/40/10/30 + gone ORIGINS.o) | PASS all 9 (tt dtq muoi cn nc td ch thd cnv) vs BAL.start.o row, Sức added |
| whole file | FAIL | PASS, 0 page errors |
| MUTATION (built j2 `duc:B0.duc` → `duc:30`, game drifts from BAL) | — | FAIL 4 (tt ch thd cnv), rc 1 |
Note: «change a BAL start value → red» cannot hold for a test that reads BAL (law 4: game and test both follow BAL, correct = green); the proof is a game value drifting FROM BAL. f-origin.js (the table's own test) PASS 13/13.
### 2 perf (build: dev/site/assets.py ALWAYS)
Whole-family scan of the core list (assets.json core by folder): only img/kit/emo-anim was wrong (882 person-set clips, 14 sets × 63, 380.1 MB); th- was already excluded; gian / gian-out / gian-back / khoc (shared seals, 1.4 MB) stay core. Rule now `emo-anim/[a-z]+-act-` (every set, present and future).
| | LIVE | branch |
|---|---|---|
| assets.json core | 2067 files 429.6 MB | 1185 files 50.9 MB |
| perf fold firstLoadMB | 463 (B report) | 83.98 |
| perf fold title ms | 222 000 (B report) | 55 494 |
| perf fold verdict | OVER | STILL OVER: firstLoadMB 83.98 > 62 · title 55.5 s > 45 · playable 22.8 s > 15 · heap 111.6 > 80 |
What is left over is NOT the asset split: index.html is 7.96 MB gzip and the cold visit downloads it 3× (host page, krot iframe, SW shell precache) = 23.9 MB (budget note assumed 6 MB for the 3); core pictures 50.9 MB vs the 43.2 MB the ceiling was set for; heap / playable = game growth. Budget left untouched (law 16: owner budget D15) — FOREMAN decision: (a) owner raises the D15 ceilings, or (b) a perf job: iframe / SW reuse of the host index.html on the cold visit (−16 MB), code size, heap.
Lazy proof — dev/test/emoanim-lazy.js (new), built root, HOST mode, SW on, CDN live, Fold 755x1000 + iPad 1180x820: ALL PASS — 945 clips / 15 sets listed, 0 core; online every set out/loop/back loads through jemoseal kesPartsUrl + kesProbe (90/90 per device), 0 HTTP errors; offline after first play the played clips load from the SW cache (90/90). Never-played clips offline: 0/45 present (same as th- on LIVE; the still seal stays). sw.js PRE (shell only, no pictures) unchanged in kind; «Tải hết để chơi offline» still fetches every lazy file (oaBase walks MAN.files).
### 3 r10e-save-size (game: dev/build/jseason.js ssCeil)
Proper boot = lib/boot-life (review/boot-life-family-2, not on main; used from a local copy, not committed). Same seed, same origin (dtq), LIVE code vs branch:
| run | LIVE census «net» / used-up in store | branch |
|---|---|---|
| 1 year a | 57 / 41 | 0 / 0 |
| 1 year b | 43 / 41 | 2 / 1 |
| 1 year c | 62 / 42 | 4 / 1 |
| 2 years a | 102 / 27 | 4 / 0 |
| 2 years b | 90 / 10 | 6 / 0 |
consume-scan (r10e-consume-scan.py, file list now derived): LIVE code jseason.js:35 PARTIAL, unmarked 1, rc 1 → branch unmarked 0, rc 0 (13 sites).
The 0–6 net left come from other roads (not allotment consumables) — outside this job.
### Quick check
build OK · balance-core PASS · f-origin 13/13 · emoanim-lazy ALL PASS ×2 devices · consume-scan 0 · perf fold numbers above · inv-stack FAIL 9/27 IDENTICAL on LIVE code (alnen candles cut by ITEM-CULL; pre-existing, not this branch) · r10e-oldsave-noloss not run (needs /home/user/wt/e10c-data/s010.json, absent here).
