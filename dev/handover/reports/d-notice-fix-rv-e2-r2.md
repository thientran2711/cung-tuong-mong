# RV-E2-16 — review/d-notice-fix c53ecc49 (re-review of RV-E2-12 FAIL) — **PASS 6da4c12f ★ LAND READY**
Reviewer RV-E2-16 session_01DgYSWnAxa8xsEvY2CJWpiQ (opus, BIG; depth 2), Foreman E2 c1 session_01DgYSWmFjnLp5RtuCoPTaY3. Author seat E2-NOTICE-FIX-4 session_01DgYSWok2SNjjpfd41vrBSc (not me). START_CTX ~9 %.
PRIORITY #1 CHECK ('d-notice-fix|kmPre|notice-fix|rankStage|selx2.done'): OD L2886/L2887 (job), OD L104 (Tiểu thư ngoài cung) | main j32.js:25 rankStage (ONE CORE stage, already read by jselxsc «Tú nữ» wrappers, jend pMe, lifeTopRank) · jselx.js:131 selxSelDo writes X.kept + S.rank in the same call · jselxday.js:293 Z.done | review/* d-notice-fix c53ecc49 (this), d-notice-fix-rv-e2 (RV-E2-12 a9493a64 → my merges) | claims E2-NOTICE-FIX-4 row; RV-E2-12 FAIL report d-notice-fix-rv-e2.md.
KIT CHECK: reuses kitEdict / kitGloom / kitBloom (j93), tsRows (jts panel); no UI part added. kit-std-scan REPORT_ONLY Fold+iPad: fix = X06 12 · X08 4 (all tab:court) = **IDENTICAL line for line to LIVE 016a8c7c**.
18 LAWS read first; E2-RV-COMMON, START_CORE, START_WORKER, START_REVIEWER, REVIEWER.txt read in full; RV-E2-12 report + author report read.

## Merge
review/d-notice-fix-rv-e2: a9493a64 → fast-forward base c53ecc49 + merge LIVE 28b98051 (cee60aff: assemble = LIVE list incl. jnhv/jtalkset + jnseq.js last; CHANGE = notice line + LIVE line; rebuilt) → LIVE moved during the review → merge LIVE **016a8c7c** (**6da4c12f**: built-only conflicts + CHANGE; no new js file; rebuilt). Diff vs LIVE = the same 12 files (assemble +jnseq, j93, jnseq, jpromob, jts, CHANGE, notice tests, built). No wrapper collision with LIVE's new code (jnhv / jtalkset / LC51-LC54 define none of rkName / meRankN / kitTitleOf / promoteP / seatUp / punish / cold / pregFind / birthP / rankStage).

## RV-E2-12 items
1. **BLOCKER kmPre on direct roads — FIXED.** kmPre = rankStage ∈ {home, tunu}. Code read: rankStage leaves «tunu» the moment each road writes her rank — direct / hòa thân selxSelDo sets X.kept and S.rank in the same sync call (no window where a preset rank shows), old kc2SelDo X.done+X.tier, 3-day Z.done; cnv is excluded from tunu (srv → rank on risen). Old saves need no migration (derived). Proof by REAL TAPS on the merged build (robot-rt + notice-roads-pre, local http server works in this seat): **ipad-bd (hòa thân): «Vào cung ngay» → «Lễ ra mắt · Cúi đầu chờ xét» → «Nhập cung» → stage rank, kmPre false, name Quý nhân → seeded edicts 2→3, 3→4 = 1 kitEdict each; real demotion 4→3 = 1 kitGloom with reason**; fold-bd (hòa thân) same (2 edicts, 2 glooms); cnv (fold + iPad) risen = 1 kitEdict, then 1 kitEdict per rank-up, and **kỳ notice speaks after entry** («Tết Đoan ngọ là kỳ sắc phong. Ngươi chưa đủ điều kiện dự khảo hạch … đủ trước hết tháng thì vẫn được dự»).
2. **REGRESSION home «Tú nữ» — FIXED.** nsPre(S) = rankStage "tunu" only. Real-tap fold-nc (princess at home, 90 buổi): 2241 home samples named «Công chúa», 0 «Tú nữ», 0 scenes, 0 kỳ notices before entry. notice-fix home cell: «Tiểu thư» in rkName / meRankN.
3. **Robot proof per entry road — DONE (author 9 lives + my 9 lives).** My table (merged build cee60aff, same source as 6da4c12f):

