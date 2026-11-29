# BANHOA-KEEP4 — Điện tuyển keeps 4 of 12, retuned to LIVE feel (review/banhoa-keep4)

PRIORITY #1 CHECK: OD 24/11 ~06:15Z «top 4 kept» + OD 28/11 ~19:25Z "Giữ 4, chỉnh số lại đi" + OD 23/11 ~23:40Z/~23:43Z (selection answers: no odds, no gain/loss) + OD 26/11 ~18:25Z (odds word only on a real roll; «Cẩn thận khi lựa chọn») | main jselx selxContest/selxOddsP, jselxday selxHallOdds/selxBare, jbal2 BAL.selx | review/d-banhoa-solo-rv a253108e (PASS, reused as base) | claims: Foreman D (silent) → MAIN 191 gave it to this seat; F-FIRSTCARD-CHK ca19e010 reused (no duplicate work).
KIT CHECK: reuses oddsChip/kitOdds (hall card), kitChoiceWarn line, KIT §93.7 bare cards — no UI change.
Worker session_018GAZkAULXSeagMaAB2sF1d (child of MAIN 191). Branch review/banhoa-keep4 = LIVE 51a310e2 + a253108e (merge d697f9f6) + ae14ff84 (BAL + law-7 fix) + 6cdc9f36 (site rebuilt). FF from LIVE 51a310e2. MODGATE: assemble.py modules ⊇ LIVE (503 ⊇ 503) PASS.

