# F-L7 — L7 bundle-z perf FAIL (room-bg) — verdict: NO FAIL, already LIVE

Seat: F-L7 session_01UV1Szkm56MiNf8rCvcoiAN (worker of FOREMAN F ROOT 10), depth 1, START_CTX ~4 %. 11/30/2026.

PRIORITY #1 CHECK: TASKS_OPEN L7 (stale row) | MAIN_STATUS L1808 (MAIN 213 perf-gate rule, LC48 bisect «no unit of bundle slower»), L1912 (LC48 READY bundle-w e4d1082a), L1914 (MAIN 214 PUSHED e4d1082a 07:26Z), L1915 (LC48 POST PASS), L1842 (lr17 2f501f8d carries PREG-DUE r3) | main e4aca93f | review/lc48-bundle-z 43f58359, review/lc48-room-bg ac316ecc, review/room-bg caaabf31, review/room-bg-rv209 370dc37e (all superseded) | claims: F-L7 only.
KIT CHECK: no UI part touched (measure only; no source change).

## (1) What is LIVE (origin/main e4aca93f)
| bundle-z part | LIVE? | how / sha |
|---|---|---|
| room-bg (nền phòng, jcdn part 3 + j11 pxBgRetry, KIT §102.7) | LIVE | bundle-w e4d1082a (MAIN 214 push 30/11 07:26Z); `git merge-base --is-ancestor e4d1082a origin/main` ✓; pxBgRetry in j11.js on main |
| «Về phòng» never blocked (vephong r3, homeLater) | LIVE | bundle-w e4d1082a; homeLater in jplrule.js on main |
| result gọn r8 | LIVE | bundle-w e4d1082a; r9 e5f21073 (contains r8) also LIVE (LC48 rgon9 7914b64d) |
| UI5k3 3f26f6c3 | LIVE | bundle-w e4d1082a |
| preg-due (in bundle-z 43f58359, dropped from bundle-x/w) | LIVE | lr17 2f501f8d (PREG-CARD + PREG-DUE r3), MAIN 213 05:58Z |

Nothing of bundle-z is left off LIVE. review/lc48-bundle-z 43f58359 and the room-bg branches are obsolete (do not land).

## (2) Was the perf FAIL real? — No (tool noise)
The FAIL (quickcheck day-life tasks>200: 65 vs 33) came from single non-interleaved runs with the old abort-all route. Already on the record: LC48 bisect found LIVE alone at 28–103 tasks>200 on one box; bundle-w then passed the interleaved gate (6+6: render 331/356, tab 679/661, buổi 2469/2567, tasks 57/71 = +25 % < 30 % rule).

Re-measured like-for-like here: the build just before the bundle (93b74df9) vs the bundle (e4d1082a), same save per life, seeded random + frozen clock, iPad Air CPU 4x, 8 buổi turns, CDN pictures through the disk cache (`--net`, lib/cdn-cache.js from review/buoi-perf-2-rv3), alternating old/new.

Run 1 (dev/measure/buoi-replay-ab.js, 4 lives × 2 reps): pooled median per-life delta new−old: task −245 ms, script +384, layout −7, style −89, passes 0. One life +44 % (passes 20→27) — see run 2: that is game content, not cost.

Run 2 (same tool + per-rep rows + renderHUD caller count, 5 lives × 3 reps = 15 plays per build):
| metric | old 93b74df9 | new e4d1082a | delta |
|---|---|---|---|
| task ms per board pass (median of 15) | 2206 | 2218 | +0.5 % |
| task ms (median of 15) | 27453 | 29264 | content-driven, see below |
| board passes (median) | 13 | 12 | −1 |
| cards per play (range, same saves) | 2–6 | 2–8 | game draw |
| task ms, 2-card plays (median, n 8 / 9) | 25594 | 26263 | +2.6 % |

Why per-life totals swing: the SAME build on the SAME save deals 2 to 6 (old) / 2 to 8 (new) cards across reps (timers / idle agent work), and every card costs extra board passes (~2.2 s each at CPU 4x). Example life 1: old reps 48.5 s (5 cards), 49.2 s (5), 37.5 s (6); new reps 51.4 s (5), 24.7 s (2), 52.9 s (6). Per-pass cost is the same on both builds in every rep (1823–2660 ms, no build pattern). All render passes come from render() (one caller signature, both builds) — no new render loop, no extra timer-driven repaint from room-bg (pxBgRetry) or homeLater. Errors 0/0.

Verdict: perf FAIL = tool noise. No root cause to fix, no code change. «NO FAIL — already LIVE (bundle-w e4d1082a)». review/f-l7 carries only this report.

## Tools / reproduce
- Worktree /home/user/wt/f-l7 (review/f-l7, sparse), scratch /home/user/wt/f-l7-out: old-93b74df9.html, rootB/ (= main assets + e4d1082a index.html), cdn/ cache, ab1.log, ab2.log, ab2.js (= replay-ab of buoi-perf-2-rv3 + `REP` per-rep JSON rows with renderHUD caller map, save dump save-*.json, `SAVEIN=a.json,b.json` to replay given saves).
- Suggestion for the perf gate (F, not done here): judge buổi A/B on task ms per board pass and on same-cards-count plays; totals per life follow the cards a turn deals.

## Handover
Done; nothing open. Context at finish ~10 %.
