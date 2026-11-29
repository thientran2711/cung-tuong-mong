# F-DEMOTE-RV2 — independent BIG verify of review/f-demote-rv da3643f8 (opus, Foreman F ROOT 9 child 1) — 29/11
PRIORITY #1 CHECK: brief dev/handover/briefs/F-DEMOTE-RV2.md; first rv report dev/handover/reports/F-DEMOTE-RV.md (review/f-demote-rv); main jspread D13 sp13Movable/sp13Plan/sp13Tick, jpun punNote, j93 kmRankCard; MAIN_STATUS + FOREMAN_F_STATUS tails read (F-CHONSO lands ALONE separately); claims: F-DEMOTE-RV = the work under review, no other worker on it. Reused the first rv's tests; no rebuild of the fix.
KIT CHECK: reuses kitPanel notice (punNote), j93 kmRankCard rank marker, jspread D13 queue. No new UI part, no CSS, no new visible text.

## VERDICT: PASS — land review/f-demote-rv2 eb2c92e0 (FF of LIVE db076d7d)

## 1. Base / FF
- da3643f8 was FF of fa41179e only (NOT of LIVE). LIVE moved twice during the review (9ecf9ab0, then db076d7d).
- Merge 1: LIVE 9ecf9ab0 into da3643f8 = no conflict → 2510b81a (rebuilt). Finding: da3643f8 carried NO built index.html / sw.js
  (only dev/build sources) — landing it as-is would have shipped nothing; the rebuild fixes that.
- Merge 2: LIVE db076d7d (RV-197c jk4 kitDlgReach, 1 line) → built-only conflicts index.html + sw.js, rebuilt by build_site.sh → eb2c92e0.
- eb2c92e0 vs LIVE db076d7d: 7 files (jpun.js, jspread.js, demote-notice-rt.js, demote-path-scan.py, F-DEMOTE-RV.md, index.html, sw.js); 0 deletions.
  index.html holds sp13Pin (3 hits) and the db076d7d jk4 line.

## 2. Real taps + MUTATE (dev/test/demote-notice-rt.js, fixture y05, Fold 755x1000 + iPad 1180x820)
| build | lowS (month roll into winter) | dil (heavy punishment, option tap) | demote (direct) |
|---|---|---|---|
| fix (2510b81a, LIVE 9ecf9ab0 + fix) | ok / ok | ok / ok | ok / ok — 6/6 |
| fix (eb2c92e0, LIVE db076d7d + fix) ok / ok | ok / ok | ok / ok — 6/6 |
| MUTATE: sp13Pin check + sp13RankFirst removed | FAIL / FAIL «Bị giáng phẩm» never shown — 0/2 | — | — |
Fold lowS order on the fix: «Kính sự phòng» → «Tin trong cung buổi này» → «Tin trong cung · tổng kết tháng» → «Bị giáng phẩm» → gloom «Bị giáng
xuống Quý nhân · Vì lâu không được sủng (Sủng 0 dưới mức 18 của Tần hai tháng)». = the card now shows IN THE SAME buổi as the drop, right after the
buổi news, with its «Vì …». The Hậu cung «Xét phẩm · thiếu N» warning row (Foreman F s2p note) is untouched: no «Xét phẩm» source line is in the diff.

## 3. Whole family (law 11) — my own wider grep, not only the first rv's regex
Grep for every S.rank write / punDown / seatDown / seatPut in dev/build/j*.js. Beyond the 13 scanned sites:
| site | verdict |
|---|---|
| j30.js:14, j67.js:197 e67drop, jreign.js:240 rgPurge, jpun.js:124 | NPC drops (not hers): news line, not a rank card — unchanged |
| jseat.js:33 seatSettle (seat cap) | skips seatMine (p===S / co-op) → never lowers her |
| jkc.js:614, jkc2.js:439/547, jselx.js:137, jselxday.js:289 | entry rank at road start / selection edict (own edict screens), not a punishment |
| j8.js:520 | dead code (if(false)) |
| j34.js:54, j8.js:596, j97.js:187, j99succ.js:204, jge.js:118/124 | promotions (Tấn phong family: kmRankCard → now pinned too = same RANK SCREEN FIRST rule) |
Every lowering of HER rank goes through punNote (kit.pun → pinned) or its own rk:1 card (Lãnh cung / GE «Kết cục») → 0 unclassified.
demote-path-scan.py: fix 13 sites / 0 unclassified / pin True; mutant pin False.
Ordering: sp13RankFirst puts pinned cards after the leading «Tin trong cung …» news cards and never moves the card on screen; ordinary cards
keep the D13 cap path (pinned cards are not movable, so they no longer take a cap slot from ordinary cards — none starved).
Note (nit, not blocking): a pinned card is inserted ahead of a queued (not yet shown) end card in the same tick; she cannot be demoted while S.dead
(punNote returns), so the only order is demote → then death, which is the true order.

## 4. Regression (fix build)
| test | result |
|---|---|
| old saves y01 / y10 / y14 / s4d-cnv-y11, load + 8 buổi, Fold + iPad (8 runs) | 8/8 ok, 0 page errors |
| dayq-order.js | PASS |
| dayq-hold.js | FAIL 2 (N2 «card not painted first», Fold + iPad) = IDENTICAL on true LIVE db076d7d built in the same root → pre-existing, not this fix (a LIVE copy under .m/old passed only because its assets did not load). Direct N2 probe on the fix: card painted, 0 errors |
| spread-e2e.js (cap / waiting / old save / reload) | FAIL 3 «modal hidden with N cards» = IDENTICAL FAIL 3 on LIVE → pre-existing harness/D13 issue, not this fix |
| page errors in all runs | 0 |
No quickcheck script was run (perf): the change is two O(Q) filters per buổi tick (Q ≤ ~15 cards) — no measurable cost.

## 5. Wording
No new player-visible text (jspread comments only; jpun adds flags pun:1 / must:1). Law 7 untouched.

## Laws touched
3/6 (reason in the same notice) restored; 4/7/9 untouched (no number, text, UI); 11 whole family checked wider than the first rv; 12 both devices.

## 6. Foreman F questions
- Same buổi: yes — lowS shows «Bị giáng phẩm» in the dawn buổi of the drop, right after the «Tin trong cung …» news, with «Vì …».
- «Xét phẩm · thiếu N» HUD row: unchanged (no line of it in the diff).
- PROMOTION (s24c 0→1 yo-yo): NOT covered by this fix and NOT in the D13 family: a promotion pushes no Q card (j8 promoteP returns a news
  line; the screen is j93 kmDiff → kitEdict scene in KMQ, which D13 never moves). kmRankCard pins only rk:1 cards (Lãnh cung / Rời lãnh cung /
  punNote giang). A silent promotion at the month roll = the kitEdict scene lost under .kne / #kveil = SEPARATE OPEN item (scene layer), needs its
  own worker; it does not block this landing.
