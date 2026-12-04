RV-D-48 = session_01964izD9C9FQH1P5PJMA36E, START_CTX 4 % (get_session used_tokens read 0; own estimate ~40k of 1M). Ceiling 44 %.

# RV-D-48 — review of review/d-result-measure 408ee4b5 (author D-RESULT-MEASURE)

PRIORITY #1 CHECK: OD law 3 (the result names exactly what changed, with real numbers) + law 4 + law 11 | main ee092cd1 (D19 LIVE, spGot from d-face-pace-3) | review/* review/d-result-measure 408ee4b5, base review/d-face-pace-5 010be7e2 | claims D-RESULT-MEASURE session_01964izCm95zLJ99K2RMUv81. Read: the author report dev/handover/reports/d-result-measure.md, including its Residuals list.
KIT CHECK: n/a. The change is text and logic only. It reuses spGot / affTxt / lwOther / kGood and the g / r spans that fmt already prints. No kit part, frame or CSS changed.

## VERDICT: FAIL (small, precise list below)
The core change is sound. spGot's object form adds no RNG draws and no state writes: two A/B harnesses agree byte for byte. Both probes are clean on the sites they reach, and every mutation is caught. The fail is on law 11: one site in the unit's own stat list (Danh) is still raw and missing from the author's Residuals. My runtime probe confirms it prints the wrong number. It slips through because of scan blind spots. Three lines this branch edited are still half-measured.

