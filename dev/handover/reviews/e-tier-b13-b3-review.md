# E-TIER-B13-RV3 — BIG review of review/e-tier-b13 batch 3 (6738c302..31f91836) → **FAIL**

depth 3 · START_CTX ≈ 3 % (1M window; get_session read 0, own estimate) · reviewer E-TIER-B13-RV3 session_01DgYSWmzMbP76MBo6heawEB, child of FOREMAN E C11 (reports to C12 session_01DgYSWp9zL4ZuPoTVBm2tqu)

PRIORITY #1 CHECK ('kc2Best|rdAlt|om3|oa:|kc2SelP|d_thi'): OD 27/11 ~00:46Z law 2 canon overwrite, ~01:00Z (result must be the real, detailed cause), ~01:03Z/~01:05Z merged button = one odds word + auto best fit (APPROVED), ~01:07Z/~01:12Z (167 + 168) MERGE vs KEEP-CHOICE — read verbatim | main LIVE 8a30664e → 8a1a71de: no kc2Best / rdAlt / om3 | review/e-tier-b13 31f91836 (batch 3) on 6738c302 (batch 1, E-TIER-B13-RV) | claims: this review.
KIT CHECK: reuses the kit event frame (j67 story card), kit option cards, kitRiskOpt odds word; no UI part added or changed. kit-std-scan total 6 (baseline 28) {X06 4, X08 2} = unchanged. Checklist: dev/kit/KIT_CHECKLIST.md (no line touched).

## (0) Merge onto LIVE
| merge | result |
|---|---|
| 31f91836 + LIVE 8a30664e → **48a33cb7** | only index.html + sw.js conflicted (built files) → rebuilt with build_site.sh, assets.json = LIVE; all sources auto-merged |
| + LIVE 8a1a71de (LIVE moved, C12 note) → **c89c1d7f** | same: only index.html + sw.js, rebuilt, assets.json = LIVE |
Pushed: review/e-tier-b13-rv3-m c89c1d7f (= 31f91836 + LIVE 8a1a71de). It is NOT land-ready (FAIL below). LIVE has since moved to 42b55b80; the fix round re-merges.

## (1) Gates (re-run by me)
| gate | 31f91836 | merge 48a33cb7 (LIVE 8a30664e) / c89c1d7f (LIVE 8a1a71de) | LIVE |
|---|---|---|---|
| quickcheck step 2 (open · old save from LIVE · perf) | PASS · old save ok · render 283/277 · tab 515/525 · buổi 1692/1664 ms | c89c1d7f: in the gate run FAIL on perf longTaskMax 4816 vs 2082 only (medians fine); rerun alone **PASS** · old save ok · render 243/290 · tab 603/632 · buổi 1733/1741 ms | — |
| core gates G1 one-core-guard / rules-one-source / kit-conform / coop-one-world / webkit / dead-card / press-keep / next-dead | PASS | — | — |
| button-crawl ALONE (--fast, Fold) | PASS (0 faults) | 48a33cb7 PASS (0 faults, 530 s) · c89c1d7f: crawler hit its 600 s cap twice (80/80 taps PASS, 0 dead; faults = «crawler crashed» at the cap + «ring floor» no two-tap rows reached) | LIVE 42b55b80 PASS at 588 s (88 taps) = the crawl sits at the cap; re-run on the fixed build |
| q-softlock in the gate run | FAIL (4) under load | — | — |
| q-softlock alone ×2 | PASS · PASS | FAIL (5) · PASS · c89c1d7f PASS | FAIL (4) · PASS — same fold rows (person view not open → stale / parked / ✕) on LIVE → shared flake, not branch-born |
| time-spill | PASS static + runtime | — | — |
| kit-std-scan | total 6 = baseline | — | — |
| tier-b13-b3s | ALL PASS | ALL PASS | — |
| tier-b13-b3 | **FAIL 2/3 runs** («a life starts (undefined)» → TypeError reading 'sung') | **FAIL 3/3 runs** | — |
| tier-b13-oldsave (old save from LIVE) | ALL PASS | ALL PASS | — |
| rdc-play tt_ruong / nc_kinh | PASS / PASS | PASS / 1 FAIL then PASS ×2 | nc_kinh 1 FAIL (rival L1) in 1 of 2 runs → shared flake |
| MUTANT A: kc2Best always first | b3s → **6 FAIL** (d_thi + Lễ ra mắt pick the wrong art) — the gate catches it | | |
| MUTANT B: om3 map off (v<0) | b3 → **1 FAIL** (pledge/refusal not mapped) — the gate catches it | | |
| static scan tierscan.js 5ad3b22e → 31f91836 | only jkc2 d_thi changes (claim confirmed); 6738c302 → tip = the 10 road hồi + d_thi (scanner reads alt:{n} as a way name — scanner artefact) | | |

