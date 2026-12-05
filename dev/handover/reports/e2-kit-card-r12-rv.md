# RV-E2-90 — review/e2-kit-card-r12 e2571c2e (append-only)

PRIORITY #1 CHECK: OD 2977 (Fold dealt hand over right body's chest) + OD 03/12 ~03:05Z ruling 2 (iPad both FULL BODY; Fold: right person raised directly under box L, box R level with her, no empty gap) + KIT SIZE GUARD OD 03/12 ~03:15Z | main LIVE now e38698cd (kit files identical to d0edf060) | review/e2-kit-card-r12 e2571c2e (base LIVE d0edf060, merge-base verified) | claims: E2-KIT-2 author only.
KIT CHECK: reuses kitTalk (§95.6/95.7), kitHand flip (§101), kitScene/kitDialogue.log, KIT_STAGE/KIT_SIZE guard.

## VERDICT: RV-E2-90 FAIL review/e2-kit-card-r12 e2571c2e

### Numbered faults
1. **OD 03/12 ruling 2 NOT met on Fold in 3 of 4 talk hosts (scene-talk, talk-held, dlgs-scene).** Right person starts far BELOW box R: scene-talk Fold box R bottom y≈425, her head top ≈540 (gap ≈115 css px; left person's head also lower than box R); talk-held box R bottom ≈462, her head ≈535 (gap ≈73). Only the stage host (Lời nhờ, stage-loinho) is level (box R 304–466, her head ≈440). Same family, two looks = law 11 + exactly the "người thấp, ô nói trên cao, khoảng trống" sếp ruled against. No test measures this gap (kit-talk-two T1–T7 have no figure-under-box gap check). Files: dev/build/jktalk.js kitTalk.half / kitTalk.two (KIT_TALK.half.show .72, bottom-anchored), dev/build/jdlgs.js:44. Repro: `SHOTS=<dir> DSF=2 node dev/test/kit-talk-two.js index.html` → fold-scene-talk.png, fold-talk-held.png, fold-dlgs-scene.png. Fix: anchor the right figure's TOP to box L bottom (+gap) on Fold in ALL hosts, add a T8 gap check (head top − box R/L bottom ≤ KIT_TALK.gap-class tolerance), re-shoot.
2. **kit-talk-two Fold stage-loinho T1+T6 FAIL on a cold first run (author claims ALL PASS).** Run 1 (fresh browser, DSF=2, SHOTS): box R width 160 (the clamp min), rect [319,304,479,466], overlaps right figure by 18×27 px (T1) and right 479 > figure left 461 (T6). Runs 2 and 3 (warm): rw 199, ALL PASS. So the Fold stage layout depends on figure-load timing; a player's first open is the cold case. Repro: first run of `node dev/test/kit-talk-two.js` in a new session. Fix: make kitTalk.two re-place when the right figure's size arrives (kitFigLate) and never let the clamp min exceed the free width; test must run cold.
3. **SIZE OK is self-signed by the author.** OD 03/12 ~03:15Z: only B's kit keeper signs «SIZE OK <sha>». Hook 97 itself is fine (below) but the sign-off must come from the keeper/MAIN before landing. Also `KIT_STAGE.figTalk` .94 is a talk-only figure ratio living in KIT_STAGE (not KIT_SIZE); Fold stage figures measure 608.5–634.9 vs LIVE 631–669 (−3…−4 %, inside ±6 %). Keeper decides whether a "talk" tier is needed (author's own open question).

### Observations (not faults of this unit)
- Fold box R 160–243 px: stage-loinho box R wraps to 6 lines and the name «Khương Mi Trang» wraps to 2 lines — readable but narrow (sếp's call; keeper's KIT_SIZE «talk» tier is the clean way).
- Turned card (Fold 330×445 css, 3:4) hides both speech boxes on Fold and iPad (talk gives way, KIT §101.10b (c)); ~60 % of the Fold card is empty for 3 rows. By canon (lá bài 3:4), not a fault.
- Turned card's Bại row «thiện cảm hai bên –» (minus, no number) = LIVE jk2b text, pre-existing, law 3 «after: real numbers» — owner of that row / MAIN (author flagged it too).
- LIVE moved to e38698cd (LE-6 bundle) after the branch base d0edf060; kit files untouched there, so a built-only restack suffices.

