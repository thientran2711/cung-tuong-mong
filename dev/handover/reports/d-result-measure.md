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

## Round 2 (fix round for RV-D-48)
D-RESULT-MEASURE-2 = session_01964izEoX2JTRumVHsoQZHp, START_CTX ~5 % (get_session used_tokens read 0; own estimate ~45k of 1M). Rollover at 45 %.

PRIORITY #1 CHECK: OD law 3 (the result names exactly what changed) + law 11 (whole group) | main ee092cd1 (spGot exists, jstatpace) | review/* review/d-result-measure 408ee4b5 (this unit, round 1) | claims D-RESULT-MEASURE session_01964izCm95zLJ99K2RMUv81 (author, out of context; this seat takes the fix round). Read: this report (incl. HANDOVER) + reports/rv-d-48.md.
KIT CHECK: text/logic only. No UI, no kit part, no CSS. Reused spGot / spGotSay / affTxt / affGot / rgSay / lwOf. One tiny reader added next to spGot (jstatpace `SP_FXGOT` + `spFxGot`, see F2b), no new printer.

Branch: `review/d-result-measure` **a5a85740** (3 commits on 408ee4b5: d7a0e9e7, 1d887028, a5a85740). Base for A/B: 010be7e2 (D19 = LIVE content).

### What changed (RV-D-48 FAIL list)
| item | before (408ee4b5) | after |
|---|---|---|
| F1 jty tyRob (log + the info card face) | `Danh -${T.robDanh+T.robWalk}` raw | `spGot({danh:…})` → `Danh ${affTxt(gRb.danh)}`; card: «(Danh −n đã mất trên đường)» or «(Danh không đổi)» |
| F2a scan: compound amount | RAW was a fullmatch | RAW = any `BAL.` / `CONST.key` piece in the amount (`-${T.a+T.b}` caught) |
| F2b scan: lowercase local amount | only apply/ap67/apx + UPPER names | **LOCRES**: `-${sk}`, `-${d}` within 400 chars after a write (apply / ap / stfAp / relAdd / affAdd / loyAdd / kmSee / `.loyal=` …) with no measure between. **FXRES**: a go() line printing the local amount of its own option fx (jecon `fx:{danh:-sk}`, applied by the runner before go) |
| F2c scan: qualified labels | 6 bare labels | labels + Sức, Thái hậu, Hoàng hậu, thiện cảm / Thiện cảm, Thân, thù, Mẫu tử, lòng cung nhân, with ≤3 qualifier words («Tài con», «Thái hậu thiện cảm», «Thái hậu quý ngươi», «Danh nàng», «thiện cảm ${name}»); `add(\`…\`)` is a result opener (jemoact) |
| F2d scan: concatenation | none | **CATRES** `"Sủng +"+x` |
| F2 extra | — | **PREVRES**: a result piece printed through the pre-tap preview `spSee` / `spSeeSay` (j24 tha / thưởng ×3, jagknow tell-fear) |
| F2 jecon:87/88 | raw `Danh +${x.dg}` / `Danh -${sk}` | the runners (j3 chooseM, jptime, jsummon) call `spGot(c.fx)` in place of `apply(c.fx)` (the same apply call) and keep `SP_FXGOT={fx,got}`; jecon go() prints `affTxt(spFxGot(fCut,"danh") ?? -sk)` (the fallback only when go() is called without a runner) |
| F3a j4:54 | `Thái hậu ${balSg(BAL…thMonth)}` | `Thái hậu ${affTxt(gRm9.th)}` |
| F3b jemoact quở (her) | `apply({th:-th})` … `−${th}` | `spGot({th:-th})` → `affTxt` |
| F3c j83 wkGive / dâng Thái hậu | NPC `"Sủng +"+ev.fx.sung`; her th / hh / suc on fmt | one landed map r6g for her or the NPC giver (keys + th / hh / suc); NPC piece = `spGotSay({sung},a,true)` (LW mark); j83 maid gift «Thiện cảm X +n» measured on a.maid.loyal |
| F4 Thái hậu / Hoàng hậu | jtrong:120, jinv:324, j55:131 (her + NPC; Hoàng hậu via affGot), j72:472/481 (NPC), j8:358, jexam:127, jend14:37 (half), jlux:164/167 (half), jdis:74 (NPC Sủng / Thái hậu; relation now measured on the pair it moves r→a, was r→S) | all `spGot` / `affGot` → `affTxt` |
| F4 Sức | j14:64, j22:48, j30:28, j42:273/370/407/445 (stfAp via spGot fn form), j8:195/196/212, jbal2:129, jface:227, jlooks:122, jmort:159, jpetcare:198, jpoison:64/66/67, jrcp:153/167, jweather:62/63, j72:374/496/503, j70:325, jcover:109 | all measured (her `apply` stays apply, an NPC's `ap` stays ap) |
| F4 servant / maid thiện cảm | j24:86/87/88, j78:118 (jwhy passes the landed value), jaudit:58 (envy of the others: `rgSay` min…max) / 59, jcmaid:121, jmline:99, jpromsv:34, jwhy:67, j8:507 (n2AskG, Xin ân), j14:54, j72:405/411×2, jemoact mang / đánh / soát / thưởng / mcai / mruou / mhoi / s / m / gian / đắc ý (11 sites), jemoact NPC calm-down cost (ap + maid, eaNpcWeek), jagknow:399, jfeel:267, jpoison:102, jptime:462, jstip:153, jseason:56 | `spGot("loyal",fn,s)` → `affTxt`; groups → `rgSay(min,max)` of the landed values; an empty staff prints no clause |
| F4 Thân / thù | jlost:264/267/269, j77:180 (quý + Danh) | `affGot(S,h,…)` → `affTxt` |
| F4 child | jkidlife:41 (Mẫu tử + Tài con), jkidlife:36/62 (Mẫu tử, groups), j54:157 go (Mẫu tử ×2), j25:60/61, jact:82 (Sức khỏe con), j68f:59, j68g:54/55/56 (Tài năng của con), j8 n2AskG kid fondness | measured; where kmSee would make the first-sight draw (kmHM, one R()), it is called first at the same point (same draw, same order) so the base value exists before the measure |
| F4 NPC Danh | jmoment:154, jworld2:172, jpma:69 (what the winner really took) / 96 | measured |
| evidence (same line) | jpoison:75 «Hoàng hậu nắm thêm N chứng cứ» | the pieces evA really added (deed cap) |
| spGot maid key (RV note) | spGot read `S.maid` (an object → 0) | `maid` reads `p.maid.loyal` |

Left as is (scan ALLOW with the written reason, or named):
- **HELD (unchanged, reviewer: fair):** the 9 punPlus sites (j4:40, j8:249/399, j92:272/295/297/367, jdress:77, jshelf:304) — punishment unit.
- ALLOW FACE (pre-tap option / kèm / hỏng text): j13:45, j15:51/57, j2:265, j71:340/392, jbancung:87, jcover:178, jgift:242/243, jkcco:157/159/160, jpromsv:31/32, jsrvroad:109, jvisit:70.
- ALLOW STATUS / requirement / item text / kit demo: jaudit:134 (word band), jgiftreal:42, jinv:280, jkitpage:95/118, jpetcare:33, jpoison:164, jpq:139, jstip:54/72, jtc:28, jtut:333, jrcp:257, jtds:88.
- ALLOW WORD (no number): jemoact:459 `QUO_W`, jnet:128/129.
- ALLOW MEASURED «a → b»: jpdist:54, jpregroads:42.
- ALLOW DEAD FALLBACK: jpromob:100 (`"Sủng −"+…` only if sgStat is missing).
- Fallbacks kept (measure absent only for an old save / a card rebuilt without it): jemoact:524 `−${F.danh}`, jne:228/231, j78:118 (`gMl` missing), jecon (`??`), j8 n2AskG (`M` missing).
- Not in this family (named for later units): j76 «Ngủ một đêm: Sức +g» is computed from real before / mid values (+ the rest step) — not checked per call; Bạc lines; oán / ghen lines.

### Before / after
| check | 408ee4b5 (r1) | a5a85740 (r2) |
|---|---|---|
| R2 scan `python3 dev/test/result-measure-scan.py` | **FAIL 93** (base 010be7e2: FAIL 270 = RAWRES 200, FMTRES 31, IDRES 16, LOCRES 15, PREVRES 4, CATRES 4, FXRES 1) | **FAIL 0** |
| scan mutation: jty, jtrong, j83 reverted to 408ee4b5 | | **FAIL 3, exit 1** (RAWRES jty:115, LOCRES jtrong:120, CATRES j83:102) |
| probe `node dev/test/result-measure.js <root> 1,2,3 120` (R2 wide family: her + NPC + servants + children, levels 0/3/50/95/100, Sức ≥10, Thái hậu −100…100) | base 010be7e2 seeds 1-2: 441 pieces, **109 mismatch** (wide families loyal 1, th 3) | seeds 1-3: 416 pieces, **0 mismatch**, PASS (wide family: thiện cảm 53, Thái hậu 25, Sức 15, Hoàng hậu 3, NPC Sủng 1; all 0) |
| A/B `node dev/test/result-measure-ab.js rmbase rmnew 1,2,3,4,5 240` vs 010be7e2 | | **PASS** 5 seeds × 240: call logs equal, round hashes 240/240 each, RNG 92750/92750, 85445/85445, 153248/153248, 84542/84542, 107996/107996, 0 page errors |
| face-pace-5 / -4 / -3, relshow-rt, tell-face | | face-pace-5 PASS (1708 rows, FAIL 0) · face-pace-4 PASS (119 rows) · face-pace-3 PASS · relshow-rt PASS · tell-face PASS (0 page errors) |
| page errors Fold 755x1000 + iPad 1180x820 (real taps, 14 weeks each) | | Fold: 31 taps, iPad: 303 taps, 14 weeks each, **0 page errors**, no horizontal overflow |

**Probe R2:** every printed piece of Sức / Thái hậu / Hoàng hậu / thiện cảm / lòng cung nhân / Mẫu tử / Tài con / Sức khỏe con, and every LW-marked NPC piece, must equal one landed change of that key in the step on a real person: every apply / ap call (any person), and every write to a tracked key (an accessor on her, every rival, servant and child for the step only, then a plain value again — so writes inside IIFEs like jemoact loyAdd are seen). «X → ta: thiện cảm» reads as X's stat; «a → b» pairs and the log-sync tick lines («Sang tuần mới: …», measured by jlogsync's own snapshots) and the j76 morning line are skipped. The probe found 3 more raw lines on the way (jemoact NPC calm-down cost, jagknow fear, j8 Xin ân); all fixed in this round.

