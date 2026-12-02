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

## F-PERF-COLD-2 (02/12, session_01UV1SziB7sD8GVVmVUToNcr, worker of FOREMAN F c6) — qc FAIL F-QC3 fixed
PRIORITY #1 CHECK: reports/f-perf-cold.md + f-perf-cold-rv.md | review/f-perf-cold-rv3 3b21635e (continued, law 13) | FOREMAN_F_STATUS F-QC3 line | claims F-PERF-COLD-2 = this seat.
RV READY **review/f-perf-cold-r2 a6a87f81** = 3b21635e + 1 commit, FF of LIVE 0f13127a. START_CTX ~5 %.

### Cause (measured, rot.js stage trace in the host page: DCL → register → worker states → controllerchange → frame mounted → title)
| path | 3b21635e (rv3) | cause |
|---|---|---|
| quickcheck server (CDN aborted), Fold | install REDUNDANT at +0.2 s, frame mounted at **9.2 s**, open 11.2 s | the install precached the picture-CDN JSONs; one fetch fails → install fails → no controllerchange → swFirst waited the full fixed 8 s cap |
| CDN reachable, Fold / iPad | frame mounted 1.0–1.2 s after DCL (LIVE: +3 ms), open +1–1.6 s | the FIRST install blocked control on the whole shell: assets.json (2.3 MB) + audio + ~10 MB CDN JSON |
| install stalled (sw.js install never ends) | 8 s fixed stall | fixed timer cap |
| buổi 8320 / day-life 101 (F-QC3) | — | not reproduced after the fix: 3-run qc buổi 4397 vs 5050, 5-run qc 2317 vs 3052; day-life tasks>200 spread by life (new 30–79, LIVE 37–69) |

### Fix (root, both files; nothing else of the unit changed)
- dev/site/sw.tpl.js: a FIRST install (no active worker) stores only index.html (hostCopy, else a fetch) and takes control; `fillPre()` fills the rest of PRE right after activation (not in activate waitUntil: fetches wait while activating), kept alive by the page's fetches (e.waitUntil), deduped with the game's own CDN-JSON requests (FILL map: one download), re-run once per worker start for anything still missing. UPDATE installs unchanged (full shell before take-over, offline stays whole).
- dev/site/rot.js swFirst: mounts at once when nothing is coming — install REDUNDANT, worker `activated`, a registration that is already active but does not control the page (hard reload; swreg.js handles updates), no installing/waiting worker, refused registration, no SW, not http(s). A still-running install is capped at the host page's OWN download time (navigation responseEnd−requestStart; 1 s min, 8 s max) = what the frame's own download would cost instead. No fixed multi-second stall on any path.

### Before / after (probe: built root, Fold 755x1000 + iPad 1180x820, frame mount ms after DCL · open ms)
| path | LIVE 0f13127a | rv3 3b21635e | r2 a6a87f81 |
|---|---|---|---|
| qc server, CDN aborted, Fold | +3 · 2426 | +8013 · 11192 | **+177 · 2750** (2504 rerun) |
| qc server, CDN aborted, iPad | — | — | +182 · 2642 |
| qc server, CDN on, Fold | +3 · 2425 | +1026 · 4066 | **+158 · 2635** |
| Pages server (ETag/gzip), Fold | +2 · 3517 | +1225 · 4861 | **+152 · 3500** |
| Pages server, iPad | +2 · 3102 | +1102 · 4528 | **+219 · 3638** (+185 · 3871) |
| sw.js install throws | — | +8000 | **+3** (redundant → mount) |
| sw.js install hangs, qc / Pages | — | +8000 | +1000 / +1264 (cap = host download time) |
After the first visit the shell holds 34 keys (PRE 33) within 12 s: background fill complete.

### Runs
- **quickcheck --cpu 4 vs LIVE 0f13127a**: CORE GATES PASS (hooks 18) · open **2551 ms** (F-QC3 11117) · old save ok · perf median of 3 new/live: render 338/314, tab 533/561, buổi **4397/5050**, tasks>200 72/66 · FAIL only: one day life tasks>200 79 > day ceiling 72 (other two 49, 64; LIVE 64/66/69).
  Re-run of the browser part (quickcheck.js, same build, --runs 5): **QUICKCHECK PASS** · open 2621 · old save ok · render 314/350, tab 575/549, buổi **2317/3052**, tasks>200 48/54, day lives [37,70,51,30,48] (LIVE 54,56,60,52,37). ⇒ the 79 is life-to-life noise (that run had a buổi card, layoutN 276), not this change.
