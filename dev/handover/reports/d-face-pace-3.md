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

---
# D-FACE-PACE-4 — RV-D-46 fixes → review/d-face-pace-3-r2 @ cc4ae454 (session_01964izDo6CNUd9SdhZ1qdA4, 03/12)
PRIORITY #1 CHECK: OD none new | main LIVE a98f9b96 (ls-remote) jstatpace spPiece / spSee, jbal BAL.tbl.STATBD (the ONE stat-bounds table, j65 + jlogsync read it — reused, no new table), j17 aoLz, jlogsync lwReal | review/* review/d-face-pace-3 1da3249b (taken over) | claims: this seat (FOREMAN D c5 order).
KIT CHECK: text + logic only — reuses spPiece / affTxt / balSg / aoLz; 0 chip / row / frame / CSS / size hunks (markup tokens on changed lines 53 = 53; 0 comments inside template literals over 129 added lines).
START_CTX ≈ 3 %; finished ≈ 25 % (roll line 43 %). Branch = 1da3249b + 2 commits on LIVE a98f9b96 (index.html / sw.js not committed).

## Item 1 — NPC pieces (law 1 + 3): one helper, the target's own rule
`jstatpace spPieceOf(p,lab,k,n)`: p === her → spPiece; p a person → p's own spG peek (as ap(p) runs it, no carry written) + p's stat range; p unknown (no card target) → the raw amount, as LIVE. Measured fact: every NPC write stays in 0..100 (ap, fall cl(…), Math.max(0,…)) — LIVE's raw «Danh -10» at an NPC Danh 3 was also wrong (lands -3).
Sites (the 6 + the same family found by the who-check): j17 AOUT.kframe, j55 danhDadCut (target = the only evidence holder, else raw), jmaidacc (m = the accused MASTER, fall), jtsb danhGo_3, jkcg witFoe, j92 AOUT.giahoa, j17 / jaudit framedSung (nàng's Sủng), jdress AOUT.xx (ducT / danhT), jty AOUT.tyrob, jlost thief (unknown → raw), jstip stipSup (raw), person-generic cards: jagacts3 (p), j14 (p ×2), jrcv sab (t Đức, p Danh), jrcv ally / no-roads ×9 (t), jrcv RCVJ judge ×4 (q). 32 spPieceOf calls.
Range: spPiece / spPieceOf read `BAL.tbl.STATBD` (added the 0..100 stats by name; j65 / jlogsync defaulted to [0,100] for them → no behaviour change) — nit «re-typed 0..100» closed.

## Item 2 — RESULT lines: MEASURED, all four (consistent choice)
`jstatpace spGot(k,fn)` = her stat before / after the apply; the line prints `Danh ${affTxt(d)}`: j3:188 (loveletter hỏng), j55:61 (tdAsk), j92:447 («Tự thú» card), jgift:262 (kmEmpRun win). Sủng in those lines unchanged (sgStat / SG_LAND already measures).

## Item 3 — law 11, the whole family
- typed-sign «Lab +${…}» / «Lab -${…}» / «Lab −${…}» and the bare BAL-delta form «Lab ${b.x}» in faces (x: / g: / c: / duoc / risk / <small> / get x(){return …}, nested templates read through their outer opener): **118 more face pieces converted** (j7:60, j85:188, jtabs:40, j83:199, jecon:148, jinv:140, jact:184, j8:532/534, j10:141/218/220, j15:83 ×3, j24:94, j13:70, jcycle:250, jdress:105, jfamg, jemoact, jworld / jworld2 (31), jroute, jsrvroad, jty, jveil, jwdinv, jration, jreign, j30:29, j8:191 …). 279 spPiece calls now.
- **New regression found and fixed (not in RV-D-46):** 14 pieces were built ONCE at load (static `AOUT.vp/giahoa/xx=[…]` arrays, `A("spyk"/"petsteal",{x:`…`})`, AOUT.spyk second item) → the face showed the state of the game's first second forever (e.g. «Đức không đổi» frozen). LIVE had 0 such calls (acorn check). Now lazy: aoLz(()=>…) / `get x(){return …}`.
- Not converted, each named in PACE_ALLOW with its reason: result cards (jdh2:85/101, jnroadhp, jstory:137, jtruth:122, jty:117, jvisit:88, jact2:61 → the «measure after» unit), status rows (j70:643, jface, jfcond, jrash, jinv:147 worn-item bonus), rule / help text (jlux:147, jty:43, jbalcore:121/125/126 load-time text rewrites, j85:173), kit sample page (jkitpage, jopic), goals (j67:1734, jroute:180), recurring «mỗi tháng» (jroute:202, jpma:419), rival-only lines with no target (jtwoway:118, jemoact:361).
- Nit: `bribeGhen` → `BAL.eff.j7.ghen.bribeTell` (value 10 unchanged).

## Scan — dev/test/face-pace-scan.py (new: PACEGAP typed-sign / bare / nested / getter faces, NPCPIECE, PIECERES, LOADTIME)
| build | PACEGAP | NPCPIECE | PIECERES | LOADTIME | RANGE0 | total |
|---|---|---|---|---|---|---|
| LIVE a98f9b96 | 305 | 0 | 0 | 0 | 5 | FAIL 310 |
| review/d-face-pace-3 1da3249b | 118 | 15 | 4 | 3 | 0 | FAIL 140 |
| review/d-face-pace-3-r2 cc4ae454 | 0 | 0 | 0 | 0 | 0 | PASS 0 |
Scan mutation (scratch copy, one per rule: a typed piece put back, kcg back to spPiece, j3 result re-preview, AOUT.vp static) → FAIL 4 (PACEGAP / NPCPIECE / PIECERES / LOADTIME, one each).

## Runtime — dev/test/face-pace-4.js (new)
(A) 11 NPC rule families (ap / punPlus / fall / Math.max) + the accused master's fall, NPC stat 0,1,3,5,20,60,95,100: face == change the real rule lands; AOUT texts read through the real card target carry that piece; spPieceOf(S) == spPiece. (B) the 4 result lines driven through the REAL go() (roll forced), her Danh 0,3,50,95,100: printed == measured.
| build | rows | result |
|---|---|---|
| LIVE a98f9b96 | 116 | FAIL 44 (e.g. kframe «Danh -10» at NPC Danh 3 lands -3; j55 tdAsk «Danh +4» at Danh 95 lands +1) |
| r2 | 119 | PASS ×3 |
| mutation M1 spPieceOf → her spPiece | | FAIL 47 |
| mutation M2 spGot → 0 | | FAIL 14 (B rows) |

## Tests on r2 ×3 (all PASS)
face-pace-4, face-pace-3, face-pace, one-core-guard, one-core-bind, relshow-rt, tell-face, deed-duc-face, face-pace-scan (FAIL 0) — run 1 / 2 / 3 all PASS.

## Live gameplay byte-same — dev/test/face-pace-ab2.js (RV-D-46 style: faces forced every round, separate seeded picker, every apply / ap / spAdd / ghenUp + oán / thiện cảm logged, save hash + RNG count per round), LIVE vs r2
| seed | rounds | week | logged calls | cards answered | faces forced | log equal | round hashes | RNG A / B | errors |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 300 | 137 | 14889 | 431 | 230070 | yes | 300/300 | 112683 / 112683 | 0/0 |
| 2 | 300 | 131 | 13469 | 361 | 214937 | yes | 300/300 | 104547 / 104547 | 0/0 |
| 3 | 246 (life ended, both) | 246 | 13470 | 82 | 196966 | yes | 246/246 | 153190 / 153190 | 0/0 |
| 4 | 300 | 135 | 13181 | 376 | 219121 | yes | 300/300 | 109471 / 109471 | 0/0 |
| 5 | 300 | 138 | 16552 | 494 | 235146 | yes | 300/300 | 131878 / 131878 | 0/0 |
PASS byte-same, 1446 rounds. No background python server; CDN step of build_site refused by the proxy (environment, as RV-D-46).
Left for later units: the ~50 raw result lines (measure-after unit), «ghen +N» preview (pace owner), NPC typed pieces whose target the text does not know.
RV READY review/d-face-pace-3-r2 cc4ae454
