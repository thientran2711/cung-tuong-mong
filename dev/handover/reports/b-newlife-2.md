# B-NEWLIFE-2 (worker of Foreman B session_01N1tNP67UXbkeUFBekZPF13)
PRIORITY #1 CHECK: reports/b-newlife-1.md HANDOVER | review/test-newlife-pass-rv13 afd0e999, review/test-newlife-batch1 791cd492 | claims: B-NEWLIFE seat. START_CTX ~5% (est.), depth n/a (worker). LIVE = main 265b8b62 (served as file:// — a local http.server was refused by the sandbox classifier).

## JOB 1 — temper-perception root cause (answer: BOTH, one stale-test + one REAL GAME FAULT)
Branch review/test-newlife-2 831b43e4 (on batch1 791cd492, test-only). Fold 755x1000@2 on LIVE 265b8b62; the `i:-1` of batch 1 no longer reproduces (rival found i:2/3).
| # | finding | kind | evidence | status |
|---|---|---|---|---|
| 1 | fresh() ran nextBuoi() x3 + Q.length=0: the 3rd call (buổi 3 → end of day) queues the NIGHT choice card, Q.length=0 threw it away → nfX stays «open», nfDayHeld() true, EVERY door «hết khắc buổi này» with used=0 | stale test (state-prep) | DBG: runs landing on buoi 3 → held:true nfX:open; runs on buoi 0 → locks false (flaky because the pass leaves a different buổi) | FIXED in 831b43e4 (fresh = used=0, buoi 0, drop open night hold; no turn) |
| 2 | stage swipe then tap on the figure while stage still animating | stale test | tap:true but no focus card | settle wait added; gateNo still fails (see 4) |
| 3 | **REAL GAME FAULT**: the open provoke way shows «cớ: oán 45, tính xảo quyệt» (raw number) — rule E2-N1-RIVAL-5 / law «no raw numbers» says «cớ: oán nàng». Source dev/build/j95.js:92 `parts.push(\`oán ${oa}\`)` (+ `ghen ${gh}`, `ghét (thiện cảm ${af})`) fed to jtperc.js:181 `cớ: ${why}` | game code → CODE SEAT, not me | gateYes now LANDS (rel -10, judged by v2, Sổ line true) and fails ONLY on the cớ text | open |
| 4 | gateNo (first case after the pass): token tap returns true but no person card opens (focus:false, curPeople has no kind=rival row for __tv); gateYes (2nd case, same code) opens | unknown (test timing vs game) | GN probe x2 | open, not claimed |
| 5 | label case flaky («no list») 2 of 6 runs | unknown | runs | open |
temper-perception is NOT claimed fixed (Fold: eaHook/math/npcMood/oldsave PASS, label flaky, gateNo/gateYes FAIL). iPad not run.

## STOP (brief rule): item 3 is a game fault → report to Foreman B for a code seat. Jobs 2-4 (one newLife entry, scan ~9 + wrangler, batches 2+) NOT started by me this session (stopped at the fault per brief; context ~35%).

## HANDOVER
Done: JOB 1 analysis + test fix 831b43e4. Next: (1) code seat: j95.js:92 raw numbers in the cớ reason (and every «oán N» consumer: grep `oán \${`); then re-run temper-perception gateYes. (2) worker: find why gateNo's first card does not open (compare with gateYes), de-flake label; run iPad. (3) newLife entry unify boot-life + passNewLifePopups. (4) scan ~9 own-start + wrangler. (5) batches 2+. Scratch drivers: run test as `node dev/test/X.js file:///<repo>/index.html out WxH@2`.
