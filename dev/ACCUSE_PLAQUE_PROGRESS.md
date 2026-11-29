# ACCUSE-PLAQUE (review/accuse-plaque, base LC45 UI4d f7d78fd5) — owner 29/11 ~20:31Z «Không báo là tội nào bao nhiêu chứng cứ thì sao tố cáo»
PRIORITY #1 CHECK: OD L2853 (ruling) + L2669 (evidence tiers) | main: jcharge chNeed/chHave/chWit, j78 evidence panel | review/*: accuse-ready-rv203 aa14acdc (inside f7d78fd5: jaccr accrNeed/accrChip/accrCard reused), kit-ring-info f8d610c2 (left pane, not touched) | claims: none on accuse plaques.
KIT CHECK: reuses kitPick thẻ lụa (§98), kitFocus.sub, kit .ef chips, kit option card (j63 kaNorm1 / kitOptFinal), §98.1d lock reason, §6.2m nav row.
## Root
The focus-scene door / choice plaques (jdfv line 93 F.choices) carried the NAME ONLY (no odds, Tốn, Mất); the accuse door rows carried no crime / proof count.
## Change
- KIT §98.1h K-PLAQUE-FACT (jfocus, jkpick CSS, jkstage `kitPlaqueOf` / `kitPlaqueOfOpt`, jdfv `dfChoiceActs`, jkring choices pass-through): fact `tag` on the closed plaque, `mat` on the lifted line; focus-scene plaques now carry odds · Tốn like the stage answers; a closed one shows its own lock reason.
- jaccp.js (after jaccr): PEND.door rows of P11 «Tố cáo» / P13 «Quyền Hoàng hậu»: crime in title, «Chứng cứ M/N» (+ «Nhân chứng X/W»), Tố xa xỉ / Hặc: «Chứng cứ: đã thấy» or «Chưa có chứng cứ»; no proof → Tố giác closed + nav row «Dò la tìm chứng cứ» (opens door P5 Dò la: Dò la · Mua chuộc cung nữ · …). Hành sự «Tố giác» card line names «(N/N)».
## Family (law 11) before → after
| place | before | after |
|---|---|---|
| focus-scene plaques (every door / choice card in the person scene) | name only | name + tag + odds · Tốn (+ Mất when tagged) |
| stage-answer plaques (kstgTalkAsk) | name, odds, Tốn | + tag, Mất when tagged (same reader) |
| door hand card (pop-up / Hậu cung card door) | no crime, no count | crime + «Chứng cứ M/N» tag in title |
| Hành sự «Tố giác» deck card | «Đủ chứng cứ tội …» | «Đủ chứng cứ (N/N) tội …» |
| person card chip / evidence panel | jaccr «Chứng cứ M/N ›», «cần N, đang có M» | unchanged (already done) |
## Tests (all PASS)
accuse-plaque.js Fold 755x1000 + iPad 1180x820 (none / 1 proof / full: tag on closed plaque, not cut, Mất on lift, route opens Dò la); accuse-ready.js 1180; kit-pick.js 755x1000,1180x820 ALL PASS; kit-ring-why.js PASS, 0 page errors.
## Open (for MAIN, not changed — law 16)
1. Tố xa xỉ / Hặc ăn mặc sai phẩm with no sighting stay OPEN (jshelf owner (d): accuse on a tip or guess, the inquiry settles it); tag says «Chưa có chứng cứ». Close them? needs her word.
2. The accuse road's «hỏng» reads «Hoàng hậu thiện cảm −−» (sometimes «0»), not the ruling's Đức / Danh loss for a false accusation — j78 data, separate fix.
3. Live place-visit path not driven by the probe (the visit setup sends her home); the probe hangs the SAME rows through the SAME mapping (dfChoiceActs) on the stage with kitPick.
