# RV-D-7 — BIG review of review/ev-choice3-r2 0507fa27 (EV-CHOICE3-3) — verdict: **RV FAIL** (1 item)

PRIORITY #1 CHECK: law 2 (one flat set ≤3 tiers, a bạc road always has a matching non-bạc road) + OD L2897 (purse cap BAL.ev3.purseCap) + law 3 (face names the road that runs) | main 541d6edc at brief time (LIVE has since moved to 2f27bb49) | review/ev-choice3-r2 0507fa27 (= 004800ee + jev3 hint naming + tap2 + LIVE 541d6edc merged; 9 files vs 541d6edc, 0 removed, FF of 541d6edc ✓) | prior: reports/ev-choice3-rvd.md (RV-D-2 FAIL #1–#4), reports/ev-choice3-r2.md (EV-CHOICE3-2/-3) | claims: EV-CHOICE3 lane = Foreman D.
KIT CHECK: reuses kopt / kopinfo Tốn·Thành·Mất / kitPick plaques (KIT §98.1) / kpk-gob ✓ / oddsChip; the branch adds no CSS, frame or chip (jev3.js data + rules, one j3 showModal hook, assemble line, tests). Checklist: dev/kit/KIT_CHECKLIST.md.
Reviewer RV-D-7 (FOREMAN D session_01964izE1iDYgsDAn1wim9zG). Branch NOT changed. Shots: scratch only (none in git, none on the CDN).

## Verdict: RV FAIL

