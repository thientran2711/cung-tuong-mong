depth 3, START_CTX ~4% (est.; get_session used_tokens 0)
# B-RV-13 — independent B reviewer (child of Foreman B c2 session_01N1tNP67UXbkeUFBekZPF13; this seat = session_01N1tNP325W7xjytLaPZhQ6W)
PRIORITY #1 CHECK: FOREMAN_B_STATUS RV READY lines L1555 (test-newlife-pass c492ae23), L1562 (coop W8 r5 f691e2e2), L1567 (K-END-FIT-2 5408d1b6) | reports/b-rv-11.md REVIEW 9, b-rv-12.md (model), b-coop-thing.md SEAT 8 r5, b-kit-pk.md K-END-FIT, b-ring-2-newlife.md (branch) | LIVE 0f13127a (MAIN 221 07:50Z PUSHED = origin/main) | claims B-RV-13 (Foreman B c2 08:45Z split; 09:11Z end-fit moved back to B-RV-12 — I had started it, kept, told Foreman B).
Setup: worktrees /home/user/wt/{ho, live (LIVE 0f13127a), nlp, endfit, coop, eb (LIVE + review/e2-n22-endcard-3, local), eft (endfit merge + e2-n22-endcard-3, local)}; scratch /home/user/wt/out (shots + logs, never in git). Local serve python3 -m http.server; co-op local wrangler dev :8787 (THINMAX 13).

