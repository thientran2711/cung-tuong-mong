# RV-E2-94 — review of co-op T16 (review/e2-coop-t16 87198ff0) — successor of RV-E2-87

depth 7 · START_CTX ~4 % of 1M (get_session read 0; own estimate) · roll point ~44 %, ceiling 60 %.
PRIORITY #1 CHECK: OD 0 | ledger 0 | claims E2-COOP-4 (author) + RV-E2-87 (archived, prior T16 reviewer) | main e0932001 (no T16 file there) | review/* review/e2-coop-t16 87198ff0 only | archive 0. Author brief + report carry their PRIORITY #1 line ✔.
KIT CHECK: reuses none — T16 touches no UI part (dev/test + dev/kit/KIT_REQUESTS.md only); kit-std-scan N/A (no UI hunk).
Coordinator: FOREMAN E2 c7 session_01DgYSWownrZ8V5EgY75p5mR (child of c6, verified via get_session).

## VERDICT: **PASS 87198ff0** (descendant of LIVE origin/main e0932001, ★ LAND READY — test/harness only, no game / built / sw / Worker diff)
One nit (non-blocking): N1 below.

## Setup
Sparse worktree /home/user/wt/rv94 at 87198ff0, assemble.py rc 0 (built from sources identical to LIVE e0932001: `git diff origin/main HEAD -- dev/build dev/index.html coop sw.js index.html` empty).
One local Worker = LIVE coop/worker (`wrangler dev --local --port 8788`, `{"ok":true,"v":"coop-2"}`), one co-op pair at a time.
Single-page probes run on `file://…/dev/index.html` (no http server needed).

## (1) F4 closed — br-2 / br-4 classified, LIVE twin
| check | result |
|---|---|
| `COOP_LIB_LIVE=<origin/main lib copy> node dev/test/coop-t16-br4.js` ×3 | **ALL PASS (4) ×3**, rc 0. T16 lib answers in 3 rounds (Fold + iPad, say 1 → plaque → ✓), REAL taps answer (say box → «Nhờ Cung nữ thân tín» → ✓) every leg |
| LIVE lib leg (info) | NOT answered in 40 rounds runs 1 + 3; run 2 «answered in 2 rounds» — but with the say box STILL up (d1 saying:true, kfoc 1 / kpk 1): LIVE's 4b/4c tapped elements under the say box (no on-top check) = a pass-through a player cannot make. So LIVE's lib both sticks AND sometimes passes through: harness either way; T16's 1r takes the say box first, on-top only. Author's «every run» is 2/3 here, class unchanged. |
| br-2 | accepted from author + RV-E2-87 rounds (coop-t16-br2 12/12, real-tap case); unchanged code since 239e9708 |
| case A / K-RING-ENC info lines | printed every run (GAME faults G1 2–2, G2 1–2 per run, K-RING-DLG-DETACH «NOT» line each run) |

## (2) KEY RISK — does any new lib step paper over a state a player cannot leave? **No.**
Own probe (scratch, not committed; kit-ring-boot real life at Thái y viện; page.touchscreen/mouse taps on the elementFromPoint-on-top element), Fold 755x1000 + iPad 1180x820:
| new lib step | REAL player (real taps) | T16 lib on the same forced state |
|---|---|---|
| 0b modal ring (spyPick «Sai … đi dò la», person pick): ✓ of lifted plaque | front tap → «Chọn» plaque → ✓ answers, both devices | answers in 3 rounds (__kringGoN 1) |
| 0b with the FRONT person's «Chọn» LOCKED (disabled) | front → ✕ → turn arrow › → next front → «Chọn» → ✓ answers | answers in 5 rounds (back + turn, then ✓) |
| 1r (i)+(ii) say box / plaque / ✓ in the place ring | br-4 real-tap legs (above) | br-4 bot legs |
| 1r (iii) card waiting while the ring holds her person → ring ✕ «Lui» | `.kring-x .kit-x` visible and on top (Fold 725,212 / iPad 1146,187); real ✕ → card shows → its ✕ closes it, both devices. Game test dev/test/dayq-ring.js (R1 real ✕ → card shows) **PASS 22/22** on this build | lib taps ✕ (__kringXN 1), ring unfocused, card on screen (shown:true). It waited while #kxcatch (the #rtoast catcher, jk4 KIT 32.10) covered the ✕ = same as a player whose first tap only closes the toast |
| does the T16 lib pass through K-RING-ENC (where it matters)? | residences, real taps 0/8 answered in-ring | T16 bot at residences 7/8 NOT answered in 40 rounds (1/8 answered through the normal say → plaque → ✓ path, same:true) — **sticks like the player, never passes through** |
Every new tap is gated by `top()` (elementFromPoint at the centre) or is on a ring the player sees; no hidden-element click added.

