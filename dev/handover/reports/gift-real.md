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

Result on this branch (rebased on origin/main c019fcef, built): `PASS` — 249 choices played, every check ok:
2a her road j68c-emp-033: every option (Nhận và cài ngay · Khoe với cả cung · Trả lời bằng bài thơ · + bạc twins) → exactly one «Cây trâm vàng khắc phượng»
in the chest + «Cây trâm vàng khắc phượng đã cất vào rương.»; 2b every j68c gift comp × option: chest entries = what the trace says (never 2);
2c ARC67: 85 gift texts — 45 with an item, 40 not an object (each with its reason), 0 uncovered, every GR_ARC row used; 2d E68: 0 uncovered, vẹt → pet;
2e bestow / Thái hậu ban cards say «đã cất vào rương»; 2f 46 gr_* items, name = text, kind's picture (2 «đôi bình» pieces share the existing art gap of
the Đa Bảo Các décor kind binhsu: no item painting yet — pre-existing, for the art foreman; item-events-scan lists these 4 rows as «no picture»).
Regression: dev/test/j68c-play.js ALL PASS (9 comps, 460 built); dev/test/item-events-scan.js: rows 10971, with item 974 → 998, gaps 102 → 106
(the 4 new = the binhsu art gap above, nothing else changed). 0 page errors.

## Before / after (law 11)
### A. j68c comps — every choice played on the real path (BEFORE = LIVE be5d963e, AFTER = this branch)
Summary: 104 choices of 27 gift comps played · gift in chest BEFORE 0 · AFTER 69 · AFTER matches the text 104/104.
(* the option text names a person cast at random, so the LIVE run had the same option under another name; LIVE put NO entry in the chest on any of its 247 choices.)


