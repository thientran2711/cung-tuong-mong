# BUOI-PERF (MAIN 210, F) — BUOI-PERF-2 report (session_01UV1SzgxJuevjYT1TJ5joQo, depth 8, START_CTX ~4 %)
PRIORITY #1 CHECK: OD/PROGRESS: PROGRESS_perf.md, PROGRESS_lag-play-2.md | main: jroute.js nextBuoi wrapper (the repaint), jrbatch.js (render hold, NOT used: WIP hold reverted), dev/tools/quickcheck.js | review/*: buoi-perf-wip (predecessor tools, reused), ag-deed-perf*, lag-play* (none touch this path) | claims: CLAIMS row BUOI-PERF = this seat.
KIT CHECK: no visual change (no kit part touched; board passes skipped only when the board would be identical).

## STEP (1) — RV READY: review/buoi-perf 6ba137ce (FF of LIVE 93b74df9)
Commits: tooling (quickcheck perfRuns buoiCards/layoutN/recalcN/layoutMs, report only, gate untouched; probe + caller tool from WIP) · test buoi-touch (real touch) · FIX jroute · rebuilt.
FIX (dev/build/jroute.js, one seat): the nextBuoi wrapper (rtRefresh; rtNpcMeet; render()) redrew the whole board after the turn's core pass already drew it. Now it redraws only when the board FINGERPRINT differs from the one taken right after the last real pass (Q length, S.P length, log seq/length, used, place, visit kind + people, turn/buổi, mg, dead, notices, #modal hidden/class, popIdx/popMsg, deck = route cards as JSON + other cards by id) or no pass ran inside the turn. On a skip the two NON-drawing steps of a pass run (jemo emoSee «who was seen» record, jdayq dqNextCue wait cue) so the save is identical. Same calls, same order — no hold, no reorder (the WIP hold's law-16 problem does not arise).
Why not «rtRefresh before the core render»: the core render sits at the end of j9 nextBuoi, under 30+ wrappers that run after it; moving the deck refresh in front of it still needs the repaint whenever those wrappers change the board, so the fingerprint skip is the narrow identical form of the same idea.
EQUIVALENCE (dev/test/buoi-render-once.js):
| check | lives × turns | result |
| RRCHK=1 in-page: at EVERY skip point render anyway, compare board (#hud/#stage/#panel/#next, data-kav stamp removed) + JSON ser() before/after | 12×16 + 8×4 on 98d3566b, 8×12 on a2e40e74 | 72 skips, 0 board change, 0 save change |
| cross-build (LIVE vs new, same seed) state hash every turn | 8×16 + 4×6 (98d3566b), 6×12 (a2e40e74) | identical every turn; board identical except life 0 in some runs: #next style="width:84px" = jdayq kitNextSize 600 ms timer firing before / after PLAY (page timing; also seen with equal render counts) |
| caught on the way | first guard (deck + Q only) | RRCHK found 1 skip that would change the board + save (jdayq «Có tin đang chờ» cue: #modal hidden after the core pass) → fingerprint guard + dqNextCue on skip; 0 since |
Board passes per 12 turns LIVE→new: 8→5, 9→6, 20→14, 25→16 (renderHUD count).
REAL TOUCH (dev/test/buoi-touch.js, Playwright tap on #next, shows cleared by lib/coop-clear): Fold 755x1000 + iPad 1180x820, 6 taps each, PASS both builds, 0 page errors; board passes / 5 buổi taps LIVE→new: Fold 10→6, iPad 10→9; Fold wall median 419→306 ms (no CPU slowdown).
A/B (iPad, CPU 4x, interleaved new/LIVE; probe ab1 98d3566b 5+5, quickcheck 14ff770d 3+3, quickcheck a2e40e74 5+5):
| run set | build | buổi ms, turns that left 0 cards | ≥1 card turns (ms / cards) | 0-card Layout / RecalcStyle counts |
| probe ab1 (98d3566b) | LIVE | 3068 1877 2339 1922 | 3951 / 1 | 83-92 / 177-234 |
| | new | 2019 2461 1698 1471 | 7319 / 2 | 59-97 / 121-234 |
| quickcheck (14ff770d) | LIVE | 1827 1951 | 4763 / 1 | 50-51 / 100-110 |
| | new | 1506 2376 1367 | — | 43-62 / 87-142 |
| quickcheck --runs 5 (a2e40e74) | LIVE | 2231 1769 1790 2004 1716 | — | 48-86 / 98-216 |
| | new | 1269 2188 1946 1428 | 6145 / 2 | 44-62 / 87-140 |
| POOLED 0-card (n=11 each) | LIVE median 1922 · new median 1698 (−12 %) | | ≥1-card turns: too few and not like-for-like (2 vs 1 cards); the board fingerprint costs 0.015 ms per pass (CPU 4x), so card turns are not made slower |
Gains are per buổi where the repaint is identical (about half the buổi turns here); turns where a wrapper changes the board keep their repaint (correct).
GATES: CORE GATES PASS (one-core-guard, rules-one-source, kit-conform, coop-one-world, 18 hooks) on 14ff770d and again on a2e40e74; QUICKCHECK PASS on 14ff770d (3+3) and on a2e40e74 --runs 5 interleaved (MAIN 213): render 302/283, tab 525/618, buổi 1946/1790 (median incl. one 2-card new run), tasks>200 44/38 (report only, < LIVE+30 %); open + old save ok. Re-based onto LIVE 93b74df9 (no conflict; LIVE delta in jroute/j6 is pregnancy text, not this path): build + equivalence re-run there: RRCHK 6×12 = 15 skips, 0 board / 0 save change; cross-build 4×12 state identical; every cross-build board diff = the 21-char ` style="width: 84px;"` of #next (kitNextSize timer).

## ROUND 2 — RV FAIL 6ba137ce (F-KHOST-RV: stale price line after a played j76 stand card) → FIXED, RV READY 3c0aca07 to F-RV2 session_01UV1SzhggabQbD1p7ThuSFG
Root: j76's INNER nextBuoi wrapper (j76.js:127) resets a played stand card's done AFTER the core pass; rtFp keyed non-route cards by id/name → skip → old «2 khắc (còn 4)» line.
Fix 838fb8fe: rtFp carries EVERY value field of EVERY deck card (one level: c/w/l costs, done, lock …) + EVERY value field of S (one level: HUD numbers, place, turn, buổi) + tab. 0.52 ms per pass at CPU 4x.
Law 11 scan (dev/test/buoi-wrap-scan.py): 37 nextBuoi wrappers, 8 INNER: j41 render+log · j42 render · j68 – · j76#1 render · j76#2 deck card.done (only card-state one) · j77 render · j70 Q · jmen Q; outer wrappers run after jroute's repaint (never hidden by its skip).
| check | before fix (6ba137ce) | after (3c0aca07) |
| MUTATE=1 RRCHK=1 (RV repro built in: j76 cards played before each turn) | RV: 3 skips, board would change 3 | 6×10: 0 skips (fingerprint moves → repaint kept) |
| RRCHK=1 plain | 87 skips 0 change | 6×12: 13 skips, 0 board / 0 save change (fewer skips: broader guard) |
New tool dev/measure/buoi-replay-ab.js: one save, both builds, one task per tap, CDP totals. 6ba137ce vs LIVE 93b74df9 (cards equal per life, 8 or 6 turns): task −873 / −1031 / −1153 / −1742 / −3676 ms, passes 11→7..10, 19→18, 17→12. Reps of the SAME build still end in different saves (timers / idle work), so rows are matched by cards count, not by save hash.

## STEP (2) — measured; first try dropped
CDP counts per buổi (iPad CPU 4x): 0-card turn Layout 43–97 / RecalcStyle 87–234 (Recalc 0.8–1.9 s, Layout 0.07–0.24 s); the 2-card turn 171 / 345 (Recalc 3.07 s, Layout 0.44 s). RecalcStyle, not Layout, is the big cost → (2) should start with style-recalc forcers: jscrv scrvPend (getComputedStyle(el).backgroundImage on EVERY element, at 50/160/360 ms after a screen change), jreveal krvTick (rects of grey faces on every mutation batch), jksize kitFrameTagAll → kszListCols3 (re-measures every non-qualifying .kfacts list on every childList mutation on iPad: data-kcols is never set for them, so the «:not([data-kcols])» test always matches), k3Shell / k3RW / kitTabStick / kcovMark / kfkSnap (predecessor table §2c). Plan: PROF=1 probe per caller → per-frame or per-change caching in each kit seat, law 11 table before/after.\nPROF=1 (3 runs, 93b74df9 + step 1) forced-layout owners per buổi, ms at CPU 4x: krvTick 372–414 · k3Shell 54–180 · k3RW 83–117 · kitTabStick 66–104 · kfkSnap 25–105 · kcovMark+kcovFind 100–170 · lay/lay2 22–56 · chipPlace cal 18–61 · scrvPend 18.\nTRY 1 (dropped, not committed): krvTick reads the grey-face boxes once per frame (rAF) instead of every mutation batch → replay A/B vs step-1 build: no gain (cards-matched life +313 ms; LayoutCount unchanged). Reason: that read is the frame's own layout done early; moving it does not remove a layout. ⇒ the win in (2) needs FEWER invalidations (writes after the first read in a frame: k3RW raFlush, kitTabStick renderAfter, kcov, chipPlace), not moved reads. Next: count layouts per caller with a write-after-read tracer (wrap getBoundingClientRect / offset* to log when the layout was dirty), then fix the writers that dirty layout after it in their kit seats.

## HANDOVER (BUOI-PERF-2 → BUOI-PERF-3; foreman opens the successor)
State: step (1) RV READY 3c0aca07 to F-RV2 (quickcheck.sh --runs 5 on it: see the line FOR RV below / my last message). Step (3) tooling done (quickcheck perfRuns buoiCards/layoutN/recalcN/layoutMs; gate split untouched per MAIN 212). Step (2) open: see TRY 1 + next above.
Worktree: /home/user/wt/bp (review/buoi-perf), scratch /home/user/wt/bp-out (logs, live html copies), handover wt /home/user/wt/bp-ho. If RV FAILs again: fix on review/buoi-perf on top, rerun MUTATE + RRCHK + buoi-touch, RV READY to F-RV2. If LIVE moves: cherry-pick the non-built commits onto origin/main, put the jroute fix commit LAST (the build line names HEAD), rebuild, commit «rebuilt», rerun RRCHK.

## Predecessor (BUOI-PERF-1) report — kept below
# BUOI-PERF (MAIN 210, F c7) — worker report + HANDOVER (rollover at START_CTX ~6 % + 25 %)
PRIORITY #1 CHECK: OD/PROGRESS: PROGRESS_perf.md, PROGRESS_lag-play-2.md (render chain, not buổi cards) | main: dev/tools/quickcheck.js step 3, dev/build/jrbatch.js (renderHold = the existing ONE-render seat, reused) | review/*: ag-deed-perf*, ag2-perf, buoi-transition*, robot10-lag, lag-play* (none touches the buổi card / double-render path) | claims: CLAIMS row = this seat.
depth 8/8 (worker; the foreman opens the successor).
WIP branch: review/buoi-perf-wip 3e505446 (FF of LIVE 98d3566b) — tools + an UNFINISHED fix; NOT ready for review.

## 1. 5-run A/B on LIVE 98d3566b (LIVE vs LIVE, quickcheck step 3 copy, iPad 1180x820, CPU x4): REAL, NOT FLAKE — content-driven
| run | A buổi ms | cards | A tasks>200 | B buổi ms | cards | B tasks>200 |
| 1 | 1965 | 0 | 39 | 1908 | 0 | 27 |
| 2 | 1581 | 0 | 39 | 2376 | 0 | 49 |
| 3 | 1964 | 0 | 51 | **4937** | **2** | 35 |
| 4 | 1701 | 0 | 32 | 1463 | 0 | 23 |
| 5 | 2043 | 0 | 47 | 1885 | 0 | 41 |
| median | 1833 | | 43 | 1897 | | 34 |
Same build both sides: the 4–5 s buổi is ALWAYS a turn that leaves cards (here «Có người bán tin» → «Mua tin» → «Tin mua được», jagknow); 0-card turns 1.4–2.4 s. tasks>200 swings 23…51 with the same build (selection-day life length; single LIVE-vs-LIVE runs even FAIL the gate: 46 vs 25).
Per-turn trace (dev/measure/buoi-perf-probe.js, TRACE lines + trace.jsonl): nextBuoi sync 800–1365 ms; card 1 chooseM 129 ms + 1287 ms of follow-up tasks; card 2 close 367 ms + 786 ms.

## 2. Root causes measured (CPU x4; profiles: buoi-perf-probe PROF=1 / CARDPROBE=1, callers: dev/measure/buoi-prof-callers.py)
(a) Every card close = one FULL board render() (closeModal / chooseM → render or renderSoon; 280–420 ms) + its layout + the mutation-observer readers ⇒ ~1.0–1.4 s main thread per card. The #modal veil is semi-transparent (board visible) so that render is SEEN — not removable without changing what she sees.
(b) EVERY buổi runs one WASTED render (two render() passes in one task, only the last painted): j9 core render + jroute.js:214 wrapper (rtRefresh; rtNpcMeet; render()). 250–460 ms per buổi. Other turn wrappers that re-render: j41 j42 j76 j77 jfe jkc jkc2 (scan in §3).
(c) Main-thread cost is dominated by FORCED LAYOUT: getBoundingClientRect 600–1160 ms self per buổi. Callers (one profile): k3Shell 196 · kszListCols3 via kitFrameTagAll MutationObserver 180+64 · krvTick (jreveal, runs on EVERY DOM mutation, measures every grey face) 167–275 · k3RW 83–114 · kitTabStick 35–97 · kcovMark/kcovFind 100–140 · lay/lay2 29–81 · kfkSnap 41–77 · scrvPend (jscrv getComputedStyle on every element) 87–541 self.
Reach guard (KIT 32.5d) not involved (F-KHOST counters).

## 3. Fix tried (WIP, jrbatch.js): ONE render per buổi turn (render-only hold RB.t around nextBuoi, flush once)
Scan (38 nextBuoi wrappers, script inline in report history): 9 call render(), DOM reads after the turn = #modal.hidden only.
Result: render passes per 12 turns halve (8→4, 20→10, 9→5). Equivalence test dev/test/buoi-render-once.js (same save, seeded Math.random, frozen Date/performance.now, render RNG on its own stream, 12 turns sync): 5 of 6 lives IDENTICAL state + board; 1 of 6 differs: the ORDER of two same-buổi log lines («Bên ngoài, hoa…» weather vs «Có người đến: Hỏi han sức khỏe») and, in an earlier run, R[11].rel −3 vs 1 — because render wrappers DO GAME WORK (jnsieve renderPanel nsOpen flushes records → hrec q stamp moves by one; a greet visit is logged from a render path). CONTROL (LIVE vs LIVE) passes state but shows rare board diffs at turns 10–11 (harness noise left).
⇒ NOT safe as is (law 16: changes order of what happens). Perf A/B after-fix NOT run.

## 4. Next for the successor (pick, then 5-run A/B after + core gates + old save)
1. Narrow (b): make jroute's post-turn render conditional / move rtRefresh into the turn BEFORE the core render (deck refresh), so the core render already shows it — no hold, no order change; re-run buoi-render-once (expect identical) and count renders.
2. (c) family = per-mutation layout readers: krvTick measures grey-face rects on every MutationObserver batch (jreveal) → measure once per frame (rAF) instead; kitFrameTagAll/kszListCols3 read layout inside a MutationObserver after writes. Fix in their kit seats (KIT §79 / ksz), law 11 table = callers above before/after.
3. Then 5-run A/B: buổi median + worst (split by cards 0 / ≥1), longTasks200, LayoutCount/RecalcStyleCount (probe now logs Performance metrics `met`), not bimodal by build.
Tools: `ONLYPERF=1 [PROF=1|CARDPROBE=1|RSCAN=1 RFULL=30] node dev/measure/buoi-perf-probe.js . <live index.html> --runs 5 --out <dir>` (built root; step 3 only). `node dev/test/buoi-render-once.js . <live index.html> --turns 12 --lives 6` (CONTROL=1 = live vs live).
