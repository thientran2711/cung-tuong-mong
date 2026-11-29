# PROGRESS ev-decline (EV-DECLINE, owner OD 29/11 ~20:24Z «Rồi nút chọn không chuộc đâu?»)
Base: review/notice-order2-r2 32240d91 (NOTICE-ORDER fixed, rebased from ff182059). Branch review/ev-decline.

PRIORITY #1 CHECK: OD L2847-2848 (ruling) + THOI-CARDS OD 26/11 ~22:43Z + DECLINE-THE-EMPEROR BAL.cv.decl (OD L1877) | main: jil.js PEND.ilback ALREADY had a
«Thôi» option with a j67 line, j8 PEND.ksp already had «Cáo bệnh» | review/*: notice-order2-r2 (base) | claims: NOTICE-ORDER session (coordinated by basing on ff182059).
KIT CHECK: reuses the kit option card (dilLine / j67 rows Tốn · Được · Mất), j3 kitCancelIx (KIT 32.10) unchanged, BAL.cv.decl.

ROOT: the decline road existed but was named bare «Thôi» → KIT 32.10 (j3 KIT_CLOSE_W + kitCancelIx) turns a bare close word with no fx into the ✕,
so the owner saw ONE card + ✕. Fix = the decline is a story choice named for what she refuses («Thôi, không chuộc»), with Tốn / Được / Mất rows (law 3),
so it is drawn as a card; the frame then has no cancel → no ✕ (forced choice between the two). KIT.md §32.10 gets the EV-DECLINE rule.

FAMILY (law 11) — scans: `python3 dev/test/ev-decline-static.py` (every PEND builder + every inline opts/o list; BUILD=<dir> for the base) and
`node dev/test/ev-decline-scan.js dev/index.html` (live, 61 PEND families openable from one save; copy of thoi-live-scan). Before → after (static):
| frame | before | after |
|---|---|---|
| jil PEND.ilback «Đồ cũ trở về» | «Chuộc về» + ✕ (bạc short: no card at all, only ✕) | «Chuộc về» (greyed when short) + «Thôi, không chuộc» Tốn: không · Được: giữ bạc · Mất: món đồ ở lại ngoài cung, người giữ có thể bán đi |
| jil PEND.ilconf «Đồ bị tịch thu» | «Chép kinh sám hối, xin lại» + ✕ | + «Thôi, không xin lại» Tốn: không · Được: giữ sức · Mất: món đồ còn ở Nội vụ phủ |
| jnf PEND.nfsum (ngự giá đổi ý) | «Tắm gội chờ giá» only (forced) | + «Cáo bệnh» (kspDecl, same as PEND.ksp, BAL.cv.decl) |
| jctn PEND.ctnsum (đứng đầu hội thi → thị tẩm) | «Tắm gội chờ giá» only | + «Cáo bệnh» (kspDecl) |
| j77 j77LastWalk (đi tới nơi, hết khắc) | «Đi» + ✕ | + «Thôi, ở lại đây» Tốn: không · Được: còn khắc làm việc ở chỗ này · Mất: buổi này chưa đến <nơi> |
Static DECIDE-1: 4 builders + 4 inline lists → 0 + 0. Not decisions (listed in the scan's KNOWN with reason): pickers built in loops (wkgive, pgpick,
vlnvp, tsgift…: several actions live, bare «Thôi» = picker ✕), story steps («Tiếp tục», «Tạ ơn»), info cards («Đã xem», «Biết rồi», «Về tẩm cung»).
Live scan (before): 7 DECIDE-1 rows = night1/vnight (multi-action night step, test state), taintpick/runner (pickers), pmLad (info), nfsum/ctnsum (fixed).
`kspDecl()` (j8) = ONE «Cáo bệnh» road for every summons to her night (ksp, nfsum, ctnsum).

TESTS: `node dev/test/ev-decline-look.js dev/index.html <out>` PASS (Fold 755x1000 + iPad 1180x820: 6 frames each, NO road on show as a card, no ✕;
stills looked at). `node dev/test/thoi-cards.js` PASS. kit-std-scan REPORT_ONLY: X06 12, X08 4 — same as base ff182059 (pre-existing).
Co-op: the guest seat gets the same PEND.ilback / ilconf builders (jcoopworld ilAsk) — same cards.

## HANDOVER (worker rolled at ~60 % ctx, 29/11 ~23:00Z) — job ev-decline-2 for the successor (MAIN 208 parked it as job (8) for MAIN 209)
- Landed: ev-decline-rv209 37f59264 (7c802535 on NOTICE-ORDER 32240d91). Files: jil.js PEND.ilback / PEND.ilconf, j8.js kspDecl() (+ksp), jnf.js nfsum, jctn.js ctnsum, j77.js j77LastWalk; KIT.md §32.10 EV-DECLINE; tests dev/test/ev-decline-{static.py,scan.js,look.js}.
- Task ev-decline-2 (rv209.md, law 2): «Đồ cũ trở về» (PEND.ilback, jil.js) has only a bạc road «Chuộc về» (fx bac:-x.pr) + «Thôi, không chuộc». Add a matching NON-bạc road per tier Nhẹ·Vừa·Nặng; family = the 4 same-kind cards (ilconf «Chép kinh sám hối, xin lại» is a Sức road → needs its bạc / other match; nfsum/ctnsum «Tắm gội chờ giá»/«Cáo bệnh» and j77LastWalk «Đi»/«Thôi, ở lại đây» — check if the tier law applies there).
- REUSE (PRIORITY #1): ilconf atonement road (Sức via BAL.il.confSuc) = a ready non-bạc pattern; BAL.il (ransomPct, againW, shopP); Nội vụ phủ tray buy-back ilShopTiles; npcWhy / ilWant buyers (law 6c: the holder can sell on). Candidate roads: Vừa «Nhờ thái giám Nội vụ phủ đòi lại» (Sức/khắc + odds word, BAL), Nặng «Đem món khác đổi lại» (an item of matching value, kit item picker) — numbers in BAL.il only.
- Co-op: PEND.ilback also runs on the guest seat (jcoopworld ilAsk / COOPW.ilWant(pp,how,pay)) — a new road must pass its pay through ilGo.
- Tests to extend: ev-decline-look.js (CASES ilback / ilback-poor / ilconf) on Fold 755x1000 + iPad 1180x820; thoi-cards.js; kit-std-scan REPORT_ONLY (base X06 12 / X08 4).
