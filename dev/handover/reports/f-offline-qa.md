# F-OFFLINE-QA — offline flight check, Fold 755x1000 + iPad 1180x820 (28/11 21:00Z–22:30Z)
Depth (get_session lineage): 5 (limit 8). Foreman: F ROOT 8 child 4 → now child 5 (session_01UV1SziPHbVUgh7guLM9FQn).
PRIORITY #1 CHECK: brief dev/handover/briefs/F-OFFLINE-QA.md read in full; flight plan T4 (FOREMAN_F_STATUS 18:10Z); MAIN's FLIGHT-OFFLINE worker fixes, I only test (no code changed, nothing pushed to main). Built site = origin/main **fc921460** (index.html/sw.js build `196cb4d2e536`, assets.json v `72b0ba7be7d3`, 33,925 files / 5.05 GB). LIVE has since moved to 7bf48fc5 — re-run on the FLIGHT BUILD after 29/11 12:00Z is still TO DO (handover below).

## Method
Playwright Chromium (pre-installed), persistent fresh profile per device, `serviceWorkers:'allow'`, host mode (`?khost=1`), touch + device UA from dev/test/lib/device.js. Site = `git archive origin/main index.html sw.js assets.json manifest.webmanifest audio icons dev/vendor/pixi-8.5.2.min.js` served by a local static server (Range support); pictures + CDN music come from the REAL CDN `ctm-img.victoria-tntt.workers.dev` (open internet). Both devices ran in parallel (shared line). Offline = `context.setOffline(true)` set BEFORE the page is opened (new browser process, same profile = «mở lại app trên máy bay»). All steps are driven through the game's own UI (title → Tiếp tục → slot, tabs, cards) except where noted. Scripts: /home/user/wt/qa/*.js (not in git, ephemeral), shots in /home/user/wt/qa/out/<dev>/ (not in git).
Harness slip, NOT a game bug: my first staging forgot `dev/vendor/pixi-8.5.2.min.js`, so the first download run marked it dead (1 skipped) and served ~50–70 local 404s for it; I added the file, re-fetched it online (SW cached it, `ctm-assets` hit) and tested offline after that. The game's own offline row afterwards reads «Đã tải đủ» with 0 skipped.

