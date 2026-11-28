# FLIGHT-OFFLINE — flight readiness (owner flies 29/11 17:00Z, plays OFFLINE on Fold + iPad)

Worker: FLIGHT-OFFLINE session_018GAZkCC914sHGHtdRm242Y (child of MAIN 190 → now MAIN 191 session_018GAZkBQYb6NHjKfDrE1TPD). START_CTX ~4 % (1M window; used_tokens read 0, estimate).

PRIORITY #1 CHECK: OD offline rows 23/11 ~23:35Z (Tải hết), 24/11 ~17:57Z, 25/11 ~04:10Z (music), audio-ipad | main jload.js «Tải hết để chơi offline» (ALL / CTM_OFFLINE), sw.tpl.js, dev/test/offline-all.js, dev/measure/offline-fast.js, renderer-mem (F10, landed 26/11) | review/offline-all, lazy-offline, offline-fast (all in LIVE) ; review/save-fail-warn-r2 909096b2 (warning only) | claims: none on these four items.

## A1 OFFLINE — dev/test/flight-offline.js (new)
Built root on a local origin, pictures/CDN music from the REAL CDN through a switchable proxy; «offline» = proxy refuses + local server drops + context.setOffline (navigator.onLine false).
Flow: fresh profile → «Lần đầu nhập cung» core (435 MB) → «Tải hết để chơi offline» runs N min (CDN music + core + figures first) → «Tạm ngưng» → new life, a few buổi online, save → LINE CUT → reload → title → slot «Tiếp tục kiếp này» → play → save → reload offline → slot.

Results (LIVE 06f1c98a + A3 fix build, Fold 755x1000):
| check | result |
|---|---|
| service worker controls the game before the line goes | PASS |
| offline reload boots to the title (no network at all) | PASS (×4 runs) |
| the online save loads offline (same name/turn, not dead) | PASS |
| background music plays offline (AU.cur clock advances, CDN track bgm-day-sang from cache) | PASS |
| save written offline restores after an offline reload | PASS (same or later buổi) |
| JS errors offline | 0 |
| every file the cache holds answers offline | PASS (one sfx ERR_ABORTED = the game cut its own short sound) |
| files asked for that «Tải hết» can never bring | img/_index.json (fixed, see A1-fix), img/kit/emo-chuyentam.webp + emo-khochiu.webp (404 on the CDN online too → art owner), «#n» (404 online too, noise) |
Download speed seen here: ~0.8 MB/s → 4.5 GB ≈ 1.5 h on this line; on home wifi faster. **Sếp must start «Tải hết» early on BOTH devices and leave the game open (screen on) until «Đã tải đủ».**

A1-fix (jevban.js): KIT_CDNHAVE (which paintings exist: event banners, board picture columns, seal art — 11 readers) came only from the 4 MB CDN img/_index.json, which is not in the SW shell → offline every banner fell back to the room picture. Now: _index.json, else the site's own assets.json (precached, same rows).

## A2 SAVE — branch review/flight-save bae90376 (RV READY sent to RV-195)
See dev/handover/reports/flight-save.md on that branch. Limit 5,242,880 chars (Fold) / ~2.6 M chars (iPad). A NEW life grows ~100 chars/buổi packed → 6000 buổi ≈ 0.75 M: never reaches the limit. Real loss path: an OLD plain 5.1–5.2 M sổ in another slot / co-op copy filled the store → every save refused. Fix: slotPut packs the other old plain stores in place (lossless) and retries. flight-save.js LIVE FAIL 2 → branch ALL PASS.

## A3 404s — this branch
| fault | root | fix |
|---|---|---|
| «/https://ctm-img…/img/<room>-<season>-<buổi>.webp» 404 (F 12:12Z/14:24Z/15:48Z) | jscrv.js 97.7 neighbour-room prefetch wrote IMG_BASE+"img/…" but assemble.py already makes the quoted "img/ absolute → base doubled | drop IMG_BASE+ (only such place: scan of every IMG_BASE+ / CDNB+ in dev/build + the built index.html) |
| /img/kit/ico-download.webp 404 (and ico-update) | jload.js and dev/site/swreg.js are not rewritten by assemble.py; their kitStatusIcon paths stay relative | jrail.js: every rail icon src through jcdn IMG_U (one point for the whole family) |
dev/test/flight-url-scan.js (season × buổi × 21 places + prefetch, SW blocked = robot/first-visit path): LIVE FAIL 2 → branch ALL PASS.

