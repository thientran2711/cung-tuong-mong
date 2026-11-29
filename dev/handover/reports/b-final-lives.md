# B-FINAL-LIVES — flight QA, findings only (session_01N1tNP4gZJbTKFsZPZsBGnG)
PRIORITY #1 CHECK: brief briefs/b-final-lives.md | reused harness: dev/test/robot-rt.js (real taps, realtap.js) from review/b-ps-punish d926ef6a (robot-realtap + RT_TEST_PUN hook) + pshunt hooks hook-conf/hook-demo/hook-cold | reports b-ps-roles «HANDOVER r2», b-ps-punish | claims: this seat only. No new harness: one test-only env added locally (RT_RELOAD_EVERY=n → the existing RT_TEST_RELOAD reload + «Tiếp tục» path every n buổi; not pushed).
START_CTX ~5 % (estimate, 1M window) → roll at ~30 %, ceiling 60 %.

## Setup (06:02Z)
- Game = LIVE c73c7c5d (build b 695be59a02cd t 03:42Z) served by dev/test/rt-serve-build.sh on 127.0.0.1:8811 (self-check 137 paths 200). Real taps only; reload + «Tiếp tục» every 50 buổi; slice 340 buổi (≈ year 3).
- Lives: maid-fold-11 / maid-ipad-12 (origin cnv) · cons-fold-13 (tt) / cons-ipad-14 (nc) · pun-fold-15 / pun-ipad-16 (tt; hooks cấm túc b5 → giáng b60 → lãnh cung b120, then plays on to leave).
- Known noise (not new): console 404 «/%23n» (FLIGHT-OFFLINE parking item), 429 /hello (co-op server, offline flight irrelevant).
