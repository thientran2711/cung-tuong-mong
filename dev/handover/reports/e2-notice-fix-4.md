# E2-NOTICE-FIX-4 — fix of RV-E2-12 FAIL on review/d-notice-fix
Worker E2-NOTICE-FIX-4 session_01DgYSWok2SNjjpfd41vrBSc (Foreman E2 session_01DgYSWnN256CtZ3tqnKQQ9j, helping Foreman D). Branch **review/d-notice-fix @ c53ecc49** (from review/d-notice-fix-rv-e2 a9493a64 + merge of LIVE **7914b64d**; 0 file deletions vs main).
PRIORITY #1 CHECK ('notice|kmPre|selx2|edict|Tú nữ|rankStage'): OD L2886/L2887 (job), OD L104 (Tiểu thư ngoài cung) | main j32.js:25 **rankStage** (ONE CORE stage: home / srv / tunu / rank, already used by jselxsc «Tú nữ» wrappers, jend pMe «Tiểu thư», lifeTopRank) · jselxday.js:293 S.selx2.done (3-day road only) · jselx.js:131 selxSelDo (direct / hòa thân) · jkc2.js:553 S.selx2={v} (cnv) | review/d-notice-fix e81af577, RV merge review/d-notice-fix-rv-e2 a9493a64 | claims D-NOTICE-FIX-3 session_01964izEo6E9T9wd2URuLL1y (D c8, cannot open seats → E2 takes the fix).
18 LAWS read. Briefs: d-notice-fix.md + E-common.md read in full (E2-SUCC-3011.md / E-COMMON-3011.md named in the order are NOT on the handover branch; author report d-notice-fix.md r1–r3 is not on it either — worked from the RV-E2-12 report + the branch code).

## Fixes
1. **BLOCKER (FAIL 1) — «before the edict» now ends on EVERY entry road.** j93 `kmPre()` = the ONE CORE `rankStage(S)` ∈ {home, tunu} (was `S.kc&&!S.kc.inPal || S.selx2&&!S.selx2.done`). rankStage is derived from what each road writes at its own edict: 3-day road `Z.done` (selxEdict), direct road incl. **hòa thân** `X.kept` (selxSelDo) / old kc2SelDo `X.done+X.tier`, **cung nữ (cnv)** is never a tú nữ (stage srv → rank on risen). No new marker, no migration needed: an **old save** of a hòa thân / cnv life (S.selx2 without done) reads «rank» on load (cells + JSON round trip below). Law 13: reuses the core jselxsc / jend / lifeTopRank already use, so the scene hold, the name readers and the kỳ notice all agree with the HUD.
2. **REGRESSION (FAIL 2) — at home her name is jkc's again.** jnseq `nsPre(S)` = rankStage "tunu" only (scene hold via kmPre still covers home). Home names: «Tiểu thư» (tiểu thư roads), «Thôn nữ» (cnv home) — never «Tú nữ». The notice-fix cell that asserted «Tú nữ» at home now asserts «Tiểu thư» (and checks no RANKS word / no «Tú nữ»).
3. **Robot proof (FAIL 3)** — table below.

## Entry-road family (law 11) — before (a9493a64 logic = `MUTATE=old`) / after
| road | before: kmPre after edict · rank-up scene · name · kỳ notice | after |
|---|---|---|
| home (tiểu thư / thôn nữ) | name «Tú nữ» ✘ (RV probe; old cell asserted it) | «Tiểu thư» / «Thôn nữ», 0 scene before entry, 1 edict after ✔ |
| 3-day tú nữ | ends (Z.done) ✔ | ends ✔ (unchanged) |
| direct / hòa thân | **never ends** · 0 edict · «Tú nữ» · 0 kỳ ✘ | ends at «Lễ ra mắt» · 1 edict · real rank · kỳ notices ✔ |
| cung nữ (cnv) | **never ends** (S.selx2 {v}) · risen → 0 edict · 0 kỳ ✘ | never pre-edict (srv) · risen → 1 edict · kỳ notices ✔ |
| old save (hòa thân / cnv shape) | stays pre-edict for life ✘ | reads «rank» on load ✔ |

