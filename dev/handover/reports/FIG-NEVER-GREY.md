# FIG-NEVER-GREY — report (worker, child of MAIN 201; reports now to MAIN 202)
START_CTX ~5 %. Branch review/fig-never-grey, sha c915d2dd (fix f9c5df5a + test), base LIVE 64444069 FF. LANDED: main e53a4031 / be5d963e (LC43 unit FG).

PRIORITY #1 CHECK: OD/handover grep silhouette / bóng xám / Tải hết → only the OWNER-UI-A2 analysis; no review/* branch or claim on this. Read jcdn.js:35-39, j39.js:73, j28.js:20, j59.js:130-163, sw.tpl.js:31-49/71-79, jload.js:159-170/431-479.

## A. ROOT (file:line, proved)
1. ONE failure = grey for good. jcdn retried a CDN <img> once (1.5 s). On the 2nd failure the element's onerror ran: j39.js:73 / j28.js:20 remove the img and drop .fig. On the next j59lay, j59fill (j59.js:130-135) puts the grey unknown-fig silhouette in that slot with her real name plate. Nothing asked for the figure again until the stage was rebuilt. Proved in Playwright on Fold: the probe showed NOIMG, then the silhouette. The same family was hit: every other CDN <img> without its own onerror was hidden for good (jcdn.js:39), and failed portraits were never retried in that session (PORK / KPORK set to 0).
2. «Tải hết» done ≠ in the cache. runAll stores {done:v,on:0} (jload.js:468), and oaResume only runs when on is set (jload.js:477). So after any later build, the files whose hash changed were never fetched by themselves. Meanwhile sw activate PRUNES the old key of every changed file (sw.tpl.js:31-35, 46-49). Result: the new copy is not there and the old one is gone, so asset() goes to the network (sw.tpl.js:71-79). On a blip that fails and leads to root 1; offline it always fails. MUTATE proof: on LIVE 64444069, the offline fetch of a changed path = err.
3. The SEEN known list was never checked against ctm-assets again (RV-202 suspect 1, confirmed): a file lost from the cache stayed «have».
Checked clean: every file of all 10 FIGURES*.json is in assets.json (0 missing). The SW key = the jload keyOf key; a ?r= retry maps to the same path; the CDN sends no Vary header. A scan of 12 lives × 180 people found 0 picked fids without a file. The stranger path (j59tags / j59unk, name «???») is not her case.

## B. FIX (whole family, 0 player action, no player-visible text change)
- jcdn.js: every CDN <img> (figures, portraits, banners, scenes, kit art) retries in place with back-off: 1.5, 4, 10, 30 s, then every 30 s while it is on the page. From the 2nd failure a probe asks why. 404 / 403 / 410 means absent: onerror runs, or the picture stays hidden, as before. Anything else means keep retrying. It retries all at once on online, on visibilitychange, when any CDN picture lands, and on a 5 s probe of the line. While it waits, a picture without its own onerror is hidden and is shown again when it loads. Detached preloads get the 4 steps, then onerror. KCDN.isGone(url) keeps a 60 s memory of absent files.
- j59.js: j59want / j59real ask again for a dropped or missing figure on every layout, plus a 5 s watch. The silhouette now shows only for a person with no art or a file the CDN says is absent.
- j39.js / j73.js: a failed portrait (PORK) or child portrait (KPORK) is asked for again after 60 s.
- sw.tpl.js: prune deletes an old key only once the new key is cached; the leftovers carry over across builds. asset() tries once more after 0.8 s; on error or a non-ok answer, it serves the kept OLD copy of the same path (an exact key, no ignoreSearch walk).
- jload.js: oaKeep — once «Tải hết» is DONE, a later build's new or changed files download by themselves. oaVerify — once per build, every SEEN file is looked up in ctm-assets again, and a missing one is fetched again.
- Unchanged by design: a 404 file is still skipped by «Tải hết». That file really is absent, so the person correctly shows as no art.

## C. TESTS
| test | fix | LIVE 64444069 (MUTATE) |
|---|---|---|
| dev/test/fig-never-grey.js Fold 755x1000 (renderStage frozen, fig/por down 8 s then healed, 0 taps) | PASS, back in 0.6–1.0 s | FAIL (NOIMG still there at 30 s) |
| same, iPad 1180x820 | PASS, 1.6 s | not run |
| 404 file → silhouette, bounded requests | PASS (5–7 requests) | — |
| BUOI=100 Fold play: 0 known people grey | PASS (100 person-buổi; only 1 person on stage per buổi = thin) | — |
| dev/test/fig-never-grey-sw.js (real sw.js; done → new build: keep / offline old copy / auto 0 taps / verify) | PASS 9/9 | FAIL 5 |
Not done: the old-save tests, and a real «Tải hết» of 4.4 GB offline over 100 buổi (simulated: fake manifest in the SW test, live pictures in the 100-buổi play). offline-all.js §3 was updated to the no-tap behaviour but has not been re-run. flight-offline was not run (MAIN: it crashes on LIVE too). quickcheck f9c5df5a vs 64444069 was still running when this was written.

## Follow-up 18:05Z
- quickcheck f9c5df5a vs 64444069: TIMED OUT at 25 min (exit 124), no verdict. The temporary index.html is restored.
- Owner 18:01Z flicker under «Đêm mặn nồng» (iPad): 64444069 and be5d963e behave the same. In 10 s under the veil: 40/40 distinct frames on both; j59lay 0, KCDN pend 0, retries 0 on be5d963e. So this is not a fig-never-grey regression. Lead suspect, present on both builds: the jfigseal / kemo live-seal loop rewrites .kemo.kfseal style + data-kfs* about 24 times a second. Repro: flick2.js (in the worker scratchpad; the steps are in the MAIN 202 message).
- HANDOVER: this worker is at the rollover line (START 5 % + 25 %). review/veil-freeze → a fresh worker, opened by the coordinator.
