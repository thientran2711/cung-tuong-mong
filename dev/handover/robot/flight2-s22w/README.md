# flight2-s22w (s22 #3, 1/12) — POST-LAND life on LIVE 63dbf936 (F-KHOST3, pin f719a854), HOST cover 452x1158 ?khost=1, harness p2 + counter sampler (cp=25), seed 2026112733, cautious
## FINAL b306 (y3, ~08:30Z): PS 0, stuck 0, dead 0, NO-WAY-OUT = 0 in 306 buổi, no page reload at all (counters continuous).
Baseline e4aca93f (F-KHOST2): 5 no-way-outs in 602 buổi (≈0.83/100 → expected ≈ 2.5 in 306; P(0) ≈ 8 %). Together with s22u on 9d898826 (same code, b305, 0 no-way-out) = 0 in 611 buổi on the F-KHOST3 code vs 5/602 before → p ≈ 0.7 % (Poisson, expected ≈ 5.1 → P(0) ≈ 0.6 %). The «mở bung máy» flight note can be withdrawn.
Bugs: TWOTAP plaque «Xóa dấu vết» «Chọn» ×1, TWOTAP hand «Lén trả lại» ✓ ×1 (both known, non-PS).
COUNTERS (cumulative, one page load): b25 KIT_GHOST_R21/TAP0/KIT_GHOST0/KSZ_KEEP32 · b50 43/1/0/34 · b75 63/4/0/34 · b100 82/6/0/34 · b125 103/9/0/34 · b150 120/10/1/36 · b175 144/12/1/68 · b200 163/14/1/70 · b225 181/15/2/70 · b250 197/16/2/70 · b275 212/18/3/70 · b300 229/21/3/106.
Net KIT_GHOST creeps +1 per ~75–100 buổi (3 in 300: tiny, never runaway); KSZ_KEEP steps up in bursts (36→68 at ~b160–175, 70→106 at ~b275–300), flat in between.
