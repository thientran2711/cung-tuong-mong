# veil-freeze — report (worker VEIL-FREEZE for MAIN CHÍNH 202)

PRIORITY #1 CHECK: OD «nháy/flicker/veil» → only OD L481 (Sổ tuần page-turn flash, other topic) + 26/11 veil-tint rule (look, not motion) | main: no pause-under-veil part (j79 `kitStagePause` = Pixi only for opaque `.kpscene`/roulette; `jcover.js` = covering-tracks feature, unrelated); jfigseal / jemoseal / jmark loops found (below) | review/*: veil-zoom*, kit-chip-pause (pause glyph), coop-freeze-kmrew (co-op) — none covers this | claims: none.
KIT CHECK: reuses kit parts kitFigSeal (§28.8d), kitMeMark / kitSay (§78.y/z), kesLean (emo seal), kitStagePause, jph picture wait, KIT_EMOSEAL; NEW kit part KIT §106 kitCover (no visual part). `REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html` Fold + iPad: X06 12 · X08 4 · all other rules 0 — **identical on LIVE be5d963e** (pre-existing, untouched UI).

## Owner report (29/11 18:01Z, iPad 1180x820)
«Vô màn này, mấy cái nút ở tab hành sự đang màu xám ở dưới cứ nháy nháy» — «Đêm mặn nồng» card over Hành sự.

## Cause (root, two layers)
1. Nothing under a veil ever stopped: figure idle sway (kidl), mood seals (kemoIdle + lean clone), her mark (kmmBob), art shimmer, picture-wait breath kept animating under the dim card; placement loops kept re-measuring.
2. A self-sustaining loop at frame rate, veil or not: jfigseal `kitFigSeal` and jmark `kitMeMark` compared `el.style.cssText !== css` — ALWAYS true (browser reads back «left: 12.3px; …») — and rewrote 5 `data-kfs*` / 3 `data-*` every pass. An equal write is still a DOM mutation; each loop's MutationObserver ignores only its own element, so they woke each other every frame (LIVE: 257–377 seal writes / 10 s with NO veil; ~750–1050 mutations / 10 s under any veil). Plus the seal/mark were measured off the swaying (transformed) box → sub-pixel steps.

