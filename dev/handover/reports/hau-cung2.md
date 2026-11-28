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
