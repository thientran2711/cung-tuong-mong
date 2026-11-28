# K-OPTS-READER half A — before/after verdict table (KK70)

AFTER = 4a0d9669 (kk70after), BEFORE = 09e10cd3 (kk70before). Rows merge KK69 (dev/handover/reports/kk69-halfA.md, no logs kept) + KK70 runs (/home/user/wt/kk70-runs/{after,before}/*.log, sum.csv).
Result: pass = exit 0 and no FAIL line; nF = distinct FAIL lines in the log (KK70 logs only). BEFORE "—" = not run (after clean, or already covered).

Counts: SAME 37 · VACUOUS-FIXED 15 · WORSE 2

| file | AFTER | BEFORE | KOPTS | verdict | note |
|---|---|---|---|---|---|
| _fe_dbg.js | exit 1 (140s,KK69) | exit 1 (165s,KK69) | KOPTS reads 15 · blind-before 0 · plaques 0 | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| act-audit.js | TIMEOUT (1800s,KK69) | TIMEOUT (1800s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| act-merge-j3-look.js | pass (46s,KK69) | — | KOPTS reads 4 · blind-before 0 · plaques 0 | SAME | after clean; before not needed |
| act-merge-j3-ways.js | exit 1 (443s,KK69) | exit 1 (440s,KK69) | KOPTS reads 106 · blind-before 0 · plaques 0 | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| act-merge-j5-kcscan.js | pass (407s,KK69) | pass (294s,KK69) | — | SAME |  |
| act-split-vp.js | exit 1 (151s,KK69) | exit 1 (140s,KK69) | KOPTS reads 3 · blind-before 0 · plaques 0 | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| act-text-scan.js | TIMEOUT (900s,KK69) | TIMEOUT (900s,KK69) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| ban-cung-shots.js | pass (241s,KK69) | — | KOPTS reads 2 · blind-before 0 · plaques 0 | SAME | after clean; before not needed |
| bongloc-coop-catch.js | TIMEOUT (900s,KK69) | TIMEOUT 1F (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| bongloc-coop.js | TIMEOUT (900s,KK69) | exit 1 2F (548s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) (after TIMEOUT, before 1) |
| cb-gate.fn.js | pass (66s,KK69) | pass (47s,KK69) | — | SAME |  |
| cb-greet.fn.js | pass (24s,KK69) | pass (23s,KK69) | — | SAME |  |
| cb-ton.fn.js | pass (38s,KK69) | pass (31s,KK69) | — | SAME |  |
| charge-taps.js | pass (133s,KK69) | pass (105s,KK69) | — | SAME |  |
| cn-force.js | pass (203s,KK69) | — | KOPTS reads 81 · blind-before 3 · plaques 3 | VACUOUS-FIXED | after clean; before not needed |
| coop-ask-srvprobe.js | TIMEOUT (900s,KK69) | TIMEOUT 2F (901s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-b1.js | exit 2 (72s,KK70) | exit 2 (60s,KK70) | KOPTS reads 59 · blind-before 1 · plaques 1 | VACUOUS-FIXED | same failure mode |
| coop-b2b5.js | exit 2 (70s,KK70) | exit 2 (60s,KK70) | KOPTS reads 59 · blind-before 1 · plaques 1 | VACUOUS-FIXED | same failure mode |
| coop-ban-cung.js | pass (101s,KK70) | exit 1 2F (511s,KK70) | KOPTS reads 81 · blind-before 2 · plaques 2 | VACUOUS-FIXED | was BETTER;  |
| coop-bot-x.js | exit 1 1F (153s,KK70) | exit 1 1F (154s,KK70) | KOPTS reads 27 · blind-before 0 · plaques 0 | SAME | same FAIL set |
| coop-bot.js | exit 1 1F (141s,KK70) | exit 1 1F (141s,KK70) | KOPTS reads 43 · blind-before 0 · plaques 0 | SAME | same FAIL set |
| coop-chat.js | pass (98s,KK70) | pass (99s,KK70) | KOPTS reads 11 · blind-before 0 · plaques 0 | SAME |  |
| coop-cold-faction.js | TIMEOUT (900s,KK69) | TIMEOUT 3F (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-cyc.js | exit 2 (32s,KK70) | exit 2 (34s,KK70) | KOPTS reads 4 · blind-before 0 · plaques 0 | SAME | same failure mode |
| coop-cyhold.js | exit 2 (32s,KK70) | exit 2 (34s,KK70) | KOPTS reads 4 · blind-before 0 · plaques 0 | SAME | same failure mode |
| coop-dbg-hostdeath.js | exit 1 (47s,KK70) | exit 1 (49s,KK70) | — | SAME | same failure mode |
| coop-dresscode-scan.js | TIMEOUT (900s,KK69) | TIMEOUT (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-dresscode.js | TIMEOUT (900s,KK69) | TIMEOUT 2F (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-e2e-tr.js | TIMEOUT (900s,KK69) | TIMEOUT 3F (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-e2e.js | TIMEOUT (900s,KK69) | TIMEOUT 5F (900s,KK70) | — | SAME | both fail; rc/last-line only (no AFTER log from KK69) |
| coop-emo-seat.js | exit 1 7F (695s,KK70) | exit 1 7F (637s,KK70) | KOPTS reads 100 · blind-before 2 · plaques 2 | VACUOUS-FIXED | same FAIL set |
| coop-ending-screens.js | exit 1 1F (86s,KK70) | exit 1 1F (84s,KK70) | KOPTS reads 140 · blind-before 0 · plaques 0 | SAME | same FAIL set |
| coop-errand.js | pass (22s,KK69) | — | KOPTS reads 2 · blind-before 0 · plaques 0 | SAME | after clean; before not needed |
| coop-guest-maid.js | TIMEOUT 8F (900s,KK70) | TIMEOUT 2F (900s,KK70) | KOPTS reads 132 · blind-before 0 · plaques 0 | SAME | flake: before-rr hits the same stall (buổi 0:3 / week 1 not advanced, stand-in, second maid); the 2 leftover FAILs are downstream of that stall; blind-before 0 = kopts saw nothing new |
| coop-guest-men.js | TIMEOUT (900s,KK70) | TIMEOUT (900s,KK70) | KOPTS reads 116 · blind-before 2 · plaques 2 | VACUOUS-FIXED | same failure mode |
| coop-guest-names.js | exit 1 1F (303s,KK70) | exit 1 1F (701s,KK70) | KOPTS reads 38 · blind-before 0 · plaques 0 | SAME | same FAIL set |
| coop-haohuu.js | exit 1 22F (346s,KK70) | exit 1 20F (360s,KK70) | KOPTS reads 57 · blind-before 3 · plaques 3 | VACUOUS-FIXED | flake: rerun A exit 1 21F (372s,rr) / B exit 1 21F (292s,rr); first-run diff not reproduced (new FAIL: host ipad back: no word / picture of the bar under the icon + clock / host ipad back: the «!» box and the noti) |
| coop-hauthay.js | exit 1 1F (104s,KK70) | pass (71s,KK70) | KOPTS reads 60 · blind-before 1 · plaques 1 | VACUOUS-FIXED | flake: rerun A pass (376s,rr) / B exit 1 2F (470s,rr); first-run diff not reproduced () |
| coop-lag.js | TIMEOUT (915s,KK70) | TIMEOUT (915s,KK70) | — | SAME | same failure mode |
| coop-ledger.js | exit 1 1F (896s,KK70) | exit 1 1F (889s,KK70) | KOPTS reads 7 · blind-before 0 · plaques 0 | SAME | same FAIL set |
| coop-looks-act.js | exit 1 2F (193s,KK70) | exit 1 3F (684s,KK70) | KOPTS reads 116 · blind-before 2 · plaques 2 | VACUOUS-FIXED | was BETTER; 1 FAIL gone |
| coop-looks.js | exit 1 3F (812s,KK70) | exit 1 1F (474s,KK70) | KOPTS reads 74 · blind-before 4 · plaques 4 | WORSE | CONVERSION (2/2 vs 0/2): «A herself = A as seen on B» fails on both AFTER runs only; clear() now taps the first kit plaque via __koptsOn/__koptGo where .opts saw none (blind-before 4) and fell back to ✕ — the new choice puts a look (rash) on A that B does not mirror |
| coop-lost-scan-traced.js | TIMEOUT 1F (900s,KK70) | TIMEOUT 3F (900s,KK70) | KOPTS reads 204 · blind-before 1 · plaques 1 | VACUOUS-FIXED | was BETTER; 2 FAIL gone |
| coop-lost-scan.js | TIMEOUT 2F (901s,KK70) | TIMEOUT 3F (900s,KK70) | KOPTS reads 55 · blind-before 2 · plaques 2 | VACUOUS-FIXED | was BETTER; 1 FAIL gone |
| coop-night.js | TIMEOUT 2F (900s,KK70) | TIMEOUT 9F (900s,KK70) | KOPTS reads 40 · blind-before 1 · plaques 1 | VACUOUS-FIXED | flake: rerun A TIMEOUT 3F (900s,rr) / B TIMEOUT 11F (900s,rr); first-run diff not reproduced (new FAIL: #: both at buổi tối) |
| coop-one-world-play.js | exit 1 5F (630s,KK70) | exit 1 6F (527s,KK70) | KOPTS reads 77 · blind-before 0 · plaques 0 | SAME | flake: rerun A pass (118s,rr) / B exit 1 5F (487s,rr); first-run diff not reproduced (new FAIL: after week #: (no merged-week snapshot on A) both seats read the same world now) |
| coop-p2.js | exit 2 (73s,KK70) | exit 2 (75s,KK70) | KOPTS reads 48 · blind-before 0 · plaques 0 | SAME | same failure mode |
| coop-pets.js | exit 2 4F (667s,KK70) | exit 2 3F (229s,KK70) | KOPTS reads 691 · blind-before 16 · plaques 16 | VACUOUS-FIXED | flake: rerun A exit 2 4F (246s,rr) / B exit 1 13F (785s,rr); first-run diff not reproduced (new FAIL: B's friend entry shows A's pet) |
| coop-play.js | pass (181s,KK70) | — | — | SAME | after clean; before not needed |
| coop-pool-face.js | TIMEOUT (901s,KK70) | pass (111s,KK70) | KOPTS reads 58 · blind-before 2 · plaques 2 | WORSE | CONVERSION (2/2 vs 0/2): AFTER stalls at «Chờ hảo hữu» (timeout, then buổi 0:3 / week 1 not advanced, 11/14); BEFORE passes 13/13 twice; clear() now picks the first kit plaque (blind-before 2) instead of closing the card |
| coop-r2.js | exit 2 (67s,KK70) | exit 2 (80s,KK70) | KOPTS reads 54 · blind-before 0 · plaques 0 | SAME | same failure mode |
| coop-rejoin-stats.js | TIMEOUT 22F (900s,KK70) | TIMEOUT 25F (900s,KK70) | KOPTS reads 119 · blind-before 2 · plaques 2 | VACUOUS-FIXED | was BETTER; 3 FAIL gone |
| coop-rev2.js | exit 2 (44s,KK70) | exit 2 (43s,KK70) | KOPTS reads 4 · blind-before 0 · plaques 0 | SAME | same failure mode |
| coop-room-faces.js | TIMEOUT 6F (900s,KK70) | TIMEOUT 5F (900s,KK70) | KOPTS reads 75 · blind-before 2 · plaques 2 | VACUOUS-FIXED | flake: rerun A TIMEOUT 2F (900s,rr) / B TIMEOUT 7F (900s,rr); first-run diff not reproduced (new FAIL: after week # fold (host): (D) no face is worn by two people in the room) |

## Notes
- Runner: /home/user/wt/kk70-scr/run1*.sh (timeout 900 s, act-audit 1800 s, coop ≤ 2 parallel; leftover browsers killed by env tag). Logs: one .log per file + sum.csv in /home/user/wt/kk70-runs/{after,before}/; WORSE re-runs (once per side, run as same-file pairs) in {after-rr,before-rr}/.
- Args: coop-* got only `<outdir>` = /home/user/wt/kk70-runs/out/<side>/<name> (keeps shots out of the worktrees); coop-bot/coop-bot-x `52 <outdir>` (their argv[2] is weeks; a first run with outdir there played 0 weeks — moved to bad-args/, re-run); coop-lag `--out <json>`; coop-haohuu COOP_A_ORIGIN=tt COOP_B_ORIGIN=nc (its usage line); act-audit `file://<wt>/dev/index.html <out.jsonl>` (all scenarios); bongloc-* no args. Same args both sides.
- coop-rev2 needs .tmp/old.html: both worktrees got the same copy of the main checkout's built dev/index.html. Both worktrees built with assemble.py + build_site.sh (identical build 18854768: only tests differ).
- AFTER re-run in KK70 (KK69 kept no logs) for the 11 short failing coop rows (b1, b2b5, ban-cung, bot, bot-x, chat, cyc, cyhold, dbg-hostdeath, emo-seat, ending-screens) so FAIL lines can be diffed; KK69 had coop-ban-cung exit 1 and coop-chat exit 1, KK70 AFTER passes both.
- Rows with "rc/last-line only" are KK69 AFTER rows (TIMEOUT/exit≠0, no log) vs a failing BEFORE: both fail, FAIL sets not diffable.
- The live coop tests are flaky against the live Worker (the «buổi 0:3 advanced for both / Chờ hảo hữu» stall shows up on both sides); the proxy also refuses ctm-rank.victoria-tntt.workers.dev (403) on both sides.
- act-audit: both sides TIMEOUT at 1800 s; AFTER (KK69) reached scenario `con`, BEFORE (KK70) only `toi`.
- VACUOUS-FIXED rows that were also BETTER on FAIL count: coop-ban-cung (after passes), coop-looks-act, coop-lost-scan-traced, coop-lost-scan, coop-rejoin-stats.

