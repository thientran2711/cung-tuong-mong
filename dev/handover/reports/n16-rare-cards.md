# N16 — Lá bài «việc hiếm» (card-act): danh sách để sếp chọn

<!-- Repo note (English): E2-N16 worker session_01DgYSWpf2KoaSAUePoVfdVq, depth 5, child of FOREMAN E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz. Doc only, no game code.
PRIORITY #1 CHECK: OD L2745–L2763 read verbatim (L2762 MAIN rec «rare card-acts YES but FEW ≈10–15, 3 tests», L2763 owner «Ok làm đi») | main 265b8b62: per-row file:line below (git grep dev/build) | review/*: name scan of all 3747 branches + git grep of the related ones → only review/e-n15-phuc 711f529f (phase-1 deck jcard.js, CDC 15 cards; its report §2 = the first 15-row N16 sweep, REUSED here) ; review/d-family-gift-fix-rv, review/emperor-visit-r1 checked: nothing for these acts | claims: none for N16.
Phase note: OD ~02:45Z puts rare card-acts in PHASE 2 (after phase 1 robot is fine). Nothing here is built; this is the pick list only.
Test 3 per OD L2762 = «robot shows < ~5 % change on Hoàng hậu / Nữ đế / throne»; the brief words it «today exists only as a rare random event or not at all». Both are shown: column «Hiện có» answers the brief's form; the robot form needs F's harness after sếp picks. -->

**Lá bài việc hiếm là gì:** một cơ hội hiếm trong đời thật, như một cánh cửa bí mật. Nàng có lá thì được làm việc ấy **một lần** (mỗi lần rút được lá). Không có lá thì không có đường đó. Mọi việc thường ngày (Mua chuộc, Cầu tự, Hiến nghệ, Hãm hại…) vẫn là nút như cũ, **không bao giờ thành lá** (sếp đã chốt ~02:40Z).

**3 phép thử** (sếp duyệt ~02:47Z):
- **① Hiếm:** ngoài đời thật phải có cơ may hoặc cửa riêng mới làm được.
- **② Ngoài đường lên ngôi:** không nằm trên đường lên Hoàng hậu.
- **③ Hôm nay hiếm hoặc chưa có:** trong game chỉ có ở một biến cố hiếm, hoặc chưa có.

Phép ③ sẽ được robot đo thêm sau khi sếp chọn: lên Hoàng hậu, Nữ đế, ngôi báu phải đổi dưới khoảng 5 %.

**Luật chung cho mọi lá dưới đây:**
- Tốn, Được, Mất in bằng chữ. Số lấy từ BAL (luật 4), không gõ tay.
- Khả năng thành ghi bằng chữ (luật 7).
- Một việc có tối đa 3 nút Nhẹ · Vừa · Nặng (luật 2). Bấm một lần là ra kết quả.
- NPC cũng có lá và cũng dùng lên nàng được (luật 1).
- Người cho lá là một người có thật (luật 6).
- Phần lớn là lá **Một lần**: dùng xong thì mất, Sổ ghi lại.

Cột «Hiện có»:
- **LIVE** = đã có trên bản chơi.
- **nhánh** = có ở một nhánh chưa lên.
- **chưa có** = game chưa có.

---

## A. 12 lá em khuyên chọn (✓)

### ✓1. Mật tấu riêng với Hoàng thượng
- **Hiện có:** LIVE, nhưng chỉ trong biến cố «Sớ phế lập» (jreignend.js:199). Ngoài biến cố đó thì không có.
- **Lấy lá ở đâu:** một thái giám ở Dưỡng Tâm điện nợ ân tình nàng, hoặc Hoàng thượng ban «được dâng thư riêng».
- **Bấm:** nàng đưa một chứng cứ có thật lên thẳng tay vua, không qua Cung Chính ti hay Hoàng hậu.
  - Tốn: 1 khắc.
  - Được: vụ án đến tai vua ngay, khả năng thành cao hơn.
  - Mất: chứng yếu thì Sủng giảm, vua cho là nàng gièm.
- **Hai chiều:** có. Phi khác cầm lá cũng tâu riêng về nàng được.
- **Sử / phim:** thời Khang Hy, Ung Chính có lệ mật tấu (mật triệp), nhưng đó là việc của quan. Chuyên gia cần xem phi tần có từng gửi thư kín lên vua không. Em đề xuất làm qua tay thái giám thân cận, cho đúng thực tế.