| comp | gift (text) | option | text: stays with her | BEFORE: in chest | AFTER: in chest |
|---|---|---|---|---|---|
| j68c-day-046 | hộp bánh đậu xanh | Quỳ tạ ơn, trình lễ lại | no | 0 | 0 |
| j68c-day-046 | hộp bánh đậu xanh | Chia cho cung nhân cùng hưởng ân | no | 0 | 0 |
| j68c-day-046 | hộp bánh đậu xanh | Cất giữ như vật quý | yes | 0 | 1 |
| j68c-day-046 | hộp bánh đậu xanh | Quỳ tạ ơn, trình lễ lại, không dùng bạc | no | 0 | 0 |
| j68c-visit-005 | hộp hương trầm vùng xa | Hỏi chuyện đất nước Sứ thần Tần Thúc Hành nhân tiện nhận | yes | 0* | 1 |
| j68c-visit-005 | hộp hương trầm vùng xa | Nhận và báo lại Nội vụ phủ | no | 0 | 0 |
| j68c-visit-005 | hộp hương trầm vùng xa | Nhận, giữ lại dùng riêng | yes | 0 | 1 |
| j68c-visit-005 | hộp hương trầm vùng xa | Hỏi chuyện đất nước Sứ thần Tần Thúc Hành nhân tiện nhận, không dùng bạc | yes | 0* | 1 |
| j68c-visit-005 | hộp hương trầm vùng xa | Nhận và báo lại Nội vụ phủ, không dùng bạc | no | 0 | 0 |
| j68c-visit-010 | phong thư kín dấu son | Không nhận, hẹn qua đường chính thức | no | 0 | 0 |
| j68c-visit-010 | phong thư kín dấu son | Nhận, giấu kín, dặn Thải Hà đừng nói | yes | 0* | 1 |
| j68c-visit-010 | phong thư kín dấu son | Nhận thư, đọc ngay trong phòng | yes | 0 | 1 |
| j68c-visit-013 | gói bánh quế hoa | Mời ngồi, chỉ rõ các lệ trong cung | yes | 0 | 1 |
| j68c-visit-013 | gói bánh quế hoa | Dặn nàng cẩn thận lời ăn tiếng nói | no | 0 | 0 |
| j68c-visit-013 | gói bánh quế hoa | Nhận lễ, tiễn nhẹ, hẹn sau | yes | 0 | 1 |
| j68c-visit-013 | gói bánh quế hoa | Pha Trà Quân Sơn ngân châm mời khách | no (extra option) | 0 | 0 |
| j68c-visit-019 | bức chân dung vẽ lụa | Nhận ngồi mẫu cả buổi | no | 0 | 0 |
| j68c-visit-019 | bức chân dung vẽ lụa | Dặn họa sư vẽ nét hiền hậu hơn | no | 0 | 0 |
| j68c-visit-019 | bức chân dung vẽ lụa | Xin tặng riêng một bức nhỏ | yes | 0 | 1 |
| j68c-visit-019 | bức chân dung vẽ lụa | Xin tặng riêng một bức nhỏ, không dùng bạc | yes | 0 | 1 |
| j68c-visit-055 | hộp bánh đậu ngự thiện | Ăn tại chỗ, ca ngợi tay nghề | yes | 0 | 1 |
| j68c-visit-055 | hộp bánh đậu ngự thiện | Cất giữ như vật quý | yes | 0 | 1 |
| j68c-visit-055 | hộp bánh đậu ngự thiện | Chia cho vài cung bên cạnh | no | 0 | 0 |
| j68c-serv-005 | chiếc khăn lụa thêu sen | Nhận, kín đáo hỏi ai thêu | yes | 0 | 1 |
| j68c-serv-005 | chiếc khăn lụa thêu sen | Trả lại, bảo nàng giữ làm kỷ niệm | yes | 0 | 1 |
| j68c-serv-005 | chiếc khăn lụa thêu sen | Nhận và khen tay khéo của nàng | yes | 0 | 1 |
| j68c-serv-005 | chiếc khăn lụa thêu sen | Nhận và khen tay khéo của nàng, không dùng bạc | yes | 0 | 1 |
| j68c-serv-022 | khăn lau mồ hôi | Đưa nàng lên cung nữ thân cận | yes | 0 | 1 |
| j68c-serv-022 | khăn lau mồ hôi | Kể công nàng với Thái hậu | yes | 0 | 1 |
| j68c-serv-022 | khăn lau mồ hôi | Cầm tay nàng cảm tạ, thưởng bằng lời | yes | 0 | 1 |
| j68c-serv-022 | khăn lau mồ hôi | Kể công nàng với Thái hậu, không dùng bạc | yes | 0 | 1 |
| j68c-serv-034 | cuộn thẻ tre ghi lời | Nhờ Thải Hà đứng cạnh ngươi hầu cuộc hỏi | yes | 0* | 1 |
| j68c-serv-034 | cuộn thẻ tre ghi lời | Nghe kế, làm đúng từng bước | yes | 0 | 1 |
| j68c-serv-034 | cuộn thẻ tre ghi lời | Từ chối kế, nói thẳng sự thật | yes | 0 | 1 |
| j68c-serv-034 | cuộn thẻ tre ghi lời | Nghe kế, làm đúng từng bước, không dùng bạc | yes | 0 | 1 |
| j68c-serv-038 | chiếc trâm đồng cũ | Từ chối, nói nàng sẽ khỏi | no | 0 | 0 |
| j68c-serv-038 | chiếc trâm đồng cũ | Hứa mang trâm về quê nàng | no | 0 | 0 |
| j68c-serv-038 | chiếc trâm đồng cũ | Nhận trâm, hứa chăm sóc đến cùng | yes | 0 | 1 |
| j68c-serv-038 | chiếc trâm đồng cũ | Hứa mang trâm về quê nàng, không dùng bạc | no | 0 | 0 |
| j68c-serv-038 | chiếc trâm đồng cũ | Nhận trâm, hứa chăm sóc đến cùng, không dùng bạc | yes | 0 | 1 |
| j68c-serv-042 | tập sổ tay ghi chép | Từ chối, trả Tịch Lam về cung Liễu Kinh Hồng | no | 0* | 0 |
| j68c-serv-042 | tập sổ tay ghi chép | Dâng sổ lên Hoàng hậu | no | 0 | 0 |
| j68c-serv-042 | tập sổ tay ghi chép | Nhận Tịch Lam, giữ sổ làm bằng chứng | yes | 0* | 1 |
| j68c-emp-008 | bức mật thư tố cáo | Quỳ thưa, xin ngài tra rõ | yes | 0* | 1 |
| j68c-emp-008 | bức mật thư tố cáo | Khóc kể oan ức | yes | 0* | 1 |
| j68c-emp-008 | bức mật thư tố cáo | Chỉ vào nét chữ, nói rõ ai viết | yes | 0* | 1 |
| j68c-emp-013 | chiếc trâm ngọc nhỏ | Khen ngọc đẹp, hỏi ngài mua ở đâu | yes | 0 | 1 |
| j68c-emp-013 | chiếc trâm ngọc nhỏ | Cất vào hộp, giữ làm kỷ niệm | yes | 0 | 1 |
| j68c-emp-013 | chiếc trâm ngọc nhỏ | Cài ngay lên tóc | yes | 0 | 1 |
| j68c-emp-013 | chiếc trâm ngọc nhỏ | Cài ngay lên tóc, không dùng bạc | yes | 0 | 1 |
| j68c-emp-033 | cây trâm vàng khắc phượng | Nhận và cài ngay | yes | 0 | 1 |
| j68c-emp-033 | cây trâm vàng khắc phượng | Khoe với cả cung | yes | 0 | 1 |
| j68c-emp-033 | cây trâm vàng khắc phượng | Trả lời bằng bài thơ tự làm | yes | 0 | 1 |
| j68c-emp-033 | cây trâm vàng khắc phượng | Nhận và cài ngay, không dùng bạc | yes | 0 | 1 |
| j68c-emp-038 | bức tranh lụa tặng kèm lời mỉa | Giận dỗi, tránh mặt ngài | yes | 0* | 1 |
| j68c-emp-038 | bức tranh lụa tặng kèm lời mỉa | Đón tiếp bình thường như chưa có chuyện | yes | 0* | 1 |
| j68c-emp-038 | bức tranh lụa tặng kèm lời mỉa | Hỏi nhẹ vì sao lâu không ghé | yes | 0* | 1 |
| j68c-emp-044 | mảnh ngọc hổ phù | Nhận lời, giấu kín | yes | 0 | 1 |
| j68c-emp-044 | mảnh ngọc hổ phù | Chia sẻ cho cha ngươi hay | yes | 0 | 1 |
| j68c-emp-044 | mảnh ngọc hổ phù | Xin ngài đừng giao, sợ nặng gánh | yes | 0 | 1 |
| j68c-emp-056 | hộp bánh an ủi | Nhận hộp, cảm tạ lễ độ | yes | 0 | 1 |
| j68c-emp-056 | hộp bánh an ủi | Giữ im, đóng cửa sớm | yes | 0 | 1 |
| j68c-emp-056 | hộp bánh an ủi | Gửi lại một món quà đáp lễ | yes | 0 | 1 |
| j68c-emp-056 | hộp bánh an ủi | Gửi lại một món quà đáp lễ, không dùng bạc | yes | 0 | 1 |
| j68c-court-007 | nhân sâm núi | Nhường cho bề trên | no | 0 | 0 |
| j68c-court-007 | nhân sâm núi | Nhận phần đã có tên | yes | 0 | 1 |
| j68c-court-007 | nhân sâm núi | Xin Trương Hoài Nhân chia đôi hai bên | no | 0* | 0 |
| j68c-court-009 | bức thêu chim trĩ mẫu | Xin thợ chia việc cho vài cung | no | 0 | 0 |
| j68c-court-009 | bức thêu chim trĩ mẫu | Xin nhận người thợ về cung mình | yes | 0 | 1 |
| j68c-court-009 | bức thêu chim trĩ mẫu | Nhường cho cung đang cần hơn | no | 0 | 0 |
| j68c-court-009 | bức thêu chim trĩ mẫu | Xin thợ chia việc cho vài cung, không dùng bạc | no | 0 | 0 |
| j68c-court-009 | bức thêu chim trĩ mẫu | Xin nhận người thợ về cung mình, không dùng bạc | yes | 0 | 1 |
| j68c-court-010 | hộp trà búp đầu xuân | Dâng nguyên hộp cho Hoàng thượng | no | 0 | 0 |
| j68c-court-010 | hộp trà búp đầu xuân | Từ chối, nói cứ phát đúng thứ bậc | no | 0 | 0 |
| j68c-court-010 | hộp trà búp đầu xuân | Nếm trước, khen đúng chỗ | yes | 0 | 1 |
| j68c-court-010 | hộp trà búp đầu xuân | Dâng nguyên hộp cho Hoàng thượng, không dùng bạc | no | 0 | 0 |
| j68c-court-019 | chuỗi hạt bồ đề cũ | Quỳ nhận, nói sẽ giữ gìn | yes | 0 | 1 |
| j68c-court-019 | chuỗi hạt bồ đề cũ | Xin Thái hậu cho chép kinh thờ chung | no | 0 | 0 |
| j68c-court-019 | chuỗi hạt bồ đề cũ | Từ chối khéo vì sợ không xứng | no | 0 | 0 |
| j68c-court-019 | chuỗi hạt bồ đề cũ | Xin Thái hậu cho chép kinh thờ chung, không dùng bạc | no | 0 | 0 |
| j68c-court-024 | hộp ngọc khắc hoa sen | Mở xem trước, rồi báo đúng sự thật | yes | 0 | 1 |
| j68c-court-024 | hộp ngọc khắc hoa sen | Nộp Nội vụ phủ đúng lệ | yes | 0 | 1 |
| j68c-court-024 | hộp ngọc khắc hoa sen | Xin giữ làm kỷ vật cung | yes | 0 | 1 |
| j68c-court-024 | hộp ngọc khắc hoa sen | Nộp Nội vụ phủ đúng lệ, không dùng bạc | yes | 0 | 1 |
| j68c-court-028 | viên ngọc bích nguyên khối | Xin đúc thành trâm cài đeo ra yến | yes | 0 | 1 |
| j68c-court-028 | viên ngọc bích nguyên khối | Dâng lại cho bề trên làm lễ | no | 0 | 0 |
| j68c-court-028 | viên ngọc bích nguyên khối | Cất làm vật trấn cung | yes | 0 | 1 |
| j68c-court-028 | viên ngọc bích nguyên khối | Xin đúc thành trâm cài đeo ra yến, không dùng bạc | yes | 0 | 1 |
| j68c-court-028 | viên ngọc bích nguyên khối | Dâng lại cho bề trên làm lễ, không dùng bạc | no | 0 | 0 |
| j68c-court-035 | quyển cổ thư chép tay | Nhường cho cung hay đọc hơn | no | 0 | 0 |
| j68c-court-035 | quyển cổ thư chép tay | Nhận mượn và hứa giữ gìn | no | 0 | 0 |
| j68c-court-035 | quyển cổ thư chép tay | Mượn rồi chép lại một bản | yes | 0 | 1 |
| j68c-court-035 | quyển cổ thư chép tay | Nhận mượn và hứa giữ gìn, không dùng bạc | no | 0 | 0 |
| j68c-court-040 | sổ thuốc gia truyền | Xin ông ở lại thêm một mùa | no | 0 | 0 |
| j68c-court-040 | sổ thuốc gia truyền | Chọn người kế nghiệp xứng đáng cho ông | no | 0 | 0 |
| j68c-court-040 | sổ thuốc gia truyền | Tiễn ông, nhận sổ thuốc giữ hộ | yes | 0 | 1 |
| j68c-court-040 | sổ thuốc gia truyền | Tiễn ông, nhận sổ thuốc giữ hộ, không dùng bạc | yes | 0 | 1 |
| j68c-court-041 | hộp bánh hoa quế ngự ban | Gửi nửa sang cung bên lấy lòng | yes | 0 | 1 |
| j68c-court-041 | hộp bánh hoa quế ngự ban | Giữ bí mật, ăn lén một mình | yes | 0 | 1 |
| j68c-court-041 | hộp bánh hoa quế ngự ban | Chia cho cung nhân cùng thưởng | no | 0 | 0 |
| j68c-court-041 | hộp bánh hoa quế ngự ban | Gửi nửa sang cung bên lấy lòng, không dùng bạc | yes | 0 | 1 |
| j68c-court-043 | bức thư niêm sáp xám | Mở ngay xem, đọc cho rõ | yes | 0 | 1 |
| j68c-court-043 | bức thư niêm sáp xám | Nộp thư cho Nội vụ phủ trước | yes | 0 | 1 |
| j68c-court-043 | bức thư niêm sáp xám | Nhờ Đường Hưng Nghĩa đọc cùng làm chứng | yes | 0* | 1 |

