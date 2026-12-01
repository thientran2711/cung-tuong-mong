# B-RV-10 — THE B reviewer (child of FOREMAN B ROOT 4 c6 session_01N1tNP5Utc2aqoXs6YzmfES)
PRIORITY #1 CHECK: read HANDOVER at END of reports/b-rv-9.md (d7b1f80c) + FOREMAN_B_STATUS END; LIVE = origin/main 3edaeb16; reuse B-RV-9 tables + local coop setup. depth 7 (limit 8). START_CTX ~4 % of 1M window; roll at ~44 %, ceiling 60 %.

## REVIEW 1 — kit-face-tests-fix-2 f6ebaf10 (B-KIT-D-2 job 9: K-FACE-SETTLE + 2 stale tests; keeper 14 OK 20:12Z; B-QC-2 qc PASS on ad569de6)
KIT CHECK: inside kit hand part (jkhand kitHandLay spill test, `.opts.khand` card faces kaRows rows); no new visual part; KIT.md §101.10 K-FACE-SETTLE line in place.
Merge on LIVE 3edaeb16 = local review/kit-face-tests-fix-2-rv10 (clean, built locally).
| check | unit (built on LIVE) | LIVE 3edaeb16 |
|---|---|---|
| kit-faces-opts Fold+iPad | cases 36 FAIL 0 | (stale-test fix; EVCLD/__e68off lift per case = ton-exact-scan pattern — accepted) |
| kit-opt-kem | PASS | PASS (sgLandClr per preview — accepted, shown==applied check kept) |
| kit-face-r3 | ALL PASS, C2 0 / 0 (61 frames, 195 cards each; C2T Fold 0 / iPad 7) | — |
| **re-lay transition probe** (4-card hand settled 3 s, then `kitHandLay(g,1)`, read CSSTransitions 2 rAF later) | **4 transform transitions start on every re-lay, both devices, 4/4 runs; cards read matrix(1,0,0,1) = snapped straight, then re-fan over .18 s** | 0 transitions, cards stay fanned (4/4 runs) |
### VERDICT: FAIL (1) → B-KIT-D-2
1. K-FACE-SETTLE `.khmeas` (transform:none + transition:none !important on every `.opts.khand>button.kopt` for the sync read) is removed in `finally` with no style flush in between: the next style change sees transform none → `translateY(--kyo) rotate(--kr)` with `transition:transform .18s` restored, so EVERY kitHandLay that runs spill() on a settled hand now snaps all cards straight and re-fans them (and a lifted `.klift` card drops and re-rises; a running lift transition is cancelled). LIVE: 0 transitions. That is a visible twitch on every re-lay (stage settle, late picture, resize, kitFrameApplyLive3) — owner 24/11 «Smoothness REQUIRED», law 10 no broken look. Fix the whole family (every reader under `.khmeas` on the hand: spill() + any other sync read you add): measure the rows on the card's own box WITHOUT touching styles (e.g. offsetTop/offsetHeight chain up to the card vs the card's offsetHeight — layout boxes ignore transforms), or, if a class must stay, end it so no transition can start (drop transform override → flush → drop transition override) and prove a lift mid-flight is not cancelled. Add a test row: settled hand + lifted hand, `kitHandLay(g,1)` → 0 new CSSTransitions, transforms unchanged, Fold + iPad. Then kit-face-r3 C2 0 both devices (×3) + kit-hand + badge-hand + kit-pick.
Probe (scratch, not in git): open a 4-option `Q.push({...opts});showModal()` hand (EVCLD=1, __e68off=1), wait 3 s, `kitHandLay(g,1)`, 2×rAF, count `b.getAnimations().filter(x=>x instanceof CSSTransition)` per card.
Accepted as-is: the two stale-test changes (kit-faces-opts, kit-opt-kem).
