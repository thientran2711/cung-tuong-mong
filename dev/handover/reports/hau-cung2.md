# HAU-CUNG2 — finisher, WORKLIST row 39 (session_018GAZkAyWxJJTR3oGfUZ3fC, child of MAIN 190)
START_CTX ~4 % of 1M window. Lane UI.

PRIORITY #1 CHECK: OD 27/11 ~00:05Z L2702 (round picker avatars), ~00:32Z L2710 + ~00:42Z L2715 (info only, big frame, 1–2 general options), ~01:05Z L2729 (approved), ~04:20Z L2803-area «đưa lên live đi» (ring-build + kk54 tick); WORKLIST_OPEN row 39; reports kk51p.md, rv-165.md §6/§6b; MAIN_STATUS L94; review/hau-cung-ui (d562fe84, 15/11 — OLD, unrelated Giao tình work), review/kit-person-panel 31f83ba0, review/kit-person-panel-rv165 34d41e13 (RV-165 PASS); origin/main 06f1c98a: dev/build/jkpp.js + jamove.js present (ACT-MOVE-5 version of kppSrc: amCardBtns(v,kind) positional), KIT §6.4b + §6.4c.

## Verdict: row 39 is ALREADY LIVE — no branch, nothing to review
The person info panel landed with ACT-MOVE-5 (jkpp.js on main, newer than the RV-165 PASS sha 34d41e13; diff vs that sha = only the ACT-MOVE hook contract + amWhoOf + bigpage lib in the test). No code change made. No RV needed.

## A/B on LIVE 06f1c98a (built index.html, file://), `node dev/test/kit-person-panel.js <url> WxH <out> <tag> 1`
| device | exit | cards | bad | page errs | tabs | buttons per card (court / rv / men / staff) | portrait px |
|---|---|---|---|---|---|---|---|
| Fold 755x1000 | 0 | 4 + kid none | 0 | 0 | Thông tin · Giao tình | Tìm gặp / Tìm gặp + Ghé cung / none / Tìm gặp (disabled) | 240x453 (rv 223x420) |
| iPad 1180x820 | 0 | 4 | 0 | 0 | same | same | 181x341 (rv 144x272) |
| cover portrait 412x1058 | 0 | — | — | 0 | rotate prompt «Xoay ngang điện thoại để chơi» (KIT §0.1, by design) | — | — |
| cover landscape 1058x412 | 1 | 4 | 4 | 0 | same | buttons CUT (below fold), tab content scrolls | 120x226 |
Looked at stills: Fold court/rv/men info, iPad rv info, ring tap rv (Fold), cover portrait + landscape. 0 act buttons on the Hậu cung card; big frame kept; one fact once (no duplicate labels).

## Findings for MAIN 190 (not fixed — freeze, LIVE behaviour kept)
1. ROUND PICKER AVATARS (OD 27/11 00:05Z) are no longer visible: RING-BUILD-2 (KIT §104.2 (B), landed after owner «đưa lên live đi» 04:20Z) replaced every face strip `pager()` with ONE button «‹ tên · i/n ›» that opens the stage ring (full-screen figures, no acts dropped on Hậu cung). The §6.4c round-face CSS is still in jkpp.js but has no strip to style. Owner may not know her round row is gone. Owner question (do NOT re-ask what she ruled; just show her): keep the ring button (LIVE) or bring back the round-face row on Hậu cung only. Per FLIGHT PLAN T2 → keep LIVE.
2. Nam nhân card has NO «Tìm gặp»/«Ghé cung» (amCardBtns → null for men, kit defaults give none). OD 00:42Z says «cùng lắm … 1 hoặc 2 option» (at most) → allowed; noted only.
3. Phone/cover LANDSCAPE (1058x412; same family 844x390 KIT-listed): the Hậu cung person card sits below the visible panel (top card + tabs + Bảng tài nghệ + pager fill 412 px); its Tìm gặp/Ghé cung are cut. Same on LIVE (no change by this job). Not a play-stopper (info only; meet/visit also on Dư đồ). For the UI lane after the flight.
4. iPad rv card: «DẠO NÀY» line ends «Hoàng …» with a «!» chip (text clipped with ellipsis) — cosmetic.
Shots: /tmp/claude-0/hc2/{fold,ipad,cover,coverL}/ (local; not uploaded).

## JOB 2 (MAIN 190 18:39Z) gift picker K-KRI-RING-BIEU — DROPPED on MAIN 190 18:46Z (KK78 owns it: review/kk78-kriring 690cfb68)
Finding handed to RV-196 / KK78 (not covered by 690cfb68): j3 showModal rebuilds #modal.className → .kri-hide drops when the SAME picker is re-shown under the open ring (tsOpener's 2nd showModal on «Biếu quà làm lành › Đồ trong rương»): grid + backdrop come back UNDER the ring (veil over its «Biếu» = the robot's covered kipgo / re-open loop; HUD + tab bar tinted). A ring layer removed by another kitScene.open leaves KRI_DLG===m → that picker never re-opens its ring. Real taps on LIVE 3211955a Fold: ring path (bright item → «Biếu») gives the gift (inv 54→53). WIP patch review/kri-ring-bieu-hold-wip 0ba19188 (kriMH hold + kriLive reopen; draft test, not gated).

