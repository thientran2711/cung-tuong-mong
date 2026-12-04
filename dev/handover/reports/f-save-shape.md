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
