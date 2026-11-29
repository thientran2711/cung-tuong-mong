# DLG-CLIP — «Cung nữ bị ức hiếp» option cards hidden 30–60 s (FLIGHT play-stopper)

PRIORITY #1 CHECK: OD n/a (bug) | main jemoact.js:510 eaHitMineCard | review/* dlg-dead-btn* (click-dead after scroll), kk71-handclip (hand panel plate) — neither touches the hand-deal wait; no owner | claims none (KK79 idle; E-FS4 20:38Z/20:50Z, F c3 14:52Z lines unowned).
KIT CHECK: reuses kitHand (§101 jkhand), kszlive/ksz3 frame, kitFrameApply — no new UI part; one timing helper added to the existing kit part.

Branch `review/dlg-clip` on LIVE c2ac3711 (rebased from 81f9733c), built index.html + sw.js, 0 deletions. Session DLG-CLIP (worker of MAIN 192, now MAIN 193).

## ROOT (reproduced, not guessed)
Not a sizing bug. `kitHandDeal` / `kitHand mount` / the showModal wrapper (jkhand.js) release the hand of option cards (`.opts.khand.khpre`, `opacity:0`) only after **two requestAnimationFrame steps**. On a slow / busy page rAF is starved: the cards stay hidden, the right pane measures 0 high, and hit-testing the card centre returns `DIV.k3body` — exactly the E-FS4 dump (cards 95x153 at x604 y187, `hit:false`, `cover:DIV.k3body`, `kszbs`, frame 860x780).
Repro (needs no robot): `dev/handover/robot/...` stills vs a page whose rAF is delayed 4 s → LIVE shows the same screen as FS4-speed-2-softlock-now.png and stays there; removing `khpre` by hand makes the dialog normal at once. The «tap on the scene recovers it» in the 20:50Z note = an input-driven relayout.
jkstage's figure wait used the same rAF×2.

## FIX (kit level, law 9; jkhand.js + jkstage.js; KIT.md §101 «NEVER HIDDEN BY A STARVED FRAME»)
- `kitRaf2(cb)`: rAF×2 **or** `KIT_HAND.rafMs` (1200 ms) timer, once. Used by deal, mount, long-name relay, showModal re-pass, jkstage figure wait.
- `kitHandRelease(M,m)`: hard cap — a frame on screen `readyMs + holdMs` (700 + 900 ms) never keeps `khpre`.
- Knobs `rafMs`, `holdMs` live in KIT_HAND with the other layout numbers (no game number).

## SCAN (law 11, the whole group) — `dev/test/dlg-clip-reach.js`
(`dev/test/dlg-clip.js` already exists = older TEXT-clip scan, so the new button-reach scan has its own name.)
Every dialog kind: «Cung nữ bị ức hiếp» ×3 scolders + long text, choice 2 / 2-long / 6-long, notice-long, result-long, info-long, + 3 sampled PEND event dialogs; Fold 755x1000, iPad 1180x820, cover 412x1058; rAF slowed 5 s per frame after boot. A fresh page per case. PASS = within 2.6 s of the dialog being open every enabled `.opt`, `#mclose`, kit ✕ is on screen, opacity > .9 and hit-testable. A kind that never opens under slow rAF but opens normally = FAIL.

| build | Fold | iPad | cover |
|---|---|---|---|
| LIVE c2ac3711 (index.live) | 3/10 reachable, 7 FAIL | 2/10, 8 FAIL | 2/10, 8 FAIL |
| review/dlg-clip | 10/10 (slowest 800 ms) | 10/10 (slowest 1200 ms) | 10/10 (slowest 800 ms) |
| MUTATE=1 (fix off in page) | 3/10, 7 FAIL | 3/10, 7 FAIL | — |

(One run each of Fold/cover once showed 1 FAIL «never opened within 30 s» on the fixed build under 9 parallel browsers; the same cases pass alone; open wait is now 60 s. Run the scan alone, not beside other jobs.)

## LOOK
Stills (scratch, not in git): LIVE under rAF 4 s on iPad = the E-FS4 blank right pane; fix on iPad 1180x820 and Fold 755x1000 = «Cung nữ bị ức hiếp» stage layout, text on top, «Sang hỏi tội» / «Bỏ qua» cards on screen. Normal-speed iPad: dialog 560x550 with figure, text, art, 2 cards (unchanged).

## GATES (final sha 1c545a6e)
- Core gates PASS (one-core-guard, rules-one-source, kit-conform, hooks 17) — quickcheck on 2beb7996.
- quickcheck.js on 1c545a6e: open 1765 ms 0 errors; old save from LIVE loads + plays a buổi, 0 errors; **perf PASS, median of 5, new/live: render 292/268 ms, tab 520/565, buổi 1725/1868, tasks>200ms 37/30, worst task 3355/3657 ms**.
- Perf history (honest): the FIRST version used `rafMs:160`; under the 4x CPU throttle two rAF frames take longer than 160 ms, so the timer won on healthy pages too and buổi measured 3643/3200 ms vs 1429/1203 (FAIL, 2 runs). `rafMs:1200` fixed it (buổi 1574/1431, then 1725/1868 in the 5-run). The worst-task metric is noisy on this shared box: LIVE-vs-LIVE gave 2319/2139; three 3-run passes of the branch failed it by 2 ms .. 1.9 s on single outliers, the 5-run passes. Re-run it ALONE if in doubt.

## NOT in this fix
- The loading veil `#kveil.kscrv` (BAL.kscrv cap 10 s) still covers a dialog while pictures decode — by design, visible spinner word, not a softlock. RV-197b baseline Fold «Đông sở» → #kveil is the same family; not touched.
- «#kveil no way out» false alarm of E-FS4 = toast.

## HANDOVER (rollover): none needed; work complete, RV READY.
