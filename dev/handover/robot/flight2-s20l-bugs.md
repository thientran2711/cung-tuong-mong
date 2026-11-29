# flight2-s20l bugs (seat s20 #4, build f4933e96831b = main accaaef0, LIVE b9ec6aa2 harness; iPad 1180x820; greedy; seed 2026112597)

Ending: Thái phi — Thành Thái phi, age 32, buổi 1821 (~year 13), taps 16066, stuck 0, dead 1, bugs 19. VERDICT VALID (debut board played: BOARD lines moves 5-9/10 raw>0 in run log).
BANHOA TALLY: pass (Điện tuyển buổi 0: Hoàng thượng card «Cúi đầu chờ xét | Dâng Cầm» → «Ban hương nang»).

## HARNESS (not game)
- Scene act-card plaque (Đông sở): first tap lifts, confirm is a 24x24 ✓ (.khconf>button.kpk-gob); robot-rt.js only knew .kpk-conf → looped NOEXIT UNSTICK at buổi 3 for >14 min. By hand: tap card then ✓ works (Sức 90→95). Patched LOCALLY in /home/user/wt/rt/dev/test/robot-rt.js (plaque picker + after plain tap + in unstick). Foreman informed 20:02Z. UI note: ✓ target only 24x24 px on iPad.
- Item-pick «kipgo» off-screen after 8 scrolls = KK78 harness gap (F c4 19:26Z).

## WATCH-FOR results
- Ban hoa: none (passed Điện tuyển).
- NO-TURN «Sang ngày mới» with queued dialog: not seen.
- «Chờ tin» softlock: not seen.
- Illness dialog / cure road (Tĩnh dưỡng / Truyền thái y): none ever appeared.
- Rank over time: 0→1 y1 b1; 1→2 y1 b79; 2→1 «Bị giáng phẩm» y2 b189 (after «Kẻ hầu xin đi» option «Giáng một bậc, giữ kỷ cương»); 1→2 y3 b359; 2→1 «Bị thu hiệu ban» y4 b441 (no warning dialog before); then rank 1 for years 4-13 while promo roads 316 seen / 94 taken (decree 276, exam 26, select 14) = NO ROAD UP family.
- Map marker «Phật đường 1 bóng» covered by right info panel #kshR (.k3p.k3py) on iPad; made the picker stall ×5 (dead-ipad shot on s20l container /home/user/out/shots-flight2-s20l/dead-ipad-1795912150975.png).
- Item-pick grid re-opened 3× by «Gửi quà mừng» with no gift given (every item locked / confirm unusable) ~buổi 660.
- «no way out» #kveil (no reachable button) ×1 ~buổi 560, self-cleared.
- Two-tap plaque «Chọn» does nothing family (rows below; likely same ✓/Chọn harness family): Ta kể thêm chuyện của cha ta; Trò chuyện với cung nữ ×3; Xóa dấu vết ×2; Xử nhân chứng ×7; Chọn làm cung nữ thân cận; Thêm cung nữ ×2; Giao việc phòng bị.
- Console 404 leading-slash «/https://ctm-img.victoria-tntt.workers.dev/img/…webp» seen repeatedly (phi-tan-cung-xuan-sang, ngu-hoa-vien-xuan-sang, ngu-thu-phong-xuan-sang…); also /img/kit/emo-anim/binh.webp, /img/kit/emo-fx/binh.webp (×100+) and /%23n.
- Dialogs below the screen: one «no way out» (above); none else flagged.

## Harness bug rows (verbatim from flight2-s20l.md)
## Bugs

- [load] ×1 first-load screen «Lần đầu nhập cung» stalled → entered by a real tap on «Vào cung ngay»
- [game] ×1 two-tap plaque «Ta kể thêm chuyện của cha ta, cho cả phò»: «Chọn» tapped for real, the lift stays (does nothing)
- [harness] ×1 NO-EXIT DIALOG .dlg «Đông sở» (div.dlg.kpsc.kstage): no button at all for 30 s (taps on the scene / backdrop did not close it) → later visits unstuck at once by taps
- [game] ×8 two-tap plaque «Trò chuyện với cung nữ · Tốn 1 khắc»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×2 two-tap plaque «Xóa dấu vết · Tùy duyên · Tốn 2 khắc · 4»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×3 item pick grid: the confirm «kipgo» stays off-screen after 8 real scrolls ()
- [game] ×1 no way out: no button of the dialog can be reached (all below the screen / clipped, nothing scrolls): #kveil «» — lost: Ô lưu / Xem bản thân / Sắc80Tài57Tâm cơ9Đức1Dan / Bạc2247Sức77/90
- [game] ×1 item pick grid «» re-opened 3× by «Gửi quà mừngTốnmón quà 1Đượcthiện cảm th» with no gift given (every item locked / confirm never usable) — the robot stops opening it for 6 buổi
- [game] ×7 two-tap plaque «Xử nhân chứng · Vững · Tốn 2 khắc»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×1 two-tap plaque «Chọn làm cung nữ thân cận · Tốn Bạc 30»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×4 two-tap plaque «Thêm cung nữ · Tốn Bạc 20»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×2 two-tap plaque «Giao việc phòng bị · Tốn 1 khắc»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×2 two-tap plaque «Biếu»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×2 two-tap plaque «Hỏi chuyện»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×6 two-tap plaque «Xử nhân chứng · Rất vững · Tốn 2 khắc»: «Chọn» tapped for real, the lift stays (does nothing)
- [game] ×4 two-tap plaque «Xóa dấu vết · Có cơ · Tốn 2 khắc · 40 bạ»: «Chọn» tapped for real, the lift stays (does nothing)
- [harness] ×3 picker stalled 15 steps / 23 s on .kscn «» without a real tap (noclose 16; last refused tap: DEAD BUTTON «Phật đường1 bóng») → tapped «Quay trái»
- [harness] ×1 picker stalled 15 steps / 23 s on .kscn «» without a real tap (noclose 16; last refused tap: DEAD BUTTON «Phật đường1 bóng») → tapped «Trang sức»
- [harness] ×1 picker stalled 15 steps / 23 s on .kscn «» without a real tap (noclose 16; last refused tap: DEAD BUTTON «Phật đường1 bóng») → tapped «Quay phải»
