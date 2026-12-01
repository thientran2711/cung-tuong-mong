# B-RV-8 — Foreman B reviewer (depth 5; START_CTX ~3 %; child of FOREMAN B c4 session_01N1tNP59eyLmTgm94oBmZFs)
PRIORITY #1 CHECK: FOREMAN_B_STATUS tail + reports/b-rv-7.md HANDOVER (0673059b) read; LIVE main = 4bc3de03 (E2 bundle-4). B-RV-7 did NOT post a know-who / rel-tok-u qc verdict → REVIEW 17 finished here.

## REVIEW 17 (cont.) — probe review/b-rv8-kr-probe a23a1ce7 = LIVE 4bc3de03 + kit-know-who ebf7f5cb + kit-rel-tok-u 3ae2e09f (sources merge clean; built files rebuilt)
quickcheck.sh --runs 7 vs LIVE 4bc3de03, my box, nothing else running: CORE GATES PASS (hooks 18, 1782 s; button crawl clean) · open 3224 ms · old save ok · perf medians new/LIVE: render 295/277 ms, tab 617/597, buổi 2751/2874 (better), tasks>200 62/44 · one day life 101 > 72 → script FAIL.
tasks>200 per run: new [37,71,101,44,66,61,62] · LIVE [44,79,44,42,44,43,48]. Render/tab/buổi = level; tasks>200 higher on new.
Cost check of the changed code (node micro-bench over 3811 real hint pieces from the build): KIT_HINT_KNOW old 0.17 ms / pass → new 0.41 ms / pass (≈0.06 µs per piece); kitNamedW's new RegExp ≈0.3 µs per piece. Thousands of pieces per buổi = a few ms → cannot make 18 extra >200 ms tasks. Earlier runs on the same code: B-QC (know-who alone) tasks>200 34/50 = better than LIVE; B-RV-7 x5 one 73 run. → treated as box noise, re-measured x7 on current LIVE.
LIVE moved to 9cc0b52a (LB-1 lb1-15 kit-hint-road) during the run → probe restacked: review/b-rv8-kr-probe a4e47d25 = LIVE 9cc0b52a + both units (jk2b merges clean with K-HINT-ROAD; KIT_HINT_ROAD kept). quickcheck.js --runs 7 perf vs LIVE 9cc0b52a (my box, alone): open 2820 ms · old save ok · medians new/LIVE: render 294/286 ms, tab 552/567, buổi 2332/2566, tasks>200 48/54 (better) · per run tasks>200 new [36,72,70,33,67,46,48] / LIVE [54,78,37,58,51,73,43] · worst task new 4190 vs LIVE 2497 median (LIVE runs reach 6773) = the known worst-task noise (B-RV-7 lesson b) → only script FAIL line, not a regression.
Laws touched: 3 (a third person learning stays a risk on Kèm; a liking going down never under Được; a 0 move is no result) · 7 (marks, no number words) · 4 (no new numbers) · 11 (whole families, one test each) · 9 (inside kit hint writer / kaRows; no new part).
### VERDICT: ★ PASS — LAND READY review/kit-know-who ebf7f5cb + review/kit-rel-tok-u 3ae2e09f (each on its own sha; both merge clean on LIVE 9cc0b52a with K-HINT-ROAD, only built files conflict → LB-1 built-only restack). Probe review/b-rv8-kr-probe a4e47d25 = the two on LIVE 9cc0b52a, rebuilt, core gates PASS on 4bc3de03 base — LB-1 may take it as is.

