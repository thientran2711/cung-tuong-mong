# KK93b — KIT §98.1 ACT CARD part 2 (review/kit-act-card2, base review/kit-act-card 5a18e1a4)

PRIORITY #1 CHECK: OD 29/11 ~20:40Z (hand info place) + ~20:44Z (Chứng cứ overlap) | main: jkhand kitHandBigPlace (K-HAND-CLIP KK71 shrink/below rule), j79 kitEvidencePanel (kitPanel look:1) | review/*: kit-act-card 5a18e1a4 (base), accuse-plaque e85580c9 (see Part 3) | claims: KK93 → KK93b.
KIT CHECK: no new part; kitHand (jkhand) placement + kitKind / kitHandWants rules only; panel acts = existing kit list option rows (§6.2).

## Owner rows (verbatim, OD handover branch)
- (29/11 ~20:40Z, iPad shot dev/handover/refs/owner-2911/ipad-hand-info-position.jpg) «Rồi cái khung thông tin của cái tấm thẻ nè, lúc thì nó nằm ở trên, lúc thì nó nằm ở dưới, tùm lum tùm la hết trơn á.»
- (29/11 ~20:44Z, iPad shot dev/handover/refs/owner-2911/ipad-chungcu-overlap.jpg) «Cái gì mà lỗi tùm lum vậy»

## Root
1. Hand: kitHandBigPlace put the enlarged card ABOVE the hand when the story left ≥ 190 px, else SHRANK the whole hand (to 40 %, cards 37–54 px) and put the card UNDER it → her shot (long «Hội Phượng · Lời mời» story).
2. Chứng cứ: kitPanel kind "evidence" (look:1) was not in KIT_HAND.notKinds, so its «Dùng chứng cứ» section acts became a hand → the panel turned into a stage and the hand was laid absolute over «Chứng cứ theo tội / đang giữ / Dùng chứng cứ».

## Change
- §101.10a ONE FIXED INFO PLACE (jkhand kitHandBigPlace / kitHandBigFit; KIT.md canon overwrite of K-HAND-CLIP in place, law 14): an event hand in #modal shows its enlarged card ALWAYS right above the hand, bottom edge on the hand, growing upward; never under the row, the hand never shrinks. Room: KIT_HAND.big.need [Fold 230, iPad 200]; the story keeps storyMin 68 px (kstgPlate 60 + gap) and shows its last lines; only when no type step fits does the card grow on up to the plaque (law 10, text never clipped). kitHand.mount panes keep the old fallback.
- §101.9a NO OVERLAP (jkhand kitKind + kitHandWants; KIT.md §101 WHERE): a LOOK-UP / VIEW panel (spec.look / spec.view) = "list", and ANY option list inside a panel section (.kpsec) is never a hand → acts are kit list rows inside the panel.
- dev/test/kit-hand.js: «under the story» reads the VISIBLE story box (Fold foot band is hidden while the card is up).

## Family scan (law 11) — dev/test/kit-no-overlap.js, Fold 755x1000 + iPad 1180x820
| host | before (5a18e1a4) Fold / iPad | after Fold / iPad |
|---|---|---|
| P1 «Chứng cứ về …» panel | OVERLAP (hand over 3 sections) / OVERLAP | 0 / 0 |
| P2 «Đã biết về …» panel | 0 / 0 | 0 / 0 |
| E1a/E3a Hội Phượng 2·3 lá short story | ok / ok | ok / ok |
| E1b/E3b Hội Phượng 2·3 lá long story | card UNDER, hand ×0.4 (cards 51–53 px) / same (37–38 px) | above, no shrink (128–132 px) / (92–95 px) |
| E2/E4 same place short vs long | 645 vs 910 / 548 vs 762 | 647=647 / 548=548 |
| E5 real c2a | ok / ok | ok / ok |
Before 10 FAIL → after ALL PASS. `HTML=index.html node dev/test/act-card-scan.js` prints the same as its OVERLAP column (static table H unchanged: no new builder).
Static census: kitPanel builders with acts inside a section = j79 kitEvidencePanel (evidence, look) + jgoal (info, already list) → both list rows now.

## Regression (final build)
kit-hand PASS, kit-hand-clip ALL OK (6), kit-stage PASS, kit-hand-mount PASS, kit-no-overlap ALL PASS, act-card-scan ALL HOSTS + NO OVERLAP, kit-act-card PASS (note: kit-act-card has a random-life flake «no plaque overlaps» on BOTH base 5a18e1a4 and this branch — not from this change).
Stills looked at: Fold + iPad Hội Phượng short/long lifted, iPad + Fold Chứng cứ panel (shots in scratch, not in git).

## Part 3 ACCUSE-PLAQUE — NOT done here (handover)
review/accuse-plaque 191c39fc+e85580c9 sits on LC45 UI4d f7d78fd5 and needs jaccr.js (accuse-ready, inside that stack) — kit-act-card has no jaccr. A rebase onto the act card alone would drag the unreviewed UI4d stack. Recipe for the lander once UI4d + kit-act-card2 meet: cherry-pick both commits, DROP their jfocus.js + jkpick.js hunks (act card has a.tag / kfoc-tag), keep jaccp.js + assemble.py + jdfv dfChoiceActs (merge with KK93's line:o.x) + jkstage kitPlaqueOf/kitPlaqueOfOpt + jkring tag pass-through, and set a.proof=accpProof(v,a.id) where accuse acts are built (jdf G.acts / jkring her-card groups); add those builders to act-card-scan table H. RV-206/208 asked 21:2xZ, no answer.
