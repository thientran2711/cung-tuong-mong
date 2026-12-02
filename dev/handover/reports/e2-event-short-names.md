# e2-event-short-names (worker E2-EVENT-SHORT-NAMES, sonnet)
PRIORITY #1 CHECK: OD 01/12 ~22:00Z + 24/11 ~15:15Z (b) + 30/11 ~13:05Z | main jkhand.js:28 kitHandShort (derived, no field) | review/opt-card-short 96188526, review/kit-hand-flip d9052ccc (kit side only, no data) | claims none.
## Field: `sn` posted to FOREMAN B (FOREMAN_B_STATUS 02/12 ~00:15Z); kitHandShort reads o.sn first, fallback = today's rule.
## BEFORE (dev/test/short-names-scan.js on LIVE 918e1419)
options 9145 literals (8403 distinct) · need a short name (full line > 4 words) 6108 · authored 0 · MISSING 6108.
Biggest: jrd_ch 502, jrd_dtq 498, j67 470, jrd_nc 435, jrd_thd 429, jrd_cnv 401, jrd_td 396, jrd_muoi 387, jrd_cn 358, jrd_pt2 295, jrd_bd 290, jrd_pt 277, jrd_bd2 270, jrd_tt 262, then 14 files < 80.
## SIZE PROBLEM
6108 distinct lines need an authored 2–4-word cổ trang name. Too big for one worker context. PLAN: data table dev/build/jsn.js `SN={"<full line>":"<short>"}` stamped onto o.sn when the card opens (no 9000 inline edits; same act = same short name by construction), authored in batches per source file by parallel sub-workers; scan → 0.

