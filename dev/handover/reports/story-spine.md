# Chính truyện mới — mỗi tháng một Việc chính

PRIORITY #1 CHECK: OD L1030 · L1243 · L1253 · L2235 · L2318 · L2360 · L2958–2960 (+ ~18:20Z «firsts» overwrite) · L1186 (goal strip → icon) | main d127a760: jst14.js (khung 14 chương, ch1–3 = checklist nhap14/sung14/tap14), jtq14.js (việc tân thủ), j67.js + jroad.js + jrd_*.js (288 chương truyện xuất thân, hồi 3–5/chương, «Lợi thế» M.sc), jrtrig.js (hồi mở vì lý do thật), BAL.arc.trig (hồi cách 2–5 tháng), j8 night2 (lời bên gối «Xin ân cho gia đình» / «Thì thầm nói xấu»), jpun.js (cấm túc / giáng một bậc / lãnh cung, cả NPC), jgoal.js + KIT §72/§77 (icon Mục tiêu chương) | review/* none | claims none (B-ROW4-ROAD-DIALOGUE = dialogue only).
Người viết: STORY-SPINE (ghế chuyên gia truyện/sử, luật 8), cho FOREMAN D. Chỉ kiểm tra + kế hoạch, không sửa code. 30/11/2026.

---

## 1. Robot chơi thật hôm nay (Fold 755×1000, bản LIVE d127a760, 3 xuất thân × 3 tháng, chạy 3 lượt)

| | Tể tướng (tt) | Tội thần (td) | Cung nữ (cnv) |
|---|---|---|---|
| Chương 1 | «Sơ nhập cung môn»: phải được tấn phong 1 bậc. **Kẹt cả 3 tháng** (Sủng 20→42, 3 đêm thị tẩm, vẫn không qua) | lượt 1: qua ở tháng 1 · lượt 2–3: kẹt 3 tháng | «Phận tỳ nữ buổi đầu»: qua ở tháng 1–2 (chủ tin 60) |
| Chương 2–3 | chưa tới | lượt 1: ch2 «Sơ thừa ân sủng» qua tháng 2 (Sủng 25), ch3 «Học lễ nghi» tháng 3 | ch2 «Một ánh mắt rồng»: kẹt (Hoàng thượng để ý 7→3, tụt dần; hạn 10 tháng) |
| Hồi truyện (cảnh truyện có lựa chọn) | **0** | **0** | **0** |
| Mục tiêu chương hiện ở đâu | thẻ «Mệnh truyện kiếp này» một lần lúc vào cung; sau đó chỉ là **icon «Mục tiêu chương»** bên rìa sân khấu, **không có chữ** trên màn chính | như tt | như tt |
| Việc hằng ngày có đẩy chương? | chỉ tick 3–4 việc tân thủ (thỉnh an, đi một nơi, thay y phục, bán/mua đồ) — **đêm thị tẩm, tranh sủng, âm mưu không đẩy chương** | như tt | việc hầu chủ đẩy «chủ tin» |
| Truyện xuất thân («Báo thù cho nhà», «Ván cờ phủ Tể tướng»…) | chỉ là cái tên ở chip; nội dung bắt đầu ở **chương 4** | như tt | như tt |

Số đo cũ của robot truyện (dev/measure/story-bot-p1.md, ~260 kiếp): **chương 4 mở ở tháng 11–15**, chương 5 ở tháng 22–30 → mỗi chương truyện ~12 tháng, hồi cách nhau 2–5 tháng (BAL.arc.trig). Tức là **năm đầu tiên không có chuyện gì của chính truyện**; đúng như sếp thấy.
Ảnh (Fold, robot): (1) tt tháng 1 — chương 1 là danh sách việc; (2) td — «Báo thù cho nhà» chỉ là cái tên, chương 1 vẫn là checklist; (3) cnv tháng 2 — màn chính không có chữ mục tiêu; (4) tt tháng 3 — vẫn chương tân thủ, «còn 10 tháng». Ảnh gốc ở scratchpad của ghế (không vào git); bản PDF có in kèm.

