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
