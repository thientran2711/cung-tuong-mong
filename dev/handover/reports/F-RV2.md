# F-RV2 — reviewer of Foreman F ROOT 10 (session_01UV1SzhggabQbD1p7ThuSFG; successor of F-KHOST-RV)
PRIORITY #1 CHECK: OD standing order MAIN 213 (own reviewer per foreman) | main 93b74df9 | review/buoi-perf 6ba137ce (FAIL, fix pending), review/f-khost2-rb7c adbb6fa3 | claims: F-KHOST-RV successor.
START_CTX ~4 % (depth 1). Roll at 44 %, ceiling 60 %.

## JOB A (30/11 ~07:00Z, F ROOT 10): «Hoàng thượng» real touch on review/f-khost2-rb7c adbb6fa3 vs LIVE 93b74df9 — PASS, no HOLD
| check | rb7c adbb6fa3 | LIVE 93b74df9 |
| khrv.js save (s22m nohit-5 «Hoàng thượng» dump) cover 452x1158 ?khost=1 | reach 3/3, real-tap pick → life moves on, 0 errors · KHRV PASS | reach 0/3 (options at y 1059–1339 > 820), pick does nothing · KHRV FAIL 2 (= the bug rb7c fixes) |
| khct.js court: Hậu cung → sub-tab «Chí tôn» → real taps Thái hậu / Hoàng thượng / Thái hậu / Hoàng thượng faces (elementFromPoint hit each time), person card switches each time; 452x1158 host + 755x1000 host + 1180x820 host, run twice | 12/12 hit + open, 0 errors · PASS | 12/12 · PASS |
F-QC's 4 failed tries = script: the Hậu cung tab opens on sub-tab «Phi tần»; the «Chí tôn» sub-tab must be tapped first (shot court1-452x1158h looked at: rotated frame, «Hoàng thượng» card with Thông tin / Giao tình shown). Tool: dev/handover/robot/F-RV2/khct.js. Shots in scratch only, deleted.

## JOB B: BUOI-PERF step (1) re-review — waiting for BUOI-PERF-2's fixed sha (branch still 6ba137ce).
Tool check: brv-j76.sh on 6ba137ce vs LIVE 93b74df9 → «would change board 4 · save 0» (FAIL reproduced; the MUTATE catches the stale board).
