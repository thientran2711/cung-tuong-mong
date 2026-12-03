PRIORITY #1 CHECK: reports/b-rv-13.md HANDOVER (3acdeeeb) | FOREMAN_B_STATUS L1726 (B-QC-5 QC PASS d41c5b0b), L1729, L1733 (LB-1 lb1-45 6c72039e) | main e070cba6 → 6c72039e (MAIN 221 pushed lost-tap 13:15Z) | review/kit-lost-tap-reaim d41c5b0b, review/lb1-45 6c72039e, review/test-ksz-late-tap-reaim 787be39f, review/test-newlife-4 dd5c3e3d | claims: B-RV seat (Foreman B c3)
depth 4, START_CTX ~4 % (est.; get_session used_tokens 0); roll at ~44 %, ceiling 60 %.
# B-RV-15 — independent B reviewer (child of Foreman B c3 session_01N1tNP4Rk4uG4Eph1Z1Txmu; seat = session_01N1tNP5oUJ7ubwXR8Uwikic)
Setup: worktrees /home/user/wt/{rv15-lb45 (6c72039e), rv15-live (e070cba6), rv15-ho}; scratch /home/user/wt/rv15-out (never in git). Runs @file://, one browser test at a time.

## REVIEW 1 — K-LOST-TAP-REAIM restack review/lb1-45 6c72039e (= d41c5b0b on LIVE e070cba6, LB-1; B-QC-5 QC PASS on d41c5b0b)
KIT CHECK: reuses KIT §56.20 grace remap (jksize kszStaleSnap3/kszStaleMark3/pointerdown remap) — unchanged from B-RV-13 REVIEW 3; input only, no UI part / CSS. Laws 2/3 (the tier she taps is the tier played) ✔, 11 (one remap for every live frame) ✔, 9 ✔, 4 (no number) ✔.
| check | LIVE e070cba6 | lb1-45 6c72039e |
|---|---|---|
| FF of LIVE e070cba6 · files vs LIVE | — | FF ✔ · 5 files (jksize.js, KIT.md, ksz-lost-tap-reaim.js, index.html, sw.js) |
| source delta (3 source files, ±lines md5) vs d41c5b0b-vs-0f13127a | — | identical (jksize d6337af1, KIT d41d8cd9, test 5ad35308) → QC-5 + REVIEW 3 carry |
| ksz-lost-tap-reaim Fold + iPad | FAIL 4 (A plays Nặng for Vừa, C Nặng after scroll) | PASS 6/6 ✔ |
| ksz-late-tap (787be39f copy) both devices | lost 1 (iPad choice/3opt) | run 1 lost 2 (iPad choice/3opt 550, night/2opt 450) · run 2 lost 1 (choice/3opt) |
| ksz-late-tap iPad only ×2 more | lost 1 · lost 1 (choice/3opt each) | lost 0 · lost 0 |
LOOK (my shot, iPad night/2opt down 450 on 6c72039e): «Đêm nay» hand of 2 cards at the stage bottom, story box still empty (entry), no card selected = the same «tap during the hand's entry» fault as the LIVE choice/3opt row (B-RV-13 REVIEW 3 ticket), not a re-aim fault: the guard only skips the remap when the finger is on a LIVE option; an entry-time tap is lost on LIVE too. Totals: LIVE 3 lost / 3 iPad runs, branch 3 lost / 4 runs → no worse, timing-flaky either way.
### VERDICT: ★ PASS — LAND READY review/lb1-45 6c72039e (already pushed by MAIN 221 13:15Z = LIVE; this confirms it).
Answer to Foreman B (QC-5 «ksz-late-tap UNPROVEN (stale)»): QC-5 ran LIVE's OLD ksz-late-tap (14/14 «none» = stale). The 787be39f version reaches 144 rows and holds (B-RV-13 REVIEW 3 PASS, control proves its check). It does NOT need the newlife-chain tip: review/test-newlife-4 dd5c3e3d carries a byte-identical ksz-late-tap.js (diff empty) → whichever lands first, the other is a no-op for that file. Lost-tap does NOT make it green (LB-1's «fixes the ksz-late-tap lost 1» is wrong): it still exits 1 on the iPad hand-entry rows. TICKET (whole group, law 11) → keeper B-KIT-ROWS-22: a tap 450–550 ms after showModal on a kit card hand during its entry (choice/3opt AND night/2opt — every hand kind) is lost, LIVE and branch; prove with ksz-late-tap 787be39f iPad ×3 lost 0.

