# BRIEF F-SAVE-SHAPE — wrong-type save values must not crash the resume (whole family)
FOREMAN F ROOT 11 child 3 session_01UV1SzkUzTUZPhxowCrm2fF, 04/12 08:30Z. Order: MAIN 225 04/12 ~07:55Z «GO (a) save-shape guard first — LIVE resume crash on 25 wrong-type S values is a live player fault; lands ALONE as a save fix (old-save test LIVE→fix + POST)».
PRIORITY #1 CHECK: OD none for wrong-type save shapes (F-ORIGIN-NULL covered null/missing only) | main LIVE ee092cd1: j6 deser + j8 saveFill()/normAll (F-ORIGIN-NULL, reuse) | review/* f-origin-null-rv22 ef5d34d3 (landed in c1d9d1bd), b-oldsave-load, flight-save* — none handles []/{}/"" shapes | claims none (this unit = new).

## Read first
START_CORE (★ 18 LAWS block first) + START_WORKER in full (handover branch claude/cung-tuong-mong-handover-hj0h8w, dev/rules/). Then: dev/handover/reports/f-origin-null.md and dev/handover/reports/review-f-origin-null-rv22.md (the scan, the 25 fails, how to reproduce).

## The fault
F-RV22 (03/12 13:34Z): 25 top-level S keys crash «Tiếp tục kiếp này» when set to [] / {} / "" (maid name kids nightLog emp staff buoi men knw rt lost tp logs …). All also fail on LIVE. Reproduce: SHAPES=1 ORIG=<origin> node dev/test/f-origin-null-scan.js (shape variants were added only in RV22's local copy — add them to the committed scan).

## Do
1. Extend dev/test/f-origin-null-scan.js (or a sibling f-save-shape-scan.js) so every top-level S key gets the variants deleted / null / [] / {} / "" / wrong number type (string digits) over all 8 origins; count fails on LIVE ee092cd1 first (expect ≥25).
2. Fix at the ONE place saves enter the game (j6 deser → j8 saveFill): a value whose TYPE differs from what start() makes is treated as missing and refilled with start()'s own default through the same functions a new life uses (saveFill / courtNew / maidStart / mkEmp). No per-reader patches (law 11 whole family). No new numbers (law 4); a whole, well-typed save must load byte-identical to LIVE (draws nothing new).
3. Proof: scan LIVE vs branch table (variants / fails per key); old-save test with saves made by LIVE (Fold 755x1000 + iPad 1180x820) all resume 3 buổi, 0 page errors; seeded A/B (dev/measure/f-onecore-3-same.js) SAME; one-core-guard/bind PASS; quickcheck (CTM_LIVE_REF=ee092cd1) old save ok + core gates.
4. Branch review/f-save-shape from origin/main ee092cd1; build with dev/site/build_site.sh; push the branch; report dev/handover/reports/f-save-shape.md (append-only commits to the handover branch: flock fetch, reset --hard, edit, `git show --stat HEAD` before push — never whole-file overwrite of shared files). Tell FOREMAN F (send_message to session_01UV1SzkUzTUZPhxowCrm2fF) «RV READY review/f-save-shape <sha>».
Never push main. No PR. Save fix ⇒ BIG review, lands ALONE.
