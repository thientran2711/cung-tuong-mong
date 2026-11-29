# flight2-s23c — findings (seat s23 #1)
Life: flight2-s23c · fold 755x1000 · cautious · seed 2026113601 · build PIN b=7a717178dfed (s 52463f6e, = origin/main b6d0d649) · harness robot-rt.js @ b6d0d649 · pick «Ghi tên|Tĩnh dưỡng|Truyền thái y» (forced «Ghi tên» to enter the court; real taps).
Result: **LIFE DONE — Xuất gia (game-imposed), age 29, year 11, buổi 1465, taps 11921, stuck 0, dead 0, bugs 6, VALID** (audit: last bot tap non-exit «Quay lại»; promo offers 253 seen / 75 picked).
Ending card «Thanh đăng cổ Phật · Xuất gia»: «Năm thứ mười một, Hoàng thượng niên hiệu Thừa Bình nhường ngôi, lui về làm Thái thượng hoàng … Hoàng tử Vĩnh Lân lên ngôi. Ta không con cái, phẩm vị thấp; theo lệ cũ, cùng các cung tần khác cạo tóc vào chùa». Shot flight2-s23c-end.png (end card readable, «Chuyển kiếp» works).
## PLAY-STOPPERS: none. No softlock / crash / JS error / save loss / dead-looking life; 0 pageerror.
## Reign / Emperor warnings (logged with buổi)
- ~buổi 1300 (y10): dialog «Triều cục · Sớ xin nhường ngôi» («Cùng triều thần xin lập tân quân», Tốn Sủng 4 — robot picked it) = the only on-screen warning of the abdication; the ending came ~165 buổi later (buổi 1465, y11). Ending explains «không con cái, phẩm vị thấp» as the cause of the forced xuất gia — the player got ~165 buổi of notice.
- No băng hà / binh biến / phế lập / long thể dialogs in this life.
## Rank over time (road up / demotion)
rank 1 from y1 (court entered via «Ghi tên», Điện tuyển passed, no Ban hoa) → 3 at y7 buổi ~970 → 4 at y9 buổi ~1180 → 3 at buổi ~1320 → 2 at ~1340 → **1 by buổi ~1406** (4→1 in ~100 buổi, y10). Causes in trace: monthly «Xét phẩm cuối tháng · Phi» button «Xét phẩm — thiếu 3» then dialog «Bị giáng phẩm» (steps 20719 / 21071). Highest rank «Phi». Late-game rank collapse (cf. s2l 2→1), not a softlock; flagged for F/BAL (rank review short-fall chain).
## Bug rows (6, all classified)
| n | kind | what | class |
|---|---|---|---|
| 1 | game | two-tap plaque «Trò chuyện với cung nữ · Tốn 1 khắc» («Chọn» tapped, lift stays) | two-tap family (known) |
| 9 | game | two-tap plaque «Xử nhân chứng · Vững · Tốn 2 khắc» | two-tap family |
| 1 | game | two-tap plaque «Giao việc phòng bị · Tốn 1 khắc» | two-tap family |
| 1 | game | two-tap hand «Bỏ thi» (tapped for real, nothing lifted, frame unchanged) | two-tap family |
| 1 | game | two-tap hand «Tùy duyên · Nhờ cha nói giúp trước triềuTốn…» | two-tap family |
| 2 | game | item pick grid: «kipgo» confirm off-screen after 8 real scrolls | HARNESS gap (KK78) |
## Watch-list answers
- Ban hoa: not hit (debut passed). NO-TURN «Sang ngày mới» with queued dialog: not seen. «Chờ tin» softlock: not seen. Illness dialog + cure road: **only «Bắt mạch, chữa bệnh · Tĩnh dưỡng · nhẹ» appeared (buổi ~1300 y10; step 21027) — pick regex «Tĩnh dưỡng» available; first illness dialog of the seat.** (see moments).
- Gift grid reopen by «Gửi quà mừng»: seen on s23a (known, F-GIFTPICK); in this life the «Gửi quà mừng» (Lễ tấn phong Thường tại …) was tapped normally (steps 21054–21058).
- Dialogs with buttons below screen: none on Fold. Two-tap: 5 rows above.
## Console (run-c.log)
306× leading-slash «/https://ctm-img…» 404 · 300× /img/kit/emo-tutin.webp 404 · 103× /%23n 404 · 3× ico-download.webp 404. Runner stayed alive: one process, no resume, watcher kept it up (real run_in_background).