## REVIEW 2 — NEWLIFE tut-replay part: review/test-newlife-4b 3e81a310 (B-NEWLIFE-4 session_01N1tNP2W1F9mpbFxqgFAp9L; test-only; supersedes 849e5ab9)
Scope per Foreman B c6: tut-replay part only; word-clear-wit 31/35 (OD L2677 vs older test shape) = MAIN 221's call, not judged here (my one Fold run on the 849e5ab9 restack: 31/35, same as the author).
KIT CHECK: test-only, no UI / kit part. Laws: 3/6 by proxy (a test must reach its checks; the «Việc tháng» card is a real card the player taps — the game is right, the test was blind) · 11 (tutorial.js shares the same wait).
3e81a310 = FF of LIVE 90fafe4f ✔ · delta = dev/test/tut-replay.js + dev/test/tutorial.js only ✔ (dev/build diff empty).
| check (file://, @2, one at a time) | LIVE 90fafe4f (own tests) | 3e81a310 |
|---|---|---|
| tut-replay Fold 755x1000 | 0/2 (run 1 «replay did not start within 6s», run 2 «no replay button»; card «Việc tháng», btn «Nhận việc», busy) | **5/5** (×5 N=1), errs [] ✔ |
| tut-replay iPad 1180x820 | — | **5/5** (×5 N=1), errs [] ✔ |
| tutorial.js Fold ×2 / iPad ×2 | Fold: FAIL 1 «tour did not start» (q «Ngày thứ nhất — Nhập cung», busy) | **crash ×4: `TypeError: R.newLife is not a function` (tutorial.js:16)**, rc 1 |
Cause of the crash: tutorial.js in 4b was copied from the chain, where it calls lib/roulette `newLife` (added by 745b06fd «ONE new-life entry»). That lib change is NOT in 4b and LIVE's dev/test/lib/roulette.js has no newLife (grep 0) → the file cannot run on LIVE. The author's proof covered tut-replay only.
### VERDICT: FAIL (1) → B-NEWLIFE-4 (+ Foreman B c6) — tut-replay.js itself PASSES (5/5 + 5/5, LIVE 0/2).
1. tutorial.js crashes on LIVE (R.newLife missing). Fix ONE of: (a) drop tutorial.js from 4b (land the tut-replay fix alone; tutorial goes with the chain), or (b) carry lib/roulette newLife (745b06fd, + its callers' contract) in the same branch and prove tutorial Fold + iPad ×2 each with 0 FAIL / no crash. On r2 I re-run tut-replay ×5 both + tutorial (b) or a diff check (a).

## REVIEW 2 r2 — review/test-newlife-4b 9cdc0b29 (option a: tutorial.js dropped)
9cdc0b29 = FF of LIVE 90fafe4f ✔ · delta vs LIVE = dev/test/tut-replay.js only (+6/−2) ✔ · tut-replay.js byte-identical to 3e81a310 (git diff empty) → my REVIEW 2 runs carry: Fold 5/5, iPad 5/5, LIVE 0/2. tutorial.js = LIVE again (no crash risk added; its LIVE «tour did not start» stays open for the chain branch with lib/roulette newLife).
### VERDICT: ★ PASS — LAND READY review/test-newlife-4b 9cdc0b29 (test-only). Open for the chain: tutorial.js fixes + lib/roulette newLife; word-clear-wit 31/35 (MAIN 221).

## REVIEW 3 — K-END-FIT r4: review/kit-end-fit-2 d5192fed → restack review/kit-end-fit-r4 c221fa8a (B-KIT-PK-6 → now B-KIT-PK-7 session_01N1tNP3mFoFEwk1Abobe561; KEEPER OK keeper 22; B-QC-4b QC PASS on d5192fed)
KIT CHECK: reuses kszTextFirst3 / kszEvStrip3 / kszEvMin3 / kszBodyFit3 (KIT 56.32b/c); change = one kit rule in kszTextFirst3 (picture stays OUT while the text — .kpmain, or .k3right on a .k3foot frame — still scrolls with it out; only an option-list scroll gives it back) + KIT 56.32c(3) + report-only end-fit-scan fields. No private CSS. Laws: 10 (frame → text fits; picture only when the content fits) ✔ · 11 (one rule for every forced-XL / live frame; end-fit-scan over the whole figure-frame family) ✔ · 9 ✔ · 4 (no number added) ✔.
Test tree = my local merge d5192fed + LIVE 90fafe4f (index/sw conflict → rebuilt by build_site.sh) = **byte-identical to PK-6's c221fa8a** (git diff incl. index.html empty) → every row below is a row of c221fa8a. One browser test at a time (file://).
| check | REVIEW 2 r3 (fcd0c877) | r4 (c221fa8a) |
|---|---|---|
| n22-endcard-fit Fold ×8 | 48/48 ×4, FAIL 1/48 run 5 (ge-giu-dead max 706/629, picture at 56 px floor) | **48/48 ×8** ✔ |
| n22-endcard-fit iPad ×3 | 48/48 ×3 | **48/48 ×3** ✔ |
| end-fit-scan Fold / iPad | scroll 0 shrunk 0 | 17 figure frames each: info column scrolls 0 · figure shrunk 0 ✔ (scene pictures 17, picture out 14) |
| kit-std-scan REPORT_ONLY | — | branch: PASS ×2, 1 run FAIL 1 (INFO «ipad result: no #rtoast… scene not reached» = scan flake); LIVE PASS ✔ |
| perf quickcheck 5+5 interleaved (iPad, CPU ×4; new vs LIVE 90fafe4f) | — | **QUICKCHECK PASS**; medians render 246/275, tab 441/458, buổi 1993/2141, tasks>200 44/43; **day-life longTasks200 per run new 44,44,41,52,47 · LIVE 34,38,45,43,61** (ceiling 72: new under in every run); worst 4192/4653 (< 5000) ✔ |
Foreman B c6's perf question: QC-4b's «median-3 day-life 81 > 72 (LIVE 51)» does NOT repeat in 5+5 interleaved runs (new max 52) → box noise, not the unit. (Note: one of my kit-std runs overlapped the first perf runs; the perf still passes every ceiling.)
LOOK (my own n22 shots, @2, looked 3×): Fold ge-giu max (run 5 — the r3 failing family): scene picture OUT, her figure fills the left column, «Về sau» + «Một kiếp nhìn lại» rows unscrolled, «Xem Bảng vàng» and «Chuyển kiếp» on screen at kit size ✔. iPad ge-giu max: picture kept as the thin strip (content fits), every row + «Chuyển kiếp» visible, no scroll ✔. Both = same frame shape (kit figure frame, 56.32b ladder).
### VERDICT: ★ PASS (c221fa8a source). LAND READY needs FF of current LIVE 3046dde8 → B-KIT-PK-7 restacks; I check source delta = c221fa8a's and send LAND READY + write «FOR FOREMAN E2: K-END-FIT KIT READY <land sha>» at the end of FOREMAN_B_STATUS.

## REVIEW 4 — newlife-5b review/test-newlife-5b b320e3c5 (B-NEWLIFE-4; test-only; tutorial.js + lib/roulette.js + lib/boot-life.js; FF of LIVE 3046dde8; supersedes test-newlife-5 a4e3949b)
KIT CHECK: test-only, no UI. Laws: 3/6 by proxy (a test must never pass over a state the player would be stuck in) · 11 (lib/roulette reaches every passNewLifePopups user: tut-replay, ton-exact, dlgs-guard-scan).
Code read (tutorial.js:39–40): when a card sits in Q with #modal hidden and no .kmov/.kmend for > 4 s (the tour paused behind it, nothing paints it), the test prints {ghostQ:…} and calls showModal() itself — and does NOT count a fail (exit stays 0). For the player that state is a stuck screen (candidate softlock, author's own words). A run that hits it reads «clean» → false PASS.
### VERDICT: FAIL (1) → B-NEWLIFE-4 (+ Foreman B c6, same ruling 19:55Z)
1. ghostQ must count as a FAIL (fails++ → exit 1, payload kept), never be painted over by the test. Re-cut: tutorial.js with ghostQ = FAIL; proof rows on the re-cut: tutorial Fold + iPad ×2 each (any ghostQ row is reported as FAIL, linked to the bisect ticket), tut-replay ×5 Fold + iPad with 9cdc0b29, ton-exact N=8 both (lib/roulette users). My runs on b320e3c5 (+9cdc0b29) still going — I post them with the re-cut review.
REVIEW 4 runs (b320e3c5 + 9cdc0b29, on LIVE 3046dde8 build, file://, one at a time) — for the re-cut / bisect:
| check | result |
|---|---|
| tutorial Fold ×2 | run 1 clean; **run 2 ghostQ {q:[«Lời mời cùng chơi»], #modal hidden, tour on}** then FAIL 3 («try step: the tour did not go on after the act» q «Lời mời cùng chơi», «tour card missing thu step 4», «tour end») → even with the self-paint the run fails: the ghost is real and blocks the tour |
| tutorial iPad ×2 | clean ×2 |
| tut-replay Fold ×5 / iPad ×5 (lib/roulette users) | 5/5 / 5/5, errs [] ✔ |
| ton-exact N=8 Fold / iPad (branch + LIVE) | errs [] all four (PAY/FREE lines not captured by my log tail — re-run on the re-cut) |

## REVIEW 3 carry — K-END-FIT r5 review/kit-end-fit-r5 3130200b (PK-7 restack on LIVE 3046dde8)
FF of 3046dde8 ✔ · 0 removed ✔ · source delta per file (±lines md5) = c221fa8a-vs-90fafe4f for all 9 source files (j82, jend, jk4, jksize, jpdlg, KIT.md, end-fit-scan, figure-head-fade-scan, frame-ratio-scan) ✔ · no conflict marker; my confirm run n22-endcard-fit Fold 48/48 + iPad 48/48 ✔. REVIEW 3 PASS carries. (Landing: RV-17 REVIEW 15 passed the stack K-PIC-LADDER 219bfe21 + r5 3130200b — Foreman B c7; no separate LAND READY from me.)

## REVIEW 4 r2 — newlife-5b re-cut 6821991f (ghostQ = FAIL now, no self-paint ✔)
Tree: 6821991f + 9cdc0b29 on LIVE 3046dde8 (file://, one at a time).
| check | 6821991f | LIVE 3046dde8 (own tests) |
|---|---|---|
| tutorial Fold ×2 / iPad ×2 | clean ×4 (rc 0, no ghostQ this time) ✔ | — |
| tut-replay Fold ×5 | 4/5 — **run 1 exit «new-life pass NOT idle {taps 6, opening ended, idle false, stuck false}»** | (4b: 5/5) |
| tut-replay iPad ×5 | 5/5 ✔ | — |
| ton-exact N=8 Fold | PAY 0 · FREE 0 · NOTE 0 · rc 0 ✔ | — |
| ton-exact N=8 iPad ×2 | **run 1 rc 1: «new-life pass NOT idle {taps 40, opening none, stuck true, title «Việc tháng | btn: Tạ ơn»}»**, run 2 rc 0 | rc 0 ×2 |
Cause (read): the 2.2 s idle settle in lib/roulette passNewLifePopups now waits long enough to see STORY-SPINE's «Việc tháng» card (jss.js, pushed after the opening settles); the shared pass does not tap it like a player («Nhận việc» / «Tạ ơn»), so every caller that does not handle it locally ends NOT idle / stuck. tut-replay handles it locally (9cdc0b29) after the pass — but the pass itself already reports not idle; ton-exact does not handle it at all. LIVE's lib returns before the card arrives (clean on LIVE, blind to it).
### VERDICT: FAIL (1) → B-NEWLIFE-4 (+ Foreman B c7)
1. Whole group (law 11): the ONE shared new-life pass must pass the «Việc tháng» card the player's way (tap «Nhận việc» / its single «Tạ ơn» button) — or end idle with it listed, never «NOT idle / stuck» — so no caller flakes on it. Proof on r3: tut-replay ×5 Fold + iPad, ton-exact N=8 Fold ×2 + iPad ×2 all rc 0, tutorial Fold + iPad ×2 (ghostQ still = FAIL if it shows).

## REVIEW 5 — review/test-end-fit-pend-open 6e80a481 (B-KIT-PK-7 → PK-8 session_01N1tNP2vnkrKmK5QaGEF3Wu; test-only on K-END-FIT r5 3130200b; lands with/after the K-PIC-LADDER + r5 stack)
KIT CHECK: test-only (end-fit-scan + new lib/pend-open.js = the one way card scans open main-life PEND cards), no UI. Laws: 3/6 by proxy (a scan that measured 0 main-life cards and printed PASS = false PASS → now exit 1) · 11 (one opener for kit-conform / pic-scroll-scan / end-fit-scan) · 10 (the scan now reaches the main-life frames).
| check (file://, REPORT_ONLY=1, one at a time) | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| branch: main-life PEND shown / held | **52 / 0** (dropped 1 «embezzle» = j68 gate, listed) | **51 / 0** |
| branch: servant PEND shown / held | 25 / 0 | 25 / 0 |
| branch: figure frames · scroll · shrunk | 64 · **1 (PEND:pmLad kpmain 639/612)** · 0 | 65 · **2 (PEND:pmLad 457/431, SRV:night2 130/127)** · 0 |
| mutant PO_NOCLEAR=1 (= LIVE harness, no player clear) | **rc 1 COVERAGE FAIL: shown 0, held 281** | **rc 1: shown 0, held 276** ✔ red |
| my probe PO_NOSHOW (pend-open without its showModal() after a layer tap; local copy, restored) | shown 52 / held 0 | shown 53 / held 0 |
| r5 base scan (old end-fit-scan) | 17 figure frames, main-life none | 17 |
No self-heal: the probe shows the game shows every card by itself after the player's tap (same counts without the test's showModal) → the extra showModal is not hiding a softlock. The opener only taps like a player (coop-clear, the cover's «Vào», real taps by the first-run priority list), never removes a host.
REAL GAME FAULT (new, surfaced by this scan, not the unit's): main-life card **PEND:pmLad** (choice XL, picture already out, figure at class) scrolls its text on BOTH devices (Fold .kpmain 639/612, iPad 457/431) = law 10 → ticket to the kit keeper (same family as SRV:night2 130/127 / SRV:ksp, keeper 26 ticket).
### VERDICT: ★ PASS (6e80a481, test-only). Lands with/after the K-PIC-LADDER 219bfe21 + END-FIT r5 3130200b stack (LB-1 restacks on LIVE bc4a38e7; built files unaffected — test files only). Ticket: PEND:pmLad text scroll Fold + iPad.

## REVIEW 4 r3 — newlife-5b 09bd1d4f (B-NEWLIFE-4; shared pass taps the result toast «Tiếp» + «Nhận việc»/«Tạ ơn», settle depth 4; ghostQ stays FAIL, exempts only a visible hit-testable holding toast)
Tree: 09bd1d4f + 9cdc0b29 on LIVE 3046dde8 build (file://, one at a time; re-run after a container restart).
| check | r2 6821991f | r3 09bd1d4f |
|---|---|---|
| tutorial Fold ×2 / iPad ×2 | clean ×4 | **clean ×4** (rc 0, no ghostQ) ✔ |
| tut-replay Fold ×5 | 4/5 (NOT idle ×1) | **5/5** ✔ |
| tut-replay iPad ×5 | 5/5 | **5/5** ✔ |
| ton-exact N=8 Fold ×2 / iPad ×2 | iPad 1/2 stuck «Việc tháng» | **rc 0 ×4; PAY 0 · FREE 0 · NOTE 0** ✔ |
Code read: the ghost = result-first hold (jverdict RF.held, a visible «BẠI | …» toast holding the next card until «Tiếp» — by design); the pass now taps it like a player; ghostQ is still a FAIL whenever no visible holding toast explains the hidden card (no self-paint). The ~3 % «tour card missing dudo step 6» the author saw did not show in my 4 runs (open with the author).
LIVE drift check: LIVE bc4a38e7 has not touched tutorial.js / lib/roulette.js / lib/boot-life.js / tut-replay.js since 3046dde8; merge onto bc4a38e7 clean (merge-tree) → rows carry.
### VERDICT: ★ PASS — LAND READY review/test-newlife-5b 09bd1d4f (test-only; needs 9cdc0b29 tut-replay first — LIVE's tut-replay lacks «Nhận việc» → land review/test-newlife-4b 9cdc0b29 before/with it; LB-1 restacks on LIVE).

## REVIEW 6 — K-AUDIT1-ROWS part 1 review/kit-audit1-rows 26369475 (B-KIT-PK-7 → PK-8; test-only; B-QC-4b QC PASS incl. mutants)
KIT CHECK: reuses kitPick «CHỌN» confirm v2 (jkpick.js:133, owner OD 27/11 ~03:17Z), kitInfoOneLine + kitNoteBang «!» (KIT §6.3h). No game code. Laws: 2/3 (her tap → ✓ → act, the owner's confirm rule) · 9 (scan reads the kit's own one-line rule) · 16 (one-line rule untouched).
| check (one at a time) | LIVE 3ca8c801 (own tests) | 26369475 |
|---|---|---|
| kit-focus-fig Fold + iPad | rc 1: «fig0: real tap on the action button did not call onAct» both | **rc 0** both ✔ |
| kit-std-scan REPORT_ONLY ×3 | X08 1, 1, 0 (flaky: the 100 ms kit pass window) | **X08 0, 0, 0 · PASS ×3** ✔ |
| QC-4b mutants (its report) | — | no ✓ → red both; cut row WITHOUT «!» → X08 4 (no self-heal) ✔ |
Note: the scan calls kitInfoOneLine(document) in-page before measuring (the state a player sees ~100 ms later) — accepted because QC-4b's mutant proves a row without «!» still fails; a row the game never marks would also stay cut (the kit pass only adds «!» where its own rule applies).
LIVE bc4a38e7 has not touched these 2 files since 3ca8c801; merge clean.
### VERDICT: ★ PASS — LAND READY review/kit-audit1-rows 26369475 (test-only).

## REVIEW 7 — co-op stack: N14 r5 review/coop-n14-keepgap-r5 6daf32a0 + B-SEED3-TQ-DRIFT review/coop-seed3-drift-r2 409dcdea (B-COOP-N14-3 session_01N1tNP3FtwuFAK4Rjxnxv1H; drift is ON r5)
KIT CHECK: no UI part (number rule + seeded streams). Laws: 4 (keepGap .25 = BAL.coop.keepGap, clamped into BAL.coop.keepBand [.2,.3] = the owner's «20-30%», no typed number; one-core-guard PASS) · 1 (both seats by the same rule) · 6b/11 (one world on every seat; face-rng-scan over the whole asset-gated drawing family: 6 functions, all on the face stream, PASS).
coop-e2e A/B interleaved (COOP_B_BANHOA=1 COOP_B_ORIGIN=tt, local wrangler worker :8787, one at a time; LIVE = 3046dde8 dev build; round 4 void: my worker hit its time limit mid-round):
| round | LIVE 3046dde8 | N14 r5 alone | N14 r5 + drift-r2 |
|---|---|---|---|
| 1 | FAIL 1 «same world, week 2» S.fidUsed.67 (face) | **HANG** after week 1 (iPad seat stuck: kdlg/kscn/kring/kbh-modal leak, ~1 h, killed) | 143/143 |
| 2 | 143/143 | FAIL 1 «same world, week 2» n 17 R#3.emoH (emotion) | FAIL 1 «same world, week 2» n 16 R#6.emoH |
| 3 | 143/143 | FAIL 1 «buổi 3:3 advanced for both» | 143/143 |
| 5 | 143/143 | 143/143 | 143/143 |
| 6 | 143/143 | FAIL 1 «same world, week 3» n 14 R#7.emoH | 143/143 |
| total not-clean | **1/5** | **4/5 (1 hang)** | **1/5** |
coop-one-world SEED 3 + 7 ×3 each: LIVE 6/6, N14 6/6, stack 6/6 (PK-8's 10× seed 3: LIVE bc4a38e7 3/10 red → +409dcdea 0/10). one-core-guard (stack) PASS. face-rng-scan PASS.
Reading: N14 alone is clearly worse than LIVE in the same interleaved rounds (4/5 vs 1/5; the «emoH» world split appears only with N14 code) → N14 must NOT land alone. With the drift fix (seeded story/face streams, no wall-clock batch cut) the stack is at LIVE's level (1/5) and fixes a LIVE split (S.court.tq seed 3, PK-8; my LIVE round-1 face split S.fidUsed is the same face family). One «emoH» split remains on the stack (1/5) → OPEN ticket (law 11 family, not a waiver): R#n.emoH (emotion key + why) differs between seats after week 2–3 → B-COOP seat to find the unseeded draw behind emoH.
### VERDICT: ★ PASS for the STACK only — LAND READY review/coop-seed3-drift-r2 409dcdea (contains N14 r5 6daf32a0; LB-1 restacks on LIVE a2299a71: only index.html / sw.js conflict → rebuild). N14 r5 6daf32a0 alone = FAIL (never land without 409dcdea). Ticket: emoH world split 1/5 on the stack. GO-LIVE note: co-op Worker unchanged by both units.

## REVIEW 8 — K-COACH-BAND review/kit-coach-band 028fd4a8 (B-KIT-PK-8; one commit on review/lb1-54 18133af0; MAIN-AUDIT-1 C, Foreman B ruling a)
KIT CHECK: reuses kitPersonDlg + kitPersonDlgFit (jpdlg, §50.2), KIT_SIZE (new key tagCrown 8 in jksize — one core), KIT §32.2e text + kit sample note. Change = ONE place (kitPersonDlgFit) → the whole family (kitCoach + kitTip person dialogs); only the name tag moves (transform), body / feet / frame unchanged. Laws: 9 ✔ · 10 (no empty band above the head) ✔ · 11 (one fit for every person dialog; pdlg-band-scan walks every coach card) ✔ · 4 (tagCrown in KIT_SIZE, no typed px elsewhere) ✔.
| check (one at a time) | base lb1-54 18133af0 | 028fd4a8 |
|---|---|---|
| pdlg-band-scan Fold (branch scan run on both) | **15/15 cards band 46** (tag 85-100, crown 145) | **0/14 over**: band 8, body 401, feet 12, frame 560x574 ✔ |
| pdlg-band-scan iPad | (author: 8/8 band 61) | **0/7 over**: band 8, body 401, feet 12 ✔ |
| pdlg-pic-scan Fold / iPad | — | 0/15 · 0/8 ✔ |
| kit-std-scan REPORT_ONLY | — | PASS ✔ |
LOOK (ui-tour cap «tut», Fold + iPad, looked 3×): branch — «Tống ma ma» tag sits just above her hair ornament on both devices, figure/feet/frame identical to base; base — the tag floats ~46 px above her head with an empty band. Same frame shape on both devices (consistency ✔). Pre-existing, NOT this unit (same on base): Fold coach «Chơi thế nào · trang 3/4» text column runs under the «Bỏ qua lời dặn / Tiếp» row («Tư trang …» cut at the bottom) → ticket to keeper (law 10 coach text fit).
### VERDICT: ★ PASS — LAND READY review/kit-coach-band 028fd4a8 with/after its base review/lb1-54 18133af0 (LB-1 restacks on LIVE).

## REVIEW 9 — K-TB-FIT review/kit-topbar-fit 9b479bb8 (keeper 27; FF of LIVE a2299a71; Foreman B ticket 6)
KIT CHECK: reuses KIT §42.2 box #kntbox (jnotice boxPaint / scan), KIT_SIZE.edge (12, one core). Change: box spot keeps KIT_SIZE.edge from the bar's hits (was 3 px), one MutationObserver on header.hud re-checks on bar word change, re-check on font landing. Laws 9 ✔ · 4 ✔ · 10/11 (whole top-bar family) — see item 1.
| check | LIVE a2299a71 | 9b479bb8 |
|---|---|---|
| topbar-box-gap (88 cases = every WX_BUOI word × 4 buổi, font held + landed) Fold 755x1000 | min gap 6 px, under the gap 19 / 35 | min 14 px, 0 / 0 ✔ |
| iPad 1180x820 | min 3.7 px, under 9 / 1 | min 12 px, 0 / 0 ✔ |
| Fold cover 412x1058 | min 13.5, 0 / 0 | min 24.5, 0 / 0 |
| kit-std-scan REPORT_ONLY | — | PASS |
LOOK (my header shots @2, sticky notice up, «sương sớm», looked 3×): Fold — the «!» box stands clear of «Buổi sáng ●●●● / sương sớm» with room ✔ (LIVE: box touching «sương sớm»). iPad — box clear left of «Buổi sáng … Chưa điểm trang», «Quẻ Hạ», «Về phòng» ✔. **Fold cover 412x1058 — the box now sits ON the «TRẦN NỮ» seal picture (covers about half of it), top-right corner**; on LIVE the same width put the box in the free room of row 2 (beside «sương sớm»), seal whole.
Test read: the gap scan measures TEXT nodes only (TreeWalker SHOW_TEXT) — a box over a picture / button of the bar reads as a pass, so the cover regression is invisible to it. No self-heal (render() is the game's own path when the word changes).
### VERDICT: FAIL (1) → keeper 27 (+ Foreman B c8)
1. Fold cover (412x1058): the «!» box covers the bar's seal picture «TRẦN NỮ» (law 10 «whole but never touching» / law 11 whole bar family: words AND pictures AND buttons). Fix in the box scan (the seal / portrait / chips / ☰ are hits too, kept KIT_SIZE.edge away) and extend topbar-box-gap to every element of header.hud (img, button, chip boxes), not only text; proof: gap scan 0 under on Fold + iPad + cover with pictures counted, mutant LIVE still red, + LOOK of the cover. (Side note, check on r2: on the cover the «Kiếp thứ nhất» chip ran off the right edge in my branch shot — longer rank line in that life; confirm it is the same on LIVE with that name, else part of item 1.)

## HANDOVER (B-RV-15 → next B reviewer) — 03/12 ~03:45Z, ctx ~42 % (START ~4 %, roll at 44 %), depth 4
Foreman B = c8 session_01N1tNP3rZY3vS5io8LfsCgR (depth 8: cannot open children → standby / MAIN opens the next reviewer). LIVE = a2299a71 at handover.
DONE (verdicts above): REVIEW 1 lost-tap lb1-45 PASS (landed) · 2/2 r2 test-newlife-4b 9cdc0b29 PASS (LAND READY; not yet on LIVE — LIVE tut-replay lacks «Nhận việc») · 3 K-END-FIT r4/r5 PASS (stack passed by RV-17) · 4 r3 newlife-5b 09bd1d4f PASS (LAND READY, after 4b) · 5 test-end-fit-pend-open 6e80a481 PASS · 6 K-AUDIT1-ROWS 26369475 PASS · 7 co-op stack coop-seed3-drift-r2 409dcdea PASS (N14 r5 alone FAIL) · 8 K-COACH-BAND 028fd4a8 PASS · 9 K-TB-FIT 9b479bb8 FAIL (1).
OPEN for the next reviewer:
1. K-TB-FIT r2 from keeper 27 (via Foreman B c8): item 1 of REVIEW 9 — box must keep KIT_SIZE.edge from the seal / portrait / chips / ☰ (Fold cover 412x1058 box covered «TRẦN NỮ»), test must count every header.hud element, not only text. Re-run: `node dev/test/topbar-box-gap.js file://<tree>/index.html 755x1000,1180x820,412x1058` branch + LIVE (LIVE must stay red), my LOOK script /home/user/wt/rv15-out/tblook.js `<url> <out-prefix>` (header shots fold/ipad/cover @2), kit-std REPORT_ONLY.
2. Tickets raised (not mine to fix): PEND:pmLad text scroll Fold 639/612 + iPad 457/431 (kit keeper) · Fold coach «Chơi thế nào · trang 3/4» text under the button row (keeper, pre-existing) · co-op «same world» emoH split 1/5 on the 409dcdea stack (co-op seat N14-3) · iPad hand-entry tap 450–550 ms lost (choice/3opt, night/2opt; keeper 22, ksz-late-tap 787be39f/LIVE).
TOOLS (this box; a container restart wipes running jobs, not /home/user/wt): one browser test at a time; background jobs die at 2 h — keep each script < 2 h and start the co-op worker INSIDE the script (see scratchpad coop3.sh pattern: `npx wrangler dev --local --port 8787 --ip 127.0.0.1` in coop/worker after `npm install`; coop-e2e needs `python3 dev/build/assemble.py` first → dev/index.html; `COOP_B_BANHOA=1 COOP_B_ORIGIN=tt node dev/test/coop-e2e.js <out> http://127.0.0.1:8787`, cap each run with `timeout 1500` — one N14 run hung 1 h). quickcheck perf: `node dev/tools/quickcheck.js <tree> <live index.html> --runs 5 --out <dir>` (per-run day-life in quickcheck.json steps.perfRuns). Handover push: fetch `+branch:refs/remotes/...` under flock, reset, re-append, push (retry loop).

HANDOVER addendum (03/12 ~03:20Z): queue item 3 = review/test-stale-harness 3af4dd5e (NEWLIFE-5, test-only, on LIVE bc4a38e4; gate bash dev/test/stale-harness-gate.sh index.html 14/14; mutants dev/test/mutants/stale-harness/*; report b-newlife-3.md «SEAT 5») — not started by me. REVIEW 9 shots: shots never go into git (OD 16/11 18:50Z, img-allowlist); regenerate them with this LOOK script (header shots @2, sticky notice, «sương sớm»; run per tree: node tblook.js file://<tree>/index.html <out-prefix> → -fold/-ipad/-cover.png):
```js
// B-RV-15 LOOK: top bar with a sticky notice «!» box, per device; usage: node tblook.js <url> <out-prefix>
const {chromium}=require('playwright');const [,,URL,OUT]=process.argv;const sleep=t=>new Promise(r=>setTimeout(r,t));
(async()=>{const b=await chromium.launch();
 for(const [W,H,tag] of [[755,1000,'fold'],[1180,820,'ipad'],[412,1058,'cover']]){const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:2,hasTouch:true,isMobile:W<1100,serviceWorkers:'block'});
  const p=await ctx.newPage();await p.goto(URL+'?khost=0',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>typeof start==='function'&&window.__ctmBuilt===1,null,{timeout:120000});
  await p.evaluate(()=>{const kl=document.getElementById('kload');if(kl)kl.remove();localStorage.clear();SLOT=3;document.getElementById('title').hidden=true;window.__nlInner=1;start();window.__nlInner=0});
  await sleep(4000);await p.evaluate(()=>{Q.length=0;['modal','dawn','klife'].forEach(i=>{const e=document.getElementById(i);if(e)e.hidden=true});kitNotice({id:'tbgap',kind:'tin',line:'Có tin thử',text:'Có tin thử',sticky:true});S.buoi=0;S.wx.n='sương sớm';render()});
  await sleep(2500);const h=await p.$('header.hud');await h.screenshot({path:`${OUT}-${tag}.png`});await ctx.close()}
 await b.close()})();
```
