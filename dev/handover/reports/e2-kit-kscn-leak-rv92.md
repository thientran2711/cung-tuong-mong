# RV-E2-92 — review/e2-kit-kscn-leak e0932001 (E2-KIT-3, SMALL/kit)

PRIORITY #1 CHECK: KIT.md §93.1 (kscn-on has two owners, COOP-QCARD) + law 11 + law 9 | main LIVE e38698cd (e0932001 descends from it) | review/e2-kit-kscn-leak | claims: E2-KIT-3 author, FOREMAN E2 c4 ticket.

## VERDICT: RV-E2-92 PASS review/e2-kit-kscn-leak e0932001

| check | result |
|---|---|
| diff vs LIVE e38698cd | 5 files: dev/build/jkstage.js (2 hunks), dev/kit/KIT.md §93.1 (one line, canon overwrite in place), dev/test/kit-kscn-leak.js (new), built index.html + sw.js. PASS |
| the fix | (1) `kstgOn`: `kscn-on` added only when #modal has no `hidden` ATTRIBUTE; (2) the MutationObserver now reads `M.hasAttribute("hidden")` (jspread SP13 overrides the `hidden` property → it lied) and is armed lazily (the old one was armed at script time, #modal not in the DOM → never armed). A live `kitScene.cur` keeps `kscn-on` (kstgScnOff unchanged). PASS |
| law-11 scan `git grep kscn-on dev/build` | adders: jkitsel.js:70 (kitScene.open, the scene owner) + jkstage.js:127 (fixed). removers: jdlgs.js:38 (drop, only when no kitScene.cur), jkitsel.js:103 (close), jkstage.js kstgScnOff (returns while kitScene.cur). readers: jcoopworld.js:895 (qPaint), jkitsel CSS `.kemo-big`. No other adder/remover/reader; the same hidden-property read was not left anywhere else for kscn-on. PASS |
| kit-kscn-leak.js (in-process route, Fold 755x1000 + iPad 1180x820) | branch: both devices ok, ALL PASS (heldOn false, resumeOn true, live kitScene keeps it incl. when the card is held). LIVE e38698cd twin: FAIL on both «LEAK: stage card HELD … but body.kscn-on stays» (heldOn true). The test discriminates. PASS |
| no visual change | kit-stage ×3 PASS (Fold+iPad); looked at the stage card Fold + iPad (shots/e2-kit-kscn-leak/{fold,ipad}-stage-card.jpg): normal Phụ tuyển stage, box, 3 cards, no change. PASS |
| one-core-guard | PASS (2327 ≤ 2328) · dupfn: duplicate-name set = LIVE (diff empty) · kit-pick PASS · dialog-fixed PASS · kit-plaque-confirm PASS |
| pre-existing, identical on LIVE (not this unit) | kit-hand FAIL 1 «ipad c2a text unscrolled»; badge-hand FAIL «ipad enlarged cards 2 bad of 17» — the same on LIVE e38698cd |
| not applicable | kit-talk-two, kit-scene-nofig, kit-hand-hidden/-sn, kit-talk-ring, kit-flip-move do not exist on this LIVE-based branch (they come with r12). Note for the lander: on r12 the jkstage.js changes of r12 (kstgFigs, chip) touch other hunks; a restack needs a rebuild + kit-stage / kit-talk-two / kit-scene-nofig re-run after both land. Hook 97 not run (no figure/size code touched). |
| URL-only gates | none: everything ran in-process / file:// |

★ LAND READY from my side (descendant of LIVE e38698cd; MAIN alone pushes; order vs r12: whichever lands second needs a built-only restack of jkstage.js/index.html/sw.js).