- **perf-cold.js ALL PASS 18/18** (Fold + iPad × persistent / incognito / no-SW): html downloads persistent 1, incognito 2; worker controls host + frame; offline reload + old save ok.
- **emoanim-lazy.js ALL PASS**.
- perf.js --persistent --cpu 4 Fold + iPad: title up +49 s / +48 s (rv3 worker 46.9 / 47.3, RV 48.5) then the harness crashed at the warm visit (`browserContext.close`, same crash F-RV14 hit on iPad; harness, not the page) — no full table.
Files: dev/site/rot.js, dev/site/sw.tpl.js, built index.html + sw.js (assets.json unchanged).

## F-RV14 review of F-PERF-COLD-2 a6a87f81 (02/12) — **FAIL (1 finding, small)** + 1 advisory
PRIORITY #1 CHECK: own PASS ba77bc68 + rv3 3b21635e | F-QC3 FAIL 3b21635e | this fix commit a6a87f81 (rot.js swFirst, sw.tpl.js first install / fillPre) | claims F-RV14.
KIT CHECK: no UI file touched.
Scratch harness (not committed): front proxy over perf.js pagesServer; Fold persistent unless said.
| check | result |
|---|---|
| (a) stall: sw.js 404 / install rejects (redundant) / install stalled 60 s | PASS — frame mounts 37 / 164 / 1019 ms after DOMContentLoaded, title up, 0 page errors. No SW / file: / incognito unchanged (perf-cold.js) |
| (b) offline right at the first title | PASS — shell 34 entries already, title up, old save loads, 0 broken pictures |
| (b) worst case: shell = index.html only (fillPre stored nothing), then offline reload | DEGRADED, not broken — title shows, save loads, 0 broken pictures, 0 page errors; but jload stays in KLOAD.phase "check" (assets.json unreachable, MAN unset) and sw man() is empty, so every picture goes shell → network fail → ignoreSearch walk of ctm-assets (slow path). Back online after a worker restart: fillPre refills to 34 (self-heal PASS). Before this change the same moment had no worker at all (no offline), so not a regression. |
| (c) deploy A→B: reload, update, reload, offline reload | PASS — frame = B on reload1, reload2 and offline; only ctm-shell-B left |
| (d) bandwidth, Fold 4 Mbit persistent no-warm (perf.js) | **FAIL** — firstLoad 63.38 MB vs 62.78 (3b21635e); title 132.4 s vs 132.8 s; playable 10.8 s vs 9.8 s |

### FINDING 1 (FAIL): assets.json downloaded twice in full on the first visit (+591 KB on Fold 4G)
Network log (requests not served by the worker, first visit, 60 s): a6a87f81 `assets.json 200:591k 200:591k 200:0k`; 3b21635e `assets.json 200:591k 200:0k`. Every other JSON is one download on both.
Cause: fillPre (activation) fetches assets.json with cache:'reload' while the game frame's own assets.json request goes through the fetch handler's same-origin JSON branch `net()` — the FILL dedupe only covers the CDN branch (`if(cdn){… FILL.has(jk) …}`), so both run in parallel and both pull the full body.
Fix (one place, sw.tpl.js same-origin JSON branch): wait for the FILL entry before net(), e.g. `e.respondWith((FILL.has(jk)?FILL.get(jk):Promise.resolve()).then(()=>net()).catch(()=>anyCopy(jk)))` — net() then revalidates (cache:'no-cache') and gets 304 from the HTTP copy fillPre just stored. Re-run perf.js Fold 4 Mbit: firstLoad must be back to ≤ 62.8 MB, and this network count must show one 591k.

### ADVISORY (not blocking): offline before fillPre finishes leaves no manifest
Rare (fillPre runs ~1–2 min ahead of the title on 4 Mbit) and self-healing, but if cheap: after FINDING 1's dedupe, let fillPre fetch assets.json FIRST (before the CDN JSONs), so the shortest window holds the manifest.

