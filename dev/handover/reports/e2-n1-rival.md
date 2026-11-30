# E2-N1-RIVAL — area (a) Hoàng hậu + rival pop-ups and chests: one flat set per matter (law 2)

PRIORITY #1 CHECK: OD law 2/3 (27/11 ~00:46Z, 30/11 01:24Z–01:41Z) + OD L2897 (variants kept, auto-pick best for her) | main a2e40e74 jdoor.js:195-235 (J2 rows P5–P14), jone.js (tier mode, pick, NPC haOpts0), jdf.js:96-160 (card / DOOR.more), j2.js:205-206 + jration.js:177 (chest plain buttons) | review/* review/talk-merge a6372bc8 (TALK-MERGE: Kết thân / Cầu xin / Chơi sets — STACKED ON, not redone), review/d-accuse-tier (Tố cáo, not touched), review/d-back (not touched) | claims: E2-N1-RIVAL only (CLAIMS.md 05:44Z).
KIT CHECK: reuses the pop-up plaque/option (kpk-b / ka from talkOpts), the talk-merge «<việc> · <tier>» title (TS.title), the ONE face line (optLine + tonx). No new part.
START_CTX ≈ 4 % (own estimate; get_session not read). Worker: E2 opens a successor if needed.
Branch: review/e2-n1-rival = review/talk-merge a6372bc8 + merge LIVE a2e40e74 (commit 3668fee2: assemble list = LIVE + jtalkset.js).

## 1. Before → after TABLE (live probe on 3668fee2, scenarios cao / hh / con, rival pop-up · HH pop-up · chest «Rương của …»)

«now» = what the pop-up shows today (probe `n1-scratch/probe.js`, talkOpts after every fold). «taps in pop-up» = taps after the pop-up is open.
Every after-button: tap = the BEST variant for her now inside that tier (best odds word, tie → seeded rotation, never heavier than the tier — OD L2897); face = that variant's own Tốn / Được / Mất + odds + «ra một trong: …» (the tier's other variants); result names the variant (ONE.runM log «<set> · <tier>: <variant>»).

