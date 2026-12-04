# D-RESULT-MEASURE — post-tap result lines print the MEASURED change (worker report)

PRIORITY #1 CHECK: OD none | main none (spGot only on d-face-pace-3-r2 → LIVE dd05b9e7 + 010be7e2) | review/* none | claims none (foreman c7 brief, re-checked: no other result-measure work on origin/main or review/*; reused jstatpace spGot, extended it, no new measure helper).
KIT CHECK: text/logic only. No UI, no kit part, no CSS. The measured text keeps fmt's own `<span class="g|r">` result spans (spGotSay), so the log looks the same; only the numbers are now the landed ones.
START_CTX ~3 % (rollover at 43 %); done at ~37 %.

Branch: `review/d-result-measure` **408ee4b5** (3 commits on BASE review/d-face-pace-5 010be7e2: d14d0880, 52d0c183, 408ee4b5). D bundle 19 (010be7e2) is now on LIVE (MAIN 225 pushed ee092cd1); restacking is the lander's job.

## Cause
About 180 result lines (log / return / ev+= / card rows after the tap) printed the BAL amount (`Danh ${balSg(BAL.x)}`, `+${E.y}`, `fmt(fx)` after `apply(fx)`). The stat that really lands differs: stat-pace (spG), title shares (tham etc.), clamps at 0 / 100, trait multipliers. At Danh 95 a «Danh +8» line landed +2, at 100 it landed 0, and «tiếng xấu» losses were printed smaller than they landed.

## Fix
- **spGot extended (jstatpace, no new helper):** `spGot(k,fn,p)` as before (one stat, any code). New object form `spGot(obj,null,p)` applies obj (apply when no person is passed, ap(p,obj) when a person is passed, so the call log is byte-same) and returns `{key: landed change}`.
- **spGotSay(g,p,plain)** (one printer, because spGot only measures and cannot print): `Label affTxt(n)` pieces joined « · », with the same g/r spans fmt used. Zero pieces are dropped; if all are zero it prints «Label không đổi». Another person's text goes through lwOther (LW mark).
- **Sites:** 182 sites rewritten to measure then print `affTxt(landed)` / spGotSay. 41 were done by a rewriter (apply-then-balSg form) and the rest by hand in 5 groups (table: `dev/test/result-measure-sites.md` on the branch, 195 rows). Sủng stays on sgOf / sgStat (SG_LAND = landed). Non-stat keys in an fmt line (Bạc, Sức, items) stay on fmt through a filtered copy.
- Notable shapes:
  - jty tyCharge prints the measured sum after the reasons, with the numbers stripped.
  - j8 n2AskG takes the measured {danh, duc}.
  - jpma board: her own row only.
  - jbalcore stealFail: the actor's text with the LW mark.
  - jemoact pay() returns the measured change.
  - jne neMornCard gets the saved measured value as a 4th argument.
  - jrd_ch CHR_TH; j23 / j85 art levels.
  - j67 Khép nẻo đời: the log and the card row «Thay đổi» use the same measured text.
  - jss Lỡ dịp.
  - j8 «báo tin có thai».

## Not changed (scan WHY list, each named)
| why | n | sites |
|---|---|---|
| FACE: option text before the tap (thành / hỏng / tốn …), the face units own it | 35 | j41:36, j53:132/133/161, j54:175/189, j71:113/340/392, j8:447/514, j95 … (full list in scan output) |
| STATUS: a current value / requirement / item text, no change named | 11 | j3:236, j65:91, j70:588, jinv:280/281, jkc:616, jkitpage:92, jrash:19/68, jtsb:58 |
| HELP: rule paragraph | 1 | j20:28 |
| **HELD** (for the punishment unit) | 9 | j4:40, j8:249/399, j92:272/295/297/367, jdress:77, jshelf:304 |

HELD means the site pays through `punPlus(p,fx,f)`. The jaccw override runs f() first and may hold fx into the punishment record to pay it later, so measuring at the line would change the order. These lines keep the BAL amount and are left to the punishment unit. An agent had first split 8 of them into spGot + punPlus(p,null,f); I reverted all 8.

## Before / after
| check | base 010be7e2 | new 408ee4b5 |
|---|---|---|
| scan `python3 dev/test/result-measure-scan.py` | **FAIL 165** (RAWRES 118, FMTRES 31, IDRES 16) | **FAIL 0** |
| play probe `node dev/test/result-measure.js <root> <seeds> 120` (her printed piece == a landed change of that step, stats pushed to 0 / 3 / 50 / 95 / 100 + tham title) | seeds 1-3: 408 pieces, **131 mismatch** | seeds 1-9: 1277 pieces, **0 mismatch** |
| probe mutation m1 (spGot object form returns the BAL amount) | | 446 pieces, 25 mismatch → FAIL |
| probe mutation m2 (jpma + jty reverted) | | 467 pieces, 151 mismatch → FAIL |
| A/B `node dev/test/result-measure-ab.js rmbase rmnew 1,2,3,4,5 240` | | **PASS** 5 seeds × 240 rounds: call logs equal, save hashes 240/240, RNG counts equal, 0 page errors |
| face-pace-5 / -4 / -3 on the new build | | PASS / PASS / PASS |

