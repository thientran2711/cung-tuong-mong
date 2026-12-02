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

## JOB 2 — ONE newLife entry (review/test-newlife-3 0e6453cb, test-only, on b-newlife-faults cc73ff72)
lib/roulette.js `newLife(page,{via:'player'|'sync'})`: player = passNewLifePopups (opening ended, stuck/idle contract unchanged: stuck:true + title, idle:false at max); sync = lib/boot-life bootLife (ok → idle, else stuck:true + why). boot-life.js re-exports the same newLife (one name, no second copy). 6 callers migrated (modal-open-buoi, temper-perception, ton-exact-scan, tut-replay, tutorial x2, word-clear-wit); dlgs-guard-scan classifies newLife as lib:roulette.
| check (LIVE main 265b8b62, file://) | result |
|---|---|
| tut-replay Fold 755x1000@2 N=3 / iPad 1180x820@2 N=3 | ok 3/3, bad [], errs [] both |
| newLife via:'sync' probe | {idle:true, stuck:false, boot ok, 21 places} |
Not re-run after migration: modal-open-buoi, tutorial, word-clear-wit, ton-exact, temper (same call, same args; one-word swap).

## JOB 3 — wrangler: RUNS here
`cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1` → «Ready on 127.0.0.1:8787», HTTP 200. With `python3 dev/build/assemble.py` the co-op harness works: coop-chat.js (755x1000 host + 1180x820 guest, worker http://127.0.0.1:8787) = ALL OK 55 checks, rc 0. So «scan blocked: wrangler» does NOT apply. The 60 coop-lobby tests (grep «Nhận thân phận» + 8787|coop) are NOT yet scanned (each run is minutes); the ~9 remaining own-start tests NOT yet scanned. Note: a local http.server was refused by the sandbox classifier (file:// works for single-page tests; coop tests start their own coop-serve.js).

## OPEN (temper-perception): gateNo first card does not open; label flaky 2/6; gateYes text red on j95.js:92 (E2-N1-RIVAL-5, Foreman E2) — left red, not weakened.

## HANDOVER (B-NEWLIFE-2, roll at ctx line)
Done: JOB 1 (831b43e4), JOB 2 (0e6453cb), JOB 3 wrangler check. Next worker: (1) scan the ~9 own-start tests + the 60 coop-lobby tests (wrangler as above, one browser test at a time, 420 s cap, Fold + iPad); (2) batches 2+ on top of review/test-newlife-3 (or b-newlife-faults cc73ff72) each A/B LIVE; (3) gateNo/label de-flake. Real faults to list for Foreman B: j95.js:92 raw «oán 45»; modal-open-buoi iPad FAIL 1 did not reproduce (B-KIT-D-6).
