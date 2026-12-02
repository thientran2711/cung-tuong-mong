# E2-SN-INTERMED — short names keep WHO is asked (law 11 family «Nhờ/Xin/Cầu/Mời/Sai + person + act»)
PRIORITY #1 CHECK: dev/handover/briefs/E2-SN-FIX-COMMON.md line 2 | main none (o.sn data only) | review/* review/e2-event-short-names-2-rv-e2 269873b1 (RV-E2-75 PASS) | claims E2-SN-INTERMED (this seat).

Branch review/e2-event-short-names-3 (from 269873b1, shard files dev/build/sn/*.js + scan dev/test/short-names-family-scan.js only).

## Scan (dev/test/short-names-family-scan.js)
Family = full line starts with Nhờ/Xin/Cầu/Mời/Sai + a person (lexicon of 80+ titles/placeholders): 920 lines. FLIP = the short name neither starts with an ask verb nor names the asked person.
**Before 145 flips → after 0.** (RV-E2-75 counted 370 «dropped intermediary»; 225 of them were self-acts «Xin + own act» (Xin thử một mũi tên, Xin ở lại hầu chủ…) or already named the person (Hoàng hậu nói giúp), which are correct and left alone.)
short-names-scan.js (coverage/quality): MISSING 0 BAD 0 on 6406 names. Same act = same name: all 9 «ask Thái hậu for a word» lines are now one name «Xin Thái hậu giúp» (was also «Thái hậu nói giúp»).

## Before / after — family flips (145)
| shard | full line | before | after |
|---|---|---|---|
| j4.js | Xin cho hắn ra biên ải | Cho ra biên ải | Xin hắn ra biên |
| j54.js | Xin Hoàng thượng cho con lấy người con thương (${love.name}) | Gả người con thương | Xin vua ban hôn |
| j67.js | Nhờ người dò nhà {v} vì sao nói vậy | Dò nguyên do | Nhờ người dò hỏi |
| j7.js | Mời thái y, vẫn dự yến | Vẫn dự yến | Mời thái y đến |
| j72.js | Sai người mặc cả, chuộc rẻ hơn | Mặc cả chuộc rẻ | Sai người mặc cả |
| j96.js | Nhờ người gửi trả tín vật, dặn chàng quên mình | Gửi trả tín vật | Nhờ người trả vật |
| j96.js | Sai cung nữ chuyển lời: “Đừng tìm ta” | Nhắn đừng tìm ta | Sai tì nhắn lời |
| j97.js | Xin ngài cho cha và vua cùng giữ một nửa binh phù | Chia nửa binh phù | Xin vua chia phù |
| j99succ.js | Xin tân đế ân xá phi tần tiên đế | Ân xá phi tần | Xin vua ân xá |
| jkc.js | Sai tỳ nữ ngáng chân thứ muội | Ngáng chân thứ muội | Sai tì ngáng chân |
| jkc3.js | Nhờ ${ba.name} nói khéo với nhà trai | Nói khéo nhà trai | Nhờ người nói khéo |
| jkc3a.js | Xin cha dâng một phần, giữ một phần | Dâng một phần | Xin cha chia phần |
| jkc3a.js | Xin cha tự dâng, cho học trò đứng tên cùng | Học trò đứng tên | Xin cha dâng chung |
| jorigins.js | Nhờ sứ đoàn nhắn: ta vẫn bình an | Nhắn vẫn bình an | Nhờ sứ nhắn tin |
| jrd_bd.js | Mời {v} xuống chuồng xem tận mắt | Xuống chuồng xem | Mời họ xem chuồng |
| jrd_bd.js | Nhờ Bạc Đồ đánh dấu con dao, để nguyên chỗ | Đánh dấu con dao | Nhờ Bạc Đồ ghi |
| jrd_bd.js | Nhờ lão chép một bản sai các đồn | Chép bản sai lạc | Nhờ lão chép bản |
| jrd_bd.js | Sai Bạc Đồ mang nước và áo ấm theo ngài | Mang nước áo ấm | Sai Bạc Đồ hầu |
| jrd_bd.js | Sai người theo dõi Đạt Lỗ | Theo dõi Đạt Lỗ | Sai người theo dõi |
| jrd_bd.js | Sai người đưa {mh} vào đền Hỏa Tiên ngoài thành | Gửi đền Hỏa Tiên | Sai người gửi đền |
| jrd_bd.js | Xin Hoàng thượng cho thần thiếp viết thư cho các đại quý tộc | Viết thư đại tộc | Xin phép viết thư |
| jrd_bd.js | Xin Hoàng thượng đáp: {mh} là khách của Đại Hy | Đáp là khách | Xin vua đáp khách |
| jrd_bd.js | Xin Thái bộc giữ mọi xe ở sau | Giữ xe ở sau | Thái bộc giữ xe |
| jrd_bd.js | Xin ngài cưỡi trong Tây Uyển thôi | Chỉ cưỡi Tây Uyển | Xin ngài cưỡi gần |
| jrd_bd.js | Xin ngài xuống ngựa hỏi dân | Xuống ngựa hỏi dân | Xin ngài xuống ngựa |
| jrd_bd.js | Xin Đô hộ cho một trăm kỵ theo sứ | Mượn trăm kỵ binh | Xin trăm kỵ binh |
| jrd_bd2.js | Sai cung nữ lặng lẽ giữ lấy chiếc chén | Giữ lấy chiếc chén | Sai tì giữ chén |
| jrd_bd2.js | Sai cung nữ mang cơm và một lời vào ngục | Gửi cơm vào ngục | Sai tì gửi cơm |
| jrd_bd2.js | Sai người dụ quản sự nhà {v} ra khai | Dụ quản sự khai | Sai dụ quản sự |
| jrd_bd2.js | Sai người dụ quản sự ra khai, hứa tha tội | Dụ quản sự khai | Sai dụ quản sự |
| jrd_bd2.js | Sai người mua chuộc lính giữ cửa nhỏ | Mua chuộc lính gác | Sai mua chuộc lính |
| jrd_ch.js | Nhờ Tổng quản cấm hộp ra cổng ba ngày | Cấm hộp ra cổng | Tổng quản cấm hộp |
| jrd_ch.js | Nhờ Tổng quản đổi người giữ cửa | Đổi người giữ cửa | Tổng quản đổi người |
| jrd_ch.js | Nhờ nhà ngoại cho người canh cửa Ngự sử đài | Canh cửa Ngự sử | Nhà ngoại canh cửa |
| jrd_ch.js | Nhờ nhà ngoại đối chiếu nét chữ với sổ Hàn lâm | Đối chiếu nét chữ | Nhà ngoại đối chiếu |
| jrd_ch.js | Xin Hoàng thượng cho đặt ấn ở Phụng Tiên điện | Đặt ấn Phụng Tiên | Xin vua đặt ấn |
| jrd_ch.js | Xin Hoàng thượng chuẩn cho lương y họ Tôn ở lại bên cô mẫu | Giữ lương y Tôn | Xin giữ thầy thuốc |
| jrd_ch.js | Xin Hoàng thượng triệu cả hai | Vua triệu cả hai | Xin vua triệu hai |
| jrd_ch.js | Xin bà để hai cháu cùng giữ | Chia đều hai cháu | Xin bà chia đều |
| jrd_ch.js | Xin bà đừng hỏi nữa, hai cháu tự hòa | Để hai cháu hòa | Xin bà đừng hỏi |
| jrd_ch.js | Xin phụ thân để họ tự bầu | Để họ tự bầu | Xin cha để bầu |
| jrd_cn.js | Nhờ đồng liêu cũ kể chuyện thật | Bạn cũ kể thật | Bạn cũ kể thật |
| jrd_cn.js | Sai {maid} đốt lò, mang trà mới | Pha trà mới | Sai tì pha trà |
| jrd_cn.js | Xin cho Tố Nga mặc áo sạch ra trình | Mặc áo sạch trình | Tố Nga ra trình |
| jrd_cn.js | Xin cho nàng về quê dưỡng bệnh | Về quê dưỡng bệnh | Xin nàng về quê |
| jrd_cn.js | Xin ngài đốt hết trước mặt mọi người | Đốt trước mọi người | Xin ngài đốt hết |
| jrd_cnv.js | Sai người dò xem ai bị hỏi trước | Dò ai bị hỏi | Sai người dò hỏi |
| jrd_cnv.js | Sai người thân tín đem đi, dặn không mở | Gửi đi dặn kín | Sai người gửi kín |
| jrd_cnv.js | Sai người tin cẩn vào ngục gặp bà | Cho người vào ngục | Sai người vào ngục |
| jrd_cnv.js | Sai thái giám cung mình mang tờ đòi minh oan cho Xuân Đào | Gửi tờ minh oan | Sai giám gửi tờ |
| jrd_cnv.js | Xin thái y bắt mạch làm chứng | Bắt mạch làm chứng | Thái y bắt mạch |
| jrd_dtq.js | Nhờ cha nộp hết bạc vào Hộ bộ, xin triều lo | Nộp bạc Hộ bộ | Nhờ cha nộp bạc |
| jrd_dtq.js | Nhờ huynh trưởng hỏi Hàn lâm học sĩ về giấy mực | Hỏi học sĩ giấy | Nhờ huynh hỏi giấy |
| jrd_dtq.js | Nhờ huynh trưởng nộp mẫu chữ của ký thất | Nộp mẫu chữ | Nhờ huynh nộp chữ |
| jrd_dtq.js | Nhờ huynh trưởng xin học sĩ già đối chiếu nét chữ | Đối chiếu nét chữ | Nhờ huynh đối chiếu |
| jrd_dtq.js | Nhờ huynh trưởng đưa hắn đến Hình bộ | Đưa hắn Hình bộ | Nhờ huynh đưa hắn |
| jrd_dtq.js | Nhờ huynh trưởng đưa thẳng vào Hình bộ | Đưa thẳng Hình bộ | Nhờ huynh đưa thẳng |
| jrd_dtq.js | Nhờ người dò ba tờ sớ | Dò ba tờ sớ | Nhờ người dò sớ |
| jrd_dtq.js | Nhờ {eun} dâng ngài danh sách trăm thân binh | Dâng danh sách lính | Nhờ người dâng sổ |
| jrd_dtq.js | Sai người lấy mẫu mực ở cung {v} | Lấy mẫu mực | Sai người lấy mẫu |
| jrd_dtq.js | Xin Tổng quản giữ hắn trong cung | Giữ hắn trong cung | Tổng quản giữ hắn |
| jrd_dtq.js | Xin ngài giao cho {eun} mang | Giao người mang đi | Xin ngài giao người |
| jrd_miss.js | Mời huynh cùng quỳ dâng sổ phủ lên Hoàng thượng | Cùng quỳ dâng sổ | Mời huynh cùng quỳ |
| jrd_miss.js | Mời {v} cùng nói chuyện năm xưa trước Hoàng hậu | Nói chuyện năm xưa | Mời họ nói xưa |
| jrd_miss.js | Xin Hoàng thượng cho viết thư khuyên cha thu mật lệnh, đóng cả ấn Đại Hy | Viết thư khuyên cha | Xin viết thư cha |
| jrd_miss.js | Xin {mis} cùng đứng dưới mái hiên | Cùng đứng mái hiên | Xin nàng đứng cùng |
| jrd_miss.js | Xin để {v} đứng cạnh mình | Để nàng đứng cạnh | Xin nàng đứng cạnh |
| jrd_muoi.js | Mời {v} cùng góp bạc cứu làng | Góp bạc cứu làng | Mời họ góp bạc |
| jrd_muoi.js | Nhờ cha giao cho Tuần diêm Ngự sử | Giao Tuần diêm | Nhờ cha giao thẳng |
| jrd_muoi.js | Nhờ cha nộp sổ lên Hình bộ | Nộp sổ Hình bộ | Nhờ cha nộp sổ |
| jrd_muoi.js | Nhờ cha đưa hai tờ cho Tuần diêm Ngự sử | Đưa tờ Ngự sử | Nhờ cha đưa tờ |
| jrd_muoi.js | Nhờ huynh trưởng cải trang vào kho | Cải trang vào kho | Nhờ huynh cải trang |
| jrd_muoi.js | Nhờ huynh trưởng hỏi quê từng người | Hỏi quê từng người | Nhờ huynh hỏi quê |
| jrd_muoi.js | Nhờ huynh trưởng thuê người chép sổ | Thuê người chép sổ | Nhờ huynh thuê người |
| jrd_muoi.js | Nhờ huynh trưởng trả gấp đôi để dân nói thật | Trả gấp đôi | Nhờ huynh trả đôi |
| jrd_muoi.js | Nhờ huynh trưởng về huyện đếm lại | Về huyện đếm lại | Nhờ huynh về huyện |
| jrd_muoi.js | Nhờ người nhà cứu trang sổ ấy | Cứu trang sổ | Nhờ nhà cứu sổ |
| jrd_muoi.js | Sai người dò chủ nợ | Dò chủ nợ | Sai người dò nợ |
| jrd_muoi.js | Sai người ra chợ mua một bao | Mua một bao | Sai người mua bao |
| jrd_muoi.js | Xin cha dâng nguyên rương sổ lên Hộ bộ | Dâng cả rương sổ | Xin cha dâng rương |
| jrd_muoi.js | Xin cha dâng sổ kho thóc lên Hộ bộ | Dâng sổ kho thóc | Xin cha dâng kho |
| jrd_muoi.js | Xin cha dâng sổ ruộng, cho dân chuộc | Dâng sổ ruộng | Xin cha dâng ruộng |
| jrd_muoi.js | Xin cha lên chùa làm lễ sám hối | Lên chùa sám hối | Xin cha sám hối |
| jrd_muoi.js | Xin cha lập kho nghĩa cho các làng | Lập kho nghĩa | Xin cha lập kho |
| jrd_muoi.js | Xin cha mua giống chịu hạn phát cho dân | Mua giống chịu hạn | Xin cha mua giống |
| jrd_muoi.js | Xin cha mở kho muối giá rẻ cho dân | Mở kho muối rẻ | Xin cha phát muối |
| jrd_muoi.js | Xin cha mở kho ngay từ đầu | Mở kho từ đầu | Xin cha mở kho |
| jrd_muoi.js | Xin cha mở sổ nhà ra đối chiếu | Mở sổ đối chiếu | Xin cha mở sổ |
| jrd_muoi.js | Xin triều đình đắp, nhà góp bạc | Triều đắp nhà góp | Xin triều đắp đê |
| jrd_muoi.js | Xin {eun} chép giúp ngạch muối các năm | Chép ngạch muối | Xin người chép muối |
| jrd_nc.js | Nhờ người hỏi xem ai thẩm án | Dò người thẩm án | Nhờ người dò án |
| jrd_nc.js | Nhờ {pa} giữ y lại hỏi | Giữ y hỏi lại | Nhờ họ giữ y |
| jrd_nc.js | Sai người mang canh đến Dưỡng Tâm điện | Mang canh đến điện | Sai mang canh điện |
| jrd_nc.js | Sai người mang thuốc đến thăm | Mang thuốc đến thăm | Sai người mang thuốc |
| jrd_nc.js | Sai người mang trà sữa ra sứ quán | Gửi trà sữa quán | Sai gửi trà sữa |
| jrd_nc.js | Sai người đổi rượu thành nước trà | Đổi rượu thành trà | Sai người đổi rượu |
| jrd_nc.js | Sai thái giám mang trà ra sứ quán | Gửi trà sứ quán | Sai giám gửi trà |
| jrd_nc.js | Xin Hoàng thượng cho gặp {pa} trong buổi gia lễ ở nội điện | Gặp trong gia lễ | Xin vua cho gặp |
| jrd_nc.js | Xin Hoàng thượng cho thư {mh} đi đường quan | Thư đi đường quan | Xin thư đường quan |
| jrd_nc.js | Xin Hoàng thượng cho thư đi đường quan | Thư đi đường quan | Xin thư đường quan |
| jrd_nc.js | Xin Hoàng thượng cho {pa} thấy ngươi bình yên | Cho thấy bình yên | Xin cho họ thấy |
| jrd_nc.js | Xin Hoàng thượng cho đưa hắn đến Binh bộ khai | Đưa hắn đi khai | Xin đưa hắn khai |
| jrd_nc.js | Xin Hoàng thượng nghe lời đòi của {land} | Nghe lời đòi ấy | Xin vua nghe lời |
| jrd_nc.js | Xin Nội vụ phủ cho mặc áo bản quốc ngày thường | Mặc áo bản quốc | Xin áo bản quốc |
| jrd_nc.js | Xin cho {pa} chịu phạt bổng, bồi hươu | Phạt bổng đền hươu | Xin phạt bổng hươu |
| jrd_nc.js | Xin cho {pa} vào thăm cung ngươi trước | Cho vào thăm cung | Xin họ vào thăm |
| jrd_nc.js | Xin ngài cho {pa} múa bằng kiếm gỗ | Cho múa kiếm gỗ | Xin họ múa kiếm |
| jrd_nc.js | Xin ngài thêm một điều: mỗi năm một sứ đoàn, mang theo thư nhà của ngươi | Mỗi năm có sứ | Xin sứ mỗi năm |
| jrd_nc.js | Xin ngài viết: nàng là cầu của hai nước | Viết nàng làm cầu | Xin viết làm cầu |
| jrd_nc.js | Xin ngài viết: nàng là phi của trẫm | Viết nàng làm phi | Xin viết làm phi |
| jrd_pt.js | Xin Tự khanh mang lệnh lên Hoàng thượng | Mang lệnh lên vua | Tự khanh trình lệnh |
| jrd_pt.js | Xin cho họ ở lại Minh Châu chữa bệnh, chờ thuyền về | Cho ở chữa bệnh | Xin họ ở lại |
| jrd_pt.js | Xin thứ sử ghi tên người đã mở rương | Ghi tên người mở | Thứ sử ghi tên |
| jrd_pt.js | Xin đại sứ bán sách của sứ đoàn lấy ngọc | Bán sách lấy ngọc | Nhờ sứ bán sách |
| jrd_pt2.js | Sai người bắt thái giám ấy tra khảo ngay trong đêm | Bắt tra khảo đêm | Sai bắt tra khảo |
| jrd_pt2.js | Sai người lén đặt một lá bùa của Đạo quán dưới gối cung nữ của {v}, rồi xin khám | Đặt bùa tố ngược | Sai người đặt bùa |
| jrd_pt2.js | Sai người tráo đan độc vào hộp quà Quán chủ dâng, rồi tố | Tráo đan tố ngược | Sai người tráo đan |
| jrd_pt2.js | Sai người xuống chùa bến hỏi ai đã nhặt sỏi | Hỏi ai nhặt sỏi | Sai người hỏi sỏi |
| jrd_pt2.js | Sai {maid} dò xem ai đã báo quan | Dò ai báo quan | Sai tì dò tin |
| jrd_pt2.js | Sai {maid} ra nhận thư, hẹn gặp ở chùa | Hẹn gặp ở chùa | Sai tì nhận thư |
| jrd_pt2.js | Sai {maid} xem sổ hàng trên thuyền y | Xem sổ hàng thuyền | Sai tì xem sổ |
| jrd_pt2.js | Xin ngài giao phường Tân La cho Kim Hựu Thành giữ, dưới Thị bạc ty | Giao phường cho y | Xin ngài giao phường |
| jrd_td.js | Nhờ Ngự sử già nhắc khéo quan Đại Lý tự | Nhắc khéo Đại Lý | Ngự sử nhắc khéo |
| jrd_td.js | Nhờ Ngự sử xin gọi thợ khắc ấn lên công đường | Gọi thợ khắc ấn | Ngự sử gọi thợ |
| jrd_td.js | Nhờ Ngự sử xin gọi thợ khắc ấn ra đối chất | Gọi thợ khắc ấn | Ngự sử gọi thợ |
| jrd_td.js | Nhờ Ngự sử xin đối chiếu sổ xuất ấn Binh bộ | Đối chiếu sổ ấn | Ngự sử đối chiếu |
| jrd_td.js | Nhờ người quen xếp sổ ấy lên xe gần lối đi | Xếp sổ lên xe | Nhờ người xếp sổ |
| jrd_td.js | Nhờ người thế giao đứng tên dâng thay | Đứng tên dâng thay | Nhờ người đứng tên |
| jrd_td.js | Nhờ {foe} nói với họ hàng | Nói với họ hàng | Nhờ người nói giúp |
| jrd_td.js | Sai người dâng canh, không nhắc án | Dâng canh lặng lẽ | Sai người dâng ngầm |
| jrd_td.js | Sai {maid} ra cửa cung nghe ngục tốt thuật lại | Nghe ngục tốt kể | Sai tì nghe ngục |
| jrd_td.js | Xin Hoàng thượng cho {foed} chỉ đứng hỏi như người bị cáo | Đứng như bị cáo | Xin chỉ đứng hỏi |
| jrd_td.js | Xin Hoàng thượng giao em cho phó tướng | Giao em phó tướng | Xin giao em tướng |
| jrd_td.js | Xin nàng để Hoàng thượng ghi lời khai | Để vua ghi khai | Xin để vua ghi |
| jrd_thd.js | Mời {v} ra đề cho bọn trẻ | Ra đề cho trẻ | Mời họ ra đề |
| jrd_thd.js | Nhờ {dad} viết thư giải nghĩa | Viết thư giải nghĩa | Nhờ cha viết giải |
| jrd_thd.js | Xin Hoàng thượng cho chấm lại công khai | Chấm lại công khai | Xin vua chấm lại |
| jrd_thd.js | Xin Hoàng thượng cho chấm tên che | Chấm bài che tên | Xin vua chấm kín |
| jrd_thd.js | Xin Thái hậu cho viết xong rồi thưa | Viết xong rồi thưa | Xin cho viết xong |
| jrd_thd.js | Xin ngài giữ sách trong Ngự thư phòng | Giữ sách Ngự thư | Xin ngài giữ sách |
| jrd_thd.js | Xin nàng đổi lấy lời khai về Thị lang | Đổi lời khai nàng | Xin nàng đổi khai |
| jrd_tt.js | Nhờ người dò ai đang nắm phủ | Dò ai nắm phủ | Nhờ người dò phủ |
| jrd_tt.js | Xin để Hoàng thượng chọn người hiền | Để vua chọn hiền | Xin để vua chọn |
| jstory.js | Nhờ ${S.maid?S.maid.name:"cung nữ thân tín"} giấu ông trong kho củi | Giấu ông kho củi | Nhờ tì giấu ông |
| jveil.js | Sai người mua lén ngoài cung | Mua lén ngoài cung | Sai người mua lén |

## Stock names split («Làm ngơ» ×15 / «Khước từ» ×6 → only where the act is that) (18)
| shard | full line | before | after |
|---|---|---|---|
| jrd_nc.js | Để mặc soát, không nói gì | Làm ngơ | Mặc cho soát |
| jrd_cnv.js | Im lặng, không động đến {v} | Làm ngơ | Không động đến họ |
| jrd_cn.js | Không nói gì về sổ | Làm ngơ | Im về sổ sách |
| jrd_cn.js | Không đáp, để hắn tự lo | Làm ngơ | Để hắn tự lo |
| jrd_cn.js | Để mặc, giữ tay sạch | Làm ngơ | Giữ tay sạch |
| jrd_cn.js | Để mặc, không dính vào Thái y viện | Làm ngơ | Tránh Thái y viện |
| jrd_cn.js | Để mặc, không đụng thư nhà người | Làm ngơ | Không đụng thư nhà |
| jrd_cn.js | Để mặc, tin vào án đã khép | Làm ngơ | Tin án đã khép |
| jrd_cn.js | Nhờ đồng liêu cũ kể chuyện thật | Bạn cũ kể thật | Nhờ đồng liêu kể |
| j67.js | Mặc kệ, đây không phải chuyện của ngươi | Làm ngơ | Mặc kệ chuyện ấy |
| j67.js | Đã chép sẵn, mặc kệ | Làm ngơ | Mặc kệ bản chép |
| j67.js | Từ chối, trả lại quà | Khước từ | Trả lại quà |
| j67.js | Từ chối, chọn con đường trong cung | Khước từ | Chọn đường trong cung |
| j67.js | Từ chối, ở với chủ | Khước từ | Ở lại với chủ |
| j67.js | Không dám, sợ mang họa | Khước từ | Chối vì sợ họa |
| jrd_thd.js | Không nói gì với y | Làm ngơ | Không nói với y |
| jrd_thd.js | Để mặc kho đốt quyển | Làm ngơ | Mặc kho cháy |
| jrd_thd.js | Để mặc, sớ tự chìm | Làm ngơ | Để sớ tự chìm |

## FRONT CHECK (B card r7 1d2eb585 merged LOCALLY in scratch, never pushed; site rebuilt)
Fold 755x1000 + iPad 1180x820, real card faces with the real changed lines (shots h755-1 / h1180-1 looked): faces «Xin cha sám hối · Nhờ sứ bán sách · Ngự sử gọi thợ · Xin Thái hậu giúp», 1–2 lines, no overflow; hands 1–2 front=sn, sn missing/bad 0 on both devices. Hand 3 on Fold not finished (box timeout 500 s, build is slow) — same code path.
Scans: short-names-scan.js MISSING 0 BAD 0 (6406 names) · short-names-family-scan.js flips 0.
RV READY: review/e2-event-short-names-3 @ fa3eda5d (from 269873b1; shards + dev/test/short-names-family-scan.js only; no built files, no kit code).
~ 95% xong / ~ 0% chơi được (visible only after r7 lands).