## Table — Fold 755x1000 (touch, Android UA)
| # | step | result | evidence |
|---|---|---|---|
| 1 | open fresh profile, new life, play 10 buổi | PASS | title up in 5 s; core phase starts by itself; life gate «Sửa soạn nhập cung» clears; 10 buổi played (bot driver also taps the result card «Tiếp ▸»); shots 01–03 |
| 2 | press «Tải hết để chơi offline» | PASS (via hook) | the UI route (☰ → title → Thiết lập → row → «Bắt đầu tải») was wired but my selector missed on the first runs, so the run started with `CTM_OFFLINE.start()` (same handler); UI row/panel/«Đã tải đủ, chơi offline được» were read from the real settings row offline (shot 60). **Time 1361 s (22.7 min) for 33,924 files / 5.05 GB at ~3.7 MB/s (2 devices sharing one sandbox line; at the owner's wifi it will differ).** Progress text moved monotonically (have/total bytes, files, left); final `state:done, left 0` |
| 2b | URLs that 404/fail during download+play (online) | see FAIL list | per-URL counts below |
| 3a | cut network, reload | PASS | game opens from the SW in 6–8 s; title shows; `navigator.onLine=false`; 0 page errors |
| 3b | saved life loads through UI (Tiếp tục → slot 3) | PASS | gate 5 s, clock restored |
| 3c | images | PASS | broken `<img>` = 0 on title, life screen (585 total, 27 visible), after 5/15/25/35/45 buổi (73–100 imgs, 0 broken); 33–101 CSS backgrounds present |
| 3d | music | PASS | `AU.cur` bgm-day-xuan (CDN) currentTime 0.4→13.1 s, readyState 4, no error; after buổi night: `bgm-night` from local `/audio/`, playing; 8 sample mp3/sfx range-fetched offline 206 OK. NOTE: a fresh profile starts with «Tiếng» = **Im tiếng** (muted) — I set `OPT.snd=1` by script; with sound on it plays |
| 3e | play 30+ buổi offline | PASS | 45 buổi (clock 1.0.1.3); also mini-game: «Chặn ngự giá: Theo bước múa» rules screen + **«Điểm trang: Trước gương đồng» board** opened and drawn (17 imgs, 0 broken), shots 20, 80, 81 |
| 3f | save → reload offline → restored | PASS | saved at `1.0.1.3.Bành Tri Ý.75.320`, restored identical after offline reload (shots 30, 31) |
| 4 | main tabs offline (act, go, court, rel, kid, inv, art, story) | PASS | all 8 panels non-blank (217–4800 chars), 0 broken `<img>` (23–44 visible) |
| 4b | dialogs (portrait, rail badge, Dư đồ, Mệnh truyện, Thiết lập + offline row) | PASS | all opened, 0 broken imgs; row «Đã tải đủ, chơi offline được» + «Xem chi tiết» |

## Table — iPad 1180x820 (touch, MacIntel UA)
| # | step | result | evidence |
|---|---|---|---|
| 1 | open fresh profile | PASS | **iOS-style notice appears first** «Chọn nơi chơi trước khi thỉnh tranh» (Thêm vào màn hình chính / Chơi luôn ở đây); I pressed «Chơi luôn ở đây» (shot 01b). The owner should ADD TO HOME SCREEN first and press the download from the home-screen app (the notice says Safari and the home-screen app keep separate caches) |
| 1b | new life, 10 buổi | PASS | shots 02–03 |
| 2 | «Tải hết để chơi offline» | PASS (via hook) | **1341 s (22.4 min)**, 33,924 files / 5.05 GB, `done`, left 0 (same remark as Fold) |
| 3a–b | offline reopen + load saved life | PASS | open 9 s, life loaded in 5 s |
| 3c | images | PASS | 0 broken `<img>` at 10/20/30/40 buổi (86–143 imgs) and on every tab/dialog |
| 3d | music | PASS | same as Fold (bgm-day-xuan CDN 1.0→13.7 s; bgm-night local); sound defaults to muted, set by script |
| 3e | 30+ buổi | PASS | 40 buổi |
| 3e-mg | mini-game board | **NOT COVERED** | no board opened in 10 rounds of Hành sự cards on iPad; Fold covered it. Not a failure, a gap |
| 3f | save → reload → restored | PASS | `1.0.2.0.Kiều Tú Uyển.61.35` identical |
| 4 | tabs + dialogs | PASS | 8 tabs non-blank, 4 dialogs open, 0 broken imgs; shot 13-play-40 and 60-settings-offline looked at: layout and text intact, Thiết lập shows «Chơi offline — Đã tải đủ, chơi offline được» |

## Real failures / defects found (URLs requested by the game that do NOT load) — each also a PLAYSTOP line in MAIN_STATUS.md
1. **Doubled CDN prefix** `https://ctm-img.victoria-tntt.workers.dev/https://ctm-img.victoria-tntt.workers.dev/img/<place>-<season>-<time>.webp` → 404 online AND offline (never served). Seen: duong-tam-dien-xuan-sang/-toi, khon-ninh-cung-xuan-sang/-toi, kinh-su-phong-xuan-sang/-toi, ngu-hoa-vien-xuan-sang/-toi/-chieu, ngu-thu-phong-xuan-sang/-toi, phi-tan-cung-xuan-sang, thai-y-vien-xuan-chieu, thuong-thu-phong-xuan-toi, tu-ninh-cung-xuan-sang/-toi, dong-cung-xuan-toi (2–4 hits each per ~45–55 buổi, spring only reached in these runs; the same code path covers ha/thu/dong via SCN_VAR in j94.js / RES_VAR in jres.js). The right URL (e.g. img/duong-tam-dien-xuan-sang.webp) is in assets.json and loads 200, so the seasonal scene art is probably falling back to a generic picture. Visible effect not confirmed by me.
2. **Five kit pictures requested but on neither the manifest nor the CDN (404 online):** `img/kit/emo-hanghai.webp`, `emo-hon.webp`, `emo-chuyentam.webp`, `emo-hungkhoi.webp`, `emo-khochiu.webp` (curl 404; 2 hits each online, 1 each offline). assets.json lists 1296 other `img/kit/emo-*` files; these five are missing → mood seal art blank/fallback, and «Tải hết» cannot fetch them.
3. Minor: `GET /%23n` (a literal `#n` used as a URL) → 404, 34× on Fold, 2–8× elsewhere — a `src="#n"`/fetch of «#n» somewhere.
4. Minor: `ctm-rank …/hello` → 429 online once per run (rank worker rate limit); fails offline (expected).
5. Benign, expected: offline the SW's background refresh of img/*.json, assets.json, audio/VOICES.json and `/` fails with ERR_INTERNET_DISCONNECTED (data answers from the SHELL copy). One aborted request `img/fig-consort-c19-t3-a18.webp` (in manifest, cached) = navigation cancel.
No page errors in any phase (`pageerror` list empty on both devices).

## Not covered / caveats
- Chromium emulation, not real Samsung Fold / iPadOS Safari: iOS storage limits and cache eviction of 5 GB are NOT tested (the biggest real risk: Safari may evict or refuse 5 GB — confirm on the real iPad that the panel says «Đã tải đủ» and, after closing the app for a while, that the offline row still does).
- Download speed is the sandbox's, not the wifi's.
- iPad mini-game board not reached; no real-time play of a board's tapping.
- Sound toggle not operated through the UI (default is muted).
- Co-op, rank, Sổ mây need network by nature (not tested).

## Handover (re-run on the flight build)
Scripts live in /home/user/wt/qa on the container (phase1.js download, phase2.js offline play, phase3/4 music + minigame; common.js helpers) — will vanish with the container; the method above reproduces it. Re-run after 29/11 12:00Z on the newest LIVE: stage `git archive origin/main index.html sw.js assets.json manifest.webmanifest audio icons dev/vendor/pixi-8.5.2.min.js`, serve, run on Fold + iPad, compare the five failure URLs above. START_CTX ≈ 0 % (1M window); context used so far ≈ 25 %.
