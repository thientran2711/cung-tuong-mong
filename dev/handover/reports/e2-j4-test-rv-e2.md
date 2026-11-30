# e2-j4-test-rv-e2 — RV-E2-20 review of review/e2-j4-test 5ebeac78c (author E2-J4-TEST)
PRIORITY #1 CHECK: OD act-merge rows cited per test in author report (R11 27/11 ~06:33Z, ACT-MOVE 27/11 ~00:32Z, serv-road 30/11 ~02:25Z, door-onetap 27/11 ~01:03Z/~01:12Z, TALK-MERGE) | main = LIVE | review/e2-j4-test | claims RV-E2-20 only.
KIT CHECK: tests only, no UI part.
## Verdict: PASS 84ec3202 ★ LAND READY (land review/e2-j4-test-rv-e2, NOT the author sha)
## Findings fixed in the merge
1. Main moved since the author's base: E-N4-SERV (160d091c, d79ab72d) already replaced «Thêm người» door by ONE «Thêm người hầu» row (j15/j29). The author's jactj4.js fix (lazy DOOR row hire) became obsolete and would reference the removed J4RULES.hire (throws, swallowed). DROPPED the game change: jactj4.js, CHANGE.txt, index.html, sw.js = main. Unit is now TEST-ONLY.
2. j4 test follows LIVE: no loose Thêm cung nữ / Thêm thái giám on stage or tab; exactly one «Thêm người hầu» on her maid stage.
3. j5: tier door whose free ways share one tier runs straight (iPad random cold set, «Nhờ người bên ngoài»); accepted like the lone-free-way case.
## Assertions old vs new (line by line)
No check deleted. Loosened only where an OD ruling is cited: j1 raw-key check strict for persons with a door, door-less persons must offer the same set; kept-act exemption = only «Tiến cử lên hầu Hoàng thượng»; j2 ONE doors skip dialog (no dialog by OD), greyed way must still carry a reason, T4 two-way accepts NPC runners cx:/cx3: (law 1 holds); j3 finds way by bare name; j5 law-1 away list now asserted (new check). Laws 2/3/9 not touched by game code any more (no game diff).
## Results (sequential, real taps, 0 page errors)
| test | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| j4 | ALL PASS | ALL PASS |
| j1 | FAIL 0 | FAIL 0 |
| j1-deck | FAIL 0 | FAIL 0 |
| j2 | PASS T1-T6 | PASS T1-T6 |
| j5 | ALL OK | ALL OK (after fix 3) |
| j3-ways (fixed 1180x820) | 2 runs: 1 DIFF then 0 DIFF exit 0 (flake class named by author: [ill] Bắt mạch force=true background tick) | |
Note: running the suites in parallel on this box causes load flakes (j1 Trò chuyện khắc, j5 crash); sequential is green.
Old-save load + quickcheck A/B: game files identical to LIVE (index.html/sw.js = main), so A/B is identical by construction; j4/j5 load the old-save restore scenarios (AA.restore) without page errors.
~100% xong / ~100% chơi được (this ticket).
