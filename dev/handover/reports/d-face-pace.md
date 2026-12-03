# D-FACE-PACE — report (session_01964izFMPvkb6uLVwqppmS1, 03/12)
PRIORITY #1 CHECK (foreman's + mine): OD none new | main 6d5babcd jaudit pvRel / pvOan (+ pvOanSet, aaSee), jstatpace spSee, joanpace opUp / opDn / opUpSee / opDnSee (opDnSee: 0 callers), faces with `balSg(spSee("tamco"…))` | review/* none on pvRel / pace | claims: D owns the pace work (D-BIND-FIX), this seat only.
KIT CHECK: text + logic only — no chip / row / frame / CSS / size (a 0 piece is removed from existing text; the one cap text «Tâm cơ đã tới mức, không thêm» replaces the piece in place, VANPHONG «đã tới mức, không thêm»).
START_CTX ≈ 26 % (this seat carried D-SPY-EMPTY first); finished below START+40 %; no handover needed.
Branch **review/d-face-pace @ 433153c1** on LIVE 6d5babcd (1 commit; index.html / sw.js / assets.json not committed).

## (1) Preview vs paced result — one core
Cause: the real oán rise is oanAdd → (nết) → **opUp** (incident fold within the buổi + daily cap, joanpace opStep) → spG; a liking fall is affAdd → **opDn** → spG. The previews (pvOan / pvRel / aaSee / every `spSee("oan"|"rel", n, who)` face) ran only spG — the fold / cap was peeked only for an «own» road. So after one cause in a buổi a face said «oán ta +7» while 0 landed (the Hoàng hậu «không đổi» case of D-SPY-EMPTY).
Fix:
- joanpace: `opCalc(e,s,own,P)` = THE step math; live `opStep` calls it (same arithmetic, moved), previews `opSee` / `opSeeSeq` call it on a read-only copy of the same book entry (`opEntry`). opUpSee / opDnSee are thin readers of it.
- jstatpace `spSee(k,n,who,own,noFold)`: for an oán rise / a liking fall of a known holder it runs `opSee` first (the live order), then spG. Every preview that goes through spSee / aaSee / pvOan / pvRel now gets the fold + cap — one place, whole family (100 `spSee("rel"` + all `spSee("oan"` sites with a holder).
- jaudit: pvOan no longer caps on its own (would be a double step); `own` flows aaSee → spSee. pvOanSet lands each case's chunks in a row (opSeeSeq) then spG once. aaSay: a paced 0 reads «không đổi» (as affTxt), never «+0».
- Falls of oán land whole (opUp / spG touch a rise only): jpet (×2) and jpma (×2) printed `spSee("oan", +n)` = paced as a rise → now the BAL number; j24 / jtsb same text simplified (value was negative, output unchanged). j55 (×2) printed the house head's LIKING through the oán pace — it is a direct af write → its BAL number with sign.
- Left as is (no holder known, nothing to fold): j25 / j63 / jint «thù -N → oán ngươi +N» text rewrites, jkc clan rows, jbal relOan helper, jhouse / jwhy fallbacks (only when pvOan is missing).

## (2) Zero-gain faces
`spPart(lab,k,n,who,pre)` → «<pre><lab> +N» with the real paced N, or "" when it lands 0; `spGainOr(...)` → names the cap when that piece is the face's only gain. Applied: AOUT spy / spyk / ksab / kframe / frame (j17, jecon, jaudit def spy / frame), j4 bịt miệng, j70 Dò la card (falsy wt is dropped by c6), j76 đọc sách («có khi Tâm cơ +N» or the cap), jkc3, jkcco, **jkcg «được: Tâm cơ đã tới mức, không thêm · mất: Danh -N»** (only gain → cap named), jky gain row (Danh / Thái hậu / Đức / Tâm cơ; Tâm cơ was the RAW G.tamco, now paced like apply). The generic `fmt` already hid 0 (E2-LDX-W0).