1. **LAW 3 (Tốn shown before the tap) — j70thr «Lời cảnh báo» NẶNG «Ra đòn trước» hides the Bạc of its «Dò la» variant.** When she has no proof the tier runs «Dò la <rival>»; its price is charged inside runAct spy (actBac). jev3 already KNOWS that price (`dl.ev3bac=actBac("spy",S,v)`, jev3.js thrOpts70 wrapper) and uses it for the pick, purseCap and the law-2 Sức twin — but the face still reads **«Ra đòn trước · Tốn không»** and the tap takes the Bạc.
   Real taps, rich purse, tier 2, 4 of 4 (2 runs × Fold 755x1000 + iPad 1180x820): Bạc −32 / −33 (Fold), −29 / −31 (iPad), face «Tùy duyên|Có cơ Ra đòn trước Tốn không» (shot t2-j70thr-rich-fold.png: third card «Tốn không»). Poor taps are fine (Sức twin «…, không dùng bạc», «Tốn Sức 20», Bạc 0 spent).
   Fix (law 11, whole family): a variant whose go charges Bạc (`ev3bac` > 0) shows that Bạc in its Tốn on the face exactly like an fx.bac road (the face reads the kit's cost line; the number = the same actBac value, law 4), and the re-pick at draw refreshes it. Family scan done by RV-D-7: every real tap of tap2 (120 + my reruns) and all 214 PLAY taps of the full scan, «Bạc spent but no Bạc on the face» → **only j70thr «Dò la» (4/4 rich)**; j7 / sickServant / j68 / rd show their Bạc. Add a check to ev-choice3-tap2.js / scan PLAY: rich tap spends Bạc ⇒ the face shows «Bạc n» (n = spent).

## RV-D-2 FAIL items #1–#4 — re-checked
- **#1 law 2 bạc-only tiers: FIXED.** ev3Tier adds the jstory twin (twinC / twinSuc, same act, Sức road) when every variant of a tier costs Bạc; full scan EXTRA=1 PLAY=1: 0 bạc-only tiers, 0 poor-locked. Real taps at Bạc 0 (card built rich, drawn poor), both devices: j70 aft VỪA, j70thr VỪA «Xin Thái hậu che chở, không dùng bạc» (Tốn Sức 15) and NẶNG «Dò la …, không dùng bạc» (Tốn Sức 20) run, Bạc 0 spent.
- **#2 pick at DRAW: FIXED.** `__ev3r` (non-enumerable) + ev3Repick in ev3Fold at j3 showModal; tap2 builds every card at Bạc 99999 and draws it at Bạc 0: 0 locked tiers on 10 cards × 2 devices.
- **#3 «will not pay» / purse cap: FIXED per Foreman D ruling** — BAL.ev3.purseCap = .5 (law 4, one key), ev3Heavy / ev3Ok. No typed numbers in jev3.
- **#4 robot coverage: FIXED.** tap2 covers j70 aft / thr, cyrep, ttw, rg, selx drama + test, j68 sickServant + maidQuarrel, j7 hanging tags.

## Tests re-run by RV-D-7 (offline box, STUB_CDN=1 recipe of ev-speech-r2)
- **tap2** `STUB_CDN=1 ONLY=<card> node dev/test/ev-choice3-tap2.js <out> fold,ipadAir`, one fresh life per card, 120 real mouse taps: j70aft 12/12 · cyrep 12/12 · rg 12/12 · ttw 12/12 · selxTest 12/12 · sickServant 12/12 · maidQuarrel 12/12 · j7 12/12 · j70thr 11/12 then 12/12 on a rerun (the miss = NHẸ face «Nhờ một vị Thường tại để ý giúp» vs pick «Nhờ Thường tại <name> …»: the kit's name mask, the face DOES name the road — test word-match noise, not a fault) · selxDrama Fold 6/6, iPad 1–3 «did not run» in 3 of 4 runs, 6/6 in the 4th (see note B).
- **ev-choice3-scan EXTRA=1 DLGS_STEP=30 PLAY=1 (Fold): ALL PASS 7** — 90 units, 82 built, raw >3 = 31 → >3 = 0, 214 taps all named, rich took a Sức twin 0, poor took a Bạc road 0.
- **MUT=ev3off EXTRA=1: FAILS as required** (35 cards back to >3, exit 1).
- **oldsave-r1** (LIVE 541d6edc root index.html as the old save): **RESULT 16/16**.
- **kit-std-scan** REPORT_ONLY=1 SUBS=0 Fold + iPad: branch **6** (X06×4, X08×2, tab:court) vs LIVE 541d6edc **7** (same 6 + one transient X19 ringres float) → ≤ LIVE.
- **one-core-guard: PASS** (fails 0, inline 2662 ≤ 3592). time-spill-guard PASS.
- **quickcheck**: step 1 (build_site.sh) cannot run here — assets.py needs the picture CDN, 403 in this box (same as worker/RV-D-2); assembled dev/index.html carries jev3 + j3 hook (sampled chunks found in index.html). Step 2 `node dev/tools/quickcheck.js . <LIVE index.html>` run 1: open 2782 ms ✓, old save loads + plays a buổi ✓, perf medians new ≤ live on every metric (render 328/333, tab 558/648, buổi 2170/2588, tasks>200ms 46/53) but ONE of 3 day-life runs hit longTasks200 73 > ceiling 72 → FAIL line (single-run noise: a live run reached 66). Rerun 2: **QUICKCHECK PASS** · 733 s · open 2601 ms · old save ok · perf medians new/live render 303/313, tab 720/674, buổi 3385/2373, tasks>200ms 49/85 → the run-1 line was noise. Quickcheck (step 2 + one-core + time-spill) = PASS; step 1 (CDN build) not runnable here.
- 0 file deletions vs LIVE 541d6edc.

## The worker's two open notes
- **(1) «rich took a Sức twin 2» on rd:nc_tuc#7 / rd:st_the#arc — NOT a law-2/3 fault.** Probed the pick (4 runs): when it happens the ALT67 road stands HIGHER than the bạc road (e.g. «Cho người rình …» od 23 vs «Nhờ người quen lo liệu, không dùng bạc» od 33). ALT67 odds = the silver road's odds − BAL.alt67Pen + Tai mắt + her maid's Lòng (jstory, by design), so with good eyes / a loyal maid the Sức road is the better road; ev3Best picks by odds = «most useful to her» (OD L2897). The face names that road with Tốn Sức n + odds word before the tap and the log names it after (law 3 ✓). In the full scan rerun the count was 0 (casting is random). The scan's counter is a metric, not a rule.
- **(2) j68 / j7 pop cards need a scroll to reach the 3rd option — REAL, law 10, KIT (not jev3).** Seen on both devices (tap2 r.scrolled=1): j68 «Kẻ hầu» (sickServant, maidQuarrel) — dialog with the big scene picture + 3 option cards, the 3rd card is below the box on Fold 755x1000 AND iPad 1180x820 (shot t2-sickServant-poor-ipadAir.png: only «Bắt làm tiếp» + «Cho nghỉ» visible, the dialog does not grow to the screen); j7 composed card the same. Pre-existing on LIVE (there with 4–6 options, worse). → **KIT REQUEST for Foreman B** (law 10 «a big scene picture only when the content fits without scrolling»; frame should grow / drop the picture when 3 options don't fit). Not a fail of this branch.

## Notes (not fail items)
- **B. selxDrama on iPad (kitPick hanging plaques, KIT §98.1):** in 3 of 4 tap2 runs 1–3 taps did not run: the plaque lifted with its ✓, the robot clicked the ✓'s box and the plaque dropped back with nothing played (shots d-selxDrama-rich-ipadAir-2-a/-b). Run 4 (with a DOM probe, same clicks) 6/6. Most likely the ✓ moves while the plaque settles (test timing); Fold (no plaques) 6/6 every run; j7 plaques 12/12. Flag to Foreman B as a watch item (✓ on a still-swinging plaque), and the tap2 tool should wait for the plaque to rest before the ✓.
- Role-parity 25-cell FAIL = pre-existing on LIVE (RV-D-2 A/B), jev3 does not touch it.
- LIVE moved to 2f27bb49 after the brief; the next round restacks on the then-LIVE.

## Laws touched
1 two-way ✓ (NPC twinNpc untouched) · 2 ✓ (≤3 flat, no nested tiers, bạc road always has a Sức road, features kept) · **3 ✗ item 1** · 4 ✓ (BAL.ev3 only) · 6a ✓ (Tố giác need-locked without proof at every purse) · 7 ✓ (no %, odds words) · 9 ✓ (kit parts only) · 11 ✓ for #1–#4; item 1 family = 1 member · 12 ✓ both devices, shots looked at.

## Handover
Next seat: worker fixes item 1 (+ the tap2/scan check), restacks on LIVE, SSK → re-review (only item 1 + gates).