## A4 tab crashes / memory
Real-tap robot (dev/test/robot-rt.js, RT_MEM rows, Fold 755x1000, LIVE build, SW blocked, no screenshots harness load besides its own) — 236 buổi:
| buổi | 1 | 21 | 51 | 101 | 141 | 181 | 221 | 236 |
|---|---|---|---|---|---|---|---|---|
| renderer RSS MB | 499 | 1560 | 1693 | 1993 | 2116 | 1438 | 1742 | 2076 |
| hidden <img> | 457 | 1363 | 102 | 1823 | 43 | 2043 | 1982 | 2001 |
CDP Runtime.getHeapUsage (separate real-tap life): JS heap 78–119 MB flat; DOM node count saw-tooth (GC works).
⇒ NO leak: memory is a saw-tooth 1.4–2.1 GB that never climbs, 0 crashes / freezes in 236 buổi. The spikes are big picker grids (kit picker pages kept hidden, ~4 imgs per person) and are freed when the view is rebuilt.
E's «crash every 100–200 buổi at 1.9–2.7 GB» came from robot boxes running several Chromiums + per-step screenshots; not reproduced here. No fix made (no leak to fix; a picker-grid image diet during the freeze would be a design change).
A1 extra fix: «Tải hết» now brings EVERY sound first (site audio/ lazy tracks were last of 31 000 → silent nights after a half-done download).
Offline buổi played by the in-page bot: 6 (the bot is slow, ~5 min/buổi waiting on cards); the real-tap robot cannot run with a service worker, so «30+ buổi offline» is NOT proved by machine — B run on the flight build will try longer.

## MAIN 190 add-on checks (18:30Z)
- (b) item detail blank space (OD 27/11 ~05:43Z): LIVE 06f1c98a kitItemCard «Trâm ngọc bích», «Túi thơm», «Ngọc bội»: card 244 px, content-to-bottom gap 1 px on Fold AND iPad → hugs its content (kk56-std2 itself is not in LIVE; the hug came with kk56-live/kit-std).
- (a) «Sai đi dò la» out of order: the fix family dialog-order-r4 4594ec2b IS in LIVE; the old probe dialog-order-held-probe.js no longer runs on the built root (stale selectors) → not re-proved by real tap here.
- (a) «môn Ngôn» lag (OD 26/11 ~01:25Z item 7): no perf fix for tdtalk in LIVE history. Measured LIVE, CPU ×4: board start stall 0.58 s (Fold) / 0.71 s (iPad); while holding «Thưa» 47–52 fps, worst frame ~150 ms (5–6 long tasks / 10 s). Noticeable hitch at start, not a freeze → Foreman E (owner of the item) if more is wanted.

## RV-198 VERDICT (28/11 ~21:50Z, rules lane, MAIN 193) — review/flight-offline 64e6d757 → **PASS → LAND review/flight-offline-rv198 78810e92** (= 64e6d757 + merges LIVE 51a310e2 / c2ac3711, built files only; FF-able)
PRIORITY #1 CHECK: OD offline rows 23–25/11 | main jload/sw.tpl/jscrv/jrail/jevban | review/offline-all, lazy-offline, offline-fast (in LIVE) | claims none.
KIT CHECK: rail icons = kit rail (§77) unchanged; only their src goes through jcdn IMG_U.
- Code read: jscrv prefetch drops the doubled IMG_BASE+ (assemble rewrites the quoted "img/); jrail railSrc → IMG_U (absolute passes unchanged); jevban KIT_CDNHAVE falls back to the precached assets.json ({v, files:[[path,…]]}, 33 925 rows, same key form); jload oaBase puts every audio/ file first (sort key only).
- Gates: flight-url-scan Fold ALL PASS (×2, incl. on 78810e92) · iPad ALL PASS ×2, one earlier iPad run FAIL 1 under full CPU load (row not kept; not reproduced) · LIVE b9ec6aa2 Fold FAIL 4 (same-origin ico-download, «/https://…» 404, art list 0 when index unreachable, last audio at 32760) · flight-offline.js Fold (real CDN, line cut): SW controls, offline boot, online save loads offline, offline music plays, offline save restores, every cached file answers, 0 JS errors = PASS; «32 buổi offline» FAIL (8 played, stuck 0, err null — the slow in-page bot, worker's known limit) and «no request outside assets.json» FAIL = img/_index.json (handled by the fallback), «#n», img/kit/emo-hungkhoi.webp (emo-* art missing on the CDN online too: art owner, same family as F c4 404 list) — neither from this branch.
- Laws: 4 ✓ no number · 6c ✓ (pictures/sounds traceable offline) · 11 ✓ one point per family (IMG_U for rail icons; one KIT_CDNHAVE source) · 12 ✓.
- FOR MAIN / art: emo-hungkhoi / emo-chuyentam / emo-khochiu (+ F c4 emo-fx/vui, binh, emo-anim/binh, emo-tinhtu) 404 on the CDN — missing art, not a code fault.
