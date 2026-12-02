# F-PERF-COLD — report (worker of FOREMAN F; c4 order, now c6 session_01UV1SzkkBGLWVfA25Cb1C6h)
PRIORITY #1 CHECK: grepped OWNER_DECISIONS / OWNER_LEDGER / HANDOVER / PROGRESS for perf, cold, index.html, sw, host copy, D15 (budget stays: no owner ask);
git grep origin/main + origin/review/* for hostCopy / HOSTR / krot / ALWAYS: HOSTR (review/perf-r1, on main) reuses the host page only on WARM visits; nothing
covered the first visit; review/f-redtests(-rv) has the act-family ALWAYS line (overlap noted below). Reused: HOSTR, doc(), perf.js pagesServer, lib/device.
RV READY review/f-perf-cold ba77bc68 FF of LIVE 48a27e70.
depth 5 · START_CTX ~4 % (roll ~44 %, ceiling 60 %) · branch review/f-perf-cold from origin/main 918e1419, merged LIVE 48a27e70.

## Cause table
| # | finding | cause | fix |
|---|---|---|---|
| 1 | index.html (7.96 MB gz) fetched 3x on a cold visit = 23.9 MB | host page + iframe (no SW yet) + SW install precache `index.html` each went to the network | rot.js `swFirst`: host registers sw.js and mounts the frame once the worker controls the page (8 s cap; no SW / refused / slow = old way). sw install `hostCopy`: stores the host's own HTTP-cached bytes (304 revalidate) as the shell index.html; frame (`krot`) answered from the shell copy |
| 2 | warm visit re-downloads 8 MB when the HTTP cache dropped the page (private windows, Safari evictions) | SW `doc()` did a plain `no-cache` fetch | `doc()` revalidates with the SAVED copy's ETag / Last-Modified: 304 = saved copy answers; changed build / no validator / redirect = old full fetch |
| 3 | core 50.9 MB vs perf-r1 43.2 MB | whole-family scan of the core list: growth = kit UI families (frame +2.6, emo +1.8, entry +1.1, mo +1.0, kpo +0.8, faces +0.4 …: owner OD 18/11 always-core icons, kept) + shared seal clips gian/khoc +1.5 | ALWAYS excludes the whole `img/kit/emo-anim/` folder (seal clips on use; jemoseal keeps the still seal when absent). Core 49.5 MB. Nothing the title needs moved |
| 4 | perf.js: every incognito ipadAir run hung at the title | iOS Safari profile → jload `phase:"ask"` (play-where notice) waits for a tap; the tool never tapped | titleUp taps «here» (`data-kl="web"`) like a player (same in perf-cold.js) |
| 5 | perf.js runs died "fatal" and lost all numbers | first turn: the random life can end at once (tuyển tú fail → «Duyên cung lỡ hẹn», `selxBanHoa`, a legal ending) | stuck first turn is recorded (`playableStuck` + reason) and counted OVER; load numbers kept. Stage trace on stderr |
| — | heap 100–110 > 80, playable 16–20 s > 15 | same on both sides (not caused by load); not cheap | not touched — open for a separate job |

## Proof
dev/test/perf-cold.js (new): Fold + iPad × {persistent disk profile, incognito} + no-SW, built root, Pages-shaped server, CDN live — **ALL PASS 18/18** on the merged build:
first visit title up / 0 page errors / 0 HTTP ≥400 on art · full index.html downloads persistent 1, incognito 2 (was 3) · SW controls host+frame, shell holds index.html ·
offline reload: title up from the worker and the saved slot loads (origin/name/turn equal = old save) · no service worker: frame mounts from the network, title up.

perf.js CPU ×4, 20 Mbit (before = review/f-redtests f185d6da, after = this branch; same tool patches both sides):
| device · profile | firstLoad MB | html | title s | playable s | heap MB | warm MB | warm title s |
|---|---|---|---|---|---|---|---|
| Fold · persistent | 83.99 → **62.80** | 3x → 1x | 57.4 → **46.9** | 18.7 → 16.6 | 109.9 → 109.6 | 0.36 → 0.32 | 28.4 → **11.2** |
| iPad · persistent | 84.02 → **62.83** | 3x → 1x | 52.8 → **47.3** | (stuck both) | 100 → 109 | 0 → 0.32 | 31.7 → **10.1** |
| Fold · incognito | 83.99 → **70.76** | 3x → 2x | 52.4 → **47.5** | stuck / 16.3 | 101 → 100 | 10.08 → **0.92** | 31.9 → **11.9** |
| iPad · incognito | before hung at warm visit (title +55 s) → **70.79** | → 2x | → 46.4 | → 19.8 | → 109.9 | → 1.27 | → 11.2 |
Budget (D15, unchanged): firstLoad 62, title 45 s, playable 15 s, heap 80, warm 5 MB / 10 s. Still OVER after: firstLoad by 0.8 MB (persistent), title by ~2 s, warm title by ~1 s, playable, heap.
Incognito keeps a 2nd html copy: Playwright's in-memory HTTP cache cannot hold 8 MB, so the install revalidation downloads it; a real phone (disk cache) gets 304.

## Files
dev/site/rot.js (swFirst) · dev/site/sw.tpl.js (hostCopy at install, HOSTI frame branch, doc() conditional revalidate) · dev/site/assets.py (ALWAYS emo-anim/) ·
dev/test/perf.js (--persistent, ask tap, stuck first turn non-fatal, stage trace) · dev/test/perf-cold.js (new) · dev/site/CHANGE.txt (player line) · built index.html / sw.js / assets.json.
OVERLAP: assets.py ALWAYS line also edited by review/f-redtests-rv (`emo-anim/[a-z]+-act-`); this branch's `emo-anim/` is a superset — whichever lands second takes `emo-anim/`.
Not run: emoanim-lazy (lives on f-redtests-rv). Pre-existing: random first life can hit «Duyên cung lỡ hẹn» (perf bot picks option 0).
