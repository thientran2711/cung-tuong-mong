# RV-E2-21 — review of review/e2-staff-refill 450e7baf (author E2-STAFF-REFILL) — **PASS d28fd7502 ★ LAND READY**

PRIORITY #1 CHECK: OD staff/servant rows (STAFF TABLE 30/11, BAL.promo.cap OD L1794) | main = LIVE origin/main d127a760 | review/e2-staff-refill 450e7baf on base staff-cap-2-rv-e2 30b41396 (RV-E2-3 PASS, not LIVE — LE-1 lands it in bundle 1) | claims: RV-E2-21 only. Author report has its PRIORITY #1 line ✓.
KIT CHECK: reuses the month news text (Tuần lục «Tổng lược» kit page, log/ev) — no new UI part. kit-std-scan total 6 (baseline 28) {"X06":4,"X08":2}.
Reviewer: session_01DgYSWn1SaeMfeGDBZz3gfS (opus, BIG). START_CTX ~5 %.

Branch **review/e2-staff-refill-rv-e2 d28fd7502** = 450e7baf + LIVE 6d7126ea + LIVE d127a760 (descendant of current origin/main ✓) + 1 reviewer fix. Stacked on staff-cap-2-rv-e2 (so LE-1 lands both).

## Reviewer commits
1. b0df8219 merge LIVE 6d7126ea (built-only conflicts, rebuilt).
2. **ca160f46 fix (law 4 one rule / law 11):** the pool's xuất cung age used `BAL.srvAge.out` for every maid; a household ma ma (`s.mama`, jagstaff asOut keeps her to `BAL.srvAge.mama` 45) sent back to Nội vụ phủ by capTrim / fireServ / srToPool would have left the palace at the next refill (age ≥ 30). Now `s.mama ? BAL.srvAge.mama : BAL.srvAge.out`, same as jagstaff. staff-refill check 6b added (PASS).
3. d28fd7502 merge LIVE d127a760: one real conflict in j10 capTell — staff-cap-2's real destination (`srvWent`, law 6) kept AND VOICE-SIEVE's short farewell words kept (`…phẩm vị: X phải ${srvWent}. / X quỳ lạy: “Nô tỳ đi rồi, xin chủ tử giữ gìn.”`); built files rebuilt.

