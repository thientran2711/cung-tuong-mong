# DRESS-CONTEST-OFF — report (DRESS-FIX2 seat, session_018GAZkAWH6WdKiA9qe1r4vH; order MAIN 191 28/11 19:16Z)

Owner (verbatim, 28/11 ~19:02Z): «Bỏ thi mặc đồ theo màu gì đó đi, hiện tại phần thi đó chả hiểu để làm gì».
Branch `review/dress-contest-off` from LIVE b9ec6aa2. Row-38 modal work stopped (row 38 = this card; it no longer exists).

PRIORITY #1 CHECK: MAIN 191 message (OD 28/11 ~19:02Z + L1803) | main jts.js Ý 2 (461–556) + week hook, jmkt tsMk*, jptime §14 mktspy, jitd kidThemes «Hợp đề», jlux luxTheme*, jevfit 20/21/95, jspread 24, jdc dcLoanRow, BAL keys (jlux/jbalarc/jbaleff/jbal/jbal2/jmkt) | review/*: none on the contest | claims: this seat.

## What is gone (whole family)
| part | before (LIVE b9ec6aa2) | after |
|---|---|---|
| schedule | jts week hook: month 3/9 tuần 1 → «Hội phối đồ: báo đề»; month 4/10 → «Hội phối đồ · <đề>» | removed; the hook runs `tsDressGone()` (old-save cleaner) |
| call card | tsDressAnnounce / tsDressAnnCard (rcpReg tsDressAnn): «Mượn» ×2, «Hỏi ma ma», «Hỏi người từng dự», «Sai tai mắt dò bên chủ hội», «Đã hiểu, sẽ chuẩn bị» | removed |
| contest card + board | tsDressCard (rcpReg tsDress), tsDressGame (kg82 «Phối đồ»), tsDressFinish/Pts/Best/NpcDress/Fill/Total/LuxK, TS_THEME, TS_SLOT, tsTagsFresh, ts-slot CSS | removed |
| makeup want | jmkt tsMk* (want, scouting, contest mirror «Trước gương đồng · <đề>», NPC knowing, points, result line), toilTasteNote «Đề …» line | removed (per-person taste kept) |
| runner | jptime §14 wrapper (Sai tai mắt runner) | removed; `ptReg("mktspy")` kept: an old save's runner on the road comes home with no word of the đề |
| item card | jitd «Hợp đề» row (kidThemes) | removed |
| jlux | luxThemesOf / luxThemeTags / luxThemeRange | removed |
| BAL | lux.capLo/ctFit/ctShow/ctOver/ctPlainK/ctPlainMin · eff.jts.dressVp/dressTop3/dressSung/dressDanh · cv.tsBorrow · odb.jts.rbSmart · toil.taste.theme/season/pts/w/scout/npc | removed (ptime row `mktspy` kept for the old runner) |
| art / sort rows | jevfit dress-contest, dress-contest-call, contest-art «Hội phối đồ»; jspread «Hội phối đồ: báo đề» | removed |
| words | jdc loan row «xong hội phối đồ thì trả»; KIT sample «cả Hội phối đồ» | «qua tuần sau trả»; dropped |

