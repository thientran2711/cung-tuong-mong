# IMG-CDN-CHECK — are the git-history images on Cloudflare? (worker of MAIN 213, 30/11 ~05:55Z)

START_CTX ≈ 20 % (estimate). READ-ONLY for git: no history rewritten, nothing deleted anywhere.

Owner question (verbatim 30/11 ~05:42Z): «… mấy cái ảnh này có nằm trên Cloudflare chưa? Nằm lên trên Cloudflare rồi thì dọn kho cũng ok mà.»

## Short answer
**No, not all of them.** The images the game uses now are on Cloudflare (bucket A). But **~39 000 old image versions (6.3 GB raw)
exist only in git history (bucket D)**: old/rejected versions of game pictures, plus dev screenshots, handover shots and figwork.
A history rewrite now would lose them for good. In-use images missing from CF (bucket B) are small (368 blobs, 19 MB), and none of
them is a picture the game shows today (details below).

## How it was measured
- Git: a full (unshallow) fetch of **all 3 601 branches** of origin (pack 7.65 GiB), `git rev-list --objects --all` + `cat-file --batch-check`
  → every blob whose path ends in png/jpg/jpeg/webp/gif/svg/avif, with all its paths; the MD5 of every blob's bytes was computed.
- Cloudflare: full listing of R2 bucket **`ctm-img`** via api.cloudflare.com (59 142 objects, 39.05 GB; same as the public
  `img/_index.json`, n=59 141). R2 etag = MD5 of the object → matched **by content (MD5)**, not only by name.
- "In use" = the path is named by main's game code (index.html, sw.js, dev/build/*.js, string literals + `img/…${…}` name patterns),
  by any CDN manifest (`img/*.json` on CF: FIGURES*, ACTS, EVENTS, INFO, MANIFEST, TN, map-hotspots…), or by main's `assets.json`
  (the offline precache list), or the blob is in origin/main's tree — AND that blob is the current content at that key
  (an older version of a key whose CF copy has different, newer content counts as *not in use* = "superseded").
- "On CF" = a CF object anywhere in the bucket has exactly the same MD5.

