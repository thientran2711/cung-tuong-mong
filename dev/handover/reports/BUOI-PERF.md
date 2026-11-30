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
