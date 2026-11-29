# white-veil — report (worker WHITE-VEIL, play-stopper, for MAIN CHÍNH 206)

PRIORITY #1 CHECK: OD 29/11 ~19:30Z (white veil on a plain tab change, VEIL-FREEZE row) + owner 19:54Z «Sửa gấp cái màn hình trắng» (row not found in OD/ledger by grep; brief quotes it) | main: KIT §97 jscrv.js kitScreenVeilUntil / scrvWaitAll (veil up to cap), KK83 «line dead → holes, not a new veil» path, §97.3 late guard, jph §59.1 kit picture ground (data-kwait), j59 silhouette | review/*: lc46-veil (base, veil-freeze), fig-never-grey (landed) — none removes the decode wait | claims: none.
Base review/lc46-veil ed30a1cf. Branch review/white-veil. Commits 784de824 (part 1) + fb0be1ba (part 1b).

## Root
`scrvCheck` (MutationObserver on body) → on every view-key change (life · place · tab · event · mini-game · overlay) `kitScreenVeilUntil` raised the full-screen `#kveil` («Đang bày cảnh…» / «Đang ra vườn…» on --k-card paper = the white screen) whenever ANY picture in view was not decoded, and held it until all decoded (cap 10 s).

## Fix (KIT §97, one door = whole family)
1. `kitScreenVeilUntil` never raises the veil for pictures. The view shows at once; it runs the existing late guard (`scrvHideLate`, KK83 path) on the view: each undecoded picture waits in place and fades in when decoded. One door serves every place / tab / scene / overlay change and `kitScreenVeilDone`. `kitScreenVeil(dest)` (veil before real work, no picture wait) is kept; `Done` now reveals at once.
2. `.kscrv-hide` hides only the picture CONTENT (`object-position` off-box), not the element → the jph §59.1 parchment / j59 figure silhouette (data-kwait) stays visible: never a blank slot. jph `kitPhWaitClear` keeps that ground while the picture is loaded-but-not-decoded; jscrv clears it on decode and fades the picture in (`kscrv-in`, 0.28 s × pace; still under reduced motion).
3. A big backdrop (≥ 15 % of the screen: room `.kbg`, scene `.kscn-bg`, `.scimg`) waits on the painted buổi ground (`--kscrv-gnd` = the buổi sky gradient of jbuoi `BTR_C`, one palette) — never a dark / white void. Small elements keep the plain lift.
Files: dev/build/jscrv.js, dev/build/jph.js, dev/test/screen-veil-latebg.js (accepts content-hidden img / gradient ground), index.html + sw.js rebuilt. No player-visible words changed. No new kit part (KIT §97 behaviour change only).

## Measure (LIVE ed30a1cf vs branch; real CDN, cold = every picture delayed 1.5 s, fresh context; warm = second visits; veil = longest #kveil stretch)
| device | step | LIVE veil ms | FIX veil ms |
|---|---|---|---|
| Fold 755x1000 | cold place tyv / tab act / place vuon / tab go / place nvp | 5170 / 0 / 1694 / 1853 / 0 | 0 / 0 / 0 / 0 / 0 |
| Fold | warm tab act / place tyv / tab go / place vuon | 474 / 0 / 790 / 340 | 0 / 0 / 0 / 0 |
| iPad 1180x820 | cold place tyv / tab act / place vuon / tab go / place nvp | 2824 / 1884 / 1793 / 1922 / 1554 | 0 / 0 / 0 / 0 / 0 |
| iPad | warm tab act / place tyv / tab go / place vuon | 0 / 279 / 0 / 819 | 0 / 0 / 0 / 0 |
Stills looked at (scratchpad, not in git): LIVE iPad cold place vuon at +120 ms = full white «Đang ra vườn…»; FIX = the room with both figures and the story box. FIX Fold cold place tyv: +350 ms buổi-sky ground under HUD + tab bar (before 1b: dark brown empty stage), +800 ms full room + figure. Blank-box count (visible img not loaded, no kit ground) at +120 ms: FIX 0 on all 18 steps.

## Tests on this branch
- screen-veil-latebg: PASS 16/16 (test updated, see above). kk83-veil-cap: PASS (T1 max veil 0 ms). fig-never-grey BUOI=5 Fold+iPad: PASS. veil-freeze: PASS (60 ok; its «screen veil» case uses kitScreenVeil directly). fig-never-grey-sw: PASS. kk83-veil-cap re-run on fb0be1ba: PASS.

## Part 2 (same family, still holds on decode — not done here)
- kitScene `Sc.fig` (jkitsel.js:80) awaits `kitDecodeCap` (cap 10 s): a scene step waits for its figure (kk83 T2 with a hung CDN = 10.1 s). Fix: attach at once on the kit ground, fade in.
- jkring `loadFig` (jkring.js:82) awaits decode per ring member before building the ring.
- jkstage `kstgIn` (jkstage.js:146-152): dialogue figures stay `visibility:hidden` until decoded, NO cap → empty figure slot on a slow line. Fix: show the j59 silhouette ground, picture fades in.
