# E-N19-ART — wire painted selx art (OD L2290 + L2332) + cổ trang loading/wait lines (OD L1630 item 7)
Session session_018GAZkAMWFeiifzzGpKGFpw · depth 6 · START_CTX ~0 % (context_usage read 0) · worker of Foreman E c4 · branch review/e-n19-art @ c04f0105 (on origin/main a2e40e74)
PRIORITY #1 CHECK ('SELX_ART|selx|loading|đang tải'): OD 17 | ledger 2 | claims 8 | main 15 | review/* 10 | archive 147 → reuse: jselxsc.js SELX_ART table, CDN img/selx-*.webp (Foreman C), kwait.js CTM_WAIT table + dev/test/wait-words-scan.py (review/loading-words already live). KIT CHECK: reuses kitScene/kitDialogue stage (no new part), CTM_WAIT.

## Before → after (table before code)
| Part | Before | After |
|---|---|---|
| SELX_ART gate / rooms / sanh | ev-nhap-cung (placeholder) | selx-gate / selx-rooms / selx-tiensanh |
| SELX_ART dong / tay / bac (3 sở) | ph-event-light (placeholder) | selx-so-dong / selx-so-tay / selx-so-bac |
| SELX_ART yard / hall / call | ev-tuyen-tu / ev-te-le / ev-te-le | selx-yard / selx-hall / selx-call |
| SELX_ART huong (kept, her OWN background) | ev-tuyen-tu | selx-huongnang |
| SELX_ART banhoa (sent home, her OWN background) | ev-tuyen-tu | selx-banhoa |
| SELX_ART_TODO | 12 wanted keys | only `fig` (full figures Giáo tập ma ma + Tổng quản thái giám) = ART REQUEST |
| Loading/wait words | CTM_WAIT table live; the «Chơi offline» panel (jload.js oaWord/oaSection/oaProg/oaNotes/oaBtns/oaPanel) still said Tải / offline / Wi-Fi / mạng di động / Đóng | Thỉnh / «đường xa đứt» / «đường xa vững» / Lui (VANPHONG) — whole panel group, one pass |

All 11 painted files exist on the CDN (img/selx-*.webp; checked in img/_index.json 30/11). Also painted and already wired elsewhere: selx-tanphong / laphau / hoathan / thangtran (jkstage.js KIT_EVBG).

## Done
- dev/build/jselxsc.js: SELX_ART = the 11 painted keys; SELX_ART_TODO reduced to `fig`.
- dev/build/jload.js (lines 499–548): every string of the offline-all panel in cổ trang words (Tải→Thỉnh, offline→đường xa đứt, Wi-Fi/mạng di động→đường xa, Đóng→Lui; «Safari» kept = product name, already a frozen leak).
- dev/test/offline-all.js asserts the new words; dev/test/text-hygiene-known.json: 7 old jload leaks removed, the moved Safari line re-frozen (same debt, new text).
- Rebuilt (index.html, sw.js).

## Tests
- text-hygiene --static PASS (new 0) · offline-all.js ALL PASS (Fold + iPad) · selx-wire ALL PASS · selx-days ALL PASS.
- selx-map.js FAILS identically on clean origin/main (`.click` of null on «Ra Dư đồ», the Luân hồi roulette race noted in the test) → pre-existing, not from this branch.
- Shots (scratch, not committed): selx-mock.js rooms+result on Fold 755x1000 + iPad 1180x820: the painted sở (room 1 «Giáo tập ma ma») and selx-huongnang with her figure on it show; 0 page errors.
- wait-words-scan.py: remaining hits are the CTM_WAIT table itself and false positives («mạng» = life, jveil «mạng che mặt»); no tech wait line left outside the table except boot-cover fallback text in kboot.js (frozen comment, unchanged).

## Open / honest limits
- ART REQUEST (FOREMAN_C_STATUS end): full figures for Giáo tập ma ma + Tổng quản thái giám.
- Not run: act-audit (no act door changed), btn-count path.js find-ability (no button added).
- Foreman E c4 is shutting down (MAIN 213 05:52Z order): RV READY goes to Foreman E2 session_01DgYSWnN256CtZ3tqnKQQ9j as well.
