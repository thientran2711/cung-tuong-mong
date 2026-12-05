# K-CARD-R12 — review/e2-kit-card-r12 e2571c2e (E2-KIT-2, depth 3; START_CTX ~0 %)

PRIORITY #1 CHECK: OD 2977 (Fold dealt hand over the right body's chest) + OD 03/12 ~03:05Z r11 ruling 2 (iPad = both FULL BODY, only Fold changes) + OD 03/12 ~03:15Z KIT SIZE GUARD | main LIVE d0edf060 (no jktalk) | review/kit-flip-move-r11 d972805e | claims: E2-KIT-1 rolled → me.

## What the branch is
review/kit-flip-move-r11 d972805e **merged** onto LIVE d0edf060 (assemble = LIVE + `jktalk.js` after `jkstage.js`; index.html / sw.js conflicts → took LIVE, ONE rebuild with build_site.sh, CDN reachable, rc 0; later rebuilds only after code edits, last = e2571c2e). Contains: card flip (K-FLIP-MOVE r4–r10 incl. the r4 MOVE fix), two-box talk (jktalk), K-CARD-SUBLINK, K-SCENE-NOFIG.

## Fixes on top of r11
1. **G1 one-core (RV-E2-83):** `KIT_TALK` typed table → `Object.assign(BAL.tbl,{KIT_TALK:…}); const KIT_TALK=BAL.tbl.KIT_TALK` (law 4). one-core-guard PASS (0 fails, inlineNow 2327 ≤ baseline 2328).
2. **OD 2977 (dealt hand over her chest), whole family (law 11):** the two hosts that deal the Bàn bài hand under a two-box talk — §102 stage talk (`kstgPlace`) and the held scene (`kitTalk.hold`). ONE kit call `kitTalk.handFade(el,y)` (`KIT_TALK.hFade` px soft fade, class `ktk-hmask0`, shown only under `.ktalk-ask` / `.kscn-held`): on Fold her half body fades out just above the real top of the cards. iPad: cards miss her figure (both people at the sides).
   | host | device | before (r11 d972805e) | after |
   |---|---|---|---|
   | stage talk (Lời nhờ) | Fold | card 3 over her chest | faded above the cards; T7 0 |
   | held scene (Bàn bài) | Fold | card 3 over her chest | faded above the cards; T7 0 |
   | stage talk / held scene | iPad | n/a (cards between the people) | T7 0 (cards ∩ her box = 0) |
   | scene-talk / dlgs-scene (no hand dealt) | both | – | T7 not applicable |
   Test: `dev/test/kit-talk-two.js` T7 (new) + T4/T6 iPad variants.
3. **OD 03/12 ~03:05Z ruling 2 (was missing in r11):** iPad two-person talk = BOTH people FULL BODY, one each side, same scale, both boxes between them (same width, box R directly under box L). `kitTalk.half` returns the full figure on iPad; `kitTalk.two` ignores the head on iPad; jkstage `hb` only on Fold. Fold keeps: left full body + box top-right, right person half body, box R directly under box L, never over a figure.
4. **KIT SIZE GUARD (OD 03/12 ~03:15Z) conflict found by hook 97 and fixed:** r11's right person was drawn 1.18× (two scales in one frame) and the stage talk reserved the hand's room (figures 505–545 px vs frozen LIVE 631–669 ±6 %). Now: right person = SAME-SCALE crop (`KIT_TALK.half.show` .72 of her above the layer bottom, Fold only); stage talk reserves no hand room (as LIVE); Fold stage talk figure share `KIT_STAGE.figTalk` .94 (guard lower edge; .91 and .95 were tried: .91 → 576 px FAIL, .95 → box R squeezed to 160). `BAL.dlgs.fold.fh` stays .70 (dlgs scene is not a guarded stage frame).
5. KIT.md §95.6 canon overwritten in place (Fold form / iPad form / dealt hand); no second version kept.

## Gates (all on e2571c2e; shots outside git)
| gate | result |
|---|---|
| hook 97 KIT SIZE GUARD ×3 | PASS ×3 (311 / 316 / 299 figures, no new size fault, 6 typed static = LIVE baseline). One extra run flaked under 3-way parallel load (selxD 105.3 «shrunk», unmeasured 2, a frame I did not touch) → rerun alone PASS. |
| one-core-guard | PASS |
| kit-talk-two (T1–T7) | ALL PASS fold 4 hosts / iPad 4 hosts |
| kit-flip-move (M1–M8) | ALL PASS fold 37 hosts / iPad 38 |
| kit-flip-fit, kit-scene-nofig, kit-q72-back, kit-card-sublink, kit-talk-api, kit-talk-ring (rerun alone; first run under load = fixture flake), kit-hand-hidden, kit-hand-sn, kit-hand, kit-stage, kit-pop-cards, badge-hand, kit-plaque-confirm, kit-face-r3, kit-hand-clip ×12, kit-pick, dialog-fixed | PASS |
| kit-std-scan (REPORT/baseline) | rc 0 |
Not run by me: the full quickcheck (coregates) — reviewer runs it.

## Shots (Fold 755x1000 + iPad 1180x820, full screen, each looked 3×) — local, NOT in git (images never in git; E has no CDN key)
/tmp/claude-0/s/770367831706/scratchpad/shots/talk8/{fold,ipad}-{stage-loinho,talk-held,scene-talk,dlgs-scene}.png (talk + dealt hand; after .94 re-measure use shots/talk7 for Fold stage)
/tmp/claude-0/s/770367831706/scratchpad/shots/flip/{fold,ipad}-talk_held.png, {fold,ipad}-PEND_rcvHelp.png (turned card beside the speech boxes / card flip)
/tmp/claude-0/s/770367831706/scratchpad/t/sub/{fold,ipad}-sublink-0{1,2,3}.png (iPad back odds row, K-CARD-SUBLINK)
What I saw: Fold — left person full body, her box top-right, box R directly under it, right person a faded bust above the dealt cards (nothing over her chest); turned card stands centred, speech boxes stay readable (talk gives way only when it cannot). iPad — both full body at the two sides, the two boxes between them, cards in the middle; odds row of the back card names words only (Có cơ / Vững …).
Observed, not mine: the turned card's Bại line reads «thiện cảm hai bên –» (a minus sign with no number; text from LIVE jk2b.js:368 «quý nhau» row) — for the owner of that row / MAIN.

## SIZE OK
SIZE OK e2571c2e — figure sizes: Fold stage talk figures inside LIVE ±6 % (631–669 baseline) after `figTalk` .94 (guard table: $QC_OUT/kit-size/kit-size-guard.md on each run); iPad stage 500–521 (LIVE baseline); two people of one frame = one scale (0 two-scale frames).

## Open for FOREMAN E2 / MAIN
- Guard vs owner layout: the Fold box R is ~165–220 px wide because the same-scale right person is wide; if sếp finds it too narrow the way out is a KIT_SIZE «talk» tier (re-baseline kitStage, keeper/MAIN only), not a private size.
- ~85 % xong / ~70 % chơi được (this unit: gates green, owner LOOK not yet).
