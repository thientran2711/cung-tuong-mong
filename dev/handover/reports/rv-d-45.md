# RV-D-45 — review of review/d-face-pace 433153c1 (base LIVE origin/main 6d5babcd, 1 commit)
Reviewer session_01964izExhAjsev9Pxo9qz4J · 03/12 · coordinator FOREMAN D ROOT 4 child 5 (session_01964izEhtBciGHUWyQGiF6W).
PRIORITY #1 CHECK: OD none new for this unit | main 6d5babcd jaudit pvOan/pvRel/pvOanSet/aaSee, jstatpace spSee, joanpace opUp/opDn/opStep, j9 oanAdd/affAdd/relAdd/msOanAdd path | review/* only review/d-face-pace (this) | claims: D-FACE-PACE seat session_01964izFMPvkb6uLVwqppmS1 (FOREMAN_D_STATUS 10:31Z/10:33Z).
KIT CHECK: text + logic only — reuses existing text builders (aaSay, balSg, pvQuy, kitParse paths); no chip / row / frame / CSS / size hunk (diff = 17 dev/build js + 3 test files; 0 CSS / kit files).
START_CTX ≈ 8 %; finished well under START + 40 %; no handover needed.

## VERDICT: FAIL (4 items, all law 3 preview ≠ real; 1 nit)
The live core is correct and byte-same (a); the previews are much better than LIVE (pvreal: 72 → 4 mismatching rows); but the order (b) asks preview == real at EVERY pvOan / pvRel / aaSee / spSee site, player + NPC holders, incl. Hoàng hậu, and four families still print a number the tap does not land.

