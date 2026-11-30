# RV-E2-4 — review of review/e-n17-empday (N17 BAL.empSched, the Emperor's real day) — VERDICT: PASS
Reviewer RV-E2-4 session_01DgYSWnPtgi743jwdVCXsco (opus, BIG) · coordinator FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j · 30/11
PRIORITY #1 CHECK ('empSched|e-n17|lịch Hoàng thượng'): OD 0 | ledger 0 | claims 8 | main 0 | review/* 2 (review/e-n17-empday, review/e-n17-empday-c4 parked ref) | archive 0 — author brief dev/handover/briefs/E-N17-EMPDAY.md carries its PRIORITY #1 line (OD L2708 (b), L2716, OD:L32, L1317) ✔.
KIT CHECK: reuses kitRows rows + .khab block in the §6.4b person panel «Thói quen» tab (same as jk95 kitHabitsHTML) + kpnote + `ef n` tone span + pcard groups (modal) — no new chip/row/frame/button. Checklist dev/kit/KIT_CHECKLIST.md.

## What was reviewed
- Author sha **309c0b03** (supersedes da412ba9 per Foreman E2 + author message) = da412ba9 (BAL.empSched rows 1–10) + port of c4 fix 1 (day as kit .khab block in «Thói quen», jamove.js no longer touched). c4 fix 2 (later-buổi prediction) not ported: draw-and-keep (`empDayAhead` + `.told`) already makes «tai mắt báo» true — checked, accepted.
- Merged onto LIVE **e4d1082a** (main moved during review) on **review/e-n17-empday-rv-e2**. Only conflict: dev/build/assemble.py module list (LIVE list + `'jempday.js'` at the end, as the author had it) + built files (rebuilt).

## Reviewer fix (small, on rv branch)
- **ae01523c** dev/test/npc-purpose-rows.json: the quickcheck gate npc-purpose-scan FAILED on 309c0b03 (2 rows): j95.js surprise row (LIVE-OFF) fp → `if(J95.SUR&&j95dice(BAL.empSched.sur))…` (still LIVE-OFF: agBase sets J95.SUR=0); NPC «seek the Emperor» row done-text → `npwPick(E,c=>j95seekW(v,c)[1])` (still npwPick = goal-weighted). After: PASS (419 rows). Author's report did not run coregates — please run `bash dev/tools/quickcheck.sh` next time.

## Laws touched
| law | result |
|---|---|
| 1 two-way | NPC seek uses the same BAL.empSched weights + same j95acc gates as her (j95seekW, vuon/tn). She learns his later buổi only by Tai mắt (oSee × BAL.empSched.eye); NPCs go by his habit weights (as LIVE did with vuon≥15). ✔ |
| 3 info before | info only, 0 buttons added; «chưa rõ · chưa có tin» never names a place (robot c) ✔ |
| 4 one core | every number in BAL.empSched (w/trait/mood/busy/lean/fav/sur/eye/seekMin/pub/at); one-core gates (g1 guard/bind/text/khắc) PASS. Nit: `empPub` catch-fallback keeps a typed list — fallback only. ✔ |
| 6b real people | his day is a real per-buổi place; Đức Thọ cung «thỉnh an Thái hậu» (0 when she is dead; she stays home that buổi); agent-day group fix (whole morning at Cần Chính) verified in code (jagday base row = buổi main place, court khắc re-laid by jempday wrapper) ✔ |
| 7 wording | no %, cổ trang; text-hygiene PASS ✔ |
| 9 kit | .khab/kitRows like jk95; kit-std-scan REPORT_ONLY FAIL 16 (X06 4·X08…) **identical on LIVE** (same per-rule list); kit-person-panel: only change = Hoàng thượng gets «Thói quen» tab, cut 0, both devices (iPad exit 1 identical on LIVE: a rival's kppv scroll) ✔ |
| 11 group | one list BAL.empSched.pub read by countAt / k61SexAt / coop stage / seenAt; both Emperor cards ✔ |
| 12 devices | looked myself: Fold 755x1000 + iPad 1180x820, «Thói quen» tab 4 rows, no overflow; modal card group too ✔ |
| old save | quickcheck: LIVE save loads + plays a buổi, 0 errors; S.empKn lazy ✔ |

## Tests (branch vs LIVE)
- emp-day.js **35/35** (on 309c0b03 and on the merged rv sha; one run on the merge timed out clicking «Thói quen» under the dawn cover `#dawn.kbkdawn` — rerun 35/35. Nit for author: wait for the dawn cover to clear before the shot step).
- agemp_check.js: 16 ok / **4 FAIL identical on LIVE 93b74df9** (off-switch + 3 nightWhy rows) — confirmed pre-existing.
- kit-std-scan: FAIL 16 (2 rules) identical on LIVE — pre-existing.
- coregates (in quickcheck): all PASS after the rows fix, except look-family FAIL 1 («Tâm trạng · Ngươi» ✕) = flake on LIVE too (LIVE root build FAIL 2, branch PASS on rerun).
- time-spill-guard PASS · npc-purpose-scan PASS.
- **Perf, interleaved A/B (MAIN 213 05:28Z rule), 5+5, vs CURRENT LIVE e4d1082a: QUICKCHECK PASS** — render 324/332 ms, tab 627/614, buổi 2174/2825, tasks>200 50/53. (Earlier run vs 93b74df9: medians 334/320 · 646/642 · 2214/2221, tasks 63/55 = +15 % < 30 %; one life 82 > ceiling 72, LIVE had 85 in the same run → box noise.)

## VERDICT
**PASS 60ebad77** (review/e-n17-empday-rv-e2 = LIVE e4d1082a + 309c0b03 + rows fix + rebuild; descendant of current origin/main) — ★ LAND READY.
Never land da412ba9 or review/e-n17-empday-c4.
