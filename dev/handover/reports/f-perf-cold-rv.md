# F-PERF-COLD review — F-RV14 (reviewer for FOREMAN F c6, session_01UV1SzkXiQwAdopKBzr5qQK)
depth 5 · reviewed review/f-perf-cold ba77bc68 (FF of LIVE 48a27e70) → **PASS** · pushed review/f-perf-cold-rv = ba77bc68 (no reviewer commit)
PRIORITY #1 CHECK: worker report reports/f-perf-cold.md | main dev/site/rot.js, sw.tpl.js, assets.py ALWAYS | review/f-redtests-rv (same ALWAYS line, emo-anim/[a-z]+-act-) | claims F-RV14 = this seat.
KIT CHECK: no UI file touched (rot.js loader, sw, assets.py, tests, CHANGE.txt player line) — kit-std-scan not applicable.
NOTE: LIVE moved to 1dfa1331 (MAIN 221, 06:50Z) after the order; branch is FF of 48a27e70, not of 1dfa1331 → restack needed before landing (built files index.html / sw.js / assets.json will conflict; rebuild).

## (a) No stale index.html after a deploy — PASS
Own harness (custom server swaps build A → B index.html + sw.js; reload, SW update, frame-only reload, offline reload; reads frame CTM_BUILD):
- Fold: every post-deploy frame = B, offline included.
- iPad: 1 of 2 runs gave old A on the offline reload; LIVE 48a27e70 shows the same 1 of 2 → pre-existing timing in the harness, not a regression.
- First visit: no frame network fetch on branch (LIVE fetches the frame, 200).
- Code-read edge cases (rare · minor · self-heal next visit): shell evicted ⇒ hostCopy('force-cache') may serve an HTTP-cached older host page; a deploy landing between host load and SW install can mismatch build for that one visit.

## (b) Offline reload + old save — PASS
perf-cold.js ALL PASS 18/18 on Fold 755x1000 and iPad 1180x820, persistent and incognito (html downloads persistent 1 / incognito 2; offline reload ok; old save loads; no-SW frame mounts from network).

## (c) 8 s wait never blocks a first-timer — PASS
- No SW support / non-http / already controlled ⇒ swFirst mounts at once (code + perf-cold no-SW case).
- Slow line, Fold 4 Mbit persistent no-warm: branch title 137.1 s, playable 10.5 s; LIVE 48a27e70 never reached title in 900 s (timeout). The ≤8 s SWWAIT is far outweighed by the removed double html download.

## (d) assets.py ALWAYS overlap — superset confirmed
Groups vs LIVE: only 882 set clips + gian, gian-out, gian-back, khoc move core→lazy; no other family changes. Every file redtests-rv makes lazy is lazy here; this branch adds the 4 shared clips. Core: LIVE 2067 files / 429.6 MB · perf-cold 1181 / 49.5 MB · redtests 1185 / 50.9 MB. Whichever lands second keeps `emo-anim/`.

## (e) Perf re-run (branch perf.js, CPU ×4, 20 Mbit, persistent)
| device | firstLoad MB | title s | playable s | heap MB | warm MB | warm title s |
|---|---|---|---|---|---|---|
| Fold | 62.81 (worker 62.80) | 48.5 (46.9) | 11.2 | 106.9 | 0.69 | 12.9 (11.2) |
| iPad | harness crash ×2 (browserContext.close, rc 124) — not reproduced; iPad covered by perf-cold.js 18/18 above | | | | | |
Budget still OVER (firstLoad 62, title 45 s, heap 80, warm title 10 s) as the worker stated — improvement, not a budget PASS.

## quickcheck ba77bc68 (alone)
QUICKCHECK PASS stage (open 11.0 s, old save ok, render 318/299 ms, tab 496/495, buổi 2305/1981, tasks>200ms 36/33) · CORE GATES FAIL only G4: TEXT-HYGIENE 1 row over 70 letters (Hoàng hậu … thiện cảm row) = known LIVE fault (j52), game code untouched by this branch; NOISE-DAY advisory. Not caused by this branch.

## Other
Stale test seal-lean-video.js crashes on LIVE too (not this branch).
