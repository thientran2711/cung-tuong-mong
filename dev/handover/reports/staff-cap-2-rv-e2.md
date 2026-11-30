# RV-E2-3 — review of review/staff-cap-2 @ 9ee4d62b (STAFF-CAP-2, MAIN 214 seat) — BIG (numbers/BAL + rules)

PRIORITY #1 CHECK: OD 7 (L1794 canon-overwritten 30/11 ~05:50Z + ~06:25Z, L1790, L1155) | ledger 0 | claims 1 | main 8 (dev/build/jpromo.js BAL.promo.cap/capTh/capNd; readers j10 capOf/hhHas/capTrim/capTell, jstaff fitCap, j14 cold) | review/* 10 (review/staff-cap-apply* = old table, superseded) | archive 0. Author report dev/handover/reports/staff-cap-2.md carries its own PRIORITY #1 line (law 13 OK).
KIT CHECK: reuses kitPanel notice (subject pServ, facts capLaw), the legacy Q card path, the farewell card — no new part (dev/kit/KIT_CHECKLIST.md).
Reviewer: RV-E2-3 session_01DgYSWnMCUKsgkMzvU6oMzN (never the author). Read: ★18 LAWS + START_CORE / START_WORKER / START_REVIEWER / REVIEWER.txt / E2-RV-COMMON in full.

## VERDICT: PASS 30b41396 (review/staff-cap-2-rv-e2 = descendant of origin/main e4d1082a) — ★ LAND READY

## Merge
review/staff-cap-2 merged clean on origin/main 93b74df9, then on the newer origin/main e4d1082a (clean). Reviewer fixes in dc0a93dd (below); final head 30b41396 = merge with origin/main e4d1082a.

## Laws touched
| Law | Result |
|---|---|
| 4 one core | PASS. BAL.promo.cap = [[1,0],[1,0],[2,0],[2,1],[2,1],[3,1],[3,2],[4,2]], capTh [4,2], capNd [4,3] = OD L1794 word for word (incl. «Thường tại cũng là một người hầu thôi.»). No reader types its own number (capOf / capLaw / staffTabHTML / srv-count all read BAL). |
| 6c real people | PASS after reviewer fix 1. capTrim (old save / demotion), cold palace (j14), fireServ (j29): every one who leaves goes to a living NPC household with room (highest rank first) or the Nội vụ phủ pool marked kept; refillPool never drops a kept one; takeFromPool clears the marks. Probe: a main save at Phi loaded into this build → her trimmed maid + 5 NPC servants (TT 2+0→1+0 etc.) all in the pool, none vanished. |
| 1 two-way | PASS. The same capTrim → srvRehome runs for NPC households (capSweep loops her + every rival); NPC fireServ also sends to the pool. role-parity: see below (same 1 FAIL as main, no new rule asymmetry). |
| 3 clear result | PASS. Notice names person + place: «Lão Lộ Tử về Nội vụ phủ chờ chia việc.» / «… sang hầu bên <name>»; trusted farewell keeps the scene with the same named place. |
| 7 wording | PASS. No %, cổ trang words. |
| 9 kit | PASS. Text-only change inside kitPanel notice. kit-std-scan REPORT_ONLY Fold+iPad: main e4d1082a 16 (X06 12, X08 4 — tab:court, pre-existing) ×3 runs; this build 16 (same) in 2/4 runs, 19 in 2/4 (+X01 2, +X14 1 in the result / ring scenes, a scene this branch does not touch; 0/3 in targeted RULES=X01,X14 reruns → flake). |
| 11 whole group | PASS. All three exits (table trim, cold palace, firing) share srvRehome / the pool; tests updated (spec table, fixtures read BAL). |
| 12 devices | PASS. Old save Quý phi 3+2 → 3+1: Fold 755x1000 + iPad 1180x820, kit notice «Nội vụ phủ điều người», «Phẩm Quý phi theo lệ giữ 3 cung nữ …, 1 thái giám.» + «Lão Lộ Tử về Nội vụ phủ chờ chia việc.», 0 overflow, 0 page errors (looked at both; scratch only). |
| old save | PASS (main save → this build: loads, trims, notice, Đề bạt card works). |