### ✓2. Mượn tay Thái hậu
- **Hiện có:** gần giống nút «Nhờ Thái hậu nói giúp» trên LIVE (jroute.js:184). Nút ấy chỉ có trong Lối riêng (xin rời cung) và mỗi đời một lần.
- **Lấy lá ở đâu:** Thái hậu ban, khi lòng thương của Thái hậu với nàng đủ cao.
- **Bấm, một bộ 3 nút:**
  - Nhẹ, «Thái hậu nhắc khéo»: một phi bị nhắc nhở, nàng được thêm Danh.
  - Vừa, «Thái hậu phạt chép kinh»: một phi bị cấm túc ngắn.
  - Nặng, «Thái hậu ra mặt»: nàng được tha một hình phạt đang chịu.
  - Mất (khi hỏng): Thái hậu bớt thương nàng.
- **Hai chiều:** có. Phi được Thái hậu thương có thể «mượn tay» Thái hậu để phạt nàng.
- **Sử / phim:** Thái hậu nắm hậu cung và che chở người mình thương (Hiếu Trang, Sùng Khánh). Chuyên gia cần xem quyền phạt phi tần của Thái hậu tới đâu.

### ✓3. Theo hầu ngự giá (thu săn, tuần du)
- **Hiện có:** LIVE, nhưng máy tự chọn ai đi theo (jworld.js:116, «ngươi được chọn theo hầu»). Nàng không tự xin được.
- **Lấy lá ở đâu:** Hoàng thượng ban, hoặc Nội vụ phủ (người lo danh sách đi theo) nợ ân tình.
- **Bấm:** nàng chắc chắn được đi một chuyến.
  - Tốn: Sức, đường xa.
  - Được: mấy ngày gần vua, không có đối thủ, Sủng tăng, có đêm thị tẩm.
  - Mất: việc trong cung bỏ ngỏ, kẻ ở nhà dễ ra tay.
- **Hai chiều:** có. Đối thủ cầm lá thì giành suất đi.
- **Sử / phim:** nhà Thanh có lệ thu săn ở Mộc Lan, Càn Long nam tuần mang theo phi tần. Đây là việc có thật; chuyên gia chỉ cần xem mỗi chuyến mang theo bao nhiêu người.

### ✓4. Mượn lời Khâm Thiên giám
- **Hiện có:** LIVE, nhưng chỉ một chiều. NPC đã lót tay Khâm Thiên giám để điềm xấu chỉ vào cung nàng (j7.js:11, j7.js:104). Nàng chỉ chống đỡ được (nút «Mua chuộc Khâm Thiên giám»). Nàng chưa làm ngược lại được.
- **Lấy lá ở đâu:** một quan ở Khâm Thiên giám là môn sinh của cha nàng, hoặc nợ ân tình nàng.
- **Bấm:** gặp mùa có điềm lạ (sao chổi, hạn hán), nàng làm cho điềm xấu chỉ vào cung một đối thủ.
  - Tốn: bạc.
  - Được: đối thủ phải trai giới, mất Sủng.
  - Mất: lộ ra thì nàng mang tiếng mê tín, hại người.
- **Hai chiều:** có, và việc này làm đầy đủ luật 1 (hôm nay mới có một chiều).
- **Sử / phim:** triều đình xưa dùng thiên tượng để đánh nhau. Chuyên gia cần xem quan Khâm Thiên giám có từng bị mua lời không.

### ✓5. Tin nhà
- **Hiện có:** chỉ là bước truyện, không phải nút. Có trong j67.js:249 (thư nhà), jrd_ch.js:872 (mẹ vào cung), jrd_dtq.js:688.
- **Lấy lá ở đâu:** tùy thân phận khi sinh ra (lá có sẵn), hoặc vua ban khi nàng có thai hay được sủng.
- **Bấm, một bộ 3 nút:**
  - Nhẹ, «Thư lậu về nhà»: biết tin ngoài cung, Tâm tăng.
  - Vừa, «Mẹ vào cung thăm»: Tâm và Sức tăng, mẹ mang theo một món đồ có thật.
  - Nặng, «Về phủ tỉnh thân»: Danh và nhà nàng nở mày, mất mấy ngày vắng cung.
  - Mất: thư bị bắt thì nàng mang tiếng tư thông ngoài cung.
- **Hai chiều:** có. NPC cũng gặp nhà mình, và nàng có thể «bắt thư» của NPC.
- **Sử / phim:** nhà Thanh cho người nhà vào cung khi phi sắp sinh. Chuyện về nhà tỉnh thân có trong Hồng Lâu Mộng (Nguyên Phi). Chuyên gia cần xem việc về nhà có thật ở triều nào, vì có thể chỉ là truyện.

