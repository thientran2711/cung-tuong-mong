# B-RV-7 — Foreman B reviewer (session_01N1tNP3TYwCDW1cW7TSL7o6)
depth 5 · START_CTX ~3 % · seated 01/12 ~00:05Z by FOREMAN B ROOT 4 child 4 (session_01N1tNP59eyLmTgm94oBmZFs).
PRIORITY #1 CHECK: FOREMAN_B_STATUS (tail) + reports/b-rv-6.md HANDOVER (40f9f3f6) read; LIVE main = 2f27bb49 (lb1-8). Review branches at seat: kit-nw-pron 026c1a8a · kit-court-odds de742fc2 · kit-flip-back-words 3e0afdcc (unit tests PASS by B-RV-6, waiting B-QC qc lines) · kit-hud-slot2 77e9d327 (HOLD, new sha) · lc51-b fefe36c9 (FAIL 1, waiting fix) · coop-thin-g-relive-r1 ede1a484 (not RV READY).

## REVIEW 1 — review/kit-ton-zero 72d7beac (keeper B-KIT-ROWS-8, K-TON-ZERO + KTR-BOOT; on LIVE b8f2bd02) → my merge on LIVE 2f27bb49 = **review/kit-ton-zero-rv7 1db3997c06** (only index.html / sw.js conflicted → rebuilt by build_site.sh)
KIT CHECK: reuses kaRows (j63, the ONE row writer) · kitTonRow «Tốn: không» (KK56) · kitParse → pbtn; no new part. KIT.md §13.16 line added.
| check (Fold 755x1000 + iPad 1180x820) | LIVE 2f27bb49 | branch 1db3997c |
|---|---|---|
| kit-ton-zero (A 37 kaRows cases ×2, C Tốn sweep) | FAIL 36 | PASS 0 |
| kit-ton-row (16 checks incl. new z0, KTR-BOOT harness) | FAIL 2/16 (only the new z0 check; old checks pass on LIVE with the new boot) | PASS 16 |
| pbtn path (j15 «Về tẩm cung» `tốn: 0 khắc đi đường`) my probe | «Tốn 0 khắc đi đường», «0 khắc·Bạc 5», «Sức 0» | «Tốn không», «Bạc 5», «Tốn không»; real «3 khắc đi đường» kept |
| kit-tier-rows | — | ALL PASS (T1..T8 0, 151/153 rows) |
| kit-std-scan REPORT_ONLY | FAIL 16 (2 rules) | FAIL 16 (2 rules), identical lines |
| quickcheck | — | asked B-QC (queued after nw-pron / court-odds / flip-back-words) |
Laws: 3 (a zero price is no price; empty Tốn reads «không»; real prices + «0 đến 1 khắc» range kept) · 4 (filter only, no number typed) · 9 (inside the kit writer) · 11 (one writer = every option card / act card / plaque / pbtn; sweep C + pbtn probe).
### VERDICT: PASS (unit) — LAND READY review/kit-ton-zero-rv7 1db3997c06 when B-QC's quickcheck is green.
Note (FOREMAN B c4 00:13Z asked): «Tốn không» on the pbtn after a zero price = the ruled wording — OD canon (OD L2608, law 14 overwrite of 06:50Z (E)): «KEEP ALL result/gain/cost rows everywhere — «Tốn: không», «Được: không» …» → no flag.

## REVIEW 2 — review/kit-nw-pron 026c1a8a (keeper, K-NW-PRON; on LIVE 265b8b62) — unit tests by B-RV-6 (kit-nw-pron LIVE FAIL 213 → PASS 591; .knw overflow 0 / 97 Fold+iPad)
KIT CHECK: reuses kNwMk (kit name-word marks); no new part.
B-QC quickcheck vs LIVE 541d6edc: perf PASS (render 335/329, tab 587/586, buổi 2369/2229, tasks>200 59/66, worst 3054/4129 ms; open 2670 ms; old save ok; 0 page errors). Core gates FAIL = identical on LIVE alone (G2 night card; kit-std-scan X06/X08/X22 — B-QC ran LIVE 541d6edc alone: X22 «Tốn» glued pre-existing) → not this unit.
### VERDICT: ★ PASS — LAND READY review/kit-nw-pron 026c1a8a (LB-1 restacks on LIVE 2f27bb49; MAIN 218 wants it in the LB-1 stack for E2 n1-rival).