**A/B note:** the first full A/B on the r2 build matched calls, RNG and 4 seeds byte for byte; seed 3 differed in `S.wwin.H[].end` from round ~43 on — the closing TEXT of a world window (jworld2 trom end line, now measured). The A/B already leaves out log text (S.logs, S.hrec/S.news .t); it now also leaves out this `.end` text. Every number, id and week still counts.

### Files
- build: 55 j*.js (text/logic; the 3 runners keep the same apply call).
- tests: `dev/test/result-measure-scan.py` (R2 rules), `dev/test/result-measure.js` (R2 wide probe), `dev/test/result-measure-ab.js` (.end text).
- index.html not committed.

### Handover (if a round 3 is needed)
- Same build / test commands as above. Roots: /home/user/wt/rmbase (010be7e2), rmnew3 (r2 head build). At most 2 chromium jobs at once.
- Rules learned: (1) never write a helper property onto a saved object (servant / NPC) — keep measured values in locals; (2) the probe's per-write accessors must be removed after each step; (3) a world-window end text lives in S.wwin.H (text only).

## Round 3 (fix round for RV-D-48 «Round 2 delta», FOREMAN D c8)
D-RESULT-MEASURE-2 = session_01964izEoX2JTRumVHsoQZHp (same seat), START_CTX ~5 %, now ~40 %.

