# F-SAVE-SHAPE — wrong-type save values ([] {} "" "7") no longer crash the resume (whole family)

Worker session_01UV1SzibEwTq5x2H7SMysgC for FOREMAN F ROOT 11 child 3 (session_01UV1SzkUzTUZPhxowCrm2fF). START_CTX ~5 %.
Branch **review/f-save-shape @ 04a4aee0** (source a3d86c25 + test 04a4aee0; site rebuilt in a3d86c25) on LIVE ee092cd1. Save fix: lands ALONE, BIG review.
PRIORITY #1 CHECK: OD none for wrong-type save shapes (F-ORIGIN-NULL covered null/missing only) | main LIVE ee092cd1: j6 deser + j8 saveFill()/normAll (reused, the one load door) | review/* f-origin-null-rv22 (landed), b-oldsave-load, flight-save*: none handles []/{}/""/digit strings | claims none.
KIT CHECK: no UI part touched (save path only).

## The fault
A save whose top-level S value has the wrong JSON shape (a list where a person belongs, "" for the Emperor, "7" for a number, {} for a list…) loads, then «Tiếp tục kiếp này» throws (S.name.split, knwGossip, alNenCull "object is not iterable", jdis .includes …).

## Whole family — scan (dev/test/f-origin-null-scan.js, SHAPES=1)
Every top-level key of a real save's S (+ d.ok): deleted / null (F-ORIGIN-NULL) and now also [] / {} / "" / "7" (digits as a string), one life per origin, loaded through the real title button, 3 buổi; any page error / console.error / throw = fail.
| origin | LIVE ee092cd1 variants · fails | branch variants · fails |
|---|---|---|
| tt | 1414 · 30 | 1450 · 0 |
| dtq | 1456 · 36 | 1414 · 0 |
| muoi | 1456 · 30 | 1450 · 0 |
| cn | 1468 · 30 | 1444 · 0 |
| nc | 1462 · 36 | 1444 · 0 |
| td | 1522 · 36 | 1528 · 0 |
| ch | 1450 · 30 | 1492 · 0 |
| thd | not rerun (foreman 13:26Z: LIVE baseline = F-RV22's 25 wrong-type fails; F-RV22 runs the full LIVE-vs-branch scan) | 1444 · 0 |
Branch: 0 fails over 8 origins (11,666 variants). LIVE fails over 7 origins = 228 over 16 keys: ag "7" · buoi [] {} "7" · emp [] {} "" "7" · kids {} "" "7" · knw [] {} "7" · logs {} "" "7" · lost {} · maid [] {} "" "7" · men {} "7" · name [] {} · nightLog {} "7" · rcpL "7" · rt [] {} "7" · staff {} "7" · tb "7" · thO "7". Controls 0 everywhere. (Variant count follows the keys the life makes.)

## Fix (one place: j6 deser → j8 saveFill)
- j8 `SAVE_SHAPE`: the JSON shape every top-level S key has in a REAL save — n 99 keys · s 23 · b 7 · a 32 · o 23 (object, may be empty) · O 107 (object never empty: a person / record start() or its module builds with fields, e.g. maid emp court knw rt). Generated from 296 keys of real saves (LIVE, 8 origins × 5 lives, saved at buổi 0/3/6/12/30/40/90/120/240) by `dev/test/f-save-shape-sample.js GEN=1`; no key showed two shapes; 5 keys seen only as null (heir dress minF vacSince coldPend) are left out. Not a number table (law 4 n/a).
- j8 `saveShapeFix()`, first line of `saveFill()` (deser calls it right after S is set, before anything reads S): a value whose shape differs from the table is set to `undefined` (= MISSING; the key keeps its place). Then the one missing path that already exists refills it with start()'s own default: saveFill (name "" · kids [] · turn 0 · st · logs [] · court courtNew() · maid maidStart() · emp mkEmp()), normAll d(k,x), and each module's own lazy start (S.knw||…, staffInit …). No per-reader patch. A whole, well-shaped save is never touched (draws nothing new).
- Guard: `CHECK=1 node dev/test/f-save-shape-sample.js <index.html> <out>` fails if any real save shows a shape the page's table refuses (a real value would be dropped). Fresh lives on the branch (8 origins × 2, buổi 0/5/25/80/200): **GUARD PASS, 263 keys checked, 0 refused**; 6 keys unlisted = not checked (heir dress minF null-only; pmMeW pmMeN pmMeL appeared only in this sample — safe, a key not listed is never touched).

## Proof
- dev/test/f-save-shape-oldsave.js (saves made by LIVE ee092cd1, origin tt: sổ 1 whole · sổ 2 maid "" emp {} kids {} name [] nightLog "7" staff {} · sổ 3 knw [] buoi "7" men {} lost {} ag "7" tb "7" thO "7" rcpL "7"), Fold 755x1000 + iPad 1180x820: 3 sổ on the title; sổ 1 title row = LIVE and loaded state = LIVE (nothing repaired); every sổ resumes 3 buổi, 0 page errors, every value well-shaped again (maid named, emp a person, name string, buoi number, lists arrays, knw record) → **15/15**. Negative control (LIVE as the new build): 11/15.
- Seeded A/B dev/measure/f-onecore-3-same.js LIVE vs branch: **SAME PASS, 100 month hashes** (4 lives × 24 months; the default 6 × 36 run was OOM-killed on the shared box with scans running — the reviewer may rerun 6 × 36 on an idle box).
- one-core-guard PASS (inline 2328 = baseline) · one-core-bind PASS (0 mismatches).
- quickcheck (CTM_LIVE_REF=ee092cd1, --runs 3): QUICKCHECK PASS (open 3279 ms, old save ok, perf new/live render 238/272 · tab 448/555 · buổi 2121/2130 · tasks>200 63/60); CORE GATES: only G4 80-dialog-fixed FAIL rc=124 = its 280 s timeout on the loaded box (two scans + A/B running). Rerun alone (timeout 1200): **dialog-fixed: all pass**.

## Sign-off
None (j8 + tests only; no D / E2 files). No UI, no numbers, no wording.

## F-RV22 (review of review/f-save-shape 04a4aee0)
PRIORITY #1 CHECK: OD none for wrong-type shapes (parking line F-RV22 03/12) | main LIVE ee092cd1 (j8 saveFill from F-ORIGIN-NULL) | review/* review/f-save-shape 04a4aee0 | claims F-SAVE-SHAPE builder, F-RV22 reviewer.
KIT CHECK: no UI part touched; quickcheck kit-std-scan total 0 (baseline 28), kit-size-guard PASS.

**Verdict: RV PASS e89451ee** — branch **review/f-save-shape-rv22** (= 04a4aee0 + one reviewer fix; ancestor LIVE ee092cd1; lands ALONE; restack on current LIVE by the lander). 04a4aee0 alone = FAIL (law 6 / "a whole save is never touched"):
- The generated table put ~107 keys in class «O» (object never empty). A wider sample (palace 8 origins x2 + servant road x4 + kc cnv x2, saved at buổi 0/6/30/90/200) found REAL saves with menW {} and rkSeen {} (kc cnv home; code also sets S.menW={} on menSchedRoad, S.nkn={} at k61 init). saveShapeFix dropped them to undefined: seeded A/B of a LIVE cnv save holding those values = DIFF (rkSeen lost from the save) on Fold + iPad.
- Fix e89451ee: «O» = only the records a reader opens unguarded, each built whole and each a proven LIVE {} crash: maid emp court st knw rt tp. Every other object is «o» (may be empty). f-save-shape-sample.js GEN keeps O to that list (OREC), so a re-generation cannot widen it again (a sample can never prove an object is never {}).

Checks on the final build (rebuilt from source; worker build matched its source except the build line):
- Shape family scan SHAPES=1 (deleted / null / [] / {} / "" / "7", every top-level key, one life per origin, title-button load + 3 buổi), run one at a time: branch **0 fails / 11,558 variants over all 8 origins** (tt 1450 · dtq 1402 · muoi 1486 · cn 1414 · nc 1468 · td 1516 · ch 1408 · thd 1414). LIVE thd (not run by the worker): 30 fails (maid ×4, name [] {}, kids {} "" "7", nightLog {} "7", emp ×4, rcpL "7", staff {} "7", thO "7", ag "7", buoi [] {} "7", men {} "7", tb "7", knw [] {} "7", lost {}).
- Seeded A/B dev/measure/f-onecore-3-same.js **6 lives x 37 months, idle box: SAME** (life hashes, 51 tables and boards byte-equal LIVE vs branch; errs 0). Plus own load A/B (seed before deser; masked sp13 e68 nrl colLid rkT0 nfX): normal / NaN-rank / cnv-home (incl. menW {} + rkSeen {}) SAME on Fold 755x1000 + iPad 1180x820.
- Old saves: f-save-shape-oldsave.js 15/15 and f-origin-null-oldsave.js 15/15 (LIVE vs final; Fold + iPad; whole save title row + loaded state = LIVE; 0 page errors).
- one-core-guard PASS · one-core-bind PASS. quickcheck gates G1–G4 all PASS (G4 coop-one-world PASS, dialog-fixed all pass, button-crawl, q-softlock, kit-std 0, kit-size-guard, anchor-table). quickcheck.js: open + LIVE old save + buổi OK; perf ceilings fail on this box for BOTH builds — control LIVE-vs-LIVE also fails (day longTasks200 79 > 72, max 6889 > 5000, buổi 6405 vs 2394); branch medians are equal or better than LIVE (tasks>200 49/68, tab 461/698) → box noise, not a regression.
Laws: 6 (no real value dropped from a whole save; no person drawn when one exists) · 11 (whole family, all origins) · 4 n/a (no numbers).

## LE-5 (lander, FOREMAN E2 ROOT session_01DgYSWptm5EG6wn6Kc15aZK) — 05/12 02:15Z
PRIORITY #1 CHECK: OD «save fix lands ALONE, BIG review» (brief f-save-shape.md, MAIN 225 07:55Z) | main LIVE 86965ec8: no SAVE_SHAPE | review/* f-save-shape-rv22 e89451ee ★ RV PASS (F-RV22) | claims LE-5 only (brief briefs/le5-save-shape.md).
KIT CHECK: no UI part touched (j8 save path + tests); kit-std-scan total 0 (baseline 28) ×3, kit-size-guard PASS ×3.

**Branch review/le5-save-shape-869 @ c3f55244** = merge of e89451ee (ancestor ee092cd1) onto LIVE 86965ec8. Only index.html + sw.js conflicted → theirs, rebuilt ONCE with dev/site/build_site.sh, CDN reachable (img/_index.json 200), rc 0, no markers. No source conflict.
- FF of LIVE 86965ec8 (merge-base --is-ancestor OK), deletions 0. Changed vs LIVE: dev/build/j8.js, dev/test/f-origin-null-scan.js, dev/test/f-save-shape-oldsave.js (new), dev/test/f-save-shape-sample.js (new), index.html, sw.js. Non-dev changed = index.html + sw.js only.
- Per-unit dev files blob-identical to e89451ee: 4/4, 0 mismatch.
- Logic-only: index.html delta vs LIVE = the j8 SAVE_SHAPE / saveShapeFix / saveFill lines + build line (CTM_BI) + BUILD hash; 0 CSS / size / layout hunks → no keeper SIZE OK needed. sw.js delta = V only; PRE holds IMG (29 CDN refs) + 30 img/*.json manifests (= LIVE 30/29).
- Build line note: CTM_BI "c" shows LIVE's merge subject (build made before the merge commit, same as LB-3); cosmetic.

Gates (quickcheck.sh HEAD --cpu 4 --runs 3, three runs, CTM_LIVE_REF = origin/main 86965ec8):
| gate | run 1 | run 2 | run 3 |
|---|---|---|---|
| G1 (guard · text · khac · bind · textrule) | 5/5 | 5/5 | 5/5 |
| G2 rules-one-source (old save ok, errs 0) | rc 0 | rc 0 | rc 0 |
| G3 kit-conform 755x1000 | rc 0 (95/26, floats none) | rc 0 (93/27) | rc 0 (95/26) |
| hook 93 press-keep | PASS 12/12 | PASS 12/12 | PASS 12/12 |
| hook 97 kit-size-guard | PASS 306 figs | PASS 306 | PASS 311 |
| hook 90 button-crawl | FAIL 1 dead | PASS | PASS |
| other G4 hooks | all PASS | all PASS | all PASS |
| quickcheck (open · LIVE old save · perf) | PASS | PASS | PASS |
- hook 90 run-1 fail = «Cất đồ, ra Tiền sảnh» disabled while the Dưỡng Tú viện modal is still .klifewait (next tap on the same button PASS). Twinned on LIVE 86965ec8 (same crawler, 2 runs): LIVE run 2 shows the SAME dead button → LIVE-equal flake, not this unit (no UI touched). Pooled: new 2/3 PASS, LIVE 1/2 PASS.
- hook 93: no new-side fail → no twin needed.
- PERF ×3 --cpu 4 (9 runs per side, pooled median new/LIVE): render 216/237 ms · tab 364/359 · buổi 1774/1674 · tasks>200 30/26 · longMax 3312/4133; each run QUICKCHECK PASS (within ceilings).

Proofs:
- OLD-SAVE (saves made by LIVE 86965ec8, Fold 755x1000 + iPad 1180x820, 3 buổi each): f-save-shape-oldsave.js **15/15**, f-origin-null-oldsave.js **15/15**; whole save title row + loaded state = LIVE; 0 pageerror.
- Seeded A/B dev/measure/f-onecore-3-same.js LIVE 86965ec8 vs branch, 6 lives × 37 months: **SAME PASS** (tables, 222 month hashes, boards identical; errs 0).
- Shape scan (F-RV22 tool, SHAPES=1 f-origin-null-scan.js, branch): **0 fails / 11,600 variants, control fails 0** — tt 1378 · dtq 1462 · muoi 1462 · cn 1444 · nc 1456 · td 1522 · ch 1426 · thd 1450. (nc first died «Target crashed» with 3 jobs in parallel; rerun alone = 0 fails.)
Verdict: ★ READY TO PUSH ALONE. ROLLBACK 86965ec8.
