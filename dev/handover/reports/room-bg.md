# ROOM-BG — the room backdrop comes back by itself (worker ROOM-BG, child of MAIN 204)

PRIORITY #1 CHECK: OD/MAIN_STATUS room backdrop → KIT §102.6 ROOM PICTURE NEVER EMPTY (KK38, keeps the previous painting while the next decodes; no retry) | main: jcdn.js part 2 (FIG-NEVER-GREY f9c5df5a, retries `<img>` only), j11 pxScene, jkstage scimg observer, jres resScene/RANK_ROOM | review/*: fig-bg*, kit-display-room*, rooms*, origin-bg, scroll-keep 805d1135, veil-* — none retries a failed CSS background or the Pixi room copy | claims: VEIL-FREEZE / SCROLL-FIX = other roots (veil / scroll), not this one.
KIT CHECK: reuses jcdn (RETRY back-off, GONE codes, probe, online/visibility kicks — the FIG-NEVER-GREY machinery), #scimg (renderStage, the one writer), j11 Pixi copy, jres stand-in rooms (tam-cung-dem / phi-tan-cung). No new UI part, no CSS.

Owner (29/11 ~19:23Z, verbatim): «Cái bàn này là nó mất cái nền phòng nãy giờ chưa thấy sửa lại luôn.» iPad 1180x820, LIVE c019fcef, Hành sự, buổi sáng, Thừa Minh cung · Chiêu Huy điện: kit beige stripes instead of the room painting.

## Root (b) — a failed backdrop load was never asked again
- (a) art missing? NO. All 656 room / place paintings the game can pick (jres RES_VAR + RANK_ROOM + j94 SCN_VAR) are on the CDN (`img/_index.json`, 0 missing). Thừa Minh: `thua-minh-cung-phi-ha-sang.webp` etc. present. Nothing for KIT_REQUESTS.
- (c) a recent landing? NO. renderStage / pxScene unchanged in be5d963e / c019fcef.
- (b) YES. The stage backdrop is two layers: the Pixi copy (j11) over the CSS `#scimg`. On one failed load (weak line / 5G cell):
  - Pixi: `PIXI.Assets.load` rejects → catch shows `#scimg`; `PX.key` keeps this buổi's key and PIXI keeps the rejected promise → never asked again until the buổi changes.
  - CSS `#scimg`: the browser does not refetch a failed CSS background; renderStage writes the SAME url every render (no change → no request); jcdn part 2 (FIG-NEVER-GREY) only listens to `<img>` errors; jload lAfter marks a failed picture "done" after 90 s.
  - → `#stage`'s own kit background (the beige `repeating-linear-gradient` stripes) shows for the rest of the buổi. «nãy giờ» = exactly that.
