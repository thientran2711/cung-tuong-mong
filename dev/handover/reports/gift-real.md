# GIFT-REAL — every gift the text tells is a real item in her chest (review/gift-real)

PRIORITY #1 CHECK: OD «rương / trâm / ân thưởng / real objects» → law 6c REAL OBJECTS (START_CORE ★ law 6, OD 18/11 ~16:20Z), ITEMS_EARNED.md (owner 11/14 19:30Z: every item obtained), ITEMS.md (S.inv = rương, bestow / TH / HH ban) | main be5d963e: bestow j8:382 + j20:22 (S.awards «Ân thưởng», already real: invAdd), jstip goodsGive + STIP_EV + story `gi` (res67 / end67), jitev §64 item-in-event engine (keep verb → S.inv), j68c j68cTrace (law-6c trace log `e68c().ob`, no item), j84:105 item names lower-case mid-sentence | review/*: no branch on gift / trâm / ân thưởng realness (git grep goodsGive|j68cTrace|GR_ over origin/review/*: none touching this) | claims: none.
KIT CHECK: reuses goodsGive (jstip) → kitReward «Hộp gấm» reveal, jitev kitItemTag / kitItemFx, kitItemInfo (jkrev) item card; no new frame, chip or style.
START_CTX ≈ 3 % (worker); this report is the handover if a successor is needed.

## Owner report (29/11 ~18:22Z, iPad landscape, LIVE be5d963e, «Đường Thanh Nhã» Tần 19 tuổi, năm thứ hai tháng Tư)
«Rồi thấy báo ông hoàng thượng tới tặng trâm, mà không thấy rương vật phẩm vậy»

## Her road (found, reproduced on LIVE)
`j68c-emp-033` (composed j68 event, family «Hoàng thượng»): «Hôm nay sinh nhật ngươi, Hoàng thượng bất ngờ ghé qua mang cây trâm vàng khắc phượng tự tay chọn…».
(The sister seed `j68c-emp-013` «chiếc trâm ngọc nhỏ» is the same fault.) The j68c engine (j68c.js j68cTrace) wrote the object ONLY into the law-6c
trace log («cây trâm vàng khắc phượng: trên tóc ngươi.» in the result line) — S.inv got nothing on any of the 4 options. jitev (§64) adds an item only
for an option whose name has a keep verb (nhận / cất / giữ …) AND only on the animated UI path; «Khoe với cả cung» / «Trả lời bằng bài thơ» never.
LIVE measurement (dev/test/gift-real.js --root LIVE): 247 choices over the comps whose gift object ends with her → **0** chest entries.

## Fix (dev/build/jgiftreal.js, assembled last; jstip.js; j8.js one line)
1. **Kinds** (GR_KIND): the noun of the gift → the existing item kind (trâm → Trâm ngọc bích's kind, vòng / chuỗi hạt → vòng, khăn, thư, mật thư, tranh,
   sách, lụa, gấm, áo lông, hương, nhân sâm, yến, hộp bánh → banhtrai, hộp trà → trahop, ngọc / nhẫn / hổ phù → tín vật …). A gift named differently
   from its kind becomes an IT entry **with the text's own name** (`gr_<slug>`, e.g. `gr_cay_tram_vang_khac_phuong` «Cây trâm vàng khắc phượng»):
   same wear slot / effect / price class / tastes as the kind (numbers still from BAL through the base item, law 4); its picture = the kind's
   painting (kitItemInfo + itemArt alias, no new art, law 18). One kind no table had: `thuocmo` «Bình thuốc mỡ» (Thuốc, Sức +5), told by
   jrd_cnv «ban cho ngươi một bình thuốc mỡ» and the consort's «hộp thuốc cao thơm».
   Not chest items (stay trace-log objects, law 6c, listed in the scan): food / drink eaten on the spot, flowers / plants, fish, cats, lanterns,
   toys left on a bed, rice / charcoal / ice, papers handled for someone else, things lent / «chờ trả», things that go back.
2. **j68c comps**: for each stance, the stance's trace (or the object's) decides: last clause after «rồi», «A hoặc B» → every place hers or nobody's
   → hers; mixed → the option's own verb (keep → hers). If hers → `goodsGive(S, key, {from: giver kind, who: giver name})` at the choice, on every
   path (UI, bot, quiet), the result line ends «<Món> đã cất vào rương.»; jitev shows and flies THAT item (no second copy). A stance that sends it
   away (dâng lại / trả / chia / nộp …) gives nothing. 48 of the 105 candidate objects are chest gifts (table below).
3. **ARC67 stories / roads / rare endings** (GR_ARC, 25 rows → 45 texts): the missing `gi` added (đôi vòng ngọc of Hoàng hậu, chuỗi hạt trầm of Thái hậu,
   trâm đông châu, cung sừng của tiên đế, ngọc bội «Nhất thiên», bộ diêu «Hải đường xuân thụy», thúng tơ + hai tấm lụa, hộp yến, khay tơ, cuốn Nữ giới,
   chùm chìa khóa, lệnh bài mới …). Re-applied after start and before a story choice / ending (composed roads are built per life).
   **jstip fix**: an option's `gi` was given even when the option FAILED (its rf line tells the failure) → now only on success; a row may name its
   giver (`gw`, e.g. «Tiệm lụa ngoài cung», «Lưu ma ma»).
4. **E68 hand events**: «Hoàng thượng ban cho ngươi một con vẹt…» (empGiftOdd #0) → a real pet (jpet petTake «Vẹt ngũ sắc», same as every pet ban);
   j72 «Đổi ơn: trâm của Thái hậu» accept → «Trâm phượng Thái hậu ban» in the chest; origin «ch» intro «Thái hậu gửi ra một cây trâm ngọc» → that
   trâm is in her chest when she enters.
5. **Notices** say where it went: Thánh thượng ban thưởng / Ngự tứ card (bestow, outermost wrapper: every item the bestowal added, j8 + j92 garment
   + shelf + veil), Thái hậu ban card (j8), every story / goods gift line (jstip): «… đã cất vào rương.»
NPCs (law 1): the comp / story texts fixed here are her scenes; the NPC ban thưởng already runs the same functions (bestow(p), Thái hậu ban for p,
goodsGive(p), petAdd(p)) — unchanged. Old saves: only new IT keys (gr_*, thuocmo) and one flag (S.grOi) are added; nothing stored changes.

## Test — dev/test/gift-real.js (scan + play, exit 1 on FAIL)
`node dev/test/gift-real.js` (after build_site.sh) → see the result block below. `--root <LIVE build>` gives the BEFORE column.
