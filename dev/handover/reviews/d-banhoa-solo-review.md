# BIG REVIEW — review/d-banhoa-solo f27899d6 (D-BANHOA-SOLO) → review/d-banhoa-solo-rv
Reviewer: opus, session_01964izC16hcxQSs3nP3R7VZ (Foreman D c1 session_01964izEjgq1QpDxptm42Ftm). START_CTX ~3 %. Brief: dev/handover/briefs/d-banhoa-solo-rv.md.

PRIORITY #1 CHECK: OD 24/11 ~05:40Z (ban hoa = the life ends), ~05:50Z (every tú nữ by the SAME formula), ~06:15Z (CONTEST 12, TOP 4 kept) | main jselx.js selxContest/selxNpcMarks/selxOddsP, jselxday.js selxContestRun/selxHallOdds/selxRmT, jbal2.js BAL.selx, jkc.js kcDien/kcDienP (outside-palace Điện tuyển, separate family) | review/selx-fair (LIVE), review/coop-rebirth-resync (B, no selx rule code) | claims D-BANHOA-SOLO worker ESVUdBrh (done, archived).
KIT CHECK: reuses oddsChip/kitOdds (hall card «Cơ ta được giữ …»), kitRows (ending rows «Điện tuyển: Hạng …») — no UI code in the diff (3 functions of the selection rule + 2 new scripts). kit-std-scan (coregates hook 96, branch): total 6 (baseline 28) {X06:4, X08:2}. Checklist dev/kit/KIT_CHECKLIST.md: no line touched.