| life (real taps; seeds labelled) | road | rank named while tú nữ | «Tú nữ» at home | rank changes after entry → scenes | kỳ after entry | NPC birth |
|---|---|---|---|---|---|---|
| ipad-bd | hòa thân direct | 0/48 | — | seed 2→3 Edict · seed 3→4 Edict · 4→3 Gloom | 0 (no kỳ month reached) | birth ✔ |
| fold-bd | hòa thân direct | 0/177 | — | entry 2→3 · 0 · seed 3→4 Edict · 4→5 Edict · 5→4 Gloom · 4→3 Gloom | 0 | birth then evid ✔ |
| fold-nc | hòa thân home (20-month prelude, never departs in 90 buổi) | — | 0/2241 («Công chúa») | — | 0 pre-entry ✔ | — |
| fold-cnvd | cung nữ | — | — | risen Edict · 0→1 Edict · 1→2 Edict · 2→1 Gloom | **1** ✔ | birth ✔ |
| ipad-cnvd | cung nữ | — | — | risen Edict · 0→1 Edict · 1→2 Edict | 0 | birth; birth; evid ✔ |
| ipad-tt | 3-day tú nữ | 0/811 | — | entry 2→3 · 0 · 3→4 Edict · 4→5 Edict · 5→4 Gloom | 0 | — |
| fold-dtq / ipad-muoi | 3-day tú nữ | 0/740 · 0/776 | — | 0→1 Edict (shot: kit «Thánh chỉ · Tấn phong … làm Thường tại», Fold + iPad, looked at) | 0 | — |
| fold-tthome | 3-day tú nữ | 0/603 | — | ban hoa at selection (legit end) | — | — |
Every rank change after entry = exactly 1 scene; entry = 0 scene (the «Nhập cung» card tells it); 0 rank word while tú nữ; 0 «Tú nữ» at home.

## Gates (fix = 6da4c12f unless noted; LIVE = 016a8c7c)
| gate | result |
|---|---|
| notice-fix.js Fold 755x1000 / iPad 1180x820 | ALL PASS / ALL PASS (14 cells each), 0 page errors (also on cee60aff) |
| notice-fix.js MUTATE=old (RV-E2-12 kmPre) | 3 FAIL: hòa thân, cnv, #10 kỳ {hòa thân 0, cnv 0} — the cells catch FAIL 1 |
| robot real-tap 9 lives Fold + iPad | table above, 0 dead buttons, 0 stuck, 0 bugs |
| kit-std-scan Fold + iPad | identical to LIVE (X06 12 · X08 4 tab:court on both) |
| quickcheck.js --runs 5 vs LIVE 28b98051 (on cee60aff) | **PASS**: open 2867 ms · old save LIVE→fix loads + plays a buổi · perf median new/live render 314/306, tab 656/692, buổi 2132/2142, tasks>200 49/48, worst 2639/2264 |
| quickcheck.js --runs 5 vs LIVE 016a8c7c (on 6da4c12f) | **PASS**: open 2406 ms · old save LIVE→fix loads + plays a buổi · perf median new/live render 302/305, tab 660/610, buổi 2003/2033, tasks>200 36/46, worst 2311/3629 (interleaved, box quiet) |

## Laws touched
1 two-way: NPC side (kept girls «Tú nữ» until edict, NPC birth lines before their side lines) ✔ · 2 no button change ✔ · 3 clear result: every rank change after entry plays its scene; kỳ notice speaks on every road ✔ · 4 ONE CORE: reuses rankStage, no number ✔ · 6b real people: her real title on every road and at home ✔ · 7 wording: pbRuleTxt / kỳ notice cổ trang, no % ✔ · 9 kit: kit scenes only, scan identical ✔ · 11 whole group: every entry road + old save ✔ · 12 Fold + iPad cells, robot, shots ✔ · 13 PRIORITY line in author report ✔.
Note (no finding, LIVE behaviour): a hòa thân princess is named «Tú nữ» during the short tunu stage before «Lễ ra mắt» (rankStage / jselxsc wrappers already on LIVE do the same).
Shots: scratch only (robot m-rank-*.png Fold + iPad), none in git, no CDN folder used.
