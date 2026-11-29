# flight2-s25f bugs (iPad 1180x820, cautious, seed 2026112611, build b=63bf7a613e4d (s bd3e06b4) = LIVE 9732569c, harness e0cad544)
PRIORITY #1 CHECK: OD flight plan 28/11 | main 9732569c | review/flight2-s25 (s25e e76d74a3) | claims s25 #2; kpanel PLAYSTOP family already open in MAIN_STATUS (E-S5F, E-FS4b, B khdlg).

LIFE flight2-s25f ENDED «Xuất gia — làm ni cô», age 23, year 5, rank 1, buổi 649, taps 4725, dead buttons 0, stuck 0, bugs 8 (6 game, 2 harness), promo 56 seen / 14 taken (decree 56). Single Chromium, no tab crash.

## Bugs
1. [game] ×5 two-tap plaque «Xóa dấu vết · Có cơ · Tốn 2 khắc · 40 bạc»: «Chọn» does nothing. Per F9 / MAIN 199 07:58Z = harness (✓ opens a mini-game intro first), NOT a game bug.
2. [game] ×4 «no way out» dialogs (kpanel / card-hand family, no button reachable, nothing scrolls): «Tiết Vạn thọ · Chuyện bên lề hội»; «Hạn hán, mất mùa»; «Sứ đoàn vào triều»; «Thái hậu bệnh nặng». Same family as E-S5F / E-FS4b / B khdlg PLAYSTOPs, here on the OLDER build b 63bf7a613e4d (so the family predates fa41179e fixes). The life continued after each (harness recovery), so not a hard softlock in this seat's run.
3. [game] ×2 item pick grid: confirm «kipgo» stays off-screen after 8 real scrolls (same as s25e bug 2).
4. [harness] ×2 picker stalled on .kmov «» (area 12/13), tapped «Ta biết rồi» / «Tiếp theo».

## Console
404 /img/kit/*, /%23n (local serve has no img/); 429 /hello (local serve).
robot-audit.js is not in e0cad544 nor main: audit not run.
