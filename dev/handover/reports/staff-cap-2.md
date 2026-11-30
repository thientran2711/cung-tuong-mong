# STAFF-CAP-2 — report (worker, child of MAIN CHÍNH 213)

START_CTX ≈ 6 % (estimate; get_session read 0). Branch `review/staff-cap-2` (base origin/main a2e40e74).

PRIORITY #1 CHECK: OD L1794 (canon-overwritten 30/11 ~05:50Z, owner words verbatim) + L1790 + L1155 | main dev/build/jpromo.js:23 BAL.promo.cap/capTh/capNd, readers j10 capOf/hhHas/capTrim/capTell, jstaff fitCap, j14 cold() | review/staff-cap-apply (old table [5,2] HH, same as main — superseded, nothing to reuse) | claims none.

## 1. The table (law 4, one core) — `dev/build/jpromo.js`
| Rank | old (main) | new (OD 30/11) |
|---|---|---|
| Đáp ứng | 1+0 | 1+0 |
| Thường tại | **2+0** | **1+0** (OD 30/11 ~06:25Z «Thường tại cũng là một người hầu thôi.», relayed by MAIN 213, checked in OD L1794) |
| Quý nhân | 2+0 | 2+0 |
| Tần | 2+1 | 2+1 |
| Phi | **3+1** | **2+1** |
| Quý phi | **3+2** | **3+1** |
| Hoàng quý phi | **4+2** | **3+2** |
| Hoàng hậu | **5+2** | **4+2** |
| Thái hậu (capTh) | 5+2 | 4+2 |
| Nữ đế (capNd) | 5+3 | 4+3 |