- Reproduced on LIVE c019fcef: 4 cut loads of `thua-minh-cung-phi-ha-sang.webp`, line whole afterwards, 45 s later still stripes (same picture as the owner's).

## Fix (whole family: every CSS background picture + the Pixi room copy)
- `dev/build/jcdn.js` part 3 (CSS BACKGROUND PICTURES): every on-screen CDN background url (inline every 3 s, full computed sweep every 15 s, skipped in the background) gets ONE detached probe Image of the same url; failed → back-off 1.5 / 4 / 10 / 30 s then every 30 s, at once on `online`, foreground, or any CDN picture landing; when it lands every element showing that url is re-painted in place (background-image none → same value inside one task: no flash, the url string never changes, every reader of `#scimg` and the §102.6 observer see the same value). 404/403/410 → `KCDN.bgGone` and the stage room shows its stand-in room under it (never stripes). Covers `#scimg`, `.kbg` kit backdrops, scene/event/veil pictures, every CDN `background-image`.
- `dev/build/j11.js` `pxBgRetry`: the Pixi copy retries on the same back-off; the rejected PIXI promise is dropped (`Assets.loader.promiseCache`).
- KIT.md §102.7 ROOM PICTURE COMES BACK BY ITSELF (next to §102.6).
- No player workaround: nothing to tap, no «tải lại».

## Tests
- `dev/test/room-bg.js <fold|ipadAir> <outdir>` — one game; 26 stage backdrops (8 palaces × Tần/Phi/Quý phi, day/night, Ngọc Thanh các, every place of places(): Ngự hoa viên, Ngự thư phòng, Dưỡng Hòa điện, Đức Thọ cung, Khôn Ninh, Thái y viện, Kính sự phòng, Lãnh cung, Cung nhân, Tân giả khố, Thượng thư phòng, A ca sở, Đông cung, Ngự thiện phòng, Phật đường, Nội vụ phủ, Dưỡng Tú viện); the first 3 requests of EVERY room painting are cut (connection reset); after 22 s the stage (people/panels/overlays hidden) is compared with the bare kit stripes (mean |diff|; stripes ≈ 0). `ROOT=<dir>` serves another build (before/after).
- `dev/test/room-bg-probe.js` — the owner's exact scene (Thừa Minh · Chiêu Huy điện, Phi, buổi sáng) with `FAIL=n FAILRE=<name>`.
- Regression: `dev/test/stage-pic-wait.js index.html` (§102.6) PASS on this build (Fold + iPad, Pixi + CSS).

## Before / after (3 cut loads per painting, 22 s)
| backdrop | Fold LIVE | Fold branch | iPad LIVE | iPad branch |
|---|---|---|---|---|
| home-canh-phuc-Tần | 0.1 **stripes** | 96.2 painting | 0.1 **stripes** | 89.6 painting |
| home-khai-tuong-Phi | 0.8 **stripes** | 93.7 painting | 0.2 **stripes** | 88 painting |
| home-chung-tu-Quý phi | 0.9 **stripes** | 94.9 painting | 0.1 **stripes** | 88.4 painting |
| home-ham-an-Tần | 0.1 **stripes** | 88.6 painting | 0.1 **stripes** | 81.2 painting |
| home-thua-minh-Phi | 0.3 **stripes** | 89.9 painting | 0.1 **stripes** | 83.8 painting |
| home-dien-huy-Quý phi | 0.1 **stripes** | 92.4 painting | 0.2 **stripes** | 86.1 painting |
| home-vinh-hoa-Tần | 0.1 **stripes** | 86.9 painting | 0.2 **stripes** | 81.3 painting |
| home-truong-xuan-Phi | 0.2 **stripes** | 82.5 painting | 0.2 **stripes** | 75.5 painting |
| home-ngoc-thanh | 0.3 **stripes** | 86.5 painting | 0.2 **stripes** | 80.5 painting |
| place-vuon | 52.2 painting | 52.6 painting | 0.1 **stripes** | 52.6 painting |
| place-thu | 70.7 painting | 70.8 painting | 0.3 **stripes** | 66.4 painting |
| place-dtd | 58.3 painting | 58.5 painting | 0.3 **stripes** | 59.3 painting |
| place-tn | 80.4 painting | 80.7 painting | 0.1 **stripes** | 78.3 painting |
| place-kn | 61.6 painting | 62 painting | 0.3 **stripes** | 55.7 painting |
| place-tyv | 83 painting | 82.3 painting | 0.1 **stripes** | 79.4 painting |
| place-ksp | 87.5 painting | 87.2 painting | 0 **stripes** | 85.1 painting |
| place-lc | 71 painting | 71.9 painting | 0.1 **stripes** | 76.3 painting |
| place-cnh | 68.6 painting | 70 painting | 0.1 **stripes** | 68.7 painting |
| place-tgk | 74 painting | 74.9 painting | 0.4 **stripes** | 83.2 painting |
| place-ttp | 92.5 painting | 93.2 painting | 0.4 **stripes** | 92.9 painting |
| place-acs | 63 painting | 62.8 painting | 0.4 **stripes** | 59.7 painting |
| place-dc | 65.4 painting | 65.4 painting | 0.3 **stripes** | 62.1 painting |
| place-nth | 90.6 painting | 90.5 painting | 94.4 painting | 94.6 painting |
| place-pd | 82.8 painting | 83.3 painting | 80.6 painting | 80.6 painting |
| place-nvp | 14.5 painting | 101.1 painting | 98.6 painting | 98.7 painting |
| **stripes left** | **9/25** | **0/25** | **22/25** | **0/25** |

(score = mean |diff| vs the bare kit stripes, 0-255; < 12 = stripes. `place-dtv` Dưỡng Tú viện is only a stage inside the tú nữ road (jselxsc sets its painting `duong-tu-vien`); the scan put her there outside that road, so it is dropped from the scan — not a backdrop the player can see empty.)

## Stills (looked at, scratch only — not in git)
- iPad 1180x820, owner's scene, 4 cut loads: LIVE = stripes (`ipadAir-thua-minh-live-f4.jpg`), this branch = room painting back (`ipadAir-thua-minh-fix-f4.jpg`).
- CDN review folder `img/_review/room-bg/`: ipad-thua-minh-live.jpg (LIVE, stripes) / ipad-thua-minh-fix.jpg (branch, painting back), fold-live.jpg / fold-fix.jpg (Cảnh Phúc cung stage, 3 cut loads). The verdict giver wipes it.

## Notes
- KIT-STD-SCAN (REPORT_ONLY, Fold + iPad): FAIL 16 (X06 12, X08 4) — rules this branch does not touch (diff = jcdn part 3 + j11 retry, no markup or CSS); not re-run on LIVE.
- Base: built on LIVE c019fcef, merged LIVE origin/main 4507e4af (a6cfe450); 0 LIVE deletions; owner scene re-checked on the merged build (4 cut loads → painting back).
