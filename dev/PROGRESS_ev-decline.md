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
