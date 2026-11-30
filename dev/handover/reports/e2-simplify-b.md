# E2-SIMPLIFY-B: SIMPLIFY ORDER (MAIN 214, 30/11 06:25Z), area (b) plus pop-ups

**Area:** serv / maid / Phận sự / Lãnh cung, plus the Hoàng thượng / Thái hậu / KSP / Thái y pop-ups.

**Seat:** Worker session_01DgYSWn2cGUxkRAvCp2BpXi, coordinator FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j. START_CTX ≈ 3 % (own estimate), so roll at 43 %, ceiling 60 %.

**PRIORITY #1 CHECK** ('Thái hậu|cung nữ lạ|Dò la|simplif'): OD 207 | ledger 12 | claims 8 | main 15 | review/* 0 | archive 0.
- Reuse (already built, at review): review/e-n4-serv 80661e5f (RV-E2-5), review/e-n2-night 79376548 (RV-E2-10), review/e-n3-thai ee2ff664 (RV-E2-9 FAIL → E2-N3-THAI-3).
- The talk family is review/talk-merge a6372bc8: PASS, landing as talk-merge-rv216 e865452e.
- Extra greps: 'Việc chủ sai|errand|srvErrandDone', 'Bẩm tin|tellMis|srv.intel', 'Theo hầu chủ|follow|beside'. They found no branch or seat on these three chains.

**Not mine:**
- SERV-ROAD «Nâng đỡ» / «Xử trí» (MAIN)
- the «Chứng cứ» door (Foreman D)
- HH + rival (E2-N1-RIVAL)
- the talk family (TALK-MERGE)
- core reach (F-CORE)
- the Long thai / Giữ thai fixes (E2-N3-THAI-3)

**KIT CHECK:** reuses the deck card (cardH), the jdoor deck door + jone tier rows (DOOR.card kit option rows), the result card, kit odds words and the ✕ = Thôi. No new part. The plaque face (Được / Mất) belongs to Foreman B.

## 1. What in this area is still a chain or a twin, beyond the three branches

The source is btn-count-3011 §v2.1 / v2.4 (not re-audited), plus a code read of LIVE e4d1082a (= 93b74df9 + LC48 rebuild) and the three branches.

Law 2 as now written: «NO MULTI-STEP CHAINS: one goal = one button (+ at most one level of Nhẹ/Vừa/Nặng) and one tap gives the whole result».