### B. classification of all 105 j68c objects that reach her (not hers, trace names her) — kind → chest, NOT → stays a trace-log object

| comp | object | kind | stance → chest (+) / not (−) |
|---|---|---|---|
| j68c-day-007 | bánh hoa quế | NOT | - |
| j68c-day-020 | hộp gỗ trầm khóa nhỏ | NOT | - |
| j68c-day-032 | bình trà sen tuyết | NOT | - |
| j68c-day-034 | lá thư nhà viết dở | thu | - |
| j68c-day-046 | hộp bánh đậu xanh | banhtrai | ta- chia- giu+ |
| j68c-day-058 | mẻ bánh nướng nhân đậu | NOT | - |
| j68c-visit-001 | hộp trà long tĩnh | trahop | tu- hoi- nhan+ |
| j68c-visit-002 | bát cháo gà hầm nhân sâm | NOT | - |
| j68c-visit-005 | hộp hương trầm vùng xa | huongtram | hoi+ nhan- giu+ |
| j68c-visit-010 | phong thư kín dấu son | matthu | tu- kin+ nhan+ |
| j68c-visit-013 | gói bánh quế hoa | banhtrai | day+ khuyen- mot+ |
| j68c-visit-019 | bức chân dung vẽ lụa | tranhco | nhan- goi- xin+ |
| j68c-visit-026 | bó hương chùa cầu duyên | huongtram | dua- tra- nhan+ |
| j68c-visit-033 | chậu lan hồ điệp | NOT | - |
| j68c-visit-038 | hộp trâm ngọc bích | tramngoc | nhan+ tra- kiem+ |
| j68c-visit-047 | hộp thuốc cao thơm | thuocmo | tra- cho+ nhan+ |
| j68c-visit-050 | bó vải gấm nhiều màu | gamto | - |
| j68c-visit-055 | hộp bánh đậu ngự thiện | banhtrai | an+ giu+ chia- |
| j68c-visit-060 | lồng đèn cá chép | NOT | - |
| j68c-serv-005 | chiếc khăn lụa thêu sen | khantay | em+ tra+ nhan+ |
| j68c-serv-007 | chén lê hầm đường phèn | NOT | - |
| j68c-serv-008 | tấm áo choàng thêu | aolong | khen+ giu+ chia+ |
| j68c-serv-010 | hình nhân gỗ buộc chỉ đỏ | NOT | - |
| j68c-serv-015 | bát mì trường thọ | NOT | - |
| j68c-serv-017 | cuộn lụa thưởng | luahang | chia+ dun+ gui+ |
| j68c-serv-018 | gói cơm nếp | NOT | - |
| j68c-serv-020 | chiếc đèn lồng cũ của cung | NOT | - |
| j68c-serv-022 | khăn lau mồ hôi | khantay | nang+ khen+ cam+ |
| j68c-serv-025 | bình hoa men lam | NOT | - |
| j68c-serv-027 | tờ hộ tịch cũ | NOT | - |
| j68c-serv-030 | gói mứt gừng quê | banhtrai | hoi+ chia+ an+ |
| j68c-serv-031 | mảnh giấy nhàu | giaymat | tra- gu+ bao- |
| j68c-serv-033 | giỏ mây đan | NOT | - |
| j68c-serv-034 | cuộn thẻ tre ghi lời | sachchep | nho+ nghe+ tu+ |
| j68c-serv-035 | con thỏ vải nhồi bông | NOT | - |
| j68c-serv-036 | giấy điều chuyển nô tì | NOT | - |
| j68c-serv-037 | bát canh măng | NOT | - |
| j68c-serv-038 | chiếc trâm đồng cũ | tramngoc | tha- gui- nhan+ |
| j68c-serv-042 | tập sổ tay ghi chép | sachchep | tu- tau- nhan+ |
| j68c-serv-044 | mảnh áo rách | NOT | - |
| j68c-serv-045 | cành mai nở sớm | NOT | - |
| j68c-serv-055 | nồi canh xương hầm | NOT | - |
| j68c-serv-057 | gói quà thêu tay | NOT | - |
| j68c-emp-007 | áo choàng long văn | aolong | - |
| j68c-emp-008 | bức mật thư tố cáo | matthu | tha+ khoc+ phan+ |
| j68c-emp-013 | chiếc trâm ngọc nhỏ | tramngoc | kheo+ cat+ cai+ |
| j68c-emp-022 | xe hoa đào | NOT | - |
| j68c-emp-031 | bức thư gièm pha | thu | bien+ khoc+ hoi+ |
| j68c-emp-033 | cây trâm vàng khắc phượng | tramngoc | nhan+ khoe+ tra+ |
| j68c-emp-037 | nhành hoa dại | NOT | - |
| j68c-emp-038 | bức tranh lụa tặng kèm lời mỉa | tranhco | gian+ don+ hoi+ |
| j68c-emp-044 | mảnh ngọc hổ phù | tinvat | nhan+ chia+ tu+ |
| j68c-emp-048 | giỏ hoa nhỏ | NOT | - |
| j68c-emp-056 | hộp bánh an ủi | banhtrai | nhan+ lanh+ tra+ |
| j68c-sea-005 | gói giấy vàng mã và nén hương | NOT | - |
| j68c-sea-006 | mèo tam thể | NOT | - |
| j68c-sea-007 | cá chép đỏ | NOT | - |
| j68c-sea-009 | sào dính bắt ve | NOT | - |
| j68c-sea-010 | băng khối hầm trữ | NOT | - |
| j68c-sea-016 | chậu cúc ngọc bích | NOT | - |
| j68c-sea-018 | áo bông mới may | NOT | - |
| j68c-sea-019 | trâm bạc khảm ngọc | tramngoc | - |
| j68c-sea-021 | sọt than hồng | NOT | - |
| j68c-sea-022 | đôi giày trượt bằng sừng | NOT | - |
| j68c-sea-028 | đèn lồng giấy dầu | NOT | - |
| j68c-sea-030 | dù giấy dầu | NOT | - |
| j68c-sea-031 | giỏ măng tre | NOT | - |
| j68c-sea-032 | hộp bánh thuốc táo đỏ | banhtrai | - |
| j68c-sea-033 | mâm mận chín ngâm giếng | NOT | - |
| j68c-sea-035 | hòm gỗ đựng sổ sách | sachchep | - |
| j68c-sea-036 | hoa đăng giấy hồng | NOT | - |
| j68c-sea-037 | thang thuốc bổ mùa đông | NOT | - |
| j68c-sea-044 | bó ngải xông | NOT | - |
| j68c-court-002 | phần gạo và muối của cung | NOT | - |
| j68c-court-005 | súc gấm ngũ sắc | gamto | - |
| j68c-court-006 | cuộn giấy kinh Thái hậu ban | NOT | - |
| j68c-court-007 | nhân sâm núi | nhansam | nhuong- nhan+ chia- |
| j68c-court-009 | bức thêu chim trĩ mẫu | tranhco | chia- nhan+ nhuong- |
| j68c-court-010 | hộp trà búp đầu xuân | trahop | dang- tu- nem+ |
| j68c-court-013 | gói thuốc hạ sốt | NOT | - |
| j68c-court-014 | đơn thuốc viết tay | NOT | - |
| j68c-court-018 | danh sách ba thầy đồ | NOT | - |
| j68c-court-019 | chuỗi hạt bồ đề cũ | vongngoc | nhan+ chia- tu- |
| j68c-court-023 | bao lụa đỏ đựng bạc lẻ | luahang | - |
| j68c-court-024 | hộp ngọc khắc hoa sen | tinvat | mo+ nop+ giu+ |
| j68c-court-025 | bọc thư báo tang | NOT | - |
| j68c-court-026 | hộp châu bảo thất lạc | NOT | - |
| j68c-court-027 | thang thuốc dưỡng khí | NOT | - |
| j68c-court-028 | viên ngọc bích nguyên khối | tinvat | danh+ dang- cat+ |
| j68c-court-032 | bao gạo tẻ thượng hạng | NOT | - |
| j68c-court-035 | quyển cổ thư chép tay | sachchep | nhuong- nhan- chep+ |
| j68c-court-037 | thang thuốc dưỡng nhan | NOT | - |
| j68c-court-040 | sổ thuốc gia truyền | sachchep | giu- gui- cho+ |
| j68c-court-041 | hộp bánh hoa quế ngự ban | banhtrai | goi+ giu+ chia- |
| j68c-court-043 | bức thư niêm sáp xám | matthu | mo+ nop+ cho+ |
| j68c-kid-001 | bình sứ men lam | NOT | - |
| j68c-kid-009 | con thỏ vải cũ | NOT | - |
| j68c-kid-016 | chuỗi ngọc đeo cổ | vongngoc | cuoi- nhac- thao+ |
| j68c-kid-017 | cặp cá vàng | NOT | - |
| j68c-kid-022 | kiếm gỗ sơn đỏ | NOT | - |
| j68c-kid-024 | lọ kẹo mạch nha | NOT | - |
| j68c-kid-032 | tranh chim hạc bé vẽ | tranhco | treo+ gui- day- |
| j68c-kid-035 | gối nhỏ thêu sư tử | demgam | cho+ lo+ chan- |
| j68c-kid-037 | vòng ngọc xanh nhỏ | vongngoc | - |
| j68c-rumor-001 | gói giấy dầu buộc dây | NOT | - |

