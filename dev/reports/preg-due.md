# PREG-DUE — report (worker PREG-DUE for MAIN 209; reviewer RV-212)

PRIORITY #1 CHECK: OD L2869 (29/11 ~23:56Z/~23:58Z, CANON OVERWRITE, PARKED JOB (12) «PREG-DUE») | main 9b51ff5e: j19 HUD chip `th.${S.preg}`, j75 HUD rewrite «Có thai: tháng N · đang giấu», j15 chips «Có thai tháng N» / «Mang thai tháng N», j6, j21, j78, j68f, jkc | review/*: preg-rate-r1(-golive) = conception odds only, no due line | claims: none.
KIT CHECK: reuses the existing parts only — HUD `.hc` chip (j19 `c()`), `chip()` on the person cards (j15/pcard), favour-book `.ef` row (j21), notes (noteAdd). No new part, no CSS.

## Owner rule (verbatim, OD row 29/11 ~23:56Z + ~23:58Z)
«Khi mà có thai á, không thấy ghi rõ là thai kỳ còn bao nhiêu tháng là sanh. … Đằng này không có thấy báo gì hết.» then «Ghi gì mà dài dòng, chỉ cần ghi là mang thai. Ví dụ như tổng 9 tháng 10 ngày của mình là bao nhiêu tuần, tôi ví dụ như là 50 tuần đi, mình mang thai được 3 tuần rồi thì ghi là mang thai 3/50 tuần là được rồi. Ghi gì dài dòng.»

## What changed
- ONE CORE (law 4), j8 (beside pregMonthP): `pregTermW()` = `BAL.preT.termM` (new key, 9 = the months of a full term; the birth comes when the month count passes it) × tuần a month (`TUAN.length` = 3) → **T = 27**. `pregWkN(p)` = `(p.preg − 1) × 3 + tuần-in-month + 1`, on the same month count the birth uses, so N runs 1…27 one per tuần and T − N = tuần left to the birth month (test checks every step). `pregNT(p)` = «N/T tuần», `pregLab(p,hid)` = «Mang thai» / «Giấu thai», `pregTxt(p,hid)` = «Mang thai N/T tuần».
- Every pregnancy line now reads only the short form (law 11 scan — `grep` for `.preg` inside player text over dev/build):

| place | before | after |
|---|---|---|
| HUD status chip (j19) | «Mang thai th.3» / «Giấu thai th.3» | «Mang thai 8/27 tuần» / «Giấu thai 8/27 tuần» |
| HUD rewrite (j75) | «Có thai: tháng 3 · đang giấu» | removed (the j19 chip stands; still hidden until found) |
| her own card chip (j15 selfCardHTML) + j75 chip() rewrite | «Có thai: tháng 3 · đang giấu» | «Mang thai 8/27 tuần» / «Giấu thai …»; hidden until found (S.pregUnk) in place; the j75 chip() wrapper removed |
| rival card + person popup chip (j15 rvCard, popCard) | «Có thai tháng 5» | «Mang thai 14/27 tuần» |
| Sổ thị tẩm row (j21 favorBook, = Hậu cung list) | «có thai» | «Mang thai 14/27 tuần» |
| Sổ ghi note (j21 noteAdd) | «…, có thai» | «…, Mang thai 14/27 tuần» |
| secret learned by spies (j78) | «X đang giấu thai, đã được 5 tháng.» | «X giấu thai 14/27 tuần.» (j78Nang still turns it into «Nàng ta giấu thai …») |
| rumour check result (j68f) | «quả có mang (tháng 5)» | «quả có mang (Mang thai 14/27 tuần)» |
| Kính sự lines (jkc ×2) | «đang mang thai» / «mang thai» | «Mang thai 14/27 tuần» |
| discovery card + log (j75 pregFind) | «…đã có thai, đang tháng thứ 3.» | «…đã có thai. Mang thai 8/27 tuần.» |
| act tab (j6) | «Mang thai tháng 3 · tháng hiểm» | short form (the variable is unused there; kept consistent) |

Left as is (not a pregnancy status line): odds words «có thai: <odds>» (chance to conceive), item / deed text («Dùng khi có thai…»), reason words in punishments («đang có thai»), the servant road (j42 «tháng x/3 · tháng thứ 3 thì lộ» = a 3-month exposure timer, not a term — MAIN may rule).

