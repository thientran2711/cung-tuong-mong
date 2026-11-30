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

## (b) BUILT (owner OD 30/11 ~21:15Z (3), both YES) → review/f-item-use-b2 5b89f27a (on 135c4d20 = part a r2, LIVE 265b8b62; -b2 because -b still held the old base and a force-push is refused here)
PRIORITY #1 re-check: jrest.js ALREADY owned both rest cards («Nghỉ ngơi dưỡng sức» spends the cheapest tonic or bạc; «Nghỉ ngơi một lát» eases a bad mood) → built INTO jrest (no new module, no new button).
- «Nghỉ ngơi một lát» (restLat): brews 1 tea (oldest good tea; trà mốc never brewed for rest). Card: «tốn: 1 gói Trà Long Tĩnh (rương còn N gói) · thành: Sức +3 (Trà Long Tĩnh)»; none: «kèm: hết trà: chỉ nằm nghỉ, không có chén trà» (act unchanged otherwise). After: «Ngươi dùng Trà Long Tĩnh. Sức +3 · rương còn N gói».
- «Nghỉ ngơi dưỡng sức» (restDs): its tonic moved from the retired legacy-cardH Tốn injection into a kit «tốn:» part «tốn: 1 Yến sào (rương còn N hộp)»; + Đông 1 giỏ than / Hạ 1 khối băng with its own gain (IT heat / cool, BAL.itFx / BAL.eit); none: «kèm: không có than: phòng lạnh, không sưởi» / «không có băng: trời oi, không giải nhiệt». After: the tonic line names what is left; the season piece «Ngươi dùng Than bạc sương. Sức +6 · rương còn N giỏ».
- spend path: iuUse = the consumable branch of j8 useItem (gain IT[k].use from BAL, taintHit for a tainted piece); useItem itself refuses gift-grade pieces (it.gv: Trà Quân Sơn, yến), which a brewing act must still spend.
- dầu: BAL.allot.oil.every = 1 → every made sitting combs with 1 lần (Kiểu cầu kỳ + BAL.allot.oil.use as before); card Tốn «Dầu chải tóc 1 lần (rương còn N lần)»; result row names it. NPC monthly oil BAL.allot.oil.npcUse 2 → 4 (= her sittings a month × every, law 1).
- NPCs (law 1): jagacts3 cx3:restLat and jagacts cx:rest call iuSpend on the NPC's own chest (tea; season piece + a tonic).
- Vải: unchanged (May áo). Nến: cut by owner. Tea in receiving: E2 HOME-GUEST.
Tests: dev/test/item-spend.js ALL PASS Fold + iPad (new (b) block: cards Tốn + gains, spent + named, no-piece plain act says what is missing, NPC spends own tea + ice, oil every sitting). item-spend-scan.py 0 UNSHOWN / 0 unlisted (rows for both rest cards).

## (c) ROBOT dev/measure/item-use-bot.js (her + 1 NPC, rank 0/3/7; «normal» = a month of 4 short rests, 2 evening rests, 3 sittings — S.toilette is one per tuần)
| months | mode | her trà · yến-sâm · than · son phấn · dầu (rank 0 / 3 / 7) | quy bạc her (share of bổng) rank 0 / 3 / 7 |
|---|---|---|---|
| 12 | never (baseline, LIVE rules) | 2·0·3·8·1 / 2·0·3·8·1 / 2·4·3·8·1 | 39 (8 %) / 111 (10 %) / 474 (14 %) |
| 12 | normal (this branch) | 0·0·0·2·0 / 0·0·0·2·0 / 0·0·1·2·0 | 8 (1.7 %) / 18 (1.6 %) / 74 (2.2 %) |
| 6 | never | 2·0·0·8·1 / … / 2·4·0·8·1 | 13 / 33 / 144 |
| 6 | normal | 0·0·0·2·0 / … / 0·0·0·2·0 | 3 / 3 / 12 |
Chest now drains by use below BAL.stip.keep; quy bạc falls ~5–6×. Note for balance (not changed, law 16): at 4 short rests a month tea runs out (1 issued a month) → most rests are plain «hết trà»; vải still sits at keep 2 (sewing not simulated).

## F-RV7 FAIL fixes (30/11 ~23:05Z) → RV READY review/f-item-use-b3 ea50f171 (on part-a r2 135c4d20 / LIVE 265b8b62)
1. Thành = the act's own gain (a.w) + every piece's gain, summed per stat (jrest iuX); rendered tier: nhẹ «Sức ++, tâm trạng +++», vừa «Sức +++, Sắc +, tâm trạng +++» (was «Sức ++» = coal only).
2. Chest pieces reach the door tier popup Tốn through the KIT field `tonIt` (kitOptFinal / kitHideOut): jone tierRows + deckTap rows now pass the member's tonIt (one word each); jrest sets a.tonIt. Rendered: nhẹ «1 khắc · Trà Long Tĩnh 1», vừa «4 khắc · Yến sào 1 · Than bạc sương 1». The «tốn:» line parts stay only for a loose card (ONE off), so nothing prints twice. Root cause found: the tier row is a hidden-outcome card, kitRowsLine has no Tốn label, so line prices never reach it. Legacy cardH injection (a.restTon) deleted.
3. Missing piece in the TIER POPUP: kitHideOut removes the Kèm row of a hidden-outcome card → KIT REQUEST K-HIDEOUT-MISSING (dev/kit/KIT_REQUESTS.md, Foreman B). Host ready (iuX M list). Today: said in the act's line («kèm: hết trà …», «kèm: không có băng …»), on a loose card, and the act's Thành keeps its Sức.
4. restLat sentence: «Nằm nghỉ trong tẩm cung, pha một chén Trà Long Tĩnh.» / «Nằm nghỉ trong tẩm cung.» (no tea).
5. Law 1: her tonic gives its own IT use gain (yến Sức +15, Sắc +1) exactly like an NPC's cx:rest (iuUse, same BAL source), shown in Thành and named after.
6. item-spend.js (b) reads the RENDERED tier rows (opens the «Nghỉ ngơi» door, Fold + iPad). MUTATE: the new test on 5b89f27a = FAIL 5 (tier nhẹ, tier vừa, nothing-in-chest Sức, restLat sentence, tonic gain); on ea50f171 = ALL PASS.
7. BAL.allot.oil.npcUse = getter BAL.ration.npc.use × BAL.allot.oil.every (no typed number).
Scan 0 UNSHOWN / 0 unlisted.

## HANDOVER (worker rollover: context long; coordinator opens the successor if more work comes)
State: part a = review/f-item-use-r2 135c4d20 (F-RV5 re-check pending); part b+c = review/f-item-use-b3 ea50f171 (F-RV7 re-check). Open: KIT REQUEST K-HIDEOUT-MISSING (when B ships the field, set it from jrest iuX's M list on a.<field>). Worktree /home/user/wt/fitem (branch review/f-item-use-b = ea50f171). Tests: dev/test/item-spend.js, dev/test/item-spend-scan.py --fail, dev/measure/item-use-bot.js.
