# RV-E2-58 — review of review/e2-blood-parity 37f840fb (E2-BLOOD-PARITY)

Reviewer RV-E2-58, opus, session_01DgYSWkWGN915jD9qhGEPXX, depth 2, START_CTX ~3 %. Opened by FOREMAN E2 root-c1 session_01DgYSWnTfenCcHiR8z79tmA. Size BIG (rules / numbers).
rv branch **review/e2-blood-parity-rv-e2 89685454** = LIVE 2d997dfd + review/e2-blood-parity 37f840fb (which holds review/e2-roll-pct-rv-e2 f2ad8513) + LIVE 705128c6 merged at the end (kit-ton-rel-u, no overlap). Only built files conflicted (rebuilt; assets.json v from the current CDN index). No reviewer code fix needed.

PRIORITY #1 CHECK: OD L192, L1401 (nghiệm máu nhận thân, two-way), L1409 (lệch sổ → blood test), L2965 (rarity = owner after play) | main jroute.js rtNpcMonth / rtNgNpcAuto / rtMonth wrapper (LIVE 2d997dfd) | review/* review/e2-blood-parity 37f840fb (this unit), base review/e2-roll-pct-rv-e2 f2ad8513 (RV-E2-56 PASS), review/e2-n16-cards-u2-rv3-e2 e699bf6b (#13 đổi bát door) | claims E2-BLOOD-PARITY session_01DgYSWmYycbEAX6gWJRjAJt (author, done); no other reviewer.
KIT CHECK: reuses the existing rtOpt option cards, kitGameFrame bowl scene, punishment BÁO card; no UI part touched (no kit-std-scan delta possible: zero CSS/markup change).

## 1. Verdict: PASS 89685454 (descendant of origin/main 705128c6) ★ LAND READY — lands after e2-roll-pct (contained) and N16 unit 2

