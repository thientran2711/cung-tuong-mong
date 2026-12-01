# RV-E2-43 — re-review of review/e2-n16-cards UNIT 1 (✓1–✓12) r2 d2de1663

Reviewer RV-E2-43 session_01DgYSWksfUwrpcp2ZsG9m5k, depth 6, child of FOREMAN E2 c5 session_01DgYSWq3grLdZrSyLcutQah. START_CTX ~3 %. Not the author (r2 author E2-N16-FIX session_01DgYSWp4hLRx6mpMw18nL8u).

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (sếp: build ALL 19) + sếp's list dev/handover/reports/n16-rare-cards.md (read in full, her words win) + reports/e2-n16-cards.md §UNIT 1 + «r2 fix» + the FAIL report e2-n16-cards-rv-e2.md (RV-E2-41) read in full | main LIVE da09b0f48f (rollback 2f27bb49f4): the reused LIVE sites checked in code: j55 tdImpPick/tdImpeach/tdDadT/tdDadClear/deA, j8 ap/punish/evA (deedCap)/night/nightGain/dieIf, jtruth deedAdd/deedSync, jtwoway fake pregnancy, jroute rtCaughtEsc/rtNpcEsc | review/*: review/e2-n16-cards d2de1663, -rv-e2 1540a82b (RV-E2-41 base), -u2 f8b4f839 (unit 2, not reviewed here), e-n15-phuc a7e94447 (inside the base) | claims: E2-N16-FIX (r2 author), RV-E2-41 FAIL.

KIT CHECK: reuses the deck card object, the kit deck door DOOR.deck + jone TIER rows, the kit line reader (optLine labelled path → kline), KIT_ACT_CATS data rows, log spans `g`/`r` only (no class/style of its own in jcardv.js). K-DECK-DOOR-RANGE is filed (dev/kit/KIT_REQUESTS.md:628) and jcardv.js does NOT touch the closed door face — no private stand-in (law 9 PASS). `REPORT_ONLY=1 node dev/test/kit-std-scan.js` (Fold + iPad): branch **FAIL 16 (2 rules)** = LIVE da09b0f4 **FAIL 16 (2 rules)** → nothing added by the branch. Checklist: dev/kit/KIT_CHECKLIST.md.

## Base
review/e2-n16-cards-rv2-e2 = d2de1663 + merge LIVE da09b0f48f (1 conflict: dev/build/assemble.py list → LIVE list (with jbalff.js, jffav.js) + jbalcd.js, jcard.js, jbalcv.js, jcardv.js at the end; index.html / sw.js rebuilt with dev/site/build_site.sh) = **5fb03019**, descendant of origin/main da09b0f4. Pushed. No reviewer code fix (the FAIL items are engine/design items for the author). Base for the fixer = 5fb03019.

## Tests (5fb03019)
| test | result |
|---|---|
| card-acts.test.js ×3 | 341/341 ×3, 0 page errors |
| same test on the OLD build (1540a82b, RV-E2-41 base) — old FAIL → new PASS | old **40 FAIL** (301/341) → new 341/341 |
| card-deck.test.js ×6 (two batches) | 5/6 ALL OK; 1 run «1 FAIL» (first batch, not reproduced in 5 reruns; same LIVE-jitter flake RV-E2-41 / the author saw) |
| card-npc-play.js ×6 | exit 0 ×6 (NPC CÔNG cards on her 1–8 per 36 months) |
| card-acts-taps.js real taps Fold 755x1000 + iPad 1180x820 | PASS both (door → «Thái hậu nhắc khéo · nhẹ» → card 1→0, named line, no overflow, 0 errors) |
| quickcheck --runs 5 vs LIVE da09b0f4, run ALONE | **QUICKCHECK PASS** 738 s, open 1971 ms, old save ok, perf median new/live: render 218/225, tab 361/364, buổi 1655/1732 ms, tasks>200 23/23 |
| my runtime probes (scratch, not committed): every card × tier, forced win + loss, her + target stats before/after vs the line; ✓6 fake; ✓7 NPC; ✓5 no-house; ✓9 servant / NPC; ✓11 NPC; ✓3 / ✓12 NPC | see verdict |

