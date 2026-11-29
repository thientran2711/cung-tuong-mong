# E-FS2 flight seat (iPad 1180x820, skilled) — results + HANDOVER (29/11 07:25Z, depth 6, rolled on context ~37 % of 1M window; START ~2 %)
Coordinator: Foreman E session_01DgYSWnfmRbkZT23NQSBKD2. Brief: dev/handover/briefs/E-FLIGHT-SEAT.md + E-T4-HARNESS.md. Harness flag: e0cad544 (flight2-harness-pin) + my local 4-line dlgDom patch (harness-e0cad544-dlgdom.patch). T4 12:00Z restart on the flight build; stop 15:00Z.

## Lives (iPad, skilled, real taps)
| life | seed | build | result |
|---|---|---|---|
| 1 | 102300 | accaaef0/f4933e96831b | Ban hoa b1 (debut board 1/10) INVALID |
| 2 | 20704 | accaaef0 | retired b921 yr7 no ending (harness BUILD MISMATCH) 0 PLAYSTOP |
| 3 | 361755 | 64c74245 | abandoned b86 (mismatch) |
| 4 | 308478 | 6df77f90/f65289b9d10b | DONE «Xuất cung về quê» age 27 b1010, 1408 taps, 0 PLAYSTOP; 1 covered map button (known .mapsc under Ân sủng panel); co-board 0 moves ×2 = BUG candidate |
| 5 | 213888 | 7a717178dfed | Ban hoa b1 (board 2/10) INVALID |
| 6 | 94531 | 7a717178dfed | retired b545 yr4 (dress-chest wander ~15 min + mismatch) |
| 7 | 149557 | 7215a9bf242f | Ban hoa b1 (board 3/10) INVALID |
| 8 | 432294 | 7215a9bf242f (pinned local copy :8898) | DONE «Xuất gia làm ni cô» age 27 b1274, 13547 taps, dead 0, stuck 0, 0 PLAYSTOP; bugs 11 (SAVE STALE ×13 harness, kipgo ×1, harness picker stalls ×11: 5 of them with last refused tap = disabled «Sang ngày mới» (DAYQ family) and the harness got out by tapping dress-chest tabs) — VALID |
| 9 | 1204622 | 565f537ce8b2 | Ban hoa b1, no board («Cúi đầu chờ xét») INVALID (ruling a), BANHOA family |
| 10 | 1184437 | 565f537ce8b2 | abandoned b~150 after 2 no-reachable-button dialogs (REAL PLAYSTOP) |
| 11 | 1406102 | 63bf7a613e4d (auto-pin :8944) | STOPPED at 12:00Z by Foreman E (INCOMPLETE-clean, no ending): CP buổi 1600 year 12 save 351152 chars; 1 no-reachable-button dialog «Cấm cung giới nghiêm» (rule d, reported); results in lives/E-FS2-ipad-11-* |
| 12 | 1138674 | 695be59a02cd | Ban hoa b1, no board INVALID |
| 13 | – | – | aborted at start (restarted as 14) |
| 14 | 1608787 | 695be59a02cd (auto-pin :8764), pick=^Dâng(...) | DONE «Xuất gia làm ni cô» age 25 b1009, 10249 taps, VALID. PLAYSTOP candidates (rule d, no reachable button, build 695be59a02cd): «Tết Thất tịch · Chuyện bên lề hội» (dlgDom: .k3right h0), «Thánh thọ Thái hậu · Chuyện bên lề hội», «Đại lễ sắc lập Thái tử»; dead close «Chọn sổ» «Lui» (3 taps, stays); two-tap plaque «Chọn» does nothing ×9 (harness-suspect: plaque lift); kipgo ×2 |
Lives 8/11/14 run in THIS container (out8/out11/out14 under /home/user/wt) — a successor session in a new container CANNOT continue them; copies of their result files are in lives/ (snapshot 07:25Z). If this container is reclaimed they stop.

## PLAYSTOP (rule d) = «dialog with no reachable button» (DLG-CLIP / KPANEL), 4 repros, builds 565f537ce8b2, 63bf7a613e4d, 695be59a02cd
Dialogs: «Lễ Phật đản», «Thái hậu bệnh nặng», «Cấm cung giới nghiêm» (class kpsc kgiftdlg kpanel), «Tết Thất tịch · Chuyện bên lề hội» (class dlg kpsc kpanel, no kgiftdlg). Latest dump (E-FS2-ipad-14-nohit-Thatich-chuyen-ben-le-dump.json): #mb scrolls (sh 763 > ch 531, scrollTop 232 = max) but div.k3right (the options) has computed height 0px / max-height 0px, so the 2 buttons sit at y=1042/1182 on the 820 px screen; hooks kesdlg/kdscroll/kdper absent. Fixer: E-KPANEL-FIX session_01DgYSWppFTCmh8SvbS9AWBJ (informed). E-S5F could NOT repro on c73c7c5d (the hooks kitDlgFit/kitDpApply add scroll classes) — repro on the NEWEST build is the open question: the successor's lives on the newest LIVE should look for «no way out» in the log and push the dlgDom dump.
Other findings (logged, not PLAYSTOP): #kg82 cờ board takes no stone (BUG candidate, life 4, ✕ reachable); hat boards raw 0.00 (known); gift picker kipgo off-screen (K-KRI, life 2/6); dress-chest «Rương trang phục» wander (lives 6, 8, harness loop, ✕ reachable; greyed «Chờ tin» + «Có tin đang chờ» banner seen = DAYQ family); «SAVE STALE» = harness false alarm (reload check passed: save restored in full, hash identical, lives 2/4/8); Đông sở loop = harness false positive; leading-slash /https://ctm-img… 404 ×100 (FLIGHT-OFFLINE family).

## How to run (successor)
1. Fetch review/flight2-harness-pin (e0cad544) --depth=30 under flock /home/user/wt/fetch.lock into a sparse dir; apply dev/handover/robot/flight/E-FS2/harness-e0cad544-dlgdom.patch (4 lines, read-only dump of the top dialog geometry).
2. CTM_REPO=<repo clone> node dev/test/robot-rt.js https://thientran2711.github.io/cung-tuong-mong/ <out> dev=ipad bot=skilled seed=<fresh random> life=E-FS2-ipad-<n> resume=1 "pick=^Dâng (Cầm|Kỳ|Họa|Thư|Vũ|Thi|Ca|Sáo|Nhạc|Tỳ|Đàn|Cờ)" inside an until-loop; auto-pin serves the build on 127.0.0.1 (no manual recipe needed on e0cad544).
3. Kill the until-loop PARENT bash before the robot, or it respawns and several robots share one profile.
4. VALID rule (C15 ruling a): a life that ends after an unplayed debut board or no board = INVALID, next life, no PLAYSTOP line. PLAYSTOP only for what a real player would hit. Git push: full checkout (NOT sparse: a sparse checkout makes `echo >> status.md` create a stub and the commit deletes the file — always check `git show --stat HEAD` for deletions before pushing); fetch refspec +branch:refs/remotes/origin/branch, checkout -f --detach, push in a retry loop, verify the branch contains the commit.
5. Report to the Foreman E (send_message) + lines at the END of FOREMAN_E_STATUS.md; PLAYSTOP → «FOR MAIN 198 PLAYSTOP» line in MAIN_STATUS.md within 1 h.

## FINAL 29/11 12:00Z
Life 8 DONE valid (Xuất gia b1274), life 14 DONE valid (Xuất gia b1009), life 11 stopped INCOMPLETE-clean at 12:00Z. No new lives started after the 07:20Z ruling. Seat finished.
