# D-BANHOA-SOLO — worker report (review/d-banhoa-solo)

PRIORITY #1 CHECK: 'ban hoa|selx|Điện tuyển' → OD 24/11 ~05:40Z (ban hoa = the life ends), ~05:50Z (every tú nữ by the SAME formula), ~06:15Z (CONTEST 12, TOP 4 kept — owner's number) | main jselx.js selxContest/selxNpcMarks/selxOddsP, jselxday.js selxContestRun/selxHallOdds, jbal2.js BAL.selx | review/selx-fair (LIVE since 26/11, reports/selx-fair.md), review/coop-rebirth-resync (B: co-op seat sync only, no selx rule code — no overlap) | claims none for solo audition.
KIT CHECK: reuses oddsChip/kitOdds (hall card), kitRows ending rows (deathChain) — no UI change.
START_CTX ~4 % (opus, session_01964izESVUdBrhPCNtLwaHf; parent Foreman D ROOT session_01964izEUYzmixcs6Yg5ZXsE).

## Root cause (LIVE 8a1a71de)
1. **No loose roll.** «Bị ban hoa» at Điện tuyển b1 is the 12-girl contest (top `BAL.selx.yard.kept` = 4, owner OD 24/11 ~06:15Z). It follows the board and the answers: real kg82 frame on the 3-day road, perfect board + first answers → kept ~95 %; perfect board + both answers missed → 6th, ban hoa. F's lives: s2i/s2k = bow «Cúi đầu chờ xét» on a low origin; s21h/s21i = weak boards (raw 4.6–5.6); s21j = perfect board but missed đối đáp + low base, at the cut line.
2. **Law-1 fault (girls had no skill on most boards).** `S.selx.art` holds a PLAIN art name (cam / ky / vu / nau …) but `kg82LvFor` reads a KIND (dan / co / mua / banh). `selxNpcMarks` passed the plain name → every girl stood at level 0 on Cầm, Kỳ, Vũ, Nấu nướng (mark ≈ 3). Scan (in-page, 6 girls × 7 arts): plain-name level 0,0,0,0,0,0 vs kind level 2,1,1,1,2,0 (Cầm), 0,0,2,0,1,2 (Vũ) …
3. **Law-1 / ONE-CORE fault (two roads, two rules).** On a bow the direct road (`selxSelDo`) and the told chance (`selxOddsP`) judge the girls on her best board kind; the 3-day road (`selxContestRun`) judged them on NO board (`X.art||""` → level 0).
4. **Law-7 fault (told ≠ true).** `selxOddsP` on the 3-day road gave the girls no tests (đối đáp / hành xử = middle mark 5) while in the real contest they answer by nết / ma ma knowledge (mean ≈ 6.7), and it ignored the first impression. Items 2–4 partly cancelled each other on LIVE; with the robot's real roads the told chance missed the true rate by up to ~.18 (speed .56 told / .40 kept; greedy .78 / .65).
- Checked and ruled out: the private LCG in `selxOddsP` (same marks, same board: LCG vs the game's Math.random within ±7 points); «next card hidden after a played board» (my probe's left-over roulette layer — withdrawn in STATUS).

## Fix (review/d-banhoa-solo f27899d6, base LIVE 8a1a71de) — code only, no BAL value changed
- `jselx selxNpcMarks`: the board is read through `entKind` (plain name → kind) — whole family: the direct road, the 3-day road, the odds and the co-op room road all read the girls' marks here.
- `jselxday selxDaysT` (new): ONE builder of the girls' tests `{art, dd, hx, rdd, rhx}` for `selxContestRun` AND `selxOddsP`; a bow judges the girls on `selxArtAll()` = her best board kind (the kind her own bow mark is read on — the direct road's rule).
- `jselx selxOddsP`: on the 3-day road each sim uses the real tests (set ones, else drawn the way `selxTest` will draw them) and, before the hall look, everyone's first impression (`selxImpAll`, pure read; girls' marks restored) → the told chance is the contest she meets. Save and Math.random untouched (gate 4).