## 2. Laws touched
| law | result |
|---|---|
| 1 two-way | ✓ One gate rtNgFoeTry for her and every NPC mother (Hoàng hậu incl.). Gate test 14 split → 0. My own matched probe: the same foe, the same hostility → her tests ≈ NPC tests (table §3). NPC accuser now pays when the blood mixes, the same as she pays when she accuses (before: NPC accuser on road A paid nothing). |
| 4 one core | ✓ BAL.ngh.foe {age, rx, band} + BAL.route.frameOil / ngAuto; npcOil removed, 0 references left. Typed-number scan of the added jroute lines: none (only `||0`). |
| 6b real people | ✓ the test always has a named, living accuser (tf child included). |
| 3 clear result | ✓ real taps (§4): her test names the accuser and what each lost/gained; her demand names the mother and her own punishment. NPC↔NPC line names the accuser when the blood mixes (khNgNpc's text). |
| 7 / VANPHONG | ✓ no new words except khNgNpc's existing line; no %. |
| 9 / 10 / 12 | no UI change; Fold 755x1000 + iPad 1180x820 shots looked at: no overflow, 0 page errors. |
| 11 whole group | ✓ roads A–G tabled by the author; the gate family is closed. Backlash = a separate family (§5 b). |
| 16 / 18 | trait NOT widened (foreman ruling kept); no new road. |

## 3. Tests (run by me)
- `node dev/test/blood-parity.js`: branch → cases 60 · BEFORE split 14 · AFTER split 0 · AFTER open 12 · **BLOOD PARITY PASS**, 0 page errors. LIVE 2d997dfd → BEFORE split 14, no rtNgFoeTry (FAIL as expected).
- Own probe (scratch `probe58.js`, 80 lives × 36 months each; one foe F = the only Xảo quyệt; F has the SAME thiện cảm / oán toward her and toward NPC mother M; one untested child aged 2 each side, replaced after each test):

| mode | build | her child-months | her tests (oil) | NPC child-months | NPC tests (oil) | NPC lost / cleared | accuser named / punished when cleared |
|---|---|---|---|---|---|---|---|
| thiện cảm −100 + oán 100 | LIVE | 2732 | 31 (15) | 2732 | 7 (3) | 3 / 4 | 0 / 0 |
| same | branch | 2441 | 30 (13) | 2441 | 30 (12) | 19 / 11 | 30 / 11 |
| thiện cảm −100 only | LIVE | 2706 | 16 (5) | 2706 | 12 (6) | 7 / 5 | 0 / 0 |
| same | branch | 2594 | 14 (6) | 2594 | 13 (9) | 12 / 1 | 13 / 1 |
| oán 100 only | branch | 2395 | 25 (13) | 2395 | 32 (17) | 22 / 10 | 32 / 10 |
| both, M = Hoàng hậu | branch | 2447 | 33 (10) | 2447 | 30 (10) | 21 / 9 | 30 / 9 |
Read: on the branch her rate = the NPC rate in every mode (within noise), Hoàng hậu mothers included; on LIVE the NPC side needs age 3 (7 vs 31) and never names / punishes the accuser. 0 page errors, 0 run errors.
- N16 compatibility (scratch merge rv + e699bf6b; assemble.py union jsangnay + N16 modules, KIT_REQUESTS theirs — the N16 lander will meet the same assemble.py conflict vs LIVE, not this unit's): `card-deck.test.js` **ALL OK**; `card-npc-play.js 36` = cards on her 12, NPC 51, NPC CÔNG on her 6, NPC↔NPC 9, «#13 forced NPC-child test: plays true · test held true», 0 page errors. Own check: rtNgNpcAuto(M,k,F,oil) → cv2NgNpc is called for **accuser then mother** (clean and oiled) = the #13 accuser door now opens on road A.

## 4. Real taps (Fold 755x1000 + iPad 1180x820, scratch shots, looked at each)
- A — a foe forces the test on her innocent child (real rule rtNgFoeTry(S), only its first roll forced): dialog «Trích huyết nghiệm thân · Quý phi X là người tâu xin», option «Bằng lòng nghiệm máu» Có cơ, Tốn/Thành/Mất shown; pick → confirm → bowl scene «hòa làm một · Hoàng tử Vĩnh An là cốt nhục hoàng gia» → log «Hai giọt máu hòa làm một … Sủng +6 · Danh +5.» + «X bị giáng xuống Phi vì vu cáo phi tần» (Fold) / «X bị cấm túc 1 tháng» (iPad). Home bar Danh/Sủng moved to match.
- B — she demands the test on an NPC child (the ngn_ card's dialog), «Nghiệm ngay thẳng» Khó lường → blood mixes → BÁO «Cấm túc · ta · vì vu cáo phi tần · nhẹ · 1 tháng» + log «Máu hòa. <mẹ> quỳ khóc kêu oan; ngươi mang tội vu cáo.»
- no horizontal overflow, 0 page errors on both devices.

## 5. Author's §5 items — rulings
- **(a) danger() counts ghen only toward her → SEPARATE (core j28 audit / parking lot), not this unit.** It is the one harm measure of every NPC act (npcAct, jagharm, warn), not a blood-test rule; changing it moves every harm road. Numbers (scratch `ghen58.js`, 20 lives × 36 months idle): 0 of 6747 rival-months reach band 2 toward her (with ghen or with ghen zeroed: 0 / 0); NPC↔NPC 150 of 59746. So in idle play the ghen term opens no extra test against her; the split is not measurable here.
- **(b) backlash when the blood mixes → SEPARATE numbers unit, queued now (it is a real law-1 split, not a new feature, so not the parking lot).** Family = 3 sites over 4 roads: rtNgWin (she is the accused: road A foe, B lệch sổ, D witness report) vs rtNgNpcRes (an NPC is the accused: A, B) vs PEND.rtNgNpc fin (she accuses). Numbers today: she accuses an NPC and fails → Sủng −10, Danh −8, punish level 1 (cấm túc), mother's oán 40 (tap B); an NPC accuses an NPC and fails → the same (two-way ✓, newly true on road A thanks to this branch); an NPC accuses HER and fails → no Sủng/Danh loss, punish level 2 (may be giáng, tap A: «bị giáng xuống Phi»), oán 30 toward her, death if the oil is exposed (an NPC accuser caught oiling via the #13 swap pays only level 1). Not in this unit because: it is not the gate (who/when) the brief fixed; fixing it means one backlash for rtNgWin too, which changes her LIVE result on roads B and D as well — a whole-family numbers choice (which side's numbers win) for its own unit + review; this branch does not widen the split (it narrows it: road A NPC accuser went from no backlash to the same backlash she pays).
- **(c) she can demand with tư thông evidence, an NPC holding such evidence on her cannot → PARKING LOT (law 18; Foreman E may build it).** It is a new NPC decision road (agent/charge side), sharing no code with this gate. Evidence-driven NPC roads against her already exist: lệch sổ (B, khWorld) and the witness report (D, rtReport → rtNgSet), so the gap is only the «evidence items, no sighting» case.

## 6. Other checks
- Pre-existing, noted only: rtNgNpcAuto / khNgNpc «không hòa» line names the mother but not the accuser (same in both roads; her side names the accuser in the setup line); khNgNpc uses raw `.name`, rtNgNpcAuto uses rtVn mask; «<Phi> truyền: tuần sau trích huyết…» (a consort «truyền») on her side is LIVE wording.
- QUICKCHECK on 867758c5 (= rv before the last LIVE merge), `quickcheck.sh --runs 5`, INTERLEAVED vs LIVE 2d997dfd: **perf PASS** · render 222/231 ms · tab 363/399 · buổi 1448/1627 · tasks>200 24/23 · worst task 2706/3050 · open 2362 ms · **old save ok**. Core gates: G1–G3 + hooks PASS incl. 90-button-crawl (590 s, under the watchdog), except **92b-look-family FAIL 2** and **95-next-dead FIX-6 FAIL 4**. Re-run alone (no load) on branch AND on LIVE 2d997dfd: **both builds give the same FAILs** (92b: «Tâm trạng · Ngươi» panel title vs body «Tâm trạng · Ta» / Tiền truyện card, fold + iPad; 95: «stale S.mg … healed within 2000 ms» + «Sang buổi turns», fold + iPad) → pre-existing on LIVE, not this branch (no code in either path touched). FOR MAIN: 95-next-dead now FAILs on LIVE 2d997dfd too (it was not in the RV-E2-56 list).
- After merging LIVE 705128c6: blood-parity.js on 89685454 → split 0, PASS, 0 page errors (AFTER open 8 this run vs 12 before: the motive gate reads the new random court; the split stays 0). 705128c6 touches only j63/jk2b/KIT.md/kit-ton-row (kit tôn row) — no shared code, perf not re-run.
- Disk: rt-serve-build.sh line 23 already uses --depth=60 (no --deepen=300) — nothing to patch. Scratch worktrees deleted after the verdict.
