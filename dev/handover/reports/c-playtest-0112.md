# C-PLAY-1 — real-touch play-test on LIVE (01/12/2026)

PRIORITY #1 CHECK ('playtest real touch life'): OD 0 | ledger 0 | claims C-PLAY-1 (this seat) | main 0 | review/* 0 | archive 0. Known-bug check done against reports/notice-seq.md, d-notice-fix.md, FIG-NEVER-GREY.md, dlg-dead-btn.md, day-khac-audit.md and the B/E/F STATUS files (column KNOWN).

Seat: C-PLAY-1 session_01PEhRbtuaPSFU1DuXqWAgvK (opus, depth 1, START_CTX ~5 %), coordinator Foreman C ROOT5 session_01PEhRbwWVuDqiXousMvi2Zd. Order MAIN 219 «01/12 14:45Z» job (3). No game code changed.

LIVE played: https://thientran2711.github.io/cung-tuong-mong/ — at 15:00Z its index.html md5 547721aa… == origin/main 2d997dfd, but LIVE moved to **705128c6** (MAIN 15:10Z) right as play began: both browser pages report `CTM_BI.s = 6a9e0abc` = the 705128c6 build, so **all play below is on the newest LIVE 705128c6** (diff vs 2d997dfd = kit-ton-rel-u only: Tốn row names the people-cost). Real CDN art.
Devices: Playwright Chromium, hasTouch + isMobile, deviceScaleFactor 2, every tap = touchscreen.tap on the visible element's centre (no game functions called; only read-only DOM reads to find buttons). **Fold portrait 755x1000** first, then the same save moved to **iPad landscape 1180x820** with the game's own «Giữ sổ trên mây» → «Nối sổ» (ám hiệu) — the move worked.

## What was played
- **Life 1** (Sổ một, Vừa): Luân hồi → Con gái nhà buôn muối Tô Thanh Nhã → Vào cung ngay → Dưỡng Tú viện day 1 (Tiền sảnh, Đông sở, dò hỏi ma ma, chép bài, đêm) → day 2 Điểm trang mini-game + rương → Sân chờ → Điện tuyển (Thái hậu, Hoàng thượng, Dâng Kỳ = cờ mini-game 3/10) → **ban hoa, life ended** «Duyên cung lỡ hẹn» (hạng 9/12). The end card was shown at «Mong manh» odds — a real ending, not a stuck screen.
- **Life 2** (Chuyển kiếp): Cung nữ tuyển vào cung Thạch Bạch Lộ → Tích Cần viện, Cung nữ tam đẳng of Thường tại Phương Mộng Điệp. Played ~150 buổi by touch from Tháng ba to **Tháng tám hạ tuần, năm thứ nhất** (Fold to Tháng bảy, then iPad): Hầu việc, mistress panel (đấm lưng, bánh hoa quế, thức hầu), bị vu oan ×2, tổng quản đòi lệ, Hoàng thượng gặp cung nữ (Sủng +6), Tiệc Thất tịch, Lễ Phật đản, Lễ Vu Lan, Lục Liễu tai mắt, lệ tháng, Tuần lục every week, illness Kiết lỵ nhẹ → nặng (Sức max 100 → 60), Công lao 8/8 but promotion blocked by Chủ tin 25/35. **Life 2 did NOT reach its end** (a maid life runs to 25 tuổi ≈ 7 years); state below in HANDOVER.

## Bug table — 67 owner-visible issues (shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/c-play-1/<file>)
Route: **B** = Foreman B (kit / layout), **D** = Foreman D (wording / notices), **E2** = Foreman E2 (events / gameplay content), **F** = Foreman F (numbers / systems / save), **C** = Foreman C (art). ★ = hurts play most.

