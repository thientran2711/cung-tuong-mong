# F-ITEM — ITEM-USE (owner OD 30/11 ~18:50Z + ~19:00Z, OD lines 2963–2964)

PRIORITY #1 CHECK: OD 30/11 ~18:50Z + ~19:00Z (L2963–2964), OD 27/11 ~05:10Z/~05:40Z allot plan (reports/allot-season-plan.md) | main d127a760: jration lxSit/lxSpend (spend, no display), jallot oil wrapper, jstip visit tea option (cost shown as red «kèm»), jface antidote (red «kèm»), j8 useItem (shown), jact2 «Nghỉ ngơi» door (H2: một lát / dưỡng sức / dưỡng nhan) | review/* none | claims ITEM-USE = FOREMAN F (this seat); tea in receiving = E2 HOME-GUEST.
KIT CHECK: reuses kit act card rows (j63 kaParse «tốn:» parts → Tốn row, «kèm:» list → Kèm row), kitRows (j79) for the result rows (labels Tốn / Kèm, list form KIT §6.6). No new kit part, no KIT REQUEST.
Worker session_01UV1SzmJ5fB5FYMoMSajqPA (opus) for FOREMAN F c1. START_CTX ~2 % (1M window). Branch review/f-item-use (base LIVE d127a760).

## (a) BUILT — show every consumable spend (already ruled)
- jration: `lxTonLine(p,want)` = BEFORE: one «tốn:» part per part she owns «Son 1–2 lần (còn 12 lần)» (range from BAL.ration.use, + BAL.ration.bold when her last style was Kiểu cầu kỳ, + «Dầu chải tóc 1 lần» then), «dùng xong là hết» when the lượt left ≤ the top spend; a missing part's cap «thiếu son: dung nhan cao nhất Kiều diễm» joins the card's Kèm list. Counts live boxes + stacked ones (jstack p.invS).
- jration: `lxSit` now records what it spent (rec.lx.u = [part, lần, left in box, emptied box name], rec.lx.oil, miss, cut) and `lxCapRec` records the cap (rec.lxCut = the face it would have had). `lxResRows(rec)` = AFTER: kit rows «Tốn: Hao 1 lần son, hộp son còn 5 lần · Hao 1 lần son, dùng hết Son sáp (hồng đào): hộp bỏ khỏi rương» + «Kèm: thiếu son: dung nhan chỉ tới Kiều diễm, lẽ ra Khuynh thành». Old toilette records (no u) → no rows.
- jallot: the oil wrapper records {e, n} (the lượt really spent).
- jtoil: «Điểm trang» card x line = the Tốn / Kèm parts above; result rows of toilFinish (mirror and Điểm trang nhanh) append lxResRows.
- Word on screen: «lần», not «lượt» (VANPHONG: «lượt» is not a palace word; j84 rewrites it to «hồi» on screen → «Hao 1 hồi son» read wrong).
- Odds word for a short box: not used — the spend is a known range (1–2 by the face level), so the card states the range and «dùng xong là hết» outright instead of a chance word.
- Law 11 family: «Pha trà mời khách» (jstip e68 visit) — the tea moved from a red «kèm: dùng 1 gói trà» to «tốn: 1 gói Trà Long Tĩnh», the result log names it + what is left; «Uống thuốc giải trong rương» (jface) — «tốn: 1 Thuốc giải độc» (was red Kèm).

Scan `python3 dev/test/item-spend-scan.py --fail` (before → after):
| act (her) | family | before: Tốn / named | after: Tốn / named |
|---|---|---|---|
| Điểm trang (mirror / nhanh) | son phấn + dầu | NO / only «Dùng hết X.» log when a box emptied | YES / YES (every part, box left, emptied box, cap) |
| Pha trà mời khách | trà | red Kèm / «nàng khen trà thơm» (no count) | Tốn / YES (+ «rương còn N gói») |
| Uống thuốc giải trong rương | thuốc | red Kèm / YES | Tốn / YES |
| Tư trang › Dùng | trà, than, băng, thuốc bổ, vải | YES / YES | unchanged |
| Bị đầu độc, thuốc giải tự dùng | thuốc | automatic / YES | unchanged |
| Kiểu cầu kỳ dầu chải tóc | dầu | NO / NO | YES / YES |
Nến: cut by the owner (OD 30/11 ~01:16Z), not touched. NPC spends (law 1): lxNpcSpend, alNpcSpend, NPC useItem — same rules, no screen of hers.

Tests: `node dev/test/item-spend.js dev <out>` ALL PASS (Fold 755x1000 + iPad 1180x820: card Tốn per part + left, cap in Kèm, result names the spend and the emptied box which leaves the chest (only that box), old record, no page errors). monthly-allotment.js ALL PASS. monthly-ration.js: 1 FAIL «goods» = PRE-EXISTING (same FAIL on origin/main d127a760 build: the jseason keep ceiling withholds boxes the old test expects; not touched here).

