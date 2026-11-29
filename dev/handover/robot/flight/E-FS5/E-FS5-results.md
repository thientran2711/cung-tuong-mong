# E-FS5 flight seat — Fold cover 412x1058@2 (RT_VP local 1-line harness override, robot-rt.js L1010), style lover
START_CTX ~0 % (depth 7). Build under test: harness-pinned 726c742a (bundle 3400336180c2, 18:45Z); LIVE moved to 81f9733c at ~20:50Z, life 2 on the newest.
| life | seed | ending | age | buổi | VALID | playstops |
|---|---|---|---|---|---|---|
| lover1 | 5051 | Hồng nhan bạc mệnh — Khó sinh, băng huyết (death) | 24 (y5) | 684 | VALID (robot-audit) | 0 |
Logged only: SAVE STALE ×7 (harness false alarm, ruling b); #kpop hint «NO EFFECT» ×1 (play went on); ico-download.webp 404 (known). 0 dead buttons, 0 stuck, 0 page errors, 6266 taps.
Real reload/resume check for life 1: not done (do it in life 2).
| L2 | 5052 | Ban hoa age 18 b1 (64c74245, debut board played 4/10) | VALID, known family |
## HOST-mode cover (harness e0cad544 + E-FS2 dlgdom patch; local RT_VP not used — dev=cover preset 452x1158, khost=1, pick=«dâng kỳ|chén trà dâng»)
| life | seed | build | ending | VALID |
|---|---|---|---|---|
| host-lover4 | 5054 | dfd1383b+ | Ban hoa age 20 b1, 47 taps; «Hoàng thượng» debut card offered only «Cúi đầu chờ xét» / «Pha một chén trà dâng lên» (no «Dâng Kỳ»), NO debut board played | INVALID per ruling (a) (audit script says VALID) |
| host-lover5 | 5055 | dfd1383b+ | Ban hoa age 20 b1, 66 taps; debut «Dâng Cầm» board played (dan 5/10 raw 8.0) | VALID, known Ban hoa buổi-1 family, log only |
Host mode: rotate tip «Xoay ngang…» found and tapped at boot (1 tap closes it); game plays in the rotated #krotf frame, taps mapped by the harness; 0 dead buttons. L5 «two-tap hand Ra Dư đồ» no-lift = known Đông sở harness false positive (C15 note 2).
L3 (seed 5053, DIRECT 412x1058, pinned 64c74245) still running ≥ b1681 y12; its Chromium renderer ~3 GB RSS at b1681 (memory growth note).
| host-lover6 | 5056 | dfd1383b+ (bundle 695be59a02cd) | Xuất gia age 22 y5 b649, game-imposed (last bot tap «Cáo bệnh»), 6150 taps | VALID |
PLAYSTOP candidates on host-lover6 (HOST mode ?khost=1&krot=1, dev=cover 452x1158): three dialogs open with title + portrait but NO reachable option button — `.dlg.kpsc.kpanel` 560x574 at (310,123) in the 1180x820 virtual frame, body #mb scrolls but the option area `.k3right` has h=0px and starts at y≈929 (> vh 820), nothing scrolls it into view: «Đại hàn, tuyết lớn» (b≈2634 s), «Khoa thi Đình» (s 7663), «Yến đầy tháng hoàng tử» (s 8214). Evidence: evidence-lover6/nohit-*.png + -dump.json (dlgDom). DLG-CLIP family (MAIN 192) — NEW titles reported. Also «Chọn sổ» «Lui» tapped 3x, dialog stays (noeffect-1795942799044.png; opened via the harness unstick path, not a normal play move) — log only. Other: two-tap plaque «Trò chuyện…» no-lift (known Đông sở harness FP), 2x harness picker stalled on .kscn (harness).
## T4 FLIGHT QA (29/11 12:07Z–15:00Z) — flight build page s=e124b118 b=fa4c99882edd (main 64444069), harness F 2e01affc + E-FS2 dlgdom patch, dev=cover 452x1158 khost=1, bot=lover
| life | seed | status | notes |
|---|---|---|---|
| flight-cover-lover1 | 5071 | STOPPED INCOMPLETE-clean at CP buổi 1200 year 9 save 228373 chars (not dead, not an ending) | 0 dead buttons, 0 stuck, 0 page errors, 0 no-button dialogs on the flight build; only known #kpop hint NO EFFECT ×1; renderer RSS 2917 MB at stop (1.8 GB b50 → 2.5 GB b250 → 2.8 GB b500 → 3.3 GB b950) |
Earlier (old builds): L3 DIRECT cover 412x1058 seed 5053 stopped INCOMPLETE-clean b2381 y17 (renderer 4266 MB); host-cover L6 VALID Xuất gia; L10 host-cover stopped b250.
Host-cover no-button dialogs (kpanel .k3right / #mb) on dfd1383b+ / 61670b04: CONFIRMED by Foreman F — in ?khost=1 a touch swipe does not scroll #mb, wheel does; MAIN 201 ruled NOT a flight PLAYSTOP (reload → «Tiếp tục»), F fixes after the flight. None seen on the flight build in life 1 (950+ buổi... see above).
PLAYSTOPs on the flight build: none. Offline/reload check: L3 b80 kill→resume identical save (PASS).
## HANDOVER (E-FS5 final, 29/11 ~14:55Z)
Seat done (T4 ended). Nothing to resume: all robots stopped. Harness: /home/user/wt/rt3 = review/flight2-harness-p2 2e01affc + dlgdom patch; local RT_VP override only on old rt/rt2 trees. Driver scripts /home/user/out/driver2.sh. Lessons: keep the until-loop wrapper and robot as one process group (kill wrapper first); ps RSS of chrome-headless for renderer memory.
Also logged on the flight build (known families, log only): gift/item-pick «kipgo» confirm off-screen after 8 scrolls (K-KRI family); two-tap plaque «Xóa dấu vết» no-lift (Đông sở-type harness FP); ico-download.webp 404.