**Gốc lỗi:** (1) chương 1–3 là checklist chờ một con số (tấn phong / Sủng / để ý), không có người, không có chuyện; (2) truyện thật nằm ở 288 chương có sẵn nhưng đến tháng 12 mới mở và một hồi phải chờ 2–5 tháng; (3) hồi là một cảnh chọn ngay, không cần gì từ đời thường — nên đời thường và chính truyện là hai đường riêng.

---

## 2. Kế hoạch (bản 2 trang cho sếp)

### 2.1 Một tháng = một Việc chính
Mỗi tháng trong game có **đúng một Việc chính**. Việc chính **là một hồi của chương đang chạy**, viết lại cho chạy theo tháng — không phải truyện thứ hai (luật 14). Truyện vẫn là 14 chương: 1–3 mở đầu, 4–11 truyện xuất thân (288 chương có sẵn), 12–14 ngôi Trung cung. Mỗi chương 3–5 tháng. Năm đầu đã đi hết chương 1–3 và vào giữa truyện xuất thân.

### 2.2 Một Việc chính gồm 4 phần (đều là đồ có sẵn)

1. **Mở hồi (đầu tháng):** một cảnh đối thoại hai khung (kit OD ~14:45Z), 2–4 lượt lời, người thật đến tìm nàng: thư nhà, lão gia nhân cũ, thái giám, chính kẻ thù. Câu cuối nói rõ **việc tháng này** và **hạn** (hết tháng).
2. **Sống trong cung (cả tháng):** mỗi Việc chính ghi 2–3 **đường đời thường** cộng **Lợi thế** (cái «Lợi thế» j67 đã có), mỗi đường một lần/tháng: *một đêm thị tẩm · Sủng đủ mức · tài nghệ đủ bậc · tặng quà đúng người · sai người hầu dò la · có chứng cứ thật trong rương · người đó nợ ân nàng*. Không phải bước bắt buộc, không phải chuỗi (luật 2) — chỉ làm chữ cơ may đẹp lên (Hiểm → Có cơ → Vững).
3. **Ra tay (một lần chạm):** **một** bộ phẳng **Nhẹ · Vừa · Nặng**, Tốn/Được/Mất + chữ cơ may trước khi chạm; trong mỗi bậc game rút **một kết quả thật** trong kho (luật 2/3/6; cùng nút, đời khác ra khác, OD L1253). Bậc nào cần hoàn cảnh thì hiện «chưa làm được: cần …». **Lời bên gối là bậc Nặng có sẵn:** đang có Việc «xin cho gia tộc» mà được thị tẩm, thì nút «Xin ân cho gia đình» của đêm đó **chính là** cú Ra tay (không thêm nút).
4. **Kẻ kia đánh trả (luật 1):** nàng đánh ai, tháng sau người đó có lý do thật để ra tay lại (jrtrig đã có: oán, nợ, phe, việc vừa làm). Ít nhất một hồi mỗi chương là **nước đi của kẻ thù**; khi đó Việc chính là chống đỡ (bộ «Minh oan» của E2).
Hết tháng chưa Ra tay → hồi khép «Lỡ dịp», kẻ thù được lợi, truyện vẫn đi (không ngõ cụt; đường Hoàng hậu luôn còn).

### 2.3 Đời thường chính là bước của truyện
| Việc hằng ngày | Nuôi loại Việc chính nào |
|---|---|
| Lật thẻ, thị tẩm, lời bên gối | xin cho gia tộc · xin tha · nói xấu kẻ thù · giữ chỗ dựa |
| Tranh sủng (điểm trang, hiến nghệ, Ngự hoa viên giờ ngài dạo) | được để ý · vượt mặt kẻ thù ở yến · giữ ân |
| Âm mưu (dò la, vu oan, tố cáo, gài nội gián) | hạ bệ kẻ thù: cấm túc → giáng bậc → lãnh cung |
| Có thai, giữ thai | kẻ thù nhắm đứa bé · «mẫu bằng tử quý» xin cho nhà |
| Giao tình, nợ ân | người bề trên nói giúp · đồng minh làm chứng |

