# TASKS_OPEN: danh sách việc còn mở (TASK-LIST-76, 30/11 ~05:40Z)

PRIORITY #1 CHECK: OD tail L2755–2904 + reports/od-audit-merged.md (MAIN 211) | main a2e40e74 (git log origin/main, 72 h) | review/* checked: whisper-tgt 49684f17, kk-wheel7(-rv208), ui-tour-states 98fc6a8b, ev-speech(-rv210), event-budget, fest-favor 74e8dcc2, notice-fix-w | claims: TAKEOVER_MAIN_213 IN FLIGHT/IN WORK + FOREMAN_{B,D,E,F}_STATUS tails.
Worker TASK-LIST-76 (child of MAIN 213). START_CTX ~3 %. Docs only, no code.

The count «còn 76 việc» was carried through the TAKEOVER lines (79 → 76) and was never a real list.
This file is the real list:
- duplicates are merged;
- character art («hình nhân vật») is left out (ART rows in od-audit-merged → FOREMAN C);
- old PASSED rows now on main were dropped. Checked with `merge-base --is-ancestor`: night-tray, bac-ton, ev-decline, ill-root, item-cull, kit-night-strip.

Columns: **state** is LIVE-pending (PASSED, waiting to land) / AT REVIEW / IN WORK / NOT STARTED / WAITING SẾP. **core** = đêm / có thai / âm mưu (law 2).

## TOTALS: 57 open jobs (not 76)

| state | jobs | of which core |
|---|---|---|
| LIVE-pending | 7 | 3 |
| AT REVIEW | 6 | 2 |
| IN WORK | 10 | 1 |
| NOT STARTED | 26 | 5 |
| WAITING SẾP | 8 | 1 |
| **total** | **57** | **12** |

Sizes of the 26 NOT STARTED jobs: L 3 · M 7 · S 16.

## A. LIVE-pending (PASSED, waiting to land)

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| L1 | Báo hay giấu thai + thai còn N tháng (PREG-CARD + PREG-DUE) | rules | review/preg-card-rv213 f2dac69c (RV-213 PASS; do not land 3b6fbb38 alone) → lander | S | có thai |
| L2 | 12 mini-game dễ chơi + cắm hoa + BAL.hd.up .38 (OD L1768) | mini-game | review/lc52-mgbundle 9b14e4cf (RV-217 PASS) → LC50 quickcheck → READY | S | – |
| L3 | Bỏ sự kiện vô dụng + bỏ thi màu áo (OD L2900) | events | review/event-cull 2c51a07f (RV-218 PASS) → LR-RULES-8 | S | – |
| L4 | Tố cáo: rõ tội, chứng cứ n/m, phạt thật (cấm túc) | rules | review/d-accuse-tier d14d65c5 (re-stacked on a2e40e74, uismoke PASS; repost LAND READY) | S | âm mưu |
| L5 | Đêm thị tẩm: chọn người để thì thầm nói xấu | night | review/whisper-tgt 49684f17 (RV-198 PASS 29/11, **never landed**, needs restack) | S | đêm |
| L6 | Hết màn trắng khi đổi tab (PREFETCH) | UI / perf | LC51 e31f6fee, tests running | S | – |
| L7 | Bundle-z: nền phòng + «Về phòng» never blocked + result gọn r8 + UI5k3 | UI | LC48 review/lc48-bundle-z 43f58359; perf FAIL (tasks>200 65 vs 33), bisecting room-bg | M | – |

## B. AT REVIEW

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| R1 | Sủng marks show the real change | night | SUNG-MARK, review/sung-mark-r1 23491878 → RV-220 | S | đêm |
| R2 | Gộp nút nói chuyện: Hầu chuyện · Vừa · Nặng (law 2) | button merge | TALK-MERGE-2, review/talk-merge d51c4256 → RV-216 | M | – |
| R3 | Lễ hội: tranh sủng instead of a contest (winner gets the night) | festival | FEST-FAVOR r2 74e8dcc2 → RV-216 | M | đêm |
| R4 | Kit door/plaque face shows Tốn / Được / Mất + odds word | kit | B-KIT-ROWS, review/kit-tier-rows-r1 e81ef3dc → RV-213 (KIT READY after BAL fix) | M | – |
| R5 | Hậu cung ring grouped by phẩm bậc | UI | B-HC-RING-4, hc-ring-r4 80ad8c5f → RV-210 | M | – |
| R6 | Kit act card: info in one fixed place, never covers a panel, wheel ≤7/12 (KK93) | kit | review/kk-wheel7-rv208 00183d0f + act-card3 2d41e801 (deletes kit-wear-row test, so verify) | M | – |