### Checks (all on e2571c2e; shots in dev/handover/reports/shots/e2-kit-card-r12/)
| item | result |
|---|---|
| (1) diff vs LIVE | 42 files: kit files (jktalk, jkhand, jkstage, jkitsel, jkpick, jkring, jkitpage, jk2b/jopic K-BACK-BAI, j63 KA_BAI_NONE, jgrey CSS, jbal2/jdlgs BAL.dlgs fh .70) + KIT.md canon overwrite in place (§95.6/95.7/101, no second version) + tests + CHANGE.txt + built index/sw. Rebuild with build_site.sh (CDN): index.html identical except the CTM_BI build line; sw.js PRE holds IMG + 4 img/*.json. PASS |
| (2) one-core | KIT_TALK in BAL.tbl (BAL.tbl.KIT_TALK); one-core-guard PASS (inlineNow 2327 ≤ 2328, 0 fails); coregates G1 all PASS. PASS |
| (3) KIT SIZE GUARD hook 97 | ×3 PASS (305/301/300 figures, unmeasured 0, static 6 = LIVE baseline); standalone and inside quickcheck. Two people of one frame one scale. PASS (see fault 3) |
| (4) OD 2977 handFade | Fold: right person fades above the dealt cards in stage + held scene (no card over her chest). PASS. OD ruling 2 iPad both full body, one each side, boxes between: PASS on all 4 hosts. Ruling 2 Fold: FAIL (fault 1) |
| (5) law 11 scan | all callers of kitTalk/kitHand/flip: kit-flip-move M1–M8 0 (fold 38 / iPad 37 hosts), kit-flip-fit F1–F4 0 (103 cards each), kit-scene-nofig 0 (70/71 hosts), kit-face-r3 0. Talk-hosts layout NOT consistent on Fold (fault 1) |
| (6) tests | PASS: kit-flip-move, kit-flip-fit, kit-scene-nofig, kit-q72-back, kit-card-sublink, kit-talk-api, kit-talk-ring (alone, URL form), kit-hand-hidden, kit-hand-sn, kit-hand, kit-stage, kit-pop-cards, badge-hand, kit-plaque-confirm, kit-face-r3, kit-pick, dialog-fixed. kit-talk-two: FAIL cold / PASS warm ×2 (fault 2). dupfn: 179 duplicate names = LIVE 179, 27 new names all unique, kstgTalkShow→kstgTalkLines has no dangling caller. PASS |
| quickcheck (alone, vs LIVE) | open 1982 ms, old save ok, perf new/live render 204/168 ms, tab 384/449, buổi 1332/1227, tasks>200ms 34/30. Gates all PASS except hook 90-button-crawl = timeout rc143 at 600 s; rerun alone over http: r12 PASS (105 taps, 0 dead, 511 s), LIVE FAIL (1 dead button, selx). Not a branch fault; the hook's 600 s budget is too tight on this box |
| pageerror | 0 in every suite |

### Shots (law 12, Fold 755x1000 + iPad 1180x820, each looked 3×)
fold/ipad-talk-stage (Lời nhờ stage; iPad both full body), fold-talk-stage-cold-boxR-160px-FAIL (fault 2), fold/ipad-talk-held-dealt-hand, fold/ipad-scene-talk, fold/ipad-card-turned-over-talk (card flip beside/over the talk), fold/ipad-card-back-odds-sublink (back odds row «Hiểm», Đổi người link). iPad = good; Fold stage = good; Fold scene-talk / talk-held = fault 1.

~ rv done; r12 → back to E2-KIT-2 for faults 1–2, keeper for fault 3.
