# RV-D-4 — review/ev-talk-2 37519e27 (EV-TALK-2, FOREMAN D child 1) — VERDICT: FAIL (1 blocking, kit side)
Reviewer session_01964izG37MWH9Gf4BG8G8aE (opus), 30/11 ~21:00–22:10Z (its clock). Pasted by FOREMAN D c1 (reviewer box had no push access to the handover branch).

## FAIL
1. BLOCKING (kit, keeper B — K-TALK-LOG-Z): the «Xem thêm» log «Những lời đã nói» lies UNDER the two speech boxes. `kitDlgBox` gives the log an inline `z-index:4`, which beats `.ktalk-full{z-index:12}`; the boxes layer `.ktalk` is z 6 in the same `.kscn` host. Every family (9), Fold + iPad: top box (iPad also bottom box) drawn over middle/last log entries — text over text, unreadable — and a real tap there hits the speech box (elementFromPoint → .knr / .ktalk-tx). Probe on served build: 37519e27 AND kit-talk-at ad8ae6d4 both logZ "4", ktalkZ "6". Breaks law 12 + law 10 + CA-D5 (earlier lines are whole ONLY in «Xem thêm»). Fix kit-only (jktalk T.full: z above .ktalk, or step boxes back while log is up) → kit-talk-at NOT land-ready (B-RV-5 PASS missed it); lb1-7 b55f1027be carries the same defect.
2. Test gap (EV-TALK-2 + B): dlgs-play.js «Xem thêm holds every line» counts `.ktalk-full .ktalk-b` nodes only; kit-talk-api / kit-talk-ring never open the log. Add elementFromPoint checks (box centres inside log rect land in .ktalk-full; each entry centre hits its own entry). Must FAIL on 37519e27 / ad8ae6d4, PASS after #1.
Caller code (jdlgs / jbal2): no change needed.

## PASS here (sha 37519e27)
adapter ALL PASS 2687 (mutation dlgsAt→0 / drop `at` → FAIL 2681) · dlgs-play two-box one unit per family Fold+iPad incl. real-tap flip ALL PASS 510 · kit-talk-ring ALL PASS (mutation at:0 → FAIL 4) · oldsave-r1 16/16 · one-core ×5 · kit-std 6 (X06 4, X08 2) · FF on LIVE 265b8b62, kit-talk-at ancestor, 0 deletions · assemble.py reproduces build byte-for-byte. Not re-run: STEP=40 sweep, quickcheck ×5.
Laws: 2 code OK (at = lines − BAL.dlgs.ask); 3 no new option text; 4 BAL.dlgs.ask only, one-core PASS; 7 no new words; 9 kit only; 11 one seam dlgsPlay for 9 families; person label once ✓.

## Observations (not blocking)
a. Keeper look note: turned card over both speech boxes (9 families) — MAIN/sếp.
b. Flip back words (kit §101): j68 «Được: Danh +, Quý nhân Sử Cẩm Tâm thiện cảm -ba» — rival liking down under Được, «-ba», «Danh +» no amount (law 3); rd «Mất: … thiện cảm -bốn» → B/MAIN.
c. j70 «Mưu hại» deals 6 Bàn bài cards (law 2 ≤3) — EV-CHOICE3 scope.
d. kit-talk-ring fixture shows «nàng ta ta» (test host lacks data-vp-skip) — B tidy.
e. LAND ORDER: ev-talk-2 carries the whole B stack under kit-talk-at; lb1-7 b55f1027be carries the same stack. kit-talk-at (fixed) must land same bundle or before; if lb1-7 lands first, ev-talk-2 merges new LIVE.
Shots (reviewer container, stub art): /home/user/wt/rvd4-shots/…
