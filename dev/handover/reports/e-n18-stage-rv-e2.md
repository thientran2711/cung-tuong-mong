# RV-E2-2 — review of review/e-n18-stage @ d73c90ab (N18 sắc phong stage + N23 toilette mock-stage), 30/11
Reviewer RV-E2-2 (sonnet, SMALL: UI/layout; no rules/numbers/save touched). Coordinator Foreman E2. Author E-N18-STAGE (Foreman E c4).
PRIORITY #1 CHECK: author report + brief line present (OD 36 | ledger 4 | claims 8 | main 15 | review/* 3); reviewer re-checked: srvRise j42:459 untouched, no second sắc-phong scene on origin/main or other review/*.
KIT CHECK: reuses kitScene.open/fig/show/close, kitDialogue.play, kitDlgBox via Sc.box, kitNewsRankRow/List, kitKnowMany, kitEdict (held, not replaced) — verified in code: no CSS, no frame, chip, button or plaque of its own (jsrvsp.js is 73 lines of logic + word pools; only a kdv-next hint line reuses the kit class).

## VERDICT: PASS 3e14bc6f8364bdcea7a54d099e24c9178dc9e919 ★ LAND READY (descendant of current origin/main 93b74df9; branch review/e-n18-stage-rv-e2)
= author d73c90ab merged cleanly on LATEST origin/main (assemble.py list line is the only shared file) + ONE small reviewer fix (below).

## What was checked
- Scope: 3 files (assemble.py +1 module name, new dev/build/jsrvsp.js, new dev/test/srvsp-scene.js). The rule stays in srvRise (j42:459 untouched): the file only WRAPS srvRise (capture her figure before the rise, hide the Thánh chỉ modal, hold the kit edict chip, play the scene, release) → display layer only. Nothing persisted → old saves load unchanged.
- Test dev/test/srvsp-scene.js on the merged build: 30 ok, ALL PASS, 0 page errors (Fold 755x1000 + iPad 1180x820); rule result unchanged (rank 0, srv.risen), hold released, edict played once after the scene, card visible after.
- Shots looked at myself (scratch only, not in git): Fold edict line, line 6 (mistress), news box; iPad line 2 (her reply), line 4 (maid fear), plus card/after. No page errors, no horizontal overflow, no cut text, figures inside the layer, scene sits between HUD and tabs, text readable. Maid/mistress/eunuch figures are the real household people (srvM().staff, S.court.ped, mistress by S.tin).
- kit-std-scan (REPORT_ONLY, Fold+iPad), branch vs CURRENT origin/main, both built here: origin/main = FAIL 16 (X06 12, X08 4). Branch = 16 (X06 12, X08 4), identical rule/count (one earlier run showed +4 X16 «span.ef thiện cảm» on iPad tab:act; a re-run gave 16 again = random world content, not this change; the scan does not reach the scene: «scene skipped / not reached»). → author's «16 hits» = pre-existing; NO new private part (law 9 PASS).
- Perf: quickcheck A/B interleaved N/A: no hot path touched (the wrapper only fires inside srvRise, once per maid→consort rise; kitEdict wrapper is a pass-through when not held). No new sound/art bytes (placeholder img/ev-cung-nu.webp already shipped).

## Laws touched
1 two-way: N/A (no act). 2/3: no choice or button added; tap-through only, kit skip kept → PASS. 4: numbers in BAL.srvsp (maids 2/3, fh, fhS); ONE typed number found — warm/cold split «c.tin>=60» (copy of the old card's typed 60 in j42:461) → FIXED by reviewer to BAL.tinLv.hi (= 60, same behaviour; the old j42 card typed 60 is pre-existing, FOR D/B). Layout fractions (.1/.3/.6/.78/.9) are screen positions, not game numbers → nit, left. BAL.srvsp.ms is declared but unused → nit. 5: N/A. 6b real people PASS (real maids, eunuch, mistress; reaction by real nết quality). 6c: no items. 7 PASS: no %, no odds (nothing is rolled). 9 PASS (see KIT CHECK). 10/12 PASS: both devices looked at. 11: the group = every srvRise caller (jrd_cnv, j97 r97rise, jagmaid) goes through the one wrapped function, so the whole group gets the scene; bots/__srvspNo skip. 13 PASS (PRIORITY #1 lines present).
- Wording (VANPHONG): cổ trang, «tiểu chủ / nô tì / thần thiếp», POV passed through dlgsVp; no stray %/odds. PASS.
- N23 toilette mock-stage: NOT on the branch (throwaway review/mock-stage v3.5, not landed); nothing to land, nothing to fail. Author's row-by-row vs OD L2277–2280 is reported, mock-only; out of this verdict.

## Non-blocking notes (not FAIL)
1. Pre-existing Thánh chỉ card wording «cung nữ Đáp ứng <Tên> được phong Đáp ứng» (rank chip glued before the name, j42:464) — seen again in the card; author already flagged FOR D/B.
2. Art is a placeholder (ART REQUEST srv-sacphong in FOREMAN_C_STATUS): eunuch is a standing figure, she stands (no kneel pose yet).
3. Figure count depends on the household (fold 4 figures here, not the 5 maximum) — expected.
Shots deleted from scratch at verdict; none in git, none on CDN review folder.
