PRIORITY #1 CHECK ('tố giác|punTier|accuseFailDanh|crimeTier'): OD 8 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 4
# REPORT D-ACCUSE-TIER — review/d-accuse-tier 37b86a3f (SSK), worker session_01964izE6KnF6ewNYjj6kduw
Base: LIVE 98d3566b + merge of review/kit-act-card3 2d41e801 (KIT READY at RV-210; it folds accuse-plaque e85580c9 + chFailFx — stacked on the successor of the brief's accuse-plaque, so no second plaque helper and no clash on the miss cost). If act-card3 is rejected, this branch must be re-stacked.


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

## Tests run (all on the built index.html of 37b86a3f)
- accuse-tier.js 755x1000 + 1180x820: ALL PASS (grid 60/60 + 10 checks); MUTATE=1 → 4 FAIL (core check bites).
- Regression 755x1000: punish-tier, punish-wit, charge-followups, charge-smoke, charge-trinh-punish, accuse-ready, accuse-plaque, accw.test, cover: PASS / 0 page errors.
- punish-reason.js: 14 FAIL — IDENTICAL 14 on the base (HEAD before my change: same list, «fall: Quý nhân → rank 2», notice rows…) → stale pre-existing test, not this work.
- Shots (scratch, not uploaded): evidence panel rows «Hại dung nhan (vừa): Chứng cứ 2/3 · Tìm chứng … · Phạt: giáng một bậc», «Vượt phẩm xa xỉ (vừa): Chứng cứ 5/2 · đủ để tố · Phạt: giáng một bậc · thêm 1 chứng cứ thì thành mức nặng»; Tố giác card Thành «<tên> bị giáng một bậc (tội vượt phẩm xa xỉ, mức vừa · thêm 1 chứng cứ thì thành mức nặng)»; Uy hiếp «nàng ta chịu chi vì sợ tội …, mức vừa (giáng một bậc)». Fold + iPad, no overlap, no cut text.

## Notes / open (not changed, law 16)
1. BUILD: the image CDN index host (ctm-img…workers.dev) is blocked by this environment's network → build_site.sh stops at assets.py. Built offline with the same script minus assets.py (assets.json unchanged — no image added) and the CDN img/*.json precache list taken from the current sw.js. SWGATE: every quoted path of LIVE sw.js is in mine. Lander may simply rebuild.
2. Kit card «Bán cho phe khác»: the kit parser prints the Tốn item as «Chứng cứ 7» only — the charge/weight I add there shows in the door/plaque line and a.line, not on the kit card (kit parse, no change without kit keeper).
3. The kit evidence card shows no «hỏng» row before the tap (Mất is in a.line / plaque lift / «!»); the RESULT of a miss now names Mất + Vì sao. If MAIN wants Mất on the card face, that is KK93's one act card.
4. Tuning: BAL.charge.more.per = 2 (Fold/iPad readable: «thêm 1–2 chứng cứ»). Owner case: 5 pieces of vượt phẩm on a Quý nhân → nặng (giáng + lãnh cung).
5. NPC accusers (law 1): same A.f / judge / jaccw / chPunish path, checked in test (NPC on her: weight nặng, notice Mức tội; warning card weight = core).

## RV rounds
- RV-D-ACCUSE-TIER (session_01964izCyH6WnUnVRzJN7beC) r1 FAIL 2ebef213: F1 seat loss named beside a cấm túc → chSeatLoss (own row); F2 queen-road (Trình HH) miss had no Mất/Vì sao → chFailAp mark + ACT.trinhhh wrapped (DEP outermost) + real-click test. Fixed f94edef7.
- bd6633cd: kit-wear-row.js restore dropped (MAIN 209: retired by kk-wheel7).
- r2 FAIL f94edef7 / bd6633cd (r2-1): appended words fooled the log annotator (false «Đức 24 → 27», card «Danh −8 · mất") → the explanation is its OWN log line after the act line (jacct note(), microtask, her cases only); asserts added (no rise on a fallen stat, no «· mất»). Fixed **3dd59ff0** (current SSK, sent to RV).

## HANDOVER (worker stops at ~40 % per Foreman D c6, 02:02Z)
State: review/d-accuse-tier **3dd59ff0** = LIVE 98d3566b + kit-act-card3 2d41e801 + this work; awaiting RV re-review. Only deletion vs main: dev/test/kit-wear-row.js (allowed).
If RV finds more, the successor: worktree off review/d-accuse-tier; build OFFLINE (CDN index host blocked in this env): copy of build_site.sh minus assets.py, IMGJ = the https://…/img/*.json entries of the current sw.js PRE list (my script was /home/user/wt/dacc-offline-build.sh). Tests: `node dev/test/accuse-tier.js file://…/index.html 755 1000 <shots>` and `1180 820` (MUTATE=1 must FAIL), `python3 dev/test/accuse-tier-scan.py`, regression punish-tier / charge-trinh-punish / accuse-ready / accw.test (punish-reason.js has 14 pre-existing FAILs on base).
Key code: jcharge chTierAt/chTierBy/chXNow/chMore/chPenShort/chLiteWhy/chSeatLoss/chFailWhy; jacct.js (chPunish weight-as-arg wrapper, notice rows «Giảm / hoãn» + «Ghế Hoàng hậu», wrapRes on ACT.accuse + ACT.trinhhh, judge, RCVJ.trinhhh «Bác», note() own log line, evidenceActs words); BAL.charge.more {per:2, top:"nang"}.
Known, not mine: queenP() = rivals[0] only (tests must make rivals[0] the queen); kit card «Bán cho phe khác» Tốn shows only «Chứng cứ N»; kit evidence card has no «hỏng» row before the tap.
- r3 FAIL 3dd59ff0 (r3-1): «Tố hụt» typed «Hoàng hậu quý ngươi -5» → measured change (aff before/after), dropped at 0; floor test cell. Fixed **ebe5c9e5** (current SSK). Handover above still valid (state sha now ebe5c9e5).

## r5 — SSK 5190aabd (successor D-ACCUSE-TIER-2 session_01964izFF9sebwfHgkJss9jR, 30/11 ~03:20Z)
PRIORITY #1 CHECK: OD L2868 | main jcharge/j8/jpun | review/d-accuse-tier ebe5c9e5 base, review/d-accuse-tier-rv sweep (r4-1..r4-7) reused as test cells | claims D-ACCUSE-TIER-2.
Fix: one measured core for all miss lines (jacct msOf / msItems / missTxt + aRoll / punish capture), chBongTxt + chDelta (jcharge), j30 typed Danh dropped. Full table + tests: dev/ACCUSE_TIER_PROGRESS.md «r5» on review/d-accuse-tier.
Build recipe (offline): build_site.sh minus assets.py; IMGJ = the CDN img/*.json list in the current sw.js (CDN index host blocked here). Worktree needs dev/{build,site,test,measure,kit,art} + rank + audio + icons.
Tests: `node dev/test/accuse-tier.js <url> 755 1000 [shots]` and `1180 820` ALL PASS; MUTATE=1 → 4 FAIL; `python3 dev/test/accuse-tier-scan.py` 66 sites, 0.
