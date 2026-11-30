# E2-STAFF-REFILL — report (worker, Foreman E2)

PRIORITY #1 CHECK ('refill|Nội vụ phủ.*pool|staff-census|hireBac'): OD 0 | ledger 0 | claims 8 (own row E2-STAFF-REFILL) | main 15 (j29 refillPool/takeFromPool/fillStaff, j10 srvRehome, jsrvroad srToPool, jpromo prStaff, jagacts3 hireTake) | review/* staff-cap-2-rv-e2 30b41396 (base, staff-census.js) + e-n4-serv-rv-e2 d79ab72d (hireBac one key; trial merge with this branch CLEAN) | nothing to reuse for the fix itself.
Brief files named in the order (dev/handover/briefs/E2-SUCC-3011.md, E-COMMON-3011.md) do not exist on the handover branch; read START_CORE ★18 laws + START_WORKER + briefs/E-common.md instead.

Branch `review/e2-staff-refill` = review/staff-cap-2-rv-e2 30b41396 + origin/main (see sha at the end) + 3 commits.

## 1. Which limit was real (measured, not guessed)
Probe = the census world (seeded, rivalsTurn ×4 + monthTick + capSweep a month), with fillStaff(p,false) instrumented: for every NPC household under its row, why it was not filled. 3 seeds × 10 years:

| world loop | NPC calls under row | blocked by empty pool | by roomFor (faces) | by bạc < hireBac | NPC live / table at y1 / y5 / y10 |
|---|---|---|---|---|---|
| as staff-census (no refill) | ~1100 / seed | **517–628** | 0 | 0 | 22/27 · 16/21 · 18/27 (seed 7932) |
| + refillPool once a month (as the real palace endTurn) | ~1100 / seed | 0–1 | 0 | 0 | 26/27 · 27/27 · 17/17 (100 %) |

So the limit is the **pool never refilling**, never the faces (roomFor) nor bạc. Two causes:
1. **Real game bug (servant road + outside-palace roads):** refillPool ran only in the j29 endTurn wrapper. In assembly order j29 (45) is wrapped later by j42 (65: `if(isSrv())return srvEndTurn()`) and jkc (343: `if(isKc())return kcEndTurn()`), which return WITHOUT calling the inner chain. Those roads still run servMonth (j42:290, jkc:348, jkc2:265 → NPC fillStaff from the pool), so NPC households drained month after month while she lived as a cung nữ or outside the palace.
2. **The census harness** (staff-census.js) drives monthTick directly, so it never reached the endTurn refill either (pool 0 at every census = the «88/70/56 %» seeds).
In the plain palace life the endTurn refill did run and NPC households were already near the table.

## 2. Fix (law 1 / 4 / 6b / 6c)
- `j29`: refillPool runs at the END of the one servant month (a servMonth wrapper; host only, not the co-op guest seat) — every road runs it. The endTurn wrapper refills only if servMonth did not this month (`NP_REF`), so one refill per month (tested on the real endTurn path: 1). NPCs still take from the pool with bạc (BAL.house.hireBac), the same pool and price she hires from (law 1). New servants are real mkServ records.
- **FOLLOW-UP 2 — real exits, recorded:** the old `filter(roll(50))` dropped unhired candidates unseen every month (law 6b break). Now:
  - a candidate nobody took stays ≥ 1 month, then at `BAL.house.poolGo` odds a month Nội vụ phủ sends her/him to another palace office (Thượng y cục / Ngự thiện phòng / Hoán y cục / Ngự hoa viên; eunuchs Kính sự phòng / Ngự dược phòng …);
  - one sent back by a household (`kept`: capTrim/cold palace via srvRehome, fireServ, jsrvroad srToPool — whole group) waits `BAL.house.poolWait` months, then goes the same way;
  - a pool maid at `BAL.srvAge.out` leaves the palace (xuất cung) — the same age rule as household maids;
  - every one who goes is written in `S.nvpGone` {sid, name, role, age, to, why, month, from} (last `BAL.house.poolLog` kept); a face id (fid) is freed;
  - if the one going was hers (`from` = her key), she reads one line: «X, người cũ trong cung ngươi, được Nội vụ phủ chia sang Ngự dược phòng.» / «… đến tuổi được xuất cung.»
  - pool people age with everyone (`j17 ageYear` + `poolServ()`).
- `jbal.js` (law 4): `BAL.house.poolMin 2, poolAdd 2` (was typed `2+R(2)`), `poolGo 50` (was typed `roll(50)`), `poolWait 6`, `poolLog 60`.
- Files: dev/build/j29.js, j10.js (srvRehome marks keptT/from), j17.js, jbal.js, jsrvroad.js; dev/test/staff-census.js (+ her vs NPC live/table, pool, kept, gone), dev/test/staff-refill.js (new).

## 3. Census before / after — `node dev/test/staff-census.js <html> 6` (seeds 7932…47527, 10 years, no taps)
| Năm | NPC có / bảng — trước | sau | nàng có / bảng (trước = sau) | pool TB trước → sau | đã chia đi (tổng, sau) |
|---|---|---|---|---|---|
| 1 | 21.7 / 25.7 = **84 %** | 24.5 / 24.7 = **99 %** | 1.0 / 1.0 = 100 % | 0.0 → 5.0 | 23.8 |
| 5 | 16.7 / 24.7 = **68 %** | 24.5 / 24.8 = **99 %** | 100 % | 0.0 → 5.5 | 60 (log cap) |
| 10 | 15.0 / 24.3 = **62 %** | 23.2 / 23.8 = **97 %** | 100 % | 0.0 → 4.5 | 60 (log cap) |
(«trước» = base 30b41396+main; NPC count per household capped at its row. Her household = 1/1 because the census life stays Đáp ứng with no taps; hers fills by her own hire card.)

