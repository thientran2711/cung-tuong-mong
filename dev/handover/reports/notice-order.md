# NOTICE-ORDER — part 1 (review/notice-order)

PRIORITY #1 CHECK ('jspread|áo hợp mùa|Áo trái mùa|NO PLAYER WORKAROUNDS|thứ tự thông báo|notice.?order|trái mùa'): OD 1 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 31
— reused: jspread D13 (SP13SLOT table, cap, carry-over), jdayq new-day order, jnf flip-at-end-of-tối, j3 rcpReg generator, jwdinv wdSlotOpen (kit item grid), jtoil top-bar chip. Nothing rebuilt.
KIT CHECK: reuses the Q card + hand option cards (j3 showModal / chooseM), kitModal + kitItem grid (wdSlotOpen), k3 top-bar chip (toilChip). No new part.
`REPORT_ONLY=1 node dev/test/kit-std-scan.js`: FAIL 16 (2 rules: X06 bare ladder word in court tab kppb buttons, X08 «Trong cung: Chương 1…» ellipsis) — **identical on origin/main c019fcef** (pre-existing, not touched here).

Owner report (29/11 ~19:18Z, iPad): right after «Hoàng thượng lật thẻ bài» at buổi tối a card «Áo trái mùa» popped («…Muốn khỏi bị chê: vào Tư trang, chạm ô Y phục…»), and the top bar read «Y phục hợp phẩm». «Những cái khung thông báo này nó báo lộn xộn quá.»

## Root cause (reproduced, Fold 755x1000, real build)
jnf turns the night card on the FIRST «Sang ngày mới» press: that press only flips + opens the 10 s choice and RETURNS (the day does not turn).
Modules loaded after jnf wrap `endTurn` and ran their «new tuần» work after it **unconditionally** — so on that held press, at the old day's tối:
- jdc `dcWeek` → her season cost + the «Áo trái mùa» card (and every NPC charged a second time), then on the real turn a second card, which jspread carried to the next chiều.
- same family: jcover `covNpcTurn` (NPC witness acts / «witBribe» asks rolled twice a day), jmoodknow `mckMorning` (a MORNING «Tin trong cung» leak pushed at night), jpun `punDay`.

Repro log (probe, same seed path):
| build | where «Áo trái mùa» showed |
|---|---|
| origin/main | w1 **b3 (tối, right after the flip)** + again w2 **b2 (chiều)** |
| this branch | w2 **b0 (sáng)**, once, after «Tin trong cung», with «Thay bộ hợp mùa / Để sau» |

## Fix (part 1)
1. **Held press is not a new day** — jdc / jcover / jmoodknow / jpun endTurn wrappers run only when `wk()` really turned.
2. **Each card at its own buổi** (jspread): `sp13Home(m)` = the buổi its story happens in (a source-declared `m.slot`, else the SP13SLOT title table). A card with a home is shown AT its home buổi, cap or not (the cap paces only cards with no home).
3. **No stale card of yesterday** (jspread): every waiting card is shown by the tối of the tuần it came in (was: only warnings / plots / festival cards) — always before the night flip (jnf/jfe flip waits for an empty queue). j68 held optional cards (visits, servant asks, summons) live only through their own day (`E68S.stale` 6 → 0 tuần; the line still goes to the log).
4. **«Áo trái mùa» / «Sang mùa mới»** (jdc): slot 0 (thỉnh an, morning); built by an `rcpReg` generator (survives reload; a robe already changed = no card); the tap-instruction is gone — the action is in the card: **«Thay bộ hợp mùa»** opens the Y phục slot (kit item grid) with only this season's robes/cloth; **«Để sau»** keeps the robe (kèm: chê again next tuần). NO PLAYER WORKAROUNDS.
5. **One core for the robe** (jtoil): the top-bar chip reads the same `dcOffSeason` as the card → «Y phục trái mùa · …» (never «hợp phẩm» while the card says out of season).

## Whole-family numbers (bots, dev/measure/spread_hist.js, sens, 3 lives; + new xday / offHome counters)
| | origin/main | this branch |
|---|---|---|
| world cards shown on a LATER DAY than they came in | 26 in 24 tuần (1.08 / tuần) | 10 in 72 tuần (0.14 / tuần) |
| per-buổi popups mean sáng/trưa/chiều/tối (all cards) | 6.1 / 5.1 / 8.6 / 6.0 | 5.2 / 4.4 / 4.2 / 3.2 |
| world cards mean per buổi | 1.41 / 1.25 / 1.04 / 0.92 | 2.37 / 1.15 / 0.72 / 0.31 |
| page errors | 0 | 0 |
Morning carries more world cards now (thỉnh an / edicts / stipend are morning cards and are no longer pushed to later buổi). Residual stale (10): «Chuyện trong cung» / «Hoàng thượng» / «Có người đến» entering at b0 and shown next day — part 2.

