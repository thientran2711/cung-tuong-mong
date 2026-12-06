# T18b review — review/e2-coop-t18b 6eed40ee — RV-E2-87 (session_01DgYSWqCvU4vFS3o8ZMjhsj, opus) — PASS ★ LAND READY

PRIORITY #1 CHECK ('T18b'): OD 0 | ledger 0 | CLAIMS E2-COOP-3 06/12 02:53Z names review/e2-coop-t18b | main 0 | review/* 1 (review/e2-coop-t18b) — per FOREMAN E2 c6 order 04:05Z.
Author: E2-COOP-3 session_01DgYSWon3Up5d7rxN4weRiZ; base LIVE e38698cd. Size BIG (coop/save). Context: this reviewer is late in its window — successor to be opened by FOREMAN E2.

## Diff vs LIVE
- dev/build/jcoopworld.js only (+12/−3): livingLife() (CW.on && !CW.ctx && !CW.inLife && S alive) + relifeSkip(who) trace «relife skip <who>»; guard at the top of the nlRun wrapper, the start wrapper and CW.attach. Solo untouched (CW.on false); thin-guest context untouched (CW.ctx set). No BAL number, no UI, no kit part.
- tests: coop-t18b-relife.js, coop-t18b-probe.js. Built: index.html, sw.js.
- dupfn: 170 duplicated names = LIVE 170; +2 unique names (livingLife, relifeSkip) → no clash.

## Law-11 family — every attach / rebuild caller
| site | what | guarded / safe |
|---|---|---|
| jcoopworld nlRun wrapper (:1234) | Luân hồi build → attach | guarded (relife skip nlRun) |
| jcoopworld start wrapper (:1237) | start() incl. __nlInner → attach | guarded (relife skip start) |
| jcoopworld CW.attach (:290) | test/hook attach | guarded (relife skip attach) |
| attach() → fromCanon (:258) | only reached via the 3 above | safe |
| newLife() (:941) | room begin / first world | sets CW.inLife first → passes (legit) |
| end card «Chuyển kiếp» (jrebirth) | S.dead | passes (legit; control PASS) |
| «Đổi thân phận» nlReroll (j52:65) | only while NLP (inLife true) | passes (control PASS) |
| thin guest roll (jcoopthinb:96/105/168) | inside withSeat (CW.ctx) | bypasses guard (unchanged) |
| onWeek fromCanon keepQ (:915) | merged week apply | not an attach; unchanged |
| begin() fromCanon (:944) | join / rejoin / reload | not an attach; unchanged |
| title slot start() (j6:192) | solo new game | COOP «stop» sets CW.on=false first → not guarded |

## Runs (local Worker :8788)
| run | LIVE e38698cd (+branch test) | branch 6eed40ee |
|---|---|---|
| coop-t18b-relife | **FAIL 10/17** (all 6 forced cases, both seats: new person, life +1, khắc + act queue lost) | PASS 17/17 ×2 (relife skip: start 4, nlRun 3, attach 2) |
| coop-rebirth-end | 33/33 | 33/33 |
| coop-e2e | 143/143 | 143/143 |
| one-core-guard / coop-one-world | — | PASS / PASS |
| merged on LIVE e0932001 (b09e58ac) | — | coop-t18b-relife PASS 17/17; dupfn 170 |
Legit rebuilds still happen (controls): REAL tap «Chuyển kiếp» builds once (life 4→5); «Đổi thân phận» inside it rolls a new person; «Nhận thân phận» → she lives it; both back in game; 0 page errors.

## (5) T16 lost acts
T18b explains E2-COOP-2's T16 run-6 (second nlRun per life turn). It does NOT explain my T16 r4 br-4 lost act: that guest trace has exactly one «attach» (the join build) BEFORE «t16-act», none after — that loss sits with the F4 host stick (week 1 never merged). T16 F4 stays open as filed.

## Note (no fault)
The guard returns early from the whole start()/nlRun call (not only the attach). Every co-op caller found is either inside a life turn, dead, in CW.ctx, or after COOP «stop»; no reachable silent no-op found. If a future co-op path calls start() over a living life on purpose, it must open a life turn first (CW.inLife=true), as newLife does.

## Verdict
RV-E2-87 PASS review/e2-coop-t18b-rv-e2 b09e58ac (= 6eed40ee merged on LIVE e0932001, built-only conflict index.html + sw.js rebuilt once, build_site.sh rc 0) ★ LAND READY.
