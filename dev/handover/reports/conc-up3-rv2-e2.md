# RV-E2-17 — re-review of review/conc-up3-r2 fa83c52d (E2-CONC-PERF, author session_01DgYSWmMGQt8qhhQ7TbWNnb) — VERDICT: PASS 471b1569 ★ LAND READY
PRIORITY #1 CHECK ('conc-up3'): OD 3 (L2920 owner rates) | ledger 0 | claims 15 (RV-E2-7 FAIL perf + E2-CONC-PERF) | main 0 | review/* 3 (conc-up3, conc-up3-rv-e2, conc-up3-r2) | archive n/a
KIT CHECK: no UI part touched (BAL only: jbal2 BAL.nt.concF / BAL.mort.birth misX·newbornP / BAL.mort.life.dice.kid.risk; jcycle BAL.cyc.fert); player words via existing chanceW/word cells; kit-std-scan not needed (no UI diff; the built page differs from LIVE only in those BAL lines + their comments + the build line, diffed).
Reviewer: RV-E2-17 (opus BIG), coordinator FOREMAN E2 (c1 session_01DgYSWmFjnLp5RtuCoPTaY3 → c2 session_01DgYSWkxEpTVy9PNXxGbd75). I am NOT the author. Scope = RE-REVIEW of RV-E2-7 FAIL item 1 (perf) + owner rates + no regression.

## Review branch
review/conc-up3-rv2-e2 **471b1569** = fa83c52d + merges of LIVE 28b98051 → 016a8c7c → 6d7126ea → 5b9b9830 (LIVE moved 3× during the review). Every merge: index.html / sw.js conflicts only (rebuilt with dev/site/build_site.sh); last merge also dev/kit/KIT_REQUESTS.md = doc union (both sections kept: RV-E2-7's «Có thai (năm)» KIT REQUEST + LIVE's K-TIER-ROWS r1/r2). Source diff vs LIVE 5b9b9830 = jbal2.js + jcycle.js (5 lines) + conc-bot.js + preg-rate.js tolerance + docs. Descendant of current origin/main 5b9b9830.