## (3) The two GAME tickets on LIVE e0932001 (real taps, Fold + iPad) — is the player truly stuck?
Escape probe: after the normal taps fail, a real player tries everything on top: card option → say box → «Tiếp» → plaques/✓ → ring ✕ → «Sang buổi»/«Chờ tin» → card ✕; logged buổi/place/Q/ring before → after each tap.
| ticket | reproduces | escape | **truly stuck?** |
|---|---|---|---|
| **K-RING-DLG-DETACH** (case A) | 7/7 legs (br-4 runs 1–3 + 4 escape legs) | screen = the place stage, grey «Người lạ» figure, NO ring ✕, NO card; «Sang buổi» drawn ENABLED but **14 real taps change nothing** (buổi 1→1, place same, Q 1, detached ring sel 0) | **YES — PLAY-STOPPER**: the day cannot move and the card can never be answered. (The dead-but-enabled «Sang buổi» is also the SANGBUOI-HELD family: the queue holds a card nothing paints.) Priority: play-stopper, before K-RING-ENC. |
| **K-RING-ENC** (residence) | br-4 G1 2–2 / G2 1–2 per run; my residence legs: real 8/8 not answered in-ring | ring ✕ → the card replays in her jdfv person view → «Tiếp» → «Nhờ Cung nữ thân tín» → ✓ → **answered 4/4** (r2, r12, r13, r32), Fold + iPad | **NO** — a real fault (the card does not play in the ring at a residence; G2 throws her pick away: law 3), but ✕ gives a way on. Normal priority. |
T16 does NOT hide them: br-4 prints both as GAME TICKET info lines every run; `T16B_STRICT=1` turns case A into a FAIL (LIVE twin); harness legs avoid residences but count them. In co-op the T16 lib sticks on a residence K-RING-ENC (step 1r (iii) only takes ✕ for an unseen card; the card there is dfSeen) → coop-emo-seat would show STUCK, not green. Note for FOREMAN: if K-RING-ENC is left open long, a lib step «ring encounter shows no plaque for N rounds → ✕» would match the player's real way on; not asked of T16.

## (4) Regression gates
- coop-emo-seat (local LIVE Worker): **4 × 28/28**, rc 0 (branch = LIVE merge 5ff22324 + 87198ff0, so this IS the run on the merge).
- one-core (law 4): N/A, no game number touched. dupfn: no game / built / sw diff → equal to LIVE by identity.
- Worker untouched (`git diff origin/main..87198ff0 -- coop/` empty).
- Laws 1–3, 5–7, 9–12: no player-visible change; KIT_REQUESTS entries are English repo text, filed for the kit keeper (law 9 route) ✔.

## Nit
N1. dev/test/lib/coop-clear-live.tmp.js (110 lines) is committed: a byte copy of origin/main's lib (diff = 0). The test reads COOP_LIB_LIVE from a path the runner places; a committed «.tmp» copy goes stale as soon as LIVE's lib changes. Lander or author: drop it (`git rm`) at land — not blocking.

## Scratch (not in git)
Probe /tmp/…/scratchpad/rv94-probe.js; residence/escape variant dev/test/rv94-br4res.tmp.js + dev/test/lib/rv94-live.tmp.js (untracked in /home/user/wt/rv94, never committed). Shots looked at: case-A stuck (Fold, grey «Người lạ», no ring, «Sang buổi»), K-RING-ENC G1 (ring holding a grey figure, no plaques, ✕ only), post-escape say box. No shots in git.
