# RV-D-42 — PASS review/d-wcw d5617abc
PRIORITY #1 CHECK: OD L2677 + MAIN 213 WORD-CLEAR + MAIN 221 RULING 02/12 19:55Z | main dev/test/word-clear-wit.js | review/d-wcw d5617abc | claims D-N6-ROWS.
1. FF: LIVE origin/main = 3046dde8 is ancestor of d5617abc; diff = dev/test/word-clear-wit.js only (+8 −4); 0 lines in dev/build; no case removed (4 assertions replaced in place); every non-witness assertion unchanged.
2. Law 4: Đức numbers read via covDeedSee("wthreat"/"wkill") (game BAL reader), asserted >0; none typed.
3. nhẹ/nặng: Đức exact in Tốn (`…, Đức 2` / `…, Đức 8`) and `!/mất[^;]*Đức/` in Ghi chú; vừa (wbribe) still requires «mất … Đức».
4. Runs (branch build): Fold 755x1000 35/35 PASS; iPad 1180x820 35/35 PASS. LIVE test (origin/main version) on same build: 31/35 FAIL (the 4 witness cases) as reported.
5. Own mutation (scratch jcover.js l.155 drop «tốn: Đức» from nhẹ row, iPad): branch test 34/35 FAIL «face Tốn nhẹ exact…». (A first mutation of covWitTon only touches the pill, not the row text → no effect; noted, not a test gap.) Scratch reverted, git clean.
KIT CHECK: test-only, no UI change. Verdict PASS.
