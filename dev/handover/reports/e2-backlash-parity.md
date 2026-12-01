# E2-BACKLASH-PARITY — one backlash for a failed blood-test accuser (law 1 two-way + law 4 one core + law 3 clear result)

Seat E2-BACKLASH-PARITY (opus worker of FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA). Worker session_01DgYSWooMrKUBEQuJkw8ibv, depth 2. START_CTX ~3 % (own estimate; get_session reads 0).
Branch **review/e2-backlash-parity** from review/e2-blood-parity-rv-e2 89685454 (= LIVE 705128c6 + e2-blood-parity 37f840fb + e2-roll-pct f2ad8513).

PRIORITY #1 CHECK: OD L192, L1401 (nghiệm máu nhận thân, two-way; accuser takes the backlash), L1409 (lệch sổ → blood test; two-way) | main jroute.js rtNgWin / rtNgNpcRes / PEND.rtNgNpc (LIVE 705128c6) | review/* review/e2-blood-parity-rv-e2 89685454 (base; RV-E2-58 §5 ruling b = this unit), review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 «Đổi bát» wraps rtNgNpcRes + PEND.rtNgNpc oil road) | claims none on backlash.
KIT CHECK: no UI part touched (log lines + one option face text inside the existing rtOpt card; punish BÁO card unchanged).

## 0. TABLE BEFORE CODE (sent to Foreman E2 before coding)

### 0.1 Whole family (law 11): every place where an accuser fails because the blood mixes
| # | road | accused mother | accuser | backlash code today |
|---|---|---|---|---|
| A1 | foe forces the test (monthly, rtNgFoeTry) | **her** | NPC foe | rtNgWin |
| A2 | same | NPC | NPC foe | rtNgNpcAuto → rtNgNpcRes |
| B1 | lệch sổ (jkh khWorld) | **her** | NPC with ≥ accEv | rtNgSet → rtNgWin |
| B2 | same | NPC | NPC | khNgNpc → rtNgNpcRes |
| B3/C | she demands (lệch sổ card jkh «ngl_» / tư thông evidence card «ngn_») | NPC | **her** | PEND.rtNgNpc fin |
| D | witness of her affair reports (rtReport) | **her** (tf child: mixes only through her own tricks) | NPC witness | rtNgSet → rtNgWin |
| E | she asks herself / the Emperor orders (acc "emp") | her | Hoàng thượng | no person to punish (RV("emp") = null) — unchanged |
| F | N16 #13 «Đổi bát» (not on this base; e699bf6b) | NPC (wrapper on rtNgNpcRes) / her (rtNgSet wrapper sets N.oil) / NPC when she oils (PEND.rtNgNpc → cv2NgMom) | either | reaches the same three codes; the wrapper passes `oil=false` once the mother swapped, so the "oiled but cleared" fact is lost on the NPC side → see 0.3 |

