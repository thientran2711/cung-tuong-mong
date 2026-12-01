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

## STATE 30/11 ~18:45Z
- review/lc51-b **db63a05c** = all of the above + LIVE d127a760 merged (assemble union + jnseq.js; CHANGE = unit + LIVE lines). KEEPER OK 45bbdf7c (17:00Z) + db63a05c (18:20Z, B-KIT-ROWS-5).
- Gates on db63a05c Fold+iPad: kit-act-card, kit-plaque-face, kit-pick, kit-lift-scan 175, kit-lift-wide 38, kit-no-overlap, kk89b-wheel7, kit-tier-rows, kit-hand, accuse-plaque, one-core-guard = PASS.
- Quickcheck --runs 5 on db63a05c: running at handover (log /home/user/wt/lc51b-out/qc3.log; early line LOOK-FAMILY FAIL 1 — on 45bbdf7c look-family passed ALONE on branch and LIVE; re-run `node dev/test/look-family-scan.js /home/user/wt/lc51b/index.html` alone vs LIVE to A/B).

## HANDOVER (seat rolls at ctx ~40 %+; Foreman B opens the successor)
NEXT for the successor, in order:
1. Fold test-only review/kit-act-card3-rvb5 c92876e7 (85060c40 + kit-lift-scan harness: a tap that opens no board → kitRing.focus) into review/lc51-b (merge; only dev/test/kit-lift-scan.js).
2. UNION with the PASSED kit unit **review/kit-tier-rows-rvb3b d6e1c180** (= kit-tier-rows r6 + LIVE d127a760, B-RV-3 PASS, LAND READY) — keeper orders 17:00Z / 18:09Z / 18:20Z: conflicts in jdf / jfocus / jkhand / jkpcard / jkpick; keep lc51-b's union (KK93 at rest + §98.20b lifted face + faceOf + faceFit band rule + §101.10a/K-PLATE-GROW) AND r5/r6's: kitFaceOf .ways → «Ra một trong» / «Ghi chú» row (§98.20d), kNwMk .knw marks on the face, kitPickOrder set order (§98.20c), K-FACE-ROLL/HAND/RCV faces, r5 kitHandLay spill / faceW / kitHandRoom, speaker tag rules. Merge base for both = d127a760 → `git merge origin/review/kit-tier-rows-rvb3b` in /home/user/wt/lc51b. Tool for hunk picks: /home/user/wt/lc51b-tools/res.py <file> ours|theirs|both (per hunk).
3. Re-run Fold+iPad: kit-r4, kit-face-r3, kit-plaque-face, kit-act-card, kit-pick, kit-lift-scan, kit-lift-wide, badge-hand, kit-no-overlap (ROOT index.html), kk89b-wheel7, accuse-plaque, kit-set-rows (LIVE 6), one-core-guard; act-card-scan. Runner: /home/user/wt/lc51b-tools/ab.sh <gate> <build-root> (≤ 2–3 parallel; NEVER run heavy tests while quickcheck runs — the box overload made 3 G4 hooks FAIL falsely).
4. Send sha → KEEPER OK (B-KIT-ROWS-5 session_01N1tNP3F5LrcyG2iWZA6rvs); quickcheck --runs 5 ALONE; then RV READY line at END of FOREMAN_B_STATUS + send_message Foreman B (session_01N1tNP4xbhZ7FChxNy4RCDN). hc-ring-r4-rvb5 dd9e1bf7 stacks on the result (Foreman B).
Worktrees: /home/user/wt/lc51b (branch), /home/user/wt/lc51live (LIVE 5b9b9830 build — refresh to d127a760 for A/B: git checkout --detach origin/main && python3 dev/build/assemble.py), /home/user/wt/lc51unit (tmp-unit build, can be deleted), /home/user/wt/lc51ho (handover). Shots: /home/user/wt/lc51b-shots (not in git). Pre-existing tickets: accuse-tier pixi «r.updateLocalTransform is not a function» (also on the unit before LIVE); TALK-MERGE Tốn «0 khắc».
Takeover prompt must copy verbatim the ROLLOVER / LINEAGE / SLEEP lines of this seat's brief.

