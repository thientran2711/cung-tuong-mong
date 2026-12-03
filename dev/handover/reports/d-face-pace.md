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