## Before / after
| check | LIVE 6d5babcd | branch |
|---|---|---|
| dev/test/face-pace-scan.py (ZERO / FALLP / MISLAB / FOLD2 / LEAK) | FAIL 26 | 0 |
| dev/test/face-pace.js (6 consorts × fresh + same-buổi oán, pvRel after 2 causes, 2 consorts × 2 liking falls, 6 faces at a Tâm cơ that paces to 0) | FAIL 20 (e.g. «oán ta +7» → 0 landed; «ghét -6» → 0; «…, Tâm cơ 0» ×5) | PASS |
| dev/test/relshow-rt.js (existing «shown == applied») | 30 oán misses | 0 oán misses (test reads «không đổi» as 0) |
| one-core-guard | — | PASS (inlineNow 2330 ≤ 2331) |
| one-core-bind | — | PASS (1768 prints, 0 mismatches) |
| tell-face · deed-duc-face | — | PASS · PASS |
| spy-empty-scan | — | 0 |
| aff-preview | FAIL 22 (j9 Cảnh báo / Nhún nhường, jagacts3, j24 apFriend) | FAIL 21, same kinds (names differ: unseeded game) — pre-existing, not this unit |
LEAK: no comment inside any template literal on a D-FACE-PACE line (scan LEAK rule, lexer-based).
Tests use an in-process node server (dev/test/lib/face-pace-page.js), never a background python server.

## Notes
- relshow-rt still FAILs on one line «ghenUp by her did not raise» on the branch (once also «ghen→oán 9»). It is not touched by this unit: ghenUp → opGhenIn → opStep, whose arithmetic is unchanged (opCalc is the same two lines). It depends on the random court (unseeded test; the Sủng gap / day cap / gUc carry). The LIVE run happened not to hit it. → for the reviewer / pace owner: seed relshow-rt.
- Not done (outside text/logic): none needed a kit part or size.
RV READY review/d-face-pace 433153c1