## REVIEW 1 — test-newlife-pass review/test-newlife-pass c492ae23 (test-only; author B-RING-2, archived; B-QC-4 PASS)
KIT CHECK: test-only, no UI, no kit part touched. Laws touched: 11 (one shared new-life pass for the harness family) · 3/6 by proxy (a test that says «idle» must mean idle: false PASS hides real faults).
Merge on LIVE 0f13127a = local rv13-nlp 30d3f653 (clean; dev/test files unchanged by LIVE since 1dfa1331).
| check (rv13-nlp, http) | result |
|---|---|
| tut-replay N=5 Fold 755x1000 / iPad 1180x820 | ok 5/5 bad [] errs [] / ok 5/5 bad [] errs [] (LIVE helper 0/N per B-QC-4) ✔ |
| ton-exact-scan N=8 Fold / iPad | FREE 0 · NOTE 0 · errs [] · rc 0 both ✔ |
| my probe stuck.js (helper on a card it cannot pass: «Probe kẹt», one button «Chờ đã», no ✕), max 4 | **returns {taps:0, opening:'none', idle:true}; after: Q 0, #modal hidden** — the card was never tapped, the helper hid it and emptied Q |
| my probe tl.js (same boot as tut-replay but no hasTouch, so taps do not land) | **taps 150 (= max) all on «Nhận thân phận», S.turn 0, identity card never accepted → returns {opening:'none', idle:true}** |
| same boot with hasTouch (tut-replay's) | taps 6 (Nhận thân phận 1, Tiếp theo 3, Vào cung 1), opening 'ended', buổi 3 ✔ |
Code read: the end block runs `if(on||mode==='end')` — with the default mode 'end' it ALWAYS clears Q, hides #modal, removes scene layers and render()s, also when the opening is not on and also when the loop ran out of `max` with a card still up. `idle` is measured AFTER that forced clean, so it is always true. The LIVE helper left a stuck card on screen (the caller then failed visibly).
### VERDICT: FAIL (1) → Foreman B (author archived)
1. False idle (the very blind spot of the 07:27Z family ticket: «tests that never reach their checks … false PASS»). The shared pass must never report a life as passed when it did not pass it: (a) force-end ONLY the playable opening (selxDaysOn() true) — never hide / dequeue any other card; (b) when the loop ends at `o.max` with #modal / Q / a stage scene still up, or a forced clean removed anything that is not the opening, return `stuck:true` (+ the card title) and `idle:false`; (c) tut-replay and ton-exact assert `!stuck && idle` (exit 1 with the title) before their checks. Proof row for r2: my two probes above (stuck card → stuck:true idle:false; no-touch boot → stuck:true) + tut-replay 5/5 both devices + ton-exact N=8 both. Nit: tut-replay.js L14 has two waits in a row (600 + 1500), keep one.

## REVIEW 1 r2 — test-newlife-pass db05d4d5 (B-NEWLIFE-1 session_01N1tNP5L9FCJYBmsHV6f3J6; fix of REVIEW 1)
Merge on LIVE 0f13127a = **review/test-newlife-pass-rv13 afd0e999** (clean; 4 test/report files vs LIVE; ancestor = origin/main).
| check | REVIEW 1 (c492ae23) | r2 |
|---|---|---|
| probe stuck card «Probe kẹt» | idle:true, card hidden, Q 0 | **stuck:true, idle:false, title «Probe kẹt», card still up, Q 1** ✔ |
| probe no-touch boot | 150 taps, idle:true | **stuck:true, idle:false, title lists «Thân phận kiếp này …»** ✔ |
| normal boot (tut-replay's) | idle:true, opening ended | taps 5, opening 'ended', idle:true, stuck:false ✔ |
| tut-replay N=5 Fold / iPad | 5/5 / 5/5 | 5/5 / 5/5, errs [] ✔ |
| ton-exact-scan N=8 Fold / iPad | 0 / 0 | PAY 0 · FREE 0 · NOTE 0 · errs [] rc 0 both ✔ |
Code read: force-end only when selxDaysOn(); assertIdle exits 1 with the title; settle before «empty». Note (kept, not a fault): a non-opening card that is up WHILE the opening runs is cleared with the opening (by design, the opening re-pushes its day card).
### VERDICT: ★ PASS → LB-1: LAND READY review/test-newlife-pass-rv13 afd0e999 (test-only; unblocks the 105-file migration seat, Foreman B 07:27Z ticket).

## REVIEW 2 — K-END-FIT-2 review/kit-end-fit-2 5408d1b6 (B-KIT-PK-4; keeper 19 KEEPER OK; B-QC-2 QC PASS on LIVE 0f13127a)
(Foreman B 09:11Z moved it to B-RV-12; I had started it → kept, told Foreman B.)
KIT CHECK: reuses kszLivePick3_0 / kszTextFirst3 (56.32b) / 56.6 picture ladder / .k3foot (56.21) / kszFeetFit (frame-ratio-2's % cap); new kit function kszTextStep3 (jksize, KIT.md 56.32c in the branch); jend forced-XL calls it (1 line). No private CSS (the only CSS change is the kit `.kszbs` rule sparing .k3foot). Laws: 10 (frame → text fits, figure at class), 11 (one text step for every forced-XL caller; end-fit-scan over every kit-conform figure frame), 9 ✔, 4 (no number added) ✔.
Merge on LIVE 0f13127a = local rv13-endfit 4710410e (built-only conflict → rebuilt; 11 files vs LIVE = frame-ratio-2 + end-fit). n22 runs on test trees: eb = LIVE + review/e2-n22-endcard-3 f5854594, eft = rv13-endfit + the same (assemble list union jendcard.js + jrebirth.js; local only).
| check | LIVE (+E2) | branch (+E2) |
|---|---|---|
| n22-endcard-fit iPad 1180x820 (48 cards) | FAIL 22 | **PASS 48/48** |
| n22-endcard-fit Fold 755x1000 run 1 (iPad run in parallel) | FAIL 29 | FAIL 1: ge-theo-dead max kpmain 688/601, picture 82 |
| n22-endcard-fit Fold rerun 1 (alone) | — | **FAIL 1: ge-quyen max kpmain 664/601, picture 82** |
| n22-endcard-fit Fold rerun 2 (alone) | — | PASS 48/48 |
| end-fit-scan Fold / iPad (kit-conform figure frames) | 36 frames: scroll 0, **shrunk 8** (SRV giftpick/plantpick/shop XL ×0.3, cap 100 %) | 35 frames: scroll 0, shrunk 0 ✔ |
| kit-std-scan REPORT_ONLY Fold + iPad | — | KIT-STD-SCAN PASS, page errors 0 |
| ui-tour cap.js night,q72,hon Fold + iPad (LIVE vs branch) | errs [] | errs [] — q72 / night / Bàn hôn sự frames unchanged in shape, figure at class |
LOOK (my shots, DSF 1): Fold ge-quyen max PASS run — her figure fills the left column (~580 px), «Về sau» text + «Một kiếp nhìn lại» rows read unscrolled, «Chuyển kiếp» kit size inside the screen ✔; LIVE same card: figure ~120 px, scene strip on top, rows cut by «Kéo xuống», «Chuyển kiếp» a giant block ✗. iPad Bàn hôn sự: figure at class, option list scrolls (options, allowed). Pattern of the Fold FAIL rows: in every PASS run the same card has picture 0 (scene picture OUT, 56.32b), in the FAIL runs the picture stays at the 82 px strip and the text scrolls 63–87 px → the «picture out» step does not hold on a late layout pass (kszTextFirst3 resets `.k3ev` display and `picc=out` at its start unless its idempotent check holds), random card, about 1 in 2 Fold runs.
### VERDICT: FAIL (1) → B-KIT-PK-4 (+ FOREMAN B)
1. Fold end card still scrolls, intermittently (law 10, the unit's own goal «end cards: no scroll»): n22-endcard-fit Fold FAIL 1/48 in 2 of my 3 runs (ge-theo-dead max kpmain 688/601; ge-quyen max kpmain 664/601; alone on the box in the 2nd), always with the scene picture kept at the 82 px strip where the PASS runs have it OUT. The report's «Fold 48/48» does not hold. Root and fix in the kit (not per card): make the 56.32b picture-out result stick across every later layout pass (the idempotent check / reset in kszTextFirst3, and any late row or image-load re-lay — same open item as the author's iPad 20 px «dd» case), then prove it: n22-endcard-fit Fold ×5 + iPad ×3 all 48/48, and end-fit-scan Fold + iPad scroll 0 shrunk 0 again. On r2 I re-run those + one Fold/iPad LOOK at a ge «max» card.

## REVIEW 3 — K-LOST-TAP-REAIM review/kit-lost-tap-reaim d41c5b0b (keeper 20 KIT READY, now keeper B-KIT-ROWS-21) + its proof test review/test-ksz-late-tap-reaim 787be39f (B-NEWLIFE-1 → B-NEWLIFE-2; test-only, on afd0e999)
KIT CHECK: reuses KIT §56.20 grace remap (jksize kszStaleSnap3 / kszStaleMark3 / pointerdown remap); change = 1 guard (a tap inside a LIVE option's current rect is never re-aimed) + stale rects dropped on scroll; KIT.md §56.20 bullet in the branch. No UI / CSS change → no UI-tour frame touched (input only). Laws: 2/3 (the tier she taps is the tier played) ✔, 11 (one remap for every live frame) ✔.
d41c5b0b = FF of LIVE 0f13127a (ancestor ✔). 787be39f is on afd0e999 (= LIVE + test-newlife-pass r2).
| check | LIVE 0f13127a | d41c5b0b |
|---|---|---|
| ksz-lost-tap-reaim (own test, Fold + iPad, A swap / B empty room / C scroll) | FAIL 4 (A ×2 plays Nặng for a Vừa tap, C ×2) | PASS 0 |
| my probe = that test + case D (a DISABLED card moved onto the old place) | D: no click (disabled emits none) | A/B/C/D all ok both devices |
| ksz-late-tap (787be39f version, 144 taps, Fold + iPad @1) | tried 144, **lost 1** (iPad choice/3opt down 450 ms) | tried 144, **lost 1** (same row) |
| ksz-late-tap CONTROL (my copy with the touch removed) on d41c5b0b | — | lost 144/144 → the hand «selected» check is not vacuous ✔ |
| ksz-late-tap-real (old Hồi kết test) | missed 6/6 | missed 6/6 (stale on LIVE too → not counted, like ksz-late-tap before 787be39f) |
LOOK: my iPad lost shot (choice/3opt down 450): the 3-card hand «Lựa chọn 1/2/3» stands at the stage bottom, the story box above still empty (entry), no card selected — same row lost on LIVE.
Notes: (1) the author's «LIVE 143/144 vs d41c5b0b 144/144» does not reproduce here: both lose the same iPad choice/3opt 450 ms tap → the reaim is NOT the proof of that row; it is an open pre-existing fault (a tap during the hand's entry) → ticket for keeper 21, not this unit. (2) The scroll-drop did not cost the §56.20 rescue anywhere the scan reaches (late-tap equal both sides, case B ok).
### VERDICT 787be39f (test-only): ★ PASS — it reaches 144 rows (was «none»), the control proves its check, it catches a real LIVE fault. LAND READY review/test-ksz-late-tap-reaim 787be39f (ancestor afd0e999 → lands right after test-newlife-pass-rv13).
### VERDICT d41c5b0b: PASS on review gates; **LAND READY only after the B-QC-5 QC line** (none in FOREMAN_B_STATUS at 11:00Z). Ticket → keeper 21: iPad choice/3opt hand, finger down 450 ms after showModal = lost (LIVE + branch).

## REVIEW 4 — coop W8 r5 review/coop-thin-g-relive-r3 f691e2e2 (B-COOP-THING-8; fix of B-RV-11 REVIEW 9; B-QC-2 QC PASS on LIVE 0f13127a)
KIT CHECK: reuses kitTitle (KIT 48.2 post word) through j8 rkWordP; new j8 helpers rkRow / rkHas / rkWordN / rkWordP = ONE rank-reader set (no UI part, no CSS). Laws: 6b (a real person always has her real rank / post word) ✔ · 11 (every rank reader on one helper set + a source-discovering scan) ✔ · 1 (host and her phone fill the rank by the SAME rule: room P.rank → origin rank → 0 = RANK_FILL) ✔ · 4 (no number typed; rank from P / origin) ✔.
Merge on LIVE 0f13127a = **review/coop-thin-g-relive-rv13 82e15084** (assemble.py conflict = order only → union: branch list incl. jbalpr.js after jbal.js + LIVE jsummon.js before jkactcol.js; built files rebuilt; 157 files vs LIVE; ancestor = origin/main). Local Worker: coop/worker `npx wrangler dev --local --port 8787` (THINMAX 13).
| check (rv13 merge) | result |
|---|---|
| rank-reader-scan | A 0 throws · B 0 rank throws · C 0 (11 number readers) · D every rival ranked start + 4 weeks (10/10 ×5) · page errors 0 → PASS (author LIVE: A11 B11 C5) |
| rankless-scan | PASS (42 → 51 people, 32 → 41 rankless named, 0 throws; posts «Tổng quản thái giám», «Thái y», «Cung nữ tam đẳng» …) |
| rank-fill-scan · one-core-guard | PASS · PASS (fails 0) |
| coop-thin-g level 13 ×10 (5 swap 0 + 5 swap 1, one at a time) | **10/10 PASS** (31/31 ×9, 32/32 ×1); «G10 keeps a rank» ok ×10; «G10 host stores her new person with a rank; per-tick readers» ok ×10; «G10 no page error … 10 s of her new life» ok ×10; «no page errors» ×10 (REVIEW 9: 1/10 page errors) |
| my RANKS[ audit (python over dev/build/j*.js) | 278 raw reads; 94 guarded / literal; 184 unguarded = her own S.rank (filled at store + RANK_FILL), loop indices, and consort-only lists (rivals / k61Kind==="consort" / promotions / housing logs inside try) → safe by the invariant proved by case D + G10, not by a guard each. Accepted: the brief's «consort-only reads» rest on that invariant; any NEW reader over a non-consort must use rkRow/rkWordP (rank-reader-scan discovers it from source). |
| UI tour: servant / court card (rankless-card-tour, Fold + iPad, LIVE vs branch) | same card both sides: «Giáo tập ma ma · Tống ma ma · Tống Quế Chi», kit figure frame, Giao thiệp 2/2 plaques Biếu / Hỏi chuyện, errs [] — no visible change (fix is internal, as the author said). Pre-existing, not this unit: iPad «Dạo này» line cut at the frame edge («… với nà»). |
B-QC-2 (FOREMAN_B_STATUS L1597): QC PASS on review/qc-coop-thin-r3-m e884b3b3 (same merge), 18 hooks PASS, perf ≈ LIVE.
### VERDICT: ★ PASS → LB-1: LAND READY review/coop-thin-g-relive-rv13 82e15084. FOR LANDER: the co-op Worker must be deployed with the branch (THINMAX 13 + presence + ranges, coop/worker) at the same time as the site (author's land note, reports/b-coop-thing.md).

## REVIEW 5 (partial, newlife chain) — batch1 791cd492 + b-newlife-faults cc73ff72 (B-NEWLIFE-1/2, B-KIT-D-6; test-only)
Runs (LIVE = LIVE 0f13127a's own test copies on LIVE build; branch = batch1 tree; @1, http):
| test | LIVE Fold / iPad | batch1 791cd492 Fold / iPad | cc73ff72 (on LIVE bd4e5a98) |
|---|---|---|---|
| word-clear-wit | 35/35 / 35/35 (author's «LIVE 19/24 FAIL» did not reproduce) | **1 of 3 Fold runs exit 1 «new-life pass NOT idle … stuck:true, title «Tiền truyện · Cung nữ tuyển vào cung · 4/4 | …»»**, 2 of 3 35/35; iPad 35/35 | = batch1 file |
| modal-open-buoi | FAIL 1 / FAIL 1 | FAIL 1 / ALL PASS | = batch1 file |
| tutorial | «tour did not start» / same | crash (Node error) both | **r2: fails 0 Fold + iPad** ✔ |
| temper-perception | FAIL 4 | FAIL 4 (not claimed) | = batch1 |
Finding for the chain (not yet a verdict): the shared pass now REPORTS a stuck boot (good, REVIEW 1), but on Fold it ends stuck on the opening's own «Tiền truyện · … 4/4» card about 1 run in 3 → the pass does not always recognise that card as the playable opening (selxDaysOn() false at that instant?) → flaky exit 1 in every migrated test. The tip (0e6453cb newLife) must show word-clear-wit Fold ×5 + tut-replay Fold ×5 with 0 stuck.

## REVIEW 4b — coop W8 restack on LIVE bd4e5a98: review/coop-thin-g-relive-rv13b 3dfba227 (asked by LB-1; code owner B-COOP-N14-1 adopted it)
= 82e15084 + merge LIVE bd4e5a98; the one logic conflict dev/build/j23.js: W8's artLessonGain(m,g) (F5 host callback) now reads LIVE law1-rolls roll(BAL.odb.j23.rlTop) / roll(BAL.odb.j23.rlTop_2) (jbal2 j23:{rlTop:30,rlTop_2:50} = the old 30/50, no number change); assemble union; rebuilt. FF of LIVE bd4e5a98.
Gates on 3dfba227: f-odds-typed Fold+iPad PASS (static typed odds 0) · f-law1-rolls rc 0 · one-core-guard PASS · coop-thin-g level 13 swap 0 31/31 · B-QC-2 QC PASS (18 hooks, perf = LIVE, teacher-lesson probe ×300/device 0 errors / 0 NaN).
### VERDICT: ★ PASS → LB-1: LAND READY review/coop-thin-g-relive-rv13b 3dfba227 (replaces 82e15084). Worker deploy (coop/worker THINMAX 13) = MAIN 221 go-live step.

## REVIEW 2 r3 — K-END-FIT r3 review/kit-end-fit-2 fcd0c877 (B-KIT-PK-5; KEEPER OK keeper 21; fix of REVIEW 2 item 1)
Test tree (local): fcd0c877 + merge LIVE bd4e5a98 (built-only) + review/e2-n22-endcard-3 f5854594 (assemble union jendcard.js + jrebirth.js), rebuilt. Runs one at a time.
| check | REVIEW 2 (5408d1b6) | r3 (fcd0c877) |
|---|---|---|
| n22-endcard-fit Fold ×5 | FAIL 1/48 in 2 of 3 runs | 48/48 ×4, **FAIL 1/48 in run 5: ge-giu-dead max kpmain 706/629, picture 56 px (min strip, not OUT)** |
| n22-endcard-fit iPad ×3 | 48/48 | 48/48 ×3 ✔ |
| end-fit-scan Fold + iPad | scroll 0, shrunk 0 | 35 frames, scroll 0, shrunk 0 ✔ |
Code (1 line, jksize kszTextFirst3): a button-only .k3foot frame starts the ladder also when .k3right overflows — right for the traced late pass; the remaining run shows another late order (picture at the 56 px floor, text 77 px over, no picture-out step).
### VERDICT: FAIL (1) → B-KIT-PK-5 (+ Foreman B c3) — much rarer now (1 in 5 Fold runs vs 2 in 3).
1. Fold end card still scrolls in 1 of 5 runs: ge-giu-dead max, text kpmain 706/629 with the scene picture left at its 56 px floor (never stepped OUT). Same family as item 1 (picture-out must win whenever text still overflows after the strip/min step, in EVERY late pass, whatever the order: late picture load, 350 ms pass, .kszbs set before/after). Proof on r4: n22-endcard-fit Fold ×8 + iPad ×3 all 48/48 (one at a time), end-fit-scan 0/0.

## HANDOVER (B-RV-13 → B-RV-15, opened by Foreman B c3) — 02/12 ~12:05Z, ctx ~41 % (START ~4 %)
DONE (verdicts in this file): REVIEW 1/1 r2 test-newlife-pass (PASS, landed in bd4e5a98) · REVIEW 3 test-ksz-late-tap-reaim 787be39f (PASS, LAND READY; superseded if the newlife-chain tip lands — it carries the same ksz-late-tap.js) · REVIEW 4/4b coop W8 r5 → LAND READY review/coop-thin-g-relive-rv13b 3dfba227 (B-QC-2 QC PASS) · REVIEW 2 / 2 r3 K-END-FIT (FAIL → B-KIT-PK-5).
OPEN for B-RV-15:
1. K-LOST-TAP-REAIM d41c5b0b (REVIEW 3): review gates PASS; send «LAND READY review/kit-lost-tap-reaim d41c5b0b» to LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK once B-QC-5's QC line arrives (check it is still FF of LIVE; LIVE is bd4e5a98 now → if not FF, ask keeper B-KIT-ROWS-21 session_01N1tNP4PRfEpRyu2w6wX6BL to restack). Ticket already with keeper 21: iPad choice/3opt hand 450 ms tap lost on LIVE + branch.
2. NEWLIFE chain → ONE LAND READY on the tip: batch1 791cd492 → b-newlife-faults cc73ff72 (tutorial r2) → test-newlife-2 831b43e4 (temper, on batch1) / test-newlife-3 0e6453cb (newLife entry, on cc73ff72). Author now B-NEWLIFE-3 session_01N1tNP6coPkppNSD15cqXaD (has the «stuck on Tiền truyện 4/4» item). Gate: word-clear-wit Fold ×5 + tut-replay Fold ×5 0 stuck; tutorial Fold+iPad fails 0; modal-open-buoi / temper-perception: no worse than LIVE (LIVE: mob FAIL 1 both, temper FAIL 4); ton-exact N=8 both. My REVIEW 5 table = baseline.
3. K-END-FIT r4 from B-KIT-PK-5 session_01N1tNP6rTAxkcG8mPn4837h: gate above (Fold ×8 + iPad ×3, end-fit-scan) + one Fold/iPad LOOK at a ge «max» card. Build the n22 tree as I did: branch + merge LIVE + merge origin/review/e2-n22-endcard-3 (assemble union: add jendcard.js after jend.js, jrebirth.js at the end), build_site.sh, serve the tree with python3 -m http.server, `DEV=Fold node dev/test/n22-endcard-fit.js http://127.0.0.1:<port>/index.html <out>`.
4. coop N14 review/coop-n14-keepgap c8ccb44a (= 3dfba227 + N14) will come from B-COOP-N14-1 session_01N1tNP5r7oS5CmFc8YDQZxd: thin-g needs a local Worker (`cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`, then `node dev/test/coop-thin-g.js http://127.0.0.1:8787 13 <swap>`; one browser test at a time).
Tools I used (copy if useful): handover push = fetch `+branch:refs/remotes/...` under flock (the plain refspec is rejected as non-FF on the shallow clone), reset, re-append, push.
