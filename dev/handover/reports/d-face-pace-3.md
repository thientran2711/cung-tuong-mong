# D-FACE-PACE-3 — report (session_01964izC8TE1GRE9i2kZWa1S, 03/12)
PRIORITY #1 CHECK: OD none new | main LIVE a98f9b96 (ls-remote) jstatpace spSee / spPart / spGainOr, j1 fmt / sgStat / sgRange, j9 affTxt / affSg, jaudit aaSay / pvOanAny / pvQuyAny | review/* none on these items | claims: this seat (FOREMAN D c5 order). Sources: reports/d-bind-fix.md finding 3, rv-d-45 observations (j7 typed 25 / 40, «0 đến +4»).
KIT CHECK: text + logic only — reuses sgStat (Sủng printer), affTxt («không đổi»), spSee; 0 chip / row / frame / CSS / size hunks.
START_CTX ≈ 3 % (this seat carried D-FACE-PACE-2 first, ≈ 28 % at the start of this unit); finished below the roll line (43 %).
Branch **review/d-face-pace-3 @ 1da3249b** on LIVE a98f9b96 (1 commit; index.html / sw.js not committed).

## (1) String-face pace gap — her stat piece typed in a face
Cause: a face that types «Danh ${balSg(BAL…)}» prints the raw amount; the tap runs apply(), which paces a rise (spG, rank ceiling, band, carry), runs the Sủng pace, and clamps her stat to 0..100. fx-objects were already right (j1 fmt).
Fix: jstatpace `spPiece(lab,k,n)` = the j1 fmt rule for one piece: Sủng → sgStat / sgReal (the Sủng pace before the tap, what landed after it); a paced rise → spSee; a fall of an unsigned stat whole; then the apply clamp 0..100; 0 → «${lab} không đổi».
Scope (law 11): a lexer scan of every «Sủng|Danh|Đức|Tâm cơ|Sắc|Tài ${balSg(…)}» (426 sites), classified by the template that opens it: card face (x: / w: / wt / G…( / accX / pbtn / <small> / aoLz / ()=> …) vs result line (log / return / += …). **197 face sites in 42 files → spPiece** (both signs: a fall prints the same as before except where the clamp bites).
Not changed (listed for the owners):
- result lines after the tap (≈ 50 rises: j3:170/235, j4:25/43/54/90, j51:66/75, j71:104/377, j92:358/432, j97:237 …) — they print the BAL amount after apply; the honest number there is the measured change (Sủng already does it through SG_LAND); a separate unit (measure before/after), not a face.
- NPC stat pieces («Danh nàng ${…}», lwOf(X.A.o, …), «Tài năng của con») — paced on that NPC by ap(p), not on her.
- help pages j85:28 / j85:180 (rule tables list base amounts) and j55:120 (monthly news line) — PACE_ALLOW in the scan, with reasons.
- j4:109 adds danhGo + heirDanh in two applies; the face paces their sum once (±1 possible at a ceiling edge).
- fmt (fx-objects) does not clamp a fall at 0 (Sủng 8 «Sủng -10» lands -8) — same family, in j1 fmt; not touched here (fmt feeds every card; separate small unit).

## (2) j7 typed relation amounts → BAL (law 4)
`BAL.eff.j7.rel = {pact:25, pardon:40, frameTell:25, frameHelp:20, quarrelStop:5, quarrelSide:15, muskWarn:30, bribeTell:20, bribeGhen:10}` (jbaleff). Rule (spAdd / ghenUp) and text (spSee face, «ghen +N») read the same key: «Kết minh», «Xin Hoàng thượng ân xá», rvframe «Báo cho» / «Giúp một tay», rvquarrel «Đứng ra can ngăn» / «Đứng về phía», rvmusk «Cảnh báo», rvbribe «Mách» (+ ghen). Values unchanged (A/B below).
Note: rvbribe «ghen +N» is the raw amount; ghenUp paces it (opGhenIn); there is no ghen preview helper yet → finding for the pace owner.

## (3) Range with a 0 end
VANPHONG has no range rule; its 0 word is «không đổi (gì)». One helper j9 `rgSay(a,b)`: «a đến b», a 0 end → «không đổi» («không đổi đến +4»). Used by aaSay, affSg, j1 sgRange, jtc (×2), jexam («người không đổi, người +N» → the same form), pvOanAny / pvQuyAny (were «+0 đến +3» possible).

## Scan — dev/test/face-pace-scan.py (+ PACEGAP, RANGE0)
| build | PACEGAP | RANGE0 | other rules | total |
|---|---|---|---|---|
| LIVE a98f9b96 | 189 | 5 | 0 | FAIL 194 |
| branch 1da3249b | 0 | 0 | 0 | PASS 0 |

## Runtime — dev/test/face-pace-3.js
(A) every distinct BAL amount printed by a converted face (162 on the branch; the same faces as LIVE prints them, 324 raw prints) × 3 states (fresh, half-way to the pace ceiling, at the ceiling): face number == the change apply() lands (whole save restored after each probe). (B) ranges: no «0 đến» / «đến 0» / «+0»; aaSay(0..4) = «thiện cảm không đổi đến +4». (C) j7 reads BAL.eff.j7.rel, no typed amounts left.
| build | A fresh | A half | A ceiling | B range | C j7 | total |
|---|---|---|---|---|---|---|
| LIVE | 17 | 21 | 26 | 2 | 2 | FAIL 68 |
| branch | 0 | 0 | 0 | 0 | 0 | PASS |
LIVE examples: «Danh +3» at Danh 50 lands 0 (pace ceiling); «Đức +2» at 100 lands 0; «Sủng -10» at Sủng 8 lands -8; «Danh -15» at Danh 14 lands -14.
Mutation proofs (built copies): spPiece → raw balSg: face-pace-3 FAIL 33 (A rows); rgSay ends → balSg: FAIL 4 (B rows).

## Live gameplay byte-same — dev/test/face-pace-ab.js, LIVE a98f9b96 vs branch
| seed | rounds | week | applied oán/rel calls | non-0 oán / rel | log equal | round hashes equal | RNG count A / B |
|---|---|---|---|---|---|---|---|
| 1 | 160 | 75 | 4138 | 662 / 2731 | yes | 160/160 | 74038 / 74038 |
| 2 | 160 | 72 | 2433 | 428 / 1665 | yes | 160/160 | 59047 / 59047 |
| 3 | 160 | 160 | 2640 | 571 / 1826 | yes | 160/160 | 89150 / 89150 |
| 4 | 160 | 74 | 2270 | 372 / 1518 | yes | 160/160 | 60978 / 60978 |
PASS: live numbers byte-same
(BAL.eff.j7.rel keeps every value → no row moves; whole-save hash each round.)

## Tests on branch ×3
| test | run 1 | run 2 | run 3 |
|---|---|---|---|
| face-pace-3.js | PASS | PASS | PASS |
| face-pace.js | PASS | PASS | PASS |
| relshow-rt.js | PASS | PASS | PASS |
| one-core-guard | PASS | PASS | PASS |
| one-core-bind | PASS | PASS | PASS |
| tell-face | PASS | PASS | PASS |
| deed-duc-face | PASS | PASS | PASS |
| face-pace-scan.py | PASS | PASS | PASS |
Once: one-core-text PASS; aff-preview FAIL 1 (pre-existing «card apply({hh:-4}) chip «»», same on LIVE).
d-row37 C4 («walks her out … at home») flakes on BOTH builds (LIVE 1 of 11 runs, branch 4 of 8 in this box): the test waits a fixed 80 ms after the tap; render time LIVE 63 ms vs branch 59 ms (median of 12) → timing flake, not this unit; for the test owner (wait on the place change, not a fixed 80 ms).
LEAK: 0 comments inside template literals on D-FACE-PACE lines. No background python server.
RV READY review/d-face-pace-3 1da3249b
