# HC-RING — REACH TAG of every person action (owner OD 29/11 ~20:15Z, line 2837; MAIN 205 order)
PRIORITY #1 CHECK: the game ALREADY binds every act to a place — `BAL.df.person` (face to face), `BAL.df.palace` (at the person's palace), `BAL.df.either`, `BAL.df.personE` (Quyền Hoàng hậu) in dev/build/jbaldf.js (ACT-MOVE, OD 27/11 ~00:42Z). This table turns those lists into the owner's reach tags; nothing new is invented. Names = the game's own ACT table (`ACT[].n`) and the Dư đồ board (`dfData`), read live on f7dca011.

## The tags (one per action; NPCs use the same table, law 1)
- **GẦN** — face to face: live only when the person is with her now; else the plaque leads through «Tìm gặp» (travel khắc, tùy duyên).
- **GẦN · CUNG** — must be done AT the person's palace (her things are there, law 6c; LIVE rule 27/11 ~00:42Z, kept): else the plaque leads through «Ghé cung». (This is GẦN bound to a place, not a 4th kind.)
- **XA** — from anywhere: live at once from the ring and from Hành sự (petition, report, letter, rumour, gift sent by a servant).
- **QUA NGƯỜI** — through a sent servant who really travels: she picks the servant, the servant goes (khắc / the servant's own day), the result comes when the servant gets there; the servant can be seen / caught (law 6).

## Table (key = ACT key / door; source list today → new tag)
| Act (player word) | key | today | NEW TAG | why |
|---|---|---|---|---|
| Trò chuyện | door talk | person | GẦN | talk |
| Giao hảo | door gh | person | GẦN | |
| Cùng chơi / Thách đấu | door play, pmplay, pmduel | person | GẦN | play together |
| Hầu chuyện (Hoàng thượng) | door hau | person | GẦN | where he is |
| Phô tài / Hiến nghệ | door pho | person | GẦN | perform before him |
| Khiêu khích, Nhờ giúp đỡ, Hỏi han sức khỏe, Mượn son phấn, Cùng cung | board Giao thiệp | person | GẦN | |
| Kết giao | ally | person | GẦN | asked in person |
| Hạ uy thế (door) | board Mưu kế | person | GẦN | shaming her in front of people |
| Mặc cả chứng cứ, Uy hiếp đòi bạc, Trả chứng cứ lấy lòng | (door), uyhiep, tieuhuy | person | GẦN | a deal face to face |
| Ngáng chân, Đẩy xuống hồ sen, Thả thú dữ làm hại dung nhan | trip, pushp, thathu | person / palace | GẦN | owner's own example (đẩy xuống hồ) |
| Ra uy: Tát, Phạt quỳ, Hắt nước, Hắt trà, Quạt mực, Ép nộp của | tat, phatquy, nuoc, tea, ink, batnat | person | GẦN | |
| Giật y phục (by herself) | tyrob | either | GẦN | |
| Đẩy con nàng xuống hồ | pond | person | GẦN | the child must be there |
| Tự đi dò la | spyk | person | GẦN | she herself listens |
| Servant acts: Hỏi chuyện, Hỏi lén, Bắt quỳ vả miệng | board (npc) | person | GẦN | |
| Hoàng thượng: Dâng lễ vật, Hầu chuyện, Hiến nghệ, Chặn ngự giá, Xin ân điển | amove 6 moves, road | person | GẦN | «go where he is» 27/11 |
| Cài đồ vào rương, Giá họa trộm đồ, Bỏ phấn lạ, Bỏ xạ hương, Hạ độc, Hạ độc dần, Hạ độc con nàng, Hủy dung, Phóng hỏa kho đồ | plant, giahoa, rash, musk, poison, slowpoison, kpoison, huydung, phonghoa | palace | GẦN · CUNG | her chest / food / room are at her palace |
| Giúp chăm / Hại / Trộm thú nuôi của nàng | petcare, thaopet, petsteal | palace | GẦN · CUNG | the pet lives there |
| **Tố giác** | accuse | person | **XA** | owner's example |
| **Tố tội thật, Bóc chuyện tư tình, Hặc ăn mặc sai phẩm, Tố xa xỉ** | tocao, expose, vp, xx | person | **XA** | a report goes to the court |
| Trình Hoàng hậu, Trình Thái hậu, Xin Hoàng hậu giáng | trinhhh, trinhth, xinhh | either | XA | a petition (she goes to the HH/TH, not to the target) |
| Vu oan, Vu con nàng trù ẻo | frame, kframe | person | XA | a false report |
| Tung tin đồn, Ly gián | rumor, lygian | person | XA | owner: «đồn thổi» = xa |
| Bán cho phe khác | banphe | person | XA | a deal with the OTHER faction, not the target |
| Xin bế con nàng về nuôi | takeaway | person | XA | a petition to Hoàng hậu / Hoàng thượng |
| Tặng quà (sai người đưa) | gift | palace | XA | owner: «sai người đưa quà» = xa |
| Quyền Hoàng hậu: Xử tội, Tịch thu trang sức, Ban thưởng, Ân xá, Khất bổng | judge, conf, reward, pardon, cutpay | personE | XA | an order by edict (the person is summoned) — MAIN to confirm |
| Dò la (sai người) / Dò la tin tức | spy, door dola | palace | QUA NGƯỜI | owner's example |
| Mua chuộc cung nữ, Sai cung nữ thân tín lấy lòng | bribe, bribel | palace | QUA NGƯỜI | owner: «mua chuộc qua trung gian» |
| Sai người lấy trộm đồ, Sai cung nữ thân tín lấy đồ | laydo, laydol | palace | QUA NGƯỜI | |
| Sai cung nữ thân tín giật y phục | tyrobl | either | QUA NGƯỜI | |
| Mua chuộc bà đỡ, Phá việc học | catswap, ksab | palace / person | QUA NGƯỜI | through the midwife / tutor |
| Tặng quà ăn có độc | pgift | palace | QUA NGƯỜI | a servant carries the dish |
| Rút thẻ bài, Nhờ ơn người quen rút thẻ bài, Đút lót lật thẻ | block, blockf, (amove) | either | QUA NGƯỜI | through Kính sự phòng |
| Servant (npc) acts: Mua chuộc, Vu tội | board (npc) | person | GẦN / XA | Mua chuộc a servant = GẦN (face to face); Vu tội = XA |

Count: GẦN 37 · GẦN·CUNG 12 · XA 20 · QUA NGƯỜI 12 (by ACT key / door member; doors counted by their members).

## Build plan once sếp agrees (law 4 one table, law 1 NPCs same)
- ONE BAL table `BAL.reach = {xa:[...], qua:[...], cung:[...]}` (everything else = GẦN), replacing the four ACT-MOVE lists in place (canon overwrite; jamove amIds reads it: XA always offered, QUA through the existing «sai người» flows, CUNG at the palace, GẦN face to face). NPC agents read the same table (an NPC who is far does XA / QUA only).
- Hậu cung ring RIGHT board: XA + QUA plaques live at once; GẦN / GẦN·CUNG plaques shown, a tap routes via «Tìm gặp» / «Ghé cung» when she is not with the person / at the palace.
- Robot check: every ACT key has exactly one tag; every old act still reachable (act-move scan).
