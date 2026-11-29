# B-FINAL-LIVES — flight QA, findings only (session_01N1tNP4gZJbTKFsZPZsBGnG)
PRIORITY #1 CHECK: brief briefs/b-final-lives.md | reused harness: dev/test/robot-rt.js (real taps, realtap.js) from review/b-ps-punish d926ef6a (robot-realtap + RT_TEST_PUN hook) + pshunt hooks hook-conf/hook-demo/hook-cold | reports b-ps-roles «HANDOVER r2», b-ps-punish | claims: this seat only. No new harness: one test-only env added locally (RT_RELOAD_EVERY=n → the existing RT_TEST_RELOAD reload + «Tiếp tục» path every n buổi; not pushed).
START_CTX ~5 % (estimate, 1M window) → roll at ~30 %, ceiling 60 %.

## Setup (06:02Z)
- Game = LIVE c73c7c5d (build b 695be59a02cd t 03:42Z) served by dev/test/rt-serve-build.sh on 127.0.0.1:8811 (self-check 137 paths 200). Real taps only; reload + «Tiếp tục» every 50 buổi; slice 340 buổi (≈ year 3).
- Lives: maid-fold-11 / maid-ipad-12 (origin cnv) · cons-fold-13 (tt) / cons-ipad-14 (nc) · pun-fold-15 / pun-ipad-16 (tt; hooks cấm túc b5 → giáng b60 → lãnh cung b120, then plays on to leave).
- Known noise (not new): console 404 «/%23n» (FLIGHT-OFFLINE parking item), 429 /hello (co-op server, offline flight irrelevant).

## Progress 1 (07:08Z, LIVE c73c7c5d; coordinator now Foreman B child 8 session_01N1tNP2mF2YnkTvTBNuTjes)
| life | device | buổi (06:47Z ckpt) | reloads+«Tiếp tục» | dead buttons | stuck | page errors |
|---|---|---|---|---|---|---|
| maid-fold-11 cnv | Fold | 150 | 2 | 0 | 0 | 0 |
| maid-ipad-12 cnv | iPad | 107 | 2 | 0 | 0 | 0 |
| cons-fold-13 tt | Fold | 251 | 5 | 0 | 0 | 0 |
| cons-ipad-14 nc | iPad | 61 | 1 | 0 | 0 | 0 |
| pun-fold-15 tt | Fold | 73 (cấm túc b5 ✓, giáng b60 → Quý nhân ✓) | 1 | 0 | 0 | 0 |
| pun-ipad-16 tt | iPad | stalled b1 45 min (robot, see C1) → replaced by pun-ipad-17 (nc) | – | 0 | 0 | 0 |
PLAY-STOPPERS: 0 so far.
### BUG candidates (after flight)
- C1 (06:2xZ, pun-ipad-16, iPad, LIVE c73c7c5d, tú nữ y1 tháng 3): «Đông sở» stage (div.dlg.kpsc.kstage): real tap on hand card «Trò chuyện với Tú nữ Chân Vân Tịch · Tốn 1 khắc» did not lift (2 s); robot saw no button 62 s, then recovered by taps. Shot (iPad): hand cards shown, «Sang buổi» live. Machine load avg >20 (6 lives on 4 cores) → likely timing; same family as kstg-pick-recover / «two-tap plaque» lines (B-PS-LIFEEND, KK79). Not a play-stopper (way out existed).
- C2 (cons-fold-13 / cons-ipad-14): «late button» «Vào cung ngay» 11.7–14.2 s after #klife opened; «Trâm ngọc bích» 10.5 s after #kmrew. Load avg ~17 on 4 cores → most likely machine load, re-check on the 12:00Z short lives (1–2 lives at a time).
- C1 RESOLVED (07:05Z, hand repro on pun-ipad-16 save, iPad 1180x820 real mouse): «Đông sở» card tap lifts it + preview with a green ✓ (top-right of the preview); tap ✓ → «THÀNH Trò chuyện» result card with «Tiếp ▸». Game works for a person. The 45-min loop (reload did not help) = robot-rt does not find the ✓ (not a button/label it reads) → FOR FOREMAN E harness (same as b-ps-roles «iPad tú nữ selection» gap). NOT a play-stopper.
- C3 (wording, pun-ipad-16 same save): header chip «Tú nữ», Đông sở lines say «Tú nữ Hạ Vân Khanh», the result card says «Thường tại Hạ Vân Khanh»; title «Tiếp tục: Quý nhân Phương Nhu Gia» while she is still Tú nữ in Đông sở (selection not done). Rank label of the same person differs by screen → BUG candidate (after flight), shots /home/user/wt/flout/probe/b.png d.png (not in git).
