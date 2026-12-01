# RV-E2-41 — review of review/e2-n16-cards UNIT 1 (✓1–✓12) 874448b0

Reviewer RV-E2-41 session_01DgYSWmHmpMk7Jm175r4S1X, depth 6, child of FOREMAN E2 c5 session_01DgYSWq3grLdZrSyLcutQah. START_CTX ~4 %. Not the author (author E2-N16-BUILD session_01DgYSWm7uF9ETfnjFzFgXTp).

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 (sếp: build ALL 19, unit 1 = 12) + sếp's list dev/handover/reports/n16-rare-cards.md (bc9aeeed) read in full | main LIVE 2f27bb49f4 (no card-act code; only the LIVE sites the author reuses: jroute.js:131–171 escape, jworld away, j71 feast, jpun coldFree, jmood mbAdd) | review/e2-n16-cards 874448b0 + review/e-n15-phuc a7e94447 (RV-E2-39 has posted no new -rv-e2; the -rv-e2/-r2/-r3 branches are RV-E2-8's older ones) | claims: E2-N16-BUILD row; reviewer = me.

KIT CHECK: the branch reuses the deck card object (deal() cards), the kit deck door DOOR.deck + jone TIER rows, KIT_ACT_CATS data rows, Kho bài kitRows, log lines. No private CSS / chip / row / frame: the only markup in jcardv.js is the standard log colour spans `<span class="g|r">`. KIT REQUEST K-HINT-PARDON-GAIN + K-HINT-RIVAL-SUC is filed (dev/kit/KIT_REQUESTS.md:182 on the branch). No home-made stand-in for those hints (the «nàng mất Sức N» wording is plain text through the existing kitHint).

## Base
review/e2-n16-cards-rv-e2 = 874448b0 + merge review/e-n15-phuc a7e94447 (clean) + merge LIVE 2f27bb49f4 (1 conflict: dev/build/assemble.py file list → union: LIVE list incl. jmaidacc.js, jktop.js + jbalcd.js, jcard.js, jbalcv.js, jcardv.js at the end; index.html / sw.js rebuilt with dev/site/build_site.sh) = **1540a82b**, descendant of origin/main 2f27bb49f4. No reviewer code fix (the FAIL items below are design/rule items for the author).

## Tests (on 1540a82b unless said)
| test | result |
|---|---|
| card-acts.test.js (874448b0 build, then merged build) | 262/262 PASS both, 0 page errors |
| card-acts.test.js on the LIVE build 2f27bb49f4 (old FAIL → new PASS) | exit 1 (no card-act engine: waitForFunction cvCards times out) → new PASS |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×3 | 2/3 PASS; run 1 exit 1 «NPC CÔNG cards on her 0» (36 mo; other runs 5 and 1) — stochastic low count, not caused by a code error (0 page errors); the gate sits on a rare count |
| card-acts-taps.js real taps Fold 755x1000 + iPad 1180x820 | PASS both (door → nhẹ row → card spent 1→0, named line, no overflow, 0 errors) |
| quickcheck --runs 5 vs LIVE 2f27bb49f4 | **QUICKCHECK PASS** (629 s; open 1856 ms; old save ok; perf median of 5 new/live: render 196/216 ms, tab 320/327, buổi 1409/1447, tasks>200 ms 19/18) |
| my face scan (all 12 cards in hand, Fold, the rows as she sees them; tool kept in scratch) | see FAIL 1–2 |

Shots looked at (scratch only, none in git): fold-door (the «Mượn tay Thái hậu» choice card, 3 rows), ipad-hanhsu, fold/ipad after.

## Laws, card by card (sếp's list vs the build, at runtime)
Name + rarity: all 12 names as listed (✓6 shortened to «Xem trộm mạch án», drops «ở Thái y viện» — minor); every card is deck family «Việc hiếm», grade «Hiếm», never in the random draw; Một lần except ✓4, ✓5 Thường trực. Law 2: every card is ONE flat set ≤3, one per tier, no nested tiers; a 2–3-tier set folds into one kit deck door (1 tap from Hành sự). Law 1: every card has an NPC play path (cvNpc, same need/cost/odds/effects); the line names the card when it lands on her. Law 7: odds words only, no %. Law 9: kit only (above).

