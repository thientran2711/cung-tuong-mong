# flight2-s20i — FLIGHT-SWITCH (not LIFE DONE)
Stopped on foreman order (F c4, FLIGHT PLAN MAIN 190 18:10Z) at buoi 502, 28/11 ~18:35Z. Build b=62cf09ce1877 (main 42b55b80), ipad, bot=greedy, seed=2026112584, pick="Tinh duong|Truyen thai y". Run: 15:26Z start, container idle-kill at 15:32Z (buoi ~1-2), resumed 17:28Z with resume=1, ran to buoi 502.
Harness: killed on purpose by pkill (the 2nd bugs row "page.waitForTimeout ... closed" is that kill, not a game bug).
## Finds
- Row 1 (harness/load): first-load screen "Lan dau nhap cung" stalled once at start, cleared by a real tap on "Vao cung ngay". Not repeated.
- DEMOTION: rank maid 4 -> maid 0 at buoi 413 (year 4 turn 34 tuan 1 buoi 0), right after dialog "Bi danh don", event .kne; shot shots-flight2-s20i/m-rank-413-107.png. Cause not stated on screen. HUD shows maid 4 again at buoi 477, maid 0 at 502.
- Promotion roads: 31 seen / 26 picked, ALL "exam" (no other road kind seen); rank over time: maid 0 -> maid 4 (buoi ~367) -> maid 0 (413) -> maid 4 (477) -> maid 0 (502).
- Console 404 "/https://ctm-img.victoria-tntt.workers.dev/img/..." leading-slash URLs: >=3 lines logged (run-i.log 1, run-i2.log >=2). Also /img/kit/ico-download.webp 404, /img/kit/emo-anim/binh.webp + emo-fx/binh.webp 404, tg-act-choang.webp 503, /hello 429 at start.
- NOT seen in 502 buoi: Ban hoa at Dien tuyen, NO-TURN, Cho tin softlock, illness dialog / cure road, two-tap plaques, dead buttons, off-screen dialog buttons. stuck 0, dead 0.
## Resume
ckpt + json copied here (flight2-s20i.ckpt.json). Resume only if the foreman asks: serve 62cf09ce1877 via dev/test/rt-serve-build.sh 42b55b8013e1b5355c65d8962e9e377475225f25 8767, then robot-rt.js ... life=flight2-s20i resume=1.