### 2.4 Chương 1–3 viết lại: tháng 1–4 (dạy chơi nằm trong truyện)
Chỉ **hai «lần đầu» chính** (sếp ~18:20Z): **lần đầu được ngài để ý** và **lần đầu thị tẩm**. Không có chuỗi lần đầu.

- **Tháng 1 · «Buổi thỉnh an đầu tiên»** — một phi tần thật (sẽ là kẻ thù của chương 3) làm khó nàng trước mặt Hoàng hậu (chê y phục vượt phẩm / tạt trà). Nhẹ *Nhẫn nhịn tạ lỗi* · Vừa *Khéo đáp, mượn lời Hoàng hậu* · Nặng *Đáp trả một câu*. Dạy: thỉnh an, y phục theo phẩm, xem Hậu cung.
- **Tháng 2 · «Một khúc đàn ở Ngự hoa viên»** (lần đầu được để ý) — tin ngài dạo vườn giờ Thân. Đường: luyện tài nghệ, điểm trang, tới đúng giờ (lịch của ngài N17 và việc «ngài tự tìm tới» HT-SEEKS của E2, khi lên LIVE). Nhẹ *Cúi chào rồi lui* · Vừa *Dâng một bài thơ* · Nặng *Cất tiếng hát nơi ngài đi qua* (được nhiều, nhưng kẻ thù tung tin «quyến rũ»). Dạy: tài nghệ, Dư đồ, giờ của ngài.
- **Tháng 3 · «Thẻ bài trên khay bạc»** (lần đầu thị tẩm) — cần thẻ bài được lật. Nhẹ *Chờ* (chỉ nhờ Sủng) · Vừa *Biếu thái giám Kính sự phòng* (người thật; có thể lộ) · Nặng *Nhờ Thái hậu/Hoàng hậu tiến cử* (mắc nợ ân). Đêm ấy theo luồng đêm của sếp (OD 13:50Z) và mở lời bên gối. Dạy: đêm, lời bên gối, nợ ân.
- **Tháng 4 · «Thư nhà»** — sáng hôm sau một lá thư nhà (đồ thật, giữ trong rương, có thể bị trộm) mở **truyện xuất thân** (chương 4) và kẻ thù tháng 1 ra tay lần đầu (hộp bánh / vu oan có sẵn). Dạy: chứng cứ, Minh oan, âm mưu.
Cung nữ (cnv) cùng nhịp, đổi cảnh: tháng 1 bị đàn chị đổ lỗi vỡ chén; tháng 2 «ánh mắt nơi hành lang» (lần đầu được để ý — đường cnv_mat bỏ .4 trùng, mở thẳng từ .5); tháng 3 chủ nhân thử lòng; tháng 4 lá thư quê / bí mật của chủ mở truyện.

### 2.5 Kẻ thù đốt chậm qua nhiều chương (luật 6 người thật)
Kẻ thù là **một phi tần thật** của kiếp này. Mỗi nấc là **một Việc chính riêng, cách nhau 2–3 tháng**, mỗi nấc có thể hỏng, giữa các nấc kẻ thù đánh trả: **dò la** (biết điểm yếu thật) → **cấm túc** (tố một lỗi nhỏ có chứng cứ) → **giả làm lành** (tới thăm lúc nàng bị cấm túc, lấy lòng cung nữ của nàng = gài nội gián) → **giáng một bậc** (vạch tội ở yến lớn, chứng cứ thật) → **lãnh cung hay tha** (đến cuối vẫn được chọn tha — đường «kết nghĩa» của td_tha). Phạt thật bằng jpun (một bậc mỗi lần, không chồng hai lần).

### 2.6 Chip mục tiêu trên HUD
Sếp đã bỏ *dải* mục tiêu trên sân khấu (OD L1186 → icon). Đề xuất giữ icon, thêm **một chip chữ nhỏ trên HUD**, cạnh chip «Sắc phong»: «Việc tháng: Xin ân cho phụ thân · còn 2 tuần · Có cơ». Chạm → chi tiết chương (kitGoalDetail có sẵn). Fold dọc thấy ngay, iPad cả hai trang. *Cần MAIN xác nhận với sếp là chip HUD không trái OD L1186 (luật 16).* Chip là phần kit mới → KIT REQUEST cho B trước khi làm.

