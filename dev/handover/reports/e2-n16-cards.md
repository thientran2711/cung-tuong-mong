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
