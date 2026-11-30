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

## Handover
Done: group A + group B + BAL.hd.up .28 → .38 restored (owner OD L1768 «vị trí số 2»; law-16 break found by OD-AUDIT-3, MAIN 211 order; runtime jhd:137 reads it, no baked anchors). Remaining: RV-214 review; MAIN may add huong / more kinds to KG82_STEP (one line each).