Shots looked at (scratch, deleted): fold-door / ipad-door (the «Mượn tay Thái hậu» door: 3 rows, Bại on each rolled row, nặng locked «Cần: đang chịu cấm túc hay khất bổng», Được «ta được Thái hậu ân xá»), hanhsu, after — both devices.

## RV-E2-41 items, verified at runtime
| # | item | verdict |
|---|---|---|
| 1 | Bại on every tier row | PASS — probe face of all 12 cards: every rolled row (odds < Rất vững) shows its real Bại; the sure rows (✓3, ✓5 vừa/nặng, ✓11) show the kit soft line, correct for Rất vững |
| 2 | no «chẳng được gì» | PASS (probe + shots) |
| 3 | ✓7 nặng one tap | PASS for her: win → life ends «Trốn khỏi cung» (S.fate); loss → LIVE rtCaughtEsc (my run: the newcomer's mercy, giáng + cấm túc 3 + Danh −10 + Sủng −13). NPC side FAIL → item 4 below |
| 4 | ✓10 real impeachment | PASS: overheard case scheduled in S.cvImp, on its month cvImpDue → LIVE tdImpeach («Sớ hặc tội …»); evidence via deA when the father is corrupt |
| 5 | ✓11 debt written | PASS: q72 `off:<clan>` +1 («thêm lá Ân tình của …»), the house's quý ngươi +15 |
| 6 | «Tâm» = mood bar | PASS (mbAdd; line prints the real push) |
| 7 | law 4 typed numbers | mostly PASS; leftover punish severities → item 5 below |
| 8 | ✓3 night + Kèm | PASS: nights +1, nightLog +1, conception possible; Kèm on the face, the home rival gains Sủng (named) |
| 9 | ✓8 thai / life | PASS (nặng: sảy thai in the test, Sức ≤ 0 → dieIf/die); evidence on a loss through deedAdd + evA return |
| 10 | ✓9 đại lễ + targets + NPC line | PASS: door only in FEST newyear/vantho months; her Tân Giả khố servant back in her staff + nợ ân; NPC frees a cold-palace consort and the line reaches her log |
| 11 | ✓5 bắt thư both ways + source | PASS: her caught letter → the most hostile rival holds evidence (+2, named); she catches an NPC's letter (test); source có thai HAY Sủng |
| 12 | givers named (law 6b) | PASS: S.court officers / nợ-ân people / house heads by name |
| 13 | minors | PASS (1 khắc ✓1 ✓6; ✓6 full name) |

## VERDICT: FAIL 5fb03019 (= d2de1663 + LIVE da09b0f4) — numbered list for the author

1. **Law 3 shown ≠ applied — the WHOLE result-line family** (the family that failed elsewhere today). The result lines (and the Thành words) print the BAL constant through fmt / cvFxW / balSg, not the change the game really applied after stat-pace (j8 `ap` → spG, `apply`). Only Tâm (cvTam) reads the real push. Runtime, forced win, her / the target before→after vs the line:
   | card · tier | line says | really applied |
   |---|---|---|
   | ✓3 Theo hầu ngự giá | Sủng +3, đêm Sủng +5 (= +8); home rival Sủng +3 | her Sủng +6; rival +1 |
   | ✓5 Về phủ tỉnh thân · nặng | Danh +5 | Danh +4 |
   | ✓7 Đưa một người · vừa | card line «Đức +4», same tap the apply log «Đức +5» | Đức +5 (two numbers for one change) |
   | ✓9 Xin tha | Đức +6 (+ apply log «Đức +5») | Đức +5 |
   | ✓10 Nghe lén (win) | Tâm cơ +3 | Tâm cơ +1 |
   | ✓11 Gả cung nữ | Đức +4 | Đức +3 |
   | ✓12 Bày đại yến | Danh +4, Sủng +2, khách thiện cảm +6 | Danh +3, Sủng +1, khách +5 |
   Right today: ✓1, ✓2, ✓4, ✓8 Sức, ✓10 loss, ✓7 nhẹ/vừa loss. Fix in the engine (one place, law 11): the line reads the REAL delta (snapshot the stat before/after each ap / apply / relAdd, as cvTam does for Tâm) for every key; add a gate to card-acts.test.js: per card × tier × win/loss, every number in the line = the stat change (her and the target). (Taps show it too: the same «Thái hậu nhắc khéo» line read «ngươi Danh +1» on Fold and «+2» on iPad.)
2. **✓5 «Về phủ tỉnh thân» promises a gain that is not given** (law 3): the face Thành «nhà mẹ đẻ thế lực +5» shows for a consort with no house (my life: origin cung nữ «cn», tdHouse(S) = null) — nothing is applied and the line silently drops it. Show that piece only when she has a house (or lock the tier with a «Cần»).
3. **✓6 «giả thai → chứng cứ +++» is not real** (law 6a / law 3): a rival with `fake` (LIVE jtwoway announce writes no deed) and no other deeds → deedCap 0 → evA returns 0: the line says only «không hề có thai», no evidence, while the face promised «ngươi nắm chứng cứ +++». The read mạch án IS the proof: write the deed (deedAdd on the faker, as the other cards do) before evA and print evA's return.
4. **✓7 two-way is silent / the report claims code that does not exist** (law 1, sếp: «Một phi khác trốn đi thì nàng có thể phát giác»): the r2 report says an NPC's flight can be SEEN by her (BAL.cva.dem.see + Tai mắt → the LIVE «Báo Cung Chính ti / Giúp nàng» card rtNpcEsc). In code `dem.see` is never read and rtNpcEsc is not called. Runtime: NPC win → the rival vanishes (alive=false, fled=1) with NO line in her log; NPC caught → sent to lãnh cung, NO line. Build the see roll (her chance to catch / report / help, the LIVE card) and log the flight / the capture to her.
5. **Law 4 leftovers**: punish severities typed in jcardv.js — ✓1 `e>=heavy?2:1`, ✓2 vừa `punish(x,…,1)` + `punishMonths(1)`, ✓10 `punish(p,"can dự chính sự",2)` (✓7 already uses BAL.cva.dem.sev). Move them to BAL.cva (mt.sev / th.sev / nl.sev).
6. Minor (fix with the above): ✓11 the line names the house head «nhà Tể tướng một vị Tể tướng» while the face names «Tể tướng Quách Tư Cung» (same person, two names; reads badly); ✓8 loss line prints «chứng cứ +0 về ngươi» when evA is capped (say no new evidence); ✓7 nặng Bại «lãnh cung hay ban chết» omits the LIVE mercy outcome (giáng + cấm túc) that really happened in my run.

What PASSES: RV-E2-41 items 1–13 as in the table (Bại on every rolled row, no «chẳng được gì», ✓7 nặng one tap for her, ✓10 real LIVE impeachment, ✓11 real nợ ân, Tâm = mood bar, ✓3 night, ✓8 thai/life, ✓9 đại lễ + Tân Giả khố + NPC line, ✓5 bắt thư both ways, named givers), law 2 shape, law 7, law 9 (no private part; K-DECK-DOOR-RANGE filed, no stand-in), tests above, quickcheck PASS, old save, real taps both devices.

## Next
Author fixes 1–6 on review/e2-n16-cards (base: merge review/e2-n16-cards-rv2-e2 **5fb03019**, which carries LIVE da09b0f4), adds the shown = applied gate (item 1) + the ✓6 fake / ✓7 NPC-seen / ✓5 no-house gates to card-acts.test.js, then RV READY again. Unit 2 (E2-N16-U2-2) should take item 1's engine fix too (same cvFxW / balSg lines). Lands with / after review/e-n15-phuc.
