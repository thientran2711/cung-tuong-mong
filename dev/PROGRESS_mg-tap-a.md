# PROGRESS mg-tap-a (worker HOA-FIX, ordered by MAIN 210 30/11 ~02:48Z; reports to MAIN 211; reviewer RV-214)
Branch review/mg-tap-a stacked on review/hoa-fix (9f47583b) → origin/main 98d3566b.
PRIORITY #1 CHECK: OD 2892 (owner Cắm hoa row, rules 1–2, whole family law 11) | main: k91Pointer j91:35, kgTut/kgTutPt j82 (hand), jnwp doiline (had tap-select sel, unreachable by real taps), jnwq lay/sort/seat, jcraft_ve, jcraft_kim, jhd hoadien | review/* hoa-fix (mine) | claims none.
KIT CHECK: reuses .kgt-hand + KG82_HAND + kgTutPt (§13.7), kit tokens (--k-card, --k-hair, --good, --red, --gold), k91Pointer; NEW kit part `.kgstep` + kgGuide/kgSay registered in dev/kit/KIT.md §13.7b (same branch).
MAIN order (verbatim, 30/11 ~02:48Z): «take group A next (tap-tap path + step line + lit target + per-step đúng/chưa đúng + first-move hand) on a new branch review/mg-tap-a stacked on hoa-fix; then group B (step line + first-move hand, gestures kept). Same rule overwrite: one step line in play is allowed for these boards now.»

## Before → after (runtime scan, real touch taps on the thing then on its place)
| kind | engine | tap-tap before | after | step line | đúng / chưa đúng per move | first-move hand |
|---|---|---|---|---|---|---|
| doi Câu đối | doiline | does nothing | works | yes | yes (Đúng: đối được nét / Chưa đúng: nét này khác · chưa lật gương) | chạm |
| ve Vẽ (place) | inkwash | nothing | works | yes (+ ink «giữ» line) | yes (Đúng chỗ như mẫu / lệch so với mẫu) | chạm |
| kim Khéo tay | papercut | nothing | works | yes | yes (Đúng chỗ / lệch chỗ / không còn lỗ hình này) | chạm |
| le Lễ nghi | lay | nothing | works | yes | yes (imm boards; hard boards judge at ✓ → «Đã đặt …») | chạm |
| tc Trị cung | sort | nothing | works | yes | same | chạm |
| thq Thái hậu hỏi | seat | nothing | works | yes | same | chạm |
| hoadien Dán hoa điền | hoadien | nothing | a tap places it | yes | judged at «Dán» (unchanged) | chạm at the spot |
| huong Điều hương | blend | already works | — | not added (MAIN can ask) | — | — |
| tho / kinh / may / thu_tam / dauho (group B) | trace / fling | gesture by nature (kept) | — | yes | — (MAIN: line + hand only) | «kéo» along the path |
Lit target: these boards keep their own «?» hint glow; the first-move hand points the exact spot. Hoa (review/hoa-fix) has its own lit targets.

## Tests (local build, python3 dev/build/assemble.py)
- node dev/test/mg-tap-a.js dev/index.html 755x1000 → ALL OK; 1180x820 → ALL OK (27 checks).
- node dev/test/hoa-fix.js → ALL OK (no regression); mg-noword-b.js ALL OK; mg-pool-b.js ALL PASS; nwpoem-play (doi, LV 0) and nwquiz-play (le, tc, thq, LV 3) reach the result, no errors, no overflow.
- dev/test/hoa-dien.js: TimeoutError waiting for '#kg82 [data-hdk]' — SAME on the base without this branch's change (pre-existing).

## r3 — RV-217 FAIL (efd38997) fixed; restacked on LIVE 14ff770d → branch review/mg-tap-a-r3 (a force-push to review/mg-tap-a was refused; the old branch stays as it was)
| # | RV-217 item | fix |
|---|---|---|
| 1 | law 16: HD_ANC still at up .28 | re-ran `python3 -I dev/art/mkfit/hdanchor.py` (7208 rows) → `--check` OK; mg-play2.js 19/19 ok; Fold still: the sticker sits on the brow-centre spot, raised to vị trí 2. My r2 note «no baked anchors» was wrong (comment fixed). |
| 2 | law 5: hoadien hand = the answer | no hand and no extra line on hoadien (one-move board); its own kg82Guide line now says «Chạm hoặc kéo hoa điền tới giữa mày» / «Chỉnh giữa hai mày, rồi bấm ✓ Dán». |
| 3 | stale KG82.inHand | cleared on kg82Play start, kg82Close, board canvas gone, jnwq round change (dd / drag reset); k91Pointer drops a held thing whose token was cleared (never carries it). Hold only on a true tap (no pointer move > 3 px). Test: hold on le → close → doi starts with nothing in hand. |
| 4 | law 9: .kgstep duplicate line | .kgstep, its CSS and KIT.md §13.7b REMOVED. ONE line = the kit kg82Guide: jnwq draws the step in its own tip slot (tip = feedback, now also «Đúng chỗ» green); ve, kim, tho, kinh, may, dauho get kg82Guide painted by kgGuide after the board frame; doi + hoadien keep their own kg82Guide (doi: native tap-select restored, no held opt-in; right move tip «Đúng: đối được nét»); thu_tam is a DOM board → hand only. KIT REQUEST K-STEPLINE-FEED filed in dev/kit/KIT_REQUESTS.md for the kit keeper's OK. |
| 5 | ve «Đúng» typed SW*.08 | same rule as assign(): nearest same-kind model spot within PLACE (BAL ve.place via Lv) of the silk width. kim uses its TOL (BAL place). |
| 6 | mg-noword-b tho / kinh | all lines ≤ 34 letters (kg82Guide rule), on canvas → mg-noword-b ALL OK. |
| note | hand while in hand | the hand now goes to the place the oracle named before the tap (last peek). |

Tests r3 (python3 dev/build/assemble.py): mg-tap-a.js 755x1000 + 1180x820 ALL OK (3 runs each; the test waits for the board to settle before tapping — kim folds its paper in); hoa-fix.js ALL OK; mg-noword-b ALL OK; mg-pool-b ALL PASS; mg-play2 19/19 ok; hdanchor --check OK; nwpoem-play doi OK. nwquiz-play le,tc,thq (LV 3): one board in a run sometimes ends at 0 after ~93 s — LIVE 14ff770d unchanged does the same (thq 0 in 1 of 3 runs), branch 1 of 4 after the true-tap rule → pre-existing flake of that auto-player.

## Handover
Done: group A + group B + BAL.hd.up .28 → .38 restored (owner OD L1768 «vị trí số 2»; law-16 break found by OD-AUDIT-3, MAIN 211 order; runtime jhd:137 reads it, no baked anchors). Remaining: RV-214 review; MAIN may add huong / more kinds to KG82_STEP (one line each).
