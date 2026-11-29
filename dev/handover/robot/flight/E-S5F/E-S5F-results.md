# E-S5F results (iPad 1180x820 pointer, real taps, harness e0cad544+dlgdom, LIVE dfd1383b+ / 695be59a02cd)
| life | bot | seed | build | ending | age | buổi | taps | verdict |
|---|---|---|---|---|---|---|---|---|
| E-S5F-ipad-1 | speed | 91608685 | dfd1383b+ / 695be59a02cd | STOPPED y5 b623 (no ending): save softlocked on «Cung nữ bị ức hiếp» (cards never dealt) on its build; resumed onto LIVE a777ea9c4b52 11:30Z but the harness stalls on the boot screen after resume (see below) | 22 | 623 | | NOT FINISHED — PLAYSTOP-blocked |
| E-S5F-ipad-2 | sens | 1062653331 | dfd1383b+ / 695be59a02cd | STOPPED 11:55Z at y7 t72 (T3 flight move) | | | | INCOMPLETE-clean (only the kpanel hits above) |
| E-S5F-ipad-3 | rand | 483841710 | dfd1383b+ / 695be59a02cd | Ban hoa (day 1, right after the debut «Hoàng thượng» dialog Cúi đầu chờ xét / Dâng Kỳ, no board played; HALL ODDS BODY «NONE») | 20 | 1 | 45 | INVALID (ruling a) — BANHOA-KEEP4 family |
| E-S5F-ipad-4 | rand | 732724770 | dfd1383b+ / 695be59a02cd | Ban hoa (day 1, after debut board «dan» played 4/10 raw 5.50) | 18 | 1 | 72 | VALID (board played) — BANHOA-KEEP4 family |
| E-S5F-ipad-5 | cautious | 365947398 | dfd1383b+ / 695be59a02cd | STOPPED 11:55Z at y8 t87 (T3 flight move) | | | | INCOMPLETE-clean (only the kpanel hits above) |

Log-only: 404 /img/kit/emo-anim/binh.webp and /img/kit/emo-fx/binh.webp (LIVE console).

Persona tweak (Foreman E 06:51Z) from ipad-6 on: pick=^Dâng <tài>$ → debut «Hoàng thượng» card always takes «Dâng <tài>» (trial board), never «Cúi đầu chờ xét». ipad-1..5 ran without it.

## PLAYSTOP hits (dialog with no reachable button; the harness cleared each one only by reloading the save)
| life | when | dialog | family | filed |
|---|---|---|---|---|
| ipad-1 | y2 t14 | «Lễ Phật đản» (kgiftdlg) | kpanel .k3right 0px | MAIN 198 07:20Z |
| ipad-1 | y3 t23 | «Tết Nguyên đán · Chuyện bên lề hội» | kpanel .k3right 0px | MAIN 198 07:20Z |
| ipad-5 | y2 t22 | «Lũ lớn, mất mùa» | kpanel .k3right 0px | MAIN 198 08:03Z |
| ipad-5 | y4 t38 | «Đại xá thiên hạ» | kpanel .k3right 0px | MAIN 198 09:00Z |
| ipad-1 | y5 t52 | «Cung nữ bị ức hiếp» (ksz3 khdlg) | card-hand: cards stay khideout under .k3body (DLG-CLIP) | MAIN 198 09:20Z |
| ipad-2 | y4 t46 | «Ôn dịch» | kpanel .k3right 0px | MAIN 198 09:45Z |
| ipad-2 | y5 t48 | «Đại phóng cung nhân» | kpanel .k3right 0px (sh 1104) | results only |
| ipad-5 | y7 t73 | «Khoa thi Đình» | kpanel .k3right 0px (sh 961) | results only |
From 09:40Z (E c2): further .k3right hits on 695be59a02cd are logged here only (fix 9ecf9ab0 landing via LC42); MAIN is now 200.