## 4. Tests (same box; main = origin/main fc86f259 build, new = this branch on the same main)
| test | main | new |
|---|---|---|
| staff-refill (new, 11 checks: BAL keys, servMonth refills, NPC fill+price, no one vanishes, records, kept wait, xuất cung age, ageing, log bound, old-save pool, one refill/month on real endTurn) | n/a (crash: no poolServ) | **ALL PASS** |
| staff-census | 84/68/62 % | 99/99/97 %, 0 page errors |
| staff-cap-apply | ALL PASS | ALL PASS |
| staff-cap | 3 FAIL | same 3 FAIL (pre-existing, reported in staff-cap-2) |
| staff-root | FAIL 1/16 | same 1 (pre-existing) |
| promote-servants | 18/22 (one run 17/22) | 18/22 (one run 17/22) — same 4 FAIL; «favour road» flips on S.hh (unseeded start), seen on main too |
| srv-count2 / sid-unique / serv-road.test | PASS / PASS / 42/42 | PASS / PASS / 42/42 |
| role-parity.test | 1 FAIL (49 gaps) | 1 FAIL (49 gaps); 1 row differs vs main (`maid:P-ONLY:cx:gift` → `hh:N-ONLY:know:hear`) — **same on the base 30b41396 without any of my commits** (base vs new: identical), so it comes from staff-cap-2 (RV-E2-3), not this unit. Flag for the staff-cap-2 land. |
| servant-trust | FAIL «servMonth wrapped» | **108/108** (×2) — see §5 |
| old save | quickcheck step «old» (LIVE save → new build plays a buổi) — §6; plus staff-refill check 9 (pool without keptT / no nvpGone) |

## 5. Added by Foreman E2 (MAIN 215 11:26Z): servant-trust «FAIL servMonth wrapped (NPC talks, returns)»
Test was wrong, code right: the check read `String(servMonth)` = only the OUTERMOST wrapper's source. servMonth has 7 wrappers (j29 refill, jagmaid, jagstaff, jcmaid, jmline, jsvt, jsrvroad in assembly order); jsvt's `svtMonth` wrapper is in the chain but no longer outermost (jsrvroad wraps after it) → FAIL on LIVE.
Family scan (law 11, `.test(String(<fn>))` on a wrapped global, script in scratch):
| test:line | fn | wrappers | before | after |
|---|---|---|---|---|
| servant-trust:99 | servMonth | 7 | FAIL | PASS (chain check) |
| servant-trust:98 | bribeServ / threatServ / tmTake | 6 / 2 / – | PASS (fragile) | PASS (chain check) |
| origin-arts:28 | start | 40 | test crashes earlier on main too (`page.evaluate: Cannot read properties of undefined (reading '')`, line 19) — pre-existing, not this unit | same check made chain-aware |
Chain check = the function's own source OR any `fn=function…` / `function fn(` block in the page scripts that holds the pattern. (A behaviour spy calling the real servMonth() was tried first: it ran a real month mid-test and broke 2 later checks → not used.)

## 6. Quickcheck + perf (MAIN 213 05:28Z rule: interleaved A/B, 5+5, vs CURRENT origin/main)
`bash dev/tools/quickcheck.sh HEAD --runs 5` on 450e7baf vs live 016a8c7c (origin/main at merge time):
- open 2651 ms, 0 errors · **old save** (LIVE save → new build loads + plays a buổi): ok, 0 errors.
- **perf, interleaved 5+5 (median new/live): render 354/343 ms · tab 649/684 ms · buổi 3094/2668 ms** — medians within perfgate (no median FAIL) → PASS per 05:28Z rule. tasks>200 84/71 = +18 % < 30 % → report only; the «day life 88/80/88 > ceiling 72» lines are the absolute ceiling (report only by the same rule; LIVE runs here had 37/70/… and other lands report LIVE 85).
- Code cost: one refillPool per month (≤ 6 records) — no per-render / per-buổi work added.
- Core gates: 3 browser gates flipped between my two runs; each re-run head-to-head on the same served box (`dev/test/<gate>.js http://127.0.0.1/_live.html` vs `_aa.html`):
| gate | qc run 1 (a66691ec) | qc run 2 (450e7baf) | LIVE 016a8c7c, same box | new, same box |
|---|---|---|---|---|
| 95 next-dead (FIX-6) | PASS | FAIL 2 | **FAIL 2** | PASS |
| 92b look-family | FAIL 2 | FAIL 1 | **FAIL 1** («Tâm trạng · Ngươi» ✕, known flake) | PASS |
| 94 q-softlock | FAIL 2 | PASS | PASS | PASS |
  → box flakes, present on LIVE; nothing in this unit touches views / tabs / Q. (qc run 1 also failed mk-layer-scan + anchor-table only because my sparse worktree had left out dev/art — fixed; both PASS in run 2.)

## 7. Notes
- servTraitMonth / servPolicy (her household traits / policy, also in the j29 endTurn wrapper) are still skipped on the servant / outside roads; she has no household there, so nothing is lost — left as is.
- A real-play bot measure (inpage6, every origin) was tried for an endTurn-driven census; one life took > 15 min, so the seeded harness + the structural proof above were used instead.

SHA: **450e7baf** (review/e2-staff-refill; base 30b41396 + origin/main 016a8c7c). Census + tests in §3–§4 ran on the same code before the last main merge (cb1ebca9/a66691ec); staff-refill re-run on 450e7baf: ALL PASS.