## Gates (fix = c53ecc49 / its parent fba809c6 for the robot; LIVE = 7914b64d)
| gate | result |
|---|---|
| notice-fix.js Fold 755x1000 / iPad 1180x820 (merged build) | **ALL PASS / ALL PASS**, 0 page errors. New cells: per road home · 3-day · direct/hòa thân · cnv (incl. risen → edict) · old save of each (JSON round trip) · #10 kỳ notices over a year per road {3-day 2–3, hòa thân 2–3, cnv risen 2, home 0} |
| notice-fix.js MUTATE=1 | 5 FAIL (raw-state bloom / preset-rank scene put back) |
| notice-fix.js **MUTATE=old** (RV-E2-12 kmPre put back) | 3 FAIL: hòa thân (after edict kmPre true, 0 edict), cnv (kmPre true, risen 0 edict), #10 kỳ {hòa thân 0, cnv 0} — the cells catch FAIL 1 |
| robot real-tap, 9 lives, Fold + iPad (table below) | 0 rank named before edict · 0 «Tú nữ» at home · every rank change after entry = exactly 1 scene · entry = 0 scene |
| preg-seq.js (Fold + iPad) | PASS |
| sangbuoi-held Fold + iPad | A–L PASS (K failed once while 4 robots loaded the box; K alone ×2 devices PASS) |
| rank-screen-first (kit motion order, Fold + iPad, y05 save) | all cases ok except «monthroll+stipend» = **same FAIL on LIVE 7914b64d** («setup error: rank change did not happen», 2/2 runs each) → pre-existing test setup, not this branch |
| quickcheck.sh --runs 5 (open · old save LIVE→fix · perf A/B interleaved vs LIVE) | **PASS** (quickcheck.js, box quiet): open 2153 ms · **old save LIVE→fix loads + plays a buổi** · perf median of 5 new/live render 262/245 ms, tab 481/440, buổi 1917/1589, tasks>200 ms 30/27, worst task 2302/1892. LIVE = 1a63f5e8 (origin/main moved again during the run; branch base 7914b64d). An earlier run FAILED worst task 3162 vs 1742 while I ran look-family scans on the same box → contaminated, rerun alone PASS. Note: buổi median is higher than LIVE in both runs (1921/1292, 1917/1589), inside the gate. quickcheck.sh core-gate step: LOOK-FAMILY FAIL also on LIVE (look-family-scan.js: fix FAIL 1 / LIVE FAIL 1, the ✕-tap close) → not this branch; the .sh run hit my 1750 s cap there. |