**Scan mutation:** each of the 68 changed build files was reverted one at a time. The scan FAILs on **59/68**. The 9 it does not catch:
- jstatpace: the helper itself; probe m1 covers it.
- jpma, jty: probe m2 covers them.
- j53, j54, j70, jpq, jstagehere, jvisit: identifier or computed forms the lexer cannot tie to a BAL amount; the probe plays them.

**Scan rules:**
- RAWRES: a result site printing a BAL / CONST amount.
- FMTRES: fmt / fmtOf / q72Fx(X) within 1200 chars after apply / ap / ap67 / q72Ap(X). An expression-argument variant looks within 500 chars.
- IDRES (new): a stat piece printing an amount held in a name (A[0], E.x) within 400 chars after apply / ap67 / apx, with no spGot between.

The new rules catch the 3 late finds (jss:229, j8:535, j67:1753) on the pre-fix code and pass on the fix.

**A/B:** `dev/test/result-measure-ab.js` is face-pace-ab2 with one change: the save hash leaves out log text (S.logs and the `.t` of S.hrec / S.news entries; every number, id and week still counts). It checks:
- Every apply / ap / spAdd / ghenUp call with her 8 stats after it.
- Every oanAdd / affAdd that landed.
- The RNG call count.
- The save hash every round.

The first A/B run found that spGot called apply() where the base called ap(S, …). The numbers were the same, but the call log was not. spGot now calls ap() whenever a person is passed.

A/B result: PASS (new = 408ee4b5 build):
| seed | rounds | logged calls | cards answered | log equal | round hashes | RNG A / B |
|---|---|---|---|---|---|---|
| 1 | 240 | 12220 | 347 | yes | 240/240 | 92750 / 92750 |
| 2 | 240 | 11241 | 289 | yes | 240/240 | 85445 / 85445 |
| 3 | 240 | 13289 | 88 | yes | 240/240 | 153248 / 153248 |
| 4 | 240 | 10075 | 319 | yes | 240/240 | 84542 / 84542 |
| 5 | 240 | 14146 | 394 | yes | 240/240 | 107996 / 107996 |

The call shape was fixed twice to reach this:
- spGot calls ap() when a person is passed (seeds 1-4).
- jemoact kexau passes no person when the target is her, because the base used apply there (seed 5).

## Residuals (out of scope, named for the next units)
- Bạc and Sức lines: not in the brief's stat list (Sủng | Danh | Đức | Tâm cơ | Sắc | Tài).
- jecon:87/88 «Danh -sk»: the option's fx is applied before go().
- j83: NPC Sủng / maid lines.
- jrash:68: a status line with a real bug (prints a stale value); left for its owner.
- jpq: the group clause.
- j71 pz7: statTxt «Sủng 0».
- NPC result lines without the LW mark (jcardv dai_yen / ktg, «X bị lộ là kẻ vu khống»): measured through cvRun or punPlus; the probe skips a clause that names a rival and has no «ngươi».
- The HELD list above, for the punishment unit.

## Files
- build: 68 j*.js files (all text/logic).
- tests:
  - `dev/test/result-measure-scan.py` (scan)
  - `dev/test/result-measure.js` (probe)
  - `dev/test/result-measure-ab.js` (A/B)
  - `dev/test/result-measure-sites.md` (site table)
- index.html is not committed (restored).

## Handover (for a fix-round seat; worker session_01964izCm95zLJ99K2RMUv81 at ~37 %, START_CTX ~3 %)
- Branch review/d-result-measure 408ee4b5 on base 010be7e2 (D19, now LIVE). Reviewer: RV-D-48. Fix rounds go on the same branch as new commits (no force push).
- Build: `bash dev/site/build_site.sh` exits 1 (CDN index 403), but index.html is still written. Copy it into a root dir and run `git checkout -- index.html` before committing. Never commit index.html.
- Tests, run from the repo root. A root is a dir holding index.html. face-pace-3 needs the repo root with the new index.html copied in.
  - `python3 dev/test/result-measure-scan.py` (FAIL 0 expected)
  - `node dev/test/result-measure.js <root> 1,2,3 120`
  - `node dev/test/result-measure-ab.js <baseRoot> <newRoot> 1,2,3,4,5 240` (at most 2 in parallel, or chromium crashes)
  - `node dev/test/face-pace-{5,4,3}.js <root>`
- Rules learned:
  - spGot(obj,null,p) calls ap(p,obj) whenever p is passed. Where the base called apply() for her, pass no person, or the A/B call log differs.
  - punPlus sites are HELD (jaccw). Never split them.
  - Every "Thay đổi" card row after a tap must reuse the measured text, never fmt(fx).
- Site table: dev/test/result-measure-sites.md. Its punPlus-split rows are superseded (reverted).