## Checks
| # | check | result |
|---|---|---|
| 1 | diff scope | 68 dev/build j*.js + 4 dev/test files. No CSS, kit, template or BAL change. jstatpace: spGot gains the object / person form, and spGotSay is added. jbalcore stealFail now uses the object form. j10 `pay` = `me?apply:ap(m)` is the same as spGot(...,m). OK |
| 2 | own direct probe (rv48-probe.js): real functions called at her stat 0/3/50/95/100 × forced random 0.01/0.5/0.99, printed piece == landed change | stealFail her 27/0, stealFail NPC 27/0, frameExpose her 12/0, deathSentence (mercy) 27/0, e67heir 15/0, egKeWin 15/0, servDo che 5/0 (first run) → **0 mismatches on reached changed sites**. My raw control jty tyRob: 6 mismatches (see F1) |
| 2b | own play probe (rv48-play.js): ~110 changed functions wrapped during seeded real play (seeds 21-24 × 150 rounds, stats pushed to 0/3/50/95/100 before every step). Her pieces summed per label == her landed change in that call | stealFail 26/0, end67 18/0, wdRemark 4/0, addArt 3/0, loKeepHear 1/0, res67 36/1 (sum noise: an unprinted Sủng change in the same call). wkGive 14/14: these are NPC pieces with no LW mark, and they reveal F3c (NPC raw) |
| 2c | author probe, run by me on my build | seeds 1,2,3 × 120: 473 pieces, 0 mismatch, PASS |
| 3 | law 11 family grep (own miss2 scan: every `${…BAL/CONST…}` next to a stat word, in RESULT context per the face-pace-scan lexer) | 154 hits. The ones this unit missed are in F1-F4 |
| 3b | 9 HELD punPlus sites | **Fair hold.** jaccw.js:174 punPlus runs f() (which builds the text) first and pays fx in `finally` only if not held/done. j92:272 already prints "" when punHeldLast(). Measuring at the line would change the order. Keep it listed for the punishment unit |
| 4 | A/B gameplay numbers vs base 010be7e2 (both built here) | author tool, my run: seeds 1-5 × 240 = 1200 rounds, log equal, 240/240 hashes per seed, RNG 92750/92750, 85445/85445, 153248/153248, 84542/84542 + seed 5 equal → PASS. Own A/B (rv48-ab.js, my own driver and picker; her + every rival's 10 stats + RNG count per round; seeds 41-45 × 120): 576/576 rounds equal, RNG 48840/48840, 61473/61473, 49258/49258, 48781/48781, 47706/47706, 0 page errors → **PASS**. (A first version that did not seed crypto failed A/A base vs base, so it was a broken harness. After seeding crypto, A/A = 120/120, then the A/B ran as above.) |
| 5 | mutation: 3 sites reverted to base text (jbalcore stealFail, j67 e67heir heirNo, jty tyCharge pair) | scan FAIL 3 (stealFail FMTRES, e67heir RAWRES + IDRES; it misses jty, see F2). Author probe FAIL 12 (stealFail lines + «mặc trung y … Danh» 4). My probe: stealFail 3 + e67heir 9 mismatches. **Every mutation is caught by at least one tool** → PASS |
| 6 | face-pace-3 PASS, face-pace-4 PASS, face-pace-5 PASS (root `.`: 1740 rows, 0 FAIL. With its default root `dev` it hangs at page open, because dev/index.html is the bare body), relshow-rt PASS, tell-face PASS (0 page errors). Fold 755x1000 + iPad 1180x820: 54/55 real taps over 18/19 weeks, 0 page errors, no horizontal overflow | PASS |
| 7 | VANPHONG: new text is only re-flowed result clauses + «không đổi». No %. Cổ trang wording | PASS |

## FAIL list (fix on the branch, then RV again)
F1. **jty.js:114-115 (tyRob)**: `apply({danh:-(T.robDanh+T.robWalk)})` then the log prints `Danh -${T.robDanh+T.robWalk}`. This is raw, in the unit's own stat list, and NOT in the author's Residuals. Runtime: at her Danh 0 it prints −5 and lands 0; at Danh 3 it prints −5 and lands −3 (6 mismatches out of 15). The face on line 117 `(Danh -… đã mất trên đường)` is post-tap too (an info card after the rob), so it should show the landed number as well.
F2. **Scan blind spots** (law 11: the scan must see the whole family):
  - (a) a compound amount `-${T.a+T.b}` fails the fullmatch RAW regex (that is why F1 passed);
  - (b) a lowercase local amount after a write, e.g. `Danh -${sk}` (jecon:88) and `Thái hậu quý ngươi -${d}` (jtrong:120). IDRES only looks at apply/ap67/apx plus an UPPER name;
  - (c) a label with a qualifier: `Tài con ${balSg(-B.callTal)}` (jkidlife:41), `Thái hậu thiện cảm −${th}` (jemoact:459);
  - (d) concatenated NPC text `"Sủng +"+ev.fx.sung` (j83:101).
  Widen the scan so every one of these is listed: as FAIL, or as ALLOW with a written reason (jecon:88 runner-paid fx can be an ALLOW with that reason).
F3. **Half-measured lines this branch edited** (the measured number is right there, or the sibling branch on the same line is measured):
  - (a) j4.js:54: `gRm9=spGot({danh,th})` already holds the landed th, yet the line prints `Thái hậu ${balSg(BAL.eff.j4.thMonth)}`. Use affTxt(gRm9.th). Her th clamps at −100 (and my probe saw apply({th:-3}) land 0 at th −98).
  - (b) jemoact.js:459 «quở»: the NPC branch is measured, but the her branch `apply({th:-th}) … Thái hậu thiện cảm −${th}` is raw.
  - (c) j83.js:101 wkGive, NPC branch: `"Sủng +"+ev.fx.sung` is raw. Runtime: ap(NPC,{sung:2}) at NPC Sủng 95 or 100 lands **+0**, yet the line prints «Sủng +2» (my play probe saw 14 such pieces). The author's Residuals name «j83: NPC Sủng», but this line was edited in this unit and her branch beside it is measured, so the NPC branch should be fixed here too.
F4. **Same-family raw result lines outside the scan's label set** (law 11). The foreman's brief scoped the stats to Sủng/Danh/Đức/Tâm cơ/Sắc/Tài, and the author names «Bạc and Sức» as residual. So these are NOT required in this unit, but the foreman must open the follow-up unit with this list (or widen this one):
  - Thái hậu / Hoàng hậu: jtrong:120 (runtime: printed −3, landed −4 in a month tick), j4:54 (F3a), jinv:324, j55:131, j72:472/481, jemoact:459 (F3b).
  - Sức: j14:64, j22:48, j30:28, j42:273/370/407/445, j8:195/212, jbal2:129, jface:227, jlooks:122, jmort:159, j13:45, jpetcare:198, jpoison:64/66/67, jrcp:153/167, jweather:62/63, j72:374/496/503 (NPC).
  - servant/maid thiện cảm: j24:86, j78:118, jaudit:58/59, jcmaid:121, jmline:99, jpromsv:34, jsrvroad:109, jwhy:67, j8:507 (n2AskG «thiện cảm +BAL.pillow.vua.loy»).
  - Thân: jlost:264/267/269.
  - child Tài: jkidlife:41.
  - NPC Danh: jmoment:154 (writes without clamp, so printed == landed today, but the write itself skips the clamp), jpq:69 (group clause, already a named residual).
  - Fallbacks still raw if their measure is null: jemoact:524 `−${F.danh}`, jne:228/231 `balSg(A.warmDanh)`. These are low risk.

## Notes (no action needed)
- spGotSay drops non-NAMES keys and prints `maid` as nothing (v('maid') reads S.maid, an object, so 0). No changed site passes a maid key (checked every spGot(<var>) site: BAL.artB, ARTB85, praise/small/pz/win7, LO.thief, BAL.route.*, B.miss, heirNo, fx, a.fx). OK today, but a future maid key would silently vanish. A one-line guard in spGot would help.
- spGot(o,null,p) with p undefined falls back to her (apply). Every changed call passes a defined person.

## Tests run (all on my builds: /home/user/wt/rv48-base 010be7e2 and rv48-br 408ee4b5; dev/site/build_site.sh; assets.py CDN 403 is harmless)
- result-measure-scan.py: FAIL 0 (allowed 56). After mutation: FAIL 3.
- result-measure.js 1,2,3 × 120: 473 pieces, 0 mismatch, PASS. After mutation: 12 mismatches, FAIL.
- result-measure-ab.js 1-5 × 240: PASS, byte-same.
- own: rv48-probe.js, rv48-play.js, rv48-ab.js (A/A 120/120 then A/B 5 seeds PASS). These are scratch files, not committed. Results above.
- face-pace-3 PASS · face-pace-4 PASS · face-pace-5 PASS (root .) · relshow-rt PASS · tell-face PASS.

## Round 2 delta: review/d-result-measure a5a85740 (r2 on 408ee4b5) — VERDICT: FAIL (4 sites + scan rule)
PRIORITY #1 CHECK: rv-d-48 F1–F4 above | author «Round 2» in reports/d-result-measure.md (handover 03072b27) | review/* review/d-result-measure a5a85740 | claims D-RESULT-MEASURE-2 session_01964izEoX2JTRumVHsoQZHp.

**F1–F4 are fixed.** Checked one by one:
- jty:114-115: gRb, measured. My direct probe now gives tyRob 0 mismatches out of 15 (it was 6).
- j4:54: affTxt(gRm9.th).
- jemoact quở: her Thái hậu goes through gQt.
- j83 wkGive NPC: spGotSay({sung}), LW-marked.
- jecon:88: spFxGot(fCut) from the runners' SP_FXGOT. j3:152 still applies through spGot's object form (apply), so the order is unchanged.
- jtrong:120, jkidlife:41 (Mẫu tử + Tài con), and the F4 Sức lines I sampled: all measured.

Re-run on my r2 build (base 010be7e2):
- result-measure-scan: FAIL 0.
- author probe (seeds 1-3 × 120): 360 pieces, 0 mismatches, PASS.
- author A/B (5 × 240): byte-same, RNG equal 92750/85445/153248/84542/107996.
- own A/B (seeds 41-45 × 120): all rounds equal, RNG equal, PASS.
- face-pace-3, -4 and -5 (root .), relshow-rt and tell-face all PASS.
- Fold 755x1000 and iPad 1180x820: 0 page errors and no sideways scroll.
- No new %, and the wording is cổ trang.

**Still raw: post-tap lines the scan still cannot see.** In all four the amount is a local name, and the write is a direct write or an ap/apply on another line (or in another function):
- R2-1 **j67.js:203 e67pun** (NPC Sủng, inside the brief's stat list): `v.sung=Math.max(0,(v.sung||0)-n); … «${v.name}: Sủng -${n}.»`. **Runtime:** with NPC Sủng at 0 it prints −10 and lands 0; at 3 it prints −10 and lands −3.
- R2-2 **jdh2.js:79 dhHieuNotice** (her Danh): dhHieuGrant applies `ap(p,{danh:d})` (jdh2:72), then the notice prints «Danh +${d}». At Danh 100 the line still says +d while 0 lands. (The j8 site passes quiet and measures; this non-quiet notice path does not.)
- R2-3 **jdh2.js:166 lostPenalty** (her Danh): `ap(o,{danh:-d}); if(o===S)log(«… Danh -${d}.»)`. It is raw: at Danh below d the line prints −d while less lands.
- R2-4 **j42.js:348 srvBeat** (her Sức): `apply({suc:-d}); log(«… Sức -${d}.»)`, and the same in the card on that line (`<p class="r">Sức -${d}</p>`). The apply and the log sit on separate lines, so the "local amount after a write" rule misses it.
- Scan rule (law 11): a local amount printed after a write to the same stat must be flagged when (a) the write is a direct property write (`v.sung=…`, `S.danh=…`), (b) the write is in the calling function (dhHieuGrant → dhHieuNotice), or (c) the write is on a previous line. Each of R2-1…4 must show up as FAIL before the fix.

Non-blocking note: pmLadMonth (jpma:274) measures each place with spGot, which rounds. Near the cap, paced Danh lands in fractions, so each piece reads «không đổi» while the month's line adds up to +2 (my probe at Danh 95). One spGot over the whole ladder, or summing before rounding, would make the line exact. This is optional.

Not raw (checked): j76:144 and j80:21 (the Sức sleep gain g is computed as the landed amount); jpregroads:42 and jcycle (a → b pairs); jtoil:282 (Ghen is not a stat line here); jemoact:483 (y's favour, not a stat on the person card); jpq:69 (group clause; the clan members are measured and her piece is measured).

## Round 3 delta: review/d-result-measure 716fe789 — VERDICT: FAIL (4 sites in one form + scan rule)
PRIORITY #1 CHECK: rv-d-48 «Round 2 delta» R2-1…4 | author «Round 3» (handover be7225cf) | review/* review/d-result-measure 716fe789 | claims D-RESULT-MEASURE-2 session_01964izEoX2JTRumVHsoQZHp.

**R2-1…R2-4 are fixed and verified.**
- e67pun: runtime at NPC Sủng 0/3/50 prints «không đổi» / −3 / −10, matching what lands.
- dhHieuGrant: measures the Danh and passes it to the notice (that notice has only this one caller).
- lostPenalty and srvBeat: spGot, in both the log and the card.
- Mutation: reverting j67, jdh2 and j42 to a5a85740 makes the scan FAIL 5 (LOCRES ×4, ALIASRES ×1).
- The 6 extra fixes (jemoact scold/mvui/ovui, j70 scar ×2, jcardv) read correctly.

**Sleep lines (Foreman D asked for a ruling): acceptable as a named residual.**
- j80.js is not in assemble.py, so it never ships (dead file).
- j76:144 reads her real Sức before the night (s0) and after sleep (mid), capped at sucCap. Only its built-in +1/+4 rest step is assumed instead of read after e0.
- Follow-up: read S.suc after e0 so the line is exact.

Re-run on my r3 build (base 010be7e2):
- author A/B (5 × 240): byte-same, RNG equal.
- own A/B (5 × 120): all rounds equal.
- face-pace-3, -4 and -5, relshow-rt and tell-face: all PASS.
- Fold 755x1000 and iPad 1180x820: 0 page errors, no sideways scroll.
- scan: FAIL 0.
- **Author probe (seeds 1-3 × 120): 376 pieces, mismatch 1 → FAIL.** The author reported «237 pieces, 0 mismatch»; their run must have used other seeds or rounds. The failing piece is in seed 1: «… Mạnh Thư Dao nắm # chứng cứ của Yến Tử Đàn; Danh Yến Tử Đàn #.» That is R3-1 below.

**Still raw: one form the scan cannot see.** The pattern is label + person's name + amount, «<Stat> ${name} ${amount}», where the amount is not measured:
- R3-1 **j85.js:201, the caught() wrapper** (every caught road, her and NPCs): `ap(a,{danh:caughtDanh})` / `apply(...)`, then «; Danh ${a===S?"ngươi":a.name} ${balSg(BAL.eff.j85.caughtDanh)}». Runtime: the author's own probe fails on it.
- R3-2 **j8.js:190 «Tung tin đồn»** (NPC target): `ap(t,{danh:rumorDanh})`, then «Danh ${NM(t)} ${balSg(BAL.eff.j8.rumorDanh)}».
- R3-3 **jface.js:222, slap with Thái hậu's rebuke** (her or NPC): `ap(a,{danh:B.thauDanh})`, then «(Danh ${a===S?"ngươi":NM(a)} ${B.thauDanh})». The raw number also has no sign handling.
- R3-4 **j67.js:1651, choosing a teacher (child Tài)**: `k.tal=cl(k.tal+talGo,0,100)`, then «Tài ${k.name} ${balSg(BAL.eff.j67.talGo)}». It clamps at 100 (the same family as F4 «Tài con»).
- **Scan rule:** allow a person-name expression (`${…name…}`, `${NM(…)}`, `${a===S?…}`) between the label and the amount in LAB, RAW, LOCRES and ALIASRES. R3-1…4 must show up as FAIL before the fix.
- Checked, not raw: j7:69, j70:511 and jhouse:35 are faces. j29:117 and j8:192 already use affTxt. j8:223 prints a measured dd. jpoison:59 and jpq:58 show a status value.

Non-blocking, as before: pmLadMonth rounds per piece. My probe's j55 tdSoMonth and jecon (direct go() with no runner) rows are artefacts of my harness: wrong NPC attribution, and no runner fx.

## HANDOVER (RV-D-48 rollover, 04/12 ~18:55Z): context 39 % (START 4 % + 40 % = 44 %). One more delta review would cross it, so the next delta goes to a fresh reviewer.
Successor: review r4 of review/d-result-measure (the sha comes in D-RESULT-MEASURE-3's «RV READY … (r4)») **as a delta against the «Round 3 delta» list above**.
1. R3-1…R3-4 fixed: j85:201 caught(), j8:190 rumor, jface:222 thauDanh, j67:1651 child Tài. All four print the landed change (spGot / affTxt).
2. The scan sees the «<Stat> ${name} ${amount}» form. **Mutation:** revert j85, j8, jface and j67 to 716fe789 → the scan must FAIL on all four.
3. Re-run the family grep for the label + name + amount form and the other local-amount forms (my scripts are below). Check every new hit: face, status, measured, or raw.
4. Author probe `node dev/test/result-measure.js <root> 1,2,3 120`: it must be 0 mismatches **on your own run**. In r3 the author reported 0, but my run had 1.
5. A/B against base 010be7e2: `node dev/test/result-measure-ab.js <base> <branch> 1,2,3,4,5 240`, which must be byte-same. Add your own A/B with crypto seeded: without it, even an A/A run differs.
6. face-pace-3 and -4 (root .), face-pace-5 (**root `.`**: with the default `dev` it hangs), relshow-rt (index.html), tell-face (index.html). Fold 755x1000 and iPad 1180x820 must show 0 page errors.
7. Build both roots with `bash dev/site/build_site.sh`. The trailing CDN 403 from assets.py is harmless: index.html is already built.

Already ruled, do not reopen:
- the 9 punPlus sites are HELD (fair);
- the sleep lines j76/j80 are an acceptable residual (j80 is not assembled);
- pmLadMonth per-piece rounding is optional;
- jpq:69 is a group clause (measured per member).

Known artefacts of my direct probe (not defects): j55 tdSoMonth (wrong NPC attribution), and jecon dutySkip called without the runner (so SP_FXGOT is unset).
My scripts (scratch, not committed): rv48-probe.js (direct calls × levels × forced random), rv48-play.js (wrapped functions during play), rv48-ab.js (own A/B), r2chk.js (e67pun runtime). The family grep is inline Python that reuses face-pace-scan.py's `kind()` to keep RESULT-context hits; see «Round 2 delta».