### 2.7 Dùng lại / sửa (không dựng truyện mới)
Giữ: khung 14 chương, 288 chương + kết cục, Lợi thế, jrtrig, lời bên gối, jpun, Minh oan, Vu oan P16, thư nhà, kit hội thoại hai khung. Sửa: (a) nhịp hồi = 1 tháng (BAL.arc.trig, luật 4); (b) mỗi hồi gộp lựa chọn cũ thành Nhẹ·Vừa·Nặng + kho kết quả + 2–3 đường đời thường; (c) chương 1–3 thay checklist bằng 4 tháng truyện ở trên (việc tân thủ jtq14 chuyển thành «đường đời thường» của các Việc này); (d) chip HUD.

---

## Phụ lục A — Ví dụ chương theo xuất thân (lấy từ chương có sẵn, viết lại thành Việc tháng)
Ký hiệu: **Đ** = đường đời thường cộng Lợi thế · {v} kẻ thù là phi tần thật.

**Tể tướng — «Quân cờ trong tay cha» (tt_co)**

1. T5 «Thư của phụ thân» (.4): cha muốn môn sinh vào Lại bộ. Đ: đêm thị tẩm, Sủng, Danh. Nhẹ *Gửi thư cha qua Ngự thư phòng* · Vừa *Tâu khi hầu ngài đọc tấu* · Nặng *Lời bên gối*. Thành: môn sinh được bổ, nhà tin nàng · hỏng: ngài nghi hậu cung can chính, Sủng giảm · Nặng hỏng: cấm túc.
2. T6 «Kẻ đọc trộm thư» (.6): cung nữ thật của nàng chép thư nhà bán cho {v}. Đ: dò la, tin cậy cung nữ. Nhẹ *Đổi chỗ giấu thư* · Vừa *Gài thư giả cho nó bán* · Nặng *Tra hỏi, trả về Nội vụ phủ*.
3. T7 «Lời đàn hặc» (.7, kẻ thù đánh trả): ngự sử dùng chính thư của nàng hặc cha. Nhẹ *Khóc xin ngài xét* · Vừa *Dâng thư thật đối chứng* (cần thư trong rương) · Nặng *Tố ngược {v} mua cung nữ* (cần cung nữ khai).
4. T9 «Ái phi hay con gái Tể tướng» (.8): ngài giao một tờ tấu niêm phong giữ 3 ngày (đồ thật). Nhẹ *Giữ nguyên trả lại* · Vừa *Báo cha một chữ* · Nặng *Mở đọc, báo cha hết*.

**Tội thần — «Thù hay tha» (td_tha), đốt chậm con gái kẻ thù {foe}**

1. T4 «Thư lão quản gia» (hook): {foe}, con gái {foed} kẻ hại nhà ta, đang là phi tần ở cung bên. Việc: dò la. Nhẹ *Sai cung nữ hỏi chuyện* · Vừa *Kết thân cung nữ của nàng* · Nặng *Mua thái giám hầu nàng làm tai mắt*. Kết quả: một điểm yếu thật (thư cha nàng / y phục vượt phẩm / tình riêng).
2. T6 «Búp bê trù ếm» (.5): {v} vu {foe} bằng búp bê; nàng đứng đâu? Nhẹ *Im lặng* · Vừa *Nói đỡ* (mở đường làm lành thật) · Nặng *Thêm một lời làm chứng* → {foe} bị cấm túc.
3. T8 «Lời thú nhận» (.7, giả làm lành): mang thuốc tới thăm {foe} đang cấm túc. Nhẹ *Gửi thuốc* · Vừa *Ngồi uống trà* (khách nghe thấy, hai chiều) · Nặng *Hứa xin tha cấm túc đổi lời khai*. Giữa chừng {foed} đánh trả: đưa đất, mộ, bạc đổi tờ khai (.8).
4. T11 «Nước cờ cuối» (.10): ở yến Vạn thọ {foed} tố nàng khi quân. Nhẹ *Xin ngài xét sau* · Vừa *Trình lời khai của {foe}* · Nặng *Đối chất trước mặt ngài* → {foed} ngã, {foe} giáng một bậc; cuối chương vẫn chọn được tha (kết nghĩa) hay đẩy vào lãnh cung.

