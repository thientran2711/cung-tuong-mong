# E2-N16-BUILD — the 19 N16 rare card-acts, built (review/e2-n16-cards)

Worker E2-N16-BUILD session_01DgYSWm7uF9ETfnjFzFgXTp, depth 5, child of FOREMAN E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz. START_CTX ~5 %.

PRIORITY #1 CHECK: OD L2965 (sếp 30/11 ~21:15Z: build ALL 19, the 12 ✓ first, reshape-not-drop, rarity tuned after she plays) + L2752–L2763 (deck, card natures, «a card never replaces an action», rare card-acts YES ≈10–15 with 3 tests) read verbatim | main LIVE 265b8b62: per-card LIVE site below (reused, not rebuilt) | review/*: review/e-n15-phuc 711f529f = the deck API (jcard.js CDC / cdTok / cdHand / cdSpend / season draw / Kho bài) — MERGED into this branch (d1523256), not copied | claims: none.

KIT CHECK: reuses the Hành sự deck card (the same card object rtCard / deal() cards use: n · t · c · o · k · w · l · x · lx · lock), the Kho bài kit rows (jcard cdLine / kitRows), log lines + result card (runOpt / kaOptNote). No new kit part.

## Base
review/e2-n16-cards = LIVE 265b8b62 + merge of review/e-n15-phuc 711f529f (Phúc duyên deck phase 1). assemble.py = LIVE list + jbalcd.js, jcard.js, **jbalcv.js, jcardv.js** at the end. **Lands with / after review/e-n15-phuc.**

## Design — ONE engine for 19 cards (before → after)
- A card-act is a card of the existing deck: family **«Việc hiếm»**, grade **«Hiếm»** (never in the random ban-thưởng draw: it comes only from its own real source), nature Một lần / Thường trực as the owner's ~02:35Z rule. It is drawn into the hand by the normal season draw (carry 10, draw 3) — so a rare card shows only some seasons.
- In her hand → its ONE flat set (≤3 cards, «<việc> · nhẹ|vừa|nặng») appears on **Hành sự** (home tab, ≤2 taps). Each card face = Tốn (khắc + bạc/Sức) · odds word · Thành · Hỏng (law 3 before); the result line names the real person and the real numbers (law 3 after). Target («nhắm») is auto-picked = the one most useful to her (owner 30/11 ~02:40Z row), named on the face.
- One tap = the whole result (no chains, law 2). Odds = BAL base − rank × BAL.cv.rankPen through the ONE odds path odA (law 4, law 5 harder as she climbs). Words only (law 7).
- **Source (law 6)**: each card has a real giver (Hoàng thượng / Thái hậu / Hoàng hậu / a thái giám or thái y who owes her an ân tình in the nợ ân ledger — the debt is repaid by the card / her family by birth). Monthly roll, gate + chance in BAL.cv.src. The token records the giver; Kho bài shows «Từ: <giver>». Used Một lần card = gone (Sổ ghi says why).
- **Two-way (law 1)**: NPC consorts get the same cards by the same gates (their own stats), draw them in the same season draw, and play them (BAL.cv.npcUse) — mostly on her when she is their worst enemy. The line names the card and what changed for her.

| # | Card (giver) | LIVE today → reused | Set on Hành sự (tier: effect) | Two-way: NPC on her |
|---|---|---|---|---|
| ✓1 | Mật tấu riêng với Hoàng thượng (Hoàng thượng / thái giám Dưỡng Tâm điện nợ ân) | jreignend.js:199 only in «Sớ phế lập» | vừa: dâng chứng cứ thẳng lên vua (cần chứng cứ về kẻ ấy) → kẻ ấy bị phạt theo chứng; hỏng: Sủng − | an NPC with evidence on her tâu thẳng → she is punished |
| ✓2 | Mượn tay Thái hậu (Thái hậu, khi đủ thương) | jroute.js:184 «Nhờ Thái hậu nói giúp» (Lối riêng only) | nhẹ: Thái hậu nhắc khéo (kẻ ấy Sủng −, ngươi Danh +) · vừa: phạt chép kinh (cấm túc) · nặng: Thái hậu ra mặt (ngươi được tha hình phạt đang chịu); hỏng: Thái hậu thương − | NPC borrows TH's hand on her |
| ✓3 | Theo hầu ngự giá (Hoàng thượng) | jworld.js:116 machine picks followers → B().away.folSung reused | vừa: chắc được theo hầu: Sủng +, một đêm hầu; kèm: phi tần ghen | rival takes the seat: she is not picked, rival Sủng + |
| ✓4 | Mượn lời Khâm Thiên giám (môn sinh của phụ thân; birth card of Tể tướng / Hàn lâm families) | j7.js:11/104 NPC→her only | vừa: điềm xấu chỉ vào cung kẻ ấy (Sủng −, trai giới); hỏng: Danh −, kẻ ấy oán | the LIVE NPC omen now comes from the card too |
| ✓5 | Tin nhà (thân phận / Hoàng thượng khi có thai) Thường trực | j67.js:249, jrd_ch.js:872 story steps only | nhẹ: thư lậu về nhà (Sức +; hỏng: Danh −) · vừa: mẹ vào cung thăm (Sức +, mẹ mang một món đồ thật) · nặng: về phủ tỉnh thân (Danh +, phụ thân nở mày; kèm: vắng cung Sủng −) | NPC meets her family (self); her letter may be caught by an NPC holder |
| ✓6 | Xem trộm mạch án (học trò thái y nợ ân / thái y tâm phúc) | none | vừa: đọc mạch án của kẻ ấy → biết thật có thai / giả thai (giả thai = chứng cứ) / bệnh; hỏng: Danh −, kẻ ấy oán | NPC reads her mạch án: her hidden pregnancy becomes known |
| ✓7 | Đêm ra khỏi cung (người gác cửa Thần Vũ) | jroute.js:131–171 escape road (only when tired of palace) → reused for nặng | nhẹ: lẻn ra phố một đêm (Tâm cơ +, một món đồ phố) · vừa: đưa một người ra khỏi cung (Đức +, cung nữ một lòng) · nặng: mở lối Trốn khỏi cung, gác cổng là đồng lõa (jroute T.tc prep.guard); hỏng: bị bắt, phạt | a rival slips out; she may catch her (chứng cứ) |
| ✓8 | Tráo thuốc ở Thái y viện (dược đồng có nợ) | jnroadm.js:32 NPC road only | on an ill rival: nhẹ thuốc nhạt (Sức −) · vừa thuốc sai (Sức −−) · nặng thuốc hại (Sức −−−); hỏng: đơn thuốc thành chứng cứ về ngươi (law 6a) | NPC switches HER medicine when she is ill |
| ✓9 | Xin ân điển ngày đại lễ (Hoàng thượng, khi được sủng) | j15.js:51/57 «Ân xá» Hoàng hậu only → jpun coldFree reused | vừa: xin tha một người ở lãnh cung (coldFree) → người ấy nợ ngươi ân tình, Đức +; hỏng: Sủng − | NPC frees HER enemy |
| ✓10 | Nghe lén ở Ngự thư phòng (tiểu thái giám hầu mực nợ ân) | none | vừa: biết trước nhà kẻ ấy sắp bị xét → chứng cứ, Tâm cơ +; hỏng: tội can dự chính sự (phạt nặng), Sủng − | NPC learns about her family → evidence on her |
| ✓11 | Xin chỉ ban hôn cho người của mình (Hoàng hậu / Thái hậu) | j42.js:458 maid road only | vừa: gả cung nữ thân tín vào nhà tốt → nhà ấy nợ ân tình, Tai mắt +, Đức +; kèm: mất cung nữ ấy (Nội vụ phủ đưa người mới) | a rival gets HER loyal maid married off |
| ✓12 | Bày đại yến ngoài lệ (Hoàng thượng giao lo yến) | j71.js:132 «Bày tiệc lớn» festival months only → BAL.eff.j71 numbers reused | vừa: yến ngoài lệ: Danh +, Sủng +, khách quý ngươi +; hỏng: Danh − | rival's feast: her ghen +, rival Danh + |
| 13 | Đổi bát nước nghiệm máu (thái y nợ ân) — RESHAPED: only inside the real crisis | jroute.js:345 «Sai người đổi bát nước» (needs a loyal maid) | when her child is to be tested: vừa: đổi bát (P.swap) without the maid need | an NPC accuser holding it drops the oil (N.oil) |
| 14 | Thử bằng kim bạc — RESHAPED (≠ THỦ «Bát bạc thử độc»: active, catches the poisoner) | jpoison.js:98 | nhẹ: BAL months: hạ độc on her khó thành hơn; a failed poisoner leaves chứng cứ | same for NPC holders |
| 15 | Theo Thái hậu đi lễ chùa ngoài cung (Thái hậu) | jkc only | vừa: Thái hậu thương +, Đức +, Danh +; tốn Sức | rival goes: rival Thái hậu thương + |
| 16 | Kêu oan trước điện — RESHAPED (trống Đăng Văn is for commoners; a consort cries injustice before the hall) | jrd_thd.js:625 story | vừa (only while punished): được giải cấm túc / khất bổng; hỏng: phạt thêm | punished rival is freed |
| 17 | Dò mật chỉ lập trữ — RESHAPED to knowledge only (no rank effect: off the throne path, test ②) | none | nặng: biết tên trong mật chỉ (if any), Tâm cơ +; hỏng: tội dòm ngó mật chỉ (phạt nặng) | NPC learns; nothing on her rank |
| 18 | Đổi thẻ ở Kính sự phòng — RESHAPED: one night only, never a standing bonus (≠ «Quen lối Kính sự phòng») | j2 KSP «Đút lót lật thẻ» (weeks) | vừa: đêm tới thẻ ngươi nằm trên mâm (one flip much likelier); hỏng: KSP khai ra, phạt nhẹ | rival's card swapped up: her flip chance that night falls |
| 19 | Cải trang nam nhi theo quân — RESHAPED: a palace escape ending (jkc.js:497 stays the khuê các ending) | jroute escape ending (rtEnd / over / rtCaughtEsc) | nặng (Đại tướng quân family or Sức cao): trốn theo quân ra ải → kết «Cải trang theo quân»; hỏng: bị bắt như trốn cung | a rival flees disguised (she is gone) |

