# D-BACK — «Đòi lại chứng cứ» (worker D-BACK, MAIN CHÍNH 209) — branch review/d-back

PRIORITY #1 CHECK: OD 29/11 ~20:46Z row (owner verbatim + MAIN RULING) | main: Chứng cứ panel j79 kitEvidencePanel, j78 evidence acts (uyhiep/banphe), jcharge per-charge store, jcover (wipes UNFOUND traces only), j72 nợ-ân ledger — nothing gets back pieces a holder ALREADY has | review/* none (git grep «Đòi lại chứng cứ|dback» origin/review/*: 0) | claims none; FOREMAN D ACCUSE-TIER (MAIN 208 order 23:50Z) touches the accuse PREVIEW/punish tier — D-BACK does not touch ACT.accuse, punTier or chPunTxt (no overlap).
KIT CHECK: reuses the ONE door engine (jdoor row P15, jone TIER mode, kitPick plaques via jamove amMore), kitPanel sections + chRows rows + button.opt/kitParse rows (as «Dùng chứng cứ»), kit chip button kchipb, PEND choice card (pushDil/mkP). No new CSS, no new part.
Base: LIVE 396e7b30 (= 9b51ff5e + white-veil3). START_CTX ~8 %.

## What it does (owner ruling OD 29/11 ~20:46Z)
ONE door «Đòi lại chứng cứ» on a person who holds evidence about her; three tiers (law 2, cost and result rise together), numbers BAL.dback (jbaleff, law 4):
| tier | Tốn | Được | Mất (fail) | odds from |
|---|---|---|---|---|
| NHẸ Đổi chác | 1 of her pieces on that person · else a nợ ân that person owes her · else «Ân tình −1» (she now owes one ân, j72 ledger) | 1 piece back (most dangerous charge first) | nothing paid; holder's regard −3 | regard + nết (Rộng lượng, Thực dụng … / Thù dai, Kiêu ngạo …) − grudge; +10 when she gives a piece |
| VỪA Mua lại | Bạc 20/piece (only paid if accepted), up to 2 pieces | 2 pieces back | no bạc lost, but the holder KNOWS she fears it: weighs accuse/uyhiep/banphe ×2 against her for 8 tuần | greed/loyalty nết (Ham lợi +, Trọng nghĩa/Thanh liêm −) − hostility |
| NẶNG Sai người lấy trộm / đốt | khắc + her own maid | every piece of the most dangerous charge burnt | maid caught (lòng −8), holder's grudge, a REAL deed «sai người lẻn vào cung … lấy trộm chứng cứ» + 1 new piece (law 6a) | Tâm cơ (hers − holder's)/4, +15 when the holder is out of her palace |
- Law 6c trace: every piece that leaves a holder is written in S.dbLog {holder, target, n, charge, how đổi chác/mua lại/đốt, when}; bạc really moves to the holder.
- Law 1 two-way: same three ACTs for every consort. An NPC asking HER (Đổi chác / Mua lại) gets her choice card (PEND «dbask»: Nhận đổi / Không đổi · Bán lại / Không bán, real costs); an NPC theft on her burns her pieces or her people catch the maid (she gains a real piece). NPC minds weigh the acts (BAL.dback.npcW × pieces × 2 when the holder can already accuse). NPC↔NPC by roll.
- Law 7: odds words only; no %. Every line from dbInfo (one function: card, door, panel).
- Where (BAL.df, act-move): Đổi chác + Mua lại face to face (pop-up / Dư đồ ring door), the theft at the holder's palace (chest); Hậu cung card door; the Chứng cứ panel gets «Nàng nắm chứng cứ về ngươi (n)» (chRows) + «Đòi lại chứng cứ» rows, sub «Đang giữ: a · Bị nắm: n». The plain chip «Nắm N chứng cứ của ngươi» becomes the kit chip button that opens that panel (jaccr shows no evidence chip when she holds nothing on that person).
- Hidden while the person holds nothing on her (j15 kid rule); greyed with the real reason otherwise (no bạc, no maid, lãnh cung).

## Family fix (law 11)
- jaudit card preview of «a sent servant goes / confesses» read a TYPED copy of the no-send list (law 4): j78 trinhth/trinhhh/banphe/tieuhuy and every later no-send act still printed «X được sai đi bị bắt thì khai ra ngươi» + «Chủ tin +3» although runAct never sends a servant for them. Now it reads ACT_NOSEND (the list actSent uses).

## Tests
- dev/test/dback.js (new): Fold 755x1000 + iPad 1180x820, 26 checks each: ACTs, door P15 tiers + TIER mode + NPC tier, card door members + odds word + no %, hidden when nothing held, panel section, card chip, in-person + palace rows, each tier success/fail with real bạc / pieces / trace / maid / deed, NPC→her choice card, NPC→NPC theft, NPC mind → **ALL PASS, 0 page errors, no horizontal overflow**.
- charge-smoke.js PASS (0 page errors) · door-loss.js 394 ways 0 bad · door-row-hint.js: random-state robot, 4 runs: branch 9/15/6, LIVE 396e7b30 9/6/15 BAD — only P11 Tố xa xỉ / P7 Ngáng chân / gh rows, never P15 (pre-existing).
- KIT CHECK scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js` (Fold + iPad): FAIL 24 (3 rules: X06 bare ladder word in court tab, X08 ellipsis «Trong cung: Chương 1», X18 story «Thôi …» card) = the SAME 24 lines on LIVE (diff empty); 0 page errors.
- Stills (Fold + iPad, looked at): panel top / Đòi lại rows / door choice card. Not in git (owner rule).

## Kit requests filed (dev/kit/KIT_REQUESTS.md «30/11 D-BACK»)
- K-DOOR-CARDROW-SIGN: card-door members lose signs → LIVE P12 shows spent «Chứng cứ» as «Thành: Chứng cứ +». P15 avoids it by passing its own raw line.
- K-DOOR-ACTCARD-ROWS: door act card drops non-stat Tốn pieces («Ân tình 1», «Chứng cứ 1») and Bại/Kèm rows (dilLine has them). Kit keeper / KK93.

## Files
dev/build/jdback.js (new, after jone.js in assemble.py) · jbaleff.js (BAL.dback) · jaudit.js (ACT_NOSEND) · dev/test/dback.js · dev/kit/KIT_REQUESTS.md · this report.
