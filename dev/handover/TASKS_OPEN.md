# TASKS_OPEN: danh sách việc còn mở (TASKS-REFRESH, 01/12 ~15:45Z)

PRIORITY #1 CHECK: OD tail L2755–2966 | main 705128c6 (every row tested with GitHub compare main...sha, ahead_by 0 = ancestor, plus git grep origin/main and main CHANGE.txt) | review/* checked: lc51-b b559d43b, le2-bundle-2 9ab29b83, le2-bundle-3 a6b5c303, d-evid-door, d-chain-r2, d-focus-gm-b, ev-talk-2, story-spine-b, coop-thin-g-relive-r1, e2-home-guest, mock-stage and the landed ones | claims: CLAIMS last 120 rows + FOREMAN_{B,D,E,F}_STATUS + MAIN_STATUS tails (MAIN 219/220, 01/12 15:35Z).
Worker F-TASKS-1 (child of FOREMAN F c3, order MAIN 219 01/12 14:30Z). Docs only, no code.

This file is the real list:
- every row was checked against origin/main (`merge-base --is-ancestor` via compare) + review/* + CLAIMS;
- rows whose branch is on main are dropped;
- duplicates are merged;
- character art («hình nhân vật») is left out (ART rows in od-audit-merged → FOREMAN C);
- row ids are kept (the OWNER SPLIT below uses them).

Columns: **state** is READY (PASSED, waiting to land) = LIVE-pending / RV = AT REVIEW / RUNNING = IN WORK / NOT STARTED or PARKED / WAITING SẾP. **core** = đêm / có thai / âm mưu (law 2).
LIVE = 705128c6 (MAIN 219 pushed 01/12 15:20Z; ROLLBACK 2d997dfd). Push queue now: (1) E bundle 2 le2-bundle-2, (2) B kit-hud-slot2-fold (lb1-24 fa50ec2b).

## TOTALS: 20 open jobs (was 57)

| state | jobs | of which core |
|---|---|---|
| LIVE-pending | 9 | 4 |
| AT REVIEW | 0 | 0 |
| IN WORK | 1 | 0 |
| NOT STARTED | 6 | 0 |
| WAITING SẾP | 2 | 0 |
| **total** | **20** | **4** |

Sizes of the 6 NOT STARTED / PARKED jobs: M 4 · S 2.

## A. LIVE-pending (READY: PASSED, waiting to land)

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| L4 | Tố cáo: rõ tội, chứng cứ n/m, phạt thật (cấm túc) | rules | READY, gated · Foreman D (owner) / B lander: review/lc51-b b559d43b carries d-accuse-tier d14d65c5 (B-RV-7 PASS; waits kit-flip-move-r4 KIT READY + restack) | S | âm mưu |
| R6 | Kit act card: info in one fixed place, never covers a panel, wheel ≤7/12 (KK93) | kit | READY, gated · Foreman B: review/lc51-b b559d43b carries kk-wheel7-rv208 00183d0f + act-card3 (same unit as L4) | M | – |
| N2 | Area (c): 1-tap «Đêm nay»; Chặn ngự giá / Tranh sủng as a real door; HT company; KSP / Thái y info; one Cầu tự set | core reach | READY · Foreman E2: review/le2-bundle-2 9ab29b83 (E lander LE-2; lands NEXT, MAIN 219/220) | L | đêm |
| N3 | Her own «Giữ thai» guard against hại thai (law 1) | rules | READY · Foreman E2: review/e-n3-thai fde6202d inside le2-bundle-2 (via e2-parity-fix-rv2-e2 e8fe26e4, RV-E2-50 PASS); F verifies on LIVE after it lands | M | có thai |
| N5 | «Đòi lại chứng cứ» door, 3 tiers (D-BACK, OD 29/11 20:46Z) | rules | READY, HOLD · Foreman D: review/d-evid-door 4a3dc3f2 (RV-E2-26 PASS), one restack with ev-talk-2 + d-chain-r2 + d-focus-gm-b right after lc51-b is LIVE | M | âm mưu |
| N15 | Phúc duyên deck, phase 1 (approved 27/11) | feature | READY · Foreman E2: review/e-n15-phuc-rv5-e2 7032a3d1 (RV-E2-55 PASS), E bundle 3 (le2-bundle-3 a6b5c303) after bundle 2 | L | – |
| N16 | Rare card-acts: sếp picked all 19 (OD L2965), built in 2 units | feature | READY · Foreman E2: unit 1 989495fb (RV-E2-46 PASS) + unit 2 e699bf6b (RV-E2-54 PASS), E bundle 3 | S | – |
| N17 | Emperor's day schedule (BAL.empSched) | feature | READY · Foreman E2: e-n17-empday-rv-e2 60ebad77 inside le2-bundle-2 | M | – |
| N23 | Toilette room (mock stage only) | feature | READY · Foreman E2: mock v3.5 on review/mock-stage 92e8f54f, no game code; image upload needs MAIN | S | – |

## B. AT REVIEW

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| – | no numbered row is at review now | – | (non-row units at review: HOME-GUEST RV-E2-57 e2-home-guest 6cd685db; EV-FACE-RESCAN RV-D-23 2e5931c1; EV-FACE-RESCAN-2 / blood-parity RV-E2-58 not in this list) | – | – |

## C. IN WORK

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| W8 | Coop thin-g re-land on LIVE (step 2) | coop | RUNNING · Foreman B: B-COOP-THING-6 session_01N1tNP4uAapzXdYm6Rr5wMs, coop-thin-g-relive-r1 aaf7cb5d (LIVE merged, B-QC-3 quickcheck pending) | M | – |

## D. NOT STARTED

| id | việc | area | seat | size | core |
|---|---|---|---|---|---|
| R5 | Hậu cung ring grouped by phẩm bậc | UI | PARKED · Foreman B, no seat (B-HC-RING-4 archived 30/11 16:40Z; hc-ring-r4-rvb5 dd9e1bf7 not on main, not in lc51-b; restack after lc51-b) | M | – |
| W9 | Dialogue events keep their choices inside the scene (EV-SPEECH redo as two-box dialogue) | events | PARKED · Foreman D: EV-TALK-2 review/ev-talk-2 b1fa99df, seat idle; waits lc51-b + B kit talk chain | M | – |
| N6 | Excess audit: whatever comes in too many (OD 30/11 02:15Z) | audit | PARKED · Foreman E2: rows 11 + 12 LIVE (e2-excess, b8f2bd02); rows 4–7 (tab merges / cuts) wait a MAIN ruling | M | – |
| N14 | Coop part H (after W8) | coop | NOT STARTED · Foreman B | M | – |
| N24 | Send sếp the UI-tour PDF (review/ui-tour-states 98fc6a8b) | MAIN | NOT STARTED · MAIN | S | – |
| N25 | Update OWNER_LEDGER from od-audit-merged | docs | NOT STARTED · MAIN (OWNER_LEDGER last swept 15/11) | S | – |

## E. WAITING SẾP (her answer needed)

| id | question | note |
|---|---|---|
| S3 | HOLD by sếp 30/11 05:45Z («Hiện tại cứ đợi đi» — writing too weak first); do not ask | – |
| N21 | CLOSED — superseded by ring canon (sếp 01/12 20:55Z, MAIN 220) | closed |
| RING-ALL | Every people view onto the kit ring (replaces N21) | FOREMAN B ordered (MAIN 220 01/12 20:55Z) |
| N22 | Trùng sinh GO (sếp 01/12 21:00Z): (1) end titles+epilogue + (5) theo HT → E2; (2) gentle closures → D; (3) fast rebirth + (4) omen → F (MAIN 21:25Z; (3) reuses E2-N22-REBIRTH work, (4) F-N22-OMEN) | ordered |
| B22 | C-PLAY-1 ★B22: worn dress colour not on the figure (figure picked by dress phẩm only; same-phẩm dresses share one robe file) | HOLD (owner: character/costume art) — MAIN 220 01/12 17:45Z; option A (per-colour robes) cancelled; do not wire a colour lookup, do not change the figure picker |

ANSWERED and closed (law 17, do not ask again; not counted above):
- S1: servants per rank = BAL.promo.cap (OD L1794, owner FINAL 18/11 ~02:50Z, LIVE jpromo.js:23); total people follows the table (OD L1790 «kể cả 76 người… cứ việc làm cho đúng luật»).
- S2: ANSWERED 30/11 05:55Z + 14:40Z («cứ việc dọn kho GitHub»): all 43 750 history images on Cloudflare → REPO-SLIM backup bundle verified; history rewrite POSTPONED by sếp 30/11 ~15:00Z until this list is ≈ 0 (MAIN job in the OWNER SPLIT).
- S4: ANSWERED 30/11 05:40Z: Atlanta (America/New_York).
- S5: ANSWERED 30/11 06:00Z: keep 25 % (20–30 %) → Foreman B co-op.
- S6: ANSWERED 30/11 05:40Z + 14:40Z: per-origin start stats MUST fit the origin (L1485) → LIVE (f-origin, 482f9c25).
- S7: ANSWERED 30/11 06:10Z: top bar ALWAYS visible, no frame covers it → LIVE (kit-topbar).
- S8: APPROVED 30/11 06:00Z: build all 3 → PREG-CARD → LIVE (L1).

## 3-DAY ESTIMATE (honest, refreshed 01/12 ~15:45Z; judgement, not measured)

**What is already behind us:** 38 of the old 57 rows are on main or answered (see the report f-tasks-1.md for each sha). LIVE moved 705128c6 on 01/12 14:26Z.

**Next 72 h:**
- READY 9: E bundle 2 (N2, N3, N17) lands first; then E bundle 3 (N15, N16); N23 only needs MAIN's upload; L4 + R6 ride lc51-b, which also gates 4 D units (N5, W9, d-chain-r2, d-focus-gm-b).
- IN WORK 1: W8 needs the B-QC-3 quickcheck.
- NOT STARTED 6: R5, W9, N14 depend on lc51-b / W8 landing; N24, N25 are MAIN docs; N6 rows 4–7 need a MAIN ruling.
- WAITING SẾP 2: S3 (hold) + B22 (hold, costume art). N21 closed, N22 GO (rows kept here for trace) — 01/12.
- Expected: about 14–16 of 20 close in 3 days if lc51-b lands on day 1 (19 open after N13 closed). Not all of them.

**Biggest risks:**
1. lc51-b is the single gate for L4, R6, N5, W9 and two more D units (15 conflicts in 9 source files on restack). If it slips, five rows slip with it.
2. Restack churn: each LIVE push forces the other lines to restack; perf gate noise can fail the same build on one run and pass on the next.
3. E bundle 2 + 3 are big (153 and 219 commits ahead of LIVE): one failed quickcheck delays N2, N3, N15, N16, N17 together.

Path: dev/handover/TASKS_OPEN.md (branch claude/cung-tuong-mong-handover-hj0h8w).

## ★ OWNER SPLIT — ONE OWNER PER JOB (MAIN 216, 30/11 14:55Z; owner «mỗi tài khoản 10 việc … nó làm trùng thì sao?»)
RULE: every job id below has exactly ONE owner account. A foreman starts ONLY ids in its own row; before starting, it writes «CLAIM <id> <session>» in CLAIMS.md and greps CLAIMS for the id (someone else's claim = hands off). A job not in this table = ask MAIN first, MAIN adds it to ONE row. Landers land only their own account's bundles. Closed (on main, 01/12): L1 L2 L3 L5 L6 L7, R1–R4, W1–W7, W10, N1, N4, N7–N12, N18–N20, N26, plus night-twoway, E2 simplify-b/serv, ITEM-USE, per-origin L1485, F-KHOST3, VOICE-SIEVE, story-truth, AP01 frame removal, top-bar kit.
| owner | jobs (ids from this file + today's OD orders) |
|---|---|
| MAIN (+ LC51/LC54, CHAIN-AUDIT, REPO-SLIM) | landing of all READY bundles (queue: E bundle 2, then B kit-hud-slot2-fold); CHAIN-AUDIT recs (CA-B/D/E rows in each foreman's STATUS; CA-E3/E4 preg-taps PARKED on K-FLIP-MOVE); REPO-SLIM (verified, history rewrite postponed until this list ≈ 0); N24 UI-tour PDF; N25 ledger; N6 rows 4–7 ruling; N23 image upload |
| FOREMAN B (kit) | R5 hc-ring (PARKED), R6 act-card/wheel7 (READY inside lc51-b), N14 coop H, W8 coop thin-g (RUNNING), KIT: Bàn bài card flip + bottom-centre ✓ + front odds bar (OD 13:05/13:10/13:15/13:40Z) = kit-flip-move-r4 c2b6dcfa (LOOK OK 15:30Z, KIT READY pending), dialogue two-box kit part (OD 14:45Z) = kit-talk-at / kit-talk-log chain (READY, gated with lc51-b), K-HUD-SLOT2-FOLD kit-hud-slot2-fold 061a24ba (READY, lb1-24 next in queue), K-HINT-ROAD-NGHI, K-HINT-WINLOSS, K-TON-REL-2 |
| FOREMAN D (plots / evidence / dialogue scenes) | STORY-SPINE (OD 30/11 ~17:00Z: 1 main-story mission per game month woven into daily acts; ch.1–3 story not tutorial) = STORY-SPINE-F review/story-spine-c RUNNING (waits kit-hud-slot2-fold), L4 tố cáo tiers (READY, rides lc51-b), W9 + EV-SPEECH redo as two-box dialogue + Bàn bài (PARKED, EV-TALK-2), N5 «Đòi lại chứng cứ» (READY, HOLD behind lc51-b), D-CHAIN d-chain-r2 + d-focus-gm-b (PASS, HOLD behind lc51-b), EV-FACE-RESCAN (RV-D-23) + EV-FACE-RESCAN-2 (RUNNING) |
| FOREMAN E / E2 (nights / pregnancy / servants / features) | HOME-GUEST (OD 30/11 ~18:30Z: announced visitors + tiếp/không tiếp + guest leaves + guest witness) = e2-home-guest at RV-E2-57, HT-SEEKS (OD 30/11 ~18:10Z: HT comes himself to play cờ/đàn/vẽ together, on N17) = READY in bundle 2, N2 core reach (READY, bundle 2), N3 Giữ thai (READY, bundle 2), N6 excess audit (PARKED), N15 / N16 / N17 / N23 features (READY), N21 / N22 (WAITING SẾP), NIGHT FLOW (OD 13:50Z + 14:20Z) + hidden-pregnancy nights (13:35Z) = READY in bundle 2, CONC-UP4 child harm + consort cap (13:25Z) = READY in bundle 2, E2-ROLL-PCT + E2-BLOOD-PARITY (law-1 parity; RV-E2-58) |
| FOREMAN F (perf / balance) | TASKS-REFRESH (F-TASKS-1, this file, DONE ffb3c6bb), N3 verify on LIVE after E bundle 2 lands; closed: N13 (fixed on LIVE 705128c6, reports/f-n13-verify.md), ITEM-USE, W6 buổi-perf + F-KHOST2/3, L7 bundle-z perf, per-origin start stats L1485, perf gate tools |
| FOREMAN C (art, no character art) | non-character art rows of od-audit-merged; any art a row above asks for (KIT REQUEST → C); C-LOOK-1 (LOOK-GATE shots), C-WEIGHT-1 (CDN image weight), C-PLAY-1 (one full-life play-test) RUNNING |