| # | Where | What the owner sees | Steps | Shot Fold / iPad | Route | KNOWN? |
|---|---|---|---|---|---|---|
| ★B43 | Cung nữ life, every week | Orders / invites never reach her as a choice: «Hoàng hậu Tiết Tri Ý sai người sang ghé chơi cung ta», «Thường tại … sai người sang ghé chơi cung ta», «Một vị Tần sai người…» appear only as plain lines in Tin báo (!) or a result card with NO answer button; next Tuần lục says «Ta không đến nghe lệnh của Thường tại Phương Mộng Điệp: coi như từ chối», «Ta thoái thác việc … sai», «Ta để lời của Hoàng hậu … quá hạn không đáp» and Chủ tin drops (47→25 over 5 months) — this is what blocks her promotion (B66). An invite «ghé chơi cung ta» is also sent to a maid who lives in the inviter's palace. Seen 8 weeks in a row. | Life 2, just Sang buổi / answer every popup | fold-B43a.jpg fold-B43b.jpg fold-B43c.jpg fold-B43d.jpg fold-B43e.jpg | E2 (+D wording) | PARTLY: notice-seq.md #7 (double reason) — the no-answer-button / maid-invite part looks new |
| ★B12 | Life 1 header (tú nữ) | Top bar stays «Buổi sáng ●●●●» all day while the scene says Buổi trưa / chiều / tối and khắc run out (life 2 header does move) | Life 1 day 1 after 4 actions | fold-B11.jpg (scene «Buổi trưa · còn chín khắc», bar «Buổi sáng») fold-B18.jpg | F | ? (day-khac-audit is about walks) |
| ★B54 | Hoàng thượng meets the maid | An old, already-closed «Lễ Phật đản» BÁO pops up AGAIN on top of the Emperor choice and hides the 3 cards; the second BÁO has a broken layout (portrait left, blank right, picture cut at bottom) | Life 2 Tháng tư hạ tuần buổi chiều | fold-B54.jpg | B | ? |
| ★B3 | Thân phận kiếp này | The ✓ «Chọn lá này» on «Vào cung ngay» jumps the long card back to the top; nothing shows the road was taken; the real confirm «Nhận thân phận» is 2 swipes lower → looks dead | New life → tap card → ✓ | fold-B03.jpg fold-B03b.jpg | B | family dlg-dead-btn (K-HAND) |
| ★B22 | Điểm trang / Rương | After wearing «Váy sa xanh ngọc» (slot shows it, «Đang mặc») the big figure and the makeup result still wear the old pink robe | Day 2 → Ngồi trước gương → tap dress → Mặc | fold-B22.jpg | F (+C) | ? |
| ★B8 | Home stage, Tuần lục | Grey silhouette figures: roommate in Dưỡng Tú viện, «cung nữ ???» beside her for weeks, Hoàng hậu Tiết Tri Ý page in Tuần lục | Life 1 day 1; life 2 Tháng tư→tám both devices | fold-B08.jpg fold-B08c.jpg fold-B52.jpg / ipad-B08d.jpg | F (+C if art missing) | KNOWN family FIG-NEVER-GREY (landed e53a4031) — still seen on LIVE 2d997dfd |
| B1 | Thân phận kiếp này | Red empty notice «Lúc này không còn việc để chọn · Đóng thẻ này; khi đủ điều kiện, việc sẽ mở lại.» printed right ABOVE two real road cards | New life, scroll the card | fold-B01.jpg | B | ? |
| B4 | Life 1 entry | «Vào cung ngay» promises «được phong Đáp ứng», header shows Đáp ứng, but after «Nhận thân phận» she is «Tú nữ» and must pass tuyển chọn | Pick Vào cung ngay | fold-B04.jpg | E2 | ? |
| B5 | Home side panel (life 1) | Odds words «Rất thấp» (Có thai) and «Thấp» (Lật thẻ) — not among the 7 words | Home | fold-B04.jpg | D | ? |
| B6 | Almost every choice card | The same dressing-table / round-window picture on Vào cung ngay, Ở nhà chờ tuyển tú, Theo thái giám, Cất đồ, 3× Tiền sảnh, Làm quen, Nghỉ, Ngồi yên, Hỏi han, Khéo cáo lui… → reads as a placeholder | Any event | fold-B06.jpg fold-B10.jpg | C | ? |
| B7 | Tiền sảnh cards | «Được Đức +», «Được Sức +» — no amount | Day 1 Tiền sảnh | fold-B06.jpg | F | ? |
| B9 | Home after a result | «KẾT QUẢ» card sits on the name plates («Tú nữ Tô Thanh Nhã», «Thường tại Phương…») | Any result on home | fold-B08.jpg fold-B41.jpg | B | ? |
| B10 | Đông sở cards | «Ra Dư đồ» / «Dò hỏi ma ma» show «Được: chọn rồi xem kết quả ở bước sau» (law 3) | Day 1 | fold-B10.jpg | E2 | ? |
| B11 | Dò hỏi ma ma | 3-step chain (card → Thái hậu/Hoàng thượng → 3 ways to ask) (law 2 no chains); scene behind is a laundry well-yard with a big back-view woman | Day 1 | fold-B11.jpg | E2 | ? |
| B13 | Result cards | Do not list what was paid (Dúi bạc: Bạc 380→340, card shows only Được) | Dò hỏi ma ma → Dúi bạc | fold-B13.jpg | F | ? |
| B14 | Dư đồ (Dưỡng Tú viện) | Pin «Tiền sảnh» hidden under the place list; Đông sở / Tây sở pins off the screen edges | Ra Dư đồ | fold-B14.jpg | B | ? |
| B15 | Tiền sảnh / Đông sở | «Ở Tiền sảnh lúc này có ba vị tú nữ» but nobody stands on stage; Tiền sảnh reuses the Đông sở balcony picture | Day 1 map → Tiền sảnh | fold-B15.jpg | E2 (+C) | ? |
| B16 | Chép bài lễ | She does not know the names yet («Một vị tú nữ: thấy mặt»), yet the event plate shows «Tú nữ Thôi Vân Yên» | Day 1 Ngồi yên chờ tới tối | fold-B16.jpg fold-B16b.jpg | D | ? |
| B18 | Đêm — Đèn tắt | Night card shows the sunny day balcony strip; bar still «Buổi sáng» | Day 1 night | fold-B18.jpg | C (+F bar) | ? |
| B19 | Ngày thứ hai, Sân chờ, Thái hậu, Hoàng thượng (life 1) | Option rows with NO Tốn / Được at all (empty line under the title) | Day 2 | fold-B19.jpg fold-B28.jpg | B | ? |
| B20 | Rương trang phục | Tapping a dress inside Điểm trang opens a separate screen over an outdoor courtyard; its back button reads «‹ Vòng» | Điểm trang → tap dress | fold-B20.jpg | B (+D) | ? |
| B21 | Rương: Mặc | «Được mặc: Sắc +2 · Bạc +15» but bar Sắc stays 55 | Mặc váy | fold-B21.jpg | F | ? |
| B23 | Điểm trang buttons | «Điểm trang / Tự tay điểm trang / Để mặt mộc» without Tốn/Được/Mất; two look-alike «Điểm trang» buttons (law 2) | Mặc bộ này | fold-B23.jpg | B (+E2) | ? |
| B25 | Điểm trang result | Sắc 55→50 after «Vụng về» makeup, no card says «Sắc −5» | Điểm trang | fold-B25.jpg | F | ? |
| B26 | Làm quen result | Result card opens on top of a new event dialog («Tin đồn lan n…»), the event text is covered | Day 2 Sân chờ | fold-B26.jpg | B | ? |
| B27 | Tú nữ greeting | «Vi thần thỉnh an tiểu chủ» from a fellow tú nữ | Làm quen | fold-B26.jpg | D | KNOWN notice-seq.md #5 / D-NOTICE-FIX |
| B28 | Thái hậu asks | Her answers say «Con thích…», «Con ăn ít…» (VANPHONG: thần thiếp / thần nữ); next scene she says «Thần thiếp» | Điện tuyển | fold-B28.jpg | D | ? |
| B29 | Tuyển chọn · Cờ | Result «3/10 · Tạm được» has only ✕ to go on; the corner «10/10 … 4/10» is the timer but looks like a score beside the stone chip | Dâng Kỳ | fold-B29.jpg | B | ? |
| B30 | End card «Về sau · Về quê» | «người ta gọi ta là cô giáo trong cung ra» — modern word | Life 1 end | fold-B30.jpg | D | no hit |
| B31 | Thân phận card (life 2) | Sticky «Nhận thân phận / Đổi thân phận» bar covers CON ĐƯỜNG; the red notice is cut behind «Kéo xuống» | New life 2 | fold-B31.jpg | B | ? |
| B32 | same | «Đổi thân phận» shows the refusal «Kiếp trước dở dang…» under green «ĐƯỢC» | same | fold-B31.jpg | D | ? |
| B33 | Tuyển cung nữ cards | Labels «Tốn / Thành / Kèm»; elsewhere «Tốn / Được / Mất», Hành sự «Cần / Tốn / Thành / Bại» — three label sets | Life 2 start | fold-B33.jpg fold-B35.jpg | B (+D) | ? |
| B34 | Life 2 header | Before the selection the header already says «Cung nữ tam đẳng của Hoàng hậu Tiết Tri Ý»; the selection then gives her to Thường tại Phương Mộng Điệp | Life 2 Tiền truyện | fold-B34.jpg vs fold-B35.jpg | F | ? |
| B35 | Hành sự (cung nữ) | «Thành: Sức ++» etc. — signs, no numbers | Life 2 home | fold-B35.jpg | F | ? |
| B36 | Hầu việc · vừa; Y dược (Tuần lục) | «khả năng vừa», «khả năng rất cao», «bệnh đỡ một bậc: khả năng cao» and raw brackets «(khả năng từ Có cơ đến Rất vững, một trong: …)» | Hầu việc; Tuần lục Tháng tám | fold-B36.jpg | D | ? (khả năng hits in D/E STATUS — check) |
| B37 | same card | «Chủ tin ++, công lao +, công lao ++» — no numbers, công lao twice | Hầu việc | fold-B36.jpg | F | ? |
| B38 | Result «Quét sân» | Line «Diệp ma ma dặn thêm: “Làm được việc thì chủ mới nhớ tên…» runs off the right edge | Quét sân | fold-B38.jpg | B | ? |
| B39 | Header toast | «Xong việc: …, Bạc +3» / «Có tin đang chờ…» sit on her name plate / the date line | Any task done | fold-B38.jpg | B | ? |
| B40 | «Có người đến» (Tần visits) | 4 cards; Hỏi han / Khen tài nghệ / Chia sẻ bí mật all «thiện cảm +» (law 2 merge, max 3); visitor not drawn | Life 2 buổi trưa | fold-B40.jpg / ipad-B64.jpg | E2 | ? |
| B41 | «Khéo cáo lui» | Tốn không, no Mất — Chủ tin 50→47 right after (on 705128c6, whose kit-ton-rel-u says «không còn ghi Tốn: không khi chọn vẫn mất» → this card is missed) | same | fold-B41.jpg | F (+B kit-ton-rel-u) | related kit-ton-rel-u (just LIVE) |
| B42 | Dư đồ full map (Fold) | Labels on the left edge cut («…Thọ cung», «Giả khố», «…u phủ») | Dư đồ | fold-B42.jpg / ipad-B42i.jpg (fits) | B | ? |
| B44 | Tuần lục / result «Trong cung vừa qua» | «Ta tuần qua: Sức +5» while Sức went 67→57→67; «Sức +10 · sang tuần mới» but Sức stays 62 / 72 | Weekly | fold-B44.jpg | F | ? |
| B46 | Mistress panel | Speech bubble with only the bare word «THÀNH» | Đấm lưng, hầu chuyện | fold-B46.jpg | B | ? |
| B47 | Bị vu oan | Buổi trưa event with a dark night picture | Life 2 | fold-B47.jpg | C | ? |
| B48 | Mistress night talk; Hoàng thượng scene | Her own line reads the menu aloud («Thức hầu đến sáng, nhờ bếp lo việc riêng hay dỗ khéo vài câu rồi lui, nô tỳ phải chọn…»); topic jumps to bánh hoa quế | Life 2 evening | ipad-B48.jpg | D | ? |
| B49 | Mistress-panel choices | First tap shows only ✓ — no Tốn/Được/Mất, «Bỏ bạc nhờ bếp» never says how much | same | fold-B49.jpg | B | ? |
| B50 | Tuần lục p.1 | Heading «SỐ NÀY GHI» with nothing under it | Weekly | fold-B50.jpg | B | ? |
| B52 | BÁO / plates / speech | Raw «???»: «Thường tại ???», «Đáp ứng ???», «Quý nhân ???», «cung nữ ???», «Vương gia ???», and in her own speech «Tổng quản thái giám ???, nô tỳ…» | Lễ Phật đản; home; tổng quản lệ | fold-B52.jpg | D | KNOWN? «???» has 100+ hits; FIG-NEVER-GREY covers the figure, not the words |
| B53 | Hoàng thượng meets the maid | He calls her by full name while saying she is a stranger («trẫm thấy Thạch Bạch Lộ lạ mặt») | Life 2 Tháng tư | fold-B53.jpg | D | ? |
| B55 | Hậu cung / Giao tình tabs | Bottom tab «Giao tình» keeps «Hậu cung» lit, only an inner sub-tab changes; «Tìm gặp» red button has an unreadable tiny red sub-line | Tabs | fold-B55.jpg / ipad-B55i.jpg | B | ? |
| B57 | Header | When an illness line appears the ! button jumps from the corner to beside the weather | Kiết lỵ starts | fold-B57.jpg | B | ? |
| B58 | Tuần lục (Lễ Vu Lan) | Under «Hoàng thượng → ta»: «…Hoàng hậu Tiết Tri Ý được Hoàng thượng để ý nhất. Tiết Tri Ý, Hoàng thượng để tâm đến ta hơn. Sủng +1.» — broken sentence, her rival's gain shown as hers | Tháng bảy trung tuần | (text) | D | ? |
| B59 | Bị vu oan | Repeats word for word (Tiểu Thuận Tử, hộp phấn ngự ban) in Tháng ba and Tháng bảy | Life 2 | fold-B47.jpg fold-B59.jpg | E2 | ? |
| B61 | «… trách ta làm việc chậm chạp» | Same event + same 3 choices 4 months in a row | Life 2 | — | E2 | ? |
| B62 | Ám hiệu sổ mây | Row labels «SỐ TRÊN MÁY» twice (typo for SỔ; second should be «Sổ trên mây») | ☰ → Chơi một mình → Giữ sổ trên mây | fold-B62.jpg | D | no hit |
| B63 | After cloud move | iPad header «Kiếp thứ nhất», Fold said «Kiếp thứ hai» for the same save | Nối sổ on 2nd device | ipad-B63.jpg | F | ? (cloud-del.md / batch-d8.md mention sổ mây) |
| B64 | iPad event cards | Cards ~90 px wide, text one or two words per line, card 1 text runs past the frame, big empty stage | Any 4-card event on iPad | ipad-B64.jpg | B | ? |
| B65 | Lục Liễu | A maid she never met thanks her for helping «hôm trước» — that never happened; peers call each other by full name | Life 2 Tháng tám | (text) | E2 (+D) | ? |
| B66 | Mệnh truyện | «Công lao 8/8 · đủ thì lên Cung nữ nhị đẳng» — not raised for weeks; the real blocks (Chủ tin 25/35, khảo hạch) only inside the «Xét phẩm thiếu 2» pop-up | Life 2 Tháng tám | ipad-B66.jpg | D (+F) | ? |
| B2/B17/B24 | — | withdrawn after checking (detail sheet shows Tốn/Được after first tap; bar updated after closing) | | | | |
| N | Network | First load: console 429 (ctm-rank /hello) + 503 (audio/sfx-gloom.mp3); 404 ×2 on many screens (URL not caught) | open site | — | F | ? |
| note | Illness | Kiết lỵ nhẹ → nặng, Sức max 100→85→60 with no prompt to see a physician (only the Y dược card in the list) | Life 2 Tháng bảy–tám | ipad-B08d.jpg | E2 | ? |