### 0.2 Before → after, per road × accuser side (what the failed accuser loses)
| road · accuser → mother | Sủng | Danh | oán | punish | oiled bowl and the blood still mixes | line names who lost what |
|---|---|---|---|---|---|---|
| A1/B1/D · NPC → **her** (rtNgWin) BEFORE | 0 | 0 | accuser → her +30 (`route.oan.ngWin`) | level 2 (giáng possible, else cấm túc) | **death** (deathSentence «gian lận khi trích huyết nghiệm thân»; also «Tố ngược» win) | only her gain; punish line names the accuser |
| A2/B2 · NPC → NPC (rtNgNpcRes) BEFORE | −10 | −8 (`route.demandFail`) | mother → accuser +40 (`ngh.accOan`) | level 1 (`ngh.accPun`, cấm túc) | **level 1 only** (mother's alum beats the oil, or #13 swap) | «X mang tội vu cáo» (no numbers) |
| B3/C · **her** → NPC (PEND.rtNgNpc) BEFORE | −10 | −8 | mother → her +40 | level 1 | n/a on this base (her oil = never mixes); with #13 swap → level 1 only | «ngươi mang tội vu cáo» (no numbers in the log) |
| **AFTER — every road, any accuser (ONE function `rtNgBack(acc, mom, oiled)`, ONE key set `BAL.ngh.back`)** | **−10** | **−8** | **mother → accuser +40 and accuser → mother +30** | **level 2** (giáng possible) | **death** (same deathSentence, same reason words) | **«<Accuser> mang tội vu cáo phi tần: Sủng −10 · Danh −8 · <Mother> oán <accuser> +… · <Accuser> oán <mother> +….»** then the punish / death line (real numbers after pacing) |

Values adopted (no new number; each is today's value of one side, the heavier one per field):
- Sủng −10 / Danh −8 = `route.demandFail` (her demand + NPC↔NPC). The NPC→her side had none: a false accusation that costs nothing is the split itself.
- punish level 2 = rtNgWin's (NPC→her). Heavier + more dramatic (giáng possible); the punish line already says «vì vu cáo phi tần».
- oán 40 = `ngh.accOan`, direction mother → accuser (2 of 3 sites) **AND** the accuser's grudge toward the mother 30 = rtNgWin's `route.oan.ngWin`, now for every accuser (**Foreman E2 ruling 15:37Z: keep both directions, one key each, both in the line**).
- oiled and still cleared = death (rtNgWin's). The NPC side gets it whenever the oil was in the bowl and the blood mixed anyway.
- Keys: `BAL.ngh.back = {sung:-10, danh:-8, oan:40, oanAcc:30, pun:2}`; removed: `route.demandFail`, `ngh.accOan`, `ngh.accPun`, `route.oan.ngWin` (one core: nothing else reads them; her demand face prints `BAL.ngh.back`).
- Her side change (LIVE result moves): her own false demand now = punish level 2 (giáng possible) instead of cấm túc; her face «Nghiệm ngay thẳng» Mất row says so. NPC → her: the accuser now also loses Sủng/Danh.

### 0.3 #13 «Đổi bát» (N16 unit 2, not on this base)
`rtNgNpcRes(v,k,acc,oil,oiled)` gets a 5th arg `oiled` (= the bowl was oiled even if the oil was voided; default = `oil`). The N16 lander adds `X.oil` as that 5th arg in its rtNgNpcRes wrapper and calls `fin(sh, true)` in its PEND.rtNgNpc swap branch; no other N16 line changes. Written as a FOR N16 LANDER line in §4.

### 0.4 Not in this unit (noted)
- A guilty NPC mother's alum beats an NPC accuser's oil (rtNgNpcRes) but not her oil (PEND.rtNgNpc frame road: oil success = never mixes). Result rule, not backlash → foreman/parking lot.

Foreman E2 (15:37Z): plan OK + ONE change (keep BOTH oán directions, one key each, both in the line) → built so.

## 1. What changed (review/e2-backlash-parity 47c6e046)
- `dev/build/jroute.js`: new `rtNgOanOf(x,y)` + **`rtNgBack(acc, mom, oiled, pre)`** = THE backlash: `ap(acc, {sung, danh})`, `oanAdd(mom, acc, back.oan)` + `oanAdd(acc, mom, back.oanAcc)`, then `deathSentence(acc, «gian lận khi trích huyết nghiệm thân»)` if oiled else `punish(acc, «vu cáo phi tần», back.pun)`. The line is built from the REAL changes (after stat pace / oán pace / clamps): «<Accuser> mang tội vu cáo phi tần: Sủng −a · Danh −b · <Mother> oán <accuser> +c · <Accuser> oán <mother> +d.» (zero parts left out); printed when she is a party or her Tai mắt ≥ `BAL.ngh.seeMat` (the old NPC↔NPC rule), the punish/death line follows it.
  - `rtNgWin` → `rtNgBack(v, S, vach||N.oil)` (was oán 30 + punish 2 / death, no Sủng/Danh, no line).
  - `rtNgNpcRes(v,k,acc,oil,oiled)` → `rtNgBack(acc, v, oiled ?? oil, «X tâu xin nghiệm máu cho K của M; máu hòa. »)`; 5th arg `oiled` (default = oil). rtNgNpcAuto / jkh khNgNpc no longer print their own «máu hòa, X mang tội vu cáo» (rtNgBack prints the named line; both now use rtVn names).
  - `PEND.rtNgNpc` fin(shown, oiled) → «Máu hòa. <mẹ> quỳ khóc kêu oan.» + `rtNgBack(S, v, oiled)`; option face «Nghiệm ngay thẳng» Mất row prints BAL.ngh.back: «(Sủng −−−, Danh −−−, <mẹ>: oán +++, ngươi oán <mẹ> +++, tội nặng, có thể bị giáng)» (marks by the WORDING-GAIN layer).
- `dev/build/jbal2.js`: `BAL.ngh.back = {sung:-10, danh:-8, oan:40, oanAcc:30, pun:2}` + block comment; removed `accOan`, `accPun`. `dev/build/jbal.js`: removed `route.demandFail`, `route.oan.ngWin`. 0 references left (grep dev/build, dev/test, dev/measure).
- New `dev/test/backlash-parity.js`, `dev/measure/backlash-parity-probe.js`. Built index.html + sw.js. CHANGE.txt not touched (lander's line).

## 2. Backlash-parity test — `node dev/test/backlash-parity.js <root>`
Drives the real code of every road (scene stubbed, punish / death recorded not executed), CLEAN = honest bowl, OILED = oil in the bowl and the blood still mixed. Signature = Sủng | Danh asked | oán written (direction + amount) | punish level | death.
| kind | road | accuser → mother | BEFORE (base 89685454) | AFTER (47c6e046) |
|---|---|---|---|---|
| clean | A·B·D rtNgWin | NPC → her | 0 · 0 · accuser→mother 30 · lv 2 | −10 · −8 · mother→accuser 40 + accuser→mother 30 · lv 2 |
| oiled | A·B·D rtNgWin (she countered) | NPC → her | 0 · 0 · 30 · death | −10 · −8 · 40 + 30 · death |
| oiled | «Tố ngược» | NPC → her | 0 · 0 · 30 · death | −10 · −8 · 40 + 30 · death |
| clean | A rtNgNpcAuto | NPC → NPC | −10 · −8 · mother→accuser 40 · lv 1 | −10 · −8 · 40 + 30 · lv 2 |
| oiled | A rtNgNpcAuto (mother's alum) | NPC → NPC | −10 · −8 · 40 · **lv 1** | −10 · −8 · 40 + 30 · death |
| clean | B khNgNpc | NPC → NPC | −10 · −8 · 40 · lv 1 | −10 · −8 · 40 + 30 · lv 2 |
| oiled | B khNgNpc (mother's alum) | NPC → NPC | −10 · −8 · 40 · **lv 1** | −10 · −8 · 40 + 30 · death |
| clean | B·C PEND.rtNgNpc | her → NPC | −10 · −8 · 40 · lv 1 | −10 · −8 · 40 + 30 · lv 2 |
| oiled | #13 swap → rtNgBack | her → NPC | (n/a) | −10 · −8 · 40 + 30 · death |
Result: BEFORE differences inside a kind clean 1 · oiled 1 → **BACKLASH PARITY FAIL** (as expected); AFTER **clean 0 · oiled 0 · BACKLASH PARITY PASS**, 0 page errors (also PASS on the scratch merge with N16, §5).
Real lines (AFTER): «Phi X mang tội vu cáo phi tần: Sủng -10 · Danh -8 · Ngươi oán Phi X +10 · Phi X oán ngươi +10.» / «Ngươi mang tội vu cáo phi tần: Sủng -8 · Danh -8 · Quý phi Y oán ngươi +10 · Ngươi oán Quý phi Y +10.» (oán rises are paced by joanpace opUp to +10 a cause — the line prints the real value; Sủng by her sg pace.)

## 3. Probe — `node dev/measure/backlash-parity-probe.js <root> out 20 36` (20 lives × 36 months, same seeds; her ceremony answered «Bằng lòng», her offered demand card tapped «Nghiệm ngay thẳng»)
Idle and foe modes: **0 failed accusations in 20 lives either build** (a foe test on her innocent child is oiled 70 %; idle NPC tests ~1 per 20 lives, e2-blood-parity §3), and she is never offered a demand card in idle play. So the matched mode `road` (idle life; each month one clean failure is fired on each code with a fresh innocent child aged 2, random living accuser) measures who loses what:
| side (accuser→mother) | build | n | avg real Sủng | avg real Danh | mother→accuser oán | accuser→mother oán | punish | giáng |
|---|---|---|---|---|---|---|---|---|
| NPC → her | BEFORE | 36 | 0.0 | 0.0 | 0.0 | +8.1 | lv2 ×36 | 8 |
| NPC → her | AFTER | 36 | −2.3 | −7.3 | +6.8 | +6.4 | lv2 ×36 | 14 |
| NPC → NPC | BEFORE | 720 | −3.2 | −7.9 | +9.9 | 0.0 | lv1 ×720 | 0 |
| NPC → NPC | AFTER | 695 | −2.5 | −7.8 | +9.7 | +9.8 | lv2 ×695 | 280 |
| her → NPC | BEFORE | 720 | −0.6 | −1.5 | +9.0 | 0.0 | lv1 ×720 | 0 |
| her → NPC | AFTER | 695 | −0.7 | −1.3 | +8.6 | +9.1 | lv2 ×695 | 22 |
Read: after, every side pays every part (Sủng, Danh, both grudges, punish 2); before, NPC→her paid no Sủng/Danh and NPC/her accusers only cấm túc. Averages differ only by the real state of each life (an idle player's Sủng/Danh sit near 0 → clamp; her rank is low → giáng rarely possible; oán pace caps per day); the asked amounts are identical (§2). NPC→her n = 36 because her road state (S.rt) opens only in some lives. 0 run errors, 0 page errors.

## 4. Real taps (Fold 755x1000 + iPad 1180x820, scratch shots, looked at each)
- NPC accuses her (rtNgSet + PEND.rtNg, real tap «Bằng lòng nghiệm máu» → confirm): Sổ ghi «Trích huyết nghiệm thân: Bằng lòng nghiệm máu — Hai giọt máu hòa làm một. Hoàng thượng ôm Hoàng tử Vĩnh An vào lòng. Sủng +1 · Danh +5. Phi X mang tội vu cáo phi tần: Sủng -10 · Danh -4 · Ta oán Phi X +10. X bị cấm túc 3 tháng vì vu cáo phi tần.» (Fold, before the both-directions change) / iPad same with «Sủng -10 · Danh -4 · Ta oán Phi X +10 … bị cấm túc 2 tháng». Accuser stats in the save: Sủng 40→30, Danh 40→32 (pace on a fall varies by person).
- She accuses (PEND.rtNgNpc, real tap «Nghiệm ngay thẳng»): face Mất row shows «máu hòa — ta mang tội vu cáo (Sủng −−−, Danh −−−, Quý phi Y: oán +++, tội nặng, có thể bị giáng)» (both devices); Sổ ghi «Máu hòa. Quý phi Y quỳ khóc kêu oan. Ta mang tội vu cáo phi tần: Sủng -13 · Danh -8 · Quý phi Y oán ta +10. Ta bị giáng xuống Thường tại vì vu cáo phi tần.» (Fold) / «… Ta bị cấm túc 2 tháng vì vu cáo phi tần.» (iPad); header moved to match.
- Re-shot on Fold after the both-directions change (47c6e046): NPC → her «… Phi X mang tội vu cáo phi tần: Sủng -10 · Danh -4 · Ta oán Phi X +10 · Phi X oán ta +10. X bị giáng xuống Tần vì vu cáo phi tần.»; her → NPC «Máu hòa. Quý phi Y quỳ khóc kêu oan. Ta mang tội vu cáo phi tần: Sủng -10 · Danh -8 · Quý phi Y oán ta +10 · Ta oán Quý phi Y +10. Ta bị giáng xuống Đáp ứng vì vu cáo phi tần.»
- Same words both sides; no horizontal overflow; 0 page errors on all six runs. (The log layer prints «Ngươi» as «Ta» — the existing Sổ ghi rule.)

## 5. N16 #13 «Đổi bát» — FOR LE-2 / the N16 lander
Scratch merge of 47c6e046 + review/e2-n16-cards-u2-rv3-e2 e699bf6b: conflicts = index.html / sw.js (rebuild), dev/kit/KIT_REQUESTS.md (theirs), dev/build/assemble.py (LIVE list + N16's 6 card modules after jev3, as RV-E2-58 found), **dev/build/jroute.js PEND.rtNgNpc options** (resolve = N16's option lines + this branch's «Nghiệm ngay thẳng» Mất text from BAL.ngh.back). **Two N16 lines must change when it lands on this unit:**
1. `dev/build/jcardv2.js` rtNgNpcRes wrapper: `o.call(this,v,k,acc,X.swap?false:X.oil)` → `o.call(this,v,k,acc,X.swap?false:X.oil,X.oil)` (5th arg `oiled`: the accuser's oil was in the bowl even if the mother's swap voided it → death, as on her side).
2. `dev/build/jroute.js` PEND.rtNgNpc «Sai người nhỏ dầu vào bát» swap branch: `fin(sh)` → `fin(sh,true)` (her oil voided by the mother's swap and the blood mixes → the same oiled outcome).
Checked on that scratch merge: backlash-parity.js PASS (clean 0 · oiled 0); direct #13 check (cv2 swap forced): NPC accuser oiled + mother swaps → `rtNgNpcRes` shown, cv {swap 1, oil true} → **death sentence for the accuser**; her oil road + mother swaps → **death sentence for her** — mirror. card-deck / card-npc-play: see §6.

## 6. Other checks
- `node dev/test/blood-parity.js` on 47c6e046: split 0 · **BLOOD PARITY PASS** (the gate unit is untouched).
- `dev/test/suc-khoe.js`: the same 9 fails on base 89685454 and on this branch (incl. its «accuser no backlash» line, which never reaches the test: «NPC lệch sổ not tested» first) → pre-existing / stale test, not this unit.
- N16 scratch merge (§5): `card-deck.test.js` **ALL OK**; `card-npc-play.js 36` = cards on her 11, NPC 53, NPC CÔNG on her 2, NPC↔NPC 7, «#13 forced NPC-child test: plays true · test held true», 0 page errors, rc 0.
- QUICKCHECK 47c6e046 (`quickcheck.sh --runs 3`, vs LIVE 705128c6): **perf PASS** · render 218/238 ms · tab 376/374 · buổi 1407/1492 · tasks>200 21/21 · open 1885 ms · **old save ok** (LIVE save loads + plays a buổi, 0 errors). Core gates: all PASS except 90-button-crawl killed by the 600 s watchdog (rc 143; box loaded by my parallel probes/tests) and **92b-look-family FAIL 2 / 95-next-dead FIX-6 FAIL 4 = the same pre-existing LIVE fails RV-E2-58 found on LIVE 2d997dfd**. Re-run alone: `node dev/test/button-crawl.js --fast` → **BUTTON CRAWL PASS · fold · taps 106 · FAIL 0 (dead 0) · 721 s**.
- Removed-key scan: `demandFail|accOan|accPun|oan.ngWin` → 0 hits in dev/build, dev/test, dev/measure (only this report and an old PROGRESS file mention them).
- Not in this unit (noted, §0.4): a guilty NPC mother's alum beats an NPC accuser's oil (rtNgNpcRes) but not her oil (PEND.rtNgNpc oil road) — result rule, parking lot / foreman.
- Disk: rt-serve-build.sh not used (no deepen). Scratch worktrees deleted after the push.

## 7. Handover
Done; nothing left. Reviewer: run `node dev/test/backlash-parity.js .` (PASS) and on the base build (FAIL, split 1/1); probe `MODES=road node dev/measure/backlash-parity-probe.js <root> out 20 36`.