## Notice audit table (source · its buổi · when it shows on main · fix)
| source | its buổi | shows on main | fix |
|---|---|---|---|
| jdc «Áo trái mùa» (thỉnh an consequence) | sáng | tối of the OLD day after the flip, + next chiều | part 1: real day turn only, slot 0, button inside |
| jdc «Sang mùa mới» (warning) | sáng | same held-press bug | part 1 (same) |
| jmoodknow «Tin trong cung» leak line | sáng | pushed at night on the held press | part 1: real day turn only |
| jcover NPC witness asks (rcvAsk witBribe) | day turn | rolled twice (held press + turn) | part 1 |
| jspread SP13SLOT cards (Thánh chỉ, Bổng lộc, Ban cung… sáng; Tin đồn, Quà tặng… chiều; Yến tiệc, thị tẩm… tối) | their slot | carried past their slot when the cap was full, up to 4 buổi (into the next day) | part 1: shown at their slot, never past the tối of their day |
| unslotted world cards | any | carried up to 4 buổi, across the day | part 1: by tối of their day |
| j68 optional (visits, «Kẻ hầu xin», «Thái hậu triệu», «Phụ tuyến»…) | the day | held up to 6 tuần | part 1: own day only; pacing inside the day unchanged (offHome 35/202 = j68 shows them at a later buổi of the same day) |
| jnf flip («Hoàng thượng lật thẻ bài») | end of tối | last (waits for an empty queue) | unchanged, now nothing of the old day after it |

## Tap-instruction scan (law 11) — `python3 dev/test/notice-tapword-scan.py`
origin/main 13 → this branch 10. Left for **part 2** (each needs the action inside the card):
jlost.js:59/118/124/134×2 + jcoopworld.js:740 + jdh2.js:159 («Tư trang › Việc › Đồ thất lạc» → a «Tra xét» button opening the lost-item case), jfamg.js:82 + jkcg.js:97 («Tư trang › Thư nhà» → «Đọc thư»), jveil.js:147 («Vào mục Tư trang để đeo» → «Đeo ngay», jveil vlWear).

## Tests
- dev/test/dresscode.test.js: 3 FAIL — the same 3 festival-gate FAILs on origin/main (pre-existing), nothing new.
- repro probe (scratch): above table. Page errors 0.
- Stills (looked at): CDN img/_review/notice-order/ — shot-755x1000-1card / -2pick, shot-1180x820-1card / -2pick (card in the morning with the two kit option cards; Y phục slot «hợp mùa Hạ» with 3 summer pieces; top bar «Y phục trái mùa · Kiều diễm»).
- Not rebuilt: root index.html / sw.js (coordinator rebuilds on land).

## Files
dev/build/jspread.js, j68.js, jdc.js, jwdinv.js, jtoil.js, jcover.js, jmoodknow.js, jpun.js; dev/test/notice-tapword-scan.py; dev/measure/spread_hist.js (+xday/offHome).