| # | flow (one goal) | today: separate steps | gap? |
|---|---|---|---|
| G1 | **Việc chủ sai** (cung-nữ road): the master's errand | (1) tap the card: it is accepted and she walks there (j42.js:241); (2) on the stage a «Việc chủ sai» chip appears (j42.js:154); (3) tap the chip and its pop-up; (4) tap «Làm xong: …» (j42.js:194). Only then does the result come: công lao, Chủ tin +3, the extras. The NPC servant runs the errand as ONE act (j95plan). | **YES, chain of 3 steps** |
| G2 | **Dò la cho chủ** (cung-nữ road): bring news to the master | (1) Hành sự › door «Dò la cho chủ» › row: Nghe ngóng or Tự đi dò la. The result is only «chờ dịp bẩm chủ» (S.srv.intel). (2) Walk to the master, tap her, then «Bẩm tin dò được» (j42.js:182). Only then: Chủ tin +5 and the master holds 1 chứng cứ. Also, Tự đi dò la already gives the master the evidence at step 1 and gives it AGAIN at step 2. The same «hold, then bẩm» happens for every other intel source: servant chat at another palace j42.js:353, «Hỏi thăm» j42.js:536, jsvt.js:149, watch jagknow.js:258. NPC maids do the same two acts (jagknow listen/scout → jagstaff tellMis). | **YES, chain of 2 steps + a double evidence** |
| G3 | **Theo hầu chủ** (cung-nữ road): attend the master where she is | (1) card «Theo hầu chủ» (walk only, Chủ tin +1); (2) at the place, tap the master, then «Hầu bên cạnh chủ» (rolled Chủ tin +2 / −1). The NPC maid does it as ONE act (jagstaff.js:68 `beside` with `at:` her place). | **YES, chain of 2 steps** |
| G4 | Thái hậu pop-up: Cầu xin | «Xin son phấn» · «Xin Thái hậu đỡ lời»: 2 flat buttons, different results. TALK-MERGE gave the HH twin set its tier words; Thái hậu was left «untouched». | no chain. Tier words only (one row in jtalkset), once talk-merge is on main |
| G5 | Thái hậu pop-up: Lấy lòng | «Thỉnh an, chép kinh» plus door «Dâng lễ vật» (2). This is the same shape TALK-MERGE kept for the Hoàng thượng (a gift = its own matter, PASS RV-216). | no, keep (law 11: the same as HT) |
| G6 | Cung nữ lạ (the target's maid) | Nhẹ «Sai cung nữ thân tín lấy lòng» (no bạc, loyalty cost) · Vừa «Mua chuộc cung nữ» (Bạc 40). One tap each; once bought, she reports by herself. | no chain, flat pair |
| G7 | Lãnh cung «Tìm chứng cứ minh oan» | The same button, tapped until there is enough evidence; at full the release is automatic. This is the owner's «dò la, đem chứng cứ về» model. | no |
| G8 | serv / ma ma / NVP pop-ups | ≤3 each, already a flat set (TALK-MERGE «hoi» set). | no |
| G9 | KSP / HT / Thái y | e-n2-night and e-n3-thai (see §2). | covered |

## 2. BEFORE → AFTER (buttons + taps from home)

Taps are counted from her room (home) and scrolling is not counted. Fold 755x1000 and iPad 1180x820 use the same path: the Hành sự deck and the person pop-up. «After» counts the three branches + talk-merge + this seat.

| matter | BEFORE (LIVE): buttons · taps | AFTER: buttons · taps | by |
|---|---|---|---|
| Phận sự «Hầu việc» | 1 door, 9 ways, the game picks any (no say) · 2 | 1 door, Nhẹ · Vừa · Nặng (3 rows; each auto-picks its best way, the result names it) · 3 | e-n4-serv |
| Lãnh cung «Ra khỏi lãnh cung» | 2 doors (Xin ân xá 3 + Kêu oan 2) · 3 | 1 door, Nhẹ · Vừa · Nặng · 3 | e-n4-serv |
| Thêm người hầu | 2 buttons (cung nữ / thái giám) › kind card › person | 1 button › person (one step fewer) | e-n4-serv |
| KSP info (Xem sổ thị tẩm · Hỏi sở thích HT · Xem sổ nguyệt sự) | 4 buttons on the KSP pop-up (incl. the twin Hỏi chuyện) · ≥6 | 1 flat set Nhẹ · Vừa · Nặng in Hành sự · 2 | e-n2-night |
| Hoàng thượng company | Hậu cung › Tìm gặp › Vào › tap him · 4 | Hậu cung › Tìm gặp → his pop-up opens · 2 | e-n2-night |
| HT «Chặn ngự giá» | always grey (dead) | gone (night choice only in the 10-s flip, as OD L1479) | e-n2-night |
| HT Lấy lòng | Hầu chuyện door (3 inside) + Hiến nghệ + Dâng lễ vật | Nhẹ Hầu chuyện · Vừa Hiến nghệ · Nặng Hầu ngài tiêu khiển + Dâng lễ vật | talk-merge |
| Giữ thai / Cầu tự / Thái y info | no guard button · 3 Cầu tự roads (one deep) · Thái y info deep | Giữ thai set · one Cầu tự set · Long thai card 1 tap (RV-E2-9 fixes running) | e-n3-thai |
| **Việc chủ sai** | card › walk › chip › «Làm xong» · **5** (3 + 2 on the stage) | **ONE tap on the Nặng row of Hầu việc: walk + do + result · 3.** The result names the errand and what came of it, from its real pool: công lao, Chủ tin, Hoàng thượng looked up / ma ma praised / the two masters closer. | **this seat** |
| **Dò la cho chủ → Bẩm tin** | Hành sự › door › row (3), then walk to the master › tap her › «Bẩm tin dò được» · **≥6** (2 buttons) | **ONE tap: the row's result already says «bẩm chủ: <chủ> nắm 1 chứng cứ của X · Chủ tin +5» · 3.** The «Bẩm tin dò được» button goes, together with its double evidence. Whole group: every intel source reports at once, and NPC maids the same (law 1). | **this seat** |
| **Theo hầu chủ** | card (walk) › tap master › «Hầu bên cạnh chủ» · **4** (2 buttons) | **ONE tap: walk + hầu bên cạnh (rolled) · 2–3** (it sits in the deck beside Hầu việc). «Hầu bên cạnh chủ» stays on her pop-up for when she is already there. | **this seat** |
| Thái hậu Cầu xin | Xin son phấn · Xin TH đỡ lời (no tier word) | Xin son phấn · nhẹ · Xin TH đỡ lời · vừa (one jtalkset row) | this seat, after talk-merge lands |

No feature is cut: every result of the folded steps stays in the one tap. Law 1: the NPC side already runs G1 and G3 as one act. G2 gets the same fold on the NPC side (no pending «tellMis» act), so role-parity stays even.