### C. ARC67 story / road / rare-ending gift texts and E68 hand events (AFTER; status gi = an item goes in the chest)

| ARC67 | where | status | text |
|---|---|---|---|
| tt_mat | b s2 | gi ["gr_doi_vong_ngoc"] | Hoàng hậu {hh} bỗng ban cho ngươi một đôi vòng ngọc, còn mời ngươi ngồi gần trong yến. Cả cung lạ lùng. |
| dtq_bien | e r97 | not: a title / an honour (title system), not an object | Tin thắng trận về kinh cùng một tấm bia: tướng sĩ Nhạn Môn khắc tên ngươi bên tên cha, vì những tấm áo rét và thuốc men ngươi gửi ra ải. Hoà |
| cn_chu | e r97 | gi ["tramngoc"] | Chén trà năm xưa nay ngươi pha, {v} nhận lấy bằng hai tay rồi quỳ xuống: “Thuở ấy ta đối đãi muội chẳng ra gì.” Hoàng thượng biết chuyện, kh |
| nc_gian | e win | not: a title / an honour (title system), not an object | Hai nước giảng hòa nhờ ngươi. Hoàng thượng ban cho ngươi tước hiệu riêng, Thái hậu thôi coi ngươi là người ngoài. |
| nc_tuc | e r97 | gi ["gr_tram_dong_chau"] | Điệu múa dứt, Thái hậu tự tay cài lên tóc ngươi cây trâm đông châu của chính bà: “Ai gia sống đến tuổi này mới biết, người ngoài là người ch |
| ch_co | b s2 | not: a person (a servant), not an object | Thái hậu ban cho ngươi một ma ma, nói là để dạy lễ. Ai cũng biết bà ta báo hết về Đức Thọ cung. |
| cnv_chu | o c1[0] | gi "tramngoc" | {mis} thưởng ngươi một chiếc trâm. |
| cnv_ma | e r97 | gi ["gr_chum_chia_khoa_kho"] | Lưu ma ma trao cho ngươi chùm chìa khóa đã đeo bên hông bà bốn mươi năm: “Kho này, sổ này, người này, từ nay là của con.” Ngươi thành chưởng |
| s_su | b s2 | gi "guong" | Sứ thần tặng ngươi một chiếc gương soi rõ từng sợi tóc. |
| tt_oan_7 | o c2[2] | gi ["yensao"] | Hoàng hậu thưởng ngươi một hộp yến. |
| tt_mat_7 | o t2[1] | gi ["gr_khay_to_ngu_ban"] | Hoàng thượng cười, ban ngươi một khay tơ. |
| dtq_binh_8 | o c3[1] | gi ["banhtrai"] | Thái hậu cười, ban ngươi đĩa bánh. |
| muoi_doi_8 | o c1[0] | gi ["gr_chuoi_trang_hat"] | Thái hậu gật đầu, ban cho ngươi một chuỗi tràng hạt. |
| muoi_doi_11 | e r97 | not: a title / an honour (title system), not an object | Hoàng thượng tự tay viết hai chữ ‘Thục đức’ ban cho ngươi, sai khắc lên đầu tấm bia ở bến Giang Khẩu, dưới đó là tên mấy trăm người dân đã c |
| nc_su_11 | e r97 | not: a title / an honour (title system), not an object | Lá thư ngươi viết đi cùng quốc thư, dưới có ấn Đại Hy. Mùa xuân năm sau, sứ đoàn mang sang hai đạo sắc: một của cha ngươi phong ngươi làm cô |
| nc_tuc_7 | b c1 | not: her own thing from home (backstory), not a new gift | Trên bàn thờ có một tượng thần nhỏ bằng gỗ, {mh} trao cho ngươi ngày lên kiệu hoa. Người không biết thì nhìn nó như một con quỷ. |
| bd_hoa_11 | e r97 | not: a title / an honour (title system), not an object | Lá thư ngươi viết đi cùng quốc thư, dưới có ấn Đại Hy. Mùa xuân năm sau, sứ đoàn mang sang hai đạo sắc: một của cha ngươi phong ngươi làm cô |
| bd_tuc_7 | b c1 | not: her own thing from home (backstory), not a new gift | Trên bàn thờ có một tượng thần nhỏ bằng gỗ, {mh} trao cho ngươi ngày lên kiệu hoa. Người không biết thì nhìn nó như một con quỷ. |
| bd_san | e r97 | gi ["gr_nhan_ngoc_cai_cung"] | Ngươi không bắn con thú, mà ngẩng lên. Một mũi tên xuyên cả đôi nhạn đang bay ngang trời; chúng rơi xuống trước móng ngự mã, con thú hoảng q |
| bd_san_9 | e win | gi ["gr_cung_sung_cua_tien_de"] | Hoàng thượng ban cho ngươi cây cung sừng của tiên đế. Từ nay, hội bắn nào cũng có ghế của ngươi. |
| bd_san_11 | b t1 | not: lent for the hunt (handed back), the end «cung sừng của tiên đế» is the gift | Trước khi vào rừng, Hoàng thượng trao cho ngươi cây cung sừng của mình: “Nàng giữ, trẫm cưỡi cho nhẹ.” |
| bd_soi | e r97 | gi ["gr_nhan_an_khac_doi_canh"] | Ngươi theo sứ đoàn sang tây, mang thang thuốc của Thái y viện và chiếc khăn gấm của {mh}. Đêm thứ ba ở kim điện, {pv} mở mắt, gọi tên ngươi  |
| bd_tuyet | e r97 | gi ["gr_ao_ho_cuu_trang"] | Ngươi khoác tấm khăn gấm {mh} dệt cho ngày xuất giá, ngồi trên xe đầu của đoàn lương. Đến cửa ải, A La Hám quỳ xuống cát, và cả đoàn người q |
| bd_hen | e r97 | gi ["ngocboi"] | Trước mặt sứ đoàn, ngươi kể với Hoàng thượng chuyện lời thề trước lửa thánh năm ấy. Ngài lặng nghe, rồi sai thắp một ngọn đèn trước điện: “L |
| pt_su | e r97 | gi ["gr_ngoc_boi_nhat_thien"] | Ngươi xin bút, viết ngay dưới quốc thư một dòng: “Mặt trời mọc ở đông, lặn ở tây, mà trời thì chỉ có một.” Hoàng thượng đọc, bật cười, sai H |
| pt_su_11 | e r97 | gi ["gr_bo_dieu_hai_duong_xuan_thuy"] | Trăng lên trên bến Minh Châu. Ngươi đọc to bài thơ Trọng Lữ viết đêm trước: “Ngẩng nhìn trời biển rộng, trăng ấy là trăng mọc trên núi Tam L |
| pt_dang_6 | b s1 | not: an order, not a gift | ()=>(rdEnd(4)==="win"?"Thủy quân Minh Châu đã sửa xong thuyền theo lệnh ngài ban từ trước.":"Thủy quân Minh Châu vừa sửa xong mấy chiến thuy |
| td_tha_8 | e win | not: evidence papers (proof count), not a chest item | Thư hứa, văn tự, và số bạc ông giao trong đêm hết hạn: {foed} tự tay đưa cho ngươi đủ chứng để thấy ông biết mình có tội. Mộ cha mẹ ngươi đã |
| ch_co_9 | b s1 | gi ["gr_chuoi_hat_tram"] | Thái hậu ban cho ngươi một chuỗi hạt trầm của bà, khen việc gói vải đã xong. Rồi bà hỏi: “Con có dám thề trọn đời nghe ai gia?” |
| ch_benh_5 | o t1[0] | not: food, eaten on the spot | Thái hậu uống, rồi đưa cho ngươi miếng mứt. |
| ch_bi_11 | o s1[2] | gi ["gr_doi_binh_ngoc"] | Thái hậu ban cho cung ngươi một đôi bình ngọc từ kho riêng. |
| thd_sach_11 | o t1[2] | not: a house outside the palace (property), not a chest item | Ngài ban một nếp nhà gần Quốc Tử giám. |
| thd_hoc_11 | e win | not: a title / an honour (title system), not an object | Hoàng thượng ban cho ngươi chữ “Hiền sư”. Các mẹ, kể cả {v}, gửi lễ tạ. Bọn trẻ lớn lên, đứa nào cũng nhớ tên thầy đầu tiên của mình. Ở quê, |
| cnv_chu_11 | e r97 | not: a gift to her mistress (NPC), not to her | Người mẹ ở Tây cung bế con quỳ trong Ngự thư phòng: “Nếu không có nàng ấy, đứa trẻ này đã không được sinh ra.” Hoàng thượng lặng đi rất lâu. |
| cnv_mat_5 | o x1[1] | gi ["thuocmo"] | Ngài phạt {mis} cấm túc nửa tháng, ban cho ngươi một bình thuốc mỡ. |
| dtq_ngua_10 | o s1[2] | not: unnamed reward: the option pays its stats | {emp} thưởng ngươi vì biết giữ phép, tin được chuyển sang Binh bộ. |
| dtq_hang_8 | o s1[2] | not: unnamed reward: the option pays its stats | {emp} thưởng ngươi vì biết giữ phép, tin được chuyển sang Binh bộ. |
| dtq_thuong_10 | o s1[2] | not: unnamed reward: the option pays its stats | {emp} thưởng ngươi vì biết giữ phép, tin được chuyển sang Binh bộ. |
| dtq_ky_10 | o s1[2] | not: unnamed reward: the option pays its stats | {emp} thưởng ngươi vì biết giữ phép, tin được chuyển sang Binh bộ. |
| thd_dich_9 | o s2[2] | gi ["gr_cuon_nu_gioi"] | {hh} dịu lại và ban cho ngươi một cuốn nữ giới. |
| thd_dich_11 | b c1 | gi ["gr_tam_gam_nau"] | Thái hậu ban cho ngươi một tấm vải gấm nâu và bảo ngươi may áo cho cha. Bà nói người có chữ thì phải mặc cho tử tế. |
| thd_dich_11 | b c2 | not: a fan to inscribe for Hoàng thượng (task object), not a gift | Hoàng thượng đưa cho ngươi một chiếc quạt trắng và bảo đề một bài thơ về làng của ngươi. Người ngồi xuống, im lặng xem ngươi mài mực. |
| thd_dien_9 | o s2[2] | gi ["gr_cuon_nu_gioi"] | {hh} dịu lại và ban cho ngươi một cuốn nữ giới. |
| thd_dien_11 | b c1 | gi ["gr_tam_gam_nau"] | Thái hậu ban cho ngươi một tấm vải gấm nâu và bảo ngươi may áo cho cha. Bà nói người có chữ thì phải mặc cho tử tế. |
| thd_dien_11 | b c2 | not: a fan to inscribe for Hoàng thượng (task object), not a gift | Hoàng thượng đưa cho ngươi một chiếc quạt trắng và bảo đề một bài thơ về làng của ngươi. Người ngồi xuống, im lặng xem ngươi mài mực. |
| thd_uoc_9 | o s2[2] | gi ["gr_cuon_nu_gioi"] | {hh} dịu lại và ban cho ngươi một cuốn nữ giới. |
| thd_uoc_11 | b c1 | gi ["gr_tam_gam_nau"] | Thái hậu ban cho ngươi một tấm vải gấm nâu và bảo ngươi may áo cho cha. Bà nói người có chữ thì phải mặc cho tử tế. |
| thd_uoc_11 | b c2 | not: a fan to inscribe for Hoàng thượng (task object), not a gift | Hoàng thượng đưa cho ngươi một chiếc quạt trắng và bảo đề một bài thơ về làng của ngươi. Người ngồi xuống, im lặng xem ngươi mài mực. |
| thd_giay_9 | o s2[2] | gi ["gr_cuon_nu_gioi"] | {hh} dịu lại và ban cho ngươi một cuốn nữ giới. |
| thd_giay_11 | b c1 | gi ["gr_tam_gam_nau"] | Thái hậu ban cho ngươi một tấm vải gấm nâu và bảo ngươi may áo cho cha. Bà nói người có chữ thì phải mặc cho tử tế. |
| thd_giay_11 | b c2 | not: a fan to inscribe for Hoàng thượng (task object), not a gift | Hoàng thượng đưa cho ngươi một chiếc quạt trắng và bảo đề một bài thơ về làng của ngươi. Người ngồi xuống, im lặng xem ngươi mài mực. |
| cn_chuoi | b x1 | not: the chuỗi already hers (dispute), no new gift | Hoàng thượng cầm chuỗi ngọc dưới đèn, hỏi nhẹ: nếu có người nói chuỗi này không phải ngài ban cho ngươi một mình, ngươi nói sao? |
| cn_chuoi | o x1[1] | not: the chuỗi already hers (dispute), no new gift | Ngài đọc sổ, nhận chuỗi chính là món ngài ban. |
| cn_chuoi_9 | b t1 | gi ["gr_thoi_ngoc_khac_ten"] | Hoàng thượng ban ngươi một thỏi ngọc nhỏ khắc tên, nói để trong tay áo mỗi khi ngài vắng. Nhiều người nhìn thấy. |
| cn_chuoi_11 | b t1 | not: not an object | {v} nói bóng gió rằng người xuất thân thấp như ngươi nên chọn phe, càng sớm càng tốt. Nàng đưa cho ngươi một cái hẹn. |
| cn_chuoi_11 | e win | not: the chuỗi already hers (dispute), no new gift | Mọi người biết chuỗi do ngài ban, kẻ vu phải im. |
| cn_tiec_9 | b t1 | gi ["gr_thoi_ngoc_khac_ten"] | Hoàng thượng ban ngươi một thỏi ngọc nhỏ khắc tên, nói để trong tay áo mỗi khi ngài vắng. Nhiều người nhìn thấy. |
| cn_tiec_11 | b t1 | not: not an object | {v} nói bóng gió rằng người xuất thân thấp như ngươi nên chọn phe, càng sớm càng tốt. Nàng đưa cho ngươi một cái hẹn. |
| cn_chuviet_9 | b t1 | gi ["gr_thoi_ngoc_khac_ten"] | Hoàng thượng ban ngươi một thỏi ngọc nhỏ khắc tên, nói để trong tay áo mỗi khi ngài vắng. Nhiều người nhìn thấy. |
| cn_chuviet_11 | b t1 | not: not an object | {v} nói bóng gió rằng người xuất thân thấp như ngươi nên chọn phe, càng sớm càng tốt. Nàng đưa cho ngươi một cái hẹn. |
| cn_theo_9 | b t1 | gi ["gr_thoi_ngoc_khac_ten"] | Hoàng thượng ban ngươi một thỏi ngọc nhỏ khắc tên, nói để trong tay áo mỗi khi ngài vắng. Nhiều người nhìn thấy. |
| cn_theo_11 | b t1 | not: not an object | {v} nói bóng gió rằng người xuất thân thấp như ngươi nên chọn phe, càng sớm càng tốt. Nàng đưa cho ngươi một cái hẹn. |
| cnv_kho_10 | b s1 | gi ["gr_cuon_vai_tiem_lua"] | Một tiệm lụa ngoài cung gửi lời, nói nhận hàng của cung ngươi tốt, xin gửi biếu ngươi một cuộn vải. |
| cnv_thu_10 | b s1 | gi ["gr_cuon_vai_tiem_lua"] | Một tiệm lụa ngoài cung gửi lời, nói nhận hàng của cung ngươi tốt, xin gửi biếu ngươi một cuộn vải. |
| cnv_hach_10 | b s1 | gi ["gr_cuon_vai_tiem_lua"] | Một tiệm lụa ngoài cung gửi lời, nói nhận hàng của cung ngươi tốt, xin gửi biếu ngươi một cuộn vải. |
| cnv_tieu_10 | b s1 | gi ["gr_cuon_vai_tiem_lua"] | Một tiệm lụa ngoài cung gửi lời, nói nhận hàng của cung ngươi tốt, xin gửi biếu ngươi một cuộn vải. |
| td_daixa_7 | b s1 | gi ["gr_thung_to_ngu_ban","luahang","luahang"] | Hoàng thượng ban cho ngươi một thúng tơ và hai tấm lụa cho việc vừa xong. Tin ấy lan nhanh trong các cung. |
| td_daixa_8 | o t1[2] | not: a one-day pass, used up the same day | Ngài ban lệnh bài ra vào một ngày. |
| td_tichbien_7 | b s1 | gi ["gr_thung_to_ngu_ban","luahang","luahang"] | Hoàng thượng ban cho ngươi một thúng tơ và hai tấm lụa cho việc vừa xong. Tin ấy lan nhanh trong các cung. |
| td_tichbien_8 | o t1[2] | not: a one-day pass, used up the same day | Ngài ban lệnh bài ra vào một ngày. |
| td_monsinh_7 | b s1 | gi ["gr_thung_to_ngu_ban","luahang","luahang"] | Hoàng thượng ban cho ngươi một thúng tơ và hai tấm lụa cho việc vừa xong. Tin ấy lan nhanh trong các cung. |
| td_monsinh_8 | o t1[2] | not: a one-day pass, used up the same day | Ngài ban lệnh bài ra vào một ngày. |
| td_honuoc_7 | b s1 | gi ["gr_thung_to_ngu_ban","luahang","luahang"] | Hoàng thượng ban cho ngươi một thúng tơ và hai tấm lụa cho việc vừa xong. Tin ấy lan nhanh trong các cung. |
| td_honuoc_8 | o t1[2] | not: a one-day pass, used up the same day | Ngài ban lệnh bài ra vào một ngày. |
| ch_tuyentu_10 | b c1 | not: an earlier gift lost / named (no new gift) | Chiếc trâm vàng nhỏ cô mẫu từng tặng ngươi biến mất khỏi hộp gấm. Không ai thừa nhận đã động tới. |
| ch_lenhbai | b c3 | not: an earlier gift lost / named (no new gift) | {hh} gọi ngươi vào Càn Ninh cung hỏi một câu dịu: “Nghe nói lệnh bài của Thái hậu ban cho ngươi dạo này bận lắm.” |
| ch_lenhbai_10 | b c1 | not: an earlier gift lost / named (no new gift) | Chiếc trâm vàng nhỏ cô mẫu từng tặng ngươi biến mất khỏi hộp gấm. Không ai thừa nhận đã động tới. |
| ch_lenhbai_11 | e win | gi ["lenhbai"] | Kẻ đúc lộ mặt, lệnh bài giả vào lò. Thái hậu ban ngươi một lệnh bài mới. |
| ch_diensan_10 | b c1 | not: an earlier gift lost / named (no new gift) | Chiếc trâm vàng nhỏ cô mẫu từng tặng ngươi biến mất khỏi hộp gấm. Không ai thừa nhận đã động tới. |
| ch_honngoai_10 | b c1 | not: an earlier gift lost / named (no new gift) | Chiếc trâm vàng nhỏ cô mẫu từng tặng ngươi biến mất khỏi hộp gấm. Không ai thừa nhận đã động tới. |
| bd_luuly_9 | b s1 | gi ["gr_doi_binh_bac_dau_ngua"] | Bệ hạ ban cho ngươi một đôi bình bạc đầu ngựa. Cả cung nhìn đôi bình ấy, người thì khen, kẻ thì lặng. |
| bd_lua_9 | b s1 | gi ["gr_doi_binh_bac_dau_ngua"] | Bệ hạ ban cho ngươi một đôi bình bạc đầu ngựa. Cả cung nhìn đôi bình ấy, người thì khen, kẻ thì lặng. |
| bd_bac_9 | b s1 | gi ["gr_doi_binh_bac_dau_ngua"] | Bệ hạ ban cho ngươi một đôi bình bạc đầu ngựa. Cả cung nhìn đôi bình ấy, người thì khen, kẻ thì lặng. |
| bd_su_9 | b s1 | gi ["gr_doi_binh_bac_dau_ngua"] | Bệ hạ ban cho ngươi một đôi bình bạc đầu ngựa. Cả cung nhìn đôi bình ấy, người thì khen, kẻ thì lặng. |
| bd_ngua | o x1[1] | not: unnamed reward: the option pays its stats | Cấm quân thắng trận thi mã, ngài ban thưởng cho ngươi. |

| E68 | status | text |
|---|---|---|
| empGiftOdd#0 | pet vet (jgiftreal) | Hoàng thượng ban cho ngươi một con vẹt biết nói 'vạn tuế', nhưng nó chỉ kêu suốt đêm. |
| empGiftOdd#1 | item aolong | Ngài ban một tấm áo lông chồn của nước ngoài cống, cả hậu cung nhìn ngươi khác hẳn. |
| empGiftOdd#2 | item cocngoc | Ngài ban một bộ cờ ngọc, kèm lời: 'Đánh với trẫm thì phải dùng bộ này.' |
| empGiftOdd#3 | not: a person (a cook), not an object | Ngài ban cho cung ngươi thêm một đầu bếp giỏi của Ngự thiện phòng. |
| empWager#3 | not: a contest prize not yet won | Ngài mở cuộc thi câu cá, ai câu được con lớn nhất được ngài ban thưởng. |

## Left as is (reported, not this task)
- j72c «việc nhờ» quest objects (32 traces naming her): papers / boxes she handles or keeps FOR someone (tên ngươi ghi…, giữ hộ cha…) — not gifts; trace log only.
- j68c-serv-010 «hình nhân gỗ buộc chỉ đỏ … vào hộp ngươi»: a witchcraft doll in her box would be a real search risk (il item) — a balance / story call for the foreman, left in the trace log.
- j68e «{A} khoe chiếc trâm Hoàng thượng mới ban»: the rival's own trâm (backstory line), not checked against her chest.
- j1.js NIGHTS («Sáng ra, Hoàng thượng ban cho ngươi một cây trâm ngọc») is never shown (dead constant); the shown night gift is bestow, already real.
- Art: Đa Bảo Các décor (binhsu, maibinh, banbinh, bình phong…) has no item painting in kitItemInfo (pre-existing).

## Files
dev/build/jgiftreal.js (new, last in assemble.py) · dev/build/jstip.js (story gi on success only, gw giver, «đã cất vào rương») · dev/build/j8.js (Thái hậu ban card line) ·
dev/build/assemble.py (+ jgiftreal.js) · dev/test/gift-real.js (new) · this report. No index.html / sw.js (the coordinator rebuilds).

## r2 — RV-198 §14 FAIL answered
1. LAW 4 (one-core-guard «suc:5»): `thuocmo` has no number of its own — its use is `BAL.itFx.tuithom.use` (the Túi thơm dose) through a getter, its line
   reads the same value; `node dev/test/one-core-guard.js` → PASS (no new inline rule number). Its picture is borrowed (grArt: the Ngọc dung cao jar),
   shown at its own grade Thường.
2. RELOAD: every gr_ key now exists from script load — GR_SEED (comps), every GR_ARC row (grArcKeys at load) and the j72 th_tram trâm (GR_TRAM_TH)
   are registered before any save is read; law 11 scan of every grItem call: 4 call sites, all at load (the give-time calls only re-read the same key).
   New test part 2g: all 60 gift keys put in her chest, saved, page reloaded → every key reads its own name and is in the saved chest: ok.
3. BUILT: build_site.sh run, index.html + sw.js committed with this round.
Minor: the re-apply hook wraps the real load path `loadSlot` (j6), not the missing `loadGame`.
Test fix: the play test gives her enough bạc first (an option whose stance costs bạc was refused by chooseM when the fresh life had none).
gift-real.js PASS (247 choices, 73 with the gift, all match the text; 2g ok). j68c-play.js: passes / fails at random on rel.A (j68c-fx-visit-001,
j68c-fx-day-001 «rel.A 0≠-8») — the SAME failures on origin/main c019fcef (3 runs there: PASS, PASS, 2 FAIL): pre-existing flake, not this branch.