(maids incl. the close maid + eunuchs). Note: **Tần and Phi are now both 2+1**; Đáp ứng and Thường tại are both 1+0 (only the close maid).
Comment cites OD 30/11 ~05:50Z. git grep main for any place typing its own staff numbers: none in game code (every reader goes through capOf / capLaw / staffTabHTML → BAL). Only `dev/test/staff-cap-apply.js` held the literal table (it is the spec check) → updated; `promote-servants.js` fixture now picks its rank from BAL.promo.cap. review/*: only review/staff-cap-apply* carry the table (= old main value, superseded).
Thái hậu: capTh is read by capOf but her household is her named women (jstaff posts, 2–3), never filled / trimmed by the table — unchanged by this.

## 2. Old saves + law 6c — `j10 srvRehome / srvWent`, `j14`, `j29`
Before: capTrim spliced the servant out and the notice said «được điều sang hầu nơi khác» but she went NOWHERE (vanished — law 6c break). Same at the cold palace (j14) and firing (j29 fireServ).
Now (one shared helper, whole group, law 11):
- capTrim (old save / demotion / any over-table) and cold palace: each one leaving goes to a living NPC consort's household with room for her kind (highest rank first), else back into the Nội vụ phủ pool `S.npool` marked `kept` (the monthly refill never drops her; hiring or an NPC fill takes her from there). co-op guest seat: pool only (NPC households are the host's).
- The notice names where: «Lão Trung Tử về Nội vụ phủ chờ chia việc.» / «Nhĩ Tình sang hầu bên Nghiêm Kiều Ân.»; trusted (loyal ≥ BAL.promo.trimTrust) keep the farewell scene with the same named result.
- fireServ: the fired servant goes into the pool (kept), as the text «Trả … về Nội vụ phủ» already says.
Test (staff-cap-apply 2b): old save Hoàng hậu 5+2 → 4+2, three cases (untrusted + NPC room, trusted farewell + NPC room, no room → pool): every one who left is found again (NPC house or pool), never «NOWHERE», notice names the place. PASS.

## 3. CENSUS — `node dev/test/staff-census.js dev/index.html 6`
Seeded worlds (mulberry32, seeds 7932…47527, 6 worlds), the game's own world loop (rivalsTurn ×4 + monthTick + capSweep per month, no taps; her life kept running). The SAME palace counted under the old vs new table (every household at its row, cold palace row 0, + Thái hậu's women; her included).

| Năm | Phi tần (TB) | Tổng người hầu cũ → mới | (−n, −x %) | cung nữ cũ → mới | thái giám cũ → mới |
|---|---|---|---|---|---|
| 1 | 10.8 | 34.0 → 29.2 | −4.8, −14 % | 26.8 → 23.0 | 7.2 → 6.2 |
| 5 | 10.3 | 31.7 → 26.8 | −4.8, −15 % | 24.7 → 20.7 | 7.0 → 6.2 |
| 10 | 9.5 | 28.3 → 23.7 | −4.7, −16 % | 22.3 → 18.3 | 6.0 → 5.3 |

Per-rank consorts (mean; her included, she stays Đáp ứng with no taps):
- year 1: ĐƯ 1.8 · TT 1.8 · QN 2.0 · Tần 2.2 · Phi 1.0 · QP 1.0 · HH 1.0
- year 5: ĐƯ 1.8 · TT 1.7 · QN 1.7 · Tần 2.0 · Phi 1.3 · QP 0.8 · HH 1.0
- year 10: ĐƯ 1.7 · TT 1.7 · QN 1.7 · Tần 1.5 · Phi 1.5 · QP 0.7 · HH 0.8
(no HQP seat came up in these 6 worlds; HQP is −1 per seat when it does)

Why ~−5: most consorts sit at ĐƯ–Tần; of those only Thường tại changed (−1 each, ~1.8 seats); the high seats Phi / QP / HQP / HH are −1 each. Per seat: TT −1, Phi −1, QP −1, HQP −1, HH −1, Thái hậu row −1 (but her real household is her named women), Nữ đế −1.
Side finding (NOT from this change, same on main): the servants really present («live») run well under the table: main old table 28.7 / 20.0 / 15.7 at year 1/5/10, new 25.5 / 18.7 / 15.3 — NPC households refill only from the Nội vụ phủ pool with bạc (j29 fillStaff non-free), so they drift under their row over the years. Owner decides if that needs a fix (not touched).

## 4. Tests (my branch vs unchanged main, same machine)
| test | main | staff-cap-2 |
|---|---|---|
| staff-cap-apply | (old table) | ALL PASS (incl. 3 new law-6c checks) |
| staff-cap | 3 FAIL (cold palace ×2 «untold», grouped notice words) | same 3 FAIL, nothing new (fixtures that used Thường tại as «room for one maid» now take the first 2+0 rank from BAL) |
| staff-root | 1/16 FAIL (Thường tại room) | same 1 FAIL (servant-coming-home fixture moved to the first 2+0 rank) |
| srv-count, srv-count2, coop-staff-cap | PASS | PASS |
| promote-servants | 15/19 (4 FAIL) | 15/19, same 4 (crash fixed: fixture rank from table) |
| promo-rules | 14/16 | 14/16, same 2 |
| promo-root | 3 BAD (forget clock) | same 3 BAD |
| elder-staff | timeout | timeout (pre-existing) |
| role-parity.test | 1 FAIL (open gap list: staffUp / gift / accuse / hh:reward …, pre-existing) | run on the final build NOT finished when MAIN 214 ordered stop (budget); the change touches no act / role code. Reviewer: run `node dev/test/role-parity.test.js` and compare with main's 1 FAIL |
| staff-census | — | 0 page errors |

Device stills (old save Quý phi 3+2 → 3+1): Fold 755x1000 + iPad 1180x820, Nội vụ phủ notice + Hậu cung › Cung nhân household: 0 page errors, no horizontal overflow (scrollWidth = viewport), household 3 cung nữ + 1 thái giám. Shots kept outside git (/tmp/claude-0/sc2shots), not uploaded.

Site root index.html not rebuilt on this branch (MAIN rebuilds at merge, as usual).

HANDOVER: stopped on MAIN 214 budget order (30/11 ~06:27Z). Done: table, law-6c rehome, tests, census, stills, report, push. Open: role-parity on the final build (see table).