## Robot before / after — 20 fresh solo lives per profile, the real 3 days card by card (`node dev/measure/selx-banhoa.js 20`)
Profiles: cautious = bow + first answers · speed = her best board played weakly (mark BAL.selx.mark.mid) + first answers · greedy = her best board at her own level + the valued answers · perfect = her best board at BAL.selx.mark.hi + first answers. told_pick = the chance the game shows for the road she takes (board frame; bow = hall card); late = the same contest with every mark known.
| profile | LIVE kept | LIVE told_pick | LIVE late | BRANCH kept | BRANCH told_pick | BRANCH late |
|---|---|---|---|---|---|---|
| cautious | .45 | .39 | .50 | .15 | .12 | .18 |
| speed | .40 | .56 | .63 | .25 | .18 | .26 |
| greedy | .65 | .78 | .85 | .45 | .37 | .43 |
| perfect | .95 | 1.00 | 1.00 | .95 | .87 | .87 |
Also LIVE `selx-fair.js 60` (its harness sets no board for anyone): kept .30 / .65 / .87 / .98 vs told .48 / .70 / .82 / .96.
**Read this before landing:** the fix makes the result honest and law-1 fair, and the told chance now matches (gate 3: told vs 400 real contests within 10 points). But honest average play now passes LESS: a symmetric contest of 12 with 4 kept gives an average girl ≈ 1/3, and her bow mark no longer beats girls who had no skill. D-SELX-FAIR's tuning (.45 / .83 / .99) was measured on that same no-skill reading, so it does not hold. Playing the board well still keeps her (perfect .95).

## BALANCE PROPOSAL for Foreman D / MAIN (owner-facing; NOT applied — law 4/16)
- P1 (measured, rejected): tests weigh more, ratio ½ · ¼ · ¼ kept (w.mini 3, dd 1.5, hx 1.5): cautious .15 · speed .45 · greedy .35 · perfect .90 — honest play does not rise; only a strong board does.
- P2 (owner's number, needs her — law 16/17): yard.kept 4 → 6 of 12 (+ placeStep [1,0,0,0,−1,−1]), on the branch fix, 20 lives/profile: cautious .35 · speed .55 · greedy .60 · perfect 1.00 (told_pick .26 / .46 / .54 / .98 — still honest). Close to LIVE's feel, with a fair contest.
- P3 (no number change): keep 4 of 12 and let the told chance carry the warning (now honest, Mong manh / Hiểm on a careless road); the day-1/2 tools (ask the ma ma, the lesson, the toilette, a real board) are the way to be kept.
Recommendation: land the fix together with an owner decision between P2 and P3; landing the fix alone makes the first step harsher than LIVE (cautious .45 → .15).

## Gates (review/d-banhoa-solo f27899d6)
- NEW `node dev/test/selx-banhoa.js`: ALL PASS — kind (42 checks) · one builder (static) · told vs 400 real contests ±10 (8 lives: bow 10/6, 0/0, 69/68, 2/1 · board 99/99, 49/48, 24/31, 100/100) · no side effect (save + Math.random) · family scan (every selxContest( site; every kg82LvFor( in jselx*.js through entKind). On LIVE it cannot run (selxDaysT absent).
- selx-rules ALL PASS · selx-wire ALL PASS · selx-days ALL PASS · selx-days2 ALL PASS · selx-map ALL PASS.
- selx-flow: FAIL «card with choices not visible … day 1 Đông sở» — the SAME 2 FAILs on LIVE 8a1a71de (pre-existing, day 1 lesson card, not this change).
- undef-scan PASS (380 names).
- quickcheck: `quickcheck.sh` stops at «build failed» — CDN host ctm-img.victoria-tntt.workers.dev is 403 from this container (assets.py cannot read img/_index.json; index.html itself rebuilt and committed). Part 2 by hand (`quickcheck.js`): open PASS (0 errors) · old save from LIVE loads + plays a buổi PASS (0 errors) · perf smoke NOT RUN (job killed at the 30-min limit, CDN retries). coregates: one-core / g1 PASS, npc-purpose PASS 419, odds-cap PASS, coop-one-world PASS, webkit-boot PASS; G4 dialog-fixed 2 / look-dedupe 6 / next-dead 4 / press-keep 8 / q-softlock 8 FAIL in this CDN-blocked container — this diff touches no UI (3 functions of the selection rule); LIVE baseline of those not run here.
- Shots Fold 755x1000 + iPad 1180x820 (looked; art missing = CDN 403): hall card «Cơ ta được giữ, nếu dâng tài nghệ đúng sức mình: Mong manh» → ending rows «Điện tuyển: Hạng 12/12 · giữ 4 · 57 phần · mốc giữ 65 phần» — told and result agree. Kept in the worker scratchpad, not in git.

## Co-op (Foreman B)
B's review/coop-rebirth-resync touches seat sync / rebirth only — no selx rule code, no overlap. Note for B: the co-op room road `selxRmT` still builds the girls' board as `R.art||""` (a bow there = girls on no board); the kind fix in `selxNpcMarks` reaches co-op too. Aligning `selxRmT` with `selxArtAll()` is left to B (host-computed shared marks).