## VERDICT: FAIL 874448b0 — numbered list for the author

1. **Law 3 (before) — the tier door rows lose the real «Bại»** (my Fold face scan of all 12): in the kit door rows the Hỏng of a rolled tier is missing or replaced by the kit's soft «Tốn công» line, although every card has its real lx:
   - ✓2 «Thái hậu nhắc khéo · nhẹ» (Có cơ): no BẠI row at all (real: Thái hậu → ta thiện cảm −6); «phạt chép kinh · vừa» and «ra mặt · nặng»: BẠI «Tốn công» (real: −6).
   - ✓8 «Thuốc nhạt / sai / hại» (Tùy duyên / Khó lường / Hiểm): NO BẠI on any tier — the real risk (đơn thuốc = chứng cứ về ngươi + oán, law 6a) is hidden before the tap.
   - ✓5 «Thư lậu về nhà · nhẹ»: no BẠI (real: Danh −5, thư bị bắt). ✓7 «Lẻn ra phố · nhẹ», «Đưa … · vừa»: no BẠI (real: bị bắt, cấm túc).
   Single (1-tier) cards show their BẠI correctly (✓1, ✓4, ✓6, ✓9, ✓10, ✓12). So the door path drops lx. Fix so every door row shows the same Bại as the plain card (or, if the TIER row renderer is the gap, a KIT REQUEST and the set waits) — then a whole-group scan of all card-act rows (law 11).