## ROUND 2 — B-LC51-UNIT-2 (session_01N1tNP2rxKZCXhHroVLp7FW · depth 4 · START_CTX ~3 % of 1M (get_session 0; own estimate) → roll ~43 %, ceiling 60 %)
PRIORITY #1 CHECK: OD L2855–2862 (keeper OPTION A) + FLIP OD 30/11 ~13:05Z/~13:15Z | main LIVE d127a760 → 265b8b62 | review/*: lc51-b db63a05c, kit-tier-rows-rvb3b d6e1c180, kit-act-card3-rvb5 c92876e7, kit-hand-flip d9052ccc, lb1-7 b55f1027 | claims: LC51 unit = Foreman B.
KIT CHECK: reuses kitFocus faceHTML / kitFaceOf (§98.20b/d), kitActCore (§98.1 KK93), kitHandLay / kitHandBigPlace / BigFit (§101 FLIP), makeWay + ✓ bottom edge (jkpick), kitTalk two-box (jkstage), kitPlaqueOf, kitPickOrder. No new kit part.
**FINAL = review/lc51-b fefe36c9** (KEEPER OK B-KIT-ROWS-6 21:06Z, condition re-based on FLIP: C2T ≤ land base + C2TF 0 — met).
Commits: merge rvb5 c92876e7 (test-only) · 07b6c1a8 union with rvb3b d6e1c180 (jdf / jkpcard pass `ways` beside src/proof; jfocus face = odds · Tốn · Được · Mất · Chứng cứ · «Ra một trong / Ghi chú»; NEW `waysOf`: src-only acts read ways from their card through the same kitFaceOf, law 11; jkhand §101.10a + K-FACE-HAND retry; KIT.md WHERE lc51 + CARD FACE r6) · 82f10dbc (kit-no-overlap E2 FAIL after union: Fold 2 cards bottom 696 short / 647 long — r5/r6 faceW retry depended on story-length free room → now decided by the hand's own need cap×1.15; kit-set-rows harness: pop host re-rendered between boards (same crash on rvb3b) → re-found) · fefe36c9 restack on the B land stack review/lb1-7 b55f1027 (LIVE 265b8b62 + rvb3b + lb1-5/6 + kit-hand-flip + talk-log-r2 + talk-api-r2 + talk-at): jkhand FLIP placement/fit/shape wins over KK93b §101.10a anchor (newer owner ruling, law 14; FLIP is story-independent → «one fixed place» holds), §101.9a NO OVERLAP + need-based faceW + K-TALK-CARD/.kosub kept, KIT §101.10a rewritten in place; jkpick flip ✓ bottom edge (+tk) + lc51 off-act makeWay/res; jkstage two-box kitTalk + kitPlaqueOf/kitPlaqueOfOpt; jkring K-TALK-RING + WHEEL CAP; jrcv «không bị xét tội» + chFailAp; assemble + jaccp/jacct; CHANGE union; rebuilt.

### Gates on fefe36c9 (Fold 755x1000 + iPad 1180x820)
| gate | fefe36c9 | base |
|---|---|---|
| kit-r4 / kit-face-r3 / kit-plaque-face / kit-act-card / kit-pick / kit-tier-rows / kit-hand / badge-hand | ALL PASS | — |
| kit-face-r3 SUMMARY | Fold C2T 106 C2TF 0 · iPad C2T 104 C2TF 0 (C1–C4 0) | lb1-7 alone: Fold 110 / 0 · iPad 106 / 0 (FLIP front has no rows = C2T by design) |
| kit-lift-scan / kit-lift-wide | PASS 172 / PASS 28 | — |
| kit-no-overlap (root index.html) | ALL PASS (E2 654/654 Fold, 554/554 iPad; E4 652/652, 552/552) | 07b6c1a8: E2 FAIL 696/647 |
| kk89b-wheel7 / kk84 / kit-ring-item | PASS / BAD 0 / no crash | — |
| accuse-plaque Fold + iPad | fails [] | — |
| act-card-scan / one-core-guard | ALL HOSTS CARRY THE ROWS / PASS | — |
| kit-talk-api / kit-stage / kit-card-sublink / kit-talk-ring | PASS | — |
| kit-set-rows | FAIL 4 (pop «outside») | LIVE FAIL 6 — pre-existing |
| kit-hand-mount | FAIL 2 (tap lands on IMG / .kprog-s → no lift), ×3 | lb1-7 b55f1027 alone: FAIL 2 — pre-existing (base) |
Quickcheck --runs 5 on fefe36c9 ALONE: **QUICKCHECK PASS** · CORE GATES PASS (hooks 18) · open 2262 ms · old save ok · perf new/live render 235/263, tab 435/450, buổi 1554/2136, tasks>200 27/34.
A/B of the earlier LOOK-FAMILY / button-crawl gate FAILs (82f10dbc qc: look-family FAIL 2 «Tâm trạng · Hoàng thượng» ✕, button-crawl crawler crash): re-run ALONE on branch AND LIVE → LOOK-FAMILY PASS / PASS, BUTTON CRAWL GATE PASS / PASS → box-load flakes (lb1-5 kit-look-x 6854d716 fixes the ✕ harness race; it is in the base now).
Pictures looked (not in git): /home/user/wt/lc51b-shots/kac (Fold + iPad ring plaques, KK93 rows at rest).
### Tickets (pre-existing, not this unit)
- kit-hand-mount FAIL 2 on lb1-7 base (keeper ticket if Foreman B assigns).
- kit-set-rows FAIL 4 pop host «outside» (LIVE 6).
- accuse-tier pixi «r.updateLocalTransform is not a function» (pixi-8.5.2 render, also before LIVE).
- TALK-MERGE Tốn «0 khắc · 1 khắc» (FOR MAIN by B-RV-1).
- Note: lc51-b now carries lb1-7 (FLIP + talk) — it lands AFTER lb1-7; if the owner's LOOK GATE rejects FLIP, lc51-b must be restacked on lb1-6 (jkhand would take back the §101.10a anchor from 82f10dbc).
### Deliberate removals in the unit (asked by Foreman B c4 23:32Z, for B-RV-6)
- `dev/test/kit-wear-row.js` DELETED + jkring-item `kriToilOpen` / `kriWearFx` / `kriWearRows` (toilette ring) and `kriDhOpen` (titles ring) REMOVED: by kk-wheel7 981a0ae6 (WHEEL CAP, owner OD 29/11 ~20:12Z «cứ 7 món … thì ok»; KK89 wheel audit rows 3 + 6: the dress chest and the titles GROW with play → the old kit grid / list, no ring). D-ACCUSE-TIER first restored the test (2ebef213) then dropped it again on MAIN 209's ruling (bd6633cd «retired by kk-wheel7, matches act-card3»); FOREMAN_B_STATUS 30/11 (line «dev/test/kit-wear-row.js deleted (retired by kk-wheel7, MAIN 209; no caller left)»). Not a loss by this restack: lb1-7 still has them only because the unit has not landed.
- K-WEAR-ROW law 3 (KK70): its fault lived only in the ring's result pane («Được: không · Mất: không» after Cài). With the ring gone the chest piece / worn slot tap is the toilette's own strip (KIT §70.6, jtoil toilAct): BEFORE the tap the kit button line names the result «thành: vào ô <slot>, <the piece's own effect>» (jtoil:392–394, same plainFx / kinvPlain source); AFTER the tap the piece stands in its slot and on the figure; there is no result pane, so the false «không» result cannot appear. No caller of kriWearRows is left (git grep).

## ROUND 3 — B-RV-6 FAIL 1 fixed (B-LC51-UNIT-2, 01/12 ~00:30Z)
B-RV-6 FAIL 1 (fefe36c9, Fold full-charge «Tố giác» lifted face spills: name above the rail, Mất / Chứng cứ under the next row) = KIT lift fault in jkpick `makeWay` LAST RESORT (column full → kpk-sm, then `.kpk-b` max-height + scroll while the face grid is align-items:center → face spills both ways); the unit's long accuse face only exposed it. A whole-face check showed the family (near-floor rise lifts plaques above the rail; bottom-row plaques clamped at the floor and scrolled).
**Fix = review/lc51-b d1a35b8e** (child of fefe36c9, pushed): makeWay = ONE VERTICAL RULE — the lifted box holds its WHOLE face, never above the rail (G.railY + cord.rail), never below the floor (G.H − 4), never over a plaque; plaques of its column span stack above (to the rail) and below (to the floor, ✓ half `tk` included); column too short → `kpk-sm` once, then the farthest plaques step aside (`.kpk-away` {visibility:hidden; pointer-events:none}, below first) while up; `unmake()` / `drop()` restore (and clear alignContent); only a face taller than rail→floor keeps that height and scrolls from its top. The old initial `over` rise was folded into the rule. Tests: kit-lift-scan (settled 1.4 s = LIFT_MS; hidden plaques excluded from «covers»; NEW check every text leaf inside the box and below `.kpk-rail`) + accuse-plaque (same whole-face + covers check on none/one/full). KIT.md «LIFT NEVER COVERS + WHOLE FACE» rewritten in place.
Before (fefe36c9) / after (d1a35b8e): kit-lift-scan FAIL 55 / PASS 160 · accuse-plaque Fold FAIL / PASS · iPad FAIL / PASS · KMUT=1 still FAIL 29. Looked: Fold + iPad full-charge «Tố giác» face whole under the rail, «Tố xa xỉ» slid down, «Thôi» stepped aside (/home/user/wt/lc51b-shots/apx-a/). Full gate lanes on d1a35b8e were running at handover (/home/user/wt/lc51b-out/summary.txt); KEEPER OK asked of B-KIT-ROWS-9 session_01N1tNP4B7Vh7ndbssZeN3WT (00:25Z).

## HANDOVER (B-LC51-UNIT-2 → successor; ctx ~42 %, roll line 43 %)
NEXT, in order (Foreman B c4 00:25Z order):
1. RESTACK review/lc51-b d1a35b8e on LB-1's **review/lb1-7-union c19d41e5** (= lb1-8 / LIVE wear-plaque + talk chain, makeWay already unioned there). In jkpick `makeWay` KEEP ALL: the wear-plaque `growHost` part, the talk/flip `tk` (✓ half under the bottom edge) + `sameRow` + `res` parts, AND this unit's ONE VERTICAL RULE (d1a35b8e) — the vertical rule replaces the old KK54 slide / B-RV-1 rise / last-resort blocks, so fold growHost / res into it rather than keeping two vertical systems (law 14). Keeper B-KIT-ROWS-9 checks the makeWay union.
   Setup: `mkdir -p /home/user/wt; touch /home/user/wt/fetch.lock; cd /home/user/cung-tuong-mong && flock /home/user/wt/fetch.lock git fetch --depth=40 origin review/lc51-b review/lb1-7-union main claude/cung-tuong-mong-handover-hj0h8w`; sparse worktree (`git worktree add --no-checkout /home/user/wt/lc51b -B review/lc51-b origin/review/lc51-b; git -C /home/user/wt/lc51b sparse-checkout set --no-cone '/*' '!/dev/shots/' '!/dev/owner-shots/' '!/dev/figwork/'; git -C /home/user/wt/lc51b checkout review/lc51-b; bash dev/site/hooks/install.sh`). `git merge origin/review/lb1-7-union`; built files (index.html, sw.js): `git checkout --theirs index.html sw.js && bash dev/site/build_site.sh`. Use `git checkout --conflict=diff3 <file>` to see base for each hunk. Past unions (keep them): jdf/jkpcard `ways`; jfocus faceOf/waysOf + K-FACE-WAYS row; jkhand FLIP wins over §101.10a anchor, §101.9a NO OVERLAP (kitKind look/view, kitHandWants .kpsec), need-based faceW retry (`overW`), K-TALK-CARD evTalk + .kosub; jkstage two-box kitTalk + kitPlaqueOf/kitPlaqueOfOpt; jkring K-TALK-RING + WHEEL CAP; jrcv «không bị xét tội» + chFailAp; assemble + jaccp/jacct before jtalkset.
2. Gates Fold+iPad (lanes in /home/user/wt/lc51b-out/laneA|B|C, runner run.sh — recreate if the box is new): kit-r4, kit-face-r3 (SUMMARY C2T ≤ land base, C2TF 0), kit-plaque-face, kit-act-card, kit-pick, kit-lift-scan (whole-face check), kit-lift-wide, badge-hand, kit-no-overlap (root index.html), kk89b-wheel7, accuse-plaque 755 1000 + 1180 820, kit-tier-rows, kit-hand, one-core-guard, act-card-scan, kk84, kit-ring-item, kit-talk-api, kit-stage, kit-card-sublink, kit-talk-ring, kit-set-rows (pre-existing FAIL 4, LIVE 6), kit-hand-mount (pre-existing FAIL 2 on lb1-7; keeper's kit-hand-mount-lg 7c17fbed fixes the harness), + the wear-plaque test(s) of the union base. ≤ 3 lanes; never with quickcheck.
3. KEEPER OK (B-KIT-ROWS-9 session_01N1tNP4B7Vh7ndbssZeN3WT) → `bash dev/tools/quickcheck.sh <sha> --runs 5` ALONE → «RV READY review/lc51-b <sha>» line at END of FOREMAN_B_STATUS + send_message to **B-RV-7 session_01N1tNP3TYwCDW1cW7TSL7o6** and Foreman B c4 session_01N1tNP59eyLmTgm94oBmZFs; final sha line at END of FOREMAN_D_STATUS (d-evid-door restacks on it).
Pre-existing tickets: kit-set-rows FAIL 4 pop «outside»; accuse-tier pixi «r.updateLocalTransform»; TALK-MERGE Tốn «0 khắc · 1 khắc». Deletions kit-wear-row.js / kriToilOpen = deliberate (kk-wheel7, MAIN 209; B-RV-6 accepted).
Takeover prompt must copy verbatim the ROLLOVER / LINEAGE / SLEEP lines of this seat's brief.