PRIORITY #1 CHECK: OD law 3 + law 11 | main ee092cd1 | review/d-result-measure a5a85740 (r2) | claims D-RESULT-MEASURE-2. Read: reports/rv-d-48.md «Round 2 delta».
KIT CHECK: text/logic only, no UI.

Branch: `review/d-result-measure` **716fe789** (1 commit on a5a85740).

| item | before (a5a85740) | after |
|---|---|---|
| R2-1 j67:203 e67pun (NPC) | `Sủng -${n}` after a direct write | spGot fn form on v.sung → affTxt (LW mark kept) |
| R2-2 jdh2:79 dhHieuNotice | `Danh +${d}` (d = H().danhG; the ap is in the caller dhHieuGrant) | dhHieuGrant measures (spGot, same ap call) and passes the landed value |
| R2-3 jdh2:166 lostPenalty | `Danh -${d}` (ap on the line before) | spGot({danh:-d},null,o) → affTxt |
| R2-4 j42:348 srvBeat | `Sức -${d}` in the log and the card | spGot({suc:-d}) → affTxt in both |
| scan R3 | LOCRES looked only at the same line, writes = calls + 6 keys | LOCRES looks back 400 chars over earlier lines; a direct property write of any stat key (.sung / .danh / .duc / .tamco / .sac / .tai / .suc / .th / .hh / .loyal / .tal / .hM / .fond / .hp) is a write; **ALIASRES**: a local alias of a rule amount (const d=H().danhG / I().x / BAL.x / B.y, not S.x) printed as a result — catches the write in the caller |
| new hits of the R3 scan, fixed | | jemoact eaScoldOne (her maid, «thiện cảm −c.loy»), jemoact mvui («Thiện cảm −half»), jemoact ovui («thiện cảm y +n»: the favourite's net af change), j70 scar «Sắc -perm» ×2, jcardv:274 (balSg(l) → affTxt(l), l is cvDlt) |
| new hits, ALLOW with reason | | «a → b» real values: j75:190, jcycle:120/287; status: j8:220 «Sức khỏe còn k.hp», jpq:92 (an item name); faces: jffav:77 (tốn:), jrcv:95 («có thể … kể»); SLEEP LINE (named residual): j76:144, j80:21 (night gain from her real value + clamp; j80 uses 100, not sucCap) |

Not done (optional): pmLadMonth per-piece rounding near the cap — left for a later unit.

| check | result |
|---|---|
| scan | **FAIL 0**; mutation (j67, jdh2, j42 back to a5a85740) → **FAIL 5, exit 1** (LOCRES j42:348 ×2, j67:203, jdh2:166, ALIASRES jdh2:79) |
| probe 1,2,3 × 120 (R2 wide) | 237 pieces, **0 mismatch**, PASS |
| A/B vs 010be7e2 (the branch base; ee092cd1 = the same D19 code restacked on other bundles, so byte-same is checked against the base) 5 × 240 | **PASS**: logs equal, 240/240 per seed, RNG 92750 / 85445 / 153248 / 84542 / 107996 equal, 0 errors |
| face-pace-5 / -4 / -3, relshow-rt, tell-face | PASS ×5 |
| Fold 755x1000 / iPad 1180x820 (real taps, 14 weeks) | 62 / 73 taps, **0 page errors**, no overflow |

## Round 4 — IN PROGRESS, HANDOVER (D-RESULT-MEASURE-2 at ~42 %, rollover 45 %)
PRIORITY #1 CHECK: OD law 3 + 11 | main ee092cd1 | review/d-result-measure 716fe789 (r3) | claims D-RESULT-MEASURE-2. Read: rv-d-48.md «Round 3 delta».
Branch head **efd647fd** (pushed, NOT RV READY). One commit on 716fe789:
- R3-1 j85:201 caught (her + NPC: spGot, landed in the appended «; Danh … n»), R3-2 j8:190 rumour (spGot on t), R3-3 jface:222 (spGot on a), R3-4 j67:1651 teacher Tài (spGot fn) + j67:1654 child health (before/after).
- Scan R4: a person-name expression between label and amount («Danh ${NM(t)} ${balSg(X)}») → the next ${…} is the amount; `.replace(/…/, \`…\`)` is a result opener. New hits fixed: j70:427 spy maid thiện cảm, jfeel:261 caugat, jpetcare:195 (affGot t←a). ALLOW: j55:44 face; EVIDENCE COUNT j67:385/732, jrd_cn:16 (chứng cứ, named residual); PENALTY SPEC jact2:61 (accSneakPen returns {danh,txt} before its caller applies); «a → b» j75:236, jagacts:115.
- scan FAIL 0; mutation (j85, j8, jface, j67 back to 716fe789) → FAIL 5, exit 1 (R3-1..4 + jact2 spec).

OPEN for the next seat (do in this order):
1. **A/B not yet byte-same:** seeds 1, 2, 4 PASS (240/240, RNG equal, call logs equal); seed 3 differs in `S.evd` from round 236, seed 5 in `S.j70` from round 124 (RNG + call logs equal in both). Suspect TEXT only: caught()'s returned line (now «Danh … <landed>») is stored as evidence text in S.evd, and the j70:427 / spy line text in S.j70. VERIFY by dumping the first differing value of both builds (roots /home/user/wt/rmbase = 010be7e2, /home/user/wt/rmnew5 = efd647fd); if text only, add those text fields to the A/B strip like S.wwin.H .end (r2), else fix the call shape.
2. **Probe (seeds 1-3 × 120): 2 misses.** (a) «(Bạc -25, X thiện cảm +5, Y thiện cảm +7, tâm trạng …)» — a raw relation line (a feast / chuyện trò card); find it (grep «chuyện trò đến chiều»), measure with affGot, and see why the scan misses it (probably fmt-like builder). (b) «… luyện võ cho nguôi lòng, bỏ một phiên trực, Thiện cảm -3» = jemoact:497 (kd "m"), already spGot-measured; the probe does not track S.men — add S.men (loyal / af) to the probe's ents.
3. Then: face-pace-3/4/5, relshow-rt, tell-face (`node dev/test/tell-face.js index.html`, relshow-rt takes index.html too), Fold + iPad page errors (scratch driver: open with lib/face-pace-page.js, window.__bot=1, rivalsBuoi()+endTurn(), click the first VISIBLE `#modal #mb/#mr button`).
4. «RV READY review/d-result-measure <sha> (r4)» to FOREMAN D c8 session_01964izByEqN3PA94r57sFas AND RV-D-48 session_01964izD9C9FQH1P5PJMA36E + STATUS line.
Optional still open: pmLadMonth per-piece rounding.

## Round 4 — HANDOVER 2 (D-RESULT-MEASURE-3, stopped by ROOT 5 order: D lane → FOREMAN B)
PRIORITY #1 CHECK: OD law 3 + 11 + 4 | main 86965ec8 | review/d-result-measure efd647fd → **110b163b** (pushed, NOT RV READY) | claims D-RESULT-MEASURE-3 (this seat, stopped).
KIT CHECK: text/logic only, no UI.

### Done in 110b163b (one commit on efd647fd)
- RV-D-49 pre-check 1: thiếu lễ line. jaudit aaThieuLeApply (both defs) measures with spGot({danh,duc}) / spGot({th}) / spGot({sung}) / affGot(host,S) (same apply / affAdd calls) and returns the landed g; aaThieuLeTxt(host,f,g) prints g after the tap. ONE piece builder aaThieuLeParts (jaudit) used by jaudit:266 and jtoil:250; the card face (no g) prints balSg. jtoil:765 toilReact line prints r (the landed g returned through the jtoil/jlux wrappers).
- RV-D-49 pre-check 2: jcoopworld:784 co-op kd op measures hp / tal / fond after the clamp.
- RV-D-49 pre-check 3 (scan R5): **SIGNRES** = a stat label + `${x>0?"+":""}${x}` in ANY context, amount not measured; **GSIGN** = the same form with any label after a write / clamp (apply, ap, relAdd, affAdd, spAdd, loyAdd, tdPowAdd, toilBack, tdRelAdd, `.k=cl(`) within 800 chars, no measure between, not a measured diff. ALLOW «BẠC SUM» j20 net, j53/j54 +n-fee.
- Siblings found + fixed (law 11): j67:205-207 + j72:337-339 (Biên cương / Kho lúa / thế lực: landed after clamp), j72:333/334 relAB/relQB (both landed likings, rgSay if they differ), jmkt:94/101 (new jtoil toilBackGot(host,n) returns the landed th / Sủng / liking), jreign:310/311 «ly» q72Rel now returns affGot (it returned undefined, so the raw=1 logs printed nothing), j85:73 + jkring-item:177/178 (measured diff → affTxt), jdc:33 + jtoil:260 faces → balSg.
- Probe (open 2b done): result-measure.js ents include S.men (loyal + a live reader of af.me).
- Scan on 110b163b: **FAIL 0**. Mutation (jaudit, jtoil, jcoopworld, j67, j72, jmkt, j85, jkring-item, jreign, jdc back to efd647fd): **FAIL 21** (SIGNRES 11 + GSIGN 10).
- Generic ternary-sign form, checked NOT raw (measured diffs or faces / status, left as is): j1:145 statTxt, j1:207 fly, j18:19 sum.D, j19:149/153, j21:53, j24:10, j68:45/j72:64 (spRg face), j70:462 loss70, j71:175 qsTok7 (face tokens), j85:167/178 (status), jagacts3:342/345 (d = aff after − before), jcoopworld:567/891, jecon:58, jgthai:139, jinv:123/127, jk3:57, jne:123, jsummon:49, jtperc:139.

### OPEN (exact next steps, in order)
1. **A/B item 1 not finished.** abdump runs (scratch copy of result-measure-ab.js + per-round JSON dump of S.evd / S.j70 and a deep diff at the first differing round) were killed by the stop order before output. RV-D-49's own A/B on efd647fd (seeds 1,3,5 × 120): numbers + RNG equal, only S.logs / hrec[].t / news[].t differ ⇒ consistent with text-only. Next: build base 010be7e2 and head 110b163b (`python3 dev/build/assemble.py`, root = <wt>/dev), run `node dev/test/result-measure-ab.js <base>/dev <head>/dev 3 240` and `… 5 240` (each ~40+ min; run DETACHED with setsid nohup, a background shell job is killed at 30 min). If S.evd / S.j70 differ only in text fields, add them to the strip (like S.wwin.H .end, R2) with the reason; re-run 1-5 × 240 byte-same. 110b163b adds q72Rel «ly» returning a number (only used for text tokens: j72:165/174/225, j72c:46) — confirm in that A/B.
2. **Probe 2a not done:** «(Bạc -25, X thiện cảm +5, Y thiện cảm +7, tâm trạng …)» = jemoact:452-453 case "tiec" (log line written by eaMeChoose). Its pieces already use affGot(x,p) per guest — so the miss is probably the probe (affAdd on aff(x,S) not recorded per call; a second change of aff(x,S) in the same step makes the net differ) OR a different builder. Run `node dev/test/result-measure.js dev 1,2,3 120 --show` on 110b163b and read the failing txt; if probe-side, record each affAdd landed change into wcalls.loyal (wrap affAdd like loyAdd); if code-side, measure and add the scan rule. Then 0 mismatch.
3. face-pace-3/4/5, relshow-rt, tell-face (`node dev/test/tell-face.js index.html`), Fold 755x1000 + iPad 1180x820 0 page errors (driver: lib/face-pace-page.js, window.__bot=1, rivalsBuoi()+endTurn(), tap first visible `#modal #mb/#mr button`).
4. Mutation vs 716fe789 for the r4 set (j85, j8, jface, j67 + the 110b163b files) → FAIL ≥5, exit 1.
5. «RV READY review/d-result-measure <sha> (r4)» to the D-lane foreman (now FOREMAN B) AND reviewer RV-D-49 session_01964izFjtXFvDzQkjadQ27p + STATUS line.
Do NOT commit offline-built index.html / sw.js / assets.json.

## Round 4 — RESULT (D-RESULT-MEASURE-4, MAIN 225): RV READY review/d-result-measure dba8f897
PRIORITY #1 CHECK: OD law 3 + 4 + 11 | main c28acc3f (LIVE) | review/d-result-measure 110b163b → dba8f897 | claims D-RESULT-MEASURE-4 (MAIN 225 worker).
KIT CHECK: text/logic only, no UI.

### Commits on 110b163b
- e23acaa5 merge LIVE c3f55244 (+ CDN rebuild); A/B harness AB_DUMP=<S keys> (per-round JSON of S.<key>, prints the first deep diff).
- dcea1143 merge LIVE c28acc3f (F-ONECORE-7). j71 conflict (3 blocks): our measured npc lines (spGot/affTxt) + main's `cd:MF7CD.*`; index.html / sw.js theirs, rebuilt once with CDN (build_site rc 0, sw.js has IMG + img/*.json).
- bcee9660 **probe miss fixed (family)**: j67 res67 printed «Thái hậu → ta: thiện cảm +2 đến +3» after the tap, because it measured only the six stats and sent th / hh / Sức / Bạc to fmt (the face, a range, no clamp). Now there is ONE measured key list, `SPMK` (j1: six + suc, th, hh, bac). It replaces the six-key literal in all 24 r6k/r7k sites (j2, j42×2, j67×4, j72, j72c, j8, j83×2, j85, jagknow, jexam, jgenpc, jrd_cnv×4, jrd_thd, jrest, jroad×2). Scan **R6 SIXONLY** = a before/after measure over the six-key literal. CDN rebuild.
- dba8f897 A/B strip adds `S.evd[..].proves`. Reason: it is the evidence's TEXT, copied from the result line that made it (j78:108 `c.__t`), and it is read only for display (j78:95/213 group-by-text counts, j79:229/989 rows). The other evd fields (ref, aim, how, when, ids) still count.

### Tests (final code = bcee9660; dba8f897 changes only the test harness)
- Scan `result-measure-scan.py`: FAIL 0. Mutation (j85/j8/jface/j67 → 716fe789; jaudit/jtoil/jcoopworld/j72/jmkt/jkring-item/jreign/jdc → efd647fd; the 11 SPMK-only files → dcea1143): FAIL 50, exit 1 (SIXONLY 24, GSIGN 11, SIGNRES 10, RAWRES 5). The ternary-sign rules R5 are kept.
- Probe `result-measure.js <fin> 1,2,3 120`: 327 pieces, 0 mismatches. On 110b163b it had 1 mismatch: the res67 line above. The 2a «tiệc … chuyện trò đến chiều» miss did not come back: its pieces use affGot per guest, and the probe reads aff(v,S) for every rival (no probe change needed).
- A/B LIVE c28acc3f vs bcee9660, AB_DUMP=evd,j70, seeds 1-5 × 240: **PASS on every seed**, 1034 rounds: log equal, round hashes equal, RNG equal (94860 / 53671 / 100958 / 84387 / 103977), 0 page errors.
  - Seeds 2 and 3 ended their life at 120 and 174 rounds.
  - Seeds 1 and 3 had only `S.evd.*.proves` text diffs (Danh -10 measured vs raw), stripped as above.
  - S.j70: equal on all 240 rounds of seed 5. The earlier «S.j70 seed 5 round 124» does not reproduce on this base.
- face-pace-3 PASS, face-pace-4 PASS (119 rows), face-pace-5 (root .) PASS (1740 rows, FAIL 0), tell-face PASS, one-core-guard PASS.
- relshow-rt PASS on bcee9660. Its «ghen→oán 9» miss is a flake that was there before this branch: 1/6 runs on LIVE main and 1/6 on this branch, same message (random rival pair in the ghen→oán check).
- Fold 755x1000: 60 taps, 0 page errors, 0 overflow. iPad 1180x820: 29 taps, 0 page errors, 0 overflow. Driver: 20 weeks of rivalsBuoi + tap the first visible `#modal .opts / #mb / #mr` button (else ✕) + endTurn.

### Tool lesson (for reviewers)
- Run result-measure.js / result-measure-ab.js on a SITE-BUILT root (index.html from build_site.sh, or `git show <sha>:index.html` into a folder). The raw `<wt>/dev/index.html` has no `<meta charset>`. Over the in-process http server the game script fails to parse, so `typeof start` never becomes a function and the run waits forever at 0 CPU. That is why the «~40 min» runs never finished. On a built root, 240 rounds take ~10 min per side.

## Round 4 — FIX for RV-MAIN-1 (D-RESULT-MEASURE-4): RV READY review/d-result-measure d0edf060
PRIORITY #1 CHECK: OD law 3 + 11 | main c28acc3f (LIVE, contained) | review/d-result-measure dba8f897 → d0edf060 | claims D-RESULT-MEASURE-4.

### F1: every listed post-tap line now prints the landed change (spGot / a before-after read)
- Danh: jnroadhp nhFin, jcmaid cnTurn, jky seen (her or NPC).
- Thái hậu: jvisit:94, jemoact «thái hậu» tdui (Sức + th), jemoact ext gian / vui (617/618/619), j72 gioiTh fn (NPC).
- Sức: jlooks hot tea (the sibling of :122), j8 miscarriage ×2, jkh miscarriage, jmort stillbirth / keep mother / hard birth, jky cure.
- jky st: Sức is now measured too (the `k!=="suc"` exception is gone). jky NPC finder cost Sức / Bạc is measured. For her, that cost is the card fx (Tốn), paid by the runner.
- j24 svPunishNoCause: Đức (her or NPC master) and the servant's clamped thiện cảm.
- jts guard: Sủng / Danh.
- jemoact `eaN(p,lab,n,got)`: got = n is landed, printed as is. Every caller now passes a measured value:
  - eyen NPC Sủng (469), evui Sủng (613/614);
  - «quý ngươi» tinh (475/476);
  - Tài con (493/500/608), plus «được thương» fond (608);
  - egian her Sủng (612). The «Sủng của mỗi người −n» group clause is an ALLOW.
- Bạc costs with no gate in sight are measured: j77 accLead, jact rare buy, jinv buy, jworld pay cut.

### F2: scan R7 SAMEEXPR
- Rule: a write of key k with expression E (apply / ap / apx / ap67 {k:E}, or p.k = cl/clp/Math.max/min(p.k ± E, …)). Then, on the same line or the next 2 lines, the label of k printed with ±${E}, ${balSg|sgn|balAb|sg(E)} or eaN(…,"label",E), with no spGot / affGot / spFxGot between.
- Named ALLOWs, keyed by (file, E), each with its reason:
  - BẠC GAIN: no pace, no upper cap; j1 apply floors her Bạc at 0 only. 21 sites.
  - GATED BẠC COST: bac ≥ cost checked, or min(cost, bac), or lock:. 11 sites.
  - T7 offer faces (j72 tr:): shown before «Nhận lời».
  - The jemoact group clause.
- Scan on d0edf060: FAIL 0.

### F3: mutation
- Revert jnroadhp / jcmaid / jlooks to dba8f897 → SAMEEXPR 3 (jcmaid:99, jlooks:159, jnroadhp:54), exit 1.
- Revert all 16 fixed files → FAIL 23, exit 1.

### Gates on d0edf060 (site-built roots)
- Probe seeds 1-3 × 120: 422 pieces, 0 mismatches.
- A/B LIVE c28acc3f vs d0edf060, seeds 1-5 × 240: PASS on every seed, 1034 rounds. Log, hashes and RNG are equal (94860 / 53671 / 100958 / 84387 / 103977). Only `S.evd.*.proves` text differs, and it is stripped.
- face-pace-3 / 4 / 5 PASS, tell-face PASS, relshow-rt PASS.
- Fold 755x1000: 48 taps, 0 page errors. iPad 1180x820: 43 taps, 0 page errors. 0 overflow on both.
- quickcheck.sh, run alone: own build = committed, core gates PASS, all 19 hooks done. **perf FAIL on ceilings only, and these were there before:**
  - day-life longTasks200 104 / 91 / 86 > 72, and longTaskMaxMs 6809 > 5000.
  - LIVE c28acc3f vs LIVE on the same box fails the same two ceilings: day life 78 > 72, longTaskMaxMs 5810 > 5000.
  - Against LIVE every gate passes: render 305/331, tab 625/619, buổi 6951/5697 (gate 8545), tasks>200 91/86 (gate 129).
  - An earlier quickcheck run beside the A/B jobs timed out, and its button-crawl was vacuous (0 home taps, CPU starvation). In the solo run the button-crawl hook ran clean.
