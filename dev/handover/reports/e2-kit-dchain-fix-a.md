# K-DCHAIN-FIX path (a) — review/e2-kit-dchain-fix-a fe8d2575 (E2-KIT-3, depth ≥3)
PRIORITY #1 CHECK: MAIN 226 13:55Z (a) + OD:L2766 ✓ bottom edge | stack-a d7071119 → e2-kit-dchain-fix3 92551b26 (E2-KIT-2) → fix-a | claims: E2-KIT-2 rolled → me.
## ROOT CAUSE (kit, whole family)
stack-a d7071119's reverse-apply of the flip/two-box kit also reversed jkpick.js to LIVE's text and **deleted `function makeWay` + the OD:L2766 ✓-at-bottom-edge code** (conf() inlined the old «✓ inside bottom-right corner» body) but left TWO calls `makeWay(P,n)` (jkpick.js:158 greyed act, :188 kpk-sm retry) → `ReferenceError: makeWay is not defined` (caught, console.error «kitPick makeWay v») on every lift of an ordinary plaque. Consequence: the ONE VERTICAL RULE never ran → lifted face covered the «Giao dịch» plaque above (Fold «one», iPad «one»/«full»), rows poked above the rail (iPad «none»). The earlier «accuse-plaque one/full: lifted line has no Mất/Bại {null}» was a second symptom (lift never opened).
FIX 1: jkpick.js restored from d7071119~1 (makeWay + ✓ centred on the bottom edge + `.kpk-cf` CSS back; hunks are only those three). kit-pick.js test restored to the L2766 check (stack-a had reversed it to «inside the plaque»).
FIX 2 (K-FACE-INSIDE, ruling «face fits INSIDE the plaque frame, whole, kit size tier, rows never shortened, no private size»): jkpick faceFit — a face still taller than the column (rail → floor) at its width takes the kit face width `KIT_PLAQUE.faceW` over the band; plaques of its own row it would cover step aside (`kpk-away`, hidden, restored by drop()). Same rule for every plaque board (law 11).
## Gates (fresh build_site.sh rc 0, index.html committed fresh; local http.server worked in this session)
| gate | result |
|---|---|
| kit-plaque-toncut | PASS 8/8 Fold + iPad (one failure under 3-way parallel load = fixture flake, rerun alone PASS) |
| accuse-plaque Fold + iPad (none/one/full) | PASS (0 fails, 0 pageerrors) — before: Fold one/full lift null, iPad none/one/full covers/rail |
| kk89b-wheel7 | PASS |
| kit-pick | ALL PASS |
| kit-stage | PASS |
| kit-hand | 1 FAIL «ipad c2a text unscrolled» — SAME on LIVE origin/main index → pre-existing, not this unit |
| d-focus-gm-b | ALL PASS 138/138 |
| d-focus-gm | FAIL 41/147 — game logic → E2-DCHAIN-2. Full logs: reports/logs/e2-kit-dchain-fix-a-d-focus-gm.log + -gm-b.log |
d-focus-gm fail families: (1) «Nâng đỡ» plaque lifts on a real tap (Fold+iPad home maid); (2) tier door Tốn range («Xử trí», «Dò la» P5: Tốn «2 khắc, Bạc -31» sign / range); (3) P6/P8/P5/P10 lifted Được/Mất = the picked member's own pieces (door picks e.g. «Tát», «Rút thẻ bài», «Vu oan»: D/ED/Mt/EM show the neighbouring member's pieces or «không»); (4) «Dò la»: Được/Mất are marks, no exact signed number; (5) «Dò la» → ✓ puts up another member than the face showed («Thử lòng» vs «Dò la», Bạc 19–23 mismatch).
SIZE OK fe8d2575 — jkpick faceFit width = KIT_PLAQUE.faceW (existing kit tier), no new size.
Shots (local, not in git): /tmp/claude-0/s/876195577430/scratchpad/o/ap{fold,ipad}-*-{none,one,full}-{closed,lift}.png (looked: Fold + iPad lifted face whole, ✓ on the bottom edge, covered neighbours stepped aside).
~80 % xong / ~65 % chơi được (this unit; d-focus-gm logic left).
