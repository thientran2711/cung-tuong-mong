# E-GAIN4E-RV — BIG DELTA review of review/e-gain4c 82db6f65 + reviewer final merge onto LIVE 9732569c (via 53b5a1d0, 31eb85de) — VERDICT: **PASS — LAND READY b82031cb**

PRIORITY #1 CHECK ('e-gain4|kemG|kèm ngay|K-KEM-EITHER|rcvWordN|rcvHelpX'): OD 0 new | main LIVE **9732569c** (LC41 unit D; before it 31eb85de LR-RULES-4 G3 and 53b5a1d0 LC39 unit T, includes **KK82 K-KEM-EITHER fcbb7904** = the SAME dress-verdict family) | review/* e-gain4c 82db6f65 (worker head), e-gain4b d1afe230, e-gain4-rv-m cb84eec4, kk82-kem-either 0e924305 (landed) | claims E-GAIN4E session_01DgYSWmYGx1y6gCdWCLBxrn (worker), this reviewer.
KIT CHECK: reuses kaRows / kcls (j63, LIVE KK82 version, untouched by this branch), kit labels «được ngay:» / «kèm ngay:» (j63 block a), j25 optLine (game-side line writer), jone door fold, jdoor doorGain, Ghi chú «(…)» note row. No kit module, CSS or part edited (diff vs LIVE = j9 j10 j15 j25 j83 jdoor jone jrcv jtoil + tests + built files). kit-std-scan not re-run: no kit/UI part in the diff (worker's E-GAIN4D run = LIVE line by line); see KIT_CHECKLIST.md.
Reviewer: E-GAIN4E-RV session_01DgYSWnmxjfbcwmck6zXokH, depth 1, START_CTX ≈5 % (1M window; used_tokens reads 0, own estimate). Foreman E ROOT session_01DgYSWkZpBwHUpwwj6YsNMZ.

## A. The e-gain4b FIX LIST — status on the branch (82db6f65) and on my merge (d7ecc6f3)
| # | item | evidence | result |
|---|---|---|---|
| 1 | one design per family (law 14) on the LIVE merge | code read of the whole diff vs LIVE: jmline «Vu tội», jration «Mượn son phấn», j15 «Mua chuộc» = LIVE byte for byte (E-GAIN4 lines dropped; LIVE prints the name, so the «hắn» fix is moot). j10 faction panel = LIVE rewrite + «(ý nàng: …)» note after the gain + khắc from **BAL.btn.fac.k** in text, can() and spend() (the panel read two keys, now one; only `can(2)` left is inside a comment). jone one-tap = LIVE k/tgt copy + kem/kemG copy. K-TIER-LEAD: E-GAIN4 lockW/tierW deleted, LIVE ONE.tierOffTxt kept. | **fixed** |
| 2 | tests adapted, each still bites on its mutant | unit env mutants a / b / d → exit 1 (7 / 2 / 1 fails); SOURCE mutant f (rcvWordN without «(…)») → exit 1 (8 cards). **Gap found:** SOURCE mutant «jtoil gx=[]» (drop the kemG split) still passed 28/0 — the unit only stubbed a pure-praise verdict. A real verdict can be MIXED (toilRival joins praise + «nàng ta ghen +N»), and without the split the praise prints in Kèm. **Reviewer fix:** new unit case **c3** (mixed verdict: praise in Được, ghen in Kèm, nothing misplaced) → mutant exits 1. kit-tier-lead KMUT → FAIL 4/10; kit-khac-cost KMUT → FAIL 4. | **fixed** (+ c3) |
| 3 | full gate set on the merge sha | section C | see C |

## B. ★ LIVE moved during the review: 6e12f22e → 53b5a1d0 (KK82 K-KEM-EITHER) — reviewer final merge
`git merge origin/main` (53b5a1d0) into 82db6f65: source conflict **dev/build/j25.js only** (+ index.html / sw.js). KK82 (kit keeper, RV-201 PASS) relabels the either-way side effect «kèm ngay:» so j63 puts it in block a (gain → «Được ngay», loss → Kèm) — the SAME matter as E-GAIN4C's kemG split + «insert before hỏng:».
- Pure LIVE KK82 (branch kx dropped, jtoil gx=[]) on the merge: unit **FAIL c3** (mixed verdict all in Kèm) + **FAIL c «praise twice» on the «Tố cáo» door**. So LIVE alone does not meet law 3 for these cards.
- Resolution (law 14, ONE design = the kit's own labels, no kit change): j25 `kx` writes HER gain pieces `kemG` as **«được ngay:»** and the loss pieces `kem` as **«kèm ngay:»**, appended like LIVE; a print-time guard drops a kemG piece whose head is already in the printed line (a door line from doorGain of its members now names the praise — that was the «Tố cáo» double). The E-GAIN4C «insert before hỏng:» is gone (block a makes it moot). A build-time dedupe in jone was tried first and rejected: tier cards rewrite d.x later, so it dropped the praise there (unit g FAIL 9).
- Merge commit **d7ecc6f3** (parents 82db6f65, 53b5a1d0), built with build_site.sh, assets.json = LIVE, on **review/e-gain4c-rv-m**.

### B3. ★ LIVE moved again: 53b5a1d0 → 31eb85de (LR-RULES-4 unit G3 + LR-RULES-5 R-BUNDLE, 36 build files)
Merged into d7ecc6f3 → **a405c1e2** (parents d7ecc6f3, 31eb85de): built-only conflicts (index.html / sw.js, rebuilt with build_site.sh), assets.json = LIVE. Source overlap with the branch files: only dev/build/j83.js, auto-merged — LIVE changes the gift keep-gain (L104, K-RING-ONEROW), the branch only the ill-buy line (L271). No other family touched (j63 / j25 / jtoil / jone / jrcv / j10 unchanged by LIVE).
On a405c1e2: e-gain4-unit Fold 29/0, iPad 29/0 ×2 (one iPad run under 4 parallel jobs read 0 «Dò la» one-tap doors = d2 draw coverage, not a misprint; reruns read 3, 0 bad); kk82-kem-either ALL OK Fold + iPad, MUTATE → FAIL 78.

### B4. ★ LIVE moved a third time: 31eb85de → 9732569c (LC41 unit D = DLG-CLIP: jkhand / jkstage only)
Merged into a405c1e2 → **b82031cb** (parents a405c1e2, 9732569c): built-only conflicts, rebuilt, assets.json = LIVE. No branch family touched. **b82031cb is the LAND sha**; diff vs LIVE 9732569c = dev/build/{j9,j10,j15,j25,j83,jdoor,jone,jrcv,jtoil}.js + tests + built files.

### B1. The merge resolution is REVIEWER-AUTHORED (reviewer final merge; Foreman E ROOT condition 2)
Only one source hunk was resolved by hand: dev/build/j25.js (diff 82db6f65 → d7ecc6f3; everything else in the merge = LIVE 53b5a1d0 auto-merged; built files rebuilt):
```
- /* ACT-MOVE-6 + E-GAIN4C: … her gain «kemG» as «được:», a loss «kem» as «kèm:» — both BEFORE the failure segment … */
- const kx=l=>{const ins=(a.kemG?" · được: "+a.kemG:"")+(a.kem?" · kèm: "+a.kem:"");if(!ins)return l;const m=/ · (hỏng|bại)\s*:/i.exec(l);return m?l.slice(0,m.index)+ins+l.slice(m.index):l+ins};
+ /* ACT-MOVE-6 … K-KEM-EITHER (KK82 …): labelled «kèm ngay:» … E-GAIN4C on KK82 (law 3, one design = the kit's either-way block a): HER gain pieces «kemG»
+    (jtoil toilGainP) go on the kit label «được ngay:», the loss pieces «kem» on «kèm ngay:» — a MIXED verdict … printed all of it in Kèm (e-gain4-unit c3) */
+ const kx=l=>{const xs=String(l).replace(/<[^>]+>/g,"");/* say a gain once … */const g=String(a.kemG||"").split(", ").filter(t=>{const h=String(t).replace(/<[^>]+>/g,"").split(":")[0].trim();return t&&!(h&&xs.includes(h))}).join(", ");
+  return l+(g?" · được ngay: "+g:"")+(a.kem?" · kèm ngay: "+a.kem:"")};
```
(The two call sites keep the branch form `kitParse(kx(…))`; LIVE's `kitParse(…+kx)` string form became the function form.) Plus dev/test/e-gain4-unit.js case c3 (test only).

### B2. No new player words (Foreman E ROOT condition 1)
Both labels already exist on LIVE 53b5a1d0 and are parse labels, never printed as text: «được ngay:» — dev/build/j63.js L27/L28 label regex `(được ngay|kèm ngay|ngay|tốn|thành|được|…)` → row «Được ngay» (kaRowH("duoc","Được ngay"), j63 L124) and dev/kit/KIT.md L4747 ("được ngay:" gains stay above both blocks); «kèm ngay:» — j63 L27/L28/L49 (KK82: → lab «kèm», block a) + LIVE j25 L20 (KK82 writer) → row «Kèm». The player sees only the existing row headers «Được ngay» / «Kèm».

## C. Gates — merge d7ecc6f3 (scans) / a405c1e2 (unit, kk82, core gates incl. q-softlock) / b82031cb (quickcheck browser step) (Fold 755×1000, iPad 1180×820; page errors 0 in every run)
| gate | result |
|---|---|
| e-gain4-unit Fold / iPad | **29 ok / 0 fail** both (incl. c3) |
| unit mutants (on 82db6f65) | env a / b / d exit 1; SOURCE f exit 1; SOURCE g (gx=[]) exit 1 via c3 (on 82db6f65 and on the merge) |
| **kk82-kem-either** (LIVE's gate, y05 fixture) | **ALL OK** Fold + iPad (39 cards with a look reaction each); MUTATE=1 → **FAIL 78** |
| kit-tier-lead / KMUT | ALL OK 10 / FAIL 4 (exit 1) |
| kit-khac-cost / KMUT | ALL OK (10) / FAIL 4 (exit 1) |
| e-gain4b-scan Fold / iPad (hh,cao,con) | Fold 6 states **2309 cards WORD 0 · TOILNOTE 0 · TOILMISS 0**; iPad hh,cao,con **843 cards 0 / 0 / 0** (exit 0) |
| row-law3-scan | Fold cao 629 cards **0/0/0**; iPad hh 731 cards **0/0/0**; on 82db6f65 Fold dau/toi/cao/con 0/0/0, hau + hh PLUS 1 «Hại hoàng tự › Đẩy con nàng ta xuống hồ · nặng … Bị phạt +» = the jaudit «Bị phạt» tag family proven LIVE-own by E-GAIN4C/D (branch does not touch jaudit / jk2b) |
| poptab-scan Fold | 1323 cards, **0 wrong-tab** (82db6f65: Fold 1376 / iPad 1595, 0) |
| gain-empty | Fold 6 states **1315 cards, 0 empty** ; on 82db6f65 iPad 1476 cards 0; Fold 1 hit «Lập phe cùng Tần Tĩnh Thù» = **LIVE-own** (kitParse on LIVE 53b5a1d0/6e12f22e puts «lập phe với Cao/Tần Tĩnh **Thù**, …» in Kèm too: the kit classifier reads the name «Thù» as a loss) |
| door-loss Fold | **0 bad** (387 ways); on 82db6f65 the one row «Hãm hại · nhẹ: chẳng được gì; nhưng Có thai −−» appears on LIVE too (LIVE-own) |
| door-row-hint Fold A/B | branch 12 distinct / LIVE 53b5a1d0 12 distinct, exit 1 both. Branch-only rows by draw only: «P11 › Tố xa xỉ» (same hint, base differs by a random «thiện cảm +») and «P7 › Ngáng chân · nhẹ» (hint reads the TARGET's «Có thai» as hers — same K-DRH family; its base «chẳng được gì; nhưng Có thai −−» is printed on LIVE by door-loss). Hint reader jk2b untouched by the branch → no branch-born row (C11 ruling: every BAD row also BAD on LIVE). |
| webkit-syntax | 498 modules, parse-level 0 |
| time-spill-guard | PASS static + runtime |
| quickcheck (alone) | **core gates on a405c1e2 vs 31eb85de, every gate file PASS**: G1 bind / guard / khắc / text / textrule PASS, G2 rules-one-source errs 0, G3 kit-conform floats: none, G4 webkit-syntax 0 · webkit-boot PASS · odds-cap PASS · coop-one-world PASS · mk-layer 0 bad · manifest-guard PASS · npc-purpose PASS · dialog-fixed all pass · dead-card PASS · press-keep PASS · button-crawl PASS (0 sure faults) · look-dedupe PASS · q-softlock PASS · next-dead PASS · kit-std-scan 6 (X06 4, X08 2 = LIVE, baseline 28) · noise-hygiene PASS. (The full quickcheck.sh wrapper hit my 29-min cap at the very end of coregates twice, so the browser step ran on its own:) quickcheck.js on **b82031cb vs LIVE 9732569c: QUICKCHECK PASS** · open 1815 ms · **old save ok** (load + buổi, 0 errors) · perf median new/live: render 212/248 ms, tab 507/387 ms, buổi 1488/1951 ms, tasks>200ms 23/21 |
| q-softlock | **Q-SOFTLOCK PASS** inside the core gates on a405c1e2 (G4 hook 94); worker's A/B on 82db6f65: branch 18/18 ×2 = LIVE 18/18 ×2. Not re-run as a separate A/B (time; LIVE's later deltas are jkhand / jkstage / built-only) |
| law 12 | Fold 755×1000 @2 + iPad 1180×820 @2 on the merge (y05 save, verdict stubbed mixed), looked 3×: real person view + plaque board render; printed kit rows of «Nhờ giúp đỡ» (Thành = «nàng ta giúp hết lòng: Bạc ++, hoặc chứng cứ + về kẻ khác, làm qua loa: Bạc ++», Bại = «từ chối: hai bên quý nhau −−, đem chuyện đi mách: Danh −−», Ghi chú «(ý nàng ta: Không ưa)») and «Trò chuyện» (Được … · «nàng ta chuộng giản dị: quý ta +», Kèm «dung nhan ta tuyệt sắc: nàng ta ghen +»). The lifted-card face on the plaque board needs a consort who likes her (y05's consorts are at −100), so the rows were shot as a kit render, not the live card face. Shots in scratch only (not in git). |

## D. Laws the change touches
- Law 3 (gain-and-loss): «Nhờ giúp đỡ» names Được (Bạc / chứng cứ) + Bại (quý nhau −, Danh −) from BAL (rcvHelpX = the same keys rcvHelpOpts / rcvNoO / rcvSabO pay: BAL.ag.cx2.help.bac/.fail, BAL.rcv.help.half/.danh, BAL.ag.ev.one); willingness word → Ghi chú; dress-verdict gain → Được ngay, loss → Kèm (also mixed). PASS.
- Law 4 (one core): j10 khắc = BAL.btn.fac.k everywhere; no typed number in the diff. PASS.
- Law 7 / VANPHONG: new strings cổ trang, no %, signed obfuscated numbers via balSg/spSee. PASS. (Pre-existing: «nàng» on «Nhờ giúp đỡ» for any receiver — LIVE text.)
- Law 9/10 (kit first): only kit labels / rows used; no CSS, no part. PASS.
- Law 11 (whole group): tab family (jone KIT_ACT_CATS data lines + j15 kid «Chăm con» + P13r), willingness word on every print site (j9, j10 Lập phe + Mời, j83, jration = LIVE), verdict on plain / door / tier / one-tap cards (unit g). PASS.
- Law 14 (one version): see A1 + B — one design per family, KK82 labels kept. PASS.
- Law 1 / 2 / 5 / 6: not touched.

## LIVE-own (for Foreman E / kit keeper, not this branch)
- kcls reads a person NAME containing «Thù» as a loss («lập phe với Cao Tĩnh Thù …» → Kèm, Được empty) — kit classifier should never classify inside a name (kitName).
- K-DRH family: one-tap / door hints read the TARGET's stat as hers («Có thai −−», «Bị phạt»), «Tặng quà · nặng» hint vs base.
- «Bị phạt +» read as plus in Bại (jaudit / jk2b tag), row-law3 PLUS.

## Verdict
**PASS.** The 4b FIX LIST is closed (A). On the reviewer's final merge onto LIVE (B: reviewer-authored j25 resolution on KK82's kit labels, then two built-only re-merges), every gate is green (C), and no law the change touches is broken (D).
**LAND sha: review/e-gain4c-rv-m b82031cb** (ancestor: LIVE 9732569c; fast-forwards main). If LIVE moves again before landing: re-merge (built-only so far), rerun e-gain4-unit + kk82-kem-either + quickcheck.
Reviewer edits on top of the worker's 82db6f65: the j25 KK82 resolution (B1) and e-gain4-unit case c3 (test only). Scratch shots wiped; none in git.

## REVIEW r-remerge c73c7c5d
Reviewer: E-GAIN4C-RV2 (Foreman E session_01DgYSWnfmRbkZT23NQSBKD2). Branch **review/e-gain4c-rv-m2** = 417589f5 (PASS above) merged with LIVE **c73c7c5d** → merge commit **496720f9** (parents 417589f5, c73c7c5d).
- Conflicts: **built files only** (index.html, sw.js) → rebuilt with dev/site/build_site.sh; assets.json = LIVE (no diff). Files changed on both sides since base 9732569c: index.html + sw.js only (LIVE's sources = j68c j68sd j70* j71* j72* j7c j7sd jbac jbal2 jbalky jbalkyc jcover jeitem jexam jky jnolock jscent jstory jworldc jwsd + tests/docs; none in the branch family j9 j10 j15 j25 j83 jdoor jone jrcv jtoil). **No source hunk resolved by hand → nothing reviewer-authored in this merge.**
- `git merge-base --is-ancestor c73c7c5d 496720f9` → true (fast-forwards main).

| gate (on 496720f9) | result |
|---|---|
| e-gain4-unit Fold 755x1000 / iPad 1180x820 | **29 ok / 0 fail** both, page errors 0 (d2 «Dò la» doors read 4 / 6, 0 bad) |
| kk82-kem-either (y05 fixture) | **ALL OK** Fold + iPad (20 consorts, 39 cards with a look reaction each) |
| kk82 MUTATE=1 (Fold) | **FAIL 39**, exit 1 (bites; the earlier 78 = Fold+iPad) |
| core gates (quickcheck.sh → coregates.sh, vs c73c7c5d) | **CORE GATES PASS** · 1809 s · G1 bind / guard / khắc / text / textrule PASS · G3 kit floats: none · G4 webkit-syntax 502 modules 0 · webkit-boot PASS · odds-cap PASS · coop-one-world PASS · mk-layer 0 bad · manifest-guard 16/0 · npc-purpose PASS · dialog-fixed all pass · dead-card / press-keep blind 0 · button-crawl PASS (0 sure faults) · look-dedupe PASS · **q-softlock PASS** · next-dead PASS · kit-std-scan 6 (X06 4, X08 2, baseline 28) · noise-hygiene PASS · anchor-table 0 bad |
| quickcheck browser step (quickcheck.js alone; the wrapper hit my 40-min cap after the core gates, as in the review above) | run 1: QUICKCHECK FAIL perf only — longTaskMaxMs median 3989 vs live 2224 (limit 3558); open 2312 ms, old save ok. Run 2 (same box, nothing else running): **QUICKCHECK PASS** · open 2004 ms · **old save ok** · render 258/285 ms, tab 416/533 ms, buổi 1564/1527 ms, tasks>200ms 28/26; LIVE itself read a 3774 ms worst task in run 2 → worst-task is single-sample noise on this box, not a branch delta (the branch adds no per-frame work; diff vs LIVE = the same 9 text-line files as b82031cb). |

**Verdict r-remerge: PASS** — 496720f9 on review/e-gain4c-rv-m2, FF of LIVE c73c7c5d. Per Foreman E (freeze 06:00Z, gain4c not on MAIN's allowed list): **held for MAIN 198 decision** (pre-freeze reviewed, non-stopper).