Log-only (watch): ipad-1 after the harness's in-page save reload that cleared «Cung nữ bị ức hiếp» (09:16Z) sat ~63 min on the boot screen «Sửa soạn nhập cung · Tranh người trong kiếp này: đủ cả» (bar full, no button); the harness logged nothing and stuckMin=15 never fired. Killed + resume=1 (fresh browser, same save hash 72e843d7) at 10:21Z → booted at once, play continued b622. Either the in-page reload boot stalls (game) or the harness loop blocked; a fresh page load is fine. Shot kept locally (keep-ipad1-bootstall-1019.png).

LIVE re-check 11:45Z (E c2): reload5 softlock save on LIVE 03f3e338 (page cae8b398dd9c, SW active, iPad) → «Cung nữ bị ức hiếp» deals 2/2 tappable cards on 4/4 loads (cold + 3 reloads, 10–11 s after reload). FIXED on LIVE.
Harness issue (log-only, for the harness owner): robot-rt e0cad544+dlgdom sat on the boot screen «Sửa soạn nhập cung · đủ cả» for > 60 min after its in-page unstick reload (09:16Z), and again > 8 min after resume=1 on LIVE a777 (11:31Z): no moments, stuckMin never fired. The same save boots in 10–22 s in a plain Playwright page on both builds → a harness wait, not a game hang.

## T3 flight (from 11:54Z): LIVE 64444069 (page fa4c99882edd, CTM_BI e124b118), harness F 2e01affc+dlgdom, iPad, debut «Dâng <tài>» pick, watchdog = fresh-browser resume after 12 min silence (no harness self-reload stall)
| life | bot | seed | ending | age | buổi | verdict |
|---|---|---|---|---|---|---|
| F2-ipad-1 | speed | 978583357 | Bị đuổi khỏi cung (nhận bạc mua chuộc), 7453 taps; dead button «Biếu › Chọn» under #mb (K-KRI-RING-BIEU family, log-only); [game] «Giao hảo» two-tap plaque «Chọn» lift does nothing ×1 (log-only) | 27 | 1133 | VALID |
| F2-ipad-2 | sens | 1011141982 | STOPPED 15:00Z at y5 t50 (end of T4 QA) | | | INCOMPLETE-clean |
| F2-ipad-3 | cautious | 652439730 | Ban hoa day 1 (debut card offered «Pha một chén trà dâng lên», which the first pick pattern missed → «Cúi đầu chờ xét», no board) | 20 | 1 | INVALID (a) |
| F2-ipad-4 | cautious | 565338412 | STOPPED 15:00Z at y7 t76 (end of T4 QA) | | | INCOMPLETE-clean |

Interim 13:56Z (flight 64444069): F2-ipad-1 y6 t66 · F2-ipad-2 y3 t31 · F2-ipad-4 y6 t61 — 0 no-way-out, 0 stuck, 0 watchdog restarts, 0 PLAYSTOP.

## FINAL (15:00Z) — E-S5F
- Flight build 64444069 (fa4c99882edd), harness F 2e01affc+dlgdom, iPad 1180x820, 11:54–15:00Z: 4 lives (1 VALID ending, 2 INCOMPLETE-clean, 1 INVALID (a)) — **0 PLAYSTOP, 0 no-way-out, 0 stuck, 0 watchdog restarts**. Log-only: «Biếu › Chọn» covered by #mb (K-KRI-RING-BIEU), «Giao hảo» two-tap plaque lift ×1.
- Old LIVE 695be59a02cd (05:46–11:55Z): kpanel .k3right-0px PLAYSTOP ×7 over 3 lives + «Cung nữ bị ức hiếp» cards-never-dealt softlock (survived reload on 9e28a9a0+; FIXED by db076d7d, re-checked on LIVE 03f3e338 4/4).
- Harness note: robot-rt in-page unstick reload / resume can stall on the boot screen (stuckMin silent); the fresh-browser watchdog avoided it on the flight run.
- Debut pick pattern for future runs (all origin arts): ^\s*(Dâng \S+|Dâng (điệu múa|khúc đàn) (cố quốc|thảo nguyên|Ba Tư)|Làm bài khéo tay|Thêu một mảnh khăn|Bắn cung trước điện|Pha một chén trà dâng lên)\s*$