### ✓6. Xem trộm mạch án ở Thái y viện
- **Hiện có:** chưa có.
- **Lấy lá ở đâu:** một học trò của thái y nợ ân tình nàng.
- **Bấm:** nàng đọc mạch án (sổ ghi bắt mạch) của một phi.
  - Tốn: bạc, 1 khắc.
  - Được: biết thật nàng ta có thai không, bệnh gì, có đang giả thai không. Có thể dùng làm chứng có thật.
  - Mất: bị bắt gặp thì nàng mang tiếng dòm ngó.
- **Hai chiều:** có. Đối thủ biết nàng có thai sớm hơn người khác.
- **Sử / phim:** Thái y viện nhà Thanh ghi mạch án cho từng phi, việc này có thật. Chuyên gia cần xem ai được đọc sổ ấy.

### ✓7. Đêm ra khỏi cung
- **Hiện có:** LIVE có đường trốn, nhưng chỉ mở khi nàng chán cung (jroute.js:131–157). Đường ấy gồm làm giả yêu bài, thuốc giả chết, nhân lúc hỏa hoạn, lẫn vào đoàn cung nữ.
- **Lấy lá ở đâu:** người giữ cửa Thần Vũ quen mặt nàng (một người có thật, có thể đổi phe).
- **Bấm, một bộ 3 nút:**
  - Nhẹ, «Lẻn ra phố một đêm rồi về»: Tâm tăng, có thể nhặt được một món đồ hay một tin.
  - Vừa, «Đưa một người ra khỏi cung»: cứu một cung nữ hay người thân.
  - Nặng, «Trốn hẳn»: mở đường trốn mà không phải chuẩn bị từng bước.
  - Mất: bị bắt thì cấm túc, ở bậc Nặng có thể bị tội chết.
- **Hai chiều:** có. Một phi khác trốn đi thì nàng có thể phát giác.
- **Sử / phim:** trốn cung là đề tài phim. Chuyên gia cần xem lệ canh cổng cung nhà Thanh.

### ✓8. Tráo thuốc ở Thái y viện
- **Hiện có:** chỉ có ở đường riêng của NPC (jnroadm.js:32, «Đơn thuốc bị tráo»). Nàng chưa có nút này.
- **Lấy lá ở đâu:** một dược đồng ở Thái y viện có nợ hoặc có tật.
- **Bấm, một bộ 3 nút:**
  - Nhẹ, «Thuốc nhạt»: đối thủ ốm lâu thêm.
  - Vừa, «Thuốc sai»: đối thủ mất Sức nặng.
  - Nặng, «Thuốc hại»: nguy cho thai hoặc mạng.
  - Mất: để lại đơn thuốc làm chứng (luật 6a).
- **Hai chiều:** có. Hôm nay NPC đã làm việc này rồi.
- **Lưu ý:** lá «Mối quen ở Ngự thiện phòng» (giai đoạn 1) chỉ giúp hạ độc qua thức ăn. Lá này đi qua thuốc, không trùng.
- **Sử / phim:** việc tráo thuốc có nhiều trong phim. Chuyên gia cần xem lệ thái y nếm thuốc trước khi dâng.

### ✓9. Xin ân điển ngày đại lễ
- **Hiện có:** LIVE có nút «Ân xá», nhưng chỉ Hoàng hậu dùng được (j15.js:51/57, bậc 7 trở lên).
- **Lấy lá ở đâu:** vua ban vào dịp Vạn thọ hay Tết, khi nàng được sủng.
- **Bấm:** nàng xin tha cho một người có thật: cung nữ đang ở Tân giả khố, người nhà, hoặc một phi ở lãnh cung.
  - Được: Ân tình (người được tha nợ nàng), Đức tăng.
  - Mất: xin cho kẻ vua ghét thì Sủng giảm.
- **Hai chiều:** có. Đối thủ có thể xin tha cho kẻ thù của nàng.
- **Sử / phim:** lệ đại xá nhân đại lễ là có thật. Chuyên gia cần xem phi tần có được xin ân không.