## Reviewer fixes (dc0a93dd on review/staff-cap-2-rv-e2)
1. j10 capTrim freed the face (fid) of a servant sent to the POOL — she still lives, so figPick could give a new servant the same face (two living people, one face). Now the face is freed only when srvRehome returns "" (went nowhere). staff-cap-apply 2b also checks the face stays held.
2. dev/test/promote-servants.js old-save check read Q[0].opts; an old save over the new table first gets the (correct) Nội vụ phủ notice → TypeError. It now takes the first card with roads. Game unchanged.
3. dev/tools/role-parity-scan.js staff world gave «in trouble» only to the 4th servant of a household; with the smaller table no NPC household reached 4 → cx3:staffChe P-ONLY t3..t7 by probe only (her Che chở button is on every servant; an NPC needs one in trouble). The last servant now also carries it (both sides, undone after).

## Tests (A/B on the same box; this build vs origin/main)
| test | main | this build |
|---|---|---|
| role-parity.test (law 1, rerun as ordered) | 1 FAIL: 25-row list (staffUp, maid cx:gift, maid accuse, hh:reward ×8, Răn dạy ×10, Trả về Nội vụ phủ ×5) | before fix 3: 1 FAIL with +5 staffChe rows (new, probe); after fix 3: 1 FAIL, same list except maid cx:gift gone and hh:N-ONLY:know:hear in (2/2 runs). know:hear is ONE provider for her and NPCs (jagknow agReg("consort","know") → knOpts): which consort knows a deed this buổi is the world draw (fewer servants = fewer tellers), not a rule gap. Same FAIL status as main. |
| staff-cap-apply | (old spec) | ALL PASS 17/17 (one run under memory pressure lost FIGIX.maid → 5 FAIL; 2 clean reruns ALL PASS) |
| staff-cap | 3 FAIL (cold palace «untold» ×2, grouped notice) | same 3 FAIL |
| staff-root | 1/16 FAIL (Thường tại room) | 0 FAIL |
| srv-count / srv-count2 / coop-staff-cap | — | 29 rows 0 SHORT / PASS / PASS |
| promote-servants | 18/23 | 19/23 after fix 2 (the 4 left also FAIL on main) |
| staff-census 4 seeds | see side finding | 0 page errors |
| quickcheck (node dev/tools/quickcheck.js, interleaved 6+6 vs LIVE e4d1082a, same box/time) | — | QUICKCHECK PASS · open 2235 ms · old save ok · medians new/live: render 279/283 ms, tab 551/520 ms, buổi 1991/2410 ms, tasks>200 36/41 |

## Side finding — NPC households under the table (asked by MAIN 214)
Census, same 4 seeds (7932…31689), live servants vs the table row of the same palace:
| year | main (old table) live / table | this build (new table) live / table |
|---|---|---|
| 1 | 29.3 / 33.3 (88 %) | 25.8 / 29.5 (87 %) |
| 5 | 21.8 / 31.0 (70 %) | 16.8 / 24.5 (69 %) |
| 10 | 15.8 / 28.3 (56 %) | 16.0 / 25.8 (62 %) |
Nội vụ phủ pool = 0 at every snapshot in both builds. → This branch does NOT cause it (same drift on main) and does not fix it (rehome adds the trimmed ones back, a small help: year 10 62 % vs 56 %). Outside the branch → FOLLOW-UP, not a FAIL:
- FOLLOW-UP 1 (Foreman E2): NPC households refill only through j29 fillStaff(p,false) = takeFromPool + bạc ≥ BAL.house.hireBac, from a pool of 2+R(2) per kind per month (refillPool, also bounded by roomFor). The pool is empty at every census snapshot, so supply/bạc is the bottleneck and households drift to ~60 % of their row by year 10. Needs a worker: find which of the three binds (pool size, NPC bạc, roomFor face limit) and fix the world refill so NPC households stay at their row (law 6b real households; law 1: her hiring path is the same pool). Measure with dev/test/staff-census.js (its «đang có thật» column).
- FOLLOW-UP 2 (minor): kept servants never leave the pool by themselves (refillPool keeps them) — fine for law 6c, but over many years of demotions they can pile up; a later worker may give them a real exit (age out / assigned to Thái hậu or a palace office) if the census ever shows the pool growing.
- FOLLOW-UP 3: role-parity open list — maid cx:gift no longer seen here; hh:N-ONLY:know:hear seen 2/2 (world draw, one provider). The role-parity owner should look at both when the list is next trimmed (not touched here).

Shots: scratch only (/tmp/claude-0/…/scratchpad/notice-755.png, notice-1180.png), none in git, nothing uploaded.