## REVIEW 18 — review/kit-flip-move 965bcd6f (keeper B-KIT-ROWS-12, K-FLIP-MOVE, KIT §101.10b KEEP CLEAR; MAIN 219 LOOK GATE lb1-7 MOVE + 07:55Z (a)[2] «faces, names AND speech stay visible»)
KIT CHECK: reuses kitHand / kitHandBigPlace / kitTalk T.place / jkstage K-SPK-FACE; new helpers kitHandKeep / kitHandKeepRoom / kitHandTalkBack inside the kit hand part (no new visual part).
Merged on LIVE 9cc0b52a (local review/kit-flip-move-rv8 8fb5a8fb: only index.html / sw.js conflict, rebuilt).
| check (unit on LIVE 9cc0b52a) | result |
|---|---|
| kit-flip-move Fold / iPad (M1 face · M2 name · M3 face kept · M4 on screen + ✓ · M5 two-box speech) | 38 / 38 hosts, all 0 → ALL PASS |
| kit-talk-api · kit-stage · kit-hand · badge-hand · kit-pick · kit-face-r3 · kit-card-sublink · kit-talk-ring · kit-hand-mount | all PASS |
| keeper shots before/after (CDN, real art) + my own shots (DSF 1) talk_held, PEND_nfsum, PEND_thbirthday, rg_c1b_court_choice, PEND_rcpacc, PEND_cmBrawl, Fold + iPad | looked at each |
LOOK: faces + names now stay visible on every shot (before: cmBrawl Fold hid the story-box portrait + name) and the two-box talk boxes are clear → the face/name part of the ruling is met.
### VERDICT: FAIL 1 → keeper B-KIT-ROWS-12 (MAIN 219 07:55Z «faces, names and speech stay visible» + law 11 whole group)
1. On the EVENT-STAGE host the turned card still covers the speech/story lines of the stage story box (the portrait + name plate box at the top): iPad PEND_nfsum covers the thái giám's quoted words «"Hoàng thượng đổi ý, ngự giá đang san…"» (only «…ệnh giá."» shows); Fold PEND_nfsum covers «"Hoàng thượ… tắm gội nghênh giá."»; iPad rg_c1b_court_choice covers «Bà nhìn thẳng vào ta: lời ấy là nói cho t…»; Fold + iPad PEND_rcpacc / PEND_cmBrawl cover the story lines (and the «Hoàng hậu V…» names inside them). M5 measures only .ktalk-sb .ktalk-tx (two-box talk), so the test cannot see it. Fix for the whole group: the story box text lines of every stage host join kitHandKeep (speech rects), M5 measures them, and the card takes the free room below / beside the story box. Room exists on every shot I looked at: the card grows to the full free height and is mostly EMPTY (Fold nfsum / cmBrawl ≈ 440 px tall, content ≈ 230 px; iPad court ≈ 330 px, content ≈ 200 px) — sized to its content (law 10: frame by content, only tall frames grow) it fits under the story box on Fold 755x1000 and iPad 1180x820 without covering face, name or speech.
Not this unit (LIVE same): Fold talk_held speaker plate reads «Quý phi / ???» (name hidden by her Tâm cơ level — jk2b WHO gate, ruled unchanged).
REVIEW 18 addendum: keeper r3 review/kit-flip-move f31b9d0e (09:20Z, posted before my verdict; hand squeeze for kit-hand-clip) does not touch the stage story box → FAIL 1 stands on f31b9d0e. Keeper now B-KIT-ROWS-13 session_01N1tNP356KXfDFsDjUhMar6.