## JOB 3 (MAIN 190 18:46Z) WX-GARDEN-ACTS — RV READY review/wx-garden-acts 8e1f09c3 (on LIVE b9ec6aa2, ancestor OK)
PRIORITY #1 CHECK: OD 15/11 jweather header («the risk belongs to OUTDOOR ACTS … indoor acts and fine weather: nothing»); no review/* branch on wxOutActAny; jlooks lkAfterAct shares the rule.
Cause: wxOutActAny's place rule (S.place==="vuon" && !indoor && !WX_IN) tagged EVERY dialog option via the jweather showModal wrapper, and jlooks' chooseM wrapper ran the garden outing on them.
Fix (one rule, family): (1) WX_UI = whole-label screen buttons (Quay lại / Để sau / Đã hiểu / Đóng / Xem / Đeo / Đeo ngay / Tháo / Nhận / Bỏ qua / Hủy / Lui / Tiếp theo / Trở lại, «Đeo «…»» / «Đổi phần thưởng «…»») are never acts; story acts like «Nhận tội, …» stay acts; (2) for DIALOG options (dlg=1: showModal tag + jlooks chooseM) the place rule needs a real act (non-zero fx or a k/khac time cost); act cards (runOpt) / deck cards (cardH) unchanged; named outdoor acts (WX_OUT) unchanged.
Gate dev/test/wx-garden-acts.js (12 cases: real dialogs dhNotice / dhPick(back 1/0) / kit info panel / plain dialogs + the rule for act cards):
| build | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| fix 8e1f09c3 | ALL OK | ALL OK |
| LIVE b9ec6aa2 | FAIL 6 | FAIL 6 |
| MUTATE −(dlg real-act rule) | FAIL 3 | — |
| MUTATE −WX_UI | FAIL 1 | — |
one-core-guard PASS; ag-wx ALL 6 PASS. Looked: Fold «Đeo «Tuệ nhãn»» in Ngự hoa viên, giông tố — LIVE every option carries the «!» Kèm chip; fix: none on the 3 bonus picks. Residual (LIVE, not weather): «Quay lại» still shows a «!» chip (opts reader), unchanged.

## ROLLOVER (28/11 ~19:18Z, ctx 31 % ≥ START 4 % + 25 %) → HAU-CUNG3
Open: (a) review/wx-garden-acts 8e1f09c3 at RV-195 (await verdict; restack on LIVE if it moves: merge origin/main, rebuild, rerun dev/test/wx-garden-acts.js Fold+iPad). (b) NEW JOB from MAIN 191 19:16Z (verbatim): «play-stopper hunt on LIVE b9ec6aa2 — one full life Fold 755×1000 + one iPad 1180×820, newest build; look for softlock / dead or covered button / JS error / notice hidden / life ending with no warning. Fix what is in your area (Hậu cung, gift, garden, weather), RV READY → RV-195; others: one line «FOR MAIN 191 PLAYSTOP» in MAIN_STATUS + tell me.» Harness: dev/test/robot-rt.js (robot real taps; Foreman E uses it) — note it does not drive the item ring (kitRingItem): a picker ring = tap the bright item, then the act button; the hidden #modal grid under the ring is NOT a game fault (see JOB 2).
Worktrees: /home/user/wt/hc2 (branch review/wx-garden-acts), /home/user/wt/hc2-live (LIVE detached), /home/user/wt/hc2-ho (handover sparse). Scratch tests /tmp/claude-0/hc2/.

## RV-196 VERDICT (28/11 ~20:15Z, rules lane, MAIN 191) — review/wx-garden-acts 8e1f09c3 → **PASS → LAND 8e1f09c3** (LIVE b9ec6aa2 is its parent; FF-able)
PRIORITY #1 CHECK: OD 15/11 jweather header (risk = outdoor acts only) | main jweather.js wxOutActAny / jlooks lkAfterAct | review/* none other on wxOutActAny | claims: HAU-CUNG2→3.
KIT CHECK: reuses kit option card (kaRows Tốn/Được, «!» hint chip) — no new UI part; dev/kit/KIT_CHECKLIST.md read.
- Gates (my runs): wx-garden-acts Fold 755x1000 ALL OK, iPad 1180x820 ALL OK; LIVE b9ec6aa2 Fold FAIL 6 (the gate catches the fault); one-core-guard PASS; ag-wx ALL 6 PASS; kit-std-scan REPORT_ONLY SUBS=0 = X06 4 + X08 2 on branch, the SAME findings on LIVE (court tab, not this area); 0 page errors.
- LOOKED (own stills, overlays #kveil/#kboot/#klife/#kroulw/#kdaytc/#kload removed — the test's own shot is not the dialog): Fold «Danh hiệu lên bậc» in Ngự hoa viên, gió lớn sev 3: «Đeo ngay» Tốn không / Được không, no Kèm; iPad garden dialog «Giúp nàng ta nhặt khăn» (fx Sủng+) keeps o.x «kèm: cảm lạnh … trơn ngã …» (behind the card's «!»).
- Laws: 3 ✓ (a screen button is no act → no cost-only risk on it) · 4 ✓ (BAL.wx untouched) · 6 ✓ named outdoor acts + real garden options keep the risk · 7 ✓ no new words · 9 ✓ no UI part · 11 ✓ one rule for jweather + jlooks (both wrappers).
- NOTE for MAIN (not blocking, matches the brief «real act = non-zero fx or time cost»): a dialog option whose ONLY effect is in its go() callback (no fx, no k/khac) — most event options are built that way (static scan: ~2 000 of ~2 200 {n,…go} options carry no fx) — no longer gets the garden PLACE rule risk; named outdoor acts (WX_OUT: dạo/ngắm/hái/…) still do. If MAIN wants every real go()-act in the garden to carry the risk, the narrow follow-up is: wxRealAct also true for o.go && !o.nav (WX_UI already removes the screen buttons).