Missing numbers in the list (B2, B17, B24) are withdrawn; B45/B51/B56/B60 were folded into other rows.

## Per foreman (batches)
- **FOR FOREMAN B (kit)**: B54, B3, B1, B9, B14, B19, B20, B23, B26, B29, B31, B33, B38, B39, B42, B46, B49, B50, B55, B57, B64.
- **FOR FOREMAN D (wording)**: B5, B16, B27 (KNOWN), B28, B30, B32, B36, B48, B52, B53, B58, B62, B66 (+B43 wording).
- **FOR FOREMAN E2 (events)**: B43 ★, B4, B10, B11, B15, B40, B59, B61, B65, illness prompt note.
- **FOR FOREMAN F (numbers / systems)**: B12 ★, B22 ★, B8 (grey figures, FIG-NEVER-GREY family), B7, B13, B21, B25, B34, B35, B37, B41, B44, B63, network 429/503/404.
- **C (art, own team)**: B6 placeholder card picture everywhere, B18/B47 day/night picture mismatch, B15 shared balcony picture, B8 if the figure files are missing.

## HANDOVER (if a successor continues the same life)
- Save: cloud ám hiệu **S8B8-XNKG** (Sổ một, Cung nữ tam đẳng Thạch Bạch Lộ, Tháng tám hạ tuần năm thứ nhất, Chủ tin 25, Kiết lỵ nặng). Open LIVE → Chơi một mình → Nối sổ → type the code → Tiếp tục kiếp này.
- Driver used: a small Playwright HTTP driver (touch taps on visible elements, shots @2 + @1 view copies) in /home/user/wt/cplay1-run (srv.js, step, turn, run, pick, tl). Not committed (scratch, outside git).
- Not done: life 2 to its end (maid life lasts to 25 tuổi); consort ladder (lật thẻ, thị tẩm, có thai) was never reached in these two lives.
- Shots: CDN img/_review/c-play-1/ (58 files). Wipe with `python3 dev/site/cdn_sync.py --wipe-review c-play-1` after the verdict.
