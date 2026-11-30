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

## r5 (RV FAIL ebe5c9e5 r4-1 + RV whole-family sweep r4-1..r4-7, law 3/4/11) — worker D-ACCUSE-TIER-2 session_01964izFF9sebwfHgkJss9jR
ONE measured core for every miss line (jacct `msOf` / `msItems` / `missTxt`): the accuser's Đức / Danh / Bạc / Sủng / Thái hậu, rank, cấm túc, lãnh cung, held penalty, the pieces on the target, and the regard («quý») / grudge («oán») of every person in the case toward the accuser are read BEFORE and AFTER the act; the line names only what moved, with the real signed number. Punishments that fell on the accuser inside the act are named by reason («Bị phạt: tố hụt Hoàng hậu, phạm thượng»; «phản tọa tội nhẹ»), no numbers typed. The act's own roll (first aRoll of the accuser) marks a miss on the roads with no chFailAp. Wrapped roads: accuse (→ chTo → trinhhh), trinhhh, tocao, expose, trinhth, uyhiep + her own «Bác chứng cứ» card (RCVJ). `chFailWhy` (typed thù / −5) removed. nhẹ bổng: preview `chBongTxt()` = «bị phạt bổng 20 lượng, trừ 3 Danh, 3 Đức» (BAL.charge.fine/danh/duc, the keys chPunishX applies); the bổng log line names the MEASURED Bạc/Danh/Đức (`chDelta`); a phản tọa's Đức line says «vì bị phản tọa» (was «vì vượt phẩm xa xỉ»). j30 Tố cáo act line: typed «(Danh -5)» dropped.
No button / door added (law 2); D-BACK untouched.

| case (RV sweep, Fold) | before ebe5c9e5 (line vs real) | after (shown log line = measured) |
|---|---|---|
| r4-1 C she accuses the HH, miss | «Đức -3, Danh -8, … oán +12; phản tọa phạt bổng 20» vs real Danh −11, Đức −6, Bạc −20, HH −9 | «Mất: Đức -6, Danh -11, Bạc -20, Hoàng hậu oán ngươi +8, 4 chứng cứ … bị hủy. Bị phạt: phản tọa tội nhẹ» = measured |
| r4-1 bare j8 road (no full charge) | phạm thượng unnamed | «… bị cấm túc 1 tháng … Bị phạt: tố hụt Hoàng hậu, phạm thượng» |
| r4-2 target grudge | typed «oán ngươi +12» vs real −10 / +7 | measured «X quý ngươi -n, X oán ngươi +n» |
| r4-3 NPC accuser | «Mất: … ngươi oán ngươi +12» | «Tố hụt — <tên> mất: … ngươi quý <tên> -10, ngươi oán <tên> +9 …» |
| r4-4 nhẹ bổng preview / result | «phạt bổng 20 lượng» only | «phạt bổng 20 lượng, trừ 3 Danh, 3 Đức» = applied (test cell) |
| r4-5 Uy hiếp miss | no loss named | «Uy hiếp hụt — Mất: Danh -3, X oán ngươi +3. Vì sao: …» |
| r4-6 Tố cáo miss | typed «(Danh -5)», phản tọa Đức unnamed | «Tố hụt — Mất: Đức -3, Danh -8, Bạc -20, …» measured |
| r4-7 Trình Thái hậu miss | TH −4 unnamed | «Trình hụt — Mất: Đức -2, Thái hậu quý ngươi -4, 1 chứng cứ …» |
| A / B / D / F misses | partly typed | all measured (cells) |

Tests: accuse-tier.js +14 cells (each road × miss: every stat that moved is named with its real number, no named number that did not move, asserted on the SHOWN S.logs line; tự thú bổng line; nhẹ bổng preview = applied). Fold 755x1000 + iPad 1180x820 ALL PASS; MUTATE=1 → 4 FAIL; scan 66 call sites, 0. Regression 755x1000: punish-tier, punish-wit, charge-followups, charge-smoke, charge-trinh-punish, accuse-ready, accuse-plaque, accw.test PASS; punish-reason.js 15 FAIL identical on base ebe5c9e5 (pre-existing, names only differ).
Built offline (CDN index host blocked: build_site.sh minus assets.py, CDN img/*.json list from the current sw.js — same recipe as r1).