### FAIL list (for the author)
1. **pvOanSet (the unit's rewritten helper) ≠ real — Tát face (jface:228 `tatRelTxt(cv())`), Hoàng hậu included.** Seed 1, fresh start: Hoàng hậu Chung Kính Nghi (nết slight ×1.4), real Tát nhẹ (relAdd(S,v,B.rel[1]) + oanAdd B.oan[1]) lands **oán 9**, the face says «nàng oán ngươi **+10**» (LIVE said «+10 đến +12», also wrong). Synthetic chunks [3,12] on a ×0.8 consort: shown +9, real 10. Cause: pvOanSet rounds each chunk `Math.round(n*f)` before the pace (live oanAdd multiplies by persF unrounded, j28:51) and runs spG ONCE on the opSeeSeq total (live runs spG per chunk, inside each oanAdd). Fix: mirror the live chain per chunk — for each chunk: ×f unrounded → opCalc step on the shared entry → spG peek with the carry of the previous chunk — and sum.
2. **Same Tát face: «thiện cảm -15 đến -40» is the raw BAL.slap.rel range** (`aaSay(KIT_REL.aff,{a:max,b:min})`, jaudit:105), but the real fall goes affAdd → opDn (ghét fold + day cap BAL.oanPace.ghet.day 16) → spG: real −10 / −15 (seed 1: rel −15 → −10, −25 → −10, −40 → −15). A preview that does not read the paced step — exactly this unit's family. face-pace-scan has no rule for a raw BAL relation number printed where the real path is paced (law 11: extend the scan, e.g. aaSay/balSg of a BAL.*.rel / *.aff value on a line whose act calls relAdd/affAdd toward her).
3. **relMS holders (men / servants, law 1): pvOan ≠ real on the first cause.** oanAdd → opUp → `if(relMS(x)||relMS(y))return msOanAdd(x,y,n)` — NO spG; but spSee("oan",n,who) always runs spG. Seed 1: Thị vệ Chung Dịch Chi pvOan(m,10) «oán ta +9», real 12; Thái y Ngụy Thiếu Bạch «+10», real 16; Vương gia Hàn Bá Cơ +9/12; Nhạc sư Giang Lăng Tiêu +10/14. Real faces that print it: j15:88 (dọa a servant, pvOan(s,BAL.relMS.threat)), jsvt:61 (pvOan(m,E.oan)), jagknow:417 (pvOan(m||null,…)). (LIVE was wrong too on cause 1; the branch fixed causes 2–3 via the fold.) Fix: spSee skips spG for a relMS holder (same branch as oanAdd), or the msOanAdd path gets spG — whichever the pace owner rules; preview and apply must take the same branch.
4. **0 piece printed «thiện cảm 0» beside «oán ta không đổi» in the same pvRel face.** Seed 1, second Dò la loss in one buổi: «thiện cảm 0, oán ta không đổi» (real 0 / 0) — the result line (affTxt) says «không đổi». The unit taught aaSay «0 → không đổi» but not its sibling pvQuy / affSg (`balSg(0)` → «0»). Law 3 + law 11: every relation preview helper prints a paced 0 as «không đổi» (pvQuy, affSg, and any balSg of a paced rel).
- nit: j76 «Đọc sách giải khuây» types the cap text literal `"Tâm cơ đã tới mức, không thêm"` instead of spGainOr (one text source; spGainOr has no `pre` arg — add one or reuse).

## (a) LIVE gameplay numbers UNCHANGED — PASS
Own seeded A/B (dev-less script, scratch /home/user/wt/ab/abrun.js): seeded Math.random + crypto + clock, same start, 72 weeks (24 months) of rivalsBuoi + nextBuoi + endTurn with every modal answered deterministically; wraps oanAdd / affAdd and logs every applied call (holder, target, n in, delta that landed); full-S hash + RNG count each week.
| seed | applied oán/rel calls | non-0 oán / aff | log equal | weekly S hash equal | final S equal | RNG count |
|---|---|---|---|---|---|---|
| 1 | 7992 | 1237 / 4776 | yes | 72/72 | yes | 82991 = 82991 |
| 2 | 12769 | 1689 / 7371 | yes | 72/72 | yes | 101065 = 101065 |
| 3 | 9764 | 1243 / 5514 | yes | 72/72 | yes | 87009 = 87009 |
| 4 | 8669 | 1197 / 5840 | yes | 72/72 | yes | 87590 = 87590 |
Also ag2perf-diff.js 1200 buổi × seeds 1–4: diff 0, final state same (that harness stalls at turn 0, so the A/B above is the real proof). Code read: opCalc = the old two lines of opStep verbatim; opEntry = opStep's stale-day / buổi reset, read-only on a slice.

## (b) law 3 preview == real — FAIL (items 1–4)
Own harness /home/user/wt/ab/pvreal.js (seed 1, 6 weeks in, Hoàng hậu + 7 consorts × 6 oán causes in one buổi + own cause + 4 liking falls; pvRel × 3 rounds; pvOanSet; 4 men/servants × 3):
| | LIVE 6d5babcd | branch |
|---|---|---|
| rows | 95 | 95 |
| mismatch | 72 | **4** (all relMS, item 3) |
Consorts incl. Hoàng hậu: every pvOan / own / spSee rel fall / pvRel row now equal (e.g. HH causes +8, +6, +2, then «không đổi» ×3 = real 8, 6, 2, 0, 0, 0). Plus items 1, 2, 4 found by probes outside that table. Zero-gain pieces: AOUT spy/spyk/ksab/kframe/frame drop «Tâm cơ 0»; jkcg (only gain) names the cap «được: Tâm cơ đã tới mức, không thêm · mất: Danh -N» (cost-only face named honestly, as ordered).

## (c) law 4 — PASS for what the unit touched
One formula (opCalc) for opStep / opSee / opSeeSeq; pvOan no longer double-caps (cap() removed, `own` flows aaSee → spSee); jaudit:103 passes noFold=1 after opSeeSeq (no double fold); scan FOLD2 0. jpet/jpma/jtsb/j24 oán falls print the BAL number (oanAdd of a fall is unpaced — confirmed j9 oanAdd); j55 leakHead is a direct `h.af[...] +=` write → raw BAL correct. opDnSee now ignores y (always toward her) — its only caller j2:64 passes S; fine, note it.

## (d) law 11 scan — PASS as written, but incomplete
face-pace-scan.py: branch FAIL 0, LIVE FAIL 26 (re-run by me). Missed families: item 2 (raw BAL relation numbers on paced roads) and item 4 (pvQuy/affSg 0); item 3 is a branch-of-path mismatch no text scan sees (needs a runtime row with relMS holders in face-pace.js).

## (e) tests ×3 on branch
| test | run 1 | run 2 | run 3 |
|---|---|---|---|
| face-pace.js | PASS | PASS | PASS |
| relshow-rt.js | FAIL (1 line) | FAIL (1 line) | FAIL (1 line) |
| one-core-guard | PASS | PASS | PASS |
| one-core-bind | PASS | PASS | PASS |
| tell-face | PASS | PASS | PASS |
| deed-duc-face | PASS | PASS | PASS |
face-pace on LIVE: FAIL 21 (exit 1) — as expected.
**relshow-rt «ghenUp by her did not raise» — decided: stale TEST assertion, not a game bug, and LIVE has it too.** Instrumented copy: both builds give `h0 3 → 4` for ghenUp(v,5,"thử",S): opRelF = 0.25 because her Sủng 8 vs that consort's 83–87 (BAL.oanPace.ghen.rel, MAIN 161 relative-favour rule), 5 × 0.25 + carry gUc → +1. Deterministic whenever she is less favoured (always at a fresh start), not a flake. LIVE prints only `r.miss.slice(0,30)` and has 30 oán misses ahead of it, so the line was cut off there; on the branch the oán misses are 0 so it shows. → test fix for the pace owner: expect the ghen-pace step (or set S.sung = v.sung before the probe). Not a FAIL item for this unit.

## (f) quickcheck core gates / qc / perf
- build: dev/site/build_site.sh builds index.html on both; the CDN step (assets.py, img/_index.json) is refused by this container's proxy (environment, both builds) — index.html not committed on the branch (D convention, coordinator bundles).
- coregates.sh on branch vs LIVE (same box): G1 one-core-guard/text/khac/bind/textrule, G2, G3 not failing on either. G4 hooks failing on BOTH, same kinds: 70-manifest-guard (CDN host blocked here), 80-dialog-fixed (event picture top — pictures are on the blocked CDN), 90-button-crawl (600 s timeout), 92-look-dedupe 2/2, 93-press-keep (kscrv-hide idle writes), 94-q-softlock 8/8, 95-next-dead FIX-6 4/4. 92b-look-family branch 2 vs LIVE 1: same panel (Tâm trạng ✕ tap, «cover» timing), Fold this run, iPad on both → timing flake, not this unit (it touches no panel). LIVE gate run was cut by a container restart at 96-noise-hygiene; all hooks before it compared. No gate differs because of the branch.
- quickcheck.js --runs 5 (iPad 1180x820 perf, Fold 755x1000 open + old save): open 4026 ms, old LIVE save loads + plays a buổi, 0 page errors. Medians new/live: render 360/351 ms, tab 693/779 ms, buổi 3040/5118 ms, tasks>200 ms 94/88, worst task 6128/6070 ms → within noise of LIVE. The absolute ceilings (tasks 72, worst 5000 ms) are exceeded by LIVE itself on this slow box — environment, not this unit.
- my own seeded runs (abrun ×8, pvreal ×2, probes) on Fold-size pages: 0 page errors.

## (g) UI / kit / size — PASS
0 CSS / kit / layout hunks; 43 added lines checked with the face-pace-scan lexer for /* */ inside template literals: 0.

## (h) wording — PASS
«không đổi» (VANPHONG «không đổi gì» family), «đã tới mức, không thêm» (VANPHONG row 39 cap text). No %, no typed odds.

Scratch: /home/user/wt/ab (abrun.js, pvreal.js, probe.js, logs). No shots taken into git; no CDN review folder used.