---
# D-FACE-PACE-2 — r2 after RV-D-45 FAIL (session_01964izC8TE1GRE9i2kZWa1S, 03/12)
PRIORITY #1 CHECK: OD none new | main LIVE c747167e (ls-remote) jaudit pvOan/pvOanSet/tatRelTxt/pvRel, jstatpace spSee, joanpace opSee*, j9 oanAdd/affAdd/msOanAdd/affSg/affTxt | review/* review/d-face-pace 433153c1 (taken over) | claims: this seat (FOREMAN D c5 order).
KIT CHECK: text + logic only — reuses aaSay / affTxt («không đổi», the result-line word) / spGainOr; 0 chip / row / frame / CSS / size hunks.
START_CTX ≈ 3 %; finished far below START + 40 %; no handover needed.
Branch **review/d-face-pace-r2 @ 6b85af61** = 433153c1 restacked clean on LIVE c747167e (7d12d44e) + 1 fix commit. index.html / sw.js not committed (D convention).
NB: this file and rv-d-45.md were deleted on the handover branch by 72f8154f (F-ORIGIN-NULL, 12:30Z, 14 files / 251 lines removed incl. CLAIMS, FOREMAN_B/C_STATUS, TAKEOVER_FOREMAN_F_ROOT11_C2, e2-end-reveal-2-rv-e2, f-onecore-6, le-4); restored here from 72f8154f^ (D's two files only; the rest is flagged to FOREMAN D).

## Fixes (each RV-D-45 item as a family)
1. **pvOanSet / Tát (item 1)** — jstatpace `spSeeRel(k,L,who,own,noFold)` = THE relation peek: the live oanAdd / affAdd-fall chain on read-only copies, cause by cause: opUp / opDn step (joanpace `opSeeEach`, per cause, on the shared day-book copy) → relMS ? msOanAdd / msAffAdd math (no stat-pace) : spG with a COPY of the holder's carry that moves on, then the live clamp / rounding. pvOanSet: chunk × nết UNROUNDED (j28 persF) → spSeeRel per case. Hoàng hậu Tát face = the real 3 tiers.
2. **Tát thiện cảm (item 2)** — tatRelTxt reads `affPreview(t,S,B.rel[sev])` per tier (the real affAdd chain: ghét fold + day cap + pace): «-15 đến -40» → «-7 đến -8» = real -7/-8/-8.
3. **relMS men / servants (item 3, law 1)** — the LIVE side is right and consistent: affAdd AND oanAdd for a man / servant go msAffAdd / msOanAdd with NO stat-pace (same rule both), and the liking preview (affPreview dry run) already matched it; only the oán preview ran spG. spSee now hands every rel / oán to spSeeRel → one path with the live relMS branch. Live gameplay numbers unchanged (A/B below).
4. **paced 0 (item 4)** — affSg (pvQuy) returns affTxt → «không đổi»; same family: balSg(spSee("rel",n,holder)) ×13 (j3:178, j7 ×12) → affTxt; j2 Kinh hồng vũ «thiện cảm ${balSg(-max opDnSee)}» → affTxt; jgift queen «quý ngươi ${balSg(affPreviewRun)}» → affTxt.
- nit: j76 → `spGainOr("Tâm cơ","tamco",…,null,"có khi ")` (spGainOr gained the `pre` arg).
- relshow-rt: «ghenUp by her did not raise» (+5 expected) → expects the ghen pace step (the test's own read of v.opg: band × opRelF, fold, day cap, then dm + v.gUc carry); fails unless > 0 and exact; `miss.slice(0,30)` removed (all misses print).
- aff-preview (test only): face / result parsers read «không đổi» as 0 (law 11, test family): LIVE FAIL 21–23 → branch FAIL 1 (the remaining «card apply({hh:-4}) chip «»» row is pre-existing on LIVE, not this unit).

## Scan (law 11) — dev/test/face-pace-scan.py, new rules ZEROREL / RAWREL / CHUNK / PATH
| build | ZERO | FALLP | MISLAB | FOLD2 | ZEROREL | RAWREL | CHUNK | PATH | total |
|---|---|---|---|---|---|---|---|---|---|
| LIVE c747167e | 16 | 6 | 2 | 2 | 16 | 1 | 1 | 2 | FAIL 46 |
| prior branch 7d12d44e (433153c1 restacked) | 0 | 0 | 0 | 0 | 16 | 1 | 2 | 2 | FAIL 21 |
| r2 6b85af61 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | PASS 0 |

## Runtime — dev/test/face-pace.js (new rows: D Tát per tier on restored state, Hoàng hậu first, fresh + after a cause; E 6 men/servants × 3 causes; F pvRel loss 1–3)
| build | A oán | A pvRel | B ghét | C zero | D Tát thiện cảm | D Tát oán | E relMS | F pvRel 0 | total |
|---|---|---|---|---|---|---|---|---|---|
| LIVE | 6 | 6 | 2 | 6 | 12 | 12 | 15 | 4 | FAIL 63 |
| prior branch | 0 | 0 | 0 | 0 | 12 | 2 | 3 | 6 | FAIL 23 |
| r2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | PASS |
Prior → r2 examples: HH Tát «thiện cảm -15 đến -40» (real -7/-8/-8) → «-7 đến -8»; Tát oán «+2 đến +8» (real 2/5/9) → ends = reals; Thị vệ cause 1 «oán ta +9» (real 10) → equal; pvRel loss 2 «thiện cảm 0, oán ta không đổi» → «thiện cảm không đổi, oán ta không đổi».
Mutation proofs (built copies): relMS branch removed in spSeeRel → face-pace FAIL 4 (E rows); relshow-rt ghen: opGhenIn call removed → FAIL («+5 landed, the ghen pace gives +1»); ghenUp +1 extra → FAIL.

## (a) LIVE gameplay byte-same — dev/test/face-pace-ab.js (new; in-process server; seeded Math.random + crypto + clock + performance.now, no earlier life, rivalsBuoi + endTurn + every queued card answered with its first open option, all in one evaluate)
A/A LIVE vs LIVE: equal (harness deterministic).
| seed | rounds | week | applied oán/rel calls | non-0 oán / rel | log equal | round save hashes | RNG count LIVE / r2 |
|---|---|---|---|---|---|---|---|
| 1 | 160 | 75 | 4138 | 662 / 2731 | yes | 160/160 | 74038 / 74038 |
| 2 | 160 | 72 | 2433 | 428 / 1665 | yes | 160/160 | 59047 / 59047 |
| 3 | 160 | 160 | 2640 | 571 / 1826 | yes | 160/160 | 89150 / 89150 |
| 4 | 160 | 74 | 2270 | 372 / 1518 | yes | 160/160 | 60978 / 60978 |
PASS: live numbers byte-same.

## Tests on r2 ×3
| test | run 1 | run 2 | run 3 |
|---|---|---|---|
| face-pace.js | PASS | PASS | PASS |
| relshow-rt.js (LIVE: FAIL, every oán miss now printed) | PASS | PASS | PASS |
| one-core-guard (inlineNow 2328 ≤ 2329) | PASS | PASS | PASS |
| one-core-bind (1764 prints, 0 mismatches) | PASS | PASS | PASS |
| tell-face | PASS | PASS | PASS |
| deed-duc-face | PASS | PASS | PASS |
| face-pace-scan.py | PASS | PASS | PASS |
Once each: d-row37 ALL PASS 18, spy-empty-scan FAIL 0, one-core-text / -khac / -text-rule PASS, relshow-scan PASS, aff-preview FAIL 1 (pre-existing hh chip; LIVE 21–23).
LEAK: 0 comments inside template literals on D-FACE-PACE(-2) lines (scan). No background python server used.
RV READY review/d-face-pace-r2 6b85af61