## (b) PLAN — waiting for OK (PDF: f-item-use/ITEM-USE_Plan.pdf; same text)
Kế hoạch ITEM-USE: dùng đồ cấp phát vào việc hằng ngày. Không thêm nút mới, không bảng chọn đồ.
| Món cấp phát | Nút đang có sẽ dùng nó | Có đồ | Không có đồ |
|---|---|---|---|
| Trà (1/tháng) | «Mời trà, tiếp chuyện» khi khách tới (E2, HOME-GUEST) · «Nghỉ ngơi một lát» (vốn ghi «uống chén trà sen») dùng 1 gói | Sức thêm theo hạng trà (BAL); trà thượng hạng thêm Đức | nghỉ như cũ |
| Than (đông) | «Nghỉ ngơi dưỡng sức» tháng đông đốt 1 giỏ | Sức thêm theo than (BAL.itFx) | nghỉ như cũ; Kèm «không có than, phòng lạnh» |
| Băng đá (hạ) | «Nghỉ ngơi dưỡng sức» tháng hạ dùng 1 khối | Sức thêm (BAL.eit) | nghỉ như cũ |
| Yến sào, nhân sâm | «Nghỉ ngơi dưỡng sức» (vốn ghi «uống thuốc bổ») dùng 1 món | Sức thêm theo món (BAL) | nghỉ như cũ |
| Son phấn | «Điểm trang» (đã có, nay hiện rõ) | phần (a) | dung nhan bị giới hạn, ghi rõ |
| Dầu chải tóc (1/tháng) | «Điểm trang»: mỗi lần hao 1 lần dầu (Kiểu cầu kỳ thêm như nay) | như nay | búi tóc thường, không vấn Kiểu cầu kỳ |
| Vải (mỗi mùa 1) | «May áo» trong Tư trang (đã có), tặng, ban kẻ hầu | như nay | – |
| Nến | sếp đã bỏ (30/11 ~01:16Z) | – | – |
| Hương | không phải đồ cấp phát | – | – |
NPC theo cùng luật với rương riêng (luật 1). Mọi số từ BAL. Robot: rương 6 tháng game trước/sau, hạng 0/3/7.
Cần sếp quyết: (1) trà → «Nghỉ ngơi một lát»; than / băng / yến-sâm → «Nghỉ ngơi dưỡng sức»? (2) dầu chải tóc hao 1 lần mỗi lần điểm trang (nay chỉ Kiểu cầu kỳ mới hao → dầu chất đống)?

## Status
- review/f-item-use: 4e4a7dfc (a makeup) + 51430372 (a family + scan). Part (b) not started (waits for OK). Robot (c) after (b).

## (c) robot baseline (dev/measure/allot-season-bot.js, «never uses», 12 months, this branch = main stock rules)
Stock already stops at BAL.stip.keep (vải 2 · trà 2 · than 3 · son phấn 8 boxes her / 4 NPC · dầu 1); the excess is paid as quy bạc (rank 0: 39 bạc = 8 % of the year's bổng; rank 3: 111 = 10 %; rank 7: 474 = 14 %). So «piling» = the chest sits full at the ceiling and the item turns into silver. After (b) the robot «plays normally» (rest / makeup using items) must show the chest cycling below the ceiling and quy bạc falling.

## F-RV5 FAIL fixes (30/11 ~20:30Z) → RV READY review/f-item-use-r2 135c4d20 (restacked on LIVE 265b8b62; a force-push to review/f-item-use was refused by the session guard, so the restacked branch is pushed as -r2)
- law 11 hương: «Xông làm hương riêng» (jinv) Tốn «1 hộp ngay rồi mỗi tháng 1 hộp (rương có N hộp)» (or «tháng này đã xông; sang tháng đốt 1 hộp»); scPick result «Hao 1 hộp hương X, rương còn N hộp.»; scMonth logs every monthly burn «Lò tháng này đốt 1 hộp hương X: <gain> · rương còn N hộp.» (scLeft = live + stacked boxes).
- scan per act: dev/test/item-spend-scan.py reads before/after from the act's OWN function / slice and fails on any spend site (e.u-= / ilUsedUp / scBurn / takeItem) whose enclosing function is not listed (would have caught jscent). Now 0 UNSHOWN, 0 unlisted.
- nit: card and result name the same box: card «Son 1–2 lần (hộp đang dùng còn 6 lần; rương có 2 hộp son)», result «Hao 1 lần son, hộp son còn 5 lần; rương còn 2 hộp son».
- tests: item-spend.js ALL PASS Fold + iPad (+ hương card / pick / month). quickcheck 135c4d20: CORE GATES PASS (hooks 18), open ok, old save ok; summary «FAIL» only on «perf: day life longTasks200 84 > day ceiling 72» while the A/B medians beat live (tasks>200ms 65 new / 97 live; buổi 2650 / 4996 ms) → box load, not this display-only change.
