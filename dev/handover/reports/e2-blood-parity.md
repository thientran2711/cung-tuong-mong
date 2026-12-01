# E2-BLOOD-PARITY — one gate for the foe-forced blood test (law 1 two-way + law 4 one core)

Seat E2-BLOOD-PARITY (opus worker of FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA). Worker session_01DgYSWmYycbEAX6gWJRjAJt, depth 2. START_CTX ~4 % (own estimate; get_session reads 0).
Branch **review/e2-blood-parity** from review/e2-roll-pct-rv-e2 f2ad8513 (+ LIVE cda4109c).

PRIORITY #1 CHECK: OD L192 (minigame), L1401 (nghiệm máu nhận thân, two-way), L1409 (lệch sổ → blood test, two-way), L2965 (rarity after play) | main jroute.js rtNpcMonth :296 / rtNgNpcAuto :390 / rtMonth frame wrapper :410-411, jkh.js khWorld :127-139 | review/* review/e2-roll-pct-rv-e2 f2ad8513 (ngAuto one key, base), review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 đổi bát door = follows the test event, no own gate) | claims none on gate parity.
KIT CHECK: no UI part touched (background monthly rule + one log line's wording that already exists in khNgNpc).

## 0. TABLE BEFORE CODE (sent to Foreman E2 before coding)
### 0.1 Whole-group scan (law 11): every road that sets / holds a paternity blood test
| # | road | her child | NPC child | split? |
|---|---|---|---|---|
| A | **foe forces the test (monthly auto)** jroute rtMonth wrapper :411 / rtNpcMonth :296 + rtNgNpcAuto :390 | age ≥2; foe = any rival (Hoàng hậu incl.) Xảo quyệt AND **danger band ≥2 vs her**; motive gate «accuse»; tf child needs a foe; oil: innocent child roll(frameOil 70), tf child rtNgOil (35 if Xảo quyệt); accuser named (acc = foe → backlash when blood mixes) | age **≥3**; foe = non-queen rival Xảo quyệt AND **aff ≤ ghét**; motive gate «**frame**»; **tf child tested with NO foe**; oil roll(**npcOil 40**) any child; accuser **not passed** (acc null → no backlash, cv2 #13 accuser door never opens) | **YES — this unit** |
| B | lệch sổ (khWorld jkh :127-139) | one loop over moms=[her]+rivals: same khMotive + chOK + rtGateT accuse + accP; oil rtNgOil(acc) | same loop, same gate; oil rtNgOil(acc) | no |
| C | she demands a test on an NPC child (rtNgNpcCards / jkh «ngl_» card) | — | age ≥1, tt evidence ≥ need (or kidRumor / lệch sổ) | mirror = road B (lệch sổ) + road D for her; an NPC holding tt evidence on her does not demand a test outside B/D → **noted for foreman (a new road, feature freeze), not fixed** |
| D | witness of her affair reports (rtReport :122) | tf child, witness = real NPC | NPC affairs are exposed by their own roads (no tf-witness report) | trigger is her affair being seen; noted, not a gate split of this test |
| E | she asks for the test herself (:265) | self | NPC self-request: none | player-only choice; noted |
| F | N16 #13 «Đổi bát» door (e699bf6b jcardv2 cv2NgDoor) | opens for mother + accuser of a test that is SET | same, via rtNgNpcRes wrapper (X.acc) | no own gate; but **road A NPC passes acc=null → the NPC accuser's door can never open** → fixed by passing the foe as acc |
| G | jrd_dtq :589 «Xin ngài cho Thái y nghiệm máu» | a blood stain, not paternity | — | not in family |

### 0.2 Road A before → after (ONE function `rtNgFoe(m,k)`, ONE BAL key set `BAL.ngh.foe`, used by both sides)
| part | her before | NPC before | after (both) | why |
|---|---|---|---|---|
| age | ≥2 | ≥3 | ≥ `BAL.ngh.foe.age` = 2 | her side = LIVE value she plays (same choice as ngAuto: NPC moves to her numbers) |
| who may accuse | liveRivals(true) | liveRivals(false) (no Hoàng hậu) | liveRivals(true) minus the mother | the Hoàng hậu can accuse her, so she can accuse a consort |
| trait | Xảo quyệt | Xảo quyệt | Xảo quyệt (`BAL.ngh.foe.rx`) — NOT widened (foreman ruling) | |
| hostility | bandVT(f, her) ≥ 2 | aff(f,mother) ≤ netTh(f,"ghét") | bandVT(f, mother) ≥ `BAL.ngh.foe.band` = 2 | ONE measure: danger(v,t) = max(oán, −aff·affK, ghen if t = her) exists for every target; band 2 = BANDS «nặng» = the band that holds «accuse»/«frame»; «aff ≤ ghét» is one input of it |
| motive gate | rtGate(f,"accuse") | rtGateT(f,v,"frame") | rtGateT(f, mother, "accuse") | the act is the demand; same kind as road B |
| tf child | needs a foe | **no foe needed** | needs a foe both sides | law 6b real people: a test is demanded by a named, living accuser (her side LIVE rule); NPC tf children were 0 in 40 idle lives (e2-roll-pct §2), so the narrowing is ~0 in practice |
| roll | ngAuto tf 2 / ok .6 | same | same (unchanged) | |
| oil | innocent: frameOil 70; tf: rtNgOil | npcOil 40 any child | innocent: roll(`BAL.route.frameOil` 70); tf: rtNgOil(foe) — both | her value; `npcOil` key removed (one core) — **foreman: say stop if you want 40 kept instead** |
| accuser passed | acc = foe (backlash when blood mixes) | acc = null | acc = foe both (rtNgNpcRes backlash + cv2 accuser door) | law 1: the foe who loses pays on both sides |
| log line | — | «Nghe nói … bị tâu xin…» / «Tai mắt báo … nhỏ dầu» | names the accuser like khNgNpc («X tâu xin nghiệm máu … ; máu hòa, X mang tội vu cáo») | law 6b named person; same text as road B |
| NPC mothers tested | non-queen consorts only (rtNpcMonth skips `v.queen`) | — | every living rival mother incl. the Hoàng hậu (own loop in rtNpcMonth) | she is tested even when she holds the seat; one kid per mother per month (first untested child 2+, her rule) |

Foreman did not say stop within 20 min → built as tabled.

## 1. What changed (review/e2-blood-parity 37f840fb)
- `dev/build/jroute.js`: new `rtNgFoeKid(m)` / `rtNgFoe(m,k)` / `rtNgFoeTry(m)` (one rule, any mother); her monthly wrapper = `rtNgFoeTry(S)` → `rtNgSet(k, foe.id, oil)`; rtNpcMonth = `for v of liveRivals(true): rtNgFoeTry(v) → rtNgNpcAuto(v,k,foe,oil)`; rtNgNpcAuto passes the foe to rtNgNpcRes as accuser (backlash `demandFail` / oán `accOan` / punish `accPun` when the blood mixes — the same block khNgNpc already uses) and its «máu hòa» line names him/her («X tâu xin nghiệm máu cho K của M; máu hòa, X mang tội vu cáo.» = khNgNpc's line).
- `dev/build/jbal2.js`: `BAL.ngh.foe = {age:2, rx:"Xảo quyệt", band:2}` + the block comment (stale «frameAff / frameOil» note replaced).
- `dev/build/jbal.js`: `npcOil` removed (one oil number for a foe's frame: `frameOil` 70); `ngAuto` / `frameOil` comments point to the one rule.
- Built `index.html` + `sw.js`. New `dev/test/blood-parity.js`, `dev/measure/blood-parity-probe.js`.
- Why danger band (not «aff ≤ ghét»): `danger(v,t)` = max(oán, −thiện cảm·affK, ghen if t is her) is defined for every target and is THE harm measure NPC↔NPC already uses (j28 npcAct, jagharm, j28 «warn»: «accuse» sits in band 2 = BANDS «nặng»). «aff ≤ ghét» is not used by any other accusation road. Pre-existing inside danger(): ghen counts only toward her (an NPC's jealousy of another NPC is not in danger(), it is in motiveOK's sung-gap) — core j28, not this unit; listed §5.

## 2. Gate-parity test — `node dev/test/blood-parity.js <root>`
60 cases (age 1/2/3 × tf × trait × (thiện cảm, oán) ∈ {(0,0),(−40,0),(−100,0),(0,100),(−40,100)}), same accuser F, same numbers toward her and toward NPC mother M, roll forced:
| | split cases (her ≠ NPC) | open cases |
|---|---|---|
| BEFORE (LIVE formulas) | **14** (age-2 child: open for her only ×6; age 3 tf with no foe: NPC only ×6; aff −100 / oán 100 differences ×2) | — |
| AFTER (rtNgFoeTry) | **0** | 12 (age ≥2 + Xảo quyệt + band ≥2, tf and innocent alike) |
Her own column is identical before/after in all 60 cases (her rule = the reference). **BLOOD PARITY PASS**, 0 page errors (run twice).

## 3. Probe — `node dev/measure/blood-parity-probe.js <root> out 20 36` (20 lives × 36 months idle, same seeds, BEFORE = f2ad8513 build, AFTER = branch)
Denominator = child-months of an alive untested child 2+. Foe modes give her one child aged 2 (lover's child on odd seeds) and keep one rival F Xảo quyệt.
| mode | build | her child-months (tf) | her tests | NPC child-months | NPC tests (lost) | lives ≥1 NPC test |
|---|---|---|---|---|---|---|
| idle | before | 0 | 0 | 2320 | 0 | 0 |
| idle | after | 0 | 0 | 2403 | 1 (1) | 1 |
| foe: F thiện cảm −100 + oán 100 to every mother | before | 671 (339) | 5 | 2088 | 11 (5) | 10 |
| foe | after | 642 (345) | 13 | 2035 | 13 (10) | 11 |
| foe-aff: F thiện cảm −100, oán 0 | before | 688 (343) | 7 | 2199 | 11 (3) | 9 |
| foe-aff | after | 612 (325) | 9 | 2454 | 3 (3) | 3 |
Read: with a ready foe both sides now sit at the rate ceiling of BAL.route.ngAuto (her: 345 tf × 2 % + 297 × .6 % ≈ 8.7 expected → 13; NPC: 2035 innocent × .6 % ≈ 12.2 → 13); before, the NPC side needed age 3. NPC lost share 5/11 → 10/13 = oil 40 → 70 (her number). Her gate is unchanged (§2: identical in all 60 cases), so her 5 → 13 / 7 → 9 is noise of the non-deterministic harness (expected ≈ 9 per mode at 2 % tf / .6 % ok; pooled before 12, after 22). foe-aff: hatred alone (−100 → danger ≈ 60) reaches band 2 only for some accusers, so NPC tests 11 → 3 — the same bar her side always had. NPC tf children: 0 in 120 lives (so «tf needs a foe» changes nothing measurable). 0 page errors, 0 run errors.

## 4. Other checks
- N16 compatibility: merge of this branch + review/e2-n16-cards-u2-rv3-e2 e699bf6b: dev/build auto-merges (only index.html / sw.js conflict = rebuild). On that merged build: `card-deck.test.js` **ALL OK** ×2 (a first run while 2 probes loaded the box printed «2 FAIL», lines not kept; not reproduced in 2 quiet runs); `card-npc-play.js 36` = cards on her 11, NPC 41, NPC CÔNG on her 2, NPC↔NPC 15, **#13 forced NPC-child test: plays true, test held true**, 0 page errors. Scratch only.
- QUICKCHECK 37f840fb (full, coregates): G1–G3 + hooks 30–96 PASS except **90-button-crawl killed by the 600 s watchdog (rc 143)** and perf 3+3 FAIL on buổi 3150/1484 + worst task 3265/1547 (box loaded; buổi runs with 1–2 cards). Same pattern as e2-roll-pct (author) / RV-E2-56 first run. Re-runs: `node dev/test/button-crawl.js --fast` alone → **BUTTON CRAWL PASS · fold · taps 106 · FAIL 0 (dead 0) · 617 s**; perf INTERLEAVED 5+5 vs LIVE cda4109c (`quickcheck.js --runs 5`) → **QUICKCHECK PASS** · render 212/229 ms · tab 328/354 · buổi 1615/1694 · tasks>200 22/21 · open 2051 ms · **old save ok** (LIVE save loads + plays a buổi).
- No UI / face changed (law 9/10/12: no shots needed); the only player text = khNgNpc's existing «máu hòa» line reused (VANPHONG ok, no %, names via rtVn mask).

## 5. Left for the foreman (pre-existing, not this unit)
- danger(): ghen counts only toward her; NPC↔NPC jealousy lives only in motiveOK (sung gap) → her side reaches band 2 more easily than an NPC mother (core j28 rule shared by every harm act).
- Backlash when the blood mixes differs by road: her accuser (rtNgWin) oán `route.oan.ngWin` + punish 2 or death if oiled; NPC accuser (rtNgNpcRes) `demandFail` + oán `accOan` + punish `accPun` 1 (shared with lệch sổ). Same family, a numbers unit.
- Road C: she can demand a test on any NPC child with tư thông evidence; an NPC holding tư thông evidence on her cannot (only lệch sổ / witness roads) — a new road = feature freeze → parking lot.
