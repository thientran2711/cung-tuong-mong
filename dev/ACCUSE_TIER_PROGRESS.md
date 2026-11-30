# D-ACCUSE-TIER (review/d-accuse-tier) — owner 29/11 ~23:50Z «chứng cứ / tố giác không rõ phạt gì»; Foreman D brief dev/handover/briefs/d-accuse-tier.md
PRIORITY #1 CHECK ('tố giác|punTier|accuseFailDanh|crimeTier'): OD 8 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 4 — reused: jcharge (chTier/chNeed/chPunish/chBack), jpun punTier*, jaccw gate, jaccp accpProof (via review/kit-act-card3 2d41e801, which folds accuse-plaque e85580c9 and the chFailFx miss cost); D-BACK («Đòi lại chứng cứ») untouched.
KIT CHECK: reuses kit fact rows (punRows / kitPanel notice), evidence panel act cards (j78 evidenceActs → kit card), jaccp plaque tag + accpProof data; draws nothing new.

## Root (LIVE 98d3566b)
The penalty of a proven charge = the charge's OWN weight (BAL.charge.C[c].tier, jcharge chTier) — 4 of 8 charges are nhẹ (vượt phẩm / mua chuộc = phạt bổng = Danh/Đức nhẹ; giấu đồ cấm / ức hiếp = cấm túc). Pieces beyond the need changed only the odds, never the penalty → «5–6 chứng cứ mà toàn phạt nhẹ». The hidden lighteners (punTwice → cấm túc, pregnancy → hoãn, Đáp ứng floor, already in lãnh cung = nothing) were never named → «có đứa bị cấm túc, có đứa không».

## Change (one core, law 4)
- `BAL.charge.more={per:2,top:"nang"}` (jbal2): every 2 pieces (+ witnesses) beyond chNeed/chWitNeed = one step nhẹ → vừa → nặng; never above nặng (tử tội only from a real tuDeed).
- jcharge: `chTierAt(t,c,n,w)` the ONE reader; `chTierBy(a,t,c)` (preview: what a holds now), `chXNow(t,c)` (the case running, CHX), `chMore(a,t,c)` (k more pieces → next weight, only if that many real pieces exist, law 6a), `chPenShort`, `chLiteWhy(t,x)` (rule 3 reasons), `chFailWhy` (rule 4). chPunish / chBack (phản tọa) / chConfess / chLie / Trình Hoàng hậu held case (t.chTr.x) / her notice «Chứng cứ» row / evidence rows (chRows, chLine) / chUseTxt / chWinTxt / chBackTxt read it.
- jaccw: warning record + card weight = accuser's proof (awX with accuser), tự thú reads the weight before the pieces are spent, gate preview reads chXNow.
- jacct.js (new, last): chPunish outermost passes the weight as an ARGUMENT (the jaccw gate holds/replays it unchanged); her notice row «Giảm / hoãn»; NPC log line; Tố giác / Xử tội result line «Tội X (mức): <tên> <phạt> — <lý do>»; a miss «Mất: Đức, Danh, thù, chứng cứ hủy; phản tọa …. Vì sao: <người xét> không tin lời tố (khả năng …)»; act lines: «(tội X, mức Y; thêm k chứng cứ thì thành mức Z)», Uy hiếp «nàng chịu chi vì sợ tội X, mức Y (phạt)», Bán: Tốn names the charge + weight.
- jaccp: plaque crime title «tội X (mức)», accpProof adds x / pen / up for the one act card.
- j71 / jtsb / j78: their previews pass the holder (same weight as the applied penalty).

## Family scan (law 11) — `python3 dev/test/accuse-tier-scan.py`
before (LIVE+act-card3): 47 call sites, 15 read the bare charge weight for a penalty/preview → after: 69 call sites, 0.

## Tests
`node dev/test/accuse-tier.js <url> 755 1000 <shots>` and `1180 820`: grid 60 cells (vp/uh/hd/mh × need/+2/+4 × plain/pregnant/punished today/Đáp ứng/lãnh cung) preview = applied, reasons named; owner case 5 vượt phẩm → nặng; hint; miss text + phản tọa same weight; NPC on her (notice Mức tội); pregnancy hold; «Giảm / hoãn» row; jaccw warning weight; family lines; real-tap evidence panel. MUTATE=1 (core broken) → 4 FAIL.

## r2 (RV-D-ACCUSE-TIER FAIL 2ebef213, 2 items)
1. chLiteWhy no longer names the seat; new `chSeatLoss(t,x)` = «mất ghế Hoàng hậu» only when the rank really goes (nặng not held / not inside; vừa with no lightener). Its own row «Ghế Hoàng hậu» in her notice, own clause in the result line / NPC log.
2. Every miss of the family carries Mất + Vì sao: `chFailAp` marks the miss (FAILED); Tố giác (ACT.accuse) AND her direct tap road ACT.trinhhh (evidence card data-kevact = trinhhh when a Hoàng hậu sits) share one result wrapper (DEP = outermost only); road words: Hoàng hậu road «Mất: Đức, Danh, Hoàng hậu quý ngươi −5, chứng cứ đã trình bị hủy. Vì sao: Hoàng hậu không tin lời tố (khả năng …)» (no phản tọa there); her own Hoàng hậu card «Bác chứng cứ» on an NPC's case says the same of the NPC.
Tests added: seat-loss probe; queen-road miss unit; REAL CLICK on the «Tố giác» card (Playwright click → j79 → evidenceDo → doAct) with a Hoàng hậu sitting, Fold + iPad → S.logs line has Mất + Vì sao.
Note (not mine): the log line may get «— Đức 18 → 21 (tiếng hiền thêm)» glued from an unrelated earlier Đức gain (log merge); her Đức really falls (30 → 27 probed).

## r3 (RV FAIL f94edef7 r2-1, law 3)
The Mất + Vì sao / «Tội X (mức) …» words are no longer appended to the act's own line: they are their OWN log line («Tố hụt — Mất: … Vì sao: …»), written after the act line (microtask), only in her cases. The act line keeps its true annotator suffix («— Danh 26 → 18 (bị chê trách)») and the result card parses only the act's words (no «Danh −8 · mất»). Test asserts added (real click, Fold + iPad): no «a → b» rise on Đức / Danh in the act line, no «· mất» on the card.

## r4 (RV FAIL 3dd59ff0 r3-1, law 3/4)
«Tố hụt» Hoàng hậu item = the MEASURED change of her regard (aff before/after the act, jacct wrapRes + RCVJ «Bác» wrapper → chFailWhy dh); 0 → no item (never a typed −5). Test: regard at the floor (−19 → −19) → no Hoàng hậu item; the moving case is the queen-road cell (−5 measured).