## (2) Law scan (every changed card read)
- Law 2 / best-fit code: kc2Best = higher odds (kc2SelP = exactly the branches kc2SelRisk shows; kc2ExP = kc2ExRisk's entOdds), tie → higher S.arts level, then list order — matches ruling (A). rdAlt: odds = max(kept, folded), tie → kept way — fine.
- Law 2 «same kind of result at the same size»: the fold rule in e-tier-b13-b3-decisions.tsv compares e / f / go / need / if / sc but NOT the BAL Tốn (c) and Mất (l). 4 of the 6 best-fit folds merge ways whose Tốn or Mất differ (table below) → FAIL #2.
- ~01:00Z / ~01:03Z model (merged button = ONE general act, the result names the real detailed cause): the kept button still carries the kept way's OWN specific words, and when the folded method fits her better the result says the OTHER method → the button lies → FAIL #1.
- Law 3: no cost-only way created (every kept way keeps its gain). OK.
- Law 4: no new typed rule numbers (one-core-guard PASS); nit: rdAlt `x.o||[100]` fallback (never hit by an oa row) — read the sure-odds constant or drop the fallback.
- Law 6: every person / object named in changed text exists (Bạc Đồ, Thống lĩnh cấm quân, Tiểu Thạch, trường làng / biển ngự bút of the thd road …). OK.
- Law 7: no %, odds words only (kitRiskOpt). OK.
- Law 11: C41 (all origins: cnv/nc/bd/cn/generic) and d_thi are the only «two arts, same exam» cards; jkc.js:555 Phúc «Dâng <art>» already auto-best (kcBestArt) + kit skip; j71:390 single best art. No card of the same kind left out. Road beats: the fold rule itself is the family; its gap (Tốn/Mất) is FAIL #2.
- KEEP decisions: static.tsv 8 KEEP — agree (bạc + non-bạc way of the same tier = law 2 last clause; hoa / world gift already ladders; d_lu / kc_ch c3 different results; Phúc play vs kit skip). B/C tsv — agree with rulings (B)/(C). decisions.tsv 114 KEEP (different e / f / go / sc / need) — agree (sampled reasons; a different ending or flag is a different result).

| folded hồi | kept (Tốn / Mất) | folded (Tốn / Mất) | what goes wrong |
|---|---|---|---|
| nc_tuc_11 x1 / x2 (+ bd_tuc_11) | Quỳ xin … phong tục: Sức 5 | Xin đọc tờ tạ ơn: **Sức 3** | she pays Sức 5 for the method that cost 3 (and cost rose with odds: 3 → 30 base, 5 → 35 = already two tiers) |
| thd_tho_11 x1 | Xin chỉ danh: Sức 4 | Xin ban chữ cho trường làng: **Sức 3** | same: pays 4 for the 3-cost method |
| td_song_9 x1 | Tên mới: Sức 4 | Họ cha: **Sức 5** | the costlier method now comes 1 Sức cheaper |
| bd_san_11 c1 | Báo Thống lĩnh: Mất **Danh 2** | Tự phi ngựa: Mất **Sức 3** | she rides out herself, fails, and loses Danh (not Sức) |
| tt_tranh_9 s1 | same Tốn / Được / Mất | | only FAIL #1 |

## (3) Law 12
Fold 755×1000@2 + iPad 1180×820@2 of C41, d_thi and the folded hồi: my shot harness was covered by the boot / life-intro layer (pictures not usable), so I do NOT count them. DOM capture on both devices (no horizontal overflow): td_song_9 x1 card = «Tên mới, sạch sẽ · Hiểm · Tốn Sức 4» + «Giữ tên Tiểu Thạch» (folded way gone). Law-12 shots move to the re-review of the fixed build (FAIL #4).

## FAIL — fix list (for E-TIER-B13 successor)
1. **Merged button lies when the folded method is used** (owner ~01:00Z/~01:03Z: one GENERAL button, the result names the real cause). tt_tranh_9 s1 («Thưa thật mọi chuyện» → result «Đáp đùa lại. Ngài cười…»), td_song_9 x1 («Tên mới, sạch sẽ» → «Họ cha, nhờ công trận. …»), nc_tuc_11 x1/x2 + bd_tuc_11, thd_tho_11 x1, bd_san_11 c1. Fix: the kept way of every rdAlt fold gets a general label for the matter (both methods true under it, e.g. «Tâu lên Hoàng thượng» / «Xin một lời phán»), its wx/lx general too; the result line keeps naming the method used. Where no honest general label exists because the hồi ASKS her to choose (td_song_9 x1 «Em sẽ đứng dưới cái tên nào?» — which name is the matter itself; thd_tho_11 x1 «nàng muốn gì đi kèm?»), it is a KEEP-CHOICE (owner 168 ~01:12Z): un-fold and mark KEEP in the tsv.
2. **Fold rule ignores Tốn / Mất** (law 2: same kind of result AT THE SAME SIZE; cost and result rise together). nc_tuc_11 x1/x2, thd_tho_11 x1, td_song_9 x1, bd_san_11 c1 (table above). Fix: add c and l (BAL amounts) to the «same story result» test; then either un-fold to KEEP (preferred where cost and odds already rise together = real tiers), or make the merged way charge and lose what the method it uses costs (and show that on the card). Re-run tier-b13-same3 + the tsv.
3. **tier-b13-b3 gate is flaky** (fails 5 of 6 runs here: start() sets S after the call — the same race 31f91836 fixed in tier-b13-b3s). Fix: copy the b3s wait (waitForFunction S && S.origin, then clear kroul/dawn/kload). Gate must pass ×3 in a row.
4. Law 12 shots (Fold + iPad, looked 3×) of C41 Lễ ra mắt, d_thi and 3 folded hồi AFTER fixes 1–2, with the card on top (not under the boot / life-intro layer).
5. nit (law 4): rdAlt `x.o||[100]` → read the sure-odds constant or remove the fallback.
Not branch-born (no fix here): q-softlock fold rows (fail on LIVE too), rdc-play nc_kinh rival L1 (fails on LIVE too).
Batch-1 parts are out of scope (E-TIER-B13-RV). C41 / d_thi (kc2Best) are correct and gated (mutant caught) — keep them.

Rollover: none needed (reviewer; context well under START_CTX + 25 %). Worktrees /home/user/wt/rv3, rv3m, rv3mut, livem, b13base, rv3ho + scratch /home/user/wt/rv3w (shots, outside git) — removed after this verdict.