## 1. Perf (RV-E2-7 FAIL 1) — interleaved A/B vs LIVE, quiet box (4 CPU, nothing else running), MAIN 213 05:28Z rule
quickcheck.js perf (iPad 1180x820, CPU ×4, runs alternate inside each batch). Base LIVE 28b98051 (the merged build = LIVE + the BAL lines only).
| batch | slot 1 (runs first) | slot 2 | render ms | tab ms | buổi ms | tasks>200 median | per-run tasks>200 |
|---|---|---|---|---|---|---|---|
| A 8+8 | branch | LIVE | 293 / 284 | 688 / 638 | 2414 / 2666 | 66 / 49 | br 66 75 39 43 60 74 66 46 · LIVE 49 48 33 48 43 55 84 92 |
| B 8+8 SWAPPED | LIVE | branch | 288 / 276 (br/LIVE) | 626 / 645 | 2176 / 2540 | 59 / 51 (br/LIVE) | br 82 60 62 68 57 52 55 41 · LIVE 35 55 35 46 66 51 74 54 |
| C 6+6 control | LIVE | LIVE | 298 / 300 | 660 / 661 | 2326 / 2193 | 55 / 54 | 52 57 62 58 44 34 · 55 74 33 48 57 53 |
| **A+B pooled 16+16** | | | **290 / 284 (1.02)** | **671 / 647 (1.04)** | **2338 / 2576 (0.91)** | **60 / 50 (1.20)** | Mann-Whitney z: render 0.72 · tab 0.81 · buổi −2.11 (branch FASTER) · tasks>200 1.26 (not significant) |
| final quickcheck.sh --runs 5 on 32cf17a5 vs LIVE 016a8c7c | branch | LIVE | 281 / 302 | 610 / 645 | 2665 / 2613 | 47 / 52 | br 47 46 31 58 89 |
Reading:
- RV-E2-7's «buổi +56 %» does NOT reproduce: branch buổi is equal or faster in every batch (pooled 0.91×).
- tasks>200: A alone is +35 % (branch in slot 1), B with slots SWAPPED is −14 % (branch higher than LIVE only as slot 2: 59 vs 51), pooled +20 % < 30 %, final gate run 47 vs 52 (branch lower). The sign follows run order / batch, not the build; LIVE alone spans 33–92 per run. Together with the author's per-half bisect (both halves below LIVE) → **noise, no real cost. Perf PASS under the MAIN 213 rule** (render/tab/buổi gate PASS; tasks>200 pooled and final both ≤ +30 %).
- Every run on BOTH builds was a tú nữ selection-days life (day class). The day ceiling 72 is exceeded by single runs on both builds (LIVE 84, 92 in A; branch 82 in B, 89 in final) → pre-existing LIVE gate noise, not this branch.
- Why this cannot be the BAL change (author's finding confirmed by the code): the timed buổi is turn 0–1 of a new life, no pregnancy exists yet on either build; the only built-page difference is 5 BAL numbers.

## 2. Owner rates (OD L2920, verbatim present: «… mày cứ cho nó đẻ đi … cho tỷ lệ chết hoặc là tỷ lệ khó sinh hay là tỷ lệ sảy thai cao hơn … để mình kiểm soát lại dân số …»; MAIN target ≈ 30 % ordinary night / ≈ 60 % fertile window, same formula her + NPC)
Probe in the built page (real conceiveCh chain, ledger on, Sủng 60, age 20, Emperor fertility S.emp.fert = its random range .5 / mean .85 / 1.2), final merge:
| | cycle tuần | ordinary (low) tuần | fertile (peak) tuần |
|---|---|---|---|
| her, emp.fert .85 | 4.8 | **32** | **65.6** |
| NPC (same Sủng 60), emp.fert .85 | 4.8 | 25.6–28.8 (raw differs by her own Sắc) | 51.2–57.6 |
| her, emp.fert .5 … 1.2 | 3.2 … 8 | 19.2 … 44.8 | 38.4 … 89.6 |
| LIVE her, emp.fert .85 | 0.26 | 1.17 | 3.64 |
→ ≈ 30 / ≈ 60 met, ONE formula for her and NPCs (law 1). RV-E2-7's bot (real day walk) measured 30.1 % per conceivable night — consistent. Same chain also feeds LIVE's new NIGHT-TWOWAY «có thai» word on a contested night (jnf ldX: chanceW word, no %, law 7 ✓).
Miscarriage — Monte Carlo 3000 pregnancies through the REAL j8 pregMonthP (+ jkh wrap), NPC Sức 70:
| | branch (misX 1.5) | LIVE (misX .62) |
|---|---|---|
| lost, no protection | **42.4 %** | 19.4 % |
| lost, an thai every month | **23.3 %** | 10.3 % |
| mother dies in childbirth | 3.2–4.1 % | 4.9–5.3 % (hardX unchanged = noise) |
By hand (risk 6·misX in months 2,3,7,8,9 and 2·misX in 4–6): 43 % / 24 % — matches; matches the jbal2 comment (41 % / 24 %). newbornP 3 → 10, kid.risk 12 → 30 exact in the built page. Owner wanted losses higher, no number given → numbers are MAIN's call, stated in the comment (law 3: comment now true).

## 3. No regression (final merge 471b1569 unless stated)
- preg-seq PASS (Fold + iPad) on 28d8b49c, 32cf17a5, 471b1569 · preg-due PASS on 471b1569 and on LIVE 5b9b9830 (one earlier run on the same sha printed «fold: hidden her card»; rerun PASS on both builds = flake) · preg-rate only «peak notice not logged 0→0» — SAME on LIVE 28b98051 (pre-existing).
- night-twoway (new on LIVE) 6/6 PASS on 32cf17a5.
- Old LIVE save loads + plays a buổi, 0 errors (every quickcheck batch, both builds).
- Core gates (quickcheck.sh on 32cf17a5): one-core / rules / time-spill PASS; G4 **90-button-crawl**: 105 taps PASS 105, then the crawler hit its 600 s limit and the page closed («crawler crashed: Target page closed») = harness timeout, no game fault; G4 **92b-look-family FAIL 1**: iPad «Tâm trạng · Ngươi» ✕ tap did not close (Fold PASS). RV-E2-7 saw the SAME panel fail on Fold (iPad PASS) → flaky, device flips between runs; this branch has no UI change. LIVE rerun not possible here (local http server denied for this seat; file:// times out) → lander re-checks on LIVE as usual.
- Fold 755x1000 + iPad 1180x820 shots (preg-due hud-fold / hud-ipad, scratch only, looked at): HUD «Mang thai 8/27 tuần», Ân sủng column rows fine, no overflow. Side note (not this branch): iPad top bar the «!» notice badge sits over «Buổi sáng» text.

## 4. RV-E2-7 side finding (report only, pre-existing)
56 % of her nights in RV-E2-7's bot fell in the 1-month ở cữ after a birth and read «Không có» (khOcu → conceiveCh 0; BAL.kh.ocuMo 1, rule correct). The Emperor keeps turning her card in that month → she feels «lật thẻ hoài mà không thụ thai» (owner's own words, OD L2920). Not caused by this branch; MAIN may want a seat to check whether the Emperor should skip a woman in ở cữ (card off the tray that month, like customDays) — law 16: ask her before changing the rule.

## Laws touched
1 two-way ✓ (one conceiveCh chain) · 3 ✓ (comments true; player text unchanged) · 4 BAL only ✓ · 6 ✓ (losses use existing named causes) · 7 ✓ (words only) · 2/9/10/12: no UI change; Fold + iPad looked at · 13 PRIORITY #1 line present ✓ · 14/16 owner rule applied as ruled (OD L2920).