Robot: dev/test/card-acts.test.js (each card: obtainable by its real source, playable by her, played by an NPC on her; Kho bài row; old save) + dev/measure/card-acts-rates.js (10 lives × N years: gets / plays / rates table). Tests Fold 755x1000 + iPad 1180x820 real taps, old saves, quickcheck vs LIVE.


## UNIT 1 — ✓1–✓12: RV READY 874448b0 (review/e2-n16-cards)
Commits: d1523256 (merge review/e-n15-phuc 711f529f onto LIVE 265b8b62; assemble = LIVE list + jbalcd.js, jcard.js) → 874448b0 (unit 1). Built (index.html, sw.js).
Files: dev/build/jbalcv.js (BAL.cva — NOTE the key is **BAL.cva**: BAL.cv already exists on LIVE, jbal.js:494, the coregate caught the clash), dev/build/jcardv.js (the engine + 12 cards), dev/test/card-acts.test.js, dev/test/card-acts-taps.js, dev/measure/card-acts-rates.js.

How it looks to her: a card-act in her hand = on **Hành sự** (1 tap from home): a 2–3-tier set is ONE kit deck door card (DOOR.deck road «hs» + jone TIER, exactly like «Nghỉ ngơi» / «Tai mắt»): tap → the kit choice card with ≤3 rows «<việc> · nhẹ|vừa|nặng», each with odds word, TỐN, THÀNH, KÈM (the card), BẠI, CẦN (lock reason); a 1-tier card-act is a plain deck card. Every set sits in ONE kit category (KIT_ACT_CATS data rows, so the words in a name never split a set). Rival named «nàng» on the face (the kit reads «nàng …» as the rival's change), named by name in the result line and in the card text.

Tests (all on 874448b0 build):
- dev/test/card-acts.test.js: **262/262 PASS**, 0 page errors (12 cards: deck card Việc hiếm/Hiếm; ≤3, one per tier; door for her → named giver; cvDoors gives through the season deck; door fold; every face Tốn/odds/Thành/Hỏng; every tier played win AND loss → card spent + named result line; every card played by an NPC holder, on her where it aims at a person, line names the card; Kho bài row; old save (no S.cd, no cvInit) loads).
- dev/test/card-acts-taps.js — **REAL TAPS Fold 755x1000 + iPad 1180x820: PASS both** (life as quickcheck NEWLIFE, then taps: welcome chest / notice ✕ → «Hành sự» tab → door «Mượn tay Thái hậu» → row «Thái hậu nhắc khéo · nhẹ» → card spent 1→0, result line «Thái hậu nhắc khéo <tên> trước mặt lục cung: Sủng -5 … Lá bài «Mượn tay Thái hậu» đã dùng»; cards inside the width, no horizontal overflow, 0 page errors). Shots looked at (scratch, not committed): Hành sự list, the door choice card (3 rows, nặng locked with «Cần: đang chịu cấm túc hay khất bổng»), after.
- Regressions: dev/test/card-deck.test.js **ALL OK ×3** (one earlier run had 1 FAIL «her poison odds on a đổi chén holder 8 → 8 … + LIVE jitter» — not reproduced in 3 reruns, the test itself names LIVE jitter; and «season: new hand» FAILED once → FIXED: card-act doors now open BEFORE the month's season draw, so a new card is in the carried deck for that draw); dev/test/card-npc-play.js PASS (20 months, her 5 / NPC 32 cards, 0 errors).
- **QUICKCHECK PASS** 874448b0 vs live 265b8b62 (core gates PASS, old save ok, perf median new/live: render 240/261 ms, tab 522/512, buổi 1753/1580, tasks>200 34/34).

Rates (dev/measure/card-acts-rates.js, 10 lives × 36 months on the real NPC tick; her side = an ACTIVE PROXY: an idle robot lets every stat decay to 0, so each month her stats are set back to a playing consort's middle values, odd lives rank 5 / even rank 3, 3 rivals kept envious; she plays one card-act a month when one is on Hành sự):

| card | her gets | from | her plays (win) | NPC gets | NPC plays on her | NPC plays on others |
|---|---|---|---|---|---|---|
| ✓1 mat_tau | 5 | Hoàng thượng 5 | 4 (1) | 6 | 0 | 5 |
| ✓2 th_tay | 4 | Thái hậu 4 | 4 (1) | 0 | 0 | 0 |
| ✓3 ngu_gia | 4 | Hoàng thượng 4 | 3 (3) | 11 | 0 | 9 |
| ✓4 ktg | 3 | một quan Khâm Thiên giám 3 | 6 (5) | 21 | 12 | 64 |
| ✓5 tin_nha | 3 | thân phận 3 | 17 (13) | 29 | 0 | 92 |
| ✓6 mach_an | 11 | học trò của thái y 11 | 9 (4) | 19 | 3 | 11 |
| ✓7 dem_ra | 4 | người gác cổng Thần Vũ 4 | 3 (1) | 8 | 0 | 6 |
| ✓8 trao_thuoc | 1 | một dược đồng 1 | 1 (0) | 6 | 1 | 4 |
| ✓9 an_dien | 4 | Hoàng thượng 4 | 0 (0) | 6 | 0 | 0 |
| ✓10 nghe_len | 9 | tiểu thái giám hầu mực 9 | 9 (7) | 11 | 1 | 5 |
| ✓11 ban_hon | 7 | Hoàng hậu 6, Thái hậu 1 | 7 (7) | 1 | 0 | 1 |
| ✓12 dai_yen | 8 | Hoàng thượng 8 | 7 (5) | 13 | 0 | 11 |

Honest limits of the rates run: «NPC plays on her» counts only cards that aim at a person; it is low for ✓1/✓2/✓8 because in the robot NPCs rarely hold evidence on her (✓1), rarely reach Thái hậu favour 45 (✓2: NPC th stays ~0–25), or she is rarely ill (✓8). Every one of them IS played on her in card-acts.test.js (forced state). ✓9 needs someone in lãnh cung (rare in 3 robot years). Rarity = BAL.cva.src / gate (sếp tunes after playing, OD ~21:15Z).

Reshapes inside unit 1 (law fits, nothing dropped): ✓3 the card gives the sure seat as its own trip (Sủng + BAL.world.away.folSung, rivals ghen) — it does not join a running world «away» event; ✓4 usable any season (the official «finds» the sign when asked); ✓11 for her the maid really leaves (newMaid by Nội vụ phủ, S.cvWed keeps the name, law 6c); NPC two-way = a rival marries off HER maid.

KIT: one KIT REQUEST filed (KIT_REQUESTS.md + FOREMAN_B_STATUS 30/11 ~23:20Z): **K-HINT-PARDON-GAIN + K-HINT-RIVAL-SUC** — kitHint reads «được tha / được giải cấm túc» as «chẳng được gì; nhưng …» (rows «Thái hậu ra mặt · nặng», «Quỳ trước điện kêu oan») and «nàng Sức −N» as her «Sức +» (worked around: «nàng mất Sức N»). Also seen (kit, not filed separately): a row shows only the first Được piece («Thái hậu nhắc khéo · nhẹ» THÀNH «ta Danh ++» without «Đối thủ: Sủng −−»).

## UNIT 2 — #13–#19: WIP on review/e2-n16-cards-u2 606eee14 (NOT RV READY) + HANDOVER (E2-N16-BUILD rolls over: context 49 % ≥ START 5 % + 40 %)
Order from FOREMAN E2 c5 (01/12 ~00:40Z): unit 1 FAILED RV-E2-41 (reports/e2-n16-cards-rv-e2.md) → the unit-1 fix is E2-N16-FIX session_01DgYSWp4hLRx6mpMw18nL8u on review/e2-n16-cards (base rv 1540a82b). Unit 2 lives on **review/e2-n16-cards-u2** (this worker must NOT touch unit-1 cards). When E2-N16-FIX posts RV READY, rebase unit 2 onto it, then RV READY to FOREMAN E2 c5 session_01DgYSWq3grLdZrSyLcutQah.

State of 606eee14 (= 874448b0 + one commit): dev/build/jcardv2.js (the 7 cards + their hooks, cvReg at load), assemble.py adds jcardv2.js after jcardv.js, card-acts.test.js (N = 19 when cvCaiWin exists; + kim bạc odds, đổi thẻ one week, đổi bát oil checks), card-acts-taps.js (+ a plain-card real tap «Thử độc bằng kim bạc»; setup clears random life cards like act-audit AA.hide), built. Results on that build: card-acts.test **362/362**, card-acts-taps **26/26 Fold + iPad**, card-deck ALL OK, card-npc-play 2/3 (one run «her side 0», stochastic, same as RV-E2-41 saw on unit 1). Quickcheck NOT done for unit 2 (stopped at the roll-over; the base changes anyway).

What the SUCCESSOR must do for the 7 cards (apply every RV-E2-41 lesson, foreman's list):
1. Law 3 «Bại» per tier: all 7 are one-tier plain cards today (no door) → check each face shows its real BẠI when odds < 100 (keu_oan, mat_chi, doi_the have lx; cai_trang lx = «bị bắt như trốn cung»). Add the face scan RV-E2-41 asks for to card-acts.test.js (Bại present when odds < Rất vững; Được never «chẳng được gì») over ALL 19.
2. No «chẳng được gì»: #16 keu_oan Thành «được giải cấm túc / khất bổng» reads «chẳng được gì» in the current kit (K-HINT-PARDON-GAIN) → find a wording the current kit reads as a gain, or wait for B. #17 mat_chi / #14 kim_bac / #13 doi_bat faces read OK (checked by kitHint probe).
3. One tap = whole result, no chains: #19 cai_trang already ONE tap = the escape night itself (rtEscO("doan")+BAL.cva.ct.bonus → cvCaiWin / rtCaughtEsc) — keep; its BAL bonus check. #13 is one tap inside the real crisis.
4. Real pending events only: #13 only while S.rt.ng is set and not held (real blood test). #16 only while really punished. #18 one week only (S.cvThe === wk()).
5. Debts written: none of the 7 claims a debt; keep it so (or write q72DebtAdd).
6. Sếp's word «Tâm» = the mood bar (jmood mbAdd, «Tâm trạng»): #15 le_chua could add Tâm via mbAdd (BAL.cva.le.tam) — check sếp's list text (n16-rare-cards.md row 15: no Tâm named → optional).
7. All numbers from BAL: jcardv2.js typed numbers to move: cai_trang NPC `(p.sung||0)<20`, `S.turn-3`, NPC odds `40`; mat_chi gate `cvG().tamco` ok; doi_the `cvG().bac*2` (the 2) → BAL.cva keys.
8. Named givers (law 6b): #13 «người hầu bát ở Thái y viện», #14 «cung nữ nếm thức ăn» (→ her real maid S.maid.name / staff NPC), #16 «một thái giám giữ cửa điện», #17 «thái giám giữ hòm mật chỉ», #18 «tiểu thái giám Kính sự phòng» (the nợ-ân ksp debtor already named when present), #19 «thân binh của phụ thân» → make each a real NPC (nợ ân person or a real staff NPC) and name them.
9. Two-way lines: NPC plays that touch her must reach her log (RV-E2-41 item 10 pattern): cvNpc today logs only when x===S or ngu_gia/dai_yen; for unit 2 check #18 (an NPC's swapped card lowers her night share → tell her), #19 / #7-style NPC escape (jroute logs it), #16 (an enemy freed → tell her).
10. Then: build_site.sh, card-acts.test (19), card-acts-taps Fold+iPad, card-deck ×3, card-npc-play, quickcheck vs LIVE (bash dev/tools/quickcheck.sh, ~35 min, run alone), rates `node dev/measure/card-acts-rates.js dev/index.html 10 36` (19 rows), report § UNIT 2, RV READY line at END of FOREMAN_E_STATUS.md + send_message to FOREMAN E2 c5.
Tools: worktree how-to — sparse worktree under /home/user/wt, fetch --depth=30 with refspec under flock /home/user/wt/fetch.lock; the real-tap test needs the CDN (it only aborts audio/video). BAL key is **BAL.cva** (BAL.cv is LIVE's own).


## UNIT 1 — r2 FIX of RV-E2-41 FAIL (E2-N16-FIX session_01DgYSWp4hLRx6mpMw18nL8u, depth 6, worker of FOREMAN E2 c5) — RV READY review/e2-n16-cards d2de1663 (code 55caa077 + test-stability commit d2de1663)

PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 + sếp's list dev/handover/reports/n16-rare-cards.md read in full (her words win) + RV-E2-41 FAIL report read in full | main LIVE 2f27bb49f4 (inside the base): reused, not rebuilt — j55 tdImpPick / tdImpeach / tdDadT / tdDadClear / deA (✓10), jroute rtCaughtEsc / rtEnd / rtStat / rtNpcEsc card (✓7), j8 night / nightGain / dieIf / die + the j8 «Bỏ xạ hương» miscarriage shape (✓3, ✓8), jmood mbAdd + jemo emoSet (Tâm), j72 q72DebtAdd / q72A off|sv|rv (✓9, ✓11), jpromob FEST newyear / vantho months (✓9), jagstaff asOut «tgk» (✓9), jtruth deedAdd / evA return (law 6a), S.court real officers (✓4 ✓6 ✓7 ✓8 ✓10 givers), jone `kline` (K-TIER-RANGE) for the face | review/*: none for these fixes (the K-HINT kit parts are not built on any review branch: `git ls-remote` review/*kit* + FOREMAN_B_STATUS L996) | claims: E2-N16-BUILD (unit 2, session INACTIVE — send_message refused at my start; foreman to relay) + RV-E2-41 (FAIL) rows.

KIT CHECK: reuses the deck card object, the kit deck door DOOR.deck + jone TIER rows, the kit line reader (j25 optLine labelled path → kitParse rows Tốn · Thành · Kèm · Bại, jone `kline`), kitHint / doorHint for «Gợi ý», KIT_ACT_CATS data rows, log lines. No new CSS, chip, row or frame. One KIT REQUEST filed: **K-DECK-DOOR-RANGE** (dev/kit/KIT_REQUESTS.md 01/12 + END of FOREMAN_B_STATUS) — the CLOSED face of every deck tier door (also LIVE ones) shows the way names + «Bại: Tốn công, không được gì»; the rows inside the door are right.

Base: review/e2-n16-cards-rv-e2 1540a82b (= 874448b0 + e-n15-phuc a7e94447 + LIVE 2f27bb49f4) → 55caa077 (one commit), pushed to review/e2-n16-cards (fast-forward of 874448b0). Files: dev/build/jcardv.js, dev/build/jbalcv.js, dev/test/card-acts.test.js, dev/test/card-acts-taps.js (a re-paint no longer crashes the tap), dev/kit/KIT_REQUESTS.md, index.html + sw.js rebuilt. Unit-2 cards not touched.

### The engine fix behind items 1–2 (law 3 before)
Root cause: the card line was «<gain> · kèm: tốn lá …»; a line that holds a «kèm:» label takes j25 optLine's LABELLED path, which never appends `lx` → every TIER DOOR ROW (they read optLine) lost its Bại («Tốn công»), and the unlabelled gain was split by sign (the rival's «nàng Sủng −5» read as a Tốn, «được tha …» as Kèm). Plain cards (j19 cardH, Bại from lx) were right. Fix: each card-act carries its own labelled kit line `kline` = optLine of «thành: … · kèm: …, tốn lá · hỏng: …» (jone already makes every face read `kline`); `x` keeps the old form for the plain card. Pieces are worded so the current kit reads them right (no private part, law 9).

### Before → after, item by item
| # | RV-E2-41 item | before (874448b0) | after (55caa077) |
|---|---|---|---|
| 1 | law 3: tier door rows lose Bại | ✓2 nhẹ none, vừa/nặng «Tốn công»; ✓8 ×3 none; ✓5 nhẹ none; ✓7 nhẹ·vừa none | every row of every set shows its real Bại (scan below); gate in card-acts.test.js: Bại present + not «Tốn công / chỉ uổng công» whenever odds < Rất vững |
| 2 | rows that say the opposite | ✓2 nặng «THÀNH chẳng được gì · KÈM được tha»; ✓7 nặng «chẳng được gì»; ✓2 nhẹ only «ta Danh ++» | ✓2 nặng THÀNH «ta được Thái hậu ân xá» (result line names what ended: «hết cấm túc (còn N tháng), hết khất bổng»); ✓7 nặng THÀNH «ra khỏi cung, sống đời thường dân (kết thúc kiếp này)»; ✓2 nhẹ THÀNH «nàng Sủng −−, ta Danh ++»; ✓2 vừa THÀNH «nàng bị phạt chép kinh (cấm túc 1 tháng), nàng Sủng −−» (+ real BAL.cva.th.vua.sung) |
| 3 | ✓7 nặng = chain | set prep.guard; she still had 6 prep steps + a night card | ONE tap = the escape night: odds BAL.cva.dem.o.nặng (30 − rank pen, «Hiểm»), win → LIVE ending «Trốn khỏi cung» (rtEnd tc_lien, cha −dadCut), loss → LIVE rtCaughtEsc (ban chết / lãnh cung / the newcomer's mercy); Kèm «nhà mẹ đẻ bị liên lụy». NPC: flees now (fled) or is caught (escDeath / punCold); she may SEE her slip out (BAL.cva.dem.see + Tai mắt) → the LIVE «Báo Cung Chính ti / Giúp nàng» card (rtNpcEsc) |
| 4 | ✓10 fake «sắp bị xét» | named a fact that never happened | the case = the LIVE coming impeachment (j55 tdImpPick, one pick a month), lock «triều đình chưa có sớ hặc nào sắp dâng» when none; win → it is heard for real BAL.cva.nl.due months later (cvImpDue → tdImpeach, «Sớ hặc tội …»); her father corrupt → chứng cứ tham ô on the house (deA, as the LIVE probe), clean → «sổ sách sạch»; the case is HER house → «báo trước cho nhà mình»: tdDadClear (sếp's second effect) |
| 5 | ✓11 debt not written | words only; report claimed «Tai mắt +» | the maid marries into a REAL house (trS, the one that likes her most, not hers): q72DebtAdd(off:<clan>) + that house's thiện cảm +BAL.cva.bh.af (her «mối ngoài cung»); face + line name the house. «Tai mắt +» removed from the claims |
| 6 | «Tâm» | Sức / Tâm cơ | «Tâm» = her mood bar (jmood mbAdd; the line prints the REAL push after saturation); NPC: the Vui feeling (emoSet, BAL.cva.emoV). ✓5 nhẹ Tâm +6, vừa Tâm +8 · Sức +6, nặng Danh +8 · Tâm +6; ✓7 nhẹ Tâm +6 |
| 7 | law 4 typed numbers | sung−10, slice(0,4), sung<20, S.turn−3 | BAL.cva.gate.yenSung, yen.guests, dem.npcSung; S.turn−3 gone (the NPC escape resolves in the tap). Static scan of jcardv.js: no typed number left but 100 (sure-odds sentinel) / tier counts |
| 8 | ✓3 night + Mất | Sủng only; Bại «không mất gì» while ghen rose | win = Sủng +folSung AND one real night (j8 nightGain + night(): Ân tình, can conceive); Kèm on the face «việc trong cung bỏ ngỏ: kẻ ở nhà thừa cơ gần ngài, phi tần ghen» = what happens (the rival most hostile gains BAL.cva.ngu.home.sung, named in the line; ghen up) |
| 9 | ✓8 nặng thai/life | Sức −30 only | nặng: Sức −30; pregnant → sảy thai (the j8 xạ hương shape); Sức ≤ 0 → dies (dieIf / die); target may be ill OR pregnant (an-thai medicine); nhẹ/vừa: illness longer (BAL.cva.tt.illM). Failure = a real deed (deedAdd) → evidence via evA's return (law 6a) |
| 10 | ✓9 targets + đại lễ + NPC line | lãnh cung only, any month, NPC line silent | door only in the Tết / Vạn thọ month (FEST, BAL.cva.ad.fest); targets: her servant in Tân Giả khố (asOut «tgk» now kept in S.cvTgk, law 6c) → back to her staff + nợ ân; her father's house after an impeachment cost it (S.cvFam) → thế lực back; a phi in lãnh cung → coldFree + nợ ân. NPC: frees the one most hostile to her; the line always reaches her log («… vốn thù ngươi»). Limit: an NPC's own servants sent to Tân Giả khố are not tracked (LIVE drops them) — noted |
| 11 | ✓5 bắt thư + source | her letter only cost Danh; source = pregnancy only | her caught letter → the rival most hostile holds chứng cứ on her (named); an NPC's caught letter → SHE may catch it (BAL.cva.nha.catch + Tai mắt) and holds the evidence (line in her log); the smuggled letter is a real deed (deedAdd). Source: có thai HAY được sủng (gate.sung). vừa / nặng are what the card grants (sure); only the leaked letter rolls |
| 12 | givers law 6b | «người gác cổng Thần Vũ», «một quan Khâm Thiên giám», «học trò của thái y», «một dược đồng», «tiểu thái giám hầu mực», «thân phận» | real named people: ✓4 the head of her (or the holder's) house / the house that likes her / the nợ-ân official «… (môn sinh ở Khâm Thiên giám)»; ✓6 «học trò của <Thái y S.court.ty>» or the nợ-ân doctor; ✓7 «<S.court.ped> (thái giám Nội vụ phủ, quen người gác cổng Thần Vũ)» — he can turn: her «quý ngươi» with him under BAL.cva.dem.turn → he is the one who reports her on a failure; ✓8 «dược đồng dưới tay <Thái y>» / the nợ-ân doctor (named, was dropped); ✓10 «tiểu thái giám hầu mực dưới tay <Tổng quản>» / the nợ-ân eunuch (named); birth cards «<head of the house> (nhà mẹ đẻ)» |
| 13 | minors | ✓1 ✓6 2 khắc; ✓4 report wording; ✓6 short name | 1 khắc (BAL.cva.kc); ✓6 «Xem trộm mạch án ở Thái y viện»; ✓4: the LIVE j7 omen is NOT moved onto the card (j7 untouched) — the card is a second, two-way road, the old wording in §UNIT 1 was wrong |

### LAW 11 — face scan of all 12 (Fold 755x1000, rows as she sees them; tool kept in scratch, the gate is in card-acts.test.js)
| card · tier | odds (scan life) | THÀNH | BẠI |
|---|---|---|---|
| ✓1 Dâng mật tấu | Có cơ | nàng bị xử theo chứng cứ ta nắm | vua cho là gièm: ta Sủng −−− |
| ✓2 nhắc khéo · nhẹ | Có cơ/Vững | nàng Sủng −−, ta Danh ++ | Thái hậu → ta: thiện cảm −− |
| ✓2 chép kinh · vừa | Tùy duyên/Khó lường | nàng bị phạt chép kinh (cấm túc 1 tháng), nàng Sủng −− | same |
| ✓2 ra mặt · nặng | Khó lường | ta được Thái hậu ân xá | same |
| ✓3 Theo hầu ngự giá | sure | Sủng ++, một đêm thị tẩm | (sure: soft) · KÈM việc trong cung bỏ ngỏ, phi tần ghen |
| ✓4 Điềm xấu | Khó lường | nàng Sủng −−−, trai giới 1 tháng | lộ ra: mê tín hại người, Danh −−−, nàng oán |
| ✓5 Thư lậu · nhẹ | Có cơ | biết tin nhà, Tâm +++ | thư bị bắt: mang tiếng, Danh −−, kẻ bắt được nắm chứng cứ ++ |
| ✓5 Mẹ vào thăm · vừa / Về phủ · nặng | sure | Sức ++, Tâm +++, một món đồ / Danh +, Tâm +++, nhà mẹ đẻ thế lực +++ (KÈM vắng cung Sủng −−) | (sure) |
| ✓6 Đọc mạch án | Khó lường | biết thật có thai / bệnh; giả thai → chứng cứ +++ | bị bắt gặp: Danh −−, nàng giận |
| ✓7 Lẻn ra phố · nhẹ / Đưa người · vừa | Có cơ / Khó lường | ra phố, Tâm +++, một món / người thân ra cung, Đức ++, cung nữ thiện cảm +++ | bị bắt ở cổng: cấm túc 1 tháng |
| ✓7 Trốn hẳn · nặng | Hiểm | ra khỏi cung, sống đời thường dân (kết thúc kiếp này) · KÈM nhà mẹ đẻ liên lụy | bị bắt: lãnh cung hay ban chết, nhà liên lụy |
| ✓8 nhạt / sai / hại | Tùy duyên / Khó lường / Hiểm | nàng Sức −6 ốm thêm 2 tháng / −15 thêm 1 tháng / −30, mang thai thì sảy thai, Sức cạn thì mất mạng | dược đồng bị bắt, đơn thuốc thành chứng cứ: nàng nắm chứng cứ +/++/+++ về ta, oán |
| ✓9 Xin tha | Tùy duyên | (target) rời lãnh cung / ra Tân Giả khố / phụ thân phục chức, nợ ta ân tình, Đức +++ | xin cho kẻ vua không ưa: Sủng −− |
| ✓10 Nghe lén | Khó lường | biết trước sớ của nhà X nhắm vào cha nàng (1 tháng nữa), tham ô → chứng cứ ++ về nhà nàng, Tâm cơ +++ | bị bắt: can dự chính sự, Sủng −−−, cấm túc hay giáng |
| ✓11 Gả cung nữ | sure | người nhà <house>: nợ ta ân tình, thiện cảm +++, Đức ++ · KÈM mất cung nữ <name> | (sure) |
| ✓12 Bày đại yến | Có cơ | Danh ++, Sủng ++, 4 vị khách thiện cảm ++ | món hỏng, khách chê: Danh −− |
Shots looked at (scratch, not in git): fold-door / ipad-door (the «Mượn tay Thái hậu» choice card: 3 rows, Bại on each, nặng locked with Được «ta được Thái hậu ân xá»), hanhsu, after — both devices.

### LAW 11 list for UNIT 2 (7 cards, author E2-N16-BUILD — not edited by me)
Every unit-2 card must pass the same gates now in card-acts.test.js (they run on all CV ids): (a) the face is the engine's `kline` — write T[5] (Thành) / T[6] (Bại) / T[9] (Kèm) in the kit-readable form: a rival's change with «nàng …» in front, her gain without KRED words (phạt, cấm túc, mất, tội, bị …) — e.g. ✓16 «Kêu oan»: «ta được ân xá», not «được giải cấm túc»; (b) Bại real on every tier under Rất vững (✓13 đổi bát, ✓15 lễ chùa, ✓16, ✓17, ✓18 need their lx); (c) no named fact that does not exist (✓17 «biết tên trong mật chỉ» only if S.heir / a real mật chỉ exists); (d) every number in BAL.cva (✓14 kim.m/band/catch, ✓18 the.add already there); (e) givers = real named people (thái y nợ ân → name; Thái hậu; S.court officers), never a bare post; (f) evidence only through a real deed (deedAdd) and lines read evA's return; (g) «Tâm» = mbAdd; (h) ✓19 nặng = one tap like ✓7 nặng (reuse cvFlee-style ending).

### Tests (55caa077)
| test | result |
|---|---|
| card-acts.test.js (new gates: face scan of every row, givers named, đại lễ month, real effects ✓3 ✓5 ✓8 ✓9 ✓10 ✓11, 1 khắc) | **341/341 PASS**, 0 page errors |
| same test on the OLD build (1540a82b jcardv/jbalcv) — old FAIL → new PASS | **40 FAIL** (the 40 gates of items 1–13) → all PASS |
| card-deck.test.js ×3 | exit 0 ×3 (ALL OK) |
| card-npc-play.js ×3 | exit 0 ×3 |
| card-acts-taps.js real taps Fold 755x1000 + iPad 1180x820 | PASS both: door → «Thái hậu nhắc khéo · nhẹ» → card 1→0, named line, no overflow, 0 errors |
| quickcheck --runs 5 vs LIVE 2f27bb49f4 | run 1 FAIL only on worst long task 2685 vs limit 2632 ms (other tests were running at the same time); run 2 alone: **QUICKCHECK PASS** 647 s, open 1962 ms, old save ok, perf median new/live: render 210/221, tab 388/404, buổi 1740/1785 ms, tasks>200 23/21 |
| card-acts.test.js ×3 after d2de1663 | 341/341 ×3 (two test flakes reported by E2-N16-U2-2 fixed in the test: a real house likes her for ✓4/✓11 givers; the ✓10 case target has a real house; r2 rival has a deck) |

Notes: main has moved past 2f27bb49f4 (origin/main b8f2bd02 at 01:01Z); a land needs the usual re-merge with LIVE (assemble list: LIVE list + jbalcd, jcard, jbalcv, jcardv at the end). Lands with / after review/e-n15-phuc.

## UNIT 2 r2 — #13–#19 (E2-N16-U2-2 session_01DgYSWmLk9nEa4ULj5e3N2C, depth 6, START_CTX ~4 %)
PRIORITY #1 CHECK: OD L2965 (sếp: build ALL 19, reshape-not-drop) + sếp's list reports/n16-rare-cards.md §B (rows 13–19) + RV-E2-41 report read in full | main LIVE 2f27bb49f4 (reused: jroute rtNg / rtNgSleight / rtHeat / rtCaughtEsc / NPC escape (npc_fled), j8 nightCh / punish / deathSentence, jpun punCold, jmood mbAdd, j68 A6 court people S.court, j72 q72Dad / nợ-ân ledger, jemoact staffOf) | review/*: review/e2-n16-cards-rv-e2 1540a82b (merged), review/e2-n16-cards (unit-1 fix by E2-N16-FIX, not pushed yet at this time) | claims: E2-N16-BUILD row → me.
KIT CHECK: reuses the deck card object (deal() cards via cvCards), kit card rows (kaRows Thành / Bại / Cần / Kèm, the «class g» gain convention of j15 / jaccr), result card + Sổ ghi log lines. No new kit part, no private CSS. kit-std-scan: not run (no UI part changed; the faces are the existing card rows).

Branch review/e2-n16-cards-u2: 606eee14 (WIP) → d8281d6b (merge review/e2-n16-cards-rv-e2 1540a82b = LIVE 2f27bb49f4 + e-n15-phuc a7e94447; assemble = LIVE list + jbalcd, jcard, jbalcv, jcardv, jbalcv2, jcardv2) → f3417008 (r2 fixes) → 7b5b4cfc / a2e9661a (tests) → dfe85bd4 (merge review/e2-n16-cards 55caa077 = E2-N16-FIX r2) → f8b4f839 (unit 2 on the r2 engine: cvCourt givers, cvTam, Kèm T[9]; #19 family pays as cvFlee) → 1ce16a47 (merge d2de1663; punish sev → BAL.cva ko/mc/the.sev; #13 loss prints the real paced heat). Unit-1 files (jcardv.js, jbalcv.js, card-acts.test.js, card-acts-taps.js) NOT touched; unit-2 numbers live in a new jbalcv2.js (merged into BAL.cva), so the unit-1 fix and unit 2 cannot clash.

### Before → after (every RV-E2-41 lesson applied to the 7 cards, law 11)
| lesson (RV-E2-41) | #13 Đổi bát | #14 Kim bạc | #15 Lễ chùa | #16 Kêu oan | #17 Mật chỉ | #18 Đổi thẻ | #19 Cải trang |
|---|---|---|---|---|---|---|---|
| 1 law 3 Bại on every rolled face | before: sure (no roll) but the LIVE swap still had a sleight step with a real catch risk not on the face → after: rolled (BAL.cva.db.o), BẠI «người của <thái y> bị bắt quả tang: Lời ra tiếng vào +» | sure, gain only | sure, gain only (cost Sức) | BẠI «khi quân: phạt thêm» (kept) | BẠI «phạt nặng» (kept) | BẠI «<KSP thái giám> bị Tổng quản phát giác, khai ra: phạt nhẹ» | BẠI «bị bắt như trốn cung: lãnh cung hay ban chết» (kept) |
| 2 Thành never «chẳng được gì» | before: hint «chẳng được gì; nhưng … dầu mất tác dụng» → after Thành «con thoát nạn bị hại trong bát nghiệm máu: …» | ok | ok | before «Không được gì thêm» (pardon read as Kèm) → after «ta khỏi bị cấm túc / ta khỏi bị khất bổng» (class g) | ok | before «dễ được lật thẻ hơn» (vague) → after «lật thẻ <word> → <word> (chỉ một tuần)» real words of nightCh | ok |
| 3 one tap = whole result (law 2) | before: card set P.swap, she still had the test-day sleight step → after the giver's man swaps (P.swap + mg done) | ok | ok | ok | ok | ok | her side kept (escape night itself); NPC before: started the rtEsc road (escape months later) → after: flees or is caught in the play itself |
| 4 real pending events only | only while a real blood test is set (S.rt.ng, not held) | – | – | only while really punished | knowledge of the real S.heir | one week (S.cvThe === wk()) | needs lối riêng open |
| 5 debts written | a nợ-ân thái y gives first and the card repays (cvGive) | – | – | nợ-ân thái giám first, repaid | same | nợ-ân KSP first, repaid | no debt claimed |
| 6 sếp's «Tâm» | – | – | added Tâm trạng + (mood bar mbAdd, BAL.cva.le.tam) on face (when the bar is on) and in the line (the real saturated amount) | – | – | – | – |
| 7 law 4 typed numbers | – | – | gate.th − 10 → gate.thLe | – | – | gate.bac × 2 → gate.bacThe; cap 70 → the.cap | sung < 20 → ct.npcSung; NPC odds 40 → ct.npcO; S.turn − 3 gone |
| 8 law 6b real givers | «người hầu bát» → court thái y (S.court.ty, e.g. «Trương Tế An») or nợ-ân thái y | «cung nữ nếm thức ăn» → her own cung nữ by name (an NPC: her maid) | Thái hậu (real) | «một thái giám giữ cửa» → Tổng quản (S.court.tq) or nợ-ân thái giám | «thái giám giữ hòm» → Tổng quản Càn Thanh cung (keeps the box behind the plaque) | «tiểu thái giám KSP» → the KSP thái giám (S.court.ksp) or nợ-ân KSP | «thân binh của phụ thân» → «thân binh của phụ thân <name>» (q72Dad, real officer) |
| 9 two-way reaches her | NPC accuser's oil sure (hidden by design) | she sees the harder odds | nothing on her | an enemy freed → her log (hostility ≥ BAL.cva.tell) | nothing on her | a rival's card over hers → her log (her share of the night really falls: weights nightCh) | a rival flees / is caught → her log, always |

### Tests (build f3417008+ / SHA_TESTS)
| test | result |
|---|---|
| dev/test/card-acts-face.js (NEW, face scan ALL 19 on Fold, law 11) | unit 2: 7/7 cards PASS (Thành a gain, real Bại when < Rất vững, no %). Unit-1 rows still FAIL as RV-E2-41 found (th_tay nhẹ/vừa/nặng, dem_ra nhẹ/vừa/nặng …) — E2-N16-FIX's job; must be all-PASS after the rebase |
| dev/test/card-acts-u2.test.js (NEW) | ALL PASS (givers real ×7, #13 one tap win/loss, #16 / #18 / #19 NPC lines reach her, #19 NPC one tap win + loss, #15 Tâm, law-4 static scan) |
| dev/test/card-acts-u2-taps.js (NEW) REAL TAPS Fold 755x1000 + iPad 1180x820 | 18/18 PASS: real-giver cards in hand; «Quỳ trước điện kêu oan» face THÀNH «ta khỏi bị cấm túc» · BẠI «khi quân: phạt thêm»; «Đổi thẻ» locked with «Cần: có thể thị tẩm»; real tap → card spent, result card «Ta quỳ trước điện kêu oan, một vị Tổng quản thái giám cho vào, vua cho xét lại: khỏi cấm túc (còn 2 tháng).» ; inside width, no overflow, 0 errors. Shots looked at (scratch, not in git): fold/ipad u2-hanhsu, u2-after |
| old build → new | card-acts-u2.test on the unfixed unit-2 build (d8281d6b): **12 FAIL** (5 nameless givers, #13 no swap-by-giver / no heat, #16 #18 #19 nothing reaches her, #19 NPC still alive) → new ALL PASS; card-acts-face on d8281d6b: FAIL keu_oan «Không được gì thêm» → new PASS |
| card-acts.test.js (merged with the unit-1 r2 test: face scan of ALL ids) | 462/462 PASS (×3; earlier flakes ktg / tin_nha mood are unit-1 test state, reported to E2-N16-FIX, d2de1663 fixed ktg) |
| card-acts-taps.js Fold + iPad | 26/26 PASS (unit-1 door taps + kim bạc plain card) |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js ×4 | exit 0 ×4 (NPC CÔNG on her 1–5 per 36 months) |
| quickcheck --runs 5 vs LIVE 2f27bb49f4 (f8b4f839, run alone) | **QUICKCHECK FAIL**, NOT from unit 2: (a) core gate G4 look-family (the «Tâm trạng · Ngươi» panel ✕ leaves Q=1) — the same scan FAILs on the base 55caa077 build WITHOUT unit 2 (FAIL 2) and on LIVE 2f27bb49 itself (FAIL 1): a LIVE flake; (b) perf longTaskMaxMs 2656 vs live 1496 (one long task; render 207/208, tab 325/373, buổi 1416/1297, tasks>200 19/19; RV-E2-43's QC on the unit-1 base passed). To re-run after the rebase on E2-N16-FIX-2. |
| rates (card-acts-rates.js 10 × 36) | to run after the final rebase |

Honest limits: (1) the unit-1 rows of the face scan still FAIL until E2-N16-FIX lands (not mine to edit). (2) #19 NPC lines show «một vị Phi» when she does not know the rival's name yet (the game's name-reveal; same as LIVE jroute). (3) #18 her two-way line says her card is harder to flip, without a word size (her share is a weight against all consorts, not one number). (4) the 100 in jcardv2.js is the engine's «sure odds» token (o ≥ 100 = no roll), allowed by the static scan.

### STATUS 01/12 ~02:00Z — NOT RV READY yet (waiting on unit-1 round 3)
RV-E2-43 FAILED unit 1 r2 (reports/e2-n16-cards-rv2-e2.md): #1 law 3 shown ≠ applied over the whole line family. FOREMAN E2 c5: E2-N16-FIX-2 builds ONE shown=applied helper + a generic test; unit 2 takes the same helper and rebases on its RV READY sha. Unit-2 lines in that family: #15 Lễ chùa (cvFxW(le.win) after cvFx) and #17 Mật chỉ (Tâm cơ via cvFxW) → switch to the helper; #13 loss already prints the real paced heat; the other 5 print no stat number. RV-E2-43 #4 (silent NPC flight): #19 NPC flight / capture already logs to her always; take FIX-2's «see» roll if it lands for ✓7. #5 (typed punish sev): done for unit 2 (BAL.cva.ko/mc/the.sev).
HANDOVER (if I roll): branch review/e2-n16-cards-u2 1ce16a47; worktree /home/user/wt/u2 (sparse); next = merge FIX-2's RV READY sha (base 5fb03019 carries LIVE da09b0f4; resolve assemble.py = LIVE list + jbalcd, jcard, jbalcv, jcardv, jbalcv2, jcardv2; index.html/sw.js → rebuild), switch #15/#17 lines to the helper, run: card-acts.test ×3, card-acts-u2.test, card-acts-face, card-acts-taps + card-acts-u2-taps (Fold + iPad, look at shots), card-deck ×3, card-npc-play, quickcheck --runs 5 ALONE, rates 10×36; then RV READY line + send_message FOREMAN E2 c5.


## UNIT 1 — r3 FIX of RV-E2-43 FAIL (E2-N16-FIX-2 session_01DgYSWmRjo7Erx6M8wMpzGo, depth 6, START_CTX ~3 %, worker of FOREMAN E2 c5)
PRIORITY #1 CHECK: OD 30/11 ~21:15Z L2965 + sếp's list reports/n16-rare-cards.md + RV-E2-41 / RV-E2-43 reports read in full | main LIVE da09b0f4 (base; origin/main is now 46c4d082 ITEM-USE on da09b0f4 — a land re-merges): reused LIVE, not rebuilt — jsgmark (SUNG-MARK, Sủng only: the model the family fix extends to every key), jstatpace spG, jdh addGains, jcmood, j8 ap / apply / punish / evA, jcharge evidence write (caps + witnesses), jcover deed Đức, jtruth deedAdd, jmood mbAdd / mbS, jemo feelings, jscent scNight, jroute PEND.rtNpcEsc «Bóng người đổi áo» / escDeath / punCold, j61 k61Scrub name mask | review/*: no shown=applied helper on any branch (git grep apSee / apPeek / «shown = applied»: only j42 srvDoOrder for one line, jsgmark for Sủng) | claims: E2-N16-FIX (done), RV-E2-43 FAIL; unit 2 E2-N16-U2-2 told at start which helper to use.
KIT CHECK: reuses the deck card object, DOOR.deck + jone TIER rows, j25 optLine labelled kline, KIT_ACT_CATS, result card / log spans g·r. No new CSS / chip / row / frame. One KIT REQUEST filed: **K-HINT-RIVAL-PUN** (dev/kit/KIT_REQUESTS.md:629) — a rival's punishment written without a stat («nàng bị … cấm túc / giáng») is read as HER cost (Thành «Không được gì thêm»); ✓1 keeps the r2 face words, the line names the real punishment.

Base: review/e2-n16-cards-rv2-e2 **5fb03019** (= d2de1663 + LIVE da09b0f4) → **5188ef15** pushed to review/e2-n16-cards (fast-forward of d2de1663 via 5fb03019). Files: dev/build/jcardv.js, dev/build/jbalcv.js, dev/test/card-acts-shown.test.js (NEW), dev/test/card-acts.test.js, dev/test/card-deck.test.js, dev/test/card-npc-play.js, dev/kit/KIT_REQUESTS.md, index.html + sw.js rebuilt.

### The engine fix behind item 1 (law 3 «shown = applied», law 11 the whole line family)
Root cause: faces and lines printed the BAL constant (fmt / cvFxW / balSg of BAL.cva…, BAL.world.away.folSung, BAL.eff.j71…) while the game applies it through the stat pace, titles (addGains), court mood, clamps, the night's scent taste, the evidence caps and witnesses. Fix = ONE run for every change (jcardv.js `cvRun`: ap / apply with every LIVE wrapper, mbAdd for Tâm):
- FACE (before the tap): the face RUNS that same write inside a sandbox (`cvSbx` … `cvEnd`: every touched field of the people put back; no log, no pop number, no roll, no Sủng-mark record left) → `cvSee` returns the exact change; several steps on one person add up as the tap will. Chứng cứ: `cvEvSee` runs the LIVE deedAdd + evA in the same sandbox (pieces + witnesses + the deed's Đức).
- LINE (after the tap): `cvFx` / `cvDlt` / `cvEvA` apply for real and return what LANDED (before/after); the line prints that. The night is measured whole (`cvNight`: gain + LIVE jscent scNight). A punishment's or a grudge's feeling (LIVE jemo → the mood bar) is measured in `cvPun` / `cvSettle` and printed («lòng ngươi: Tâm −N»).
- Records [who, key, n]: a.see (Thành + Kèm), a.seeL (Bại) on the face; CV_REC after the tap → the NEW gate **dev/test/card-acts-shown.test.js**: every card × tier × win/loss, her play and every NPC holder's play: (a) every number the line prints = the change the test measures on the world (stats of her and every consort, mood bar minus the LIVE «ok/fail» push every rolled act gives, chứng cứ + nhân chứng both ways, house thế lực / quý ngươi, lòng trung, thiện cảm pairs, tham-ô proof); (b) her / the target's Sủng · Danh · Đức · Sức · Tâm cơ · Thái hậu · Tâm never move unprinted (the Tốn is the only other change); (c) face = line; (d) the number is in the text; (e) building a face writes nothing. Unit 2 uses the same helpers (told at start; `cvFxW` / `cvTam` kept as wrappers so an older jcardv2.js still loads).

### r3 fix — before → after (RV-E2-43 items)
| # | RV-E2-43 item | before (5fb03019) | after (5188ef15) |
|---|---|---|---|
| 1 | shown ≠ applied, whole family | ✓3 line «Sủng +3, đêm +5», real +6; rival +3 / real +1 · ✓5 nặng Danh +5 / real +4 · ✓7 vừa «Đức +4» + log «Đức +5» · ✓9 Đức +6 / +5 · ✓10 Tâm cơ +3 / +1 · ✓11 Đức +4 / +3 · ✓12 Danh +4, Sủng +2, khách +6 / +3, +1, +5 | face = line = real for every card × tier × win/loss, her and NPC (gate above); e.g. taps Fold: face «nàng ta Sủng −−, ta Danh +» → result card «Sủng −5, ta Danh +1» + pop «Danh +1» + bar 28→29; ✓3 «Sủng +1, một đêm thị tẩm (Sủng +2); ở nhà Thạch Thanh Nhã … Sủng +1»; ✓12 per guest «Khương Tri Ý +2, Thạch Thanh Nhã +4 …» |
| 1b | (found by the new gate) hidden changes | the deed a failed act writes took her Đức (jcover −2 / −8) unprinted; ✓6 / ✓8 / ✓5 evidence counted by the BAL constant (real: caps, a seen deed gives a witness); the night's scent Sủng unprinted; a punishment / grudge moved her Tâm unprinted | all printed from the real write: «… nắm chứng cứ +3 về X (1 là nhân chứng); X Đức −8 vì việc ấy», «ngươi bị cấm túc 2 tháng (Tâm −8)», «lòng ngươi: Tâm −7» |
| 2 | ✓5 nặng «nhà mẹ đẻ thế lực» with no house | promised to every origin | only when her house is a real house of the court, named: «nhà Tể tướng (Tể tướng Phú Sát Dật Thanh) thế lực +5»; no house (cung nữ, dân nữ …) → the piece is not on the face |
| 3 | ✓6 giả thai evidence 0 | LIVE fake writes no deed → deedCap 0 → evA 0 | the read mạch án writes the real deed on the faker (jtruth deedAdd «cyfake» = the charge table's «thai không khớp sổ» row, once per fake), then the LIVE evA: «Mạch án ghi rõ: X không hề có thai. Ngươi nắm chứng cứ +3 về X (1 là nhân chứng); X Đức −8 vì việc ấy» (test: deed 3→4, line) |
| 4 | ✓7 NPC flight silent, dem.see unused | NPC fled / caught, nothing in her log; dem.see never read | the flight and its end ALWAYS reach her log («Lá «Đêm ra khỏi cung» của X: X mất tích trong đêm …» / «… bị bắt ở cổng Thần Vũ: bị đày vào lãnh cung / bị ban chết»); she may SEE it (BAL.cva.dem.see + Tai mắt, `cvEscSee`) → the LIVE card «Bóng người đổi áo» (Báo Cung Chính ti / Giúp nàng / Uy hiếp nàng / Làm như không thấy); after her choice the flight ends (`cvEscGo`, her help adds BAL.cva.dem.help 11 as LIVE rtNpcMonth) — gates: not seen → fled; caught → lãnh cung; seen → card → «Làm như không thấy» → gone + line; → «Báo» → caught |
| 5 | typed punish severities | ✓1 `e>=heavy?2:1`, ✓2 vừa `punish(…,1)` + `punishMonths(1)`, ✓10 `punish(…,2)` | BAL.cva.mt.sev {lo 1, hi 2}, th.sev 1, nl.sev 2 (and dem.sev as before); faces print punishMonths(sev) of the same key |
| 6a | ✓11 two names | face «Tể tướng Quách Tư Cung», line «nhà Tể tướng một vị Tể tướng» (log's name mask) | one name everywhere (`cvOffN`): title + name when the log's own scrub (j61 k61Scrub) keeps the name, the title alone when it would mask it — used by ✓11, ✓5, ✓9 «người nhà», ✓4 / birth givers |
| 6b | ✓8 loss «chứng cứ +0» | printed +0 | «X không có thêm chứng cứ mới về ngươi (chứng đã đủ với việc ngươi làm)» |
| 6c | ✓7 nặng Bại | «lãnh cung hay ban chết» | «bị bắt: ban chết, hay được tha chết mà giáng vị, cấm túc hoặc đày lãnh cung; nhà bị liên lụy» (the LIVE rtCaughtEsc outcomes) |

### Test fixes found on the way («card-deck rv saw 5/6 — find why»)
- card-deck.test.js «her poison odds on a đổi chén holder 7 → 7 / 8 → 8»: 2 of 6 runs here too. Why: when the folded odds land at / under the floor BAL.odds.lo (5) the fold cannot lower them — the floor is applied BEFORE the mood points (jmood odA wrapper `oddsCl(r + mbOdPts)`), so a shown 7 / 8 = floor 5 + mood 2 / 3 stays 7 / 8. The gate excused only p0 ≤ lo; it now also excuses `want ≤ lo` (no game change).
- card-acts.test.js / card-deck.test.js / card-npc-play.js / the new gate: a random `start()` could give a servant life (isSrvRoad → no deck → «reading 'kho' of null» crash, seen 1 in ~10 runs) → each forces a consort life (window.__forceOrigin, first consort origin).

### LAW 11 — the same family on UNIT 2 (for E2-N16-U2-2; jcardv2.js at review/e2-n16-cards-u2 1ce16a47 — not edited by me)
| card | line / face that prints a BAL constant (shown ≠ applied) | switch to |
|---|---|---|
| #15 Lễ chùa (le_chua) | face `cvFxW(cvB().le.win)` + «Tâm trạng +le.tam» guarded by `mbOn()` — **mbOn is private to jmood (not global), so that Tâm never shows**; line `cvFxW(cvB().le.win)` after cvFx (Thái hậu / Đức / Danh paced) | face `cvW(cvSee(p,{...le.win,tam:le.tam}),p)`, line `cvW(cvFx(p,{...}),p)` (one object: Tâm through the same run) |
| #17 Mật chỉ (mat_chi) | face + line `cvFxW(cvB().mc.win)` (Tâm cơ is paced, abs k share) | cvSee / cvFx |
| #16 Kêu oan, #17, #18 Đổi thẻ (loss) | `punish(p,…,sev);return ""` — the punishment and its Tâm are not named in the line | `cvPun(p,why,sev)` (names cấm túc / giáng + the real Tâm) |
| #14 Kim bạc | `evA(t,a,kim.ev)` by count | `cvEvA(t,a,kim.ev)` (pieces + witnesses, «không có thêm chứng cứ mới» at the cap) |
| #13 Đổi bát | loss prints the measured heat (`balSg(h1-h0)`) | already real — keep |
| #19 Cải trang | no stat number; NPC flight logs to her always | keep; may reuse `cvEscSee` / PEND.rtNpcEsc for «she sees the rival flee disguised» (law 1, same as ✓7) |
Gate: dev/test/card-acts-shown.test.js runs over ALL CV ids — the 7 cards are checked as soon as jcardv2.js is in the build.
| 6d | (law 11, finding of E2-N16-U2-2) a punishment on a doer already confined longer | face «bị cấm túc 1 tháng», j8 punish keeps the max → nothing lands | `cvPunSee` says «vẫn cấm túc N tháng (không phạt thêm)» when that is what happens; the line (`cvPun`) already named it |

### Tests (0929310e = 5188ef15 + the cvPunSee fix; built)
| test | result |
|---|---|
| card-acts-shown.test.js (NEW gate) ×3 | 380/380, 376/376, 380/380 PASS, 0 page errors |
| same gate on the OLD build 5fb03019 (old FAIL → new PASS) | **35/165 PASS = 130 FAIL** (no records; NPC lines silent on numbers) → new ALL PASS |
| card-acts.test.js ×3 (+ r3 gates: ✓7 NPC flight not seen / caught / seen → LIVE card → «Làm như không thấy» / «Báo»; ✓5 house real / none; ✓6 fake deed + evidence) | 349/349 ×3, 0 page errors |
| card-deck.test.js ×3 (+ the earlier batch ×6 before the gate fix: 4/6, the 2 fails = the odds-floor case explained above) | ALL OK ×3 |
| card-npc-play.js ×6 | exit 0 ×5; 1 run exit 1 = her life ended at month 7 by illness («Kiết lỵ nguy kịch»), so 0 counts — a random robot death, not a card fault |
| card-acts-taps.js REAL TAPS Fold 755x1000 + iPad 1180x820 | PASS both (20 PASS lines): door → «Thái hậu nhắc khéo · nhẹ» → card 1→0; face «nàng ta Sủng −−, ta Danh +» → result card «… Sủng −5, ta Danh +1», pop «Danh +1», bar Danh 28→29; inside the width, no overflow, 0 errors. Shots looked at (scratch, not in git): fold-door, ipad-door, fold-after |
| quickcheck --runs 5 vs LIVE da09b0f4, run ALONE (5188ef15) | perf + old save **PASS** (519 s, open 2250 ms, render 206/208, tab 344/385, buổi 1398/1195, tasks>200 19/18); core gates: **G4 look-family FAIL** + FIX-6 FAIL 2 → checked interleaved alone: look-family-scan LIVE da09b0f4 run1 FAIL 1 (ipad mood «Tâm trạng · Ngươi» ✕ q=1) / new run1 FAIL 1 (same panel kind, «Tâm trạng · Hoàng thượng») / run2 both PASS = the LIVE flake E2-N16-U2-2 found, not unit 1; next-dead.js (FIX-6) LIVE PASS, new PASS ×2 alone = load flake |
| KIT: kit-std-scan | not re-run: no UI part touched (faces are the same kit rows; only their numbers) |

Notes: origin/main is now 46c4d082 (ITEM-USE on da09b0f4) — a land re-merges LIVE (assemble list: LIVE list + jbalcd, jcard, jbalcv, jcardv at the end). Lands with / after review/e-n15-phuc. Unit 2 (E2-N16-U2-2) is already on 5188ef15 (card-acts-shown 437/437 with its 7 cards in).

### UNIT 2 r3 — RV READY review/e2-n16-cards-u2 373d3632 (on unit-1 r3 0929310e) — E2-N16-U2-2
Commits after 1ce16a47: c8292409 (merge 5188ef15 = E2-N16-FIX-2 r3 engine; unit 2 on it) → bb86dd57 (#16 loss really adds months) → 6b543051 (merge 0929310e RV READY) → 373d3632 (#19 giver law 6b; test life pick). Base chain: LIVE da09b0f4 ← rv2 5fb03019 ← unit-1 r3 0929310e ← unit 2. assemble = LIVE list + jbalcd, jcard, jbalcv, jcardv, jbalcv2, jcardv2.

RV-E2-43 family on the 7 cards (law 11), before → after:
| RV-E2-43 item | unit-2 card | before | after |
|---|---|---|---|
| 1 shown ≠ applied | #15 Lễ chùa | face + line printed BAL le.win via cvFxW; Tâm guarded by `mbOn` (private to jmood → never shown) | face `cvW(cvSee(p,{...le.win,tam}))`, line `cvW(cvFx(...))` = the change that really landed, Tâm in the same write |
| 1 | #17 Mật chỉ | «Tâm cơ +3» (BAL) | cvSee / cvFx real delta |
| 1 | #13 Đổi bát loss | «Lời ra tiếng vào +20» (BAL) | the real paced rtHeat change |
| 1 | #16 Kêu oan loss | face «phạt thêm» / cvPunSee «cấm túc 1 tháng»; j8 punish keeps the max → NOTHING landed (real tap: «vẫn đang cấm túc 2 tháng») | loss ADDS BAL.cva.ko.add months to what she bears; face «cấm túc thêm 2 tháng», line «(còn N tháng)»; finding sent to FIX-2 → cvPunSee fixed for unit 1 (0929310e) |
| 1 | #17 / #18 losses | «phạt nặng / phạt nhẹ» | cvPunSee face + cvPun line (the named real punishment) |
| 4 silent NPC flight | #19 NPC | (r2) win / caught both log to her | kept |
| 5 typed punish sev | #16 #17 #18 | 1 / 2 / 0 typed | BAL.cva.ko/mc/the.sev |
| law 6b (rates run) | #19 giver | «thân binh của phụ thân» with no name when her father has no record | father by name, else the named head of her house («thân binh của Hàn lâm học sĩ Giang Trọng Lễ»), else no door |

Tests on 373d3632 (quickcheck / rates on 6b543051):
| test | result |
|---|---|
| card-acts-shown.test.js (unit-1 r3 gate, ALL CV ids incl. the 7) | 433/433 PASS, 0 errors |
| card-acts.test.js | 470/470 PASS |
| card-acts-u2.test.js | ALL PASS, 8/8 runs stable |
| card-acts-face.js (ALL 19) | 0 FAIL |
| card-acts-taps.js + card-acts-u2-taps.js REAL TAPS Fold 755x1000 + iPad 1180x820 | 0 FAIL both; shots looked at (scratch): kêu oan face THÀNH «ta khỏi bị cấm túc» · BẠI «cấm túc thêm 2 tháng»; Fold after a loss cấm túc 2 → 4 tháng (shown = applied); iPad win «khỏi cấm túc (còn 2 tháng)» |
| card-deck.test.js ×3 | ALL OK ×3 |
| card-npc-play.js | exit 0 (her 10 / NPC 47, NPC CÔNG on her 2) |
| quickcheck --runs 5 vs LIVE da09b0f4, ALONE | perf **PASS** (render 198/228, tab 340/346, buổi 1273/1472, tasks>200 19/18; the r2 long-task flag is gone); core gate **G4 look-family FAIL** = LIVE flake (the same «Tâm trạng · Ngươi» ✕ panel fails on LIVE 2f27bb49 and da09b0f4 itself — confirmed by me and by E2-N16-FIX-2); every other gate PASS |
| rates card-acts-rates.js 10 lives × 36 mo | 19 rows, 0 page errors. Unit 2: doi_bat her 0 (needs a real blood test) / NPC 23; kim_bac her 8 (her cung nữ by name); le_chua 3; keu_oan 1; mat_chi 1; doi_the her 4 / **NPC 53** (bạc gate only: frequent — sếp tunes rarity, BAL.cva.src.doi_the / gate.bacThe); cai_trang her 2 / NPC 4 |

Honest limits: (1) G4 look-family is red in quickcheck (LIVE flake, not the cards). (2) doi_the NPC gets are frequent (53 in 10×36): rarity is sếp's tuning per OD ~21:15Z. (3) #18 her two-way line names no size (her share is a weight against all consorts). (4) «một vị Tổng quản thái giám» in a line = the game's name-reveal.
