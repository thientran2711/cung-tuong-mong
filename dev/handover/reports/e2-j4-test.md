# E2-J4-TEST — act-merge-j4.test.js «null .click» on LIVE (branch review/e2-j4-test 42851d1fa, from LIVE 28b980511)

PRIORITY #1 CHECK: OD 0 direct hits on the test | ledger 0 | claims 4 (old ACT-MERGE J4 row 26/11, MAIN 155, landed) | main has dev/test/act-merge-j4.test.js | 10 review/act-merge* branches (old J1–J5 units) | no open seat on this ticket. Rulings that explain the cause: R11 (OD 27/11 ~06:33Z, jactj4.js comment: the môn FRAME is the door), ACT-MOVE batch 2 (OD 27/11 ~00:32Z: Cung nhân / Hoàng tự cards info-only + «Tìm gặp», acts on the stage pop-up), serv-road (owner 30/11 ~02:25Z, dev/handover/briefs/serv-road.md: «Nâng đỡ» / «Xử trí» tier doors on her own servants).
KIT CHECK: reuses DOOR engine rows (jdoor DOOR.add), kit act cards; no new UI part.

## Cause
The test is STALE for 3 of its 5 doors (not one bug), and one door is a REAL game regression.
| # | Test check | LIVE now | Verdict |
|---|---|---|---|
| 1 | `[data-learndoor]` click (the crash «null .click») | R11: no «Học» door button; the môn CELL (`[data-tnmon]`) opens the môn frame (ktTnPop) listing Tự học / Học với thầy / … as act cards | stale test → updated |
| 2a | Cung nhân tab: `[data-j4door^="sj:"]` | ACT-MOVE: tab card = info + «Tìm gặp», no act button | stale → test asserts the tab holds no act button, acts checked on the stage |
| 2b | stage «Thưởng phạt» (Thưởng · Phạt · Tha lỗi · Đổi người) | serv-road: her own servants carry «Nâng đỡ» (Ban thưởng · Xin ghi công · Tiến cử) + «Xử trí» (Răn dạy · Điều đi việc ngoài · Trả về Nội vụ phủ); sj row has no members on own servants | stale → test checks both doors, no loose rows, Ban thưởng still takes Bạc (200→190) |
| 2c | «Thêm người» (was Thêm cung nữ + Thêm thái giám) | maid stage listed the two loose rows: ACT-MOVE captured the tab's raw buttons and bypassed the J4 tab fold | REAL GAME BUG → fixed in dev/build/jactj4.js (lazy DOOR row `hire`, kinds maid, ONE.M mode keep = she picks the role, each way keeps its Tốn / lock reason) |
| 3 | Hoàng tự ≤5 buttons, «Dạy con» | passes as is (Dạy con · Tìm gặp) | unchanged |
| 4 | Tư trang «Mua đồ», Thái y viện way | passes as is | unchanged |
| – | default URL `dev/index.html` | file is not in git (built to repo root) | default now root index.html |
No check deleted; every intent kept (one door per merged family, every way listed with its own reason, choosing a way runs the old engine, ONE DOOR ENGINE, act-picker card with ✕ Thôi, 0 page errors). Check count 16 → 18.

## Before / after (act-merge-j4.test.js, LIVE build 28b980511)
| | before | after (branch 42851d1fa) |
|---|---|---|
| Fold 755x1000 | crash «null .click» at check 1 | 18/18 PASS, 0 page errors |
| iPad 1180x820 | crash | 18/18 PASS, 0 page errors |

## Whole family act-merge-j* (law 11): branch vs LIVE (origin/main index.html), same script, 1 run each (default viewports of each script)
| test | LIVE | branch | note |
|---|---|---|---|
| act-merge-j4.test.js | crash | ALL PASS (Fold + iPad) | this ticket |
| act-merge-j1.test.js | FAIL 117 | FAIL 108 | pre-existing, same classes on both («Tiến cử … folded», raw key -n is not «Hỏi chuyện»…); not caused by this change. Only new line: the door table now lists «Thêm người · maid · Thêm cung nữ · Thêm thái giám» (info, not a fail) |
| act-merge-j1-deck.test.js | crash (undefined .k) | same crash | pre-existing; not touched |
| act-merge-j2.js | FAIL 85 | FAIL 94 | pre-existing T3 «fired «»» / empty dialog family, scenario-random counts; no J4 door involved |
| act-merge-j3-ways.js | timeout 280 s, 0 fail lines | same | no failure before the cut |
| act-merge-j5.js | 4 FAIL lines | 3 FAIL lines (Xin chủ door, srv/cold doors reachable) | pre-existing; branch not worse |
| j3-deck / j3-look / j1-tap / j5-kcscan | helper / look scripts (no assertions), not run |
These other stale/failing tests are NOT mine (J1/J2/J5 seats); listing them for Foreman E2 to assign. Iterated no fix there (scope = J4 ticket).

## Game change (one)
dev/build/jactj4.js: talkOpts wrapper registers DOOR row `hire` («Thêm người», kinds maid, re /^Thêm (cung nữ|thái giám)$/) + ONE.M.hire={mode:"keep"}. Numbers untouched (law 4). Built: index.html + sw.js; dev/site/CHANGE.txt one line. Old-save: no data change.
Look: not a visual change (rows go through the existing DOOR card); Fold + iPad test runs above use real taps.

~100% xong / ~100% chơi được (this ticket).
