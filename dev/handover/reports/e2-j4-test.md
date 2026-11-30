# E2-J4-TEST — act-merge-j4.test.js «null .click» on LIVE (branch review/e2-j4-test 5ebeac78c, from LIVE 28b980511)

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

## Whole family act-merge-j* (law 11) — Foreman E2 asked all green; every file fixed by the same rule (stale check → LIVE form, OD cited, no check deleted). Final sha 5ebeac78c
Tests now take env VP=WxH (j1, j1-deck, j2, j5; default 755x1000); j4 takes the viewport as arg 3; j3-ways is fixed 1180x820. Helper scripts without assertions (j1-tap, j3-deck, j3-look, j5-kcscan) not run.
| test | LIVE before | after (branch) Fold 755x1000 | after iPad 1180x820 | what was stale (OD / ruling) |
|---|---|---|---|---|
| act-merge-j4.test.js | crash «null .click» | 18/18 | 18/18 | R11 môn frame, ACT-MOVE stage, serv-road tier doors; 1 REAL fix «Thêm người» (above) |
| act-merge-j1.test.js | FAIL 117 | FAIL 0 | FAIL 0 | (a) «Tiến cử lên hầu Hoàng thượng» is now the Nặng member of tier door «Nâng đỡ» (serv-road 30/11 ~02:25Z) — no longer a kept button; (b) door card rows are titled «<việc> · <tier>» and listed nhẹ→vừa→nặng (door-onetap TIER, OD 27/11 ~01:12Z) → compared by bare name, any order, members aligned to row order; (c) TALK-MERGE flat sets (jtalkset, OD 24/11 ~07:58Z + 30/11 ~01:34Z) re-order elder/npc lists, raw key check stays strict for every person who HAS a door, door-less persons must offer the same option set; (d) «Hỏi người hầu: đó là ai?» is appended after the fold by jamove with its own open() — no raw key needed |
| act-merge-j1-deck.test.js | crash (cardCost undefined) | FAIL 0 | FAIL 0 | door-onetap (OD 27/11 ~01:03Z): a door tap is the act (ONE) or a tier/keep card; the test now decides by what the tap did, finds the way that ran by `done`/khắc, bare-name rows |
| act-merge-j2.js | FAIL 85 | FAIL 0 | FAIL 0 | greyed way (o.off + reason) shows but does not run; tier rows run any member of the door; ONE doors have no dialog (P9, kg); tier card may hold 1 row; T4 two-way: gift / ally / petcare are run by NPCs through jagacts cx:<k> / jagacts3 cx3:<k> (HA_NO keeps them out of harm bands on purpose) — law 1 holds |
| act-merge-j3-ways.js | timeout 280 s (4 DIFF at 600 s run on LIVE) | 3 runs: 9 → 3 → 1 → 0 DIFF; last run exit 0 | (fixed 1180x820 = this column) | tier dialogs list rows nhẹ→vừa→nặng not in deck order → way found by bare name; path A now waits the same one task as path B (evening «Ngự giá lâm cung» event is queued by a timer in both paths). One DIFF seen once (run 3, [evening] Nghỉ ngơi dưỡng sức: rival HH sung/danh +1 background tick) and gone in run 4 = named flake (the test's own «rival ghen is not reset by AA.restore» noise class) |
| act-merge-j5.js | 4 FAIL lines | ALL OK | ALL OK | (a) law 1 row 10 (j42 srvTalk): the four master acts only while the master is home → door/list checked both ways; (b) door s_xin «Xin chủ» is SPLIT by jone (OD 27/11 ~01:07Z) → three own buttons; (c) ONE doors / lone-free-way run straight, TIER card shows tier rows not the way name |
The only game change in the whole unit stays jactj4.js «Thêm người». Every other fault was a stale test.

## Game change (one)
dev/build/jactj4.js: talkOpts wrapper registers DOOR row `hire` («Thêm người», kinds maid, re /^Thêm (cung nữ|thái giám)$/) + ONE.M.hire={mode:"keep"}. Numbers untouched (law 4). Built: index.html + sw.js; dev/site/CHANGE.txt one line. Old-save: no data change.
Look: not a visual change (rows go through the existing DOOR card); Fold + iPad test runs above use real taps.

~100% xong / ~100% chơi được (this ticket).
