# E2-SN-INTERMED-2 — strict "keep the asked person" (RV-E2-77 FIX)
PRIORITY #1 CHECK: OD short-names rulings (FOREMAN_E_STATUS RV-E2-73/75/77, «never hide who is asked») | main none (short names not on LIVE) | review/* review/e2-event-short-names-3 (this branch), -2-rv-e2 269873b1 | claims E2-SN-INTERMED (archived), this seat.
depth: worker (no children). Branch review/e2-event-short-names-3: fa3eda5d -> ec2a8252 (normal pushes, no force). Built index.html/sw.js rebuilt in the branch (CDN reachable).

## 1. Strict scan (dev/test/short-names-family-scan.js)
Every option whose full text starts Nhờ/Xin/Cầu xin/Cầu/Mời/Sai/Thỉnh: the short name must contain the asked person or an alias (tì/tỳ/cung nữ, cha/phụ thân, tân đế/vua, lương y/thầy thuốc, sứ đoàn/sứ …; bà/ông/y/nàng only when the full text's person is that pronoun). Exempt: Hoàng thượng/ngài/bệ hạ/vua/ngự giá and leads cho/được/để; lowercase non-title lead = self-act; placeholder person ({v}…) not checkable. «Nhờ X xin/mời/tâu Y» must keep X (else FLIP). «người trong/ở X», «lão X», «thái giám X», «quan X», «Name ma ma» resolve to the specific title.
At fa3eda5d: 1271 ask lines -> 186 hide-WHO + 15 flips = 201 (RV-E2-77 counted ~250+18 with looser first-word matching; the rest were self-acts/aliases). After: **hide-WHO 0, flips 0**.
Word counting (short-names-scan.js): max stays 4 Vietnamese words, but a two-syllable title/proper name (Thái hậu, Hoàng hậu, Tổng quản, Ngự sử, Nội vụ, Kim Hựu Thành, Giang Nam …, list TITLE2) counts as ONE word. Without it RV-77's own example «Xin Thái hậu cử người» (5 syllables) fails BAD. FOREMAN please confirm this reading.
short-names-scan: MISSING 0 BAD 0 (6406 names).

## 2. Rewrites: 210 lines (before/after table below; shards dev/build/sn/*.js only)
| shard | full line | before | after |
|---|---|---|---|
| j67.js | Mời thầy Hàn lâm dạy | Mời Hàn lâm dạy | Mời thầy dạy học |
| j67.js | Nhờ người báo cho Hoàng thượng | Nhờ báo vua | Nhờ người báo vua |
| j67.js | Nhờ người chép hồ sơ | Nhờ chép hồ sơ | Nhờ người sao sổ |
| j67.js | Nhờ người hỏi lấy lại thư | Nhờ lấy lại thư | Nhờ người đòi thư |
| j67.js | Nhờ người xin cho em làm hỏa đầu quân | Xin em vào quân | Nhờ người xin quân |
| j67.js | Xin Nội vụ phủ đổi hắn đi | Xin đổi hắn đi | Xin Nội vụ đổi hắn |
| j67.js | Xin Nội vụ phủ đổi nàng đi | Xin đổi nàng đi | Xin Nội vụ đổi nàng |
| j67.js | Xin ông chỉ một bí mật lớn | Xin một bí mật | Xin ông tiết lộ |
| j67.js | Xin ông tiến cử người kế nhiệm thân với ngươi | Xin tiến cử người | Xin ông cử người |
| j70.js | Nhờ Nội vụ phủ cử bà đỡ của mình | Nhờ cử bà đỡ | Nhờ Nội vụ cử bà đỡ |
| j72.js | Xin Tổng quản cho nàng về hầu cung ngươi | Xin về hầu cung | Xin Tổng quản điều nàng |
| j83.js | Sai cung nữ thân tín mua lén ngoài cung | Sai mua lén | Sai cung nữ mua lén |
| j97.js | Mời cha và huynh cùng vào cung, ngồi chung một mâm | Mời nhà chung mâm | Mời cha huynh ngồi |
| j97.js | Xin Thái hậu cho Tố Nga vào Thượng cung cục | Xin chỗ Tố Nga | Xin Thái hậu cho Tố Nga |
| j97.js | Xin Thái hậu cho nhà ngươi đứng ra lập thương hội cho triều đình | Xin lập thương hội | Xin Thái hậu lập hội |
| j97.js | Xin ma ma cho học nốt bài cuối: cách giữ chìa khóa kho | Xin học bài cuối | Xin ma ma dạy nốt |
| j99succ.js | Xin tân đế ân xá phi tần tiên đế | Xin vua ân xá | Xin tân đế ân xá |
| jact.js | Sai cung nữ đi dò la | Sai đi dò la | Sai cung nữ dò la |
| jcycle.js | Xin Kính sự phòng chép lại cho đúng | Xin chép lại đúng | Xin Kính sự phòng chép lại |
| jkc.js | Sai tỳ nữ nghe ngóng viện ${di.t.toLowerCase()} | Sai dò tin viện | Sai tì dò tin |
| jkc.js | Xin tổ mẫu mời danh sư | Xin mời danh sư | Xin tổ mẫu mời thầy |
| jkc3a.js | Xin cha chuộc huynh trước, rồi mới bàn binh | Chuộc huynh trước | Xin cha chuộc huynh |
| jrd_bd.js | Mời Tổng quản uống trà, hỏi chuyện nghề | Mời bàn chuyện nghề | Mời Tổng quản uống trà |
| jrd_bd.js | Mời em trai {v} tập bắn chung | Mời tập bắn chung | Mời em tập bắn |
| jrd_bd.js | Mời Đạt Lỗ vào cung uống rượu | Mời uống rượu | Mời Đạt Lỗ uống rượu |
| jrd_bd.js | Nhờ Bạc Đồ thắng yên cho các phi tần muốn cưỡi | Nhờ thắng yên ngựa | Nhờ Bạc Đồ thắng yên |
| jrd_bd.js | Nhờ người buôn mang thư hỏi thăm người chăn | Nhờ buôn mang thư | Nhờ người buôn nhắn |
| jrd_bd.js | Sai Bạc Đồ xuống xem rồi về kể | Sai xem về kể | Sai Bạc Đồ xuống xem |
| jrd_bd.js | Xin Thái hậu cử người canh {mh} | Xin cử người gác | Xin Thái hậu cử người |
| jrd_bd.js | Xin Đô hộ cho một trăm kỵ theo sứ | Xin trăm kỵ binh | Xin Đô hộ trăm kỵ |
| jrd_bd2.js | Sai người của ngươi theo hầu thái y đến tận Đại Lý tự | Sai theo thái y | Sai người theo thái y |
| jrd_bd2.js | Sai người dụ quản sự nhà {v} ra khai | Sai dụ quản sự | Sai người dụ quản sự |
| jrd_bd2.js | Sai người dụ quản sự ra khai, hứa tha tội | Sai dụ quản sự | Sai người dụ quản sự |
| jrd_bd2.js | Sai người mua chuộc lính giữ cửa nhỏ | Sai mua chuộc lính | Sai người mua lính |
| jrd_bd2.js | Xin Hộ bộ trả thêm lương cho số bạc đã nhận | Xin trả thêm lương | Xin Hộ bộ trả lương |
| jrd_bd2.js | Xin Nội vụ phủ chuyển nàng sang cung khác | Xin chuyển nàng đi | Xin Nội vụ chuyển nàng |
| jrd_bd2.js | Xin Thượng cung cục cho nàng về một tháng | Xin cho nàng về | Xin Thượng cung cục cho về |
| jrd_bd2.js | Xin phủ Lương Châu tha thuế cho nhà ấy | Xin tha thuế nhà | Xin Lương Châu tha thuế |
| jrd_bd2.js | Xin quan trấn thủ bắt riêng kẻ ấy, không động đến lều | Xin bắt riêng kẻ | Xin trấn thủ bắt riêng |
| jrd_bd2.js | Xin quan trấn thủ đuổi họ đi | Xin đuổi họ đi | Xin trấn thủ đuổi họ |
| jrd_bd2.js | Xin thái y ghi thật điều ông thấy | Xin ghi điều thấy | Xin thái y ghi thật |
| jrd_bd2.js | Xin thái y khám cung nữ trước mặt Thái hậu | Xin khám cung nữ | Xin thái y khám cung nữ |
| jrd_ch.js | Mời Đàm ma ma cùng đọc | Mời cùng đọc | Mời ma ma cùng đọc |
| jrd_ch.js | Nhờ Thái hậu viết một dòng | Nhờ viết một dòng | Nhờ Thái hậu viết dòng |
| jrd_ch.js | Nhờ người nhà báo tin cho Ngự sử về đất phong | Nhờ báo Ngự sử | Nhờ người báo Ngự sử |
| jrd_ch.js | Nhờ nhà ngoại gửi người làm bánh vào | Nhờ ngoại gửi bánh | Nhờ nhà ngoại gửi bánh |
| jrd_ch.js | Sai người mang trà sang tạ lỗi {v} | Sai mang trà tạ | Sai người tạ lỗi |
| jrd_ch.js | Xin Lâm Khải lùi hạn | Xin lùi hạn | Xin Lâm Khải hoãn |
| jrd_ch.js | Xin bà cho họ Lâm một lời đền bù kín | Xin đền bù kín | Xin bà đền bù |
| jrd_ch.js | Xin bà cho được giúp một việc nhỏ | Xin giúp việc nhỏ | Xin bà cho giúp |
| jrd_ch.js | Xin bà một ân điển cho cung mình | Xin ân điển cung | Xin bà ân điển |
| jrd_ch.js | Xin bà để Hoàng thượng chứng | Xin vua chứng kiến | Xin bà vua chứng |
| jrd_ch.js | Xin bà để lại một trang cho họ Lâm | Xin để lại trang | Xin bà chừa trang |
| jrd_ch.js | Xin cô mẫu cho nghĩ một đêm | Xin nghĩ một đêm | Xin cô mẫu nghĩ đêm |
| jrd_ch.js | Xin cô mẫu cho ngồi cùng bàn | Xin ngồi cùng bàn | Xin cô mẫu cùng bàn |
| jrd_ch.js | Xin cô mẫu cho thêm thời gian | Xin thêm thời gian | Xin cô mẫu thêm hạn |
| jrd_ch.js | Xin cô mẫu dạy thêm, chưa nhận | Xin dạy thêm | Xin cô mẫu dạy thêm |
| jrd_ch.js | Xin cô mẫu giao lại việc ấy | Xin giao lại việc | Xin cô mẫu giao việc |
| jrd_ch.js | Xin cô mẫu thử cả hai | Xin thử cả hai | Xin cô mẫu thử hai |
| jrd_ch.js | Xin nàng đưa sổ đất phong để lo | Xin sổ đất phong | Xin nàng đưa sổ |
| jrd_ch.js | Xin phụ thân cho mẫu thân vào cung cùng dịp | Xin mẫu thân vào | Xin cha đón mẫu thân |
| jrd_ch.js | Xin phụ thân giao phủ cho người hợp ý ngươi | Xin giao phủ | Xin cha giao phủ |
| jrd_cn.js | Nhờ cung nữ ấy lấy trộm | Nhờ lấy trộm | Nhờ cung nữ lấy trộm |
| jrd_cn.js | Nhờ lão Ngự sử đồng khoa thúc | Ngự sử thúc giục | Nhờ Ngự sử thúc giục |
| jrd_cn.js | Nhờ lão quản gia làm chứng thay | Quản gia làm chứng | Nhờ quản gia làm chứng |
| jrd_cn.js | Nhờ người trong Hộ bộ đối chiếu | Hộ bộ đối chiếu | Nhờ Hộ bộ đối chiếu |
| jrd_cn.js | Xin Thái hậu cho Tố Nga vào Phật đường | Xin vào Phật đường | Xin Thái hậu vào Phật đường |
| jrd_cn.js | Xin Thái hậu cho nàng ở Đức Thọ cung | Xin ở Đức Thọ | Xin Thái hậu ở Đức Thọ |
| jrd_cn.js | Xin Tố Nga làm chưởng sự cung ngươi | Xin làm chưởng sự | Xin Tố Nga làm chưởng sự |
| jrd_cnv.js | Mời ma ma ngồi, xin dạy lại từ đầu | Xin dạy từ đầu | Mời ma ma dạy lại |
| jrd_cnv.js | Mời ma ma ra nói với người của {v} | Mời bà ra nói | Mời ma ma ra nói |
| jrd_cnv.js | Mời ma ma đứng ra nói | Mời bà đứng ra | Mời ma ma đứng ra |
| jrd_cnv.js | Nhờ ma ma Càn Ninh cung nói giúp | Nhờ bà nói giúp | Nhờ ma ma nói giúp |
| jrd_cnv.js | Nhờ người chép sổ tiệm | Nhờ chép sổ tiệm | Nhờ người chép sổ |
| jrd_cnv.js | Nhờ người dâng ngài một bình trà | Nhờ dâng bình trà | Nhờ người dâng trà |
| jrd_cnv.js | Nhờ người dò ai giữ lại | Nhờ dò ai giữ | Nhờ người dò ai |
| jrd_cnv.js | Nhờ người ngoài cung mua lại một tấm làm chứng | Nhờ mua làm chứng | Nhờ người mua chứng |
| jrd_cnv.js | Nhờ người thân cận ngài nhắc tên | Nhờ nhắc tên | Nhờ người nhắc tên |
| jrd_cnv.js | Nhờ người đồng hương làm chứng | Nhờ đồng hương chứng | Nhờ người làm chứng |
| jrd_cnv.js | Nhờ tiểu thái giám giữ kho mở cửa | Nhờ mở cửa kho | Nhờ thái giám mở kho |
| jrd_cnv.js | Nhờ tiểu thái giám truyền tin cho Hoàng thượng | Nhờ truyền tin vua | Nhờ thái giám báo vua |
| jrd_cnv.js | Sai người báo {mis} một tiếng | Sai báo một tiếng | Sai người báo tin |
| jrd_cnv.js | Sai người ghi lại lời nàng nói | Sai ghi lời nàng | Sai người ghi lời |
| jrd_cnv.js | Sai người mang bạc lo lót trong ngục | Sai lo lót ngục | Sai người lót ngục |
| jrd_cnv.js | Sai người mang áo ấm theo | Sai mang áo ấm | Sai người mang áo |
| jrd_cnv.js | Sai người thân tín lấy một cuốn sổ gốc | Sai lấy sổ gốc | Sai người lấy sổ |
| jrd_cnv.js | Sai người đến Nội vụ phủ đòi đúng lệ | Sai đòi đúng lệ | Sai người đòi lệ |
| jrd_cnv.js | Sai người đến thẳng Nội vụ phủ đòi | Đòi thẳng Nội vụ | Sai người đòi thẳng |
| jrd_cnv.js | Xin Hoàng hậu cho thêm thời gian | Xin thêm thời gian | Xin Hoàng hậu thêm hạn |
| jrd_cnv.js | Xin Nội vụ phủ cho Xuân Đào về hầu cung mình | Xin đòi Xuân Đào | Xin Nội vụ đòi Xuân Đào |
| jrd_cnv.js | Xin Thái y viện cấp thuốc theo lệ | Xin thuốc theo lệ | Xin Thái y viện cấp thuốc |
| jrd_cnv.js | Xin Tổng quản cho bà ra chỗ ấm | Xin chỗ ấm | Xin Tổng quản chỗ ấm |
| jrd_cnv.js | Xin Tổng quản xét lòng ma ma ba mươi năm | Xin xét lòng bà | Xin Tổng quản xét lòng |
| jrd_cnv.js | Xin ma ma dạy phép đòi lệ | Xin học phép lệ | Xin ma ma dạy phép |
| jrd_cnv.js | Xin ma ma một người phụ | Xin một người phụ | Xin ma ma người phụ |
| jrd_cnv.js | Xin ma ma tự giữ đến khi khỏe | Xin bà tự giữ | Xin ma ma tự giữ |
| jrd_cnv.js | Xin ma ma viết tên học trò khác | Xin tiến cử khác | Xin ma ma cử trò |
| jrd_cnv.js | Xin ma ma đứng ra giao | Xin bà đứng ra | Xin ma ma đứng ra |
| jrd_cnv.js | Xin ma ma đừng tiến cử ai | Xin đừng tiến cử | Xin ma ma đừng cử |
| jrd_dtq.js | Nhờ Ngự sử xin Đại Lý tự khanh lui khỏi án | Xin quan lui án | Nhờ Ngự sử xin lui |
| jrd_dtq.js | Nhờ người chép lại bức thư giả | Nhờ chép thư giả | Nhờ người chép thư |
| jrd_dtq.js | Nhờ người trong Hàn lâm viện viết sớ biện | Nhờ viết sớ biện | Nhờ Hàn lâm viết sớ |
| jrd_dtq.js | Sai Ngự thiện phòng dâng ngài canh an thần | Dâng canh an thần | Sai Ngự thiện phòng dâng thang |
| jrd_dtq.js | Xin Hoàng hậu cấm diễu binh trong ngày lễ | Xin cấm diễu binh | Xin Hoàng hậu cấm diễu binh |
| jrd_dtq.js | Xin Nội vụ phủ đưa sổ ban mực | Xin sổ ban mực | Xin Nội vụ đưa sổ |
| jrd_dtq.js | Xin Nội vụ phủ đối chiếu vân giấy | Xin so vân giấy | Xin Nội vụ so giấy |
| jrd_dtq.js | Xin Thái hậu tiến cử lão tướng | Xin cử lão tướng | Xin Thái hậu cử tướng |
| jrd_dtq.js | Xin Thận hình ty tra hỏi công khai | Xin tra công khai | Xin Thận hình ty tra |
| jrd_miss.js | Mời Lưu ma ma và Phùng cô cô cùng ngồi một bàn | Mời cùng ngồi bàn | Mời hai ma ma ngồi |
| jrd_miss.js | Mời Thái hậu ngồi nghe, để lương y nghiệm chén thuốc của nhà buôn ngay giữa điện | Mời nghiệm chén thuốc | Mời Thái hậu xem nghiệm |
| jrd_miss.js | Mời lão Ngự sử đồng khoa của cha đến dự lễ tế | Mời lão dự tế | Mời Ngự sử dự tế |
| jrd_miss.js | Nhờ Hoàng hậu cho hỏi đúng phép | Xin hỏi đúng phép | Nhờ Hoàng hậu hỏi phép |
| jrd_miss.js | Xin Hoàng hậu cho nói lời cuối | Xin nói lời cuối | Xin Hoàng hậu nói lời |
| jrd_miss.js | Xin Hoàng hậu cùng dâng sớ xóa mật ước trước Hoàng thượng | Xin cùng dâng sớ | Xin Hoàng hậu cùng tâu |
| jrd_miss.js | Xin Hoàng hậu xét lại bổng lộc | Xin xét bổng lộc | Xin Hoàng hậu xét bổng |
| jrd_miss.js | Xin Hoàng hậu xếp lại theo phẩm | Xin xếp lại phẩm | Xin Hoàng hậu xếp phẩm |
| jrd_miss.js | Xin Hoàng hậu xử nhẹ cho êm | Xin xử nhẹ | Xin Hoàng hậu xử nhẹ |
| jrd_miss.js | Xin Hoàng hậu xử theo phép | Xin xử theo phép | Xin Hoàng hậu xử phép |
| jrd_miss.js | Xin Hoàng hậu đừng làm lớn | Xin đừng làm lớn | Xin Hoàng hậu êm chuyện |
| jrd_miss.js | Xin cô mẫu cùng ngươi đến thắp hương cho phi tần họ Lâm | Xin cùng thắp hương | Xin cô mẫu thắp hương |
| jrd_muoi.js | Nhờ Hoàng hậu hỏi về tờ sớ | Nhờ hỏi về sớ | Nhờ Hoàng hậu hỏi sớ |
| jrd_muoi.js | Nhờ Hoàng hậu tâu xin kiểm kho | Xin kiểm kho | Nhờ Hoàng hậu kiểm kho |
| jrd_muoi.js | Nhờ Ngự sử xin cho lão khai kín | Xin khai kín | Nhờ Ngự sử xin khai |
| jrd_muoi.js | Nhờ cha báo quan bắt lão trộm sổ | Báo quan bắt lão | Nhờ cha báo quan |
| jrd_muoi.js | Nhờ cha mời Ngự sử đến tận làng | Mời Ngự sử về | Nhờ cha mời Ngự sử |
| jrd_muoi.js | Nhờ người nhà cứu trang sổ ấy | Nhờ nhà cứu sổ | Nhờ người cứu sổ |
| jrd_muoi.js | Nhờ thầy kiện xin sao sổ | Xin sao sổ | Nhờ thầy kiện sao sổ |
| jrd_muoi.js | Nhờ thầy kiện xin xử riêng tội nợ thuế | Xin xử riêng nợ | Nhờ thầy kiện xử riêng |
| jrd_muoi.js | Sai người về Giang Nam tìm lão | Về tìm lão | Sai người tìm lão |
| jrd_muoi.js | Xin cha bán muối rẻ hơn nhà kia | Xin bán muối rẻ | Xin cha bán rẻ |
| jrd_muoi.js | Xin cha chờ, tích công trước | Chờ tích công | Xin cha chờ đã |
| jrd_muoi.js | Xin cha mời Hộ bộ mở kho xem | Mời Hộ bộ xem | Xin cha mời Hộ bộ |
| jrd_muoi.js | Xin cha mời Ngự sử đến kho trước ngày định | Mời Ngự sử trước | Xin cha mời Ngự sử |
| jrd_muoi.js | Xin triều đình đắp, nhà góp bạc | Xin triều đắp đê | Xin triều đình đắp đê |
| jrd_nc.js | Nhờ người nói xấu nhà {v} một câu | Nhờ nói xấu nhà | Nhờ người nói xấu |
| jrd_nc.js | Sai người mang canh đến Dưỡng Tâm điện | Sai mang canh điện | Sai người mang thang |
| jrd_nc.js | Sai người mang trà sữa ra sứ quán | Sai gửi trà sữa | Sai người gửi trà |
| jrd_nc.js | Sai người đến xem {pa} có bị thương | Sai xem thương tích | Sai người xem thương |
| jrd_nc.js | Sai thái giám ra sứ quán hỏi chuyện | Sai hỏi sứ quán | Sai thái giám hỏi sứ quán |
| jrd_nc.js | Xin Hoàng hậu cho nàng được miễn hỏi | Xin miễn hỏi nàng | Xin Hoàng hậu miễn hỏi |
| jrd_nc.js | Xin Nội vụ phủ cho mặc áo bản quốc ngày thường | Xin áo bản quốc | Xin Nội vụ mặc áo |
| jrd_nc.js | Xin Nội vụ phủ cho người lo phụ | Xin người phụ giúp | Xin Nội vụ người phụ |
| jrd_nc.js | Xin Nội vụ phủ đổi chỗ | Xin đổi chỗ | Xin Nội vụ đổi chỗ |
| jrd_nc.js | Xin Nội vụ phủ ứng trước bổng lộc | Xin ứng trước bổng | Xin Nội vụ ứng bổng |
| jrd_nc.js | Xin Thái hậu chỉ dạy nên mặc gì | Xin dạy nên mặc | Xin Thái hậu chỉ dạy |
| jrd_nc.js | Xin Thái hậu đến xem bàn thờ | Mời bà xem thờ | Xin Thái hậu xem thờ |
| jrd_nc.js | Xin huynh đừng bắt muội chọn | Xin đừng bắt chọn | Xin huynh đừng ép |
| jrd_nc.js | Xin mẹ gửi thêm chỉ thêu quê nhà | Xin thêm chỉ thêu | Xin mẹ gửi chỉ |
| jrd_pt.js | Mời em trai {v} cùng Trọng Lữ đọc sách | Mời cùng đọc sách | Mời em cùng đọc |
| jrd_pt.js | Nhờ thứ sử Minh Châu giữ thương thuyền lại | Nhờ giữ thương thuyền | Nhờ thứ sử giữ thuyền |
| jrd_pt.js | Sai người làm đổ rượu lên áo {v} trước giờ yến | Sai làm đổ rượu | Sai người đổ rượu |
| jrd_pt.js | Sai người tung tin: người nhà {v} từng giữ cống phẩm của nước khác | Sai tung tin | Sai người tung tin |
| jrd_pt.js | Xin Hoàng hậu cấm phi tần đứng sau rèm | Xin cấm sau rèm | Xin Hoàng hậu cấm rèm |
| jrd_pt.js | Xin Hồng Lư tự gửi bản sao lệnh về | Xin bản sao lệnh | Xin Hồng Lư tự sao lệnh |
| jrd_pt.js | Xin Nội vụ phủ cho mượn ngọc của kho | Xin mượn ngọc kho | Xin Nội vụ mượn ngọc |
| jrd_pt.js | Xin Thiên văn đài xem ngày gió đổi | Xin xem ngày gió | Xin Thiên văn đài xem gió |
| jrd_pt.js | Xin Thị bạc ty thu cuốn nhật ký theo luật | Xin thu nhật ký | Xin Thị bạc ty thu sổ |
| jrd_pt.js | Xin Tự khanh tạm giữ, đừng gửi | Xin tạm giữ lại | Xin Tự khanh giữ lại |
| jrd_pt.js | Xin thứ sử dò theo hướng ván trôi về | Xin dò theo ván | Xin thứ sử dò ván |
| jrd_pt.js | Xin thứ sử giữ nghiêm theo luật | Xin giữ nghiêm luật | Xin thứ sử giữ luật |
| jrd_pt.js | Xin Đại Hy xử hắn theo luật Đại Hy | Xin xử theo luật | Xin Đại Hy xử hắn |
| jrd_pt2.js | Mời Kim Hựu Thành vào cung, hỏi y muốn gì | Mời y vào hỏi | Mời Kim Hựu Thành hỏi |
| jrd_pt2.js | Mời Từ bộ đến niêm phong tháp ngay | Mời niêm phong tháp | Mời Từ bộ niêm phong |
| jrd_pt2.js | Mời quan Binh bộ thử đao trước mặt ngươi | Mời Binh bộ thử | Mời quan Binh bộ thử |
| jrd_pt2.js | Nhờ Kim Hựu Thành cho mượn thuyền Tân La | Nhờ mượn thuyền | Nhờ Kim Hựu Thành mượn thuyền |
| jrd_pt2.js | Nhờ Kim Hựu Thành chở lén hòm đao lên kinh | Nhờ chở lén hòm | Nhờ Kim Hựu Thành chở lén |
| jrd_pt2.js | Nhờ Tịnh Viên hỏi giúp | Nhờ hỏi giúp | Nhờ Tịnh Viên hỏi |
| jrd_pt2.js | Sai người bắt thái giám ấy tra khảo ngay trong đêm | Sai bắt tra khảo | Sai người bắt thái giám |
| jrd_pt2.js | Xin Binh bộ mở sổ hàng của thuyền hồi môn ra đối chứng | Xin mở sổ hàng | Xin Binh bộ mở sổ |
| jrd_pt2.js | Xin Hoàng hậu cho đếm lại sáu hòm đao | Xin đếm lại hòm | Xin Hoàng hậu đếm hòm |
| jrd_pt2.js | Xin Hoàng hậu cho đối chất ngay | Xin đối chất ngay | Xin Hoàng hậu đối chất |
| jrd_pt2.js | Xin Hồng Lư tự lập danh sách người mất | Xin lập danh sách | Xin Hồng Lư tự lập sổ |
| jrd_pt2.js | Xin Hộ bộ một tờ phê thả hòm | Xin tờ phê thả | Xin Hộ bộ tờ phê |
| jrd_pt2.js | Xin sứ đoàn cho y ngồi cạnh thầy | Xin y ngồi cạnh | Xin sứ đoàn cho ngồi |
| jrd_pt2.js | Xin thầy cho chép thêm, gửi chuyến sau | Xin chép thêm kinh | Xin thầy chép thêm |
| jrd_pt2.js | Xin thứ sử dán cáo thị: triều đang lo | Xin dán cáo thị | Xin thứ sử dán cáo |
| jrd_td.js | Nhờ Ngự sử nộp bản sớ gốc có son phê | Nhờ nộp sớ gốc | Nhờ Ngự sử nộp sớ |
| jrd_td.js | Nhờ Ngự sử xin Binh bộ sao y có đóng dấu | Xin bản sao y | Nhờ Ngự sử xin sao |
| jrd_td.js | Nhờ Ngự sử xin mời sư chùa Giang Nam làm chứng tờ cung khai | Mời sư làm chứng | Nhờ Ngự sử mời sư |
| jrd_td.js | Nhờ lão Ngự sử môn sinh cũ của cha nói thay | Ngự sử nói thay | Nhờ Ngự sử nói thay |
| jrd_td.js | Nhờ lão quan bộ Lễ dâng sớ trước | Lễ quan dâng sớ | Nhờ quan dâng sớ |
| jrd_td.js | Nhờ lão quản gia nộp thêm lời khai của thư lại | Nhờ lão nộp khai | Nhờ quản gia nộp khai |
| jrd_td.js | Nhờ người thế giao đứng đơn xin trả ruộng hương hỏa | Xin ruộng hương hỏa | Nhờ người đứng đơn |
| jrd_td.js | Nhờ người đối chiếu triện | Nhờ đối chiếu triện | Nhờ người so triện |
| jrd_td.js | Nhờ người đối chiếu với ấn thật ở Binh bộ | Nhờ đối chiếu ấn | Nhờ người so ấn |
| jrd_td.js | Nhờ người đủ cao xin giữ sổ | Xin quan giữ sổ | Nhờ người giữ sổ |
| jrd_td.js | Nhờ ông dò trong Ngự sử đài | Dò Ngự sử đài | Nhờ ông dò Ngự sử |
| jrd_td.js | Sai người xuống Giang Nam | Sai xuống Giang Nam | Sai người đi Giang Nam |
| jrd_td.js | Sai người đưa bà về, gửi lễ | Đưa bà gửi lễ | Sai người đưa bà |
| jrd_td.js | Xin Ngự sử đừng cho hắn lên | Xin đừng cho lên | Xin Ngự sử chặn hắn |
| jrd_td.js | Xin nàng để Hoàng thượng ghi lời khai | Xin để vua ghi | Xin nàng khai ngự tiền |
| jrd_thd.js | Nhờ Hàn lâm viện viết lời bình | Nhờ viết lời bình | Nhờ Hàn lâm viết bình |
| jrd_thd.js | Nhờ hắn đưa {n1} vào thành | Nhờ đưa vào thành | Nhờ hắn đưa vào |
| jrd_thd.js | Nhờ người dò kẻ đốt | Nhờ dò kẻ đốt | Nhờ người dò kẻ |
| jrd_thd.js | Xin Chưởng viện cho cả hai hồi tị | Xin hồi tị | Xin Chưởng viện hồi tị |
| jrd_thd.js | Xin Hàn lâm viện cấm bản in lén | Xin cấm in lén | Xin Hàn lâm cấm in |
| jrd_thd.js | Xin Hàn lâm viện thử giấy | Xin thử giấy | Xin Hàn lâm thử giấy |
| jrd_thd.js | Xin Thái hậu cho dự | Xin được dự thi | Xin Thái hậu dự thi |
| jrd_thd.js | Xin Thái hậu cho viết xong rồi thưa | Xin cho viết xong | Xin Thái hậu viết xong |
| jrd_tt.js | Mời cha và Hoàng hậu ra Noãn các | Mời ra Noãn các | Mời cha Hoàng hậu |
| jrd_tt.js | Nhờ người ở Lại bộ lên tiếng | Nhờ Lại bộ giúp | Nhờ Lại bộ lên tiếng |
| jrd_tt.js | Nhờ thái giám Nội vụ phủ tra | Nội vụ tra sổ | Nhờ Nội vụ tra sổ |
| jrd_tt.js | Xin Hoàng hậu bỏ qua cho cả hai | Xin tha cả hai | Xin Hoàng hậu bỏ qua |
| jrd_tt.js | Xin cha cho ngươi đứng hàng đầu | Xin đứng hàng đầu | Xin cha xếp đầu |
| jrd_tt.js | Xin cha ghi cả hai | Xin ghi cả hai | Xin cha ghi hai |
| jreign.js | Cầu người đứng đầu phe che chở | Cầu phe che chở | Cầu người che chở |
| jreign.js | Nhờ người Nội vụ phủ chuyển thư | Nội vụ chuyển thư | Nhờ Nội vụ chuyển thư |
| jroute.js | Sai người đổi bát nước | Sai đổi bát nước | Sai người đổi nước |
| jstory.js | Xin Thái y viện nhận ông làm người sắc thuốc | Xin nhận sắc thuốc | Xin Thái y viện nhận |
| jtruth.js | Mời Thái y nghiệm hình nhân | Mời nghiệm hình nhân | Mời Thái y nghiệm bùa |

## 3. Own random 150 sample (LCG seed 20261203, all 6406 shard pairs)
6 bad = 4.0 % (#22 «Tìm xin chỗ dựa», #29 «Hoàng hậu xóa khoản» (Hoàng hậu is the actor, left), #53, #75, #118, #129). 5 fixed in 2b5bef20. <=5 % pass.
Note: ~200 family lines have a short name that starts with the person instead of the ask verb («Xin Thái hậu lên tiếng» -> «Thái hậu lên tiếng»): the person is kept and acts, not rewritten.

## 4. Fronts (B card r7 1d2eb585 merged LOCALLY in a throwaway worktree, not committed; built with CTM_IMG_BASE empty)
- kit-hand-sn.js: PASS Fold 755x1000 + iPad 1180x820 (short name on the front, whole line on the back).
- kit-q72-back.js (real Việc nhờ asks, 6 lives x 2 devices): PASS.
- own probe (3-card hands with the 6 widest new names on each device): 12 cards, no overflow, pageerror 0. A 30-/90-name run crashed the browser (shared memory limit), so only 6 names x 2 devices were measured — widest names only.
- NOT done: UI-tour shots of Bàn bài / event pop-up (E has no Cloudflare key). MAIN/C-LOOK-1 shoot the tour at branch sha ec2a8252 (+ r7 merge). Bàn bài and event pop-ups use the same kitHand face, so the probe covers them structurally.
## 5. quickcheck on the SN build WITHOUT r7 (sha ec2a8252 vs live 48a27e70)
QUICKCHECK core PASS (open 2061 ms, old save ok, perf render 260/222, tab 327/344, buổi 1625/1259). Gates FAIL overall on this box: 60-mk-layer-scan (sparse worktree has no dev/art/mkfit), 90-button-crawl timeout rc=143 (600 s), 92b look-family 1, 95 fix-6 2, 96 text-hygiene 1 / noise-day (0 of 3 game days; robot lives killed by the shared-memory limit), anchor-table. I did NOT compare these with LIVE; they look environmental (mkfit missing, timeouts, OOM kills) but I have not proved it — the reviewer should re-run on a full checkout. My change is names only (data shards + 2 test scripts).
## 6. Notes
- MAIN pushed LIVE 48a27e70 (restack every READY): this branch is still based on 269873b1/b11f392e; the lander must restack/rebuild.
- rt-serve-build.sh has no --deepen=300 line in this tree; nothing changed there.