## Robot proof (dev/test/robot-rt.js real taps + preload dev/test/notice-roads-pre.js recorder, table dev/test/notice-roads-sum.py)
Each life: real taps from the title through the entry road; then a **seeded** part (labelled): 2 buổi after her entry the game's own direct edict `exDirectUp(S,"ân điển",{fx:1})` (jexam; its line logged as its callers do) = her first promotion, again 2 buổi later; for cnv first `srvRise` (the game's risen edict) then the same; at the first seed one living NPC consort is set 8 months pregnant (known) → a real month tick brings the birth. `pick=^vào cung ngay$` forces the direct road where a home road was offered (real tap). Sampler 250 ms: stage (rankStage), her name in rkName / meRankN / kitTitleOf / #me-r, every kitEdict / kitGloom / kitBloom, every S.rank change, kỳ notice lines, birth / evidence lines.
| life | stages | rank named before edict (tunu samples naming a rank) | «Tú nữ» at home | rank changes (from→to · stage · scenes since the last sample) | seed | kỳ notices (pre-entry / after) | NPC birth → evidence order |
|---|---|---|---|---|---|---|---|
| fold-tt.json | rank@1/3/0/0 → tunu@1/3/0/0 → rank@1/3/0/0 | 0/588 ['Tú nữ'] | 0/0 [] | 2→3 · rank · 0 <br>3→4 · rank · 1 Edict<br>4→5 · rank · 1 Edict<br>5→4 · rank · 1 Gloom<br>4→3 · rank · 1 Gloom | (3, 4, 'Bành Ý Hoan') | 0 / 1 | birth; birth; evid |
| fold-nc.json | rank@1/3/0/0 → tunu@1/3/0/0 → rank@1/3/0/0 | 0/48 ['Tú nữ'] | 0/0 [] | 3→4 · rank · 0 <br>4→5 · rank · 1 Edict<br>5→6 · rank · 1 Edict<br>6→5 · rank · 1 Gloom | (4, 5, 'Quách Lệ Hoa') | 0 / 0 | birth |
| fold-cnvd.json | srv@1/3/0/0 → rank@1/3/0/2 | 0/0 [] | 0/0 [] | cung nữ risen · 1 Edict<br>0→1 · rank · 1 Edict<br>1→2 · rank · 1 Edict | (0, 0, 'Nghiêm Ngân Chúc') | 0 / 0 | evid; evid; evid; birth |
| fold-cnv.json | srv@1/3/0/0 → home@1/3/0/0 | 0/0 [] | 0/1788 ['Thôn nữ'] | - | - | 0 / 0 | - |
| ipad-ttb22.json | rank@1/3/0/0 → tunu@1/3/0/0 → rank@1/3/0/0 | 0/837 ['Tú nữ'] | 0/0 [] | 2→3 · rank · 0 <br>3→4 · rank · 1 Edict<br>4→5 · rank · 1 Edict<br>5→4 · rank · 1 Gloom | (3, 4, 'Trương Hương Ngưng') | 0 / 0 | evid |
| ipad-ttb21.json | rank@1/3/0/0 → tunu@1/3/0/0 → rank@1/3/0/0 | 0/670 ['Tú nữ'] | 0/0 [] | 2→3 · rank · 1 Edict<br>3→4 · rank · 1 Edict<br>4→3 · rank · 1 Gloom | (2, 3, 'Đường Mạn Sương') | 0 / 0 | evid; evid; birth |
| ipad-ncd.json | rank@1/3/0/0 → tunu@1/3/0/0 → rank@1/3/0/0 | 0/43 ['Tú nữ'] | 0/0 [] | 3→4 · rank · 0 <br>4→5 · rank · 1 Edict<br>5→6 · rank · 1 Edict<br>6→5 · rank · 1 Gloom | (4, 5, 'Từ Ngưng Hoa') | 0 / 0 | evid; birth |
| ipad-cnvd.json | srv@1/3/0/0 → rank@1/3/0/2 | 0/0 [] | 0/0 [] | cung nữ risen · 1 Edict<br>0→1 · rank · 1 Edict<br>1→2 · rank · 1 Edict | (0, 0, 'Tư Mã Nguyệt Thiền') | 0 / 1 | evid; evid; evid; birth |
| ipad-tt12.json | rank@1/3/0/0 → home@1/3/0/0 | 0/0 [] | 0/3125 ['Tiểu thư'] | 2→0 · home · 0  | - | 0 / 0 | - |
Reading: «0/588» = 0 tú-nữ-stage samples naming a rank of 588. Rank changes: the entry change (2→3 tt, 3→4 nc) plays 0 scene (the «Nhập cung» / «Tin sắc phong» card tells it); the seeded edicts play exactly 1 kitEdict each; the later 5→4 / 6→5 / 4→3 are real game demotions («lâu không được sủng») each with exactly 1 kitGloom carrying its reason; cnv risen plays 1 kitEdict (LIVE fix before: 0). Kỳ notices after entry appear on the lives that reached a kỳ month (fold-tt T8 «Tiết Vạn thọ là kỳ sắc phong…», ipad-cnvd T5 «Tết Đoan ngọ là kỳ sắc phong…» — the cnv life the old kmPre kept silent). NPC births: birth line then its side lines (bestow «hậu thưởng (ghế … đã đủ người)» after the birth); the evid lines listed before births are other cases (honey theft, vu oan), not the birth's. 3 more iPad tú nữ lives ended «Ban hoa» at the selection (legit ending, no finding). Shots: none (RT_NOSHOT; the recorder reads state + DOM text).

## Laws
1 two-way: NPC side (kept girl «Tú nữ» until edict, NPC birth order) unchanged ✔ · 3 clear result: every rank change after entry plays its scene, kỳ notice speaks on every road ✔ · 4 ONE CORE: rankStage reused, no number added ✔ · 6b real people: her real title on every road ✔ · 7 wording: no new player text ✔ · 9 kit: no UI part ✔ · 11 whole group: every entry road + old save, table above ✔ · 12 Fold + iPad ✔ · 13 PRIORITY line ✔.
