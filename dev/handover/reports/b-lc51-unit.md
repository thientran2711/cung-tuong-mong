# B-LC51-UNIT — lc51-bundle takeover (MAIN 217 15:55Z) → review/lc51-b

Session session_01N1tNP5G6fjDoVoxDRXpnLv · depth 4 · START_CTX ~3 % of the 1M window (get_session reads 0; own estimate) → roll at ~43 %, ceiling 60 %. Child of Foreman B (child 3, session_01N1tNP4xbhZ7FChxNy4RCDN).

PRIORITY #1 CHECK: OD 1 hit | main LIVE 5b9b9830 | review/*: lc51-bundle f500fb80 (start point), kit-act-card3-rvb5 85060c40 (B-HC-RING-4's fix of B-RV-4 FAIL 1 on rvb4 c5d3d42b — reused, no second fix), kit-tier-rows-r5 / kit-hand-flip (no union of §98.1 + §98.20b anywhere) | claims: LC51 → Foreman B child 3 16:05Z → this seat.
KIT CHECK: reuses kitPick plaques (§98.1), kitFocus.btn/sub (KK93 rows), §98.20b faceHTML / kitFaceOf (.kfoc-kb kit .kb rows), kitActCore → j63 kaRows, kitOdds, makeWay / faceFit, kitRing WHEEL CAP. No new kit part; kit files changed = union of two kit units → KEEPER OK asked of B-KIT-ROWS-5.

## Branch
review/lc51-b = LIVE 5b9b9830 + lc51-bundle f500fb80 (L4 d-accuse-tier d14d65c5 incl. R6 act-card3 2d41e801 + kk-wheel7 00183d0f, UI6c d2257821) + act-card3 fix chain rvb5 85060c40 (6e91168c + B-RV-4 e597e6b6 / c5d3d42b + B-HC-RING-4 85060c40). Commits: 635760b5 (tmp: bundle + rvb5) · 5c674f50 (on LIVE, 7 kit-file conflicts) · 45bbdf7c (faceFit + tests) · 4cf42760/d726bd06 (lifted face Tốn = at-rest Tốn, law 4: «Cùng chơi · nhẹ» rest «0 khắc · 1 khắc» vs lifted «0 khắc») · **3ea8eab5 = FINAL** (kit-act-card reads the CURRENT board only).

## What was wrong (LC51's list) and what I did
1. NOT a line merge: LIVE's §98.20b PLAQUE FACE (kit-tier-rows-r2: kitFaceOf, duoc/mat {t,c}, .kfoc-kb, «closed hides, lifted shows») and the unit's §98.1 ACT CARD (KK93, owner 29/11 ~20:33Z rows at rest: kitActCore, proof, tag, story) were built apart. UNION (law 14, one version): AT REST = KK93 rows from the act's source card (plaque = card, B-RV-4); LIFTED = §98.20b face block (odds · Tốn · Được · Mất one row each, «không» when empty) + a «Chứng cứ» row for accuse acts; at-rest rows step aside while lifted. faceOf(a) builds the face from kitActCore for src/line-only acts (TALK-MERGE dfChoiceActs, dialog answers). Hosts carry BOTH (jdf, jdfv, jkstage, jkpcard + src). KIT.md «§98.1 + §98.20b UNION» paragraph.
2. kit-act-card «rows at rest (none)» on «Đứng nghe» / «Nói với …»: these are the ring's GROUP navigation plaques (jkring group focus, no source card, no rows by design — B-RV-1 (3)). The FAIL was flaky (2 of 3 Fold runs): the test read every `.kpk-n` in the DOM against kitPick.current()'s act list — a second board left by a re-yield was matched against the wrong list. Test now measures the CURRENT board only → Fold PASS ×2 (1 boot timeout) + full Fold+iPad PASS. The TALK-MERGE «Nói với <tên>» act plaques of a person board show rows at rest (looked: Fold group board 8).
3. kk89b-wheel7 FAIL = TEST faults (game rule right): (a) P3 tap point hit the Thái y standing in front (random boot place Thái y viện) → his focus view stayed open and blocked P4/I1–I3; (b) crowd rows written to «vuon» while the place is the boot place → a place re-read dropped the crowd mid-test (P1/P2 flaky); (c) P1 assumed the boot crowd ≤ cap. Fixed in the test (tap point checked with elementFromPoint, reset closes focus + plaques, rows at S.place, P1 by crowd size). PASS ×3.
4. kk84-ring-plate «RING TAGS BAD 1» + kit-ring-item crash = WHEEL CAP (owner OD 29/11 ~20:12Z) consequences: the Phi tần picker ring / gift ring of > 7 never open on Fold, shop = list (kk89b I3) → test fixtures trimmed to ≤ kitWheelMax(); shop ring steps only if a ring opened. kk84 10/0 = LIVE; kit-ring-item no crash.
5. NEW from the union: LIVE faceFit widened the lifted face plaque over its own-row neighbour («Giúp đỡ nàng ta · vừa» covered «Trò chuyện · nhẹ» 72–121 px, kit-lift-scan FAIL 8, kit-lift-wide FAIL 6) → faceFit grows only over free band room (never past the band, never over an own-row plaque, same rule as widen / makeWay c5d3d42b). kit-set-rows crash: KIT_PLAQUE setW/setMin (LIVE N11b) restored.
6. jkhand: KK93b §101.10a anchored retry THEN N9 K-PLATE-GROW grow-up (both kept).