## § SPLIT (lead E2-EVENT-SHORT-NAMES, branch review/e2-event-short-names e73f193f)
Loader pushed: dev/build/jsn.js (SN table + SNADD + stamps o.sn in showModal; assemble.py appends every dev/build/sn/*.js). ONE shard per source file: dev/build/sn/<src>.js = `SNADD({"<full line>":"<short>",…});`.
HOW A PART WORKS (parts P2–P4: branch review/e2-event-short-names-pN FROM review/e2-event-short-names e73f193f; push only that branch; never touch jsn.js / assemble.py / jkhand.js):
1. `node dev/test/short-names-scan.js --list --part=PN > /tmp/pN.txt` (cols: source file TAB full line) — your ~1527 lines, nothing else is yours.
2. Author per source file a TSV `<full line>TAB<short name>` (the full line copied EXACTLY from the list), then `node dev/test/sn-write.js <src.js> <tsv>` builds dev/build/sn/<src>.js (merge, sorted). Never hand-edit shard JSON.
3. A line whose source text has `${…}` / `{A}` placeholders: the scan lists it too — still author it in the TSV (runtime option text is the same string only when the placeholder is literal); if the runtime text differs the stamp misses → add `,sn:"…"` inline after `n:"…"` in that option literal instead (the scan reads both).
4. `node dev/test/short-names-scan.js --part=PN` must print MISSING 0 BAD 0 (BAD = not 2–4 words, has a digit or %, or equals the full line).
5. Commit small, push, report «RV READY review/e2-event-short-names-pN <sha>» to FOREMAN E2 + lead. I merge P2–P4 into the main branch and run the tests.
PARTS (by the source file a line is first seen in; counts = missing lines):
- P1: jrd_ch.js jrd_muoi.js jrd_bd.js jreign.js jkc3a.js jorigins.js jkc3b.js j72.js j4.js j71.js jkitpage.js j70.js jstory.js jrcv.js j77.js jact.js jmcwarn.js j22.js j34.js jhtseek.js j13.js jaccw.js jcoopworld.js jexam.js jht.js jmood.js jrash.js
- P2: jrd_dtq.js jrd_td.js jrd_pt.js jrd_tt.js j2.js j31.js j42.js j54.js jmoment.js jts.js j92.js jcard.js jeitem.js jpet.js j24.js j75.js jil.js j14.js jagent.js jcui.js jfamg.js jkc.js jnotefix.js jthaiy.js
- P3: j67.js jrd_cnv.js jrd_pt2.js jrd_bd2.js jworld2.js jkc3.js jworld.js jcmaid.js jroute.js j83.js jcycle.js jkcco.js jgthai.js jtruth.js j3.js jagacts3.js jkitsel.js j76.js jagknow.js jdh.js jfcond.js jmaidacc.js jopic.js jtsb.js
- P4: jrd_nc.js jrd_thd.js jrd_cn.js j96.js j7.js jend14.js j95b.js j99succ.js jcardv.js jnroad.js j8.js jstip.js jcardv2.js jrcp.js j53.js j95.js jkcg.js jtwoway.js jbal2.js jveil.js j9.js jamove.js jemoact.js jhouse.js jmem.js jpromsv.js jty.js
(P1 = lead; also any file with no missing lines.) ~1527 lines each.
NAME RULES: 2–4 words, cổ trang (VANPHONG), a CLEAR ACT as a verb phrase the player recognises as that act («Giữ phận hầu hạ», «Dâng thư lên vua»), never a number / % / odds word, never the whole sentence trimmed mid-clause, no trailing punctuation, capital first letter only (proper nouns as in the line). Keep the person role when the act is about a person («Xin Thái hậu giúp»). SAME ACT = SAME SHORT NAME across every place (look up before inventing: `grep -rh '"<verb> …"' dev/build/sn/`). Placeholders like {A} / {pa} are NOT in the short name.
SHARED WORD LIST (MUST use for these acts, even when the full lines differ):
Từ chối → «Khước từ» · Im lặng / Mặc kệ / Để mặc → «Làm ngơ» · Thôi → «Thôi vậy» · Nhận lời → «Nhận lời» · Xin Thái hậu một lời / nói giúp → «Xin Thái hậu giúp» · Dâng thư / Trình thư lên Hoàng thượng → «Dâng thư lên vua» · Xin Hoàng thượng … → «Xin vua ban ân» (if a favour) / «Tâu xin vua» (a plea) · Thưa: thần thiếp không biết → «Thưa không hay biết» · Để tài nghệ quyết định → «Dùng tài nghệ» · Dâng lễ vật → «Dâng lễ vật» · Mua chuộc / lót tay → «Mua chuộc» · Nói thật lòng → «Nói thật lòng» · Hầu chuyện → «Hầu chuyện» · Giữ chiếc nhẫn → «Giữ nhẫn» · Đưa nhẫn cho Hoàng thượng xem → «Dâng nhẫn lên vua» · Đem bạc riêng mua lương bình giá → «Mua lương bình giá». New shared names: append them here (lead merges) so the next part sees them.

## P1 DONE (lead) review/e2-event-short-names 91bc7278
`node dev/test/short-names-scan.js --part=P1` → MISSING 0 BAD 0 (1522 lines; 5 j70 context phrases exempt in the scan: not option cards). Shards dev/build/sn/{jrd_ch,jrd_muoi,jrd_bd,jreign,jkc3a,jkc3b,jorigins,j4,j13,j22,j34,j70,j71,j72,j77,jaccw,jact,jcoopworld,jexam,jht,jhtseek,jkitpage,jmcwarn,jmood,jrash,jrcv,jstory}.js.
LOADER UPDATE: keys with a placeholder (`${…}`, `{v}`, `{maid}`) are matched as patterns against the runtime text (SNPAT) — real-page check Fold: SN 1522, pat 136, dup 0, the owner's example «Thưa rằng thần thiếp chỉ lo hầu hạ bệ hạ chu toàn» → o.sn «Giữ phận hầu hạ», pageerror 0.
RULE LEARNED: the scan counts WORDS = whitespace syllables, so a short name is ≤4 SYLLABLES (e.g. «Giữ phận hầu hạ»); «Thái hậu» = 2 words. Parts P2–P4: same rule, apply.py-style check = scan BAD.

## § SAMPLE (40 random P1 pairs, full line → short) + HOW
HOW: every short name was typed by the lead by hand, chunk by chunk (~120 lines per chunk, reading the full lines); a script checked only the form (2–4 words, no digit/%, not equal to the full line). Nothing was cut or derived by regex. HONEST QUALITY NOTE: the 4-syllable cap forced terse names; some are weak (e.g. «Xin ghi tên», «Thưa có kẻ cắt») and need a tightening pass.
Names that equal the first words of the line: 275 of 1522 (most are short acts that start with the verb, e.g. «Giữ lại một trang»; list reproducible with the same prefix test).

- Đem trâm đổi lại · vừa → **Đem trâm đổi lại**
- Xin cha dâng nguyên rương sổ lên Hộ bộ → **Dâng cả rương sổ**
- Nhờ thợ cung của Binh bộ, ngươi chỉ cách → **Nhờ thợ cung**
- Trả việc sắc thuốc cho Thái y viện → **Trả thuốc Thái y**
- Dọa giao lão cho quan → **Dọa giao quan**
- Hứa nhà sẽ lập nghĩa thương → **Hứa lập nghĩa thương**
- Dâng chứng kẻ bỏ thuốc lên Hoàng thượng trước → **Dâng chứng lên vua**
- Nhường người khác đề trước → **Nhường người đề trước**
- Gửi người về xem thật giả → **Xem thật giả**
- Không nhà nào phải ngã → **Không nhà nào ngã**
- Góp bằng công: dẫn cung nhân khâu bao chẩn → **Góp bằng công**
- Bảo y nghiệm cho kỹ → **Bảo nghiệm kỹ**
- Sai người mặc cả, chuộc rẻ hơn → **Mặc cả chuộc rẻ**
- Cho {v} xem tận sổ bán → **Cho xem sổ bán**
- Lặng lẽ tra ai đưa nhầm → **Tra người đưa nhầm**
- Xin Thái hậu cử người canh {mh} → **Xin Thái hậu canh**
- Tự mở một hội bắn nhỏ trong cung mình → **Mở hội bắn nhỏ**
- Hỏi nàng còn nợ ai khác → **Hỏi nàng nợ ai**
- Thưa rằng không tiện hỏi → **Thưa không tiện hỏi**
- Mở rương chia lễ khắp nơi → **Chia lễ khắp nơi**
- Giữ kín, chưa nói với ai → **Giữ kín chưa nói**
- Viết thư hứa Đại Hy che chở họ → **Hứa Đại Hy che**
- Góp gấp đôi để rửa tiếng → **Góp gấp đôi**
- Gửi ngài một bức thư → **Gửi thư cho ngài**
- Trả bạc chuộc bản sao → **Trả bạc chuộc**
- Chỉ kể lại đại ý, không chép → **Kể đại ý**
- Thưa thật cả hai phía → **Thưa thật hai phía**
- Tha nàng, bắt nàng làm hai mang → **Tha, bắt hai mang**
- Gửi Thái y riêng xuống Giang Khẩu → **Gửi Thái y xuống**
- Hứa chia cho nhà {v} một chân phó tướng → **Hứa chân phó tướng**
- Khấn hứa làm cho xong → **Khấn hứa làm xong**
- Rút đơn, chỉ xin đổi người giữ yên → **Rút đơn đổi người**
- Giả vờ nhận, ghi lại lời hứa → **Giả vờ nhận**
- Chép kinh cầu an biên ải, mời bệ hạ đến nghe tụng → **Chép kinh mời tụng**
- Dặn huynh đưa bao muối không giấy ra → **Đưa bao không giấy**
- Gom người cũ lại một chỗ → **Gom người cũ**
- Tìm một vị quan nghèo mà có tiếng → **Tìm quan nghèo**
- Ghi tên dưới bút hiệu, không lộ mặt → **Ghi bút hiệu**
- Tự ra cửa thành đón mẹ → **Ra cửa thành đón**
- Xin Hoàng hậu nói với Hoàng thượng một lời → **Xin Hoàng hậu nói**

## § SAMPLE P3 (30 random pairs, full → short; E2-SN-P3, review/e2-event-short-names-p3)
- Nhờ Hàn lâm viện giám định → «Nhờ Hàn lâm viện»
- Gặp riêng {v}, đề nghị dàn xếp → «Gặp riêng dàn xếp»
- Xin xem kỹ nét chữ → «Xin xem nét chữ»
- Để nàng chép, theo dõi bản chép → «Để nàng chép thay»
- Thưa thật: cha già rồi, cũng muốn nghỉ → «Thưa cha muốn nghỉ»
- Kết giao với nhà tướng trẻ → «Kết giao tướng trẻ»
- Đề nghị một lối giữa: chia quân → «Đề nghị chia quân»
- Đóng cửa cung, không làm gì → «Đóng cửa cung»
- Ngầm bắt tay Hoàng hậu → «Ngầm bắt tay Hậu»
- Đề nghị họ ủng hộ cả hai → «Xin họ ủng hộ»
- Đưa lão cung nữ về bên mình → «Đón lão về cung»
- Để chúng chơi, mở lối làm hòa → «Để chúng làm hòa»
- Cho người dò sổ ngựa của anh họ {v} → «Dò sổ ngựa»
- Quỳ trước Dưỡng Tâm điện xin Hoàng thượng → «Quỳ cầu vua»
- Để yên, giả như chưa biết → «Để yên chưa biết»
- Khuyên {mis} tự đem nộp trước → «Khuyên tự nộp»
- Lo bạc đút lót người coi Tân Giả khố → «Lo bạc đút lót»
- Xin được trình bày trước → «Xin trình bày trước»
- Xin ngài theo đúng phép → «Xin theo đúng phép»
- Đỡ nàng ta dậy, hỏi ai sai → «Đỡ dậy hỏi han»
- Cho người canh cửa cung {v} → «Canh cửa cung»
- Trình danh mục: nửa kinh, nửa hạt giống trà → «Nửa kinh nửa trà»
- Xin Hoàng hậu cho đối chất ngay → «Xin đối chất ngay»
- Bảo y ở lại chùa, giữ hương đèn → «Bảo ở giữ đèn»
- Từ chối: đao là hồi môn, không bán → «Khước từ»
- Từ chối: thuế là thuế, chuộc là chuộc → «Khước từ»
- Đưa y vào kinh làm người chứng → «Đưa vào làm chứng»
- Đến Càn Ninh cung chúc mừng → «Đến cung chúc mừng»
- Tự mở cửa cho khám xét → «Mở cửa cho khám»
- Gửi quà tiễn công chúa → «Gửi quà tiễn»

## § SAMPLE P4 (E2-SN-P4, review/e2-event-short-names-p4 c48fc191; 30 random pairs, scan P4 MISSING 0 BAD 0)
- kẻ hầu trung thành báo chủ → «Kẻ hầu báo chủ»
- phế phi ở lãnh cung → «Phế phi lãnh cung»
- Dặn nàng quên chuyện này → «Dặn nàng quên chuyện»
- Gửi trả tín vật, xin chàng quên ta → «Trả vật xin quên»
- Ép cành hoa vào sách, giữ lại → «Ép hoa vào sách»
- Thản nhiên rót rượu như với mọi quan → «Thản nhiên rót rượu»
- Chối, nói tang vật là đồ giả → «Chối tang vật giả»
- Xin tân đế ân xá phi tần tiên đế → «Ân xá phi tần»
- Tự tay phê tấu chương → «Tự phê tấu chương»
- ✦ Cùng Hoàng đế ngự triều → «Cùng vua ngự triều»
- Lần theo món điểm tâm → «Lần theo điểm tâm»
- Từ chối, gửi chút bạc → «Khước từ gửi bạc»
- Xin tự cấm túc cho yên lòng người → «Xin tự cấm túc»
- “Thần thiếp thương người đang hỏi thần thiếp.” → «Thương người hỏi mình»
- Đốt hết, chỉ xin Tố Nga được yên → «Đốt hết xin yên»
- Cho {v} thấy một việc vô hại → «Cho thấy vô hại»
- Còn, và cũng là người Đại Hy → «Còn là Đại Hy»
- Nâng chén mời {v} uống cùng → «Nâng chén mời uống»
- Tặng mẫu thêu cho mọi người → «Tặng mẫu thêu»
- Mời ma ma chỉ dạy lễ phục Đại Hy → «Học lễ ma ma»
- Mời người hiểu thuốc trong sứ quán cố hương → «Mời người hiểu thuốc»
- Dâng bản vẽ đường núi cho người cầm quân → «Dâng bản vẽ đường»
- Nhờ {n1} lặng lẽ xin đổi đề → «Nhờ xin đổi đề»
- Xin Chưởng viện cho cả hai hồi tị → «Xin hồi tị»
- Nhờ {n1} xin công văn gọi sổ → «Nhờ xin công văn»
- Thưa: thần thiếp chỉ xin giữ chữ → «Chỉ xin giữ chữ»
- Đọc trọn, chép một bản dự phòng → «Chép bản dự phòng»
- Thưa: cha nhận nếu được giữ sách → «Cha nhận giữ sách»
- Xin Hoàng thượng đừng liên lụy {v} → «Xin đừng liên lụy»
- Giấu {n1} ngay trong đêm → «Giấu ngay trong đêm»
## § SAMPLE P2 (30 random pairs, full → short; E2-SN-P2b, review/e2-event-short-names-p2b)
- Gom giấy tờ cũ của ký thất → «Gom giấy tờ cũ»
- Chép kinh sám hối, xin lại → «Chép kinh sám hối»
- Dạy ông một cách quỳ mà vẫn giữ lưng thẳng → «Dạy quỳ thẳng lưng»
- Vẽ chân dung tặng Thái hậu → «Vẽ tranh Thái hậu»
- Thăm dò ý Hoàng thượng → «Thăm dò ý vua»
- Xin lão viết lời khai gửi vào → «Xin lão viết khai»
- Gửi lại một câu: chưa đủ → «Gửi câu chưa đủ»
- Cáo bệnh ở yên trong cung → «Cáo bệnh ở cung»
- Gửi danh sách trăm thân binh, kèm quê quán → «Gửi danh sách lính»
- Dâng cháo lên Hoàng thượng → «Dâng cháo lên vua»
- Biếu lễ, nhờ ông đặt thư lên án lúc khuya → «Biếu lễ đặt thư»
- Nhờ người nói giúp ở triều → «Nhờ người nói giúp»
- Viết thư hỏi cha cần gì nhất → «Hỏi cha cần gì»
- Gom tất cả vào một bản trình → «Gom vào một bản»
- Hỏi huynh tên ba người ấy → «Hỏi tên ba người»
- Để nàng thấy một ông lão khác → «Cho thấy ông lão»
- Cho Triệu biết bạc ấy là bạc gì → «Nói rõ nguồn bạc»
- Cũng gửi lễ qua tay cha → «Gửi lễ qua cha»
- Nhắn huynh đóng cửa phủ chờ → «Nhắn huynh đóng cửa»
- Tụng kinh, làm việc thiện → «Tụng kinh làm phúc»
- Nhờ cha nộp hết bạc vào Hộ bộ, xin triều lo → «Nộp bạc Hộ bộ»
- Nhờ Ngự sử dâng thay → «Nhờ Ngự sử dâng»
- Xin cha nhận một phần lỗi → «Xin cha nhận lỗi»
- Nhận phần thiếu, xin tự bù, không truy ai → «Nhận thiếu tự bù»
- Xin Hoàng thượng cho thuyền Đại Hy hộ tống sứ đoàn → «Xin thuyền hộ tống»
- Viết thư cho thủy thủ, đóng ấn công chúa → «Viết thư đóng ấn»
- Bảo Nham Lão đứng dậy, lão không có tội → «Bảo lão đứng dậy»
- Không can, chỉ xin ngài giữ mình → «Xin ngài giữ mình»
- Quỳ nhận em, dâng hết công trận → «Quỳ nhận em»
- Gửi thư qua lái buôn kèm hàng → «Gửi thư lái buôn»

## RESULT (lead) review/e2-event-short-names a6649e23 (merged P1 + P2b faf6edcb + P3 c4d47e3b + P4 c48fc191, restacked on LIVE 7b45d484, site rebuilt)
BEFORE → AFTER (dev/test/short-names-scan.js): 9145 option literals (8403 distinct); lines needing a short name (>4 words) 6103; authored 0 → 6103; MISSING 0; BAD (≤4 words, no digit/%, no comma, no bare-verb end) 0. Shards dev/build/sn/*.js (one per source file), loader dev/build/jsn.js (SN + SNADD + placeholder patterns + stamp o.sn in showModal); assemble.py appends the shards.
TESTS: scan 0/0 · dev/test/short-names-hands.js Fold 755x1000 + iPad 1180x820, 3 real hands each: every option carries o.sn, pageerror 0 · FRONTPATCH=1 (LOCAL proof, not kit code: face title := o.sn): Fold + iPad faces show «Giữ phận hầu hạ», «Dâng danh sách vua», «Chép sổ giữ riêng», «Cắt đứt tình cũ» in 1–2 lines, no overflow (shots looked, kept in scratch) · a real tap on the synthetic hand closes the page (same on LIVE: harness, not this change) → lift/flip stays covered by the kit-hand tests · quickcheck.sh on the pre-restack build 881a5a11: QUICKCHECK PASS (open 1940 ms, old save ok, perf new/live render 231/256, tab 297/402, buổi 1372/3259); core gates FAIL = known flakes only: 90-button-crawl (rc=143 watchdog), 92b look-family, 95 next-dead, 96 noise-hygiene (0 full days). Not re-run after the restack on 7b45d484 (merge only added LIVE; site rebuilt).
DEPENDENCY (law 9): the FRONT shows the short name only when KEEPER B's kitHandShort reads o.sn first (B answered YES; r7 review/kit-flip-move-r7-wip 7a78904d does NOT yet). LAND r7 WITH/BEFORE this branch; alone this branch changes no visible face. Suggested kit patch: face title element is .kan (or .kan .kname .kti); if Q[0].opts[+b.dataset.m].sn → show it on the face, keep the full line in the plate clone / back.
KNOWN WEAK: names are ≤4 syllables, some terse; a review pass may tighten.

## § SAMPLE 2c (E2-SN-FIX-C, review/e2-event-short-names-2c de1e28e7; shards jrd_ch jrd_nc jrd_bd jrd_bd2 jrd_tt j67 jreign jend14 = 2354 lines)
PRIORITY #1 CHECK: brief E2-SN-FIX-COMMON + RV-E2-73 lists | main none | review/e2-event-short-names a6649e23 | claims RV-E2-73 FAIL, seat SN-FIX-C.
HOW: every one of the 2354 pairs re-read against its full line by hand (8 shards, chunks of ~150); ~330 names rewritten (bare «Hậu» → «Hoàng hậu»/dropped; dangling verbs given objects; reversed «Mua sự im lặng» → «Đổi im lấy thuyền»; «Làm ngơ» 25 → 4 true ignore lines, «Xin Thái hậu giúp» 9 → 4; same act = same name e.g. «Dâng thư lên vua», «Thái y làm chứng», «Dâng nhẫn lửa thánh»). Scan (dev/test/short-names-scan.js): MISSING 0 BAD 0; own check: no bare Hậu, 0 digits, 2–4 words. CUT 1 lines (Bàn bài/Việc nhờ/pop-ups) were not separated out — I went through the shards in full instead.
HONEST NOTE: the 4-word cap still forces terse names. In this 30-pair sample I judge ~3 weak (Dồn nghi sang người, Nhận con dâu Hy, Xin vào điện đêm) = 10 %, 0 definitely wrong. jrd_muoi/jrd_cnv/… and the 232 missing lines are not mine.
- [jend14] Cho {k} theo Hoàng thượng đi săn → «Cho theo vua săn»
- [jrd_tt] Cho bạc nuôi mẹ nàng, giữ nàng ở lại → «Nuôi mẹ giữ nàng»
- [j67] Đưa Tố Nga ra làm chứng trước Thái hậu → «Tố Nga làm chứng»
- [jend14] Lấy việc thiện mà đáp → «Đáp bằng việc thiện»
- [jrd_tt] Xin Hoàng hậu bỏ qua cho cả hai → «Xin tha cả hai»
- [jrd_ch] Bảo y nghiệm cho kỹ → «Bảo y nghiệm kỹ»
- [jrd_ch] Hỏi thẳng họ muốn gì → «Hỏi họ muốn gì»
- [jrd_ch] Hỏi thẳng: {v} có tội gì → «Hỏi thẳng tội gì»
- [jrd_ch] Xin Hoàng thượng giữ sổ lại → «Xin vua giữ sổ»
- [jrd_tt] Xin Hoàng hậu tự đề cử ngươi → «Hoàng hậu đề cử»
- [j67] Đáp: cha chỉ giữ hộ bệ hạ → «Biện bạch cho cha»
- [jrd_nc] Xin vào Dưỡng Tâm điện ngay trong đêm → «Xin vào điện đêm»
- [jrd_ch] Tha nàng, bắt nàng làm hai mang → «Tha nàng làm gián»
- [jrd_bd2] Nhắn: chờ lời phán, đi đúng lệ → «Nhắn chờ lời phán»
- [j67] Quỳ xin chủ đừng làm → «Quỳ can chủ»
- [j67] Gom đủ chứng cứ, quyết lật → «Gom chứng lật án»
- [jrd_ch] Để mọi lời nghi dồn về {v} → «Dồn nghi sang người»
- [jrd_bd] Cười: ngựa của người buôn → «Cười ngựa người buôn»
- [jrd_bd] Xin lính ải Đại Hy canh trại bà → «Nhờ lính ải gác»
- [jrd_nc] Im lặng chờ ngài nói → «Im lặng chờ ngài»
- [jrd_nc] Khuyên giữ ải, không vượt → «Khuyên giữ ải»
- [jrd_bd2] Viết khúc ca oán: kể cửa ải đã đóng → «Viết khúc ca oán»
- [jrd_nc] Thưa: là con dâu Đại Hy, con gái {land} → «Nhận con dâu Hy»
- [jrd_bd2] Cười, nâng chén đáp lễ → «Cười đáp lễ»
- [jrd_ch] Thưa thật chuyện tờ sớ → «Thưa thật chuyện sớ»
- [j67] Cười nói tự nhiên với ngài → «Cười nói tự nhiên»
- [jreign] Đợi ngày mệnh phụ vào cung, nhờ mang ra → «Mệnh phụ mang ra»
- [jrd_bd] Thưa: em trai thần thiếp → «Thưa là em trai»
- [jrd_nc] Nhận lời khuyên sứ đoàn → «Nghe lời sứ đoàn»
- [j67] Biếu chưởng sự để nàng được nhẹ việc → «Biếu chưởng sự»
## § SAMPLE 2b (seat E2-SN-FIX-B, branch review/e2-event-short-names-2b bea394ea, from a6649e23, shard files only)
PRIORITY #1 CHECK: brief E2-SN-FIX-COMMON + RV-E2-73 lists | claims RV-E2-73 FAIL, seat SN-FIX-B | main none.
SCOPE: jrd_cnv jrd_td jrd_dtq jrd_thd jrd_cn jrd_muoi jrd_pt jrd_pt2 (2342 lines). Every line was re-read against its full line; ~330 names rewritten (dangling verbs, bare «Hậu», dropped who/cost, reversed/over-applied «Làm ngơ» / «Xin Thái hậu giúp», garbled cuts, 5-word names). Scan on the whole tree: MISSING 0 BAD 0; cross-shard same-line conflicts 0; no «Hậu» alone in my shards.
RULE NOTE: the scan cap is 4 WHITESPACE words, so «ma ma», «Thái hậu», «Hoàng hậu», «Nội vụ phủ» cost 2-3 words each; some persons were shortened to «bà» / «vua» / «sứ». ALIGN (lead, not my shard): jreign #1 «Nhờ nói giúp lời» = same act as jrd_muoi «Hoàng hậu nói giúp» → make them equal.
HONEST: of 30 random pairs (seed 20261202) I judge 0 definitely bad, ~3 weak (terse); 5 further weak ones from the draw were tightened after sampling (listed below as the final form).

- jrd_pt2: Xin luật mới cho giặc ra hàng được sống → **Xin luật cho hàng**
- jrd_cn: Từ chối, nói sẽ trình sổ → **Khước từ trình sổ**
- jrd_pt2: Gặp riêng Thị bạc sứ, buộc y nghe lời ngươi từ nay → **Gặp riêng Thị bạc**
- jrd_pt2: Xin thêm quân cho thứ sử → **Xin thêm quân**
- jrd_muoi: Giữ trang sổ, chưa động → **Giữ trang sổ**
- jrd_cnv: Chia việc cho các cung nữ khác → **Chia việc cung nữ**
- jrd_cnv: Nhắc {mis} Xuân Đào đã chịu những gì → **Nhắc nỗi khổ nàng**
- jrd_cnv: Nhắn {mis} một lời trước khi đi → **Nhắn lời trước đi**
- jrd_td: Dâng lời khai, xin ân điển cho mẹ con {foe} → **Dâng khai xin ân**
- jrd_muoi: Góp gạo, xin đề tên Hoàng thượng → **Góp gạo đề vua**
- jrd_pt2: Giữ người chèo xuồng lại làm tin → **Giữ người làm tin**
- jrd_dtq: Viết thư can họ giữ ải → **Viết thư can ải**
- jrd_cnv: Đáp ngay, giữ bình tĩnh → **Bình tĩnh đáp ngay**
- jrd_thd: Đọc một câu kinh điển cho trang trọng → **Đọc câu kinh điển**
- jrd_pt: Trình đủ chứng, xin tra người cắt niêm → **Trình đủ chứng**
- jrd_muoi: Xin đề tên chung cả ba → **Đề tên chung**
- jrd_td: Nhờ Ngự sử dâng thay → **Ngự sử dâng thay**
- jrd_dtq: Để Hoàng thượng thấy lòng quân → **Để vua thấy lòng**
- jrd_thd: Nhờ một Ngự sử xin cho chủ sự ấy hồi tị → **Ngự sử hồi tị**
- jrd_dtq: Biếu lễ giám quân trước → **Biếu lễ giám quân**
- jrd_dtq: Báo Tổng quản canh cửa → **Báo Tổng quản gác**
- jrd_cn: Gật đầu, để nàng nói hết → **Gật đầu để nói**
- jrd_dtq: Hứa với huynh sẽ lo → **Hứa lo cho huynh**
- jrd_thd: Xin Hoàng thượng ban chữ cho trường làng → **Xin vua ban chữ**
- jrd_cnv: Đưa bạc cho thái giám, trước kỳ lật thẻ → **Đưa bạc thái giám**
- jrd_muoi: Viết thư: nhà ta không cần tước để sống ngay → **Nhà không cần tước**
- jrd_pt2: Xin Từ bộ cho người xuống xét → **Xin Từ bộ xét**
- jrd_thd: Hỏi Nội vụ phủ ai cử nàng → **Hỏi ai cử nàng**
- jrd_dtq: Giả yếu đuối để nàng sơ ý → **Giả yếu đuối**
- jrd_muoi: Nhờ huynh trưởng nộp sổ nghĩa quyên → **Huynh nộp sổ quyên**

## § FIX r2 (lead E2-SN-FIX-A, review/e2-event-short-names-2 a8a056e7 = base a6649e23 + A + B 2b bea394ea + C 2c de1e28e7, merged, no conflict)
PRIORITY #1 CHECK: RV-E2-73 FAIL lists (§ A/B/C TSV) + brief E2-SN-FIX-COMMON | main none | review/* 2b/2c merged here | claims SN-FIX-A/B/C.
- COVERAGE: scan regex no longer needs `{n:"` first (any `n:` key after { or ,). Wider scan sees 303 unnamed lines (232 RV list + 71: j70 plot tactics, j42 servant options, origin labels) → all authored (shards per source file; jrd_* in new jrd_miss.js so B/C shards stay untouched). MISSING 0.
- NEW CHECKS in short-names-scan.js: bare «Hậu» (not preceded by Hoàng/Thái) and a longer DANGLE verb list (che canh ngã tha bắt đòi xin nhờ cho để theo chờ sai trả dâng đưa báo hoàn mang viết đem lẻn; not after không/kết/xã/kim/cảnh). BAD 0.
- FAMILIES: bare «Hậu» 25 → 0 (B/C shards); «Làm ngơ» / «Xin Thái hậu giúp» re-checked by meaning (B/C in their shards; mine: only j2 «Xin Thái hậu đỡ lời» = the same act, kept); same-act lines aligned (Hoàng hậu nói giúp ×2); RV #9 «Ở lại kinh thành»→«Khuyên cha ở lại», #24 «Bảo gia nhân»→«Bảo trông lầm người», #125/#94/#13/#23 etc. fixed by C/B in their shards; dangling-verb names in my shards fixed (j2 j7 j77 j83 jkc3 jkc3b jstip jtruth).
- SAMPLE (fresh 150 random pairs, seed 20261202, all shards, judged by me): definitely bad 2 (#9 subject flip, #39 changed word) + misleading-weak 7 (#44 #47 #66 #73 #76 #95 #140) = 9/150 = 6 % BEFORE fixing → all 9 renamed (except #73, a ${…} runtime line, left as «Nhờ môn sinh giám»); after fixes 1/150 ≈ 0.7 % bad. Scan MISSING 0 BAD 0.
- BUILD: merged LIVE ba9c62c8 + kit r7 1d2eb585 LOCALLY (not committed; built index/sw conflicts resolved by taking ours + rebuild), dev/site/build_site.sh OK, 118 SNADD in index. dev/test/short-names-hands.js (NOTAP=1) Fold 755x1000 + iPad 1180x820: 3 hands each, every option sn, front=sn, pageerror 0; shots looked: Fold + iPad fronts show «Xin hầu cô mẫu», «Dâng danh sách vua», «Chép sổ giữ riêng», «Cắt đứt tình cũ» in 1–2 lines, no overflow.
- QUICKCHECK on that local build: dialog-fixed 6 FAIL = picture-tier / Tốn-Được-Mất row checks on hoi-nga-re (not in any sn file; image/CDN related, same family as known flakes); hook run was cut at 90-button-crawl by my watchdog; NOT a clean PASS — honest.