## Fix (kit, one rule) — KIT §106 `dev/build/jvfrz.js` (last module) + source edits
- `kitCover()`: the veil is FOUND by hit test (body child ≠ #game owning ≥ 5/9 points of #game) — no veil list. ON at once, OFF after 250 ms (hand-over day card → book without waking). Each direct child of #game (HUD, stage, tab page, tab bar, seals) is hit-tested → covered parts get `.kcov-u`; parts left in view (tab bar beside a place ring) stay alive.
- CSS `html.kcov #game>.kcov-u *` → `animation-play-state: paused` (frame held exactly — no look change).
- Loops honour `kitUnderCover`: kitFigSeal, kitMeMark, kitSayAll + kitSay, jchat `busy()`, jemoseal `kesBlocked`, jfocus idle-turn, jph picture-wait retry (deferred to uncover), j79 `kitStagePause` (Pixi ticker held, canvas stays visible). `kitCoverOn` re-places seals / mark / bubbles on close.
- §106.2 `kitSetCss` / `kitSetData`: write only on change (jfigseal, jmark). §106.3 `kitStillRect`: marks placed from the figure's resting layout box (kmmBox, kfsBox).
- Files: jvfrz.js (new), assemble.py, j79, jchat, jemoseal, jfigseal, jfocus, jmark, jph, KIT.md §106. Base = LIVE be5d963e (merge-base holds, 0 deletions).

## Proof — dev/test/veil-freeze.js (LAW 11 family: 9 veil types × 2 devices)
Measures per veil: distinct frames of the game under it (veil content + FX layers see-through), DOM mutations under it / 10 s, running animations under it, parts left in view stay alive, life comes back after close; plus no-veil seal position writes / 10 s and resting box = box without sway.
LIVE be5d963e: **FAIL 20** · this branch: **PASS**.

| device | veil | LIVE frames | LIVE mut/10 s | LIVE anims | FIX frames | FIX mut/10 s | FIX anims | anims after close (FIX) |
|---|---|---|---|---|---|---|---|---|
| Fold 755x1000 | no veil (seal writes) | – | 303 | – | – | 3 | – | – |
| Fold | scene-result «Đêm mặn nồng» | 20/20 | 807 | 6 | 1/20 | 0 | 0 | 8→8 |
| Fold | reward box | 20/20 | 782 | 6 | 1/20 | 0 | 0 | 7→8 |
| Fold | dialog / card hand | 20/20 | 800 | 6 | 1/20 | 0 | 0 | 7→8 |
| Fold | info panel | 20/20 | 785 | 6 | 1/20 | 0 | 0 | 7→6 |
| Fold | mini-game | 20/20 | 938 | 8 | 1/20 | 0 | 0 | 6→8 |
| Fold | death ink | 20/20 | 1002 | 6 | 1/20 | 0 | 0 | 7→8 |
| Fold | screen veil | 20/20 | 1001 | 8 | 1/20 | 0 | 0 | 7→8 |
| Fold | day card → Tuần lục book | 1/20 | 812 | 6 | 1/20 | 0 | 0 | 7→8 |
| Fold | place ring (partial) | 1/20 | 903 | 6 | 1/20 | 0 | 0 | 7→8 |
| iPad 1180x820 | no veil (seal writes) | – | 305 | – | – | 0–5 | – | – |
| iPad | scene-result «Đêm mặn nồng» | 20/20 | 806 | 14 | 1/20 | 0 | 0 | 22→22 |
| iPad | reward box | 20/20 | 785 | 14 | 1/20 | 0 | 0 | 21→22 |
| iPad | dialog / card hand | 20/20 | 807 | 14 | 1/20 | 0 | 0 | 21→22 |
| iPad | info panel | 20/20 | 804 | 14 | 1/20 | 0 | 0 | 21→22 |
| iPad | mini-game | 20/20 | 1045 | 16 | 1/20 | 0 | 0 | 21→23 |
| iPad | death ink | 20/20 | 979 | 14 | 1/20 | 0 | 0 | 21→20 |
| iPad | screen veil | 16/20 | 930 | 16 | 1/20 | 0 | 0 | 20→22 |
| iPad | day card → Tuần lục book | 1/20 | 833 | 14 | 1/20 | 0 | 0 | 21→20 |
| iPad | place ring (partial) | 1/20 | 835 | 15 | 1/20 | 0 | 0 | 20→20 |

Owner's exact scene, unmasked, the strip BELOW the card (stage bottom + grey tab buttons), 40 shots / 10 s:
Fold 755x1000 LIVE **40/40** distinct → FIX **1/40** · iPad 1180x820 LIVE **40/40** → FIX **1/40**.
Stills (looked at, 3×; look unchanged vs LIVE): CDN `img/_review/veil-freeze/` — fold-fixed / fold-live / ipad-fixed / ipad-live `-dem-man-nong.png`.

## Other tests on this branch
- fig-seal (Fold + iPad): every seal inside, none on a face (same as LIVE). seal-say: pass. fig-never-grey (BUOI=5, both): PASS. kk83-veil-cap: PASS. screen-veil-latebg: PASS 16/16. kit-std-scan: identical to LIVE.
- palace-chatter: 25/28 = LIVE (the 3 greet / bubble FAILs are pre-existing on LIVE). The test now clears kit overlays / closes the place ring before ticking — on LIVE the chatter «talked» on the stage hidden under the reward box / ring (invisible); now no chatter starts under a veil (law 11). Test edit only in its clr()/wait.
- night-end.js crashes at line 26 on LIVE too (pre-existing, unrelated).

## Notes for the reviewer
- Look: nothing new drawn; paused frames hold the last frame. Marks beside swaying figures now stand at the resting position (were stepping 0.1–4 px after the sway).
- A one-off render caused by a game state change under a veil is not blocked (only loops / animations / re-measures are).
- Status: complete. Worktree /home/user/wt/veil, LIVE compare worktree /home/user/wt/veil-live (delete after review).
- KIT number: §106 (§105 = kitNightStrip, KK92).

## Handover (rollover, 29/11 ~20:55Z)
- Branch review/veil-freeze ffa381ed, rebased on LIVE b27055c1, veil-freeze.js PASS. RV READY sent to RV-206 + MAIN 206 + LC46 (cc 205).
- NOT done (orders from MAIN 203–206 that arrived late): WHITE-SCREEN fix — #kveil «Đang bày cảnh…» must never hold an action/tab change on picture decode; pictures after the cap retried and shown, not hidden (veil-pic-retry). Also not measured: did be5d963e cause it. Start: dev/build/jscrv.js (kitScreenVeilUntil, scrvWaitAll, scrvGive / scrvHideLate, the view-key watcher), dev/build/jph.js retry; RV-206 LIVE baseline: iPad places 1.4–3.5 s, tabs 0.4–0.8 s.
- Coordinator opens the successor (worker rule).
