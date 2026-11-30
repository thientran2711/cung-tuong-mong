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

(Build notes, results and the rates table follow below as the units land.)
