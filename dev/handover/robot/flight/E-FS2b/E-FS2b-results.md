# E-FS2b flight seat (iPad 1180x820, skilled) — results
Coordinator: Foreman E c2 session_01DgYSWnnXDjEVYRXFUV6eEd. Harness e0cad544 + dlgDom patch (E-FS2/harness-e0cad544-dlgdom.patch), auto-pin, RT_TEST_RELOAD=40, pick=^Dâng(...) persona tweak. Runner: setsid chain.sh → life.sh until/resume loop (/home/user/wt in this container).

| life | seed | build | result |
|---|---|---|---|
| 1 | 332083 | 3fd9dd0e6880 (e00e708e) | Ban hoa b1 AFTER a played debut board (dan 1/10 raw 5.30) — day-1 Ban hoa, log-only |
| 2 | 800939 | 3fd9dd0e6880 | RETIRED b800 y6 rank 1 (runner error: browser closed 10:42Z, then LIVE moved to the kpanel fix) — 4 kpanel PLAYSTOP hits, dead 1 (Phật đường pin under #kshR, known), stuck 0; reload check b40 OK; kipgo off-screen (log-only); two-tap «Chọn» (log-only); **PLAYSTOP kpanel «Đại hàn, tuyết lớn» y1 Tháng chạp (b~110)** |

## PLAYSTOP 08:10Z — «Đại hàn, tuyết lớn» (VIỆC), class `dlg kpsc kipdlg kpanel` (note kipdlg = item-picker class; the kipgo picker was hit just before)
dlg 310,123 560x574; #mb overflow auto sh 767 ch 531 st 236 (bottom); div.k3right r 325,693 h 0px mh 0px sh 1017 ch 0 → 3 options «Chia than của mình cho n… / Mời nàng ta sang cung mì… / Đóng cửa giữ than cho mì…» below the 820 px screen; hooks [] (no kesdlg/kdscroll/kdper/kdreach). Same .k3right-collapse family as E-FS2 L14 / E-S5F / FS4-speed-5. Evidence: E-FS2b-ipad-2-nohit-Daihan.png + -dump.json.

2nd hit same life ~08:20Z: «Thái hậu bệnh nặng» class dlg kpsc kpanel (no kipdlg), .k3right h 0 sh 1181, #mb st 236 bottom, hooks [] — options «Tự tay hầu thuốc…/Mua thuốc quý dâng…» below screen. Evidence E-FS2b-ipad-2-nohit-Thaihau{.png,-dump.json}.
3rd hit same life ~08:48Z y2 b~210: «Tỉnh thân» class dlg kpsc kpanel, .k3right h 0 sh 961, #mb st 251 (bottom) — 3 options below screen. Evidence E-FS2b-ipad-2-nohit-Tinhthan{.png,-dump.json}. L2 = 3 kpanel hits in ~210 buổi on 3fd9dd0e6880.
4th hit same life ~09:20Z y3: «Có người đến» class dlg kpsc kpanel, .k3right h 0 sh 793 — 3 options below screen. Evidence E-FS2b-ipad-2-nohit-Conguoiden{.png,-dump.json}.

## kpanel fix confirm (KEY JOB)
- LIVE 9ecf9ab0 (build 8c7ae76d4b42, MAIN 200 10:41Z) → life 3 (seed 1006272) on LIVE, auto-pin.
- PRE-LIVE: life 90 (seed 1978126) on review/e-kpanel-fix-rv197c db076d7d (next to land; index stamps «9ecf9ab0+» build 1220e483327c — stamp not refreshed for db076d7d) served locally :8990, pin=0.
| 3 | 1006272 | 9ecf9ab0 / 8c7ae76d4b42 (kpanel fix) | retired b100 y1 (LIVE moved) — 0 no-way-out, stuck 0 |
| 90 | 1978126 | db076d7d / 1220e483327c (kpanel+khpre, local pre-LIVE) | retired b167 y2 rank 2 (flight build out) — **0 no-way-out**, stuck 0, dead 0 |
| 4 | 867933 | c2f32fbf / a777ea9c4b52 | retired b<50 y1 (flight build out) — 0 no-way-out |
| 5, 50 | 1769011, 1581824 | FLIGHT BUILD 64444069 / fa4c99882edd | started 11:50Z (two chains) |

kpanel verdict so far: pre-fix 3fd9dd0e6880 = 4 hits in 800 buổi (first at b~110); with the fix 0 hits in 167+100+<50 buổi on 3 lives. Final verdict on the flight build.

## FLIGHT (T4) on FLIGHT BUILD 64444069 / fa4c99882edd — harness F 2e01affc + dlgDom (applied clean)
| life | seed | result (14:25Z) |
|---|---|---|
| 6 | 450252 | RUNNING b450 y4 rank 2 — 0 no-way-out, stuck 0, dead 0; reload check b40 OK |
| 60 | 1783114 | RUNNING b400 y3 rank 1 — 0 no-way-out, stuck 0, dead 0; reload check b40 OK |
Log-only: kipgo picker off-screen ×1, two-tap «Chọn» ×3 («Trò chuyện với cung nữ», «Xóa dấu vết»), late «Lui» 10.8 s on a .kscn ×1. 0 PLAYSTOP.

### ★ FINAL iPad kpanel VERDICT = PASS
iPad 1180x820 skilled, real taps: pre-fix 3fd9dd0e6880 → 4 «no way out» kpanel dialogs in 800 buổi (first at b~110; kipdlg + plain kpanel variants). With the fix: 9ecf9ab0 b100, db076d7d b167, c2f32fbf b<50, FLIGHT 64444069 b450 + b400 → **0 no-way-out in ~1170 buổi** across 5 lives. No kpanel dialog without a reachable option seen on the flight build.

## STOP 15:00Z (T4 end) — both flight lives INCOMPLETE-clean
| 6 | 450252 | stopped b~570 y5 rank 1 — 0 no-way-out, stuck 0, dead 0; +harness dress-chest picker stall ×7 (known wander, log-only), two-tap ✓ hand ×1 |
| 60 | 1783114 | stopped b~560 y4 rank 1 — 0 no-way-out, stuck 0, dead 0 |
Final kpanel iPad verdict unchanged: PASS (0 hits in ~1300 buổi on fix builds, ~1130 of them on the flight build). E-FS2b done; runner stopped, nothing left running.
