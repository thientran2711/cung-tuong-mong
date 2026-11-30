# B-KIT-TOPBAR report — KIT §107 TOP BAR ALWAYS VISIBLE (review/kit-topbar-r1)

PRIORITY #1 CHECK: OD L2915 (30/11 ~06:10Z UI RULE, verbatim) | ledger 0 | claims 0 | main: kscnGeo (jkitsel.js:61, §93.1 edge) reused, no top-bar offset rule existed | review/*: review/kit-ipad-fit-r1 (B-KIT-IPAD-2) puts the mini-game frame #kg82 under the bar by #ov padding — coordinated, see §Coordination.
KIT CHECK: reuses kscnGeo (the scene / stage / room-card edge), kitOvX ✕ (.kxov), the #modal / .dlg frame caps, jtut coach place.

## Owner rule (verbatim, OD 30/11 ~06:10Z, MAIN CHÍNH 213)
«Ok, cái vụ mới khung extra large như thế nào thì ta không cần biết, nhưng mà đúng là cái trường hợp cái khung này nó làm ta rất là bực bội, bởi vì ta không có muốn che cái thanh ở trên. Tất cả các cái thông tin của cái thanh ở trên cùng là phải lúc nào cũng phải hiện ra.»

## What changed (ONE kit change, law 9 / 11)
- NEW `dev/build/jktop.js` (last module): `--ktb` = kscnGeo().t (bar bottom + 4 px; 0 with no bar on screen). Every overlay ROOT starts there, keeps its bottom, height = the area under the bar: #modal / .modal (not .kload), #kpinfo, #kpzoom, .ov, .kmov, .kmgloom / .kmalarm / .kmink, #kpodov, #krkov, .kidfl, #kdaytc, .dawn, .btr. Frames capped to the area (#modal > .dlg, .ov > .mg, #kpinfo > *, #kpzoom > *): tall L / XL frames grow to the area, never to the full screen; their text area scrolls inside as before.
- Overlay ✕ (.kxov) under the bar; picture zoom width from the area height; a motion layer inside a scene is cut at the scene box; coach card (jtut place: 7 one-line swaps, margin = ktbTop()) never above the bar; coach dim clipped at the bar edge unless the lit target is IN the bar (tour steps ☰ / #k3tt / #kstrow).
- While a frame is open the bar stays VISIBLE but its taps pause (html.ktb-lock) — same as before (the open layer used to lie over it), so no top-bar tap opens a second dialog behind an open one.
- NOT moved (KIT §0 full-canvas screens, no bar of a life on them): title screen (the in-game ☰ opens it), boot cover, new-life roulette, life-loading screen, screen-change curtain; fx / tap-catcher layers; dev sheets. News chip #kntchip keeps its place in the bar's free middle gap (iPad shot: over no fact).
- KIT.md §107 (appended). Test `dev/test/kit-topbar-scan.js`.

## Before / after (Fold 755x1000 + iPad 1180x820) — «covers Y/N» = the bar painted over; px = the frame's top edge (bar bottom = 157 px)
Y on an S / M frame = its dim veil washed over the bar (the box itself sat lower); Y with top < 157 px = the frame itself sat on the bar (the iPad XL «Sử ký» frame at top 20 px = sếp's case).
| frame kind | Fold before | Fold after | iPad before | iPad after |
|---|---|---|---|---|
| modal S info (kitModal) | **Y** · top 379 px | N · top 459 px | **Y** · top 289 px | N · top 369 px |
| modal S notice (compact) | **Y** · top 376 px | N · top 457 px | **Y** · top 286 px | N · top 367 px |
| modal stage hand (event choice) | N · top 161 px | N · top 161 px | N · top 161 px | N · top 161 px |
| modal L/XL long text | N · top 161 px | N · top 161 px | N · top 161 px | N · top 161 px |
| modal L/XL long, no options | **Y** · top 102 px | N · top 175 px | **Y** · top 20 px | N · top 175 px |
| modal person card (pcm) | **Y** · top 441 px | N · top 522 px | **Y** · top 351 px | N · top 432 px |
| identity card (tap her portrait) | **Y** · top 208 px | N · top 289 px | **Y** · top 118 px | N · top 199 px |
| SCREEN: menu ☰ = title screen | title screen (not a frame) | title screen (not a frame) | title screen (not a frame) | title screen (not a frame) |
| rank table (tap rank chip) | N · top 163 px | N · top 163 px | N · top 163 px | N · top 163 px |
| top-bar cell explain (k3Explain) | **Y** · top 376 px | N · top 457 px | **Y** · top 286 px | N · top 367 px |
| "!" info overlay (kpinfo) | **Y** · top 12 px | N · top 169 px | **Y** · top 12 px | N · top 169 px |
| picture zoom (kitPicZoom) | **Y** · top 12 px | N · top 169 px | **Y** · top 12 px | N · top 169 px |
| coach (kitCoach) | **Y** · top 427 px | N · top 427 px | **Y** · top 336 px | N · top 336 px |
| tip (kitTip) | N · top 540 px | N · top 540 px | N · top 390 px | N · top 390 px |
| scene layer (kitScene) | N · top 161 px | N · top 161 px | N · top 161 px | N · top 161 px |
| person focus (kitFocus) | N · top 163 px | N · top 163 px | N · top 163 px | N · top 163 px |
| mini-game rules (openMG) | **Y** · top 263 px | N · top 343 px | **Y** · top 173 px | N · top 253 px |
| gain scene (kitGain) | **Y** · top 0 px | N · top 161 px | **Y** · top 0 px | N · top 161 px |
| podium (kitPodium) | **Y** · top 0 px | N · top 161 px | **Y** · top 0 px | N · top 161 px |
| notice toast (kitNotice) | not opened | not opened | not opened | not opened |
| item card (kitItemCard) | **Y** · top 378 px | N · top 458 px | **Y** · top 288 px | N · top 368 px |
| rank board (rkOpen) | **Y** · top 0 px | N · top 161 px | **Y** · top 0 px | N · top 161 px |
| day title card (kitDayTitleShow) | not opened | not opened | not opened | not opened |
| buổi transition (buoiShift) | **Y** · top 0 px | N · top 161 px | **Y** · top 0 px | N · top 161 px |
| gloom scene (kitGloom) | **Y** · top 0 px | N · top 161 px | **Y** · top 0 px | N · top 161 px |
| alarm scene (kitAlarm) | not opened | not opened | not opened | not opened |
| room card (#popw) | not opened | N · top 163 px | not opened | not opened |

Before (LIVE e4d1082a): 12 pass · 36 fail. After: 47 pass · 0 fail. KMUT=1 (rule off) → FAIL as it must. Not opened by the scan harness (same mechanisms are covered by rows above): news toast (kitNotice), day title card, alarm scene (kmStage like gloom), room card on iPad.

## Taps (for sếp)
- Frames / buttons: unchanged (no button added or removed; same taps to open and close every frame).
- Top bar: readable at every moment, every frame; tapping it while a frame is open does nothing (as before); after the frame closes it works as always.

## Gates
- quickcheck 1de8d27c vs live e4d1082a: CORE GATES PASS (one-core-guard · rules-one-source · kit-conform · coop-one-world · 18 hooks incl. dialog-fixed, button-crawl, dead-card, q-softlock, next-dead, kit-std-scan 6 vs baseline 28, webkit boot/syntax); open 0 errors; old save loads + plays a buổi 0 errors. The perf smoke (robot) did NOT finish: this box is loaded (gates alone took 1870 s) and my 40-min cap cut it — B-RV-1 / lander please run the perf leg.
- kit-topbar-scan on the final head: PASS (47 / 0); KMUT=1 → FAIL as it must.
- Merge test with review/kit-ipad-fit-r1 (B-KIT-IPAD-2): first try = 9 Fold boards scrolled 19–57 px (double offset, keeper's condition) → fixed: when KG82_FIT is in the build, #ov keeps its box and only its veil is cut at the bar edge (html.ktb-kgfit). On the merge: kit-board-ipad.js PASS (scroll 0, same canvas sizes as their branch alone), kit-topbar-scan mini-game PASS.

## Coordination (keeper condition, law 9 / 14)
Keeper KIT OK on 1de8d27c with one condition: no double offset with B-KIT-IPAD-2's #kg82 padding. Done as above — correct in BOTH landing orders. The cleanest fold later (one rule): B-KIT-IPAD-2 / the lander makes j82 kg82BarB() read `ktbTop()` (jktop, the area edge in px) and drops its #ov padding-top / #kg82 max-height lines; then the `ktb-kgfit` case in jktop.js can go. Told both.

## Open point for MAIN (not decided by me)
The in-game ☰ opens the TITLE SCREEN (full-canvas screen, KIT §0), so the top bar is not on it. Left as is (it is not a frame over the game). If sếp wants the bar on that screen too, it is a separate change.
Old iPad Safari (< 15.4, no :has) — only the scene-nested gloom clip uses :has; there the gloom veil would still dim the bar. Everything else works without :has.

## Branch
review/kit-topbar-r1 HEAD (merged LIVE fc86f2596). Files: dev/build/jktop.js (new, last module), dev/build/assemble.py (+jktop.js), dev/build/jtut.js (coach card margin), dev/kit/KIT.md §107, dev/test/kit-topbar-scan.js, index.html + sw.js rebuilt.

## Handover (if a successor is needed)
Nothing left but review fixes. Scan: `node dev/test/kit-topbar-scan.js <url> [shotdir]` (ONLY=<regex>, DBG=1). Shots were in /home/user/wt/kt-s (scratch, not in git).
