# F-OFFLINE-QA2 — flight build offline re-run (29/11, narrowed scope)
Session session_01UV1Szhs8PM9NHYA3Bw1kU7 · depth ~2 (under F ROOT 9 child 2 session_01UV1Szi6nAqNquq1ioKxdbr) · START_CTX ~5 % (end ~35 %).
PRIORITY #1 CHECK: brief dev/handover/briefs/F-OFFLINE-QA2.md + reports/f-offline-qa.md read; reused its method; MAIN/B/D seats cover long lives + offline download on Fold 755 / iPad; I did only the narrowed scope. No game code changed.
BUILD = FLIGHT 64444069 (origin/main; index build fa4c99882edd, assets.json v 72b0ba7be7d3, 33,925 files / 5.05 GB). Harness = review/flight2-harness-p2 2e01affc, local copy patched ONLY for the test (SW allowed, setOffline, network log, board shots, music log, build-pin off; not pushed).
Method: Playwright Chromium, persistent profile, SW allow, local static server (Range) for the site, pictures/music from the real CDN during download; ?khost=1 host mode on all three sizes; offline = context.setOffline(true) before the page opens. Chromium emulation, NOT real Samsung / iPadOS (iOS 5 GB eviction not tested).
SHORTCUT (deviation): ONE full download was done on the cover profile (UI route), then the profile folder was copied for Fold 755 and iPad (same origin, same SW + Cache Storage), instead of 3 separate 5 GB downloads (MAIN FLIGHT-OFFLINE + B/D seats do those).

## Summary (first line of truth)
- ★ PLAYSTOP found: Fold COVER 412x1058 — figure-card event dialogs show title + figure but BOTH option cards are below the visible frame (see 3). Repro 2/2 cover lives.
- Everything else asked: PASS (download, cut, cold start x3 x3 devices, 60 buổi cover offline, iPad 6 boards with no gap, music offline).

## 1. Fold cover 412x1058 — download end to end (UI route)
Title (host mode, rotate tip tapped away) → Thiết lập → «Tải hết để chơi offline» → «Bắt đầu tải»: 33,925 / 33,925 files, 5,050,749,295 B, **14 min** (sandbox line ~8 MB/s), skipped 0, err none, row/panel «Đã tải đủ, chơi offline được», «Còn phải tải: không còn», «Cất sẵn 33.925 / 33.925 món» (shots cover-02/03/04). Online network during download: only `ctm-rank /hello` 429 (0 other failures).
Cosmetic in the done panel (shot cover-04): a stray block «Lúc này không còn việc để chọn — Đóng thẻ này: khi đủ điều kiện, việc sẽ mở lại» under the progress rows (generic kitPanel `opts` text) next to «Lui / về Thiết lập» — confusing wording, harmless.

## 2. Cold start x3 offline (close context, reopen offline), each device
| device | run1 | run2 | run3 | notes |
|---|---|---|---|---|
| Fold cover 412x1058 | ready 2.3 s | 2.1 s | 2.2 s | SW controls, onLine=false, title shown, 9 imgs, 0 broken, 0 pageerror |
| Fold 755x1000 | 2.3 s | 2.3 s | 2.2 s | same |
| iPad 1180x820 | 2.4 s | 2.4 s | 2.2 s | same (no iOS-notice: Chromium emulation) |
**9/9 PASS.** Shots cold-<dev>-1/3.jpg. Failures offline each start: fonts.gstatic Noto Serif woff2 x2 (new, see 4), `/hello` rank, `map-xuan-sang.webp` aborted (navigation cancel).
Note: after an offline reload `KLOAD.all.state` reads «idle» (not persisted); the Settings row recomputed «Đã tải đủ» in earlier QA, not re-checked this run.

## 3. Fold cover 60 buổi OFFLINE, real taps (robot-rt, slice=60, seed 1, bot sens)
653 taps, dead buttons 0, stuck 0, 3 harness findings: two-tap hand «Giúp ma ma việc vặt» (known TWOTAP family), `#kpop` info popover stays open after 3 taps (shot cover-info-noeffect, weather note «Thu · gió heo may», ✕ exists — minor), and:
### ★ PLAYSTOP — cover event dialogs with option cards below the frame
- Life 1 (OFFLINE, buổi ~1, maid «Như Họa»): event «Dò la tin tức» (`kinds serv/maid`). `.dlg kpsc kpanel` shows title + big figure; option cards «Nghe ngóng chung» / «Sai đi dò la» have rects y=1205 / 1345 (frame height 852) = below the screen, no ✕, nothing scrolls; 13 backdrop taps in 16 s dead; the harness left only by its unstick page reload. Shot cover-NOHIT-dola-tin-tuc.jpg + dump cover-NOHIT-dola-dump.json.
- Life 2 (ONLINE, seed 7, buổi ~7, «Cung nữ tam đẳng»): event «Học» — options «Học lễ nghi với cô cô» y=879, «Luyện thêu thùa, chữ nghĩa» y=1019: same; 10 taps / 15 s dead; reload needed. Shot cover-NOHIT-hoc-online.jpg.
- Not seen on Fold 755 (20 buổi) nor iPad 1180 (15 + 15 buổi + 6 boards). Written in MAIN_STATUS + messaged to Foreman F (ae832729). Likely cause: figure card height in the panel on the cover's narrow design frame; scan other `kpsc kpanel` figure dialogs on 412x1058 (family fix).

