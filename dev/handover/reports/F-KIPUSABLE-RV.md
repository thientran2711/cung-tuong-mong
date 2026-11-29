# F-KIPUSABLE-RV — BIG reviewer: gift picker gate vs free carrier (29/11, for Foreman F ROOT 9)
PRIORITY #1 CHECK: OD 0 (kipUsable) | main none (kipUsable not on LIVE f27e47fe: `grep -c "function kipUsable" index.html` = 0) | review/* review/f-giftpick-rv3 deefacd2e (dev/build/jgpick.js:30 kipUsable, :28 kipCanPick; jptime.js:322 PEND.giftpick carrier wrapper), review/lr5-unitF 57677150 | claims F-GIFTPICK-RV s18 (verdict TEST FLAKE, residual open) — this review closes that residual.
KIT CHECK: reuses tsOpt / kit hand (.khplate/.khok) / kipTile grid + kitRingItem — no UI change in this review (test-only), kit-std-scan not needed.
START_CTX ~6 % of window.

## VERDICT: FIXTURE (no game bug). Test-only fix; nothing lands in the game (tag AFTER-FLIGHT = no flight change needed).

## Cause (proved)
The residual «zero» FAIL (chest 1–2 left, ptRunner null, kipUsable n=1–2) happens when she and the receiver stand in the SAME place:
`together(S,v)` (j9.js:88; whereOf(v) follows the day roster per khắc, j95.js:535). Then the carrier wrapper (jptime.js:322) returns the
base picker unchanged — she hands the gift HERSELF (j8.js:632, `spend(BAL.time.cost.give)` + giveTo), no servant needed. So:
- the fixture's send loop gave 14 pieces BY HAND (no carrier was sent at all), left 1–2 → the brief's «1–2 pieces»;
- the gate rightly says usable (n = those pieces); the option is open, the real tap opens the picker WITH those pieces (ring n=1–2 open=1–2, grid open), the ✓ gives. Not a dead tap, not a gate/lock disagreement.
- Why only sometimes: every carrier send spends khắc → the roster moves the receiver; in ~1 of 15 Fold runs (and 5 of 10 iPad runs with a hired servant) she walks into the player's palace mid-loop.
- Gate vs lock: kipUsable counts `PEND[pid](pp)` tiles through kipCanPick (jgpick.js:28), the grid's own per-piece rule; kipCanPick is STRICTER than the fixture loop's `o.ik!=null&&!o.lock`, so the two can never disagree in the «gate says usable, loop finds nothing» direction. The loop stopped on its n<14 cap, not on a lock.

Direct proof (in-page probe, Fold, unit build deefacd2e), one save:
| step | her place / v place | together | bestSent | ptRunner | chest | kipUsable('giftpick') |
|---|---|---|---|---|---|---|
| start apart | home / r2 | no | yes | yes | 15 | n=15 |
| forced together | r2 / r2 | yes | yes | yes | 15 | n=15 |
| together + every carrier busy | r2 / r2 | yes | null | null | 15 | n=15 (by hand) |
| fixture loop while together (14 given by hand) | r2 / r2 | yes | null | null | 2 | **n=2** ← the residual |
| apart again, carriers busy | home / r2 | no | null | null | 2 | n=0 «không còn ai rảnh để sai (người hầu đang đi việc)» |

Real-tap evidence (dev/test/giftpick-rt.js, touchscreen.tap at the hit-tested centre, kit two-tap):
- Old «zero» fixture on deefacd2e + hired servant (iPad 1180x820): 5/10 FAIL, ALL five labelled «(together)», chest 1–4, kipUsable n=1–4, option open, picker opened with n open pieces = honest by-hand gift.
- LIVE f27e47fe (no kipUsable): «zero» 4/4 FAIL apart = the OLD bug the branch fixes (option open → picker opened with ring null / grid null); «hand» 4/4 PASS (by-hand gift works on LIVE too).

## Fix (test only, dev/test/giftpick-rt.js on review/f-giftpick-rv3)
1. «zero»/«hand» hire a carrier too (the game's own mkServ), so «every carrier away» is a REAL send, not an empty household (before, most «zero» runs had no staff and passed trivially on «trong cung chưa có người hầu nào để sai»).
2. «zero» keeps her APART from the receiver before / during / after the send loop (APART moves HER S.place, since whereOf(v) follows the roster).
3. NEW case «hand» = together + every carrier away → option OPEN, picker opens with pieces (locks in the honest gate).
4. The log line marks «(together)».

## Results (final fixture, deefacd2e + this test)
| case | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| «zero» (final APART) | 20/20 PASS | 10/10 PASS |
| «zero» (first APART try, S.where — weak) | 20/20 PASS | 5/10 (all «together», replaced) |
| «one» + «hand» | 10/10 PASS | 10/10 PASS |
| LIVE f27e47fe «zero» / «hand» | 2/2 FAIL (old bug) / 2/2 PASS | 2/2 FAIL / 2/2 PASS |
0 page errors in every run.

## Law check (laws this touches)
- Law 3 / 9 (dead tap): none — every open option opens a picker with ≥1 givable piece; every closed option shows the picker's own reason. PASS.
- Law 6c (real objects): by-hand gift really leaves the chest (giveTo). PASS.
- Law 11 (family): the gate family (giftpick, plantpick, giftto, tsgiftpick) asks PEND[pid] itself through kipCanPick — no carrier-less «usable» can arise except the legitimate by-hand case. No family fix needed.
- Law 18 (freeze): no game change.

## Observations (not this question, AFTER-FLIGHT if anyone wants them)
- kipUsable memo key (jgpick.js:31) has no S.place / together term: a 500 ms window after the receiver walks in (no khắc spent) could show the previous answer. Hiếm / nhỏ / the next render fixes it.
- By-hand gift go() (j8.js:632) spends BAL.time.cost.give with no can() check inside the picker; the openers check time separately — not verified for the rite card «Gửi quà mừng». Hiếm / nhỏ.
