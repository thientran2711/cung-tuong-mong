# RV-E2-31 — review/e2-excess b6f9b0318f, rows (11) + (12) only (OD L2893 N6 «nhiều quá thì giảm bớt»)
Reviewer RV-E2-31 session_01DgYSWpH2keDnRsRWEVLgs8 (opus, depth 5) · Foreman E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz · author E2-EXCESS session_01DgYSWkistVVNMBTiouaJKY (not me).
PRIORITY #1 CHECK: OD L2893 (order) | main: jaccr.js accrSync notice (written design jaccr.js:10 «one notice … again only after spent/lost»), jdayq.js dqNextCue kitNotice id dqcue (KK47 next-label-fit) | review/*: review/e2-excess b6f9b0318f (built on 5b9b9830) | claims: none other. Brief line present (Foreman E2 c4 order).
KIT CHECK: reuses kitNotice / kitNoticeDrop (dev/kit/KIT_CHECKLIST.md notice row), kitEvidencePanel, kit act card. No new part, no CSS.

## VERDICT: PASS b8f2bd02 ★ LAND READY
review/e2-excess-rv-e2 b8f2bd02 = LIVE origin/main 265b8b62 + review/e2-excess b6f9b031 + site rebuilt + CHANGE line + 1 reviewer test fix. Descendant of current origin/main (fast-forward).
Source diff vs LIVE: jaccr.js (+5/−1), jdayq.js (+4/−2), jbal2.js BAL.dqCue={cueMs:2500}, dev/test/accr-once.js (new), dev/test/next-label-fit.js (reviewer fix), CHANGE.txt (1 Vietnamese line, kept LIVE's lines).

## Reviewer commits on the rv branch
1. 6293f6e4 merge on LIVE d127a760: jbal2 conflict = keep BOTH (LIVE BAL.kitReach + BAL.dqCue); built files rebuilt (build_site.sh); CHANGE.txt first line in Vietnamese (the build line players see was falling back to the English LD-1 commit message).
2. 9db99e69 re-merge on LIVE 265b8b62 (main moved during the review): CHANGE lines kept both; site rebuilt.
3. b8f2bd02 **law 11 test family**: dev/test/next-label-fit.js (KK47) read the «Có tin đang chờ» notice 50 ms after the hold → FAIL on the branch Fold + iPad (by design the line now waits cueMs). The test now asserts: short label «Chờ tin» + title at once, NO reason line before BAL.dqCue.cueMs, the line after it, dropped when the hold clears. PASS Fold + iPad. The author did not run this test; it was the one other test of the same cue.

## Laws touched
| law | result |
|---|---|
| 3 clear result / she still learns | row 11: the first full charge still raises the notice; the person-card chip «Đủ chứng cứ tố giác ›» and the Hành sự «Tố giác» card on top stay whenever the road can run (shots Fold x-755-2notice, iPad x-1180-4hanhsu, looked at). Row 12: the button changes to «Chờ tin» at once (title = reason); the reason line comes on a real hold. Nothing real hidden. |
| 6a real charges | accuse-ready Fold + iPad PASS (3/3 reruns): real tap «Tố giác» → accused falls (rank 4→3, out), evidence spent. Charges unchanged. |
| 4 BAL | cueMs in BAL.dqCue (jbal2). The `||0` fallback is a guard, not a number. |
| 9 kit | kitNotice/kitNoticeDrop only. kit-std-scan REPORT_ONLY Fold + iPad: branch = LIVE exactly (X06 12, X08 4 pre-existing, all others 0; 0 page errors). |
| 11 whole family | author's 3-life kitNotice scan + mine (static): every raise/drop notice (jplrule plBan = keyed per buổi + reason; jaccw aw:pre = dropped only when the real state resolves; jstagehere close: per real arrival; jptime/jrcv per real item). No other notice forgets its memory on a passing lock. Test family: next-label-fit fixed (above); m-fix-1 FAILs 2 the SAME on LIVE (pre-existing, not this unit). |
| 12 devices | all tests Fold 755x1000 + iPad 1180x820; shots looked at (notice bar, person chip, Hành sự top card). |
| 1, 2, 7 | n/a — no road, button or word changed (law 1 NPC gate same: accuse-ready law1 before/after identical). |

## Tests (branch = rv b8f2bd02 / 9db99e69; LIVE = origin/main built)
| test | branch | LIVE |
|---|---|---|
| accr-once (new) Fold / iPad | PASS 0,0,0,0,0,0 · 0→1 · A↔B 2 | FAIL 0,1,2,3,4,5 · A↔B 6 |
| accuse-ready Fold / iPad | PASS (one early Fold FAIL = test setup flake: the random consort's charge also needed a witness, fill.ok=false; 3/3 reruns PASS on both builds) | PASS |
| kit-notice-hold Fold + iPad | PASS | PASS |
| next-label-fit Fold + iPad | PASS (after fix 3) | PASS (old assert) |
| dayq-hold | FAIL 2 «N2×next-tap card not painted first» | FAIL 2 same — pre-existing, verified |
| old save (custom: LIVE save with a full-charge key + a stale key → load in branch by the title «Tiếp tục») | key of the full charge kept, 0 new notice, stale key dropped, Hành sự card present, 0 page errors | — |
| quickcheck (open + old save + perf INTERLEAVED 5+5 vs LIVE, cpu 4) | PASS: render 263/252 ms, tab 525/536, buổi 1920/1763, tasks>200 35/33 | — |

### dayq-hold: extra FAILs seen on some branch runs = test target flake, NOT this unit (verified)
Unseeded runs of the branch sometimes gave 10–18 FAILs (A4×S1–S4, A5×S2–S4, A3×S4+kmReset). Cause: A4 opens the first person with a figure; when the random start world puts «Tống ma ma» first (Queen's palace), her person view opens late (DF.F false at 400 ms) and the rest of the run cascades. Proof: same Math.random seed + A4 forced on Tống ma ma → LIVE and branch give the IDENTICAL 18 FAILs; branch with cueMs:0 and branch minus jdayq give 2; every branch run whose A4 opened a consort gives 2. FYI (not this unit): (a) dayq-hold should skip «ma ma» targets for A4; (b) dfOpen on a ma ma opening late / a 2nd open never opening may be a real LIVE person-view fault → owner of jdfv.

## Notes (non-blocking)
- Row 11: when her road locks (busy buổi) the notice chip is still dropped (pre-existing kitNoticeDrop on !x) and is now not raised again when the road reopens. She keeps the person-card chip and the Hành sự card on top, so she still learns it (law 3 ok). Option for MAIN/E2 if wanted later: keep the chip while the key lives.
- m-fix-1 «held card → disabled + says …» FAILs 2 on LIVE too (pre-existing).