**Cung nữ tuyển vào cung — «Bí mật của chủ nhân» (cnv_chu)**

1. T5 «Mẩu thư cháy» (.4): thấy chủ đốt thư, giấu thuốc. Nhẹ *Làm như không thấy* · Vừa *Lén giữ mẩu thư* (đồ thật) · Nặng *Báo Quản sự ma ma*.
2. T6 «Gói thuốc» (.5): xạ hương xuất Thái y viện dưới tên cung {v}. Đ: quen thái y, chủ tin. Nhẹ *Hỏi cung nữ Thái y viện* · Vừa *Mua chép sổ xuất thuốc* · Nặng *Lẻn vào cung {v}* (có người thấy được).
3. T7 «Cung nữ áo lam» (.6, nội gián): người của {v} dò nàng. Nhẹ *Tránh mặt* · Vừa *Mớm tin giả* · Nặng *Bắt quả tang trình chủ*.
4. T9 «Chủ thử lòng» (.7): gói thuốc để sẵn trên bàn. Nhẹ *Không chạm* · Vừa *Cất giữ cho chủ* · Nặng *Hỏi thẳng chủ*.

**Đại tướng quân — «Khói lửa Nhạn Môn» (dtq_bien)**

1. T5 «Lương thảo» (.5): Hộ bộ giữ lương Nhạn Môn, nhà {v} đứng sau. Nhẹ *Viết thư cho cha* · Vừa *Tâu khi dâng canh* · Nặng *Lời bên gối* — hạn trước kỳ khóa sổ.
2. T6 «Thư huynh trưởng» (.6): trong doanh có kẻ bán tin. Nhẹ *Báo cha bắt* · Vừa *Mớm tin giả* · Nặng *Trình ngài thư huynh*.
3. T8 «Mất một thành» (.8, kẻ thù đánh trả): tội đổ lên cha. Nhẹ *Quỳ xin* · Vừa *Tìm lính gác cổng làm chứng* · Nặng *Tố nhà {v} mở cổng*.

**Nhà buôn muối — «Mua tước cho cha» (muoi_tuoc)**

1. T5 «Người chịu nói giúp» (.5). Đ: bạc, nợ ân, tặng quà. Nhẹ *Biếu lễ* · Vừa *Nhờ Thái hậu* · Nặng *Lời bên gối*.
2. T7 «Con nhà buôn» (.7): yến Trung thu {v} chê xuất thân. Đ: tài nghệ, y phục. Nhẹ *Cười cho qua* · Vừa *Đối một câu thơ* · Nặng *Hiến nghệ trước ngài*.
3. T9 «Tố mua quan» (.9, kẻ thù đánh trả). Nhẹ *Chịu phạt bạc* · Vừa *Trình sổ lễ thật* · Nặng *Tố ngự sử ăn tiền {v}*.

**Cung nữ được sủng hạnh — «Chủ cũ» (cn_chu)**

1. T5 «Chén trà năm xưa» (.5): {v} bắt nàng pha trà trước mặt ngài. Nhẹ *Pha trà* · Vừa *Khéo nhờ ngài* · Nặng *Mời {v} pha cùng*.
2. T7 «Bẫy trong yến» (.7): chén ngọc nứt trong lễ vật. Đ: dò la, tai mắt. Nhẹ *Đổi lễ vật* · Vừa *Tìm kẻ đặt* · Nặng *Để vỡ trước mặt, chỉ tên {v}*.
3. T9 «Vượt bậc» (.9): {v} sa cơ — báo thù hay ban ơn. Nhẹ *Ban ơn* · Vừa *Lạnh nhạt* · Nặng *Xin giáng {v}*.

**Công chúa hòa thân — «Mật lệnh cố quốc» (nc_gian)**