### ✓10. Nghe lén ở Ngự thư phòng
- **Hiện có:** chưa có. Trong game chỉ có cung nữ nghe lén chuyện các phi (j2.js:228), không có nghe lén chính sự.
- **Lấy lá ở đâu:** tiểu thái giám hầu mực nợ ân tình nàng.
- **Bấm:** nàng biết trước một việc triều chính có thật, như nhà ai sắp bị xét hay quân sắp xuất chinh.
  - Được: kịp tránh xa phe sắp đổ, hoặc báo trước cho nhà mình.
  - Mất: bị bắt thì mang tội can dự chính sự, Sủng giảm nặng.
- **Hai chiều:** có.
- **Sử / phim:** luật hậu cung không cho can chính, và luật này có thật. Chuyên gia cần xem hình phạt cho tội ấy.

### ✓11. Xin chỉ ban hôn cho người của mình
- **Hiện có:** chưa có cho phía phi. Hôm nay chỉ có cung nữ bị ban gả (j42.js:458, đường của cung nữ).
- **Lấy lá ở đâu:** Hoàng hậu hoặc Thái hậu ban.
- **Bấm:** nàng xin vua gả cung nữ thân tín của mình vào một nhà tốt.
  - Được: nhà ấy và cung nữ nợ nàng ân tình. Nàng có thêm một mối ngoài cung.
  - Mất: mất một người hầu giỏi.
- **Hai chiều:** có, và đây là chỗ hay. Đối thủ có lá thì xin gả đi người hầu trung thành của nàng.
- **Sử / phim:** cung nữ nhà Thanh tới tuổi được thả, chủ tốt thì lo chồng cho. Chuyên gia cần xem ai được xin việc ấy.

### ✓12. Bày đại yến ngoài lệ
- **Hiện có:** LIVE, nhưng chỉ ở tháng có lễ (j71.js:132, «Bày tiệc lớn»).
- **Lấy lá ở đâu:** vua giao cho nàng lo yến (ban thưởng).
- **Bấm:** nàng mở một yến tiệc vào tháng không có lễ.
  - Tốn: bạc.
  - Được: Danh tăng, khách thêm thiện cảm.
  - Mất: yến hỏng thì Danh giảm.
- **Hai chiều:** có.
- **Lưu ý:** lá này chạm một chút vào Danh, nên robot phải đo kỹ phép ③.
- **Sử / phim:** chuyên gia cần xem phi tần có được tự bày yến không.

---

## B. 7 lá em KHÔNG khuyên (để sếp biết đã xét)

| # | Lá | Hiện có | Vì sao không |
|---|---|---|---|
| 13 | Đổi bát nước nghiệm máu | LIVE (jroute.js:327/329), chỉ khi con nàng bị nghi | Chỉ có trong một cơn nguy, nên giống lá Thủ hay Hộ mệnh hơn là một việc |
| 14 | Thử bằng kim bạc | LIVE (jpoison.js:98) | Trùng lá Thủ «Bát bạc thử độc» đã làm ở giai đoạn 1 |
| 15 | Theo Thái hậu đi lễ chùa ngoài cung | chưa có (cửa chùa chỉ có ở đường khuê các, jkc) | Gần giống lá ✓3 và ✓5 |
| 16 | Kêu oan thẳng lên vua (trống Đăng Văn) | chỉ là truyện (jrd_thd.js:625) | Trùng lá ✓1 Mật tấu. Trống Đăng Văn là việc của dân, không phải của phi |
| 17 | Xem trộm mật chỉ lập Thái tử | chưa có | Chạm đường ngôi báu, trượt phép ② |
| 18 | Đổi thẻ ở Kính sự phòng | trùng lá «Quen lối Kính sự phòng» (nhánh e-n15-phuc) | Thị tẩm là việc chính, trượt phép ② |
| 19 | Cải trang nam nhi theo quân | LIVE, kết cục hiếm của một thân phận (jkc.js:497) | Đã là một kết cục hiếm rồi, làm thành lá thì thành hai lần |

---

**Em khuyên:** chọn 12 lá ✓. Có 10 lá ✓1 đến ✓10 đều qua cả 3 phép thử. Lá ✓11 và ✓12 nhẹ hơn, sếp có thể bỏ nếu muốn giữ đúng 10.

<!-- Repo notes (English): sources per row are LIVE main 265b8b62 file:line. Phase-1 card catalogue checked for overlap: review/e-n15-phuc jcard.js CDC (c_thuoc ≠ ✓8 food vs medicine; t_bac = #14; o_ksp = #18). After sếp picks: each picked card → BAL.cd keys, grade + Một lần/Thường trực, robot test ③ (F harness), kit card face (KIT_REQUESTS L173). No code in this job. -->