## 4. Console / network 404 inventory (offline AND online; 3 sizes). My static server answers 404 for anything not in assets.json, so these = URLs the game asks for that exist neither in the manifest nor on the site. Counts are lower bounds (my logger double-counts some events).
| URL pattern | devices seen | online | offline | vs OLD list |
|---|---|---|---|---|
| doubled CDN prefix `ctm-img…/https://ctm-img…/img/<place>-xuan-…webp` + leading-slash `/https://ctm-img…` | none | 0 | 0 | **FIXED** in spring (0 hits in 60+20+20 buổi; summer/autumn/winter NOT reached → family ha/thu/dong unchecked) |
| `img/kit/emo-hanghai`, `emo-hon` | not triggered this run | — | — | not re-tested; still absent from assets.json → still there |
| `img/kit/emo-chuyentam.webp`, `emo-hungkhoi.webp` | cover | 1 | yes | **still there** (absent from manifest) |
| `img/kit/emo-tinhtu.webp`, `emo-m-khochiu.webp`, `emo-tinhnghich.webp` | cover | 1 each | yes | **NEW** names (absent from manifest) |
| `img/kit/emo-anim/binh.webp`, `img/kit/emo-fx/binh.webp` | all 3 | 2 | 1–2 | **NEW** (emo-anim has 949 files in manifest, not `binh`; emo-fx only gian/khoc) |
| `img/kit/emo-anim/vui.webp`, `img/kit/emo-fx/vui.webp` | cover, iPad | 1 | 1 | **still there** (the old `/img/kit/emo-fx/vui.webp`; `emo-anim/vui` is the sibling) |
| `GET /%23n` (literal `#n` used as URL) | all 3 (Fold 755: 70 in 20 buổi) | 1–2 | 1–70 | **still there** |
| `ctm-rank …/hello` 429 | cover, iPad | 1–2 | (fails: ERR_INTERNET_DISCONNECTED, expected) | **still there** online |
| fonts.gstatic.com Noto Serif woff2 x2 (Google Fonts) | all 3 | ok | ERR_INTERNET_DISCONNECTED | **NEW**: webfont not in the offline pack → system serif fallback offline (looked fine in shots; check on the real device if the Vietnamese serif titles change) |
| SW background refresh of img/*.json, assets.json, audio/VOICES.json | — | — | not in failure list this run | not seen as failures (old benign item) |
| ERR_ABORTED img/map-xuan-sang, fig-*, ph-l-light-ls | all | yes | yes | navigation/animation cancels, benign |
Season scene fallback itself: no doubled-prefix hits, so the scene fallback path is not exercised (spring only).
Page errors: **0** in every phase (all runs).

## 5. iPad 1180x820 mini-game boards, offline (RT_TEST_BOARD, shots every 5 s, all looked at)
Vẽ «Thủy mặc» (51 moves 9/10), Cắm hoa (61 moves 8/10), Thêu «Nhớ mẫu thêu» (27 moves 10/10), Múa (24 moves 9/10), Cờ «Ăn quân» (5 moves 10/10), Đàn «Tấu khúc» (15 moves 0/10 raw 3.7 — timing board, harness skill, not a fault). **Board gap: NONE** — in every board the art fills its frame edge to edge; the only free band is the answer bar below it (✓ / ? chip), no blank strip, no cut-off. Shots board-ve/hoa/theu/mua/co/dan-0x.jpg.
Fold 755 (offline, for comparison): Vẽ first board 0 moves / 396 «blocked» = HARNESS deadlock (guard flag `__rtG` not installed when a board is the very first thing in a life; DRAGBLOCK log: hit element is the board's own canvas) — the 2nd Vẽ in the same life: 51 moves 10/10. Múa 9/10, Cờ 10/10. Not a game bug.

## 6. Music on, offline (cover, OPT.snd=1 by script — a fresh profile starts «Im tiếng»)
bgm-fest-thanhminh (CDN track, from SW cache) currentTime advancing 8→68 s, readyState 4, not dead, vol 0.5; bgm-contest also playing offline (vol 0.23). PASS. Log music-cover-offline.jsonl.

## Not covered
Real Samsung / iPadOS Safari behaviour (eviction, 5 GB quota); summer/autumn/winter scenes (fallback path); co-op/rank by nature; long lives (B/D seats); new-life + «Tiếp tục» load on the cover (cold start only reached the title; the 60-buổi cover life itself was started via the UI «Chơi một mình»).

## Handover
Scripts in /home/user/wt/qa2 (s/ = dl.js, cold.js, common.js, server.js; h/ = patched harness copy) vanish with the container; the method above reproduces them. Next action for MAIN: fix the cover figure-dialog clip (family scan on 412x1058), then re-run `robot-rt dev=cover khost=1` on a maid life (origin «Cung nữ tam đẳng») until 60 buổi with 0 «no way out».