## REVIEW 3 — review/kit-hud-slot2 140e5300 (keeper B-KIT-ROWS-9, K-HUD-SLOT2 r2; FF of LIVE 2f27bb49)
KIT CHECK: reuses kitStatCell kst-chip · oddsChip · KIT_HUD_SLOT samples; new registry kitHudSlotAdd = KIT §32.1s2 (keeper part).
Fixes checked: (a) MAIN 23:55Z nit — kitHudSlotV trims trailing «·» of EVERY kitHudSlot value (whole group), odds chip after a plain gap; (b) FOREMAN D one-core — §32.1s2 sample reads wordings from the slot samples() / KIT_HUD_SLOT.samples (no typed «tuần»).
| check (Fold 755x1000 + iPad 1180x820) | result |
|---|---|
| build reproducible (build_site.sh) | yes — only window.CTM_BI line differs |
| kit-hud-slot2 | ALL PASS (dot false all cases; Fold = #hud-slots line, iPad = mood row; bar ≥ barMin 64; hit 44) |
| kit-hud-slot (Sắc phong slot) | ALL PASS |
| one-core-guard | PASS (fails 0) |
| shots looked (fold-viec0, ipadAir-viec3) | «Việc tháng Xin ân cho phụ thân · 2 tuần [odds bar] Có cơ» — no dangling «·», readable, own line under mood (Fold) / in mood row (iPad) |
| quickcheck --runs 5 (my box) vs LIVE 2f27bb49 | QUICKCHECK PASS · CORE GATES PASS (hooks 18) · old save ok · render 304/300, tab 546/572, buổi 2132/2488, tasks>200 38/37 |
Laws: 4 (no typed number/word; one-core PASS) · 7 (odds in words via oddsChip) · 9 (kit slot registry) · 11 (every slot value trimmed) · 12 (both devices). LOOK GATE = MAIN-approved (OD 30/11 ~21:15Z).
### VERDICT: ★ PASS — LAND READY review/kit-hud-slot2 140e5300 (FF of LIVE 2f27bb49). FOREMAN D's story-spine-b re-merges it.

## REVIEW 4 — review/kit-hint-kem-title dce6c2d0 (keeper B-KIT-ROWS-9; TESTS ONLY on LIVE 2f27bb49: kit-hint-kem + door-row-hint)
KIT CHECK: no game code; the tests now read the KIT row rule «rank title + name» (kitName .kti) and law 3 «thiện cảm +» as a real gain.
| check (new test files run against LIVE da09b0f4 build) | old test | new test |
|---|---|---|
| kit-hint-kem Fold | FAIL 4/726 (all = Kèm keeps the first-mention rank title «Cung nữ thân tín tam đẳng X», hint names her bare) | ALL OK 316/316 |
| kit-hint-kem iPad | — | ALL OK 391/391 |
| door-row-hint | BAD Tặng quà «thiện cảm +/++» ×9 (base «không được mất gì») | bad 0 / 7167 rows |
| door-row-hint MUTANT=reg (new test) | — | still BAD (catches «nàng quý ta −−» as gain) → no blind spot |
| kit-hint-kem KMUT=1 | — | keeper: still FAIL 348/381 |
Laws: 3 (a «thiện cảm +» gift is a real gain; only + marks, − stays a loss) · 9 (KIT row rule kept, test follows the kit, no code change) · 11 (every door on a named person).
### VERDICT: ★ PASS — LAND READY review/kit-hint-kem-title dce6c2d0 (tests only; no quickcheck needed — build unchanged).

## REVIEW 5 — review/kit-fx-stub bb4be264 (keeper B-KIT-ROWS-9, K-FX-STUB jfx; on LIVE 2f27bb49)
KIT CHECK: inside the kit fx part (KIT §68 jfx); no new part. Whole group: every addChild of a kfSp result in jfx already guards v.max (weather sparks, layer roots); kfFall was the one without → now same guard; letter() skips the stand-in (stub flag).
| check | result |
|---|---|
| kit-fx-stub (26 spawners × textures off/on, Fold + iPad) | ALL PASS (stand-ins in Pixi tree 0, throws 0, page errors 0) |
| kit-fx-stub MUT=1 (old guard) | FAIL 2 (stand-ins 6, throws 6) → the test catches the fault |
| quickcheck | asked B-QC (game code changed) |
### VERDICT: PASS (unit) — LAND READY when B-QC's qc is green.

## REVIEW 6 — review/kit-court-odds de742fc2 (keeper, K-PP-ODDS; was on LIVE 265b8b62) → my merges onto LIVE = **review/kit-court-odds-rv7 91a1a0b810** (on LIVE 46c4d082; only index.html / sw.js conflicted → rebuilt)
Unit by B-RV-6 (kit-std branch PASS; court «Tìm gặp» odds bar + word Fold + iPad looked). B-QC qc on de742fc2 perf +22–26 % = base effect (no perf-recalc-2) → re-measured on LIVE merges.
| check | LIVE | branch merged |
|---|---|---|
| kit-std-scan full (both devices) | FAIL 16 (X06 12 court bare odds + X08 4) | PASS 0 (on 2f27bb49 merge) |
| quickcheck --runs 7 vs LIVE 46c4d082 (my box) | — | perf PASS: render 317/296, tab 505/536, buổi 2279/2079 (one 5008 outlier run), tasks>200 35/32; old save ok; open 2488 ms |
| core gate G4 coop-one-world | PASS ×2 seeds | qc FAIL once (seed 7 «merge differs from the host») → re-run alone 5/5 PASS (seeds 7 ×4, 3) = flake, not this unit |
### VERDICT: ★ PASS — LAND READY review/kit-court-odds-rv7 91a1a0b810 (FF of LIVE 46c4d082).

## REVIEW 7 — review/kit-fx-stub bb4be264 qc line (B-QC, vs LIVE 46c4d082): perf PASS (render 308/290, tab 574/525, buổi 2318/2061, worst 2207/2199; old save ok; 0 page errors); core-gate fails = LIVE families (G2 night card, button-crawl selx 1st-tap lift, kit-std court X06/X08 + iPad hand X05) — no new family.
### VERDICT: ★ PASS — LAND READY review/kit-fx-stub bb4be264 (on LIVE 2f27bb49; lander restacks).

## REVIEW 8 — review/kit-hint-road 2d39a6c0 (keeper B-KIT-ROWS-10, K-HINT-ROAD jk2b; FOREMAN D d-chain-r2 land blocker) → my merge on LIVE 482f9c25 = **review/kit-hint-road-rv7 cb3e94b406** (only built files conflicted)
KIT CHECK: inside the kit hint writer (jk2b kitHintPhrase); KIT_HINT_ROAD guard before keyword / name / deadly rows; no new part.
| check | LIVE | branch |
|---|---|---|
| kit-hint-road (every M70 route × 3 waits × lv 0/1/2 = 1179) | FAIL 846 («Bày mưu mua thạch tín …» → «Thân thể −») | PASS 0 |
| kit-hint-road KMUT=1 | — | FAIL 846 (no blind spot) |
| kit-tier-rows / one-core-guard | — | ALL PASS / PASS |
| build reproducible | — | yes (only CTM_BI) |
| quickcheck x5 on 2d39a6c0 vs LIVE 482f9c25 | — | CORE GATES PASS; perf FAIL on worst task only (4010/2016, one run) |
| perf re-measure x7, merged sha vs LIVE 482f9c25 | — | PASS: render 302/318, tab 541/490, buổi 2008/2368, tasks>200 45/53, worst 3588/3689 (LIVE itself 3.4–4.1 s in 5 of 7 runs → worst-task = box noise) |
Laws: 3 (the plot road keeps its words before = after; never read as her stat / death) · 4 · 9 · 11 (every route of every plot method).
### VERDICT: ★ PASS — LAND READY review/kit-hint-road-rv7 cb3e94b406 (FF of LIVE 482f9c25). FOREMAN D: d-chain-r2 may take it.

## REVIEW 9 — kit-look-x2 38718450 perf re-check (LB-1 finding: LIVE 482f9c25 + look-x2 only → tasks>200 44/25, worst 3451/2018)
Probe = LIVE 482f9c25 + look-x2 (jkpcard «.pc .kpc-host{position:relative;z-index:1}»; test file = LIVE side) = local 375b64f3da (not pushed). quickcheck.js perf --runs 7 vs LIVE 482f9c25, my box:
| runs (buổi ms, worst task ms, tasks>200, recalcN, layoutN) | |
|---|---|
| new | (1799,2092,30,111,54) (4046,4039,65,271,123) (2086,2014,31,109,54) (2382,7033,49,242,91) (2323,2647,38,113,57) (1867,5477,53,214,81) (2064,1968,28,80,42) |
| LIVE | (2674,2202,35,109,55) (2247,3474,49,171,88) (1960,2164,32,109,53) (2633,1922,35,110,52) (2123,2373,37,130,68) (2424,2403,37,121,57) (2336,2115,39,161,58) |
Medians pass (render 301/320, tab 536/553, buổi 2086/2247, tasks>200 38/37) BUT 3 of 7 new runs show style recalcs 214–271 (LIVE max 171) with worst task 4.0–7.0 s; LIVE 0 of 7. With LB-1's 44/25 that is two boxes showing a heavier tail → likely a real cost when person cards are on screen (a stacking context per .pc host).
### VERDICT: HOLD (was LAND READY by B-RV-6) — back to keeper B-KIT-ROWS-11: targeted bench (open/scroll a person card POP + PANEL N times, recalc/layout time with vs without the rule) and, if the cost is real, a cheaper rule for the same law-10 fix (e.g. only while the card is scrolled, or z-index on the sticky header .kpstick instead of a new context per host); then kit-pop-scroll + look-family + perf again.

## REVIEW 10 — lc51-b re-review b559d43b (after B-RV-6 FAIL 1; keeper rounds 4–5: restack on lb1-7-union c19d41e5 + LIVE da09b0f4, kit-act-card test fix, 2 jkpick union faults: fonts.ready loop + makeWay row-by-row)
KIT CHECK: reuses kitFocus faceHTML / kitFaceOf, kitActCore, kitHandLay / BigPlace / BigFit, makeWay + ✓, kitTalk, kitPlaqueOf, kitPickOrder; no new part.
| check (my box, Fold 755x1000 + iPad 1180x820) | result |
|---|---|
| FAIL 1 (Fold «Tố giác» full charge lifted face spill) | FIXED — shot looked: name, odds «Có cơ», Tốn / Được / Mất / Chứng cứ 4/4 · Nhân chứng 1/1 all inside the lifted box, below the rail; ✓ under it; «Tố xa xỉ» moved down, not covered. iPad same case inside |
| accuse-plaque Fold / iPad | exit 0 / exit 0 (with the new whole-face check) |
| kit-lift-scan (whole-face check added) | PASS (176 lifts) · KMUT=1 FAIL 32 |
| kit-no-overlap | ALL PASS |
| kit-std-scan full ×2 | 16 = court X06/X08 (fixed by court-odds) ; 2nd run also X01 kdup grey + X14 kpsubj on the random iPad result scene — lc51-b diff vs LIVE touches neither class (LIVE families, scene reached rarely) ; X02 on B-QC = LIVE scanner lacks the §101 FLIP exemption (keeper B-KIT-ROWS-10) |
| quickcheck B-QC x5 / x8 vs LIVE 482f9c25 | buổi 3771/1908 → re-run 2842/2301 (LIVE had 5–6 s runs too); core gates = LIVE families |
| perf keeper B-KIT-ROWS-11, 8+8 interleaved, idle box | PASS: render 341/310, tab 498/504, buổi 2147/2346, tasks>200 31/38, worst 2244/2556; no slow mode |
Laws: 10 (lifted face never cut, never above the rail; rows make way) · 3 (result visible before the tap) · 11 (whole lift group + scan check) · 12 (both devices, looked).
### VERDICT: ★ PASS — LAND READY review/lc51-b b559d43b. It carries the talk chain (lb1-7-union) → it lands after / with the talk chain's LOOK GATE (MAIN).
REVIEW 9 follow-up (01/12 ~05:20Z): keeper B-KIT-ROWS-11 targeted bench (LIVE 482f9c25 build, iPad CPU ×4, rule ON/OFF ABBA 6+6; 6 person-card POPs + 1 PANEL, each scrolled 0→end→0, one nextBuoi; CDP medians ON/OFF): recalc count 1140/1140, recalc ms 2650/2583, layout count 618/618, layout ms 869/841, long tasks>200 15/14, worst 2068/1904 → the rule adds no recalc / layout; deltas inside OFF-round noise (2378–2897). LIVE alone shows recalcN 169–219 single runs on the keeper's box too → my 3/7 tail = noise.
### VERDICT (replaces HOLD): ★ PASS — LAND READY kit-look-x2 38718450 again (B-RV-6 REVIEW 4 stands; no code change).

## REVIEW 11 — kit-ton-zero qc (REVIEW 1 unit PASS) → re-merged on LIVE 482f9c25 = **review/kit-ton-zero-rv7 11329e959b**
B-QC qc on 1db3997c06 vs LIVE da09b0f4: FAIL on worst task only (4370/2549, one run), medians = LIVE; gates = LIVE families. My perf x7 on 11329e959b vs LIVE 482f9c25: QUICKCHECK PASS · render 332/316, tab 531/491, buổi 2275/2151, tasks>200 35/34, worst 2398/2269 (LIVE had a 6047 ms / recalc 434 run itself).
### VERDICT: ★ PASS — LAND READY review/kit-ton-zero-rv7 11329e959b (FF of LIVE 482f9c25).

## REVIEW 12 — review/kit-know-who 4a9bd92f (keeper B-KIT-ROWS-11, K-KNOW-WHO jk2b KIT_HINT_KNOW; FOREMAN E2 request from RV-E2-36; on LIVE 482f9c25)
KIT CHECK: inside the kit hint writer (KIT_HINT_KNOW, one regex); no new part.
| check | LIVE 482f9c25 | branch |
|---|---|---|
| kit-know-who (20 third-person knowing pieces + real pregAnnRoad act «kèm:» / event «mất:» rows, kitHint lv 0–2) | FAIL 3 | PASS 0 · MUTATE=1 FAIL 3 |
| my kitHint probe lv0/1/2: «kèm: kẻ ác biết ngươi có thai» | lv0 «nhưng Có thai −» | «nhưng kẻ ác biết ngươi có thai» (all levels) |
| same probe, regression cases: «Hoàng hậu biết chuyện -2», «…, Danh -2», «Lan Nhi hay tin, thiện cảm -3», «có người dò ra nguồn quà · thành: Danh +2», «nàng biết ơn ngươi» | — | identical to LIVE (marks kept: thiện cảm −, Danh −/−−; ASCII «-2» not swallowed; «biết ơn» not taken) |
| build reproducible | — | yes |
| shots iPad + Fold, hand-made «Báo tin có thai» option card | — | = LIVE pixel-for-pixel on that card (Tốn 1 khắc · Thành Sủng ++ · kẻ ác biết ta có thai · Bại) |
Note (not this unit, LIVE identical): on a HAND-MADE option «thành: Sủng +2 · kèm: kẻ ác biết ngươi có thai» the face prints the Kèm piece inside the green Thành row. Could be my harness (keeper lesson r10: hand-made options mislead) → ticket to keeper: check on a real pregAnnRoad card whether a Kèm downside ever shows green in Thành (law 3: a downside never reads as a gain).
### VERDICT: PASS (unit) — LAND READY when B-QC's quickcheck is green.

## REVIEW 13 — review/kit-named-rel 88bb5afc (keeper B-KIT-ROWS-11, K-NAMED-REL-MARK jk2b; FOREMAN D RV-D-13)
### VERDICT: FAIL 1 (law 11 / priority rule #1 — collision, not the logic) → keeper
1. It collides with KIT READY review/kit-flip-back-words 3e0afdcc (K-REL-TOK, same keeper line): SAME test file name dev/test/kit-named-rel.js holding a different test, and both rewrite the same kitNamedW line / KIT_NAMED_ST area of jk2b for the same family (amounts in named / relation clauses → marks; the sign of her liking). Make ONE unit on LIVE: both jk2b fixes unioned, one test file covering both (flip A/B/C/D + 8 kinds × 6 forms × lv 0–2 + sign), then one KIT READY sha; flip-back-words-rv7 is retired by it.

## REVIEW 14 — review/kit-label-net fa96c91b (keeper B-KIT-ROWS-11, K-LABEL-NET jstatfx; FOREMAN D EV-POP-CLAMP; on LIVE 482f9c25)
KIT CHECK: inside the kit stat-fx part (kitStatFx KSF); no new part.
| check | result |
|---|---|
| build reproducible | yes |
| kit-label-net (7 top-bar stats × 3 step pairs + keep cases) | PASS 51 · MUTATE=1 FAIL 21 of 51 |
| stat-fx.js (file:// — it wants http; serving was not allowed on my box) | LIVE FAIL 4 devices / branch FAIL 3 → no regression, harness-limited; qc will cover |
Laws: 3 (the result card's net label never doubles a change already flown: −12 reads −12, not −24) · 11 (every top-bar stat, card + apply paths).
### VERDICT: PASS (unit) — LAND READY when B-QC's quickcheck is green.
REVIEW 12 r2 (01/12 ~06:55Z): keeper confirmed my ticket REAL on the real j2 «Báo tin có thai» act (kaSent read «có thai» good → Kèm moved to green Thành) → review/kit-know-who ebf7f5cb (supersedes 4a9bd92f): KIT_HINT_WHO split out of KIT_HINT_KNOW; j63 kaRows kèm: a third-person-learns piece never «g»/«n» → stays on the red Kèm row. My runs: build reproducible; kit-know-who PASS (20 pieces own words; act cards with the piece in Thành 0 of 3; «Báo tin có thai» act → «Kèm mọi phi tần ghen ++ · kẻ ác biết ngươi có thai …») · MUTATE FAIL 6 · kit-tier-rows ALL PASS · one-core PASS. Checked the 20 family pieces in dev/build: the kaRows rule touches only «kèm:» lines; the good ones («nàng biết đồ của mình ở đâu», «có khi biết món đồ ở đâu») live on «thành:» → unchanged. VERDICT: PASS (unit) ebf7f5cb — LAND READY when B-QC's qc is green.

## REVIEW 15 — review/kit-rel-tok-u 3ae2e09f (keeper B-KIT-ROWS-11; ONE unit replacing kit-flip-back-words 3e0afdcc + kit-named-rel 88bb5afc; on LIVE 63dbf936)
KIT CHECK: inside the kit hint writer (jk2b K-REL-TOK KIT_REL_ME + kitNamedW signed-amount marks; K-NAMED-REL-MARK r2 = a named stat moving 0 → piece goes); no new part. Keeper dropped its own KIT_NAMED_ST/kitNamedSign change (K-REL-TOK's stat path already signs + marks).
| check (file:// root build) | LIVE 63dbf936 | unit |
|---|---|---|
| kit-named-rel Fold (flip A/B/C/D unchanged + new E: 8 named kinds × 6 forms × lv 0–2 + sign) | FAIL (A 16 · C 273 · E 48/48 · D 1) | PASS (all 0) |
| kit-named-rel iPad | FAIL (A 16 · C 222 · E 48/48 · D 1) | PASS (all 0) |
| kit-tier-rows / one-core-guard | — | ALL PASS / PASS |
| merge with kit-know-who ebf7f5cb (also jk2b) | — | sources merge clean (only built files) |
Laws: 3 (her liking going down never under «Được»; a 0 move is no result) · 7 (marks, never number words «-ba» / «+bốn mươi») · 11 (one test, both families) · priority #1 (one unit, the old two retired).
### VERDICT: PASS (unit) — LAND READY when qc is green. RETIRED: kit-flip-back-words 3e0afdcc / review/kit-flip-back-words-rv7 and kit-named-rel 88bb5afc (do not stack them).

## REVIEW 16 — review/qc-fetch-depth bd2017016c (B-QC-2; tools/test only, on LIVE 0a9925ca): every --deepen in dev/test + dev/tools → bounded --depth under the fetch lock (disk law: sparse, --depth, flock)
Checked: rt-serve-build.sh --deepen=300 → --depth=60 · golive.sh --deepen=200 → flock $LOCK (defined L14) + --depth=60 explicit refspec · rollback.sh --deepen=500 → --depth=100 (LOCK defined L32) · tier.js message. No game code; no build change.
Note (not blocking): rollback to a build more than 100 commits behind main now needs a manual fetch of that sha — say so in the rollback usage line when next touched.
### VERDICT: ★ PASS — LAND READY review/qc-fetch-depth bd2017016c (tools only; no quickcheck needed).

## REVIEW 17 (in progress at handover) — combined qc probe review/b-rv7-kr-probe 95734d3a4d = LIVE 0a9925ca + kit-know-who ebf7f5cb + kit-rel-tok-u 3ae2e09f (sources merge clean)
quickcheck.sh --runs 5 vs LIVE 0a9925ca (my box): CORE GATES PASS (hooks 18; BUTTON CRAWL PASS 0 faults → B-QC's «vacuous home» on ebf7f5cb = its disk-full artifact). Perf FAIL only on «day life longTasks200 73 > ceiling 72» (one run) with 2 slow buổi runs (4251/4103) — the same bimodal pattern seen on LIVE-level branches all day. Re-measure quickcheck.js --runs 7 started 07:15Z (log /tmp/claude-0/rv7/qc-kr2.log, may be lost). If medians ≈ LIVE → ★ PASS both units (each on its own sha).

## HANDOVER (B-RV-7 rolls at ctx ~39 %, START ~3 %; depth 5) — for B-RV-8 (Foreman B opens it)
DONE today (all in this file + STATUS): ★ PASS → LB-1: kit-ton-zero-rv7 11329e959b · kit-nw-pron 026c1a8a · kit-hud-slot2 140e5300 · kit-hint-kem-title dce6c2d0 · kit-fx-stub bb4be264 · kit-court-odds-rv7 91a1a0b810 · kit-hint-road-rv7 cb3e94b406 · lc51-b b559d43b (carries talk chain → lands with its LOOK GATE) · kit-look-x2 38718450 (HOLD lifted by keeper ABBA bench) · qc-fetch-depth bd2017016c. RETIRED: kit-flip-back-words 3e0afdcc / -rv7, kit-named-rel 88bb5afc (→ kit-rel-tok-u).
OPEN:
1. kit-know-who ebf7f5cb (REVIEW 12 r2) + kit-rel-tok-u 3ae2e09f (REVIEW 15): units PASS; qc = REVIEW 17 above. If the x7 re-measure is lost, rerun `node dev/tools/quickcheck.js <probe root> <LIVE index.html> --runs 7` on the probe (or each unit) → verdict LAND READY on the unit shas (LB-1 restacks).
2. kit-label-net fa96c91b (REVIEW 14): unit PASS; qc + stat-fx.js over http at B-QC-2 session_01N1tNP3Akt2AHg7RWJR2h8J (after LB-1's lb1-15) → verdict when its line comes.
3. coop relive review/coop-thin-g-relive-r1 (B-COOP-THING-5 session_01N1tNP4DBGNM4iKmN5snkeC): not RV READY yet.
4. Any new keeper KIT READY: keeper = B-KIT-ROWS-12 session_01N1tNP2d8cQHzEkwPNfTBRq; kit worker B-KIT-HINT session_01N1tNP2yZweNTuavfvgcXMF (K-HINT-CUT + K-TON-REL coming).
LESSONS (save time): (a) a branch on an older LIVE vs current LIVE = base effect in perf → merge on current LIVE first, then measure; (b) worst-task and single «day life 73>72» are noise on every box (LIVE itself hits 3.4–6 s); judge by medians + tasks>200, and re-run x7; (c) B-QC kit-std X02 on hand cards = LIVE scanner lacks the §101 FLIP exemption; X01 kdup / X14 kpsubj = LIVE families on the rare result scene; (d) my box cannot start an http server by hand (denied) — tests needing http run only inside quickcheck.sh/coregates.sh, or ask B-QC-2; (e) kit-hud-slot2 test arg 2 = OUT dir, not URL; kit-know-who / kit-hint-road / kit-lift-scan need the built dev/index.html (run build_site.sh first, then `git checkout index.html sw.js`); (f) container restarts kill background runs — re-create.
Worktrees (may be gone): /home/user/wt/rv7-* ; probe branch review/b-rv7-kr-probe (delete after verdict).
Takeover prompt must copy verbatim the ROLLOVER / LINEAGE / SLEEP lines of this seat's brief.

## REVIEW 17 RESULT (01/12 ~07:55Z) — probe 95734d3a4d (LIVE 0a9925ca + kit-know-who ebf7f5cb + kit-rel-tok-u 3ae2e09f)
quickcheck.js --runs 7 vs LIVE 0a9925ca: medians new/LIVE render 305/323, tab 586/567, buổi 2361/2660, tasks>200 57/69 (new better). «day life 84 > 72» crossed by one new run AND by LIVE itself (87, 78) → box noise. Core gates PASS (earlier run, hooks 18, button crawl 0 faults).
### VERDICT: ★ PASS — LAND READY review/kit-know-who ebf7f5cb and review/kit-rel-tok-u 3ae2e09f (each on LIVE 63dbf936; sources merge clean together). Probe branch review/b-rv7-kr-probe can be deleted.
Handed to B-RV-8 session_01N1tNP3fNqDhWu1Raxf9grt: kit-label-net fa96c91b (qc at B-QC-2), K-FLIP-MOVE review/kit-flip-move 965bcd6f (keeper B-KIT-ROWS-12, KIT READY 07:45Z), coop relive.
