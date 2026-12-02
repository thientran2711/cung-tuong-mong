depth 1, START_CTX ~0%
PRIORITY #1 CHECK: FOREMAN_B_STATUS B-QC-2/B-QC-3 lines (method copied) | LIVE b11f392e | claims B-QC-4.
# B-QC-4 report
## review/kit-frame-ratio b3c9767a + review/kit-frame-ratio-2 957cccea (unit 2 is on unit 1, already on LIVE b11f392e: no merge needed; one QC covers both)
- quickcheck.sh: core gates PASS except G4 96-noise-hygiene = known LIVE j52.js:55 text leak (static TEXT-HYGIENE FAIL 1; noise-day is advisory: 0 full days, robot lives ended early). Gates dir kept: /home/user/wt/qc-keep/957cccea-gates/.
- perf 5+5 interleaved, iPad CPU x4 (new/LIVE medians): render 308/314 ms, tab 473/510, buoi 1977/2188, tasks>200 28/32, worst 2346/2195, open 2457, old save ok, 0 page errors. QUICKCHECK PASS. (First run, median of 3: render 307/316, tab 463/508, buoi 2465/2127, tasks 44/44, PASS.)
- frame-ratio-scan: Fold 755x1000 17 frames FAIL 0; iPad 1180x820 11 frames FAIL 0 (44 mini-game plates reported apart). (iPad first run cut by my own 1500 s timeout, rerun with 3300 s complete.)
- mg-allkinds 13/13 PASS, kg82-phase 7/7 PASS.
- mg-back FAIL 2/12 (checks 1 «Quay lại» in header jts, and 6 jtd __mkAt) on the branch 3 of 3 runs, AND IDENTICALLY on LIVE b11f392e (2 runs, same 2 checks) -> pre-existing, not a branch fault.
- NOT run: kit-mg-intro, tut-replay need arguments (crash on no args); not done.
Verdict: QC PASS (both units).
## Restack update (12/02/2026): review/kit-frame-ratio 9ca2356f + review/kit-frame-ratio-2 37e62471 (FF on LIVE fd1d6205, rebuilt, only CTM_BI differs)
- kit-mg-intro Fold 755x1000 + iPad 1180x820: ok intro both (rc 0).
- tut-replay <url>/_aa.html <WxH@2> N: 0/N «no replay button» on Fold AND iPad (new-life popup «Vào cung» still open; harness did not pass it) — IDENTICAL on LIVE fd1d6205 (2 runs x 2 devices) = not a branch fault, but the test never reached its checks; exact command asked from B-FRAME-1. UNPROVEN, not PASS.
- Full quickcheck (core gates + perf) was run on 957cccea (b11f392e base); not re-run on 37e62471 (LIVE only moved to fd1d6205 + nit); say if you want it.
- tut-replay CLOSED (B-QC-4): no other command exists (B-FRAME-1 never ran it); also tried file:// base = same 0/N «no replay button» (popup «Tiền truyện · Ngày thứ nhất — Nhập cung» / «Vào cung» not passed) → tut-replay harness is broken on LIVE fd1d6205 itself (ticket for Foreman B). Tutorial coverage = frame-ratio-scan section tut (Fold 0 FAIL, iPad 0 FAIL on 957cccea; B-FRAME-1 15 Fold / 7 iPad Lời dặn cards on the restack). Branch does not touch jtut / ☰ menu / new-life popup.
## review/kit-raw-id-name-rv12 f9772fad (FF of LIVE 1dfa1331, no merge)
- SAME-CODE: source delta (j72 / jmem / jtabs / dev/test/kit-raw-id.js) = B-QC-2-PASSed 1efd0a4e: jmem, jtabs, kit-raw-id.js md5-identical; j72 delta (changed lines) md5-identical (file differs only because LIVE touched j72 between b11f392e and 1dfa1331).
- quickcheck.sh: QUICKCHECK PASS, core gates PASS (18 hooks incl. 96-noise-hygiene, 96-kit-std-scan; the old j52.js:55 leak is gone on LIVE 1dfa1331), gates kept /home/user/wt/qc-keep/f9772fad-gates/.
- perf 5+5 iPad CPU x4 new/LIVE: render 315/295, tab 487/528, buoi 2354/4170, tasks>200 37/52, worst 2986/4375, open 2376, old save ok.
- kit-raw-id Fold + iPad: R1 0 / R2 0 / R3 0 (91 views, 9 keys each) ALL PASS.
## review/test-newlife-pass c492ae23 (test-only: dev/test/lib/roulette.js, dev/test/tut-replay.js, reports; 3 files vs base LIVE 1dfa1331; game code untouched)
- tut-replay Fold 755x1000@1 N=5: ok 5/5, bad [], oldOk true, errs []; iPad 1180x820@1 N=5: ok 5/5, bad [], oldOk true, errs [] (was 0/N on LIVE before this change).
- ton-exact-scan N=8 Fold + iPad: FREE_ton_with_payment 0, NOTE_in_gain_row 0, errs [], rc 0 (both reach the checks).
- Built tree = LIVE 1dfa1331 game code (main has since moved to 0f13127a; not re-based, test-only).
## review/kit-flip-move-r9 98b31260 (card r10; FF of LIVE 0f13127a; game code = 928fd666, 98b31260 only edits dev/test/dialog-fixed.js)
- quickcheck.sh on 98b31260: QUICKCHECK PASS, CORE GATES PASS (18 hooks incl. 80-dialog-fixed, 90-button-crawl). Gates kept /home/user/wt/qc-keep/98b31260-gates/.
- perf 5+5 interleaved iPad CPU x4, new/LIVE medians: render 341/294, tab 577/520, buoi 4459/4696, tasks>200 56/55, open 2631, old save ok. Per-run tasks new [60,57,40,54,43] vs LIVE [55,69,45,67,49]; worst task new [6465,3808,2046,2606,4344] vs LIVE [3398,5356,3241,3852,2663] (overlapping).
- NOTE: render median is higher on r9/r10 than LIVE in 4 of 4 5+5/3+3 measurements (335/284, 346/306, 338/337, 341/294 = +0..+16 %), always inside the gate; a mild consistent render cost, worth a look by the keeper (kitHandBigPlace K-FLIP-GROW).
- On 928fd666 (before the test fix): G4 80-dialog-fixed 6 FAIL = test encoded old square-card canon (keeper 20 diagnosis; LIVE passes because LIVE still has the square card) → fixed on 98b31260. G4 90-button-crawl: quickcheck run 1 dead button fold·selx «Cất đồ, ra Tiền sảnh»; A/B alone r9 round 1 PASS (106 taps), round 2 «vacuous home» harness flake (re-crawl also vacuous); LIVE passed 2/2; on 98b31260 the quickcheck crawl PASSED → not reproduced (flake). perf day-life longTasks200 83 > ceiling 72 in one 5+5 run on 928fd666 (medians 56/57) did not recur on 98b31260.
## review/kit-act-art-kppb-4 91fea8b3 (on act-art 35e11e46; merged on LIVE bd4e5a98 = c8791a91, only index.html/sw.js conflicted, rebuilt)
- quickcheck.sh: CORE GATES PASS (18 hooks, gates kept /home/user/wt/qc-keep/c8791a91-gates/); perf median-of-3 FAILED longTaskMaxMs 5251 > 5000 (one spike); perf 5+5 interleaved iPad CPU x4 new/LIVE: render 323/322, tab 547/572, buoi 2759/2713, tasks>200 55/60, worst 3402/5512 → QUICKCHECK PASS (spike = noise, LIVE per-run worst 4935/4537/5657/5926).
- kit-person-panel Fold 755x1000 + iPad 1180x820: ran (rc 0), Thái hậu info tab ovf false, scroll [], nameCut 0.
- act-art-scan (walks built site from disk): Fold count REAL 75 / PH 58 / NONE 2 / OVF 0; iPad REAL 67 / PH 37 / NONE 2 / **OVF 1**: «Hậu cung › Phi tần › thẻ Giao tình: Tìm gặp / dò nơi ở · Tùy duyên · 1 khắc» (host kppbtns, cls kbtn kppb, scout=3): STABLE 3/3 runs. The unit's claim was iPad OVF 4 → 0. PH/NONE are art-pending, not this unit.
## review/kit-ef-nbsp a055ba43 (base bd4e5a98; merged on LIVE e070cba6 = 80c9b8a4; delta = j63.js 1 line + KIT.md + dev/test/kit-ef-unit.js)
- quickcheck.sh: CORE GATES PASS (18 hooks; gates /home/user/wt/qc-keep/80c9b8a4-gates/). QUICKCHECK script FAIL on perf absolute ceilings only: median-3 (new/LIVE) render 377/307, tab 516/565, buoi 2483/2679, tasks>200 70/73, «day life longTasks200 81 > 72» + «longTaskMaxMs 5301 > 5000»; 5+5 interleaved: render 327/269, tab 557/509, buoi 2450/2370, tasks>200 54/60, worst 5171/4412, «day life 79 > 72» + «5171 > 5000». LIVE per run tasks [60,72,46,39,80] and worst up to 4849: LIVE itself reaches the 72 day ceiling, new per run tasks [79,44,54,65,54] worst [5161,3759,5171,8147,5540]. Medians of new tasks ≤ LIVE in both measurements; delta cannot touch long tasks (one stat-nbsp line in j63) → judged box noise, not a code fault, but the script result is FAIL.
- kit-ef-unit Fold + iPad: PASS (iPad 1180x820 PASS, bad=0 on every width).
- kit-hand: FAIL 1 «ipad c2a text unscrolled» on the branch (2/2) AND identically on LIVE 6c72039e (A/B) → pre-existing.
- old save ok.
## kit-ef-nbsp a055ba43 perf RERUN (merged on LIVE 6c72039e = 56b637ab; 5+5 interleaved, iPad CPU x4, same box, same run)
- medians new/LIVE: render 311/305, tab 487/561, buoi 5444/4441, tasks>200 59/72, worst 3635/4882, open 2496, old save ok.
- per run tasks>200 / worst ms: NEW [37/2097, 38/2566, 73/4624, 45/2645, 80/5211] vs LIVE [50/4411, 45/2264, 68/4367, 76/5353, 82/5560].
- script flagged «day life longTasks200 73 > 72» and «80 > 72» (new); LIVE in the SAME run is at 76 and 82 (> 72 as well, 5353/5560 > 5000 worst) → the day-life ceiling is tripped by the box on both columns; new median tasks 59 vs LIVE 72. Strict script result FAIL (ceiling) — both columns posted for the reviewer.
