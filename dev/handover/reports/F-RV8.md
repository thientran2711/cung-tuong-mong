# F-RV8 review — review/f-khost3 (F-KHOST3: stripped live frame + ghost dialog, play-stopper class)
PRIORITY #1 CHECK: OD none new (play-stopper class «hộp ma» / no-way-out, flight notes) | main jksize kszLiveReset3 + jk4 KIT 32.5d (reused/extended, no rebuild) | review/f-khost3 67528194 (= 9d898826 + report-only commit), review/flight2-s22 cce1a13a dumps s22r/s22t/s22m | claims F-RV8 (Foreman F ROOT 10 c2).
KIT CHECK: reuses kpanel / #modal .dlg / live v3 frame (kitFrameLive3) / KIT 32.5d guard; no new chip/row/frame/button/CSS (checklist dev/kit/KIT_CHECKLIST.md: nothing touched). kit-std-scan REPORT_ONLY Fold+iPad: LIVE 482f9c25 = FAIL 16 (X06 12, X08 4) = fix identical, every rule count equal.
START_CTX ~5 %. Parent: session_01UV1Szi6QMDeHTZentnhFtN.

## VERDICT: PASS 63dbf936 — ★ LAND READY review/f-khost3-rv 63dbf936 (FF of LIVE 482f9c25). Play-stopper class → lands ALONE.
Branch = review/f-khost3 67528194 + merge LIVE 46c4d082 (a0c4cb2d, built rebuilt) + merge LIVE 482f9c25 (f719a854, built rebuilt) + build line commits. Delta vs LIVE = exactly the worker's 9 files (jksize, jk4, jbal2, ksz-keep-scan.js, KIT.md, KIT_REQUESTS.md, report, index.html, sw.js). No reviewer code change.

## Checks
| check | LIVE | fix | note |
|---|---|---|---|
| ksz-keep-scan MUTATE, save s22r xu-tri, 452x1158h / 755x1000 / 1180x820 | FAIL 60 (H 7/7, W 7/7, T 6/6 stripped; 6/6 not tappable, per size) | PASS 0 | run myself on LIVE 46c4d082 vs fix a0c4cb2d |
| pixel R path (KSK_SHOT), 3 sizes × 7 frames | — | dialog pixel-identical | only diffs BEHIND the dialog: rail badge (755: 25,175–49,199), stage figure sway / name behind (1180: 92,696–156,739), 452 ≤31 px; looked at the shots |
| 6 save replays, khrv real touch, cover 452h + Fold 755 + iPad 1180 (bat-mach, dong-chi, thanh-tho, tin-cho, xu-tri, nohit-5) | every option reachable 3/3 or 4/4, errs 0 | identical | «option picked → life moves on» FAIL identically on LIVE and fix for the 5 talk-stage saves (khrv taps once; a stage hand needs pick + confirm) — harness limit, not this branch; nohit-5 moves on both |
| old save loads | — | ok (quickcheck old step, 2 runs) | |
| khost-reach (real CDP touch 452 + 412) | 2 FAIL (3e) stripped talk-stage hand 3/4 | 1 FAIL same (3e) at 412 | PRE-EXISTING on LIVE 482f9c25 → for Foreman B (not blocking) |
| kpanel-reach direct 1180 + 755 | PASS | PASS | |
| quickcheck run 1 (--runs 4) | | FAIL perf only: one day-life run 89 tasks>200 > ceiling 72; medians tasks 58/44, worst 3191/2163 | CORE GATES PASS, old save ok |
| quickcheck.js run 2 (6+6 interleaved, same box, alone) | tasks [60,51,28,70,35,41] | tasks [39,44,40,30,59,35] | QUICKCHECK PASS: render 323/337, tab 614/565, buổi 2496/2695, tasks>200 40/51, worst 4006/3933 → run-1 spike = box noise (LIVE alone spans 28–70) |
| long real life (s22 #3, flight2-s22u, host cover 452, 305 buổi on 9d898826) | baseline 5/602 no-way-out | no-way-out 0, stuck 0, net KIT_GHOST ≤1 | KIT_GHOST_R ≈0.8/buổi, TAP 12/150 buổi |

## Laws touched
- 3: no option/result change. 4: ghostMs read from BAL.kitReach (kitReachBal fallback = same pattern as animMs). 9: pure-fix exception per Foreman ruling — pixel-equal at Fold 755x1000, iPad 1180x820, cover 452x1158 + kit-std-scan = LIVE + FYI line in KIT_REQUESTS.md present → OK. 11: family = every live v3 frame dialog × paths R/H/W/G/T × 3 sizes (old-layout world cards are not live v3 frames; covered by kpanel-reach). 12: Fold + iPad first. 7/VANPHONG: no player text.

## Notes for Foreman (not blocking)
1. Render-hook repaints fire INSIDE closeModal (onClose → render → showModal, then closeModal's own showModal): a double paint on those cards (probe saw it on the life's first cards). No measurable perf cost (A/B run 2) — if a later perf hunt wants it, skip the hook while closeModal/chooseM is on the stack and check once at their end.
2. KSZ_KEEP jumping 2→33→61 in s22u b250–300: KEEP only puts back classes/vars of the SAME Q[0] card when #mb was not rebuilt (no paint) — more holds late in the life, not a perf path.
3. A tap on a ghost is swallowed (≈1 per 12 buổi in s22u): the player's tap does nothing once, then the real card appears — accepted trade vs acting on another card.
4. khost-reach (3e) 3/4 pre-existing on LIVE → Foreman B.
Shots: scratch only (/home/user/wt/rv8-out), none on CDN, none in git; deleted with this verdict.