## F-PERF-COLD-2 r3 (02/12) — F-RV14 FINDING 1 + ADVISORY fixed
PRIORITY #1 CHECK: F-RV14 review of a6a87f81 (this file) | review/f-perf-cold-r2 a6a87f81 continued | LIVE bd4e5a98 | claims F-PERF-COLD-2.
RV READY **review/f-perf-cold-r3 ec378264** = r2 + bead64a9 (fix) + ec378264 (merge LIVE bd4e5a98; conflicts index.html / sw.js = built only, rebuilt). FF of LIVE bd4e5a98.
- FINDING 1, whole family (sw.tpl.js): every reader of a shell file now waits for its pending fill (`filling(u)`), then answers from the copy just stored: the same-origin JSON branch (assets.json, audio/*.json, manifest.webmanifest), the CDN JSON branch, and man() (the worker's own assets.json read). No second full download.
- ADVISORY: fillPre stores assets.json FIRST and alone; the other PRE files are marked pending at once (readers wait, never fetch twice) and start after it.
- Duplicate count, first visit, persistent profile, same-origin served at ~4 Mbit (server log, 60 s after the title) + CDN JSON from context responses:
| build | device | index.html | assets.json | audio/VOICES | CDN JSON full dupes | shell keys |
|---|---|---|---|---|---|---|
| r2 a6a87f81 | Fold | 200:7815k 304 | **200:591k 200:591k** 304 | 200 304 | 0 / 29 | 34 |
| r3 ec378264 | Fold | 200:7819k 304 | **200:591k** 304 | 200 304 | 0 / 29 | 34 |
| r3 ec378264 | iPad | 200:7819k 304 | **200:591k** 304 | 200 | 0 / 29 | 34 |
- perf-cold.js ALL PASS 18/18 (Fold + iPad × persistent / incognito / no-SW; offline reload + old save) · emoanim-lazy.js ALL PASS. rot.js unchanged from r2.

## F-RV14 re-check of r3 ec378264 (fix bead64a9 + LIVE bd4e5a98 merge) — **PASS**
| check | result |
|---|---|
| dup count (first visit, not-from-worker JSON, 60 s) | assets.json `200:591k 200:0k` (once + 304); no JSON with >1 full body (32 urls), 0 page errors |
| perf.js Fold 4 Mbit persistent no-warm | firstLoad **62.78 MB** (r2 63.38, rv3 62.78) · title 129.6 s · playable **8.5 s** (r2 10.8, rv3 9.8) |
| offline after visit 1, shell = index.html + assets.json (the new shortest fill window) | title up 1.9 s, KLOAD.phase "done", 0 broken pictures, 0 page errors |
| offline after visit 1, shell = index.html only (before the first 591 KB lands) | still phase "check" (degraded, not broken: title, 0 broken pictures) — window now only the assets.json download; accepted |
| perf-cold.js Fold | ALL PASS (persistent, incognito, no-SW) |
Code-read note (rare · minor): the rest of the shell waits behind the assets.json fill (gate); a fetch that hangs without failing would hold the CDN JSON readers too — same exposure as before for assets.json itself; no timeout added, not blocking.

## F-PERF-COLD-2 r4 (02/12) — no reader waits forever on a hung fill (F-RV14 code note)
PRIORITY #1 CHECK: F-RV14 PASS r3 ec378264 + its code note (this file) | review/f-perf-cold-r3 continued | LIVE bd4e5a98 | claims F-PERF-COLD-2.
RV READY **review/f-perf-cold-r4 845c4077** = r3 + 1 commit, FF of LIVE bd4e5a98.
- sw.tpl.js, whole family of «wait for a pending fill»: every fillPre fetch goes through `grab()` = read to the end under an AbortController stall watchdog: aborted after FILL_STALL 8 s WITHOUT A NEW BYTE (a slow but moving line keeps going, so no double download on 4 Mbit). Every reader (`filling()`: same-origin JSON branch, CDN JSON branch, man()) also waits at most FILL_CAP 20 s whatever happens, then takes net(). The rest of PRE waits behind assets.json only until that fill ends (done, failed or aborted ≤ 8 s idle). A dropped fill is retried on the next worker start (fillPre once per start). Constants live in sw.tpl.js (a worker cannot read BAL).
- Not changed: install's hostCopy (the page side is already capped by rot.js swFirst = host download time, 1–8 s).
- perf-cold.js new case per device: the FIRST assets.json request (it is the worker's fill: firstFromWorker true) never answers → Fold title up 29.3 s, iPad 27.5 s (< 60 s), 0 page errors, worker controls host + frame, shell holds index.html.
- perf-cold.js ALL PASS 20/20 · emoanim-lazy ALL PASS.

## F-RV14 re-check of r4 845c4077 (grab() stall watchdog FILL_STALL 8 s, reader cap FILL_CAP 20 s) — **PASS** + 2 advisories
Scratch harness (not committed): a real HTTP front server (no Playwright route) controls the FIRST assets.json response; Fold persistent. Served raw (2.28 MB, no gzip) so the trickle cases are slower than a real gzip 591 KB body.
| case (first assets.json response) | title | page errors | assets.json requests | shell keeps assets.json |
|---|---|---|---|---|
| hdr: connection accepted, no headers ever | 26.9 s | 0 | 3 (1 held + 2 full) | no (refilled next worker start) |
| mid: headers + 100 KB, then nothing | 30.3 s | 0 | 3 (1 held + 2 full) | no |
| trickle 60 KB/s, 1 s steps (full in 38 s, never idle 8 s) | 38.7 s | 0 | 3 — fill NOT aborted (full in 38.1 s) but the reader took its own full copy at 20 s | yes |
| trickle 20 KB/s (114 s) | 40.0 s | 0 | 3 — reader's own copy at 20 s | not yet at +60 s |
| perf.js Fold 4 Mbit persistent no-warm | 131.1 s, playable 10.1 s | — | firstLoad **62.78 MB** (= r3; no second copy) | — |
(a) PASS: a real hang (no headers, or a stall mid-body) ends: AbortController fires at 8 s without a byte, readers go to the network, title up, 0 errors.
(b) PASS at 4 Mbit: firstLoad 62.78 MB, a moving line is never aborted. Below roughly 0.12 Mbit for assets.json (fill > 20 s) the reader's FILL_CAP makes a second full copy (rare, +591 KB, no break).
(c) Law 4: FILL_STALL / FILL_CAP are named constants in sw.tpl.js, SWWAIT in rot.js (loader timings, not game numbers) — OK. 20 s should NOT be lower: the hang is already ended by FILL_STALL (8 s); FILL_CAP only matters for a slow but moving fill, and a lower cap only adds second downloads. It is a different job from swFirst's host-page cap (≤ 8 s, waits for worker control, not for a file).
ADVISORY 1 (rare · minor): make the reader wait as long as the fill is still moving (FILL_STALL already bounds a dead fill) instead of a flat 20 s, or raise FILL_CAP to ~60 s — removes the slow-line second copy.
ADVISORY 2 (rare · minor · self-heals): after a dropped assets.json fill the shell has no manifest until the next worker start (offline in that gap = the 'check' degraded state seen in r2). Optional: fillPre retries a dropped assets.json once after the title.

## F-RV14 focused look, r6 37724fb4 vs LIVE 6c72039e (FOREMAN F c7 order, 02/12 14:27Z) — **PASS (flake, carries)**
PRIORITY #1 CHECK: OD none new | main 6c72039e | review/f-perf-cold-r6 37724fb4 (r4 845c4077 + 2 built-only restacks) | F-QC3 qc report (gate 50-coop-one-world FAIL in full runs r5 + r6).
### (1) 50-coop-one-world
- Code: `git diff 6c72039e..37724fb4 -- dev/build` = EMPTY. Both worktrees assemble a byte-identical dev/index.html (md5 28f68802f553).
- The probe (coop-one-world.js + coop-serve.js) serves dev/index.html. That page registers NO service worker (no serviceWorker.register in it), so sw.js / rot.js / fillPre are never in the probe's path.
- The only file the probe can read that differs is ROOT assets.json (jload core/lazy groups: the 4 shared seal clips lazy). That changes download timing only, not game logic.
- Runs under load (perf.js Fold + iPad running alongside):

  | run | LIVE | r6 |
  |---|---|---|
  | gate ×3 (seeds 7 + 3) | 3/3 PASS | 2/3 PASS (run 3 seed 3: FAIL) |
  | seed 3 alone, ×6 | 6/6 PASS | 6/6 PASS |

- The one FAIL was "merge differs from the host" with a single path, `S.court.tq` (1 difference). That is a world-state timing race in the two-seat merge, inside game code both builds share.
- Rate: r6 1/10 seed-3 runs, LIVE 0/9. The sample is too small to call this a real difference, and no code path links it to this branch.
- Verdict: flake, carries. Recommend a ticket to the co-op test owner: the court.tq merge race under CPU load.
### (2) hang-case title 36–38 s
- sw.tpl.js / rot.js are unchanged r4 → r6 (`git diff 845c4077..37724fb4 -- dev/site` = CHANGE.txt only).
- LIVE game code moved: 68 dev/build files, +1589 lines.
- r6 perf-cold Fold alone (no load): hang case title 43.0 s, ALL PASS (< 60 s). The hang itself costs a fixed ≈ FILL_STALL 8 s; the rest is boot time, which grew with LIVE and under load.
- My r4 27–30 s figure came from my own server harness on the older LIVE, not the perf-cold route case.
- Not a perf-cold regression.
