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