2. **Law 3 — rows that tell her the opposite**: ✓2 nặng «Thái hậu ra mặt» shows «THÀNH chẳng được gì · KÈM … được tha hình phạt đang chịu» (the pardon read as a cost; my scan) and on the real-tap shot «ĐƯỢC chẳng được gì / MẤT được tha …»; ✓7 nặng «Trốn hẳn khỏi cung» shows «THÀNH chẳng được gì». The kit request K-HINT-PARDON-GAIN is filed (correct, law 9), but a row that says the gain is nothing cannot land: either the kit part lands first (B), or a wording the CURRENT kit reads as a gain (the author did this for «nàng mất Sức N»). Also K-HINT-RIVAL-SUC: ✓2 nhẹ shows only «ta Danh ++», not the rival's Sủng −5 (the target's change is the card's main result).
3. **✓7 Đêm ra khỏi cung · nặng is not sếp's card + law 2 chain**: sếp's list: «Trốn hẳn: mở đường trốn mà KHÔNG phải chuẩn bị từng bước». Build: only sets the guard step (T.tc.prep.guard=1) of the LIVE escape road; she still has to do the other prep steps (maid, home, route, pass, cloth, drug) and then a night card — a multi-step chain (law 2 «NO MULTI-STEP CHAINS»). Make nặng ONE tap = the escape night itself (rtEscO odds with the card's help, rtFled / rtCaughtEsc), with Tốn/Được/Mất shown (Mất: bị bắt → lãnh cung hay ban chết, nhà liên lụy).
4. **✓10 Nghe lén — result not real (law 3 after, law 6)**: the line says «nhà <tên> sắp bị xét» but nothing happens to that family; evidence is created from a story that never exists. Sếp's effect: «kịp tránh xa phe sắp đổ, hoặc báo trước cho nhà mình». Build the listed effect (e.g. a real LIVE family/faction event or her dad's standing) or tie the knowledge to a real event in the game; never a named fact that does not exist.
5. **✓11 Xin chỉ ban hôn — claims a debt that is not recorded (law 3 after / law 6)**: face and line say «nhà ấy nợ (ngươi) ân tình», but no nợ ân entry is written (✓9 does write q72DebtAdd). Write the real ân tình (and the «mối ngoài cung» sếp lists), or drop the words. The report also claims «Tai mắt +» which the code does not give.
6. **«Tâm» from sếp's list replaced by other stats**: ✓5 nhẹ «Tâm tăng» → build Sức +; ✓5 vừa «Tâm và Sức tăng» → Sức only; ✓7 nhẹ «Tâm tăng» → Tâm cơ +2. The game has the mood bar (jmood mbAdd, «Tâm trạng»), which is what «Tâm» means here. Use it (numbers in BAL.cva).
7. **Law 4 typed numbers in jcardv.js**: `cvG().sung-10` (dai_yen door), `.slice(0,4)` (feast guests), `(v.sung||0)<20` (NPC dem_ra pick), `S.turn-3` (NPC rtEsc since). Move to BAL.cva.
8. **✓3 Theo hầu ngự giá vs list + report**: sếp: «có đêm thị tẩm»; Mất «việc trong cung bỏ ngỏ, kẻ ở nhà dễ ra tay». Build: Sủng +3 only, no night; Mất replaced by «phi tần ghen» and not shown on the face (Bại «chỉ uổng công · không mất gì khác» — while rivals' ghen really rises: law 3 before). The author's report table says «một đêm hầu» — not in the code. Add the night (the LIVE thị tẩm path) and show the real Mất.
9. **✓8 Thuốc hại (nặng)**: list «nguy cho thai hoặc mạng»; build = Sức −30 only. Nặng must reach the real thai / life risk (LIVE miscarriage / illness-death paths), shown on the face.
10. **✓9 Xin ân điển**: list: tha a cung nữ in Tân giả khố, người nhà, or a phi in lãnh cung; giver «vào dịp Vạn thọ hay Tết». Build: lãnh cung only, any month. Add the other real targets (or log a reshape note sếp can see) and tie the door to the đại lễ months. Also the NPC side never tells her (line only when x===S) — an enemy of hers freed should reach her log.
11. **✓5 Tin nhà two-way + source**: list «nàng có thể "bắt thư" của NPC» — not built (her letter caught only costs her Danh; no NPC holder involved, no way for her to catch an NPC's letter). Source «vua ban khi nàng có thai HAY ĐƯỢC SỦNG» — only pregnancy.
12. **Law 6b givers**: ✓7 sếp: «người giữ cửa Thần Vũ quen mặt nàng (một người có thật, có thể đổi phe)» — build gives the card from an unnamed «người gác cổng Thần Vũ». Same pattern for «một quan Khâm Thiên giám», «học trò của thái y», «một dược đồng», «tiểu thái giám hầu mực» (only the nợ-ân path names a real person, and ✓8/✓10 drop that name even then). Make the giver a real NPC (the nợ ân person, or a real staff NPC) and name them.
13. Minor: ✓1 and ✓6 «Tốn: 1 khắc» in the list, build 2 (BAL.cva.k vừa); ✓4 report says «the LIVE NPC omen now comes from the card too» — the j7 omen code is untouched (report wording); ✓6 name shortened.

What PASSES: deck integration (family/grade/source doors/season draw/Kho bài «Từ: <giver>»), law 2 shape (≤3, one per tier, one door, one tap), law 1 engine (same cvRun for NPCs), law 7, law 9 (no private part; kit request filed), old save loads (birth cards once), real taps both devices, card-deck ×3, no page errors.

Rarity (BAL.cva.src): as sếp ruled (~21:15Z) she tunes after playing; not judged here.

## Next
Author fixes 1–12 on review/e2-n16-cards (base: merge review/e2-n16-cards-rv-e2 1540a82b, which already carries LIVE 2f27bb49f4 + e-n15-phuc a7e94447), adds the face scan of every row (Bại present when odds < Rất vững; Được never «chẳng được gì») to card-acts.test.js, then RV READY again. Lands with/after review/e-n15-phuc.
