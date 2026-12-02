# RV-D-41 — review/d-odds-jss b11912fa — PASS
Reviewer RV-D-41 for Foreman D. Worker D-N6-ROWS. Base LIVE origin/main 6c72039e.
PRIORITY #1 CHECK: foreman's check (MAIN 221 order 13:15Z) re-verified: `git grep word(50) origin/main` = jss.js:367 only; KIT_ODDS (j0.js:5) is the existing 7-word ladder, no new BAL key.
KIT CHECK: reuses kitHudSlotAdd samples + oddsChip/KIT_ODDS; no drawing change. kit-std-scan REPORT_ONLY Fold+iPad: PASS (scenes skipped: no pick figure; 0 page errors).

## Laws touched: 4 (no typed odds number) and 7 (odds words from the 7 BAL.odds.cut bands) — both satisfied; no other law touched (1 line, sample text only).

## Checks
1. Diff is a fast-forward of origin/main (merge-base = 6c72039e), 1 file (dev/build/jss.js), +1/-1, 0 removed files. PASS.
2. KIT_ODDS = ["Mong manh","Hiểm","Khó lường","Tùy duyên","Có cơ","Vững","Rất vững"] (j0.js:5, the 7 bands). j0 is early in the assemble.py order, jss.js is the LAST module, and ssSamples() is lazy (first call at runtime) → loaded before use; code also guards `typeof KIT_ODDS!=="undefined"`. OW = reduce → a plain string, same shape as word() returns. Slot width: longest ladder word is 9 letters (Mong manh / Khó lường / Tùy duyên); old word(50) = «Tùy duyên» 9 → width not smaller (equal) and now covers any real odds word. PASS.
3. Own runs on the branch build (assemble.py, built 22424923):
   - f-odds-typed Fold 755x1000 + iPad 1180x820: PASS both, «STATIC typed odds left: 0».
   - webkit-syntax (G4 30, `node dev/test/webkit-syntax.js dev/build`): 543 modules, parse-level hits 0.
   - story-spine-chipstate Fold + iPad: PASS (slot in frame, odds word shown e.g. «Khó lường» / «Mong manh», tap ok). story-spine-emtap: PASS pick=vừa.
   - kit-std-scan REPORT_ONLY: PASS.
4. LUẬT SỬA CẢ NHÓM static scan `\b(word|chanceW|chanceLvl|chanceLo|kitOdds|oddsChip|oddsW|word_)\(<digits>\)` over dev/build/j*.js: 2 hits left, both inside code comments (j4.js:18 «the typed chanceW(15)», j24.js:91) — excluded by f-odds-typed, unchanged; code hits 0 (LIVE: 1).
Not re-run: psync-header (worker reports B34 iPad flake on 1 of 3 runs, unrelated: jss sample text only).

## Verdict: PASS b11912fa (ancestor = origin/main 6c72039e; coordinator may fast-forward). No index.html committed. Shots: none taken (no drawing change); nothing on CDN to wipe.