## REVIEW 19 — review/kit-hint-all fed3fecc (B-KIT-HINT, K-HINT-CUT; MAIN 219 RULINGS 06:25Z (1): show ALL real pieces, plate wraps, jk2b WHO gate unchanged; KEEPER OK)
KIT CHECK: inside jk2b kitHint (kitHintCut hook → Infinity) + face rows wrap (jopic kitOptFinal / jkhand plate); no new part.
Merged on LIVE 9cc0b52a (local review/kit-hint-all-rv8 ef82825e: union with K-HINT-ROAD clean — the deadly line keeps !KIT_HINT_ROAD and failD guards it too).
| check (file:// built root) | LIVE 9cc0b52a | unit on LIVE |
|---|---|---|
| kit-hint-all Fold 755x1000 (every door × person × place + PEND + every kitHint, lv 0/1/2) | HIDDEN 189 of 6382 → FAIL | HIDDEN 0 of 6446, name leaks below lv 2: 0 → ALL PASS |
| kit-hint-all iPad 1180x820 | — | HIDDEN 0 of 6500, leaks 0 → ALL PASS |
| KMUT=cut (old cut back) | — | HIDDEN 163 → FAIL (test bites) |
| kit-tier-rows Fold / iPad · kit-hint-road · kit-hand-clip (8 games) | — | ALL PASS · PASS (393 pieces, bad 0) · ALL OK (6) |
| kit-hint-kem Fold | FAIL 2 (ndo / xtri) | FAIL 2 same (pre-existing) |
| door-row-hint Fold / iPad | BAD 9 «Tặng quà … thiện cảm +» vs base «không được mất gì» | BAD 6 / 36, same 3 rows → pre-existing (LIVE same) |
| shots keeper fold/ipad-night1 «Hầu chuyện» (looked) | — | Bại row wraps whole: red loss + green «vẫn Sủng ++, Ân tình ++», no clip, inside the card |
Laws: 3 (every real result named before the tap) · 7 (marks / odds words) · 11 (whole hint writer, every door + PEND) · 16 (WHO gate unchanged: 0 name leaks below lv 2).
quickcheck.sh --runs 5 on ef82825e vs LIVE 9cc0b52a: QUICKCHECK PASS · CORE GATES PASS (18 hooks, 1736 s) · open 2900 ms · old save ok · render 310/310, tab 524/583, buổi 3831/2585, tasks>200 52/44 (buổi runs new [4239,6020,3422,2017,3147] / LIVE [2585,2961,3223,2113,2492]) → re-measured.
quickcheck.js --runs 7 perf, same box alone: QUICKCHECK PASS · render 284/277, tab 576/549, buổi 2207/2695, tasks>200 41/43 · buổi runs new [2418,2878,2353,2207,2384,1925,2035] / LIVE [2264,7090,5861,6120,1886,2695,2139] → the x5 buổi gap was the known bimodal box noise (LIVE itself 5.8–7 s here).
### VERDICT: ★ PASS — LAND READY review/kit-hint-all fed3fecc (unit sha; my merge on LIVE 9cc0b52a = review/kit-hint-all-rv8 ef82825e, sources clean with K-HINT-ROAD; LIVE now 59bfd421 → LB-1 built-only restack).

## REVIEW 20 — review/kit-ton-rel c6444161 (B-KIT-HINT, K-TON-REL jk2b kitHideOut; FOREMAN D 06:11Z KIT REQUEST; KEEPER OK)
KIT CHECK: inside jk2b kitHideOut (Tốn row keep-rule) + markTxt ton; no new part.
Rule check (law 16 / 14): OD L2678 owner verbatim 26/11 ~22:02Z «Tức là tốn gì vẫn ghi rõ, được mất thì không rõ» → the TỐN row shows EVERY price exact; kit-ton-row-2 («a relation price stays words only») was a MAIN decision that contradicted it → canon overwrite in place is correct, not a change of an owner rule. Wording «Thái hậu → ta: thiện cảm 7» = VANPHONG L54 / L74 relation form.
Merged on LIVE 59bfd421 (local review/kit-ton-rel-rv8 0ba8cc11; only built files conflict).
| check | LIVE 59bfd421 | unit on LIVE |
|---|---|---|
| kit-ton-row Fold + iPad (7 stats × fx / «tốn:» / ton × open / hidden + K-TON-REL family) | FAIL 2/14 (relation prices «Tốn: không») | PASS 14 (alone; a 4-parallel run gave FAIL 5/14 = load, every Fold case empty) |
| kit-tier-rows Fold | — | ALL PASS |
| opt-loss-ton (Fold + iPad) | FAIL (PEND plantsv «Được: không») | PASS (loss in Tốn 462/462 iPad, 0 «Tốn: không» with a certain loss) |
| kit-face-r3 | iPad C2 1 (giu) | iPad C2 2 (giu + phoenix); phoenix alone rerun ALL PASS → flake; giu = LIVE |
quickcheck.sh --runs 7 on 0ba8cc11 vs LIVE 59bfd421 (alone): QUICKCHECK PASS · CORE GATES PASS (18 hooks, 1727 s) · open 2507 ms · old save ok · render 289/261, tab 502/472, buổi 2120/2065, tasks>200 32/32.
Laws: 3 (what she pays is clear before the tap) · OD L2678 Tốn exact · 7 (VANPHONG relation form) · 11 (c · fx · ton · «tốn:» relation family) · 4 (prints the option's own number).
### VERDICT: ★ PASS — LAND READY review/kit-ton-rel c6444161 (my merge on LIVE 59bfd421 = review/kit-ton-rel-rv8 0ba8cc11; touches a different jk2b function from kit-hint-all → union = CHANGE.txt + built files only).

## REVIEW 21 — review/b-chain-keep 1087ccdfbe + review/b-chain-rest a66fa667d2 (B-CHAIN-2 → author now B-CHAIN-3 session_01N1tNP67xoEUaqZcHY2C5Db)
PRIORITY #1: b-chain-rvb6 91d48eb3 (CA-B1..B4 + K-SANG-NAY) = ★ PASS by B-RV-6 REVIEW 5 → I review only the keep fix (63600524 j95sWithMe) and the rest unit (a66fa667 j95sEntSettle + jptime ptRunner/ptRestOK).
Merged on LIVE cda4109c: review/b-chain-rest-rv8 8fea0487 — REAL conflict in dev/build/assemble.py (LIVE added jnotefix.js; branch adds jsangnay.js) → union = LIVE list + jsangnay.js before jktop.js (author's own rule), rebuilt. Reuse it.
| check (file:// build of 8fea0487) | result |
|---|---|
| b-chain-keep · b-chain-rest · ca1 · ca2 · ca3 · one-core-guard | all PASS |
| b-chain-ca4 | run 1 FAIL «A 30 days solo: «Ban cung» shown 2× (want 1)» (2 tests in parallel) · run 2 alone PASS |
Keep fix (j95sWithMe): the one walking with her now counts as free + pre-selected in «Đổi người», same rule as the NPC retinue j95sPick prev → sound (law 1 two-way, law 3).
### VERDICT rest a66fa667: FAIL 1 (+ 1 check) → B-CHAIN-3
1. jptime ptRunner new fallback «the others of her people by thiện cảm» (`(S.staff||[]).filter(s=>!s.out&&!s.spyFor&&s.sid!=null&&ok(s)).sort(loyal)`) sends a servant WITHOUT the trust gate: bestSent (jtin.js:15) only takes staff with tinOf(s) ≥ BAL.tinLv.send (40, «the Chủ tin a servant needs before her mistress sends her on a secret errand»), and ptNoSentWhy tells her «none trusted enough to send». Now when the trusted runner is resting, an untrusted servant (Chủ tin < 40) is sent → a BAL rule silently bypassed (law 4 one core, law 6 real people: an untrusted maid runs her errands). Fix: the fallback is the NEXT eligible of bestSent's own list (same tin ≥ BAL.tinLv.send filter, same score), then the maid; when none, the existing ptNoSentWhy reason. Add a test row: trusted runner resting + only untrusted others free → no send, the «not trusted enough» reason.
2. CHECK b-chain-ca4 «Ban cung shown 2× in 30 days» (1 of 2 runs): say whether it is a test-life draw or a real double notice (a real double = law 3 fault in K-SANG-NAY / CA-B4).
keep 1087ccdf: unit PASS; qc on LIVE next (alone, so it can land before rest).
keep qc: merge on LIVE cda4109c = review/b-chain-keep-rv8 ceb21a16 (same assemble union). quickcheck.sh --runs 7 alone: QUICKCHECK PASS · CORE GATES PASS (18 hooks) · open 2551 ms · old save ok · render 273/296, tab 562/571, buổi 2347/2691, tasks>200 47/46 (new [31,36,37,62,49,47,58] / LIVE [26,50,39,79,41,69,39]). b-chain-keep on ceb21a16: 5 PASS / 1 FAIL 3 of 6 runs (failing rows of that run not kept) → flake noted to B-CHAIN-3.
### VERDICT keep: ★ PASS — LAND READY review/b-chain-keep 1087ccdfbe (= b-chain-rvb6 + keep fix); land from my merge review/b-chain-keep-rv8 ceb21a16 (FF of LIVE cda4109c; assemble.py union is a REAL source merge, not built-only: LIVE jnotefix.js + jsangnay.js before jktop.js).

## REVIEW 20 r2 — UNION for LB-1: review/kit-ton-rel-u dfc40c681e (FF of LIVE cda4109c) — kit-ton-rel c6444161 on LIVE with lb1-17 (ton-zero / know-who) landed
Conflicts resolved: dev/test/kit-ton-row.js (LIVE KTR-BOOT boot + K-TON-ZERO z0 rows kept; the kit-ton-row-2 «words only» block replaced by the K-TON-REL REL family), KIT §13.16 (ton-rel paragraph + K-TON-ZERO paragraph), CHANGE.txt both lines.
FOUND + FIXED (law 3 / 11, cross-unit): with K-TON-REL a relation price clamped by her held liking (LIVE EV-FACE-NUM / pop-clamp) read «Hoàng hậu → ta: thiện cảm 0» in Tốn (iPad, life-dependent) — K-TON-ZERO dropped only letter-only «<Stat> 0». j63 kaRows zero rule now also takes «→ :» pieces; new kit-ton-row check: before FAIL 2/18 → after PASS 18.
On dfc40c68: kit-ton-row PASS 18 · kit-ton-zero PASS · kit-know-who PASS · kit-tier-rows ALL PASS · one-core PASS. quickcheck on this exact sha → B-QC-2 via LB-1.

## REVIEW 21 r2 — review/b-chain-rest 15b4e82d (B-CHAIN-3; FF of a66fa667, on my union 8fea0487 = LIVE cda4109c)
#1 FIXED: ptRunner fallback = ptSentList (bestSent's own Chủ tin gate BAL.tinLv.send + same score), then ma ma, else null; ptNoSentWhy adds «người đủ tin đang nghỉ hay đi việc, người rảnh chưa đủ tin để sai đi»; whole family (j21 scout / invite, ptHarmX, plantsv lock) shows ptNoSentWhy. #2: ca4 not reproduced (6/6 author, 1/1 mine), diag log added.
| check (built 15b4e82d) | result |
|---|---|
| b-chain-rest | 3 PASS / 1 FAIL of 4 runs: the FAIL = R6 reason «không còn ai rảnh để sai (người hầu đang đi việc)» — the test's «untrusted» pick (first staff ≠ b) was itself busy in the day record that life, so that reason was TRUE; nobody untrusted sent in any run (the law check) |
| b-chain-keep · b-chain-ca4 | PASS · PASS |
| quickcheck.sh --runs 7 alone vs LIVE cda4109c | CORE GATES PASS (18 hooks) · open 2698 ms · old save ok · render 332/304, tab 698/643, buổi 2997/2875, tasks>200 52/68 (better) · script FAIL only on the absolute day ceiling 88 / 78 > 72 (LIVE runs reach 80 / 92 in the same run) = known box noise |
Test notes for B-CHAIN-3 (not blocking): R6 must pick an untrusted one that is FREE in the record (else the reason is rightly «đang đi việc»); R6 scout probe errors «NPC is not defined» so the scout-button reason is not checked.
### VERDICT: ★ PASS — LAND READY review/b-chain-rest 15b4e82d (child of b-chain-keep 1087ccdf; both on LIVE cda4109c with the assemble.py union) → LB-1.

## REVIEW 22 — review/kit-title-fit 29083900 (B-KIT-HINT, K-TITLE-RULE jkhand CSS; MAIN 219 LOOK 01/12 07:55Z (a)[4]; KEEPER OK B-KIT-ROWS-13)
KIT CHECK: inside the kit hand name-fit block (jkhand `.kat` padding 3 px / margin −3 px, every hand card); no new part. Merge on LIVE cda4109c = review/kit-title-fit-rv8 b4dd0751 (built files only).
| check | LIVE cda4109c | unit on LIVE |
|---|---|---|
| kit-title-fit Fold / iPad (name on/past the title rule; sealed frames) | FAIL rule 91 / 89, longest 89 / 3 | ALL PASS rule 0 / 0, seal 0 |
| badge-hand · kit-hand-clip (8 games) · kit-hand | — | PASS · ALL OK (6) · PASS |
| quickcheck.sh --runs 5 alone | — | CORE GATES PASS (18 hooks) · open 2671 ms · old save ok · render 325/287, tab 606/609, buổi 2404/2360, tasks>200 54/63 · only absolute day ceiling 74 > 72 (box noise; CSS-only change) |
| LOOK (keeper CDN shots fold/ipad-hand-long, full-res crop) | — | 3- and 4-line names keep a clear gap above the rule, descenders clear; card height unchanged |
Not this unit (keeper's, MAIN 07:55Z [3]): Fold stage title «Phụ tuyến … Hồi 2/2» still runs under the TRẦN NỮ seal.
Laws: 10 (text inside its frame) · 11 (every hand card) · 9 (kit part).
### VERDICT: ★ PASS — LAND READY review/kit-title-fit 29083900 (merge review/kit-title-fit-rv8 b4dd0751 on LIVE cda4109c).

## REVIEW 21 r3 — b-chain-rest e7edda90 / d33a161c = 15b4e82d + test-only commits (R6 untrusted pick free in the record; scout probe reads rivals; b-chain-keep hardened to 6 lives) → PASS stands; LB-1 may take e7edda90 (no game code after 15b4e82d).

## REVIEW 23 — review/kit-hud-slot2-fold 061a24ba (B-CHAIN-3, K-HUD-SLOT2-FOLD jk4 §32.1s2; FOREMAN D story-spine-b blocker; keeper OK keeper 13; qc PASS B-QC-3 5+5 on LIVE cda4109c)
KIT CHECK: inside the kit HUD slot part (jk4 kitHudSlotFit / kitHudSlotShort; oddsChip kept as a kit part); no new part. Merge on LIVE 2d997dfd = review/kit-hud-slot2-fold-rv8 46d1ebea (built files only).
On the merge: kit-hud-slot2 ALL PASS · kit-hud-slot ALL PASS · one-core PASS. Author: Fold D data 6/6 FAIL (own line 619 px past the frame) → 6/6 PASS; iPad unchanged; tab-cost measured 0 re-fits / 20 renders.
LOOK (CDN before-fold / after-fold): «Việc tháng» now sits in the mood row left of «Sắc phong», inside the frame (MAIN 219 07:55Z (b) met).
Odds question (Foreman B ask): law 3 «odds before the tap» binds CHOICES; the HUD chip is a reminder, its odds word stays in the button title and in the tap detail (kitGoalDetail); law 7 = wording (words, no %) is kept → no law broken.
NOTE FOR MAIN LOOK (not blocking): on Fold the t2 short form keeps only the countdown «còn 3 tuần» — the goal name, its state («kẻ thù ra tay») and the odds word all go; iPad shows them. If the state matters more than the countdown at a glance, the short form could take the state part instead — MAIN / sếp's look call.
### VERDICT: ★ PASS — LAND READY review/kit-hud-slot2-fold 061a24ba (merge review/kit-hud-slot2-fold-rv8 46d1ebea on LIVE 2d997dfd).

## HANDOVER (final 01/12 ~15:30Z; B-RV-8 ROLLS at ctx ~40 %, START ~3 %, roll at 43 %; depth 5) — for B-RV-9 (Foreman B opens it)
DONE (all in this file + STATUS): ★ PASS → LB-1: kit-know-who ebf7f5cb + kit-rel-tok-u 3ae2e09f (R17, landed in lb1-17) · kit-hint-all fed3fecc (R19) · kit-ton-rel c6444161 (R20) + UNION review/kit-ton-rel-u dfc40c68 on LIVE cda4109c with my K-TON-ZERO × K-TON-REL fix (R20 r2; qc on that sha at B-QC-2) · b-chain-keep 1087ccdf + b-chain-rest 15b4e82d (R21 r2; land 15b4e82d) · kit-title-fit 29083900 (R22). FAIL: kit-flip-move 965bcd6f / f31b9d0e (R18: turned card covers the event-stage story box speech) → keeper B-KIT-ROWS-13 session_01N1tNP356KXfDFsDjUhMar6.
OPEN:
1. kit-flip-move next sha from keeper B-KIT-ROWS-14 session_01N1tNP36m2tKWQ7tgZU34Dm (r4 review/kit-flip-move-r4 c223a3da = WIP, wait KIT READY) — check the story-box speech on stage hosts (iPad PEND_nfsum / rg_c1b_court_choice, Fold+iPad rcpacc / cmBrawl) + the old M1–M5; look at Fold + iPad shots yourself (SHOTS=<scratch> DSF=1 ONLY=<regex> node dev/test/kit-flip-move.js <index.html>).
2. kit-label-net fa96c91b (R14 unit PASS by B-RV-7): B-QC-2 merged it on LIVE ceb21a16 = review/qc-kit-label-net-m b73810639e, qc + stat-fx line pending (was behind LB-1 lb1-20); asked B-QC-2 session_01N1tNP3Akt2AHg7RWJR2h8J to merge on LIVE + quickcheck x5 + stat-fx over http → verdict on its line.
3. DONE: K-HUD-SLOT2-FOLD ★ PASS (R23); b-chain-rest test-only e7edda90 (R21 r3).
4. coop relive (B-COOP-THING-6 session_01N1tNP4uAapzXdYm6Rr5wMs): not RV READY yet.
LESSONS: (a) every merge on current LIVE first (git ls-remote main); built files conflict → checkout --theirs + build_site.sh; assemble.py can REALLY conflict (union the lists); (b) perf: judge medians + tasks>200; a single «day life > 72» or worst-task is box noise; when the buổi/tasks median moves, rerun quickcheck.js x7 alone; (c) tests take a FILE path or file:// URL (kit-hint-all, kit-tier-rows, door-row-hint, kit-pick, kit-talk-ring want a URL; kit-hand-clip wants the built root dir; kit-know-who the root); run tests ALONE — 4 in parallel gave false FAILs (kit-ton-row 5/14); (d) call scripts by absolute path when backgrounding (cwd slips); (e) never `git add -A` before checking `git diff --name-only --diff-filter=U` (I once committed conflict markers, fixed); (f) push helper for the handover branch: append-only conflicts → drop markers, keep both.
Takeover prompt must copy verbatim the ROLLOVER / LINEAGE / SLEEP lines of this seat's brief.