## Claims verified (own probes, not the author's numbers)
| claim | how checked | result |
|---|---|---|
| refill moved to end of servMonth, every road | probe: count refillPool / servMonth per month on the real endTurn path, 6 months each road | palace (muoi): 1/1 · servant road (cnv, j42 srvEndTurn): 1/1 ×6 · outside palace (kcInit, jkc kcEndTurn): 1/1 ×6 |
| the bug is real on LIVE | same probe on LIVE 6d7126ea | servant road **0 refills** ×6, outside palace **0 refills** ×6, pool 0 — confirmed |
| no double refill (NP_REF) | palace probe above | 1 refill per month ✓ (the author's own check 10 SKIPs on this box — «week did not advance», also on 450e7baf — so my probe replaces it) |
| census 84/68/62 → 99/99/97 % | `staff-census.js <html> 6`, new vs LIVE | NPC live/table **LIVE 85 / 59 / 54 % → new 97 / 97 / 99 %** (y1/y5/y10), pool 0 → ~5, her 100 % both, 0 page errors |
| pool people age + leave by a recorded road (law 6b/6c) | code read + staff-refill 12 checks | ALL PASS: no pool sid vanishes (pool / household / S.nvpGone), every record has name/role/month/where, kept waits poolWait, xuất cung recorded, ageYear ages pool, log bounded |
| BAL only (law 4) | jbal `BAL.house.poolMin/poolAdd/poolGo/poolWait/poolLog`; typed `2+R(2)` / `roll(50)` gone | ✓; core gates one-core-guard / rules-one-source / g1-bind / g1-text PASS |
| law 1 two-way | NPC fillStaff + cx3:hire take from the same pool at BAL.house.hireBac (staff-refill check 3: 200→160 for 2 maids) | ✓ |
| servant-trust test change not weakened | read the diff | static «is svtMonth in the servMonth chain» check — same kind as the old `String(servMonth)` check, now looks at every wrapper body (`servMonth=function` blocks), jsvt's wrapper holds `svtMonth` directly; not weaker. 108/108 |
| old save (S.nvpGone / keptT missing) | staff-refill check 9 + quickcheck «old» (LIVE save → new build loads, plays a buổi) | ✓ both, 0 errors |
| co-op | coop-staff-cap (48 checks, 6 lives) + core gate coop-one-world 3+7 | PASS; guest seat b skips the servMonth refill (host world) and keeps the old endTurn refill (NP_REF stays 0 on the guest) — same as LIVE for her own pool |

## Tests (this box)
| test | result |
|---|---|
| staff-refill (12 checks incl. new 6b) on d28fd7502 | ALL PASS (check 10 SKIP, see above) |
| servant-trust | 108/108 |
| staff-cap-apply | ALL PASS (on d28fd7502) |
| coop-staff-cap | PASS (on d28fd7502) |
| sid-unique / serv-road.test | PASS / 42/42 |
| quickcheck core gates (ca160f46) | CORE GATES PASS — all g4 gates PASS incl. 92b look-family, 94 q-softlock, 95 next-dead, button-crawl, dialog-fixed, mk-layer, anchor-table, webkit |
| role-parity | FAIL on LIVE and new alike, 25 gaps each (pre-existing). 3 rows swap: LIVE-only `maid:P-ONLY:cx:gift`, `t2:N-ONLY:cx3:hire`, `t2:P-ONLY:label:Nội vụ phủ: thêm người hầu` · new-only `hh:N-ONLY:know:hear`, `hh:P-ONLY:label:Nội vụ phủ: thêm người hầu`, `t1:P-ONLY:label:Răn dạy`. These are hire / household cells whose holding depends on the per-rank table (staff-cap-2) and on the pool being non-empty (this unit) — state rows, not a new code gap; count unchanged. The base-only run timed out twice here (>20 min, 6 GB page) so I could not confirm the author's «base = new» line; report-only per the test's history, flagged for LE-1. |

## Perf (MAIN 213 05:28Z rule: interleaved A/B vs CURRENT origin/main, 5+5)
`quickcheck.js` ca160f46 vs LIVE 6d7126ea, iPad, CPU-throttled, median of 5 interleaved: **QUICKCHECK PASS** — render 280/268 ms, tab 586/493 ms, buổi 2643/2205 ms, tasks>200 44/40 (+10 %), open 2398 ms, old save ok. Per-run spread is large (buổi new 1524–3643, live 1702–4917). The author's run had tab 649/684, buổi 3094/2668, tasks 84/71 (+18 %). This unit adds one refillPool per month (≤ 6 records) — no per-render / per-buổi / per-tab work; the A/B also carries the not-yet-LIVE staff-cap-2 base. Report-only.

## Devices (law 12) — looked at myself
Fold 755x1000 + iPad 1180x820: a servant she sent back (kept, from = her) leaves after BAL.house.poolWait; the month Tuần lục «Tổng lược» shows «Tiểu Mãn Tử, người cũ trong cung ta, được Nội vụ phủ chia sang Kính sự phòng.» (Fold page 3/7; iPad page 3–4/8). Kit page, no overflow, no cut text, 0 page errors. Shots in scratch only (fold-p2, ipad-p1), deleted.
Note (not this unit): the Tổng lược groups the month's sentences into one row (illness line + this line + the ma ma's sổ tháng) — the existing month-news grouping.

## Laws touched
1 two-way ✓ (same pool, same price for NPCs) · 3 result names the person + office ✓ · 4 BAL only ✓ · 6b/6c real people: pool people age, leave only by a recorded road ✓ (S.nvpGone keeps the last BAL.house.poolLog = 60; household xuất cung via jagstaff asOut keeps no record at all, so this is at least the group standard) · 7 no % ✓ · 9 kit only ✓ · 11 whole group: every road into the pool (srvRehome / fireServ / srToPool) marks kept/keptT/from ✓, ma ma age fixed by me ✓ · 12 two devices ✓.

## Notes for later (not blocking)
- On the outside-palace roads (jkc/jkc2) the servMonth text is dropped (`kcW(()=>{…servMonth();…return""})`), so her «người cũ … chia sang …» line is only in S.nvpGone there.
- servTraitMonth / servPolicy still run only in the palace endTurn wrapper (author §7) — she has no household on those roads.

VERDICT: **PASS d28fd7502 ★ LAND READY** (review/e2-staff-refill-rv-e2; descendant of origin/main d127a760; carries staff-cap-2-rv-e2 30b41396 → LE-1 lands both in bundle 1).
