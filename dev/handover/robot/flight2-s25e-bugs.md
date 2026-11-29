# flight2-s25e bugs (iPad 1180x820, cautious, seed 2026116603, build b=d7d5fa351a4d on main 6e12f22e, harness 6e12f22e/31eb85de)
PRIORITY #1 CHECK: OD flight plan 28/11 | main 31eb85de | review/flight2-s25 (s25a-d, g2a-g2f records) | claims s25 #2 (took over from s25 #1 at buổi 519).

LIFE flight2-s25e ENDED «Xuất cung — Xuất cung về quê», age 26, year 8, rank 0, buổi 1108, taps 3048, dead buttons 0, stuck 0, bugs 4, promo roads 79 seen / 20 taken (decree 76, select 3). Cause: Hoàng thượng deposed by the Đại tướng quân clan in year 8, the new emperor pardoned childless consorts. Resumed from ckpt at buổi 519 (save hash identical), one container freeze 03:45Z-04:47Z (all processes died, relaunched resume=1 from ckpt buổi 630, no data lost).

## Bugs (same 4 as the s25a partial record, none new)
1. [game] two-tap hand «Trò chuyện với Tú nữ Dư Hàm Yên · Tốn 1 khắc»: tapped for real, nothing lifted (2 s), S and frame unchanged.
2. [game] item pick grid «kipgo»: confirm stays off-screen after 8 real scrolls.
3. [game] two-tap plaque «Trò chuyện với cung nữ · Tốn 1 khắc»: «Chọn» tapped for real, the lift stays (does nothing).
4. [crash] tab crashed (Page crashed) at buổi 463 while 5 Chromium lives ran together (13.4 of 16 GB). Memory pressure, NOT a proven game bug. No crash in the 590 buổi since (single Chromium after resume). NOT a PLAYSTOP.

## Console (every life)
- 404 «/https://ctm-img.victoria-tntt.workers.dev/img/…» leading slash (phi-tan-cung-xuan-sang, ngu-hoa-vien-xuan-sang, ngu-thu-phong-xuan-sang, ngu-thu-phong-thu-chieu, tam-cung-dem-ha-toi): still present on the LIVE-path build.
- 404 /img/kit/emo-anim/*, emo-fx/*, emo-tinhtu.webp, ico-download.webp, /%23n: local serve has no img/ (likely not a LIVE bug).

## Not seen
Demotion road, NO-TURN, «Chờ tin» softlock. Illness dialogs seen (Bắt mạch chữa bệnh buổi 0 yr1; Thái hậu bệnh nặng yr3).
Robot audit script (robot-audit.js) is not on main 31eb85de; audit not run by this seat.