| matter | buttons now (nested) | taps in pop-up now | after (flat, ≤3) | variants kept per tier | taps after | owner |
|---|---|---|---|---|---|---|
| Kết thân | Trò chuyện · Giúp đỡ nàng · Tặng quà (+ Kết giao when open) | 1 | unchanged | — | 1 | TALK-MERGE (not touched) |
| Cầu xin (HH) | Mượn/Xin son phấn · Nhờ giúp đỡ · Xin HH che chở | 1 | unchanged | — | 1 | TALK-MERGE |
| Chơi | Cùng chơi · Thách đấu | 1 | unchanged | — | 1 | TALK-MERGE |
| **Làm nhục** (her Danh −, she is shamed) | 2 doors: «Khiêu khích» (card: nhẹ Khoe quà ngự ban · vừa Khiêu khích, Trút giận · nặng Hạ nhục) + «Ra uy» (card: nhẹ Tát · vừa Phạt quỳ) = 2 + 6 | 2 | **Làm nhục · nhẹ · vừa · nặng** (P14 folds into P6) | nhẹ Khoe quà ngự ban, Tát · vừa Khiêu khích, Trút giận, Phạt quỳ · nặng Hạ nhục | 1 | this seat |
| **Dò la** (Chứng cứ) | rival: «Dò la» one-tap (Thử lòng / Dò la / Nghe lén, all nhẹ) · chest: «Dò la» card (nhẹ Dò la · vừa Mua chuộc cung nữ · nặng Sai cung nữ thân tín lấy lòng) + plain «Lục rương tìm chứng cứ» | 1–2 | **Dò la · nhẹ · vừa · nặng** | nhẹ Thử lòng, Dò la, Nghe lén câu chuyện · vừa Mua chuộc cung nữ · nặng Sai cung nữ thân tín lấy lòng, **Lục rương tìm chứng cứ** (folded in, v2.1) | 1 | this seat |
| Mặc cả chứng cứ | KEEP card (she picks what to do with the proof, MAIN 168 keep-choice) | 2 | unchanged | — | 2 | keep ruling |
| **Hạ uy thế** (her Danh/Đức −) | rival: card (nhẹ Tung tin đồn, Rút thẻ bài, Ly gián, Nhờ ơn người quen rút thẻ bài · vừa Vu oan · nặng Xin HH giáng) · chest: card (+ vừa Cài đồ vào rương, Giá họa trộm đồ) + plain «Cài đồ vào rương nàng» | 2 | **Hạ uy thế · nhẹ · vừa · nặng** | nhẹ Tung tin đồn, Rút thẻ bài, Nhờ ơn người quen rút thẻ bài, Ly gián · vừa Vu oan, Cài đồ vào rương, **Cài đồ vào rương nàng** (folded in; twin of a:plant, done on the spot), Giá họa trộm đồ · nặng Xin HH giáng | 1 | this seat |
| Tố cáo | KEEP card | 2 | unchanged | — | 2 | Foreman D (d-accuse-tier) |
| **Hãm hại** (her Sức / Sắc −) | card: rival nhẹ Ngáng chân, Hắt nước, Hắt trà, Quạt mực · nặng Hạ độc, Đẩy xuống hồ sen; chest vừa Bỏ phấn lạ, Thả thú dữ, Hủy dung · nặng Hạ độc, Hạ độc dần, Tặng quà ăn có độc. Each row = RANDOM member | 2 | **Hãm hại · nhẹ · vừa · nặng** | all kept as variants; pick = best for her (no random) | 1 | this seat |
| **Hại hoàng tự** | card: nhẹ Phá việc học · nặng Đẩy con nàng xuống hồ; chest nặng Bỏ xạ hương, Mua chuộc bà đỡ | 2 | **Hại hoàng tự · nhẹ · nặng** | kept | 1 | this seat |
| **Lấy của** | rival: one-tap (Ép nộp của, Giật y phục); chest: card (nhẹ Sai người lấy trộm đồ, Sai cung nữ thân tín lấy đồ, Giật y phục, Hại / Trộm thú nuôi · nặng Phóng hỏa kho đồ) + plain «Lấy trộm son phấn» | 1–2 | **Lấy của · nhẹ · nặng** | nhẹ + **Lấy trộm son phấn** (folded in) · nặng Phóng hỏa kho đồ | 1 | this seat |
| **Trừng phạt** (she is HH: Quyền HH) | card: nhẹ Khất bổng lộc · vừa Tịch thu vô cớ, Xin bế con nàng về nuôi · nặng Xử tội | 2 | **Trừng phạt · nhẹ · vừa · nặng** | kept | 1 | this seat |
| Ban thưởng · Tha tội | one-tap each (opposite result) | 1 | unchanged | — | 1 | — |
| Thỉnh an (HH) | 1 | 1 | unchanged | — | 1 | — |

Count, rival pop-up (cao): now 15 buttons + 17 nested rows = 32 choices; after ≈ 22 flat buttons, 0 nested except the 2 KEEP cards (Tố cáo, Mặc cả). Chest: now 10 + 22 nested → ≈ 13 flat. No feature cut: every member stays a real variant.

Law 1 (two-way): an NPC's harm options are already grouped per door + tier (jone haOpts0); the pick inside a group becomes the variant best for HER (the NPC: highest u, tie → seeded), not random. «Tát» / «Phạt quỳ» deeds of an NPC now sit in «Làm nhục» (DOOR.ofId reads the merged row).
Law 4: no number typed; tiers are the rows' own (BAL.charge tiers / the old P6 / P14 / P13 tables); the 3 folded chest buttons keep their own odds, costs, results.

## 2. Open item for E2 / MAIN (no code until told)
- **Plots ≤ 2 taps from HOME** (brief, OD 30/11 01:41Z) vs **OD 27/11 ~00:32Z / ~00:42Z** («Hậu cung = info only; acts only by MEETING the person … PERSON-bound acts only face to face»; the card holds only Tìm gặp + Ghé cung — seen live). This seat removes the inner tier card (−1 tap: pop-up › button). From HOME it stays: Hậu cung › Tìm gặp / Ghé cung (walk) › tap her › button = 4 when she is found. Reaching ≤ 2 from home needs a remote plot entry, which overturns the 27/11 ruling (law 16: ask her). Proposal for MAIN to ask: a «Âm mưu» row on the consort card = only the plots that need no face-to-face (send a servant: Tung tin đồn, Dò la vừa/nặng, Lấy của nhẹ), each priced with its walk/servant. Not built here.