## C. IN WORK

| id | việc | area | seat / branch | size | core |
|---|---|---|---|---|---|
| W1 | Rename «Ra tay» + witness matcher fix (from RV-218 FAIL r2, 2 items) | wording | WORD-CLEAR-2, review/word-clear a183a98c → RV-218 | S | – |
| W2 | Ngự hoa viên area: transition test, 0 bad frames | UI | NHV-FIX → RV-213 → LC50 | S | – |
| W3 | Notices in the right order (#1 #5 #6 #10: bloom, Tú nữ before edict, birth line) | notices | D-NOTICE-FIX-3 Eo6E9T9w, review/d-notice-fix bb4b7875 → RV-219 | M | có thai |
| W4 | Notices in the right order (#2 #3 #4 #7 #9 #11 #12) | notices | NOTICE-FIX-W, review/notice-fix-w 0ef46241 → RV-219 | M | – |
| W5 | One event budget per day + contests under the cap | events | EVENT-BUDGET-3, review/event-budget → RV-213 | M | – |
| W6 | Slow buổi + host cover (F-KHOST2 rb7 HOLD on perf) | perf | Foreman F: BUOI-PERF-2 → rb8 → F-KHOST-RV 2×5 A/B | M | – |
| W7 | Result gọn r9: perf A/B | UI | B-RESGON-9 | S | – |
| W8 | Coop thin-g re-land on LIVE (step 2) | coop | B-COOP-THING, coop-thin-g-relive-r1 | M | – |
| W9 | Dialogue events keep their choices inside the scene | events | Foreman D EV-SPEECH-2 (old rv210 FAIL 2) | M | – |
| W10 | Decline roads named (no road behind only the ✕), item price in Tốn | rules | EV-DECLINE-2, held for the kit row «giá món trong Tốn» (R4) | S | – |

## D. NOT STARTED

| id | việc | area | seat | size | core |
|---|---|---|---|---|---|
| N1 | Area (a) Hoàng hậu + rival: ≈29 choices → ≈20 flat sets; plots within 2 taps; aim a plot at a chosen person | button merge | Foreman D (order 04:52Z, no seat seen) | L | âm mưu |
| N2 | Area (c): 1-tap «Đêm nay»; Chặn ngự giá / Tranh sủng as a real door (dead at jnf.js:74); HT company; KSP / Thái y info; one Cầu tự set | core reach | Foreman E (order 04:52Z) | L | đêm |
| N3 | Her own «Giữ thai» guard against hại thai (law 1) | rules | Foreman E, area (c) | M | có thai |
| N4 | Area (b): servants / Phận sự 9→3 / Lãnh cung exit 7→3 | button merge | Foreman E | M | – |
| N5 | «Đòi lại chứng cứ» door, 3 tiers (D-BACK, OD 29/11 20:46Z) | rules | Foreman D, HOLD until R4 | M | âm mưu |
| N6 | Excess audit: whatever comes in too many (OD 30/11 02:15Z) | audit | Foreman E | M | – |
| N7 | Law 1: an NPC maid can accuse too (role-parity «maid:P-ONLY:harm:accuse») | rules | Foreman B (order 04:50Z) | S | âm mưu |
| N8 | Kit markTxt band per set (NẶNG «+++») | kit | B kit keeper | S | – |
| N9 | Kit lift plate grows on iPad (.khbc) | kit | B | S | – |
| N10 | Kit mini-game board size on iPad (kg82Canvas) | kit | B | S | – |
| N11 | Kit r2: one-door tier range + iPad one row per flat set | kit | B (after R4) | M | – |
| N12 | Kit person panel fits on iPad with no scroll (37–63 px) | kit | B (order 04:58Z) → RV-210 | S | – |
| N13 | Name tag printed over the picture in «Lời nhận xét» (OD 29/11 20:25Z), not seen on main | kit / UI | unassigned (verify) | S | – |
| N14 | Coop part H (after W8) | coop | Foreman B | M | – |
| N15 | Phúc duyên deck, phase 1 (approved 27/11) | feature | Foreman E | L | – |
| N16 | List of 10–15 rare card-acts for sếp to pick | feature | Foreman E | S | – |
| N17 | Emperor's day schedule (BAL.empSched) | feature | Foreman E | M | – |
| N18 | Cung nữ sắc phong stage scene | feature | Foreman E | S | – |
| N19 | Wire the painted selx art (jselxsc.js:14-15) | feature | Foreman E | S | – |
| N20 | Cổ trang loading / wait lines | UI | Foreman E | S | – |
| N21 | 4-people samples on iPad (Ngự hoa viên / Dư đồ) | UI | Foreman E | S | – |
| N22 | Trùng sinh (research only) | research | Foreman E | S | – |
| N23 | Toilette room (mock stage only) | feature | Foreman E | S | – |
| N24 | Send sếp the UI-tour PDF (review/ui-tour-states 98fc6a8b) | MAIN | MAIN | S | – |
| N25 | Update OWNER_LEDGER from od-audit-merged | docs | MAIN | S | – |
| N26 | Perf gate ruling: judge by same A/B vs LIVE (Foreman F asked) | MAIN ruling | MAIN | S | – |

## E. WAITING SẾP (her answer needed)

| id | question | note |
|---|---|---|
| S1 | CLOSED — answered: servants per rank = BAL.promo.cap (OD L1794, owner FINAL 18/11 ~02:50Z, LIVE jpromo.js:23); total people follows the table (OD L1790 «kể cả 76 người… cứ việc làm cho đúng luật»). Do not ask again (law 17). | – |
| S2 | ANSWERED 30/11 05:55Z + 14:40Z («cứ việc dọn kho GitHub»): all 43 750 history images on Cloudflare (MAIN 213) → REPO-SLIM: backup bundle off-repo, then history rewrite in ONE freeze window. Do not ask again (law 17). | – |
| S3 | HOLD by sếp 30/11 05:45Z («Hiện tại cứ đợi đi» — writing too weak first); do not ask | – |
| S4 | ANSWERED 30/11 05:40Z: Atlanta (America/New_York). | – |
| S5 | ANSWERED 30/11 06:00Z: keep 25 % (20–30 %) → Foreman B co-op | – |
| S6 | ANSWERED 30/11 05:40Z + 14:40Z: per-origin start stats MUST fit the origin (L1485, her rule since the start) → Foreman F restores. Do not ask again (law 17). | – |
| S7 | ANSWERED 30/11 06:10Z: top bar ALWAYS visible, no frame covers it → Foreman B kit | – |
| S8 | APPROVED 30/11 06:00Z: build all 3 → PREG-CARD seat | core: có thai |

N16 also becomes a sếp pick once the list is made.

## 3-DAY ESTIMATE (honest)

**Landing pace, from git log origin/main, 27/11 05:10Z → 30/11 05:10Z:**
- 201 first-parent commits.
- About 60 reviewed branches landed inside bundles (LR-RULES-2…8, LC34/35/36/43/44/46/47). That is about 20 a day, mostly S fixes.
- Rebuild and restack commits are not counted.
- The last 24 h were slower: only 4 LIVE moves since 30/11 00:00Z (396e7b30 → 98d3566b → 14ff770d → a2e40e74), and nothing since 03:49Z. Bundles fail on perf and must restack each time LIVE moves.

**Forecast for the next 72 h:**
- LIVE-pending 7 + AT REVIEW 6: about 12 of 13 land, most on day 1. L7 perf and R6 test deletion are the risks.
- IN WORK 10: about 8.
- NOT STARTED S 16: about 10–12, if seats open now.
- NOT STARTED M 7: about 3–4.
- NOT STARTED L 3: N1 and N2 at best partly (first sets only). N15 Phúc duyên phase 1 will not finish in 3 days.
- WAITING SẾP 8: closes as fast as she answers, then 0–1 day of work each.

**Total: about 36–42 of 57 (≈ 65–70 %) in 3 days. Not all of them.** The core L jobs N1 + N2 + N15 need about 5–7 days.

**Biggest risks:**
1. **Foreman E has written no line since 29/11 15:02Z.** Its wakes are disabled and it is idle. Thirteen NOT STARTED jobs sit with E (N2–N4, N6, N15–N23), including core N2/N3. MAIN must wake E or open its successor first.
2. Restack churn: each LIVE push forces 3–5 seats to restack.
3. Perf gate noise (W6, L7): the same build can pass on one run and fail on the next.

Path: dev/handover/TASKS_OPEN.md (branch claude/cung-tuong-mong-handover-hj0h8w).

## ★ OWNER SPLIT — ONE OWNER PER JOB (MAIN 216, 30/11 14:55Z; owner «mỗi tài khoản 10 việc … nó làm trùng thì sao?»)
RULE: every job id below has exactly ONE owner account. A foreman starts ONLY ids in its own row; before starting, it writes «CLAIM <id> <session>» in CLAIMS.md and greps CLAIMS for the id (someone else's claim = hands off). A job not in this table = ask MAIN first, MAIN adds it to ONE row. Landers land only their own account's bundles. Already LIVE today (closed): R1 sung-mark, R2 talk-merge, W2 nhv, W7 result-gọn r9, night-twoway, E2 simplify-b/serv.
| owner | jobs (ids from this file + today's OD orders) |
|---|---|
| MAIN (+ LC51/LC54, CHAIN-AUDIT, VOICE-SIEVE, REPO-SLIM) | landing of all READY bundles; L6 prefetch; story-truth; lr19 whisper (L5); CHAIN-AUDIT; VOICE-SIEVE (short cổ ngữ lines); REPO-SLIM; N13 verify; N24 UI-tour PDF; N25 ledger; N26 perf ruling |
| FOREMAN B (kit) | R4 tier-rows (+ipad-fit), R5 hc-ring, R6 act-card/wheel7, N7 maid accuse, N8–N12 kit, N14 coop H, W8 coop thin-g, KIT: Bàn bài card flip + bottom-centre ✓ + front odds bar (OD 13:05/13:10/13:15/13:40Z), AP01 frame removal (OD 13:00Z), top-bar kit, dialogue two-box kit part (OD 14:45Z) |
| FOREMAN D (plots / evidence / dialogue scenes) | STORY-SPINE (OD 30/11 ~17:00Z: 1 main-story mission per game month woven into daily acts; ch.1–3 story not tutorial), L4 tố cáo tiers, W1 word-clear, W3 notices #1/5/6/10, W9 + EV-SPEECH redo as two-box dialogue + Bàn bài (OD 12:55Z/14:45Z), N1 area (a) HH + rival sets, N5 «Đòi lại chứng cứ» |
| FOREMAN E / E2 (nights / pregnancy / servants / features) | HOME-GUEST (OD 30/11 ~18:30Z: announced visitors + tiếp/không tiếp + guest leaves + guest witness), HT-SEEKS (OD 30/11 ~18:10Z: HT comes himself to play cờ/đàn/vẽ together, on N17), L1 preg-card/due, L3 event-cull, R3 fest-favor, W4 notices #2–12, W5 event-budget, W10 decline roads, N2 area (c) core reach, N3 Giữ thai, N4 servants (rest), N6 excess audit, N15–N23 features, NIGHT FLOW (OD 13:50Z + 14:20Z), hidden-pregnancy nights (13:35Z), CONC-UP4 child harm + consort cap (13:25Z), law-2 4–7-option event cards (12:40Z) |
| FOREMAN F (perf / balance) | ITEM-USE (OD 30/11 ~18:50Z: allotment items spent by existing buttons, no clutter), W6 buổi-perf + F-KHOST2, L7 bundle-z perf, per-origin start stats L1485 (OD 05:40Z/14:40Z), perf gate tools |
| FOREMAN C (art, no character art) | non-character art rows of od-audit-merged; any art a row above asks for (KIT REQUEST → C) |