1. T5 «Đường thư Hội Đồng quán» (.5). Nhẹ *Không nhận* · Vừa *Dùng lão Kha* · Nặng *Gài người riêng*.
2. T7 «Mắt của Hoàng thượng» (.7, ngài thử): Nhẹ *Đóng cửa* · Vừa *Tự trình thư* · Nặng *Đổ cho {v}*.
3. T9 «Hai lòng» (.8): Nhẹ *Không gửi* · Vừa *Gửi tin giả* · Nặng *Gửi tin thật*.

**Cháu gái Thái hậu — «Quân cờ của cô mẫu» (ch_co)**

1. T5 «Tai mắt Đức Thọ cung» (.5). Nhẹ *Giữ lễ* · Vừa *Ban ơn cho ma ma* · Nặng *Thay người*.
2. T7 «Hai chủ» (.7): cô mẫu và ngài muốn hai người khác nhau. Đ: đêm, Sủng. Nhẹ *Đứng ngoài* · Vừa *Thưa với cô mẫu* · Nặng *Lời bên gối*.
3. T9 «Lệnh khó» (.8): chôn búp bê ở cung {v}. Nhẹ *Từ khéo* · Vừa *Chôn chỗ khác* · Nặng *Làm theo* (chứng cứ thật, có thể lộ).

**Thầy đồ nghèo — «Danh hiệu Tài nữ» (thd_tho)**

1. T5 «Lời thơ vượt tường cung» (.5): đề thi lọt cho {v}. Đ: tài nghệ Thơ. Nhẹ *Viết lối mình* · Vừa *Nhờ Hàn lâm xem* · Nặng *Tố lộ đề*.
2. T6 «Tập nháp bị trộm» (.6). Nhẹ *Viết lại* · Vừa *Chuộc lại* · Nặng *Lục cung {v}*.
3. T8 «Vòng thi Ngự hoa viên» (.7): Đ: tài nghệ, ngài để ý. Nhẹ *Đọc bài cũ* · Vừa *Đổi bài* · Nặng *Làm thơ tại chỗ* (thi tài, càng lên càng khó, luật 5).

---

## Phụ lục B — Build order for the D build seat (English)

1. KIT REQUEST to B: HUD text chip «Việc tháng» (next to «Sắc phong»), Fold portrait visible without swipe, iPad both panes; MAIN confirms vs OD L1186.
2. Cadence: BAL.arc.trig fb/fr/st → one hồi per month; chapter deadline = hồi count months (+1). Old saves keep old timing (S.st.f14 version flag).
3. Mission layer on j67 hồi: open-hồi dialogue (two-box kit) at month start; hồi options → one flat Nhẹ·Vừa·Nặng + result pools (law 2/3/6; merge same-tier duplicates); per-hồi `ways` list (2–3 daily-life kinds) feeding M.sc «Lợi thế» once a month; «Lỡ dịp» at month end.
4. Night hook: j8 night2 «Xin ân cho gia đình» = the open mission's Nặng when its kind is «xin cho gia tộc» (no new button).
5. Enemy turn: one hồi per chapter flagged enemy-move, fired by jrtrig reasons; defence = E2 «Minh oan».
6. Chapters 1–3: replace nhap14/sung14/tap14 checklists with the 4 story months (§2.4), jtq14 quests become `ways`; keep cnv variant; cnv_mat starts at .5 when ch2 already gave the first notice.
7. Data pass over the 288 road chapters (family by family, law 11): tag each hồi kind + ways + tier mapping; scan script + before/after table.
8. Tests: robot 9 origins × 12 months Fold+iPad: ≥1 mission/month, every daily kind moves ≥1 mission, 0 chains, 0 cost-only tiers.

## Handover
Done: audit (3 origins × 3 months × 3 runs, robot script `audit.js` in this seat's scratchpad; LIVE root index.html, CDN stubbed) + this plan. Not done: nothing else in scope (no code by brief). Next: MAIN shows §2 to sếp → D build seat per Phụ lục B.
~10% xong (kế hoạch xong, chưa dựng) / ~70% chơi được (game hiện tại).