## Change (2 source files)
1. **BAL only (law 4), jbal2 BAL.selx** — same formula for every girl (law 1):
   - `npcMini.base` 3 → 2 (a girl's board mark at level 0; `lv` 1.4 per level unchanged). Note: base 2.5 behaves like 3 (Math.round), so integers only.
   - `w.mini / w.dd / w.hx` 2 / 1 / 1 → 3 / 1.5 / 1.5 — the owner-accepted ratio mini ½ · đối đáp ¼ · hành xử ¼ (OD 23/11 ~23:47Z (c)) unchanged (selx-rules wHalf PASS); her play counts more than drawn Sắc/Tài.
2. **Law 7 (told = true), jselx `selxBlindMk` (new, 1 line) used by `selxOddsP` on the 3-day road**: a test she has not answered yet was counted as the middle mark 5; real answers are 3 / 5 / 8, so below the cut the hall chance read far too low (robot, bow road: told .13 vs kept .40 — the same gap already on a253108e: .09 vs .25). Now each sim draws a blind pick among that test's real answers with the royal's own reaction (selxReactR → selxMark, the rule of her real answer). No number added; Math.random/save untouched (selx-banhoa gate 4 PASS).

## Robot — 20 lives per style, the real 3 days card by card (`node dev/measure/selx-banhoa.js 20`)
| style | LIVE 51a310e2 kept | LIVE told | a253108e kept (before) | a253108e told | AFTER kept (80 lives, 4 runs) | AFTER told (40 lives, with fix 2) | AFTER kept (same 40) | target (OD) |
|---|---|---|---|---|---|---|---|---|
| cautious (bow) | .25 | .28 | .25 | .09 | **.53** | .49 | .58 | ~.45 |
| speed | .35 | .48 | .40 | .33 | **.40** | .33 | .33 | ~.40 |
| greedy | .70 | .84 | .35 | .36 | **.63** | .68 | .68 | ~.65 |
| perfect | .95 | .99 | .85 | .86 | **.96** | .97 | .95 | ~.95 |
After runs (kept): .40/.50/.55/.95 · .55/.45/.60/1.00 · .55/.40/.65/.90 · .60/.25/.70/1.00. Low-noise check (true chance at the contest of 60 played lives, all 4 styles per life): .43 / .40 / .60 / 1.00 (baseline .24 / .22 / .34 / .90). told = the chance shown on the road she takes (bow → hall card chip; board → board frame). LIVE's told ran above true on speed/greedy (.48/.84 vs .35/.70) — honest now.
Candidates measured (true chance, 30–60 lives): npcMini.base 2 alone .48/.46/.57/.94 · + tests ×2 .55/.51/.71/1.00 · tests ×1.25 .41/.39/.55/.99 · npcMini on her skip scale [4,.4] .29/.28/.39/.88 · npcMatch 9/2/5 .26/.25/.34/.80 · noise 2 no effect · w.duc 0 .38/.37/.47/.92 → chose base 2 + ×1.5.

## Odds words on the Điện tuyển options — NOT added (law 16/17, reported to MAIN 191 ~20:00Z)
Owner verbatim 23/11 ~23:43Z: "Có mỗi một cái màn nhập cung này á, là nó mới không có hiện cái giá được và mất của từng cái câu trả lời của mình thôi. Cái giá như thế nào là nó sẽ hiện ra sau khi mà mình chọn có kết quả, hiểu không?" + 23:40Z (3) no odds word / no gain-loss line on selection answers + 26/11 ~18:25Z («Cúi đầu chờ xét» → no odds word, ONE «Cẩn thận khi lựa chọn» line). Her 28/11 words are only "Giữ 4, chỉnh số lại đi". F-FIRSTCARD-CHK (ca19e010) reached the same verdict. So the Thái hậu / Hoàng hậu / Hoàng thượng cards stay KIT §93.7 bare cards; the life never ends unwarned: the hall card before the tests says «mười hai tú nữ cùng thi ba phần, chỉ bốn người phần cao nhất được giữ, người còn lại bị ban hoa, kiếp này dừng. Cơ ta được giữ…: <kit odds bar + word>» (now the TRUE word, fix 2) and the Hoàng thượng card carries «Cẩn thận khi lựa chọn». Changing this needs her explicit OK (asked MAIN to put one line to her).

## Stills (looked; scratchpad, not in git) — Fold 755x1000 + iPad 1180x820
- Hall «Điện tuyển»: warning sentence + kit odds bar «Mong manh» (lives with Tài 15 / 34), one option «Quỳ xuống thỉnh an».
- Thái hậu: 4 bare answers, no rows (OD 23/11). Hoàng thượng: «Cẩn thận khi lựa chọn» line + «Cúi đầu chờ xét» / «Dâng <art>» square kit options. No page errors.

## Gates
- selx-banhoa ALL PASS (kind 42 · one builder · model 2000 sims = 2000 real ±5 · shown ±10 · no side effect) · selx-rules ALL PASS · selx-wire ALL PASS · selx-days ALL PASS · selx-days2 ALL PASS.
- selx-map: crashes «Cannot read properties of null (reading 'click')» — SAME on LIVE 51a310e2 (pre-existing harness/UI, not this change).
- one-core-guard PASS (fails 0) · undef-scan: 1 UNDEF «BLG» — SAME on LIVE (pre-existing).
- quickcheck (full quickcheck.sh, vs tag 81f9733c): CORE GATES PASS (one-core-guard · rules-one-source · kit-conform · coop-one-world · 17 hooks) · build matches · open 1973 ms 0 errors · old save loads + plays a buổi · perf FAIL by 2 ms (tab 604 vs limit 602, box loaded by my parallel robot/shots). Re-run of part 2 alone vs LIVE 51a310e2 on an idle box: **QUICKCHECK PASS** · open 2190 ms · old save ok · perf new/live render 297/299 · tab 451/520 · buổi 1408/1611 · tasks>200ms 25/34. (This diff touches only selection numbers + selxOddsP.)
- Reviewer note: the brief said «BAL only»; fix 2 (selxBlindMk, no number) is the law-7 part «check the hall word reads true after retune» (MAIN 191 ~19:46Z). Without it the hall word on the bow road reads ~.13 for a true ~.40.

RV READY → RV-198 session_018GAZkBENuqkL5eSQmKsj2h · review/banhoa-keep4 6cdc9f36 (FF from LIVE 51a310e2).

## RV-198 VERDICT (28/11 ~23:55Z, rules lane, MAIN 194) — review/banhoa-keep4 6cdc9f36 → **PASS → LAND review/banhoa-keep4-rv198 edcf8a5f** (= 6cdc9f36 + merges LIVE c2ac3711 / b6d0d649, built files only; FF-able)
PRIORITY #1 CHECK: OD 28/11 ~19:25Z «Giữ 4, chỉnh số lại đi» + OD 23/11 ~23:43Z / ~23:47Z (c) (no gain/loss on nhập cung answers; ratio ½·¼·¼) | main jselx/jselxday/jbal2 BAL.selx | review/d-banhoa-solo-rv a253108e (included, PASS by its reviewer) | claims: BANHOA-KEEP4.
- Code read: BAL only for the numbers (npcMini.base 3→2, w.mini/dd/hx 2/1/1→3/1.5/1.5, ratio kept); selxBlindMk draws an unanswered test's answer through the royal's own reaction (selxReactR→selxMark), same rule as her real answer; selxOddsP keeps its private seeded generator and restores the girls' __impMk; selxDaysT is the ONE tests builder for the contest and the odds; selxTestPick / selxImpAll are pure reads. kept = 4 of 12 unchanged.
- Gates on the LIVE merge: selx-banhoa / selx-rules / selx-days / selx-days2 / selx-wire ALL PASS (10/16/12/20/44 ok; banhoa, rules, days2 again on edcf8a5f) · one-core-guard PASS · MODGATE (single-quote list) LIVE 504 = branch 504 · quickcheck PASS (core gates PASS, old save ok, perf new/live render 278/352, tab 545/601, buổi 1598/1885 ms).
- Laws: 1 ✓ same formula and same tests for every girl · 2/3 n/a (no new choice; owner ruled no gain/loss on the answers) · 4 ✓ every number in BAL.selx · 5 n/a · 7 ✓ the hall's told chance is now the real contest's chance (worker robot: bow told .49 vs kept .58, greedy .68/.68, perfect .97/.95) · 16/17 ✓ keeps the owner's «4» and retunes only.
- Not re-run by me: the 80-life robot measure (dev/measure/selx-banhoa.js) — worker's numbers taken as reported.
