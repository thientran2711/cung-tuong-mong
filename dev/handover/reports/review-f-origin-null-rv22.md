# F-RV22 review — F-ORIGIN-NULL (RV READY review/f-origin-null 9b68e039)

PRIORITY #1 CHECK: OD save/old-save repair (FLIGHT B load-time repair precedent) | main LIVE 6d5babcd (no origin-null repair) | review/* review/f-origin-null 934b15ac/9b68e039 (F-ONECORE-6) | claims F-ONECORE-6 builder, F-RV22 reviewer.
KIT CHECK: no UI part touched (save path only); quickcheck kit-std-scan total 0 (baseline 28).

Verdict: RV PASS ef5d34d3 (review/f-origin-null-rv22 = 9b68e039 + 2 reviewer fixes; origin/main 6d5babcd is its ancestor; lands ALONE).
9b68e039 as pushed would FAIL on two points, both fixed on the rv22 branch:

1. Law 6 (real people) + A/B: saveFill drew a close maid for a thôn nữ at home. On the cnv home road S.maid=null is canon
   (jroad8 noHomeMaid, MAIN 150). A LIVE-made cnv-at-home save loaded on 9b68e039 drew a phantom maid at load (nmNew name kept
   in S.nmReg, RNG shifted -> S.shop and the Emperor's month picture differ vs LIVE; render's dropMaid then nulls her again).
   Fix a870c3a7: maid filled only when !noHomeMaid().
2. Law 11 (whole family): S.logs missing/null still crashed the resume (log() unshift via rtCards on the tt road). The worker's
   scan plays one random life, so a road-only reader hid. Fix ef5d34d3: saveFill fills S.logs=[]; f-origin-null-scan.js takes
   ORIG=<origin> to scan once per origin.

Checks (on the final build, rebuilt from source; worker's index.html matched its own source except the build line):
- (1) saveFill writes only on ==null; a whole save gets nothing new. Seeded A/B (LCG seed before deser; masked sp13 e68 nrl colLid
  rkT0 nfX + 13-digit clocks; S, R and the next RNG draw compared) LIVE vs final: normal save SAME, NaN-rank save SAME,
  cnv-at-home (maid null) SAME — Fold 755x1000 + iPad 1180x820. (9b68e039: cnv-at-home DIFF shop/emp/nmReg, RNG drift.)
- (2) Family scan, null + deleted, every top-level S key + d.ok + unknown ok, one life per origin (tt dtq muoi cn nc td ch thd):
  0 fails / 3,890 variants (LIVE same scan: 18 fails over ok maid name kids turn emp st logs court). Extra shapes []/{}/"":
  25 wrong-type fails remain, ALL also fail on LIVE (pre-existing; JSON of a real save cannot give them — NaN/undefined
  become null/missing, covered). Parking-lot item, not this unit.
- (4) dev/test/f-origin-null-oldsave.js LIVE vs final: 15/15 (Fold + iPad; whole save title row + loaded state = LIVE; unknown
  ok and missing ok+court+kids+maid+emp resume 3 buổi, 0 page errors, saved with origin tt).
- (5) one-core-guard PASS (2330/2331) · one-core-bind PASS (0 mismatches) · quickcheck gates G1-G4 all PASS incl.
  G4 50-coop-one-world PASS, button-crawl, q-softlock, kit-std 0 · quickcheck.js PASS (open 2662 ms, LIVE old save loads +
  plays a buổi, perf median new/live render 312/281 tab 519/592 buổi 2131/2057 tasks>200 57/55). A first run on a busy box
  failed perf ceilings where LIVE itself was over (live max 6185 > 5000); idle rerun PASS.
- Title probe (tip a) not needed: no name moved before jbal.js in this unit.
Laws touched: 6 (no duplicate/phantom person; Emperor/court/maid built only when missing and allowed) · 11 (whole family per origin) · 4 n/a (no numbers).