## Verdict
**PASS a253108e (FF from LIVE e1130869)** — code fix only; P2 NOT applied (owner's number, law 16/17). See «Balance» — landing the fix alone makes the first step harsher; Foreman D carries P2/P3 to MAIN 190.

## Claims checked (code read in full + probes)
1. **Kind read (law 1) — CONFIRMED.** `selxNpcMarks` now reads `entKind(t.art)||t.art` before `kg82LvFor`; `entKind` maps a plain name via `KG82_PLAIN` and passes a kind through (returns "" for unknown → level 0, same as before). Whole family goes through it: direct road `selxSelDo` → `selxContest` → `selxNpcMarks`; 3-day road `selxContestRun` → same; odds `selxOddsP` → same; co-op room `selxRmT` (art = host's `kc2SelArts()[0][0]`, a plain name) → host computes `v.__marks=selxNpcMarks(v,t)` (jselxday:371) → fixed too. Gate 1: 42 checks (7 arts × 6 girls) PASS.
2. **One builder (law 1 / law 4) — CONFIRMED.** `selxDaysT` is the only builder of `{art,dd,hx,rdd,rhx}` for `selxContestRun` (draw=false) and `selxOddsP` (draw=true: an unset test is drawn by `selxTestPick` with the same asker as `selxTest`). A bow uses `selxArtAll()` = `entKind(entBest())`, the kind her own bow mark (`entSkipRaw`) and the direct road read. Static family scan: every `selxContest(` site accounted for.
3. **Told = true (law 7) — CONFIRMED, with a gate fix.** Calibration probe at the contest (14 bow lives): told@200 / told@3000 / real@3000 = 27/33/35, 50/54/54, 69/67/65, 12/11/10 … → the model converges to the real rate; the remaining gap is BAL.odds.simN=200 sampling noise (~3.5 pts SE at ½). The worker's gate (200 sims vs 400 contests, ±10) FAILED on this box 2 runs of 3 (bow 26/38, 54/67) on that noise alone. **Fixed on rv (ccf0e279, test only):** model at 2000 sims vs 2000 real contests ±5, plus shown chance (game N) vs real ±10 → 3/3 runs ALL PASS. Math.random untouched (LCG restored in finally). Robot: branch told_pick ≈ kept per profile (below); LIVE overstated by up to .30.
   - NIT (not a fault): «selxImpAll pure read» is not strictly pure before the hall look — `selxImpOf → toilDress → wdStatus → wdOf` lazily materialises each girl's default wardrobe (`p.wd`, `wdK0`, `wdk`) the first time anyone reads it. It is hash-based (`wdHash(wdKey)`, no random), so it is the exact state `selxImpRun` / any card read would create; LIVE's hall-card odds did not trigger it. The worker's gate 4 only checks at the contest (wardrobes already made). No outcome changes; noted for the record.
4. **Robot table — CONFIRMED within noise** (`node dev/measure/selx-banhoa.js 20`, this box, 20 lives/profile, SE ≈ .10):
| profile | LIVE 42b55b80 kept / told_pick | branch kept / told_pick | worker's branch kept |
|---|---|---|---|
| cautious | .50 / .48 | .25 / .20 | .15 |
| speed | .35 / .65 | .15 / .11 | .25 |
| greedy | .55 / .79 | .40 / .44 | .45 |
| perfect | .85 / .99 | 1.00 / .94 | .95 |

## Balance (NOT applied — owner's number, law 16/17)
P2 (yard.kept 4→6, placeStep [1,0,0,0,−1,−1]) measured here via the measure's override (20 lives): kept .50 / .30 / .55 / .90 · told_pick .33 / .39 / .56 / .94 — told stays honest; roughly LIVE's feel. Worker measured .35/.55/.60/1.00 — consistent within noise. Foreman D's call to post P2/P3 to MAIN 190 before landing stands.

## Extra evidence from Foreman D (s18g, Fold greedy: both answers «Có cơ», «Đáp lời khiêm nhường» → «Trả thẻ bài», life ends)
That card is the OUTSIDE-palace Điện tuyển (jkc `kcDien`/`kcDienP`), not this contest; untouched by the diff. `kcDienP(way)` = the mean of `kcDienSel(s0+i)` over the same uniform noise −n..n that `kcMyScore` rolls → the told chance is the exact expected keep rate of `kcDien`'s roll. «Có cơ» (57–69) losing ≈ 1 in 3 is honest (law 7 holds). Whether 4-in-12-style harshness also applies there is a balance question, not a law fault.

## Laws touched
1 two-way: girls now judged on the same board kind as her (fixed). 4 one core: no BAL value changed; G1 one-core-guard PASS (inline 2781 ≤ baseline 3592). 7 cổ trang: hall card / frame words via oddsChip, no digits (seen: «Mong manh»). 11 whole group: family scan above incl. co-op. 6/2/3/5/9/10: not touched. 16/17: P2 not applied.

## Gates (trial merge a253108e = f27899d6 + LIVE 42b55b80 + LIVE e1130869 + rv test fix)
- selx-banhoa (rv gate) ALL PASS (3/3 on ccf0e279, again on a253108e) · selx-rules · selx-wire · selx-days · selx-days2 · selx-map ALL PASS (on 144462f1 and again on a253108e) · undef-scan PASS (380 names).
- selx-flow (`node dev/test/selx-flow.js <wt> <out> 1`): 2 FAIL «card with choices not visible … day 1 Đông sở» (fold + ipad) — the SAME 2 FAILs on LIVE 42b55b80 on this box → pre-existing, not this change.
- coregates (branch 144462f1 vs LIVE 42b55b80 run on the same box): G1 one-core-guard PASS (+ text/khac/bind/textrule/c6cancel), G2 rules-one-source PASS (old save loads), odds-cap PASS, coop-one-world PASS ×2, npc-purpose PASS (419 rows), webkit-syntax/boot PASS, kit-std-scan 6 (baseline 28). G3 kit-conform «MISSING 340» and G4 manifest-guard / dialog-fixed 2 / button-crawl / look-dedupe 6 / q-softlock 8 / next-dead 4 FAIL **identically on LIVE** on this box (CDN 403: no pictures, veil over rows). press-keep 9 vs LIVE 8: one flaky item each way (branch: idle seal attribute writes; LIVE: an extra veil-covered row) — no UI in this diff.
- quickcheck part 2 (`node dev/tools/quickcheck.js`, a253108e vs LIVE e1130869 index.html; part 1 build blocked by CDN 403): open PASS (0 errors) · old save from LIVE loads + plays a buổi PASS (0 errors) · perf: 3 runs on this box, each FAILed on a different number from outliers on BOTH builds (buổi per run new 2265/2902/8158 vs LIVE 3293/2200/1758; another run new 2269/2199/2189 vs LIVE 2082/1744/7985; once long tasks 73 > ceiling 72). Direct probe: one selxOddsP call ≈ 10 ms on the branch vs ≈ 1 ms on LIVE (per-sim selxDaysT → selxRoyals/selxTestPick); it runs only on the 3 selection days (hall card, board frame, kc2Sel options), never a 200 ms task. **Lander: re-run quickcheck perf on your box.** NIT for a later pass: hoist selxRoyals() out of the 200-sim loop.
- coop-e2e: not runnable here (no live Worker reach, see Co-op).

## Co-op
coop-one-world PASS (coregates hook 50, two runs). coop-e2e NOT RUNNABLE here: the two browsers get no room code (ws empty) — the live co-op Worker is not reachable from this box; same environment as the CDN 403. Co-op room road shares the fixed `selxNpcMarks` (claim 1). Note for B kept: in co-op a bow still judges the girls on the host's first board (`R.art`), not her `selxArtAll()` — B's host-computed marks; not a regression.

## Shots (Fold 755x1000 + iPad 1180x820; looked 3×; scratch only, not in git)
- Hall card text read from the live modal on both devices: «… chỉ bốn người phần cao nhất được giữ, người còn lại bị ban hoa, kiếp này dừng. Cơ ta được giữ, nếu dâng tài nghệ đúng sức mình: Mong manh» — the screenshots of that card came out blank (boot cover / roulette layers of my bot harness hid it; harness fault, not the game).
- Ending (Fold): «Duyên cung lỡ hẹn» card, kit rows «ĐIỆN TUYỂN · Hạng 10/12 · giữ 4 · 59 phần · mốc giữ 69 phần», «PHÒNG ĐƯỢC …», «Một kiếp nhìn lại» rows; wraps cleanly, nothing cut, no h-scroll. iPad ending text «Hạng 11/12 · giữ 4 · 61 phần · mốc giữ 71 phần» read from the modal. Pictures missing everywhere = CDN 403 (ctm-img.victoria-tntt.workers.dev is 403 on these boxes).
- LANDER: rebuild index.html/sw.js (assets.py + sw.js stop at the CDN 403 here; index.html in a253108e is rebuilt).