## r2 (RV-204 FAIL fix, on review/notice-order-rv204 34128dd8)
- BLOCKING fixed: «Thay bộ hợp mùa» only when she owns a robe / cloth of the season (dcSeasonOwn = the same pieces the «hợp mùa» slot lists). Owning none → the real road in the card: «Mua <áo>» = the eunuch buys the cheapest in-season robe of the highest phẩm ≤ hers in the court pool (dcSeasonBuyFit, wdPool + wdPrice), fx bạc −price, worn at once (wdWearEntry). Too little bạc → the option is locked by the kit (j3 poor → kitOffBac, button disabled with the reason). No in-season robe at all at her phẩm → locked «Thay bộ hợp mùa» with the reason (the cost itself already needs dcSeasonRoad). Same card builder for «Sang mùa mới».
- (a) «Tự chọn đồ» (picks by phẩm) is not offered inside the «hợp mùa» slot.
- (b) «Tốn không» on a free option: left to BAC-TON's lane.
- Checked in page: no robe of the season in the chest, bạc 500 → «Mua Áo lụa Hàng Châu vân thủy» Bạc −30 → worn, dcOffSeason false; bạc 0 → that option disabled; a summer robe in the chest → «Thay bộ hợp mùa». Stills CDN img/_review/notice-order/r2-755x1000-buy, r2-1180x820-buy.
- Built with dev/site/build_site.sh (index.html + sw.js committed).
- MAIN 205 rec (law 6b): a held j68 card of a person dropped at the end of its day leaves a trace — log + kit notice «<phẩm tên> tìm ngươi (<việc>) hôm trước, ngươi lỡ hẹn.» and her thiện cảm −BAL.e68miss.aff (2) toward the player (j68 evMissed). Checked in page: aff −2, notice line shown, held list emptied.
- Part 2 buttons never open an empty screen: «Tra xét / Đòi lại / Lén trả lại / Đối chiếu sổ» are only on cards of a live case (Việc › Đồ thất lạc lists it); «Xem thư nhà» only on a letter card (the Thư nhà tab holds that letter); «Đeo …» wears in place.
# Part 2 (review/notice-order2, stacked on part 1) — the other tap-instruction cards
ONE rule for the family (jinv): an option with `nav:"<sub-tab>"` opens Tư trang on that sub-tab after the card closes (`kinvGo`, clicks the kit tab button). `nav` is plain data, so the cards stay saveable (jqsave jqData: checked `jqSaveable` = true on a real loLose card).
| card | before | after |
|---|---|---|
| jlost «Đồ thất lạc» (lost, unknown cause) + jcoopworld copy | «Vào Tư trang › Việc › Đồ thất lạc để tra xét.» | «Tra xét» (nav viec) / «Để sau» |
| jlost «Đồ lạ trong rương» | «Vào Tư trang › Việc › Đồ thất lạc: đối chiếu sổ…» | «Đối chiếu sổ» (nav viec) / «Để sau» |
| jlost «Đồ thất lạc» (found at someone's palace) | «(Tư trang › Việc › Đồ thất lạc, hoặc thẻ người…)» | «Đòi lại» (nav viec) / «Để sau» |
| jlost «Đồ thất lạc» (reported to Cung Chính ti) | «…: Tư trang › Việc › Đồ thất lạc.» ×2 | «Lén trả lại» / «Tra xét» (nav viec) / «Để sau» |
| jdh2 ấn tín «Để sau» option text | «tra xét sau ở Tư trang › Việc › Đồ thất lạc» | «vụ thất lạc còn tra xét được sau» |
| jfamg / jkcg «Thư nhà» | row «Cất ở: Tư trang › Thư nhà» | row «Cất ở: Thư nhà» + «Xem thư nhà» (nav nha) / «Cất thư» |
| jveil «Tự tay kết mạng» | «Vào mục Tư trang để đeo.» | «Đeo <mạng>» (vlWear, no khắc — same as useItem) / «Cất vào rương» |
`python3 dev/test/notice-tapword-scan.py`: main 13 → part 1 10 → part 2 **0**.
Checked in the browser: «Tra xét» → Tư trang › Việc with the Đồ thất lạc case + its acts (Hỏi cung nhân, Báo Cung Chính ti, Đối chiếu sổ…); «Đeo» → S.vl worn. Stills CDN img/_review/notice-order/p2-*.
Not in this scan (help text, not fault notices; left as is unless sếp says): «chạm vào ngài trên sân khấu» person-location hints (jamove / jgift / jact), map lock help (j77), tutorial line (j2).

## r3 (RV-207 FAIL fix, on ff182059) — the loan road (law 2: poor → another road)
- THE ONE LOAN RULE opened to the robe slot for the season: `dcSeasonLenders` (close consort, thiện cảm ≥ thân as dcLenders; a free robe of this season ≤ her phẩm, BAL.dc.bor.max) + `dcSeasonBorrow` (dcBorrow moves the real piece, law 6c; worn at once, her own robe waits in her chest marked dcPrevY). Return: dcReturn now also scans the y slot («yslot»: her own robe back on, the loan home); heal clears a stale dcPrevY. Option «Mượn <áo> của <người>» tốn BAL.dc.bor.khac khắc, kèm the lender's goodwill (dcRelW −bor.use), kgt = lender (kit portrait); no lender → «Mượn áo hợp mùa» locked with the reason. Card when she owns none: «Mua <áo>» (bạc) · «Mượn …» (khắc + goodwill) · «Để sau» — three tiers.
- In page: borrowed → worn (bor), own robe in chest (dcPrevY), lender's chest without it; next tuần dcReturn → lender has it back, she wears her own robe again, no dcPrevY left.
- dev/test/dresscode-loan-scan.js: it called endTurn once per tuần and never answered the night choice, so from tuần 2 the day NEVER turned on LIVE either (LIVE b27055c1: 2 FAIL, 634 stale dcPrev; its «108 weeks» ran only because dcWeek fired on every held press = the NOTICE-ORDER bug). Now each tuần presses on like the bots (window.__bot during the presses, answer «Thôi», nfStep, ≤10 presses, a gate card left open waits aside); the law-1 check reads the fee dcWeek charges (apply may scale a fall in a long life). Result: **ALL PASS**, 256 loans (her 22 · she lends 56 · NPC↔NPC 178), 108 real tuần.
- Stills (looked at): CDN img/_review/notice-order/r3-755x1000-borrow / r3-1180x820-borrow (poor + no lender at her phẩm: Mua + Mượn both locked with reasons, Để sau), r3-*-borrow2 (Mượn open, Tốn 1 khắc). Note: the lender card shows the kit person avatar; for a consort she has not met (kr-unknown) the kit silhouette is pale on the light card (same as every person option to a stranger).
