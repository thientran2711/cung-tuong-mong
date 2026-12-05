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

## HANDOVER E2-KIT-2 → successor kit seat (05/12 ~14:30Z, context ~40 %, depth 3, START_CTX ~0 %)
Retargeted: base = review/d-chain-stack-a d7071119 (no flip/talk; LIVE kit look; MAIN 226). Branch review/e2-kit-dchain-fix3 92551b26 = stack-a + jfocus kitActCore note fix + FRESH build (stack's committed index is stale — always rebuild). ✓ stays centred on the bottom edge (FOREMAN ruling, OD:L2766).
On stack-a fresh build: kit-plaque-toncut 8/8 PASS (8/8 FAIL without my fix).
STILL FAIL: accuse-plaque — Fold «one»: lifted face covers plaque «Giao dịch · nhẹ Tốn 2» (box 548–910); iPad «none»: face rows poke above the rail («Tố giác · nặng» 297–372, rail 334, box 290–762); iPad «one»/«full»: covers «Giao dịch · nhẹ Tốn 2». The covered plaque = the d-evid-door «Giao dịch» plaque (stack addition); the lifted face's makeWay (jkpick ONE VERTICAL RULE) does not move it. Ruling: the face fits inside the plaque frame via the kit's one fit rule (height-limited, whole, centred), never shorter rows, never a private size.
NOT YET RUN on stack-a: kk89b-wheel7, kit-pick, kit-hand, d-focus-gm (E2-DCHAIN-2 owns the logic fails). Recipe: build_site.sh, python3 -m http.server <port> in the worktree, node dev/test/{kit-plaque-toncut,accuse-plaque,kk89b-wheel7,kit-pick,kit-hand}.js <url>.
Open list: Bại «thiện cảm hai bên –» (LIVE jk2b.js:368, no number, law 3). km-red-end «reduce · kitEntryGate · no way out in 15 s (overlay none)» fails on LIVE d0edf060 AND W8 (E2-COOP-1) — kit ticket, not started.
