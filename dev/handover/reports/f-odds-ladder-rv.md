# F-RV13 — review of review/f-odds-ladder af465c24 (F-ODDS-LADDER, law 4 BAL.odds.side + law 11 scan)

Reviewer F-RV13 session_01UV1Szh3TUTMrFeoJQytBfT, coordinator FOREMAN F c4 (session_01UV1SzjKxCfHKkJABXmWZPW). START_CTX ≈ 5 % (own estimate).

PRIORITY #1 CHECK: OD:L221/L228 + dev/kit/VANPHONG.md l.66–68 (side chances on Rất thấp…Rất cao; the 7-band ladder only for the act's own odds — KEPT) | main: chanceLvl j1.js:105 typed 8/18/35/60 on LIVE 918e1419; scans typed-ladder-scan.py / odds-scales-scan.js / chance-word-scan.js reused | review/* review/f-odds-ladder af465c24 only | claims F-RV13 = this seat.
KIT CHECK: reuses KIT_ODDS (j0, the one ladder), kitRows, kitHint, kitPick, kitModal choice cards, pcard rows (jopic §6.3). No kit part / CSS / class changed (diff read: only sample text strings). dev/kit/KIT_CHECKLIST.md: `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html` → KIT-STD-SCAN PASS, total 0 on every rule, 0 page errors Fold + iPad.

## VERDICT: PASS af465c24
LIVE did not move (918e1419); af465c24 is a fast-forward of LIVE — no restack needed. review/f-odds-ladder-rv pushed = af465c24.

## (a) Law 4 — BAL.odds.side
- jbal.js: `odds:{side:[8,18,35,60], cut:[…]}` — next to odds.cut, comment names the side scale + OD:L221. chanceLvl (j1) reads it; chanceLo / chanceW / seasonConcW (jledger:215) go through chanceLvl. No other typed copy of the cuts (grep).
- My own equivalence (node, functions extracted from the BUILT index.html): 22 024 inputs (−20…200 step .01, NaN, null, undefined, "", ±Infinity, "7", "8", "abc", [], {}, true/false, ±0, every cut edge) → chanceLvl, chanceLo AND chanceW identical to the old typed formula: 0 diffs.
- Mutation: each of the 4 side cuts moved +1 → 102 / 101 / 101 / 101 outputs change → 4/4 mutants killed (the key is really read).
- dev/test/f-odds-ladder.js on the LIVE build FAILS (kit page old words, pick demo) → the test catches the old state.
- Rebuild: dev/site/build_site.sh on af465c24 → index.html identical except the CTM_BI build line (body hash 79f32ea8946a same).

## (b) Law 11 / law 7 scans
| scan | LIVE 918e1419 | af465c24 |
|---|---|---|
| dev/tools/typed-ladder-scan.py | 48 | 33 (= 27 j0 KIT_ODDS + KIT_ODDS_OLD definitions, 6 non-odds: jcard Dễ/Khó thành, jdiff Khó, jmgt ×2, jpq comment, jtd Vững/Đổ) — matches worker |
| dev/test/odds-scales-scan.js | OK | OK (no rider on the act ladder) |
| dev/test/chance-word-scan.js | rc 0 | rc 0 (111 side-chance chanceW sites, 0 hits) |
- Kit sample page strays (15): every replacement maps the old word to its KIT_ODDS_OLD successor: Khá chắc→[4] Có cơ, Chắc→[5] Vững, Liều→[0] Mong manh, Khó→[2] Khó lường, Tùy duyên→[3], kitPick word "Vững"→[5]. Law 9: only words changed; no part, class or look changed (LIVE vs branch shots of the same frames identical apart from the words / random names).
- jksize «Độ tin» (intel reliability) keeps its ladder word (was the old ladder word Khá chắc) — no scale change.

## (c) Tests (Fold 755x1000 + iPad 1180x820)
- node dev/test/f-odds-ladder.js index.html → PASS both devices: 22 007 in-page identity, HUD side cells (Có thai năm / Lật thẻ / Hiểm sinh nở) unchanged, kit page §28.6h + §6.3 opic + kitPick demo + popups event · long · personopt · timed: no old word, new word present, no overflow, 0 page errors.
- quickcheck (bash dev/tools/quickcheck.sh, alone, af465c24 vs LIVE 918e1419): QUICKCHECK part PASS (open 3182 ms, old save loads + plays a buổi, perf median new/live render 343/322, tab 565/587, buổi 2823/2407 ms, tasks>200 43/37). CORE GATES: only G4 96-noise-hygiene FAIL = text-hygiene --static «new 1: leak why j52.js:55 data-why="thiếu Phúc duyên (cần §, có §)"» — the SAME fault on the LIVE 918e1419 build (ran text-hygiene --static on origin/main dev/build: identical «new 1»); j52.js and text-hygiene-known.json are not touched by this branch → pre-existing on LIVE, not this change. noise-day step advisory (0 full days, robot lives ended early). 95-next-dead passed this run.

## UI-tour (MAIN 22:05Z) — shots looked at (kept outside git, not uploaded)
kp-286h / kp-opic / kp-pick / pop-event / pop-timed, both devices; LIVE shots of the same frames for comparison.
- Only the words differ vs LIVE. Pre-existing on LIVE (NOT from this branch, for routing to the kit keeper): (1) choice act cards in event/timed popups are tall narrow columns, not a real 3:4 card; the Thành/Bại text wraps one word per line on iPad 1180 (timed «Kính sự phòng»); (2) the «tạm» badge on the third act card covers the odds word «Vững» (timed popup, iPad); (3) act-card pictures show «Đang thỉnh tranh…» placeholders under file:// (CDN not reached in the test, not a defect of the build).
- No stage board inside frames; short-button row of the kitPick demo (2 thẻ / 4 thẻ / 7 thẻ …) wraps to 2 rows on Fold — pre-existing demo controls.

## Laws touched
law 4 PASS (cuts in BAL, read by the one function) · law 7 PASS (no %, ladder words only from KIT_ODDS) · law 9 PASS (no kit part changed) · law 11 PASS (whole-group scan, before/after table) · law 12 PASS (Fold + iPad) · law 14/16/17: OD:L221 side-scale words kept, no rule changed.

Worker's report lives at reports/f-odds-ladder.md (repo root on the review branch), not dev/handover/reports — note only.
Follow-up already queued by the worker (not in this scope): 17 shown odds pass a typed number to word()/chanceW() (F-ODDS-TYPED).
