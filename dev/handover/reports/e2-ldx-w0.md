# E2-LDX-W0 report (worker, Foreman E2 c4) — branch review/e2-ldx-w0 60d239a8 (on review/le1-bundle-2 2c058f7b)

PRIORITY #1 CHECK: OD law 3 (no «thêm Sủng 0» vague result) | main: none (stealX filter only in j79.js:1056; jnf.js ldX had none) | review/*: review/le1-bundle-2 2c058f7b carries ldX unfiltered; follow-up (3) of reports/e-n2-night-rv-e2.md | claims: E2-LDX-W0 (this seat) only. CA-E5: main 217 chain-audit rec; e-n4-serv (80661e5f/RV d79ab72d) did Hầu việc + Lãnh cung and is now ON LIVE 265b8b62.

## JOB A — zero-prize filter (code)
Real cause (found by looking at the card, not only the BAL table): a prize can be nonzero in BAL and still SHOW as 0 because the printers apply the stat pace / Sủng pace (sgReal / spSee) after the value is read. The old stealX filter (`Math.round(M.win[k])`) only caught raw zeros. Two leaks:
1. `fmt()` (j1.js:173) printed `Sủng 0` / `Danh 0` for a paced-away value.
2. `ldX` (jnf.js) printed `Sủng +${F.sung}` itself and the text printer rewrote it to the paced value → «Sủng 0 (Tùy duyên)» (seen on the iPad shot).
Fix (whole family, law 11): `fmt` drops any entry whose shown value is 0 (one printer for every prize/cost line); `ldX`, `stealX` (j79) and base `stealX` (j2) use the raw-W0 filter AND skip the «thêm» clause when fmt is empty; ldX's played-night Sủng goes through sgStat and is dropped when it paces to 0.

Family scan (every print of a win / prize): `grep fmt(M.win` + `M.win` in dev/build → only j2.js:260, j79.js:1056, jnf.js:344 print it (j8.js:222 only applies it). All three fixed; fmt fixed for every other caller.

| # | printer | before | after |
|---|---|---|---|
| 1 | ldX «thêm …» (win {sung:0,danh:0}) | prints «thêm Sủng 0 · Danh 0» | no «thêm» clause |
| 2 | ldX win sung .4 / danh .3 (rounds to 0) | «Sủng 0 · Danh 0» | no clause |
| 3 | ldX played-night «Sủng +1» paced to 0 (iPad shot) | «Sủng 0 (Tùy duyên)» | line dropped |
| 4 | stealX (j79/j2) paced-away prize | «thêm Sủng 0» possible | no clause |
| 5 | fmt() any caller, shown 0 | «Sủng 0» | entry dropped |
| 6 | real BAL (feign sung+1, road sung+8 danh+3) | unchanged | unchanged (marks + / ++) |

Test `dev/test/ldx-w0.js <url>` (opens the real nfld card; cases paced0 / real / zero / tiny / mixed / empty × feign / road = 12 checks; flags «Sủng|Danh|Đức|Sức|Ân tình 0», empty «thêm», «· ·»): BEFORE 6 FAIL (paced0×2, zero×2, tiny×2) / AFTER 0 FAIL, 0 page errors.
Regression on the final build: night-twoway 6/6 PASS · night-multi 8 pass 0 fail · steal-mg-nf 11 PASS 0 FAIL, 0 page errors. Shots (scratch, not in git): card Fold 755x1000 + iPad 1180x820 looked at: no «Sủng 0», Sủng/Danh shown as marks (+/++), tier rows unchanged.
Not done: root index.html / sw.js not rebuilt (LE-1 rebuilds on landing); the KIT-STD scan was not run (no kit part touched: text only).

## JOB B — CA-E5 check (report only), LIVE main 265b8b62
CA-E5 target (chain-audit §9/§10): «Hầu việc» 9→3, «Lãnh cung» 7→1. Measured on LIVE by `dev/test/e-n4-serv.js` (Fold + iPad, real taps; ALL OK) and by reading jdoor5.js / jone.js on origin/main.
| matter | target | LIVE now | taps from the Phận sự / Lãnh cung deck | still lacks | branch |
|---|---|---|---|---|---|
| Hầu việc | 9 ways → 3 | ONE door «Hầu việc» (jdoor5.js:15) = ONE tier card nhẹ (Quét sân · Đốc thúc · Lui sau bình phong) · vừa (Dâng trà · Lĩnh đồ NVP · Quản sổ) · nặng (Hầu trà khi ngự giá); ways kept as variants | door 1 + tier 1 = 2 taps, 3 rows (was 1 door + 9 ways) | nothing for the count. Apart by design (own cards, other result kinds): «Theo hầu chủ» (walk), «Việc chủ sai» (sure errand) | review/e-n4-serv-rv-e2 d79ab72d → on LIVE |
| Lãnh cung | 3 doors / 7 ways → 1 | ONE door «Ra khỏi lãnh cung» (jdoor5.js:22-25, jone d_cold1) tier card: nhẹ = 4 pleas merged (Cầu xin / Nhờ … cầu xin / bài thơ / người ngoài, game picks the best) · nặng = kêu oan letter | door 1 + tier 1 = 2 taps, 2 rows (was 3 doors / 7 ways) | nothing for the count. Note: 2 rows (nhẹ + nặng), no «vừa» — RV-E2-5 judged the old vừa weaker than nhẹ (law 2); the cold-palace letter / Kiếm sống doors are other matters | same |
Also LIVE (e2-simplify-b): Việc chủ sai 5→3, Dò la cho chủ 6→3, Theo hầu 4→2–3, Thêm người hầu 2→1.
Verdict: CA-E5 is DONE on LIVE; nothing to build. Open question for E2 only: should «Ra khỏi lãnh cung» get a real «vừa» (a way costing more than the 4 pleas)? Not decided here (law 16/17).

~100% xong (job A + B) / ldX card chơi được, không còn «Sủng 0».