## Gates on 45bbdf7c (Fold 755x1000 + iPad 1180x820) — branch vs LIVE 5b9b9830
| gate | branch | LIVE |
|---|---|---|
| kit-act-card | PASS | crash (no KK93) |
| act-card-scan (family, law 11) | ALL HOSTS CARRY THE ROWS | MISSING 6 |
| kit-plaque-face (§98.20b F1–F5, R1/R2, D) | ALL PASS | ALL PASS |
| kit-pick | ALL PASS (both) | FAIL (rows hidden at rest = old rule) |
| kit-lift-scan | PASS 160 lifts | FAIL 82 |
| kit-lift-wide | PASS 30 | PASS 0 (no forced lifts) |
| kit-no-overlap (root index.html) | ALL PASS | 8 FAIL |
| kit-tier-rows | ALL PASS | ALL PASS |
| kit-set-rows | FAIL 4 (pop host «outside») | FAIL 6 — pre-existing, not worse |
| kit-hand / kit-plate-grow | PASS / ALL OK (6) | PASS / ALL OK (6) |
| kk89b-wheel7 | PASS (×3) | crash (no WHEEL CAP) |
| kk84-ring-plate | 10 / BAD 0 | 10 / BAD 0 |
| kit-ring-item check | no crash, gift ring 7, shop list | runs (no cap) |
| accuse-plaque Fold + iPad | fails [] | n/a |
| accuse-tier | 1 FAIL = page error «r.updateLocalTransform is not a function» inside pixi-8.5.2 render — SAME on the unit build before LIVE (tmp-unit); no Pixi code in the diff → pre-existing ticket | n/a |
| kit-std-scan REPORT_ONLY | 16 / 2 rules (run 2; run 1 reached a result scene LIVE did not: X01 kdup ink + X14) | 16 / 2 rules |
| one-core-guard | PASS | — |
Quickcheck --runs 5 on 45bbdf7c: perf medians = LIVE (render 358/350, tab 694/683, buổi 2447/2611, tasks>200 61/61; day ceiling 73 > 72 = the known box-noise line), open 2752 ms, OLD SAVE OK; CORE GATES FAIL on 3 G4 hooks (button-crawl crash, look-family 1, next-dead 4) — all three re-run ALONE on branch AND LIVE: LOOK-FAMILY PASS / PASS, FIX-6 PASS / PASS, BUTTON CRAWL PASS / PASS → the gate FAILs were box load (my parallel A/B jobs). Re-run on FINAL 3ea8eab5 alone: line follows.
Pictures (looked, not in git): /home/user/wt/lc51b-shots (Fold group board «Nói với …» rows at rest; Fold «Cùng chơi · nhẹ» lifted face; iPad «Bài thuốc dễ thụ thai» lifted face).
Pre-existing (not this unit): TALK-MERGE Tốn «0 khắc · 1 khắc» (FOR MAIN by B-RV-1); pixi page error above.

## HANDOVER (if this seat rolls)
Worktrees: /home/user/wt/lc51b (branch), /home/user/wt/lc51live (LIVE build + dev/index.html), /home/user/wt/lc51unit (tmp-unit build), /home/user/wt/lc51ho (handover). Tools /home/user/wt/lc51b-tools (ab.sh A/B runner, shot-lift.js). Next: KEEPER OK (B-KIT-ROWS-5) → RV READY line to Foreman B → reviewer → LB-1.
