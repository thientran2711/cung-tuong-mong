# result-panel-fit — night result card cut off by the right screen edge (owner 29/11 ~19:20Z, iPad landscape)

PRIORITY #1 CHECK: OD/KIT §62 night card (review/night-end), KIT §0.0a «size by --kvh, never vh/dvh» | main dev/build/jne.js:288-291 (kv2 night card: picture width min(54vw,calc((100dvh - 40px)*1.333))), j93 kmStage, raw `dvh` in 15 files | review/* none on this | claims none.
KIT CHECK: reuses kitNightEnd / kmStage / kitRows / kitKemRow; no new part, no new CSS look.

## Root
The night card (jne kitNightEnd: HOÀNG THƯỢNG / KẾT CỤC / NGƯỜI ẤY / ĐƯỢC / KÈM + item rows) sizes its iPad picture with `dvh`. A browser that cannot
read `dvh` (iPad Safari before iPadOS 15.4, some in-app views) drops that declaration → the picture falls back to width:100% of the row → the words
column is squeezed to 182 px and pushed past the right edge (title «Đ…») = the owner's shot. Reproduced by telling the game `dvh` is unsupported and
breaking every `dvh` (test NODVH mode): iPad + iPad Pro night card FAIL. Same family: 19 raw `dvh` declarations in 15 files (j79/jksize frame heights
--kph, j93 kmStage, jcui, jk3, jkpc, jpromo, jcoopchat, j53, jitd, jk2b…) — custom-property ones (--kph) become «no height» on such a browser.
Second fault found by the same scan (MODERN browser, Fold): a long night card's item rows ran below the screen (law 10: big picture kept while words don't fit).

## Fix
1. dev/build/jdvh.js (new, 2nd module): only on a browser without `dvh`, every game <style> gets `dvh` → `vh` when added / changed (inside the host
   frame vh = frame height → same sizes); modern browsers untouched. Whole family in one place, no ruling changed (jksize kv1 «100dvh» etc. kept).
2. jne kitNightEnd fit: once the words show, while any part of the card leaves the screen or the list scrolls, the picture steps down (90 %, min
   BAL.nightEnd.picMin 140 px; the kit max-height transition is off while fitting). Only then the list may scroll (worst case 9 rows + 3 items on Fold).
KIT.md: §0 OLD-SAFARI GUARD line + §62 FIT line (added in their sections).

## Scan — dev/test/result-panel-fit.js (HOST; iPad 1180x820, iPad Pro 1366x1024, Fold 755x1000 × modern / no-dvh browser × night card, result dialog, kmStage screen)
**Before (LIVE c019fcef): 18 cases, 4 FAIL. After: 18 cases, 0 FAIL.** Narrower Safari windows (1080, 980) render the same canvas scaled (host mode, checked: inner stays 1180x820).
Stills before|after: CDN img/_review/result-panel-fit/ (night card iPad no-dvh, Fold modern). Looked at each.

## Tests
- result-panel-fit.js 0 FAIL; kit-kem-row.js PASS.
- night-end.js: crashes in its own setup (`#dawn` missing, line 26) — SAME crash on unchanged c019fcef: stale test, pre-existing.

## Files
dev/build/jdvh.js (new), dev/build/assemble.py (module list), dev/build/jne.js, dev/kit/KIT.md, dev/test/result-panel-fit.js (new), index.html + sw.js rebuilt. 0 LIVE deletions.

## Scan table
| browser | device | screen | before | after |
|---|---|---|---|---|
| modern | ipadAir | night | ok | ok |
| modern | ipadAir | result | ok | ok |
| modern | ipadAir | stage | ok | ok |
| modern | ipadPro | night | ok | ok |
| modern | ipadPro | result | ok | ok |
| modern | ipadPro | stage | ok | ok |
| modern | fold | night | off-screen | ok |
| modern | fold | result | ok | ok |
| modern | fold | stage | ok | ok |
| nodvh | ipadAir | night | off-screen,words column squeezed | ok |
| nodvh | ipadAir | result | ok | ok |
| nodvh | ipadAir | stage | ok | ok |
| nodvh | ipadPro | night | off-screen,words column squeezed | ok |
| nodvh | ipadPro | result | ok | ok |
| nodvh | ipadPro | stage | ok | ok |
| nodvh | fold | night | off-screen | ok |
| nodvh | fold | result | ok | ok |
| nodvh | fold | stage | ok | ok |