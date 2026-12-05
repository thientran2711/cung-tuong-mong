# K-DCHAIN-FIX — review/e2-kit-dchain-fix 4100eb47 (E2-KIT-2), stack tip review/d-chain-stack 1486ca10 + 1 kit fix
PRIORITY #1 CHECK: reports/d-chain-stack.md «E2-DCHAIN-1» regression list | LIVE d0edf060 kit-plaque-toncut 8/8.
KEY FINDING: the committed index.html of review/d-chain-stack was NOT built from its sources; gate numbers must be taken on a fresh build_site.sh build.
| gate (fresh build) | stack as received | after fix |
|---|---|---|
| kit-plaque-toncut | FAIL 8/8 (face showed the card's «1 khắc»; host note «(chưa làm được: …)» lost) | PASS 8/8 Fold + iPad |
| kk89b-wheel7 | FAIL 4 (reported) | PASS (I1–I5 ok) |
| accuse-plaque | iPad «none» FAIL | Fold PASS; iPad «none» still FAIL |
| d-focus-gm | FAIL 43/134 (reported) | FAIL 36/150 — game logic |
KIT FIX (jfocus.js kitActCore): lc51-b «source card rows win» dropped the host's locked-way note; it now rides on the card's Tốn (only the why, never a second Tốn reading). One reader for every face plaque.
NOT FIXED: (1) accuse-plaque iPad «none»: lifted face 445 px tall in a 140 px plaque (cannot widen past same-row neighbours), ~396 px fit rail→frame floor → lc51-b «cap» scroll (kept by K-LIFT-TOP). Whole face vs frame bound cannot both hold: let a height-limited face take faceW (jkpick faceFit) or shorten the none-rows — needs a ruling. (2) d-focus-gm 36 FAIL: picked-member Được/Mất (P6/P8), «Hắt nước» Tốn vs ✓, tier-door Tốn range, «plaque lifts on a real tap» → jdf/jfocus tonOwn logic → E2-DCHAIN-2.
SIZE OK 4100eb47 — no size/frame hunk (text in kitActCore only).