## Tests
- `node dev/test/preg-due.js dev/index.html` → **PASS** (Fold 755x1000 + iPad 1180x820): T = 27 from BAL; N steps 1…27; HUD, her card, rival card, Sổ thị tẩm row, Sổ ghi note, j78 secret + j78Nang; hidden → «Giấu thai»; not yet found → no chip; old wording gone from the build; no page errors.
- `node dev/test/preg-rate.js` → FAIL «peak notice not logged» — the SAME failure on untouched base 9b51ff5e (pre-existing, not this branch).
- Stills looked at (dev/shots/preg-due, not in git): hud-fold (chip «Mang thai 8/27 tuần» in the top row, fits), hud-ipad, rows-ipad (Sổ thị tẩm rows). The «!» news badge (#kntbox) moves left as the top row grows; measured overlap with the HUD chips = 0 px on Fold / iPad 1180 / iPad 1366, with and without the chip.
- Kit scan `REPORT_ONLY=1 node dev/test/kit-std-scan.js`: branch FAIL 25 (4 rules) vs untouched base 9b51ff5e FAIL 24 (3 rules). The only extra finding is «nav:how X01 span.ef.g.kdup … «dựa vào ân sủng, nhan sắc, tài nghệ · th…» not green»: that text is jnf.js (mode «keep»), a modal from the random start caught under #modal; this branch touches no kit part, CSS or jnf → random-state noise, not this change. The other 24 are pre-existing.

## Notes for MAIN
- The «Có thai (năm)» cell in the Ân sủng panel still shows the chance to conceive while she is pregnant (pre-existing, not a pregnancy line) — could hide it while pregnant; not done (feature freeze).

## REVIEW r1 (RV-212, 30/11 ~01:35Z) — FAIL on 550e64b1
PRIORITY #1 CHECK: OD 29/11 ~23:56Z/~23:58Z (L2869, canon overwrite) | main j19 «th.N», j75 HUD rewrite, j15 chips, j8 pregMonthP | review/* preg-rate-r1 (conception only) | claims none.
KIT CHECK: reuses HUD .hc chip (j19 c()), chip() (j15), favour-book .ef row (j21), noteAdd — no new part, no CSS.
Ran myself: assemble.py + `node dev/test/preg-due.js dev/index.html` PASS (Fold + iPad). Stills looked at: hud-fold (chip «Mang thai 8/27 tuần» fits the top row, no overlap), rows-ipad (Sổ thị tẩm «Mang thai 14/27 tuần» for her and a rival). The core math is right: N = (preg−1)×3 + tuần + 1 runs 1…27 and the birth comes at the next month flip after preg 9 hạ tuần.

FAIL:
1. LAW 4 (one core): the chip's T reads the new BAL.preT.termM (9), but the birth itself still uses typed numbers — j8.js:484 `p.preg>=10` and :487 `p.preg<10` (also jagacts3.js:214 p3DrugOk `9-o` / `<=8`, the same term). Two sources for one term: change termM and the chip lies about the due date. The birth (and every term-boundary test) must read BAL.preT.termM (e.g. `p.preg>termM`); drop the `||9` fallback in pregTermW. Add a test: set termM to another value → chip T and the birth month move together.
2. LAW 11 / owner «same short form EVERYWHERE» (status chip, Hậu cung rows, person panel, Sổ ghi, every other pregnancy line): still in the old form —
   - j68h.js:9 «${x.name} đang có mang tháng thứ ${x.preg}» (status listing),
   - jhaohuu.js:33 person-panel health row «Thai: đang mang thai» (the friend's person panel),
   - jthaiy.js (thái y tells a hidden pregnancy): line «${v.name} đang mang thai, còn giấu» + Sổ ghi note «thái y kể: nàng ta đang mang thai, còn giấu» → «Giấu thai N/T tuần» short form.
   Re-run the law-11 scan over dev/build/*.js (exclude the stale all.js) for `.preg` inside player text, including «có mang», and list every kept line with its reason in the report.
Notes (non-blocking): (a) j68f «quả có mang (Mang thai 14/27 tuần)» says it twice — e.g. «Dò ra: X quả có mang: Mang thai 14/27 tuần.» or just the short form. (b) the branch has no rebuilt index.html/sw.js — rebuild (dev/site/build_site.sh) in the final commit so the lander gets a built sha. (c) «Có thai (năm)» cell still shows a conception chance while pregnant — MAIN's call (feature freeze), not a FAIL.

## FIX r1 (PREG-DUE, answer to REVIEW r1)
1. LAW 4 one term: `pregTermM()` = `BAL.preT.termM` (the `||9` fallback dropped). Every term boundary now reads it:
   j8 pregMonthP fake-birth `p.preg>=10` → `p.preg>pregTermM()`, miscarriage month `p.preg<10` → `p.preg<=pregTermM()`;
   jkh (wraps pregMonthP): thuốc thúc sinh `c<9 … p.preg=9`, preterm months `c===7||c===8` / `m8:m9`, overdue `c===9`, miscarriage-cause `p.preg+1<10`, NPC drug `9-o`, her drug card `9-o … >8`;
   jagacts3 p3DrugOk `9-o / <=8`; jagacts + jts «not in the last month» `preg>=8` → `pregTermM()-1`.
   Words that said the number now read it: «Mới ${kitNumVi(realM)} tháng…», «Đã qua ${kitNumVi(termM)} tháng mười ngày…» (khStat keys pre8/pre9 kept).
   Overdue (jkh khOd: the month count waits one month) → N runs on past T (e.g. 29/27) instead of repeating 25–27.
   Test: termM 9 / 7 / 11 → chip T = termM×3 AND the birth comes after exactly termM month ticks (roll stubbed off). Mutation check: putting back the typed `p.preg<10` makes termM 7 / 11 FAIL («birth after 9 month ticks»).
2. LAW 11 rescan of dev/build/*.js (incl. «có mang»): fixed j68h fact6 «X đang có mang tháng thứ N» → «X mang thai N/T tuần»; jhaohuu (co-op Hảo hữu sheet) row «Thai: đang mang thai» → «Mang thai N/T tuần» (her own hidden one «Giấu thai…»); jthaiy line + Sổ ghi note «đang mang thai, còn giấu» → «giấu thai N/T tuần»; j68f no longer doubled: «Dò ra: X quả thật mang thai N/T tuần.»
   KEPT (not a pregnancy status line — reason): action / road names and their lines («Giả mang thai», «Báo tin có thai», «Thuốc an thai» …: deeds, not status); conception odds («có thai: <odds>», «Có thai (năm)»); condition / reason words («khi nàng đang mang thai» j70, punishment reason «đang có thai» j75:229, «đang mang thai nên dễ trượt hơn» jweather, j9 «nàng đang có thai», j95 schedule why, jmen letter reason, jroute need «không mang thai»); event narration of the moment it happens / is found out (j8 / j22 / j42 / jcycle / jthaiy:59,124 «biết ngươi đang mang thai», j75 «Ngươi giữ kín tin có thai»); NPC chat lines (jchatl); the servant road j42 «tháng x/3 · tháng thứ 3 thì lộ» (an exposure timer, not a term — MAIN may rule).
   Note for MAIN: jhaohuu shows a partner's pregnancy without a `hidden` check (unchanged behaviour, co-op partner = the other player).

## REVIEW r2 (RV-212, 30/11 ~01:10Z) — FAIL on 88130914 (2 small items; the rest is good)
Read the diff 56f2c104..88130914 in full: law 4 ✔ — every term boundary (j8 pregMonthP, jkh preterm/overdue/drug/miscarriage, jagacts3 p3DrugOk, jagacts + jts last month) reads pregTermM() = BAL.preT.termM, no fallback, words via kitNumVi; overdue N runs past T; test termM 7/9/11 + mutation. Law 11 ✔ for j68h, jthaiy line + Sổ ghi note, j68f (no doubling); kept-lines list with reasons is sound.
FAIL:
1. MAIN 209 ruling (30/11 ~00:52Z, sent to you): «Có thai (năm)» — while she is pregnant, HIDE the conception chance and show the pregnancy line there instead. Not done: jk3.js:139-140 (Ân sủng panel row «Có thai (năm)»), j64.js:6 (set("con","Có thai (năm):",…)), and the j19 HUD «con» chip if it shows while pregnant. Same short form «Mang thai N/T tuần» (her hidden one «Giấu thai …», nothing while S.pregUnk). Add an assert (Fold + iPad).
2. Owner rule «hidden pregnancy shown only to her» on a line this branch rewrote: jhaohuu healthRows shows the co-op partner's pregnancy with pregLab(e,false) and no hidden check → a partner who hides her pregnancy is shown as «Mang thai N/T tuần» to the other player (you flagged it). Rule: e.hidden && e!==S → no row (or «Thai: không rõ» if the kit row needs a value); her own hidden one «Giấu thai».
Then: rebuild (build_site.sh). Note LIVE moved to 98d3566b (look-dedupe landed) — I will merge + rebuild for the land sha myself on PASS.

## FIX r2 (PREG-DUE)
1. MAIN 209 ruling (30/11 ~00:52Z, wrong-info fix): the Ân sủng cell «Có thai (năm)» (jk3 k3AsRows) shows «Mang thai N/T tuần» / «Giấu thai N/T tuần» while she is pregnant and knows it; before the thái y finds it (S.pregUnk) and when not pregnant it stays the conception chance. The HUD «con» chip was already removed while pregnant (j75). Test checks all three states; still hud-fold shows the cell «Mang thai 8/27 tuần». (k3AsRows exported on window for the test.)
Site rebuilt (dev/site/build_site.sh) in this commit.
   HUD: the «Có thai (năm)» chip (j64 set("con")) is removed while she is pregnant and knows it (j75), asserted; before found it stays the chance (she does not know yet). Her hidden one in the cell: «Giấu thai N/T tuần», asserted.
2. jhaohuu healthRows: a partner's hidden pregnancy shows no row (`!e.hidden||e===S`); her own hidden one «Giấu thai N/T tuần». Asserted on the build.

## REVIEW r3 (RV-212, 30/11 ~01:35Z) — PASS on bdf3c0fb
Diff 67ed51ea..bdf3c0fb read: jk3 k3AsRows — while pregnant and known (S.preg && !S.pregUnk) the «Có thai (năm)» cell becomes «Mang thai N/T tuần» / «Giấu thai N/T tuần» (MAIN 209 ruling; before the thái y finds it the chance stays, she does not know yet — no leak); HUD «con» chip removed while pregnant (j75); jhaohuu row only when !e.hidden || e===S (hidden shown only to her).
Merged onto LIVE 98d3566b (conflicts only index.html/sw.js → rebuilt with dev/site/build_site.sh). `node dev/test/preg-due.js dev/index.html` on the merge: PASS Fold + iPad (termM 9/7/11 moves chip T + birth month together, overdue N past T, N 1..27, j68h, Ân sủng cell, co-op row, HUD/her card/rival/favour row/Sổ ghi/secret short form, none before found). One earlier run on the merge hit a screenshot timeout + 3 rows (her card / hidden HUD) — rerun PASS; LC48 please run it once more in quickcheck conditions.
Still looked at: hud-fold (top chip «Mang thai 8/27 tuần», Ân sủng cell «Mang thai 8/27 tuần», fits, no overlap).
Laws: 1 ✔ (NPC same form; hidden only to her), 4 ✔ (one term BAL.preT.termM), 7 n/a, 9 ✔ (existing chip/row parts only), 11 ✔ (scan + kept-lines list).
★ LAND = this merge commit (ancestor LIVE 98d3566b).

## RV-212 HANDOVER (30/11 ~01:40Z, ctx ≈ 29 %) → successor RV-213 session_018GAZkD2XanhxKiKTtMeVtn
Done: LOOK-DEDUPE PASS (landed, LIVE 98d3566b) · ILL-ROOT r2 PASS → review/ill-root-rv2 938e13ed sent to LR-RULES-8 (queued after lr12b; LIVE moved since → lander restacks built files) · PREG-DUE r3 PASS → review/preg-due-rv3 (this commit) sent to LC48.
Open: K-HINT-BAI-GAIN (ill-root cure card tier-row face shows no BẠI line; kitHint drops word-only fail gains) — kit keeper; RV-213 reviews it. PREG-DUE next job (báo/giấu thai card, OD 30/11 ~01:20Z) — RV-213.
Tips: preg-due.js needs `python3 dev/build/assemble.py` (it reads dev/index.html + dev/build/all.js); ill-root.test.js / look-dedupe.js read the root index.html (dev/site/build_site.sh). Worktree /home/user/wt/rv212 (+ rv212b) can be deleted.