OLD SAVES (law 6c): `tsDressGone()` (jts) — after every load (deser wrapper) and every week: S.ts.dress / borrow cleared; a piece borrowed for the contest (bor.why "ts") goes home by the ONE loan return (jdc dcGiveBack: lender's book / co-op / ledger) with its plain log line; a queued card titled «Hội phối đồ…» is dropped. A saved queue entry (rk tsDressAnn / tsDress or a plain copy) is filtered in deserQ → no card and no «việc đã qua» lapse line.

## Scan (LUẬT SỬA CẢ NHÓM) — dev/measure/dress-contest-scan.py (code, comments stripped)
| build | player words | code refs | BAL keys | schedule | total |
|---|---|---|---|---|---|
| LIVE b9ec6aa2 | 20 | 175 | 41 | 2 | 238 |
| this branch | 0 | 0 | 0 | 0 | 0 (CLEAN) |

## Tests
- NEW dev/test/dress-contest-off.js (Fold 755×1000 + iPad 1180×820): code gone · no «Hợp đề» · 18 endTurn steps from months 3 and 9 (the jts week hook): no card / đề / log · old save with call + contest + plain cards + đề + a borrowed piece → no card, no lapse line, piece back with its lender · old save with the card ON SCREEN (mid-event) loads exactly like the same save without it (queue, clock, chest) · no page error. Branch PASS 16; LIVE FAIL 11/16 (bites).
- «plays on» after load: this harness's fresh life stands on «Sân chờ» (selection) on LIVE and here alike, so stepping on is proved by the coregates robot slices (noise-day + button-crawl real taps, Fold + iPad) on this build, not by this test.
- Stale tests (contest sub-case removed, comment «contest removed 28/11 (owner), dress-contest-off.js»): save-unseen-lists, ts-a, opt-card-scan, kit-fitfast-prof, own-flow-hold-scan, ptime2.test, monthly-ration, luxury, makeup-lux, makeup-theme, item-info, luxury-shots, bag-inline-pickers, dresscode-loan-scan, coop-dresscode, coop-dresscode-scan, measure/inlux, robot-rt (RT_TEST_DRESS self-test skips), empty-modal (now a plain sample card). Deleted: dresscode-ts-loan.js, measure/makeup-theme-bot.js. Results: empty-modal PASS 20/20 · makeup-theme 6/6 · save-unseen-lists fold 15/15 · luxury 11/12 (FAIL 6 «old save plays a month» = same on LIVE) · ptime2 FAIL 16/16/17/18 = same on LIVE (LIVE also 19) · ts-a / save-unseen-lists ipad «family» flaky once, PASS on rerun / same crash on LIVE.
- CORE GATES (dev/tools/coregates.sh vs b9ec6aa2): G1 one-core guard/bind/text/textrule/khac PASS · G3 floats none · G4 webkit-syntax/boot, odds-cap, coop-one-world, mk-layer, manifest, npc-purpose, dialog-fixed, dead-card, button-crawl, look-dedupe, q-softlock, next-dead, kit-std (6 ≤ baseline 28), noise-hygiene PASS · 93-press-keep FAIL 2 once («Tuyển chọn» row covered by #kveil; idle kseal attribute writes) → rerun on the branch PASS ×2, LIVE PASS = flake, not this change.
- Built files: index.html + sw.js rebuilt (build_site.sh).
Not done: a full robot life (no time before freeze); covered by the 18-week real-endTurn run + coregates robot slices (noise-day / button-crawl).

## RV-197 asks (19:24Z)
- 0 dangling refs: dev/measure/dress-contest-scan.py → CLEAN (rcpReg generators gone; the only «tsDress» left is the old-save filter rk==="tsDressAnn"/"tsDress" + tsDressGone). Tests: no test calls a removed name (git grep TS_THEME|tsDress[A-Z]|tsMk|kidThemes|luxTheme over dev/test dev/measure → only removal comments + the guarded robot-rt block). dress-call-exit.js lives only on review/dress-fix2 (superseded, never landed) — not on this branch. KIT.md entries (§ dress remarks art, Dressing board, art list, Hợp đề row, item-detail pickers) marked REMOVED; VANPHONG tone line no longer names the đề; measure/option-modal-scan.js sample retitled «Thử lá». Assets: assets.json = LIVE (pictures ev-yen-tiec / ev-dieu-lanh / ev-le-thu-3 / ev-toil-crowd-jealous are shared with other events: kept on the CDN). Old robot/measure data JSON under dev/measure/pass/data = history, untouched.
- MODGATE: assemble module list = LIVE (518 = 518, no module removed or added).
- Built files: index.html + sw.js rebuilt on the merged LIVE.
