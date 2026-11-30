# E-N21-IPAD4 report — 4 people on the iPad Ngự hoa viên / Dư đồ board (Foreman E c4, 30/11)
Session session_018GAZkAE6GRWCRLkibBDEYU · depth 6 · START_CTX ~0 % (context_usage read 0)
PRIORITY #1 CHECK: OD 53 | ledger 2 | claims 8 | main 15 (KIT_SLOTS jkit.js:111 spread:4, j59.js:72/248) | review/* 0 | archive 214 → RESULT: ALREADY LIVE ON MAIN, nothing to build.

## Owner row (OD L1841, verbatim, 18/11 ~05:05Z)
«Tôi thấy là ở chỗ ngự hoa viên á, cái bảng mà dư đồ á, có thể đặt được 4 người mà tại sao không đặt 4 người ta? Đặt 4 người thử coi.» → TRY 4 people, FIXED slots, never overlap, count chip real; sample shots first; Fold stays 2.

## Finding (live build origin/main a2e40e74, built index.html, direct mode)
Since KIT 33.12 (OD L1439/L1442, puzzle slots) the full-screen place view on iPad 1180x820 is a SPREAD of KIT_SLOTS.spread = 4 fixed slots; Fold one page = KIT_SLOTS.page = 2. So the trial she asked for is what main already does. No game change proposed; no kit part missing; no ART REQUEST; no KIT REQUEST.

## Described shots (scratch, not committed; mock = live game, her + 4 others placed in vuon via S.where)
Script: scratchpad vuon.js (boot like dev/test/place-fs.js, goTo home → Dư đồ → j77Tap("vuon") → Vào, close result card, wait 9 s). Also ran dev/test/place-fs.js and stage-slots-fixed.js.
1. iPad 1180x820@2, Ngự hoa viên, her + 4 others (5 people): stage 1162x599, dataset N=4, 4 figures in a row at columns ≈1/5 of the free width (free width = stage minus the right plaque column «Cung nhân 1 · Chí tôn 3 + Ân sủng / Nguy hiểm»): her (painted, fan, her pet slot) at slot 1, then three grey «Người lạ»/named silhouettes (Hoàng hậu Đổng Hàn Yên, Người lạ, cung nữ ???) at slots 2–4, same body height as hers, names under the feet, no overlap (wide skirts touch only at the hems, accepted by OD 16/11 19:54Z). Count chip top-left «5», bottom-right chip «+2» = people beyond the 4 slots (swipe for them). The 4th slot sits just left of the right plaque column, not under it. Reads clean, looks balanced; the board is full, not crowded.
2. Fold 755x1000@2, same state: stage 745x722, N=2: her at slot 1, the other slot filled with the next person when its picture has loaded (in my capture only her was drawn yet: a figure is hidden until placed, .j59wait), right plaque column «Cung nhân/Chí tôn + Ân sủng» overlaid on the painting. Fold stays 2 as ordered. Swipe gives the rest.
3. Earlier run via place-fs (palace hall r4, iPad): stage 1164x601 kplfs, 4 slots filled (her + 2 «Người lạ» + Hoàng tử) behind a result card — same 4-slot spread.
Tests: stage-slots-fixed.js iPad: slots [157.2, 337.1] in the SPLIT stage (not the full-screen place) — its one FAIL «loading: stage not in j59wait while a figure loads» is the harness's loading check on a cold run, unrelated to slot count; place-fs: no page errors on iPad. Fold place-fs not run beyond the shot above (no change made).

## Options for sếp's pick (law 16: no change without her)
A (recommended, = today): keep 4 slots on iPad / 2 on Fold. She just confirms «đã đúng ý».
B: if she meant 4 on the SPLIT room stage as well → that contradicts OD L197 (too crowded, max 3) — needs her word first.
C: if the board still feels empty with 4 people → that is the OD L2183 ask (interaction buttons on Dư đồ), a separate item, not N21.

## Rollover/handover: none needed (small job). Branch review/e-n21-ipad4 NOT created: no code change, nothing to review.
