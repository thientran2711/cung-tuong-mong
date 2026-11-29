# D-FINAL-LIVES — flight QA, D areas (findings only) — Foreman D c5
PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z/18:27Z | main LIVE c73c7c5d (frozen line) | review/* harnesses reused (no new harness): d-ps-rank 417c28f7 (d-ps-rank.js + scen), d-ps-gift 1e68da79 (gift-flow-ps.js), d-ps-heir-r1 4c2f221e (d-ps-heir.js + scen, qnull-net.js), d-ps-oan-sweep.js (on main) | claims: B-FINAL-LIVES (maid/consort/punish), E-FS1..9, F flight2 — not touched.
Session: session_01964izE8T27iFjvzGRKSTVN, START_CTX ~4 %.

## Setup
- Sparse worktree /home/user/wt/dfl at LIVE c73c7c5d; built index.html served by python http.server; harness files copied from the review branches (not committed). CDN host ctm-img…workers.dev is 403 here → pictures missing (not a stopper per earlier briefs).
- Runs: `node dev/test/d-ps-rank.js <url> <out> dev=both`, `node dev/test/d-ps-heir.js <url> <out> dev=both`, `node dev/test/gift-flow-ps.js --root . --dev fold,ipad --out <out>`, `node dev/test/d-ps-oan-sweep.js index.html`.

## Results on LIVE c73c7c5d (in progress)
| area | screen / case | Fold | iPad | note |
|---|---|---|---|---|
| RANK | exam pass (rank 2→3) | OK | … | |
| RANK | exam fail (cd 3) | OK | … | |
| RANK | «Để sau!» on window card → exam later from Hành sự card → rank 1→2 | OK | … | 2nd «Để sau!» tap logged DEAD once (fading card, harness retried, went on) — not a stopper |
| RANK | exam-close-x (✕/«Quay lại» mid mini-game) | harness STOPPER «loop» = FALSE ALARM | … | the first drive(max 4) cannot finish a mini-game by design; PSDBG rerun: «Quay lại» → next môn → «Xem kết quả» → page back («Người bên cạnh → Tiếp chuyện») |
| OÁN | C1 covKill at Sức 3 → «Sắp kiệt sức» first, alive | PASS | … | |

## Play-stoppers
None so far.

## BUG candidates (after flight)
- (none yet)
