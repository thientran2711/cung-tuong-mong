START_CTX: ~0% of window (session start), depth 1.
PRIORITY #1 CHECK ('selx compress cdn webp budget'): OD 0 | ledger 0 | claims C-WEIGHT-1 (this seat) | main 0 | review/* 0 | archive 0. Reused: dev/site/cdn_sync.py (R2 upload, proxy auth) — no compressor existed, wrote recomp.py (Pillow WebP, quality binary search, same pixel size, alpha kept, SSIM guard).

# C-WEIGHT-1 — over-budget CDN images (order MAIN 219, 01/12 14:45Z)

## Result
3332 files re-encoded + uploaded to the SAME CDN paths: 1136 MB -> 828 MB (-27%), pixel sizes unchanged (asserted per file), alpha kept. Originals backed up FIRST at img/_backup/c-weight-1/<path under img/> (backup count 3332 == upload count 3332, size of each backup == original, live size == new; checked against img/_index.json). No code / hash change: SW cache name bumps per build, CDN paths unchanged, so nothing on review/c-weight-1.
Scan: 4548 game-served webps > 250 KB (excl. img/_*, fig-cut, share, review sheets). Not touched: see "Kept / held" below.

## Family table (budget decided from how the game draws it; MAIN/Foreman C verdicts 01/12 16:11Z)
| group | count | budget | before total / max | after total / max | still over budget | lowest q | min SSIM |
|---|---|---|---|---|---|---|---|
| pl2 scenes (350 KB, q50) | 396 | 350 KB | 154 MB / 602 KB | 113 MB / 404 KB | 28 | q50 | 0.953 |
| hd figure twins (250 KB, q>=70 only) | 2113 | 250 KB | 720 MB / 508 KB | 510 MB / 249 KB | 0 | q70 | 0.906 |
| event pics (300 KB, q50) | 584 | 300 KB | 188 MB / 1098 KB | 155 MB / 497 KB | 96 | q50 | 0.927 |
| others: por/item/place/intro/hi/map/kit stills (250 KB, q50) | 224 | 250 KB | 63 MB / 682 KB | 45 MB / 379 KB | 33 | q50 | 0.949 |
| selx (250 KB, q35 floor) | 15 | 250 KB | 11 MB / 938 KB | 4 MB / 328 KB | 8 | q35 | 0.887 |
| **TOTAL uploaded** | 3332 | | 1136 MB | 828 MB (-27%) | | | |

Budgets: selx = 2048x1536 / 2688x1386 painted backgrounds drawn full-bleed (cover) on Fold 3:4 and iPad, source already upscaled 1.15–1.3x on device => no pixel shrink; 6 of 15 hit 250 KB, 9 land 244–328 KB at q35 (flagged; 250 would need q<35 or fewer pixels). HD twins exist only for big draws: 250 KB, only where q>=70 reached (faces/embroidery identical on sheet). pl2 1792px scenes 350 KB q50. Event pictures 300 KB q50. Others 250 KB q50.
Never shrank pixels. Figures fig-* 900px and por-* were already <=193 KB / <=323 KB (por-maid 66 + por-consort 19 over, re-encoded in 'others').

## Kept / held (NOT uploaded) — lists in c-weight-1-kept.json
- 250 hd figure twins that need q<70 for 250 KB: KEEP ORIGINALS (proposed budget ~350 KB; MAIN/owner decides).
- 14 img/hd2 player twins (1335x2700): KEEP (q60 softens skin/hair).
- 32 img/nvp-v*.webp (0.5–1.9 MB): HELD, untouched — use unknown, no reference in dev/build or CDN manifests (FOR MAIN).
- 539 animated WebP img/kit/emo-anim/*-act* > 400 KB (920 animated total): SKIPPED. WARNING FOR EVERY FUTURE COMPRESSOR: these are multi-frame animated WebP (45–61 frames, 288x288); a plain Pillow re-save keeps only frame 1. Lossy frame-preserving re-encode only saves 281 -> 278 MB (already at q50 floor) => frame-count/size reduction is a separate decision (FOR MAIN).
- Not game art, ignored: large img/*sheet*.jpg / nvp-scene-contact-sheet.png (review sheets), img/share/*.png, img/fig-cut/*.png (source cuts, not referenced).
- Still over budget after re-encode (flagged, best look kept): pl2 28 >350 KB (max 404), event pics 96 >300 KB (max 497), others 33 >250 KB (max 379; mostly nvp-like long scenes: tu-ninh/thai-y/ngu-* 17-picture sets), selx 8 >250 KB (max 328). Per-file flag column in c-weight-1-files.tsv.
- Anchor check (dev/art/mkfit) did NOT run: mediapipe not installed; 20 por-consort-*-a51 faces were re-encoded at identical pixel size (no geometry change). MAIN: run python3 -I dev/art/mkfit/verify.py if wanted.

## Per-file before/after
dev/handover/reports/c-weight-1-files.tsv (key, px, before, after, q, ssim, worst 64px tile ssim, OVER flag) — 3332 rows.

## Sheets (before|after FACE/top crop, before|after DETAIL crop, 100%)
https://ctm-img.victoria-tntt.workers.dev/img/_review/c-weight-1/ : sheet_selx.jpg sheet_hd-figures.jpg sheet_pl2.jpg sheet_event-pics.jpg sheet_others.jpg sheet_emo-anim.jpg ; live_fold.png live_ipad.png (below).

## Live check (after upload, ?v busting, Fold 755x1000 + iPad 1180x820)
One picture per family loaded from the CDN, 0 failed requests, looked right: hd figure big view (consort c14 t7 a18 v2), pl2 scene (nhat-noi thi-dong-chieu), event pic (ham-an cung dong trua), portrait (por-consort c01 t8 a51); selx 5 bgs cover-fit on both devices. Pages: live_fold.png, live_ipad.png in the sheet folder. NOTE: selx-*/hd twins are not all wired in main (selx lives on review/selection-scene); the check is the CDN pictures at device size, not a game screen.

## Rollback
bash dev/handover/reports/c-weight-1-rollback.sh [--dry-run] ['img/pl2/*']   (needs dev/site/cdn_sync.py in the checkout; copies img/_backup/c-weight-1/* back to the original keys; dry-run verified on selx-so-*).

## Tools (kept in scratch, summary): recomp.py = binary-search quality (method 4) then method 5, floor q50 (q60 figures, q35 selx), SSIM guard 0.92, size assert; recomp_anim.py frame-preserving (unused, result not worth it).
Handover: nothing pending; context ~used small. FOR MAIN: nvp-v + emo-anim decisions, the 250 kept hd twins budget.