## The 4 buckets
| Bucket | Blobs | MB (raw) | MB (packed in git) |
|---|---:|---:|---:|
| A in-use & on CF | 3,166 | 313.0 | 313.1 |
| B in-use & NOT on CF | 368 | 19.2 | 17.9 |
| &nbsp;&nbsp;↳ B1 older versions of icons/* (listed in assets.json; current icons live in git main) | 19 | 2.0 | 0.7 |
| &nbsp;&nbsp;↳ B0 main-tree (served from git, not CF) | 7 | 0.8 | 0.8 |
| &nbsp;&nbsp;↳ B2 matches a code name pattern only | 342 | 16.4 | 16.4 |
| C not in-use & on CF | 1,298 | 871.2 | 860.5 |
| D not in-use & NOT on CF | 38,918 | 6,335.1 | 6,020.6 |
| &nbsp;&nbsp;↳ D2 path never on CF (dev shots, handover, figwork…) | 10,348 | 4,716.2 | 4,401.0 |
| &nbsp;&nbsp;↳ D1 older version of a key that IS on CF (newer content there) | 28,570 | 1,618.9 | 1,619.6 |
| **Total image blobs in history** | **43,750** | **7,538.5** | **7,212.1** |

**History size a rewrite (drop all images from history, keep main's icons) would free: ≈ 7.2 GB packed** of the 7.65 GiB pack
(everything except ~0.4 GB of code/text/audio history). Of that, only **A + C = 4 464 blobs / 1.18 GB** are safe copies on CF today.

### Reading the buckets
- **A (3 166, 313 MB)** — fine: on CF byte-for-byte. (Most of the game's 33 925 CF pictures were never in git at all — painters push
  straight to CF since 15/11; only 3 166 in-use pictures ever passed through git.)
- **B (368, 19 MB) — not a live danger:**
  - B0 7 = files in main's tree now (`icons/*`, `dev/build/icon.webp`): served from git/Pages, kept by any rewrite that only drops `img/`.
  - B1 19 = older versions of `icons/*` (names listed in assets.json; the current icons live in git main).
  - B2 342 = images whose name only *matches a name pattern* in game code (e.g. `img/day-nha-cung-nhan-*-{sang,trua,chieu,toi}.webp`,
    `img/phi-tan-cung-*-p.webp`, `img/wd-dapung-tram-0N.webp`): not on CF, so the game cannot show them today (it loads every
    picture from CF); they look like art that was taken down or never pushed. A rewrite would lose them.
- **C (1 298, 871 MB)** — not used by the game, but a byte-identical copy is on CF (mostly under `img/_keep`, `_backup`, `_rejected`, `_review`…).
- **D (38 918, 6.3 GB) — would be lost by a history rewrite:**
  - D1 28 570 (1.6 GB) = older versions of a picture name that is on CF with newer content (re-paints, rejected rounds).
  - D2 10 348 (4.7 GB) = paths that were never on CF: dev/shots, dev/handover screenshots, dev/figwork, dev/art, scratch dirs.

D by folder (top 15):
| folder | blobs | MB |
|---|---:|---:|
| img/ | 28,177 | 1,593.2 |
| dev/shots | 3,783 | 1,791.9 |
| dev/handover | 3,109 | 2,106.7 |
| dev/figwork | 882 | 273.2 |
| .ahcache/img | 698 | 19.5 |
| .tmp/cdn | 692 | 23.2 |
| dev/art | 600 | 356.2 |
| img/wd512 | 232 | 13.4 |
| img/kit | 158 | 5.8 |
| dev/review | 90 | 28.5 |
| img/pl2 | 83 | 11.3 |
| dev/owner-shots | 55 | 26.3 |
| img/item512 | 53 | 3.3 |
| .tmp/ | 34 | 3.4 |
| dev/test | 32 | 9.9 |

### Top 30 of B by size
| # | KB | blob | path(s) | note |
|---:|---:|---|---|---|
| 1 | 543 | `fb4800c8fd` | icons/icon-512.png | B1 |
| 2 | 472 | `d4c2907f98` | img/phi-tan-cung-dong-trua-p.webp | B2 |
| 3 | 440 | `3c89af86de` | img/phi-tan-cung-xuan-trua-p.webp | B2 |
| 4 | 430 | `0bf342f2d1` | img/phi-tan-cung-dong-chieu-p.webp | B2 |
| 5 | 424 | `29a12d9c57` | img/phi-tan-cung-thu-trua-p.webp | B2 |
| 6 | 421 | `c65f616562` | img/phi-tan-cung-dong-sang-p.webp | B2 |
| 7 | 417 | `a5943f9d06` | img/phi-tan-cung-thu-chieu-p.webp | B2 |
| 8 | 410 | `d49b169b01` | img/phi-tan-cung-dong-toi-p.webp | B2 |
| 9 | 403 | `631c0c52b0` | img/phi-tan-cung-ha-trua-p.webp | B2 |
| 10 | 403 | `4810fa33db` | icons/icon-512.png | B0 |
| 11 | 399 | `d6afd38fac` | img/phi-tan-cung-xuan-chieu-p.webp | B2 |
| 12 | 396 | `d0241b1398` | img/phi-tan-cung-ha-chieu-p.webp | B2 |
| 13 | 386 | `3b2f6facb0` | img/phi-tan-cung-thu-sang-p.webp | B2 |
| 14 | 368 | `66bd26a58c` | img/phi-tan-cung-ha-sang-p.webp | B2 |
| 15 | 361 | `2c8db28f3c` | img/phi-tan-cung-xuan-sang-p.webp | B2 |
| 16 | 358 | `95c948e05f` | img/phi-tan-cung-ha-toi-p.webp | B2 |
| 17 | 351 | `bc65dd9db8` | img/phi-tan-cung-thu-toi-p.webp | B2 |
| 18 | 331 | `59b8cb7b69` | img/phi-tan-cung-xuan-toi-p.webp | B2 |
| 19 | 268 | `4f129f7196` | img/day-nha-cung-nhan-xuan-trua.webp | B2 |
| 20 | 259 | `379b9c2bfa` | icons/icon-maskable-512.png | B0 |
| 21 | 245 | `0ee6839821` | img/day-nha-cung-nhan-ha-trua.webp | B2 |
| 22 | 244 | `1e17d82284` | img/day-nha-cung-nhan-dong-trua.webp | B2 |
| 23 | 244 | `56331a9c29` | img/day-nha-cung-nhan-xuan-toi.webp | B2 |
| 24 | 243 | `f6458a9fa9` | img/day-nha-cung-nhan-thu-trua.webp | B2 |
| 25 | 242 | `8115741fe9` | img/day-nha-cung-nhan-thu-toi.webp | B2 |
| 26 | 227 | `08efe9a454` | img/day-nha-cung-nhan-ha-chieu.webp | B2 |
| 27 | 223 | `bbccff2d70` | img/day-nha-cung-nhan-dong-toi.webp | B2 |
| 28 | 221 | `5eb6b069a9` | img/day-nha-cung-nhan-xuan-sang.webp | B2 |
| 29 | 219 | `c22518993f` | img/day-nha-cung-nhan-ha-toi.webp | B2 |
| 30 | 219 | `862295cde0` | img/day-nha-cung-nhan-dong-chieu.webp | B2 |

### Top 30 of D by size
| # | KB | blob | path(s) | note |
|---:|---:|---|---|---|
| 1 | 10,070 | `a18aaf5566` | dev/handover/review-sheets/han_ladder4_L1773.png | D2 |
| 2 | 9,183 | `717bf999cd` | dev/handover/review-sheets/thu_8bac_135_full_L1781.png | D2 |
| 3 | 8,686 | `842d8b4ed7` | dev/handover/review-sheets/qp_thu_L2055/4_L2066_SyhjivZUb8.png | D2 |
| 4 | 8,655 | `829679e102` | dev/handover/review-sheets/qp_thu_L2055/3_L2055_maucoi_0eUzX6bTfW.png | D2 |
| 5 | 8,632 | `61c4bfcef5` | dev/art/rank8-trio/trio_t8_s62_s64_s65.png | D2 |
| 6 | 8,585 | `05cf02bc1e` | dev/shots/residence/sheet-ha.jpg | D2 |
| 7 | 8,415 | `d59879c2a6` | dev/shots/residence/sheet-xuan.jpg | D2 |
| 8 | 8,363 | `f8f56315fd` | dev/shots/residence/sheet-thu.jpg | D2 |
| 9 | 8,310 | `0e13f6daeb` | dev/shots/residence/sheet-dong.jpg | D2 |
| 10 | 8,113 | `eec084820d` | dev/shots/residence/sheet-xuan-sang.jpg | D2 |
| 11 | 8,105 | `cc9c674bea` | dev/art/owner_runs/L2245_dapung_han.png | D2 |
| 12 | 7,466 | `daf1f2488a` | dev/art/rank8-trio/trio_t7_s62_s64_s65.png | D2 |
| 13 | 7,338 | `0b9eb23eb2` | dev/art/rank8-trio/trio_t6_s62_s64_s65.png | D2 |
| 14 | 7,270 | `8aa1bf652a` | dev/art/rank8-trio/trio_t5_s62_s64_s65.png | D2 |
| 15 | 7,062 | `0e0c0f97e7` | dev/handover/review-sheets/thu_8bac_135_L1781.png | D2 |
| 16 | 6,538 | `3632c17118` | dev/handover/review-sheets/qp_thu_L2055/1_L2046_lJtrwXcgv9.png | D2 |
| 17 | 6,512 | `ad53e39c52` | dev/handover/review-sheets/maid_prod_m10_L1905.png | D2 |
| 18 | 6,489 | `9a6d5a6170` | dev/handover/review-sheets/thu_3persons_L2026/s63_t5_VX7n6nnMMU.png | D2 |
| 19 | 6,469 | `24b7dd40f4` | dev/handover/review-sheets/thu_3persons_L2026/s64_t5_TdwzirZVNR.png | D2 |
| 20 | 6,415 | `f3b693703a` | dev/handover/review-sheets/thu_3persons_L2026/s65_t5_hu2BMeovqL.png | D2 |
| 21 | 6,386 | `e8f0d214a5` | dev/shots/loading/1-loading-mid-ipad-1366x1024.png | D2 |
| 22 | 6,365 | `fff08bc85c` | dev/art/rank8-trio/trio_t3_s62_s64_s65.png | D2 |
| 23 | 6,357 | `544a37db28` | dev/art/rank8-trio/trio_t4_s62_s64_s65.png | D2 |
| 24 | 6,281 | `7c09d42b8d` | dev/handover/review-sheets/qp_thu_L2055/2_L2055_loi_fHztbiqCDY.png | D2 |
| 25 | 6,188 | `2befb6fc3e` | dev/handover/review-sheets/dong_g28_t1-3_L1814.png | D2 |
| 26 | 6,050 | `ca07612e48` | dev/handover/review-sheets/thu_3persons_L2026/s65_t4_yiuSxfTPW9.png | D2 |
| 27 | 6,033 | `589c0f9f9b` | dev/handover/review-sheets/thu_3persons_L2026/s63_t4_yiuSkfDPW9.png | D2 |
| 28 | 5,954 | `02bb9bd05e` | dev/handover/review-sheets/thu_3persons_L2026/s65_t3_KLpQvyokqp.png | D2 |
| 29 | 5,943 | `cdda2b4ffc` | dev/handover/review-sheets/thu_3persons_L2026/s65_t1_O6Eg1KUynm.png | D2 |
| 30 | 5,939 | `5146588d02` | dev/art/owner_runs/L2286_tan_diudang_magnific.png | D2 |

### Side finding (no action taken)
55 image names written literally in main's code/manifests are on CF under no key and never were in git — mostly
comments/placeholders (`img/item-X.webp`, `img/x.webp`, `img/old-nb/*` (49 from an old note-book list), `img/kit/veil-por-{f,k,m}.webp`,
`img/kit/origin-bd.webp`, `img/nau.webp`, `img/theu.webp`, `img/tu-ninh-cung-ngu-ha-sang.webp`). Full list in the data file below.

### Data
Per-blob table (sha, paths, size, md5, bucket): built in the worker's scratchpad (rows.json, 43 750 rows) — re-run recipe:
`git fetch --unshallow origin '+refs/heads/*:refs/remotes/origin/*'` (~5 min, 7.7 GB) then the rev-list/cat-file/MD5 match above.

## PHASE 2 (MAIN 213 05:37Z, owner consent OD 05:55Z): copy B + D to Cloudflare — see status below
**Where (worker's decision, flagged to MAIN):** a NEW private R2 bucket **`ctm-img-archive`** (same account, created 05:45Z), NOT `ctm-img`.
Why not "same path in ctm-img": (1) the game itself downloads `img/_index.json` (jph/j82/jfeel/jopic "is this picture on the CDN?"
checks), and cdn_sync rebuilds it from the whole bucket — +39 k archive entries would grow every player's download from 4.1 MB to ~7 MB;
(2) B2 at its own path would make those same checks start SHOWING taken-down art in the game, and D1 at its own path would OVERWRITE the
current painting with an old one. The archive bucket has no Worker / public URL, so it has zero effect on the game.
- B (368) = single objects `B/<git path>~<blob sha12><ext>`.
- D (38 918) = 71 tar packs `D/pack-NNNN.tar` (≤ 90 MB each; members named `<git path>~<blob sha12><ext>`), because 39 k single PUTs at
  the shared API limit (~3/s) would take ~3.6 h and starve other sessions; packs take ~71 requests.
- `_map.json` = every row: [object, member, git blob sha1, md5, bytes, bucket, all git paths] + the etag of every object.
- Check: every PUT's etag is compared with the local MD5 (refused on mismatch); after upload the bucket is listed and every object's etag
  re-checked against the map → B = 0 / D = 0 counted over ctm-img ∪ ctm-img-archive.
- Read back later: `GET …/r2/buckets/ctm-img-archive/objects/<key>` (api.cloudflare.com), `tar -xf`.

### Phase 2 status
- **DONE ~05:57Z — B = 0, D = 0.** Bucket `ctm-img-archive`: **440 objects, 6 392.8 MB** = 368 B single objects + 71 D tar packs
  (38 918 members) + `_map.json` (39 286 rows). Every PUT etag = local MD5 (0 mismatches, 0 errors); re-listing: 440/440 etags match,
  0 missing. Spot check by content: packs 0000, 0035, 0070 downloaded, 3 102/3 102 members' MD5 = git blob MD5.
- After phase 2, every image blob that ever existed in git history (43 750) has a byte-identical copy on Cloudflare
  (A + C in `ctm-img`, B + D in `ctm-img-archive`). Nothing deleted, no history rewritten; `ctm-img` untouched.
- Handover: none needed (task complete; worker stops). History slimming = separate planned step (CDN.md «Lịch sử git»).
