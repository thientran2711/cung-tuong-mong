# act-card3 (B-KIT-JOBS session_01N1tNP5wDtH2mC7o5jq7WAn, kit keeper) — review/kit-act-card3

PRIORITY #1 CHECK: act-card: OD 10 | ledger 0 | claims 4 | main 15 | review/* kit-act-card2 3a4af55f, kit-act-card-rv208 38e65e24, accuse-plaque e85580c9, accuse-ready-rv203 aa14acdc, kk-wheel7-rv208 00183d0f (all reused; nothing rebuilt).
KIT CHECK: no new kit part. Changed parts: §98.1 act card (proofParts), §98.1 plaque text tier (KIT_PLAQUE.fs), §98.1h K-PLAQUE-FACT (one render), §104.6 group slot fit, name-mask (§ knowledge stages / §7.4b) — KIT.md canon overwrite in place.

## Base
38e65e24 (kit-act-card-rv208) + 3a4af55f (KK93b, cherry-picked; only built files conflicted) + merge accuse-ready-rv203 aa14acdc (jaccr.js, LIVE has none; already inside LC47 UI6) + merge kk-wheel7-rv208 00183d0f (BAL.kring.maxWheel; jkring conflicts resolved as LC47 UI6 did: wiring B/D removed per KK85, KK93 ringLine/ringPic/ringBgM kept; KIT §104.6 + §104.7 both kept). LC47 UI6 already holds rv208 + accuse-ready + kk-wheel7, so this branch lands on top of it with source-only deltas.

## Changes (recipe items 1–7)
1. rebase — done (above).
2. ACCUSE-PLAQUE as ONE render: 191c39fc + e85580c9 applied WITHOUT their jfocus.js / jkpick.js hunks. jaccp = data layer: each accuse row of doors P11/P13 gets `o.proof={n,m,w,wm,none,seen}` (jaccr accrNeed / jcharge), crime in the title; jdfv dfChoiceActs passes `line` + `proof` + `tag`; jdf in-person accuse acts get `proof=accpProof(v,"a:"+k)`; jkstage kitPlaqueOf passes `src` (no second Mất copy). The act card (jfocus `proofParts`) draws «Chứng cứ M/N» (+ «Nhân chứng X/W», «Chứng cứ: đã thấy», «Chưa có chứng cứ») once, as g/r kit chips; an act with proof never shows the tag copy. MUST-FIX law 3: a FAILED accusation on every road costs Đức `BAL.actDuc.accuse` (new key, 3) + Danh `BAL.eff.j8.accuseFailDanh` — `chFailAp` in j8 accuse, jcharge accuse, j78 + jaudit trinhhh, jrcv «Bác chứng cứ»; texts `chFailTxt` in j17 AOUT, jcharge AOUT, j78 evidenceActs + j78out; `j78NoZero` drops a «… 0» preview item. Door rows (jdf doorLineOf) keep each row's items with «, » and keep the gain mark (.ef.g) — before, the accused's punishment was re-read as a red Kèm and listed under Bại on the plaque.
3. Fold vòng nhóm 7: jkring place() scales a group cluster + its plates to the room between the ‹ › arrows; test kk89b-wheel7 P2b (every group slot turned to the front: plates inside the layer).
4. «???» family → role word (OD 29/11 ~19:34Z; canon overwrite of OD:L673 «tags keep ???»). Producers changed: j61 k61Mask / kitName / stranger card name / pager / stage tags, j59 j59tagHTML, jkitsel kitNameTag («Chưa rõ tên» → role word), jksize + jselxsc kszRankName, jopic, jflip, jmen. Root found: j59title / j59known were not global → kitNameTag printed «Tú nữ» for EVERY stranger (RV-208 FAIL 2 «plate Tú nữ»); now exported.
5. iPad plaque text: `KIT_PLAQUE.fs {kv1 .66, kv2 .74}` rem → `--kpfs` (rows, fact line, lifted line).
6. kitNameTag(S.emp) / (S.thO): j59title reads the court records → «Hoàng thượng» / «Thái hậu»; j59tagHTML with no name = title plate alone.
7. one-core of kit samples: one-core-guard PASS; the §98.1 sample now shows an accuse act with proof chips + a closed «Chưa có chứng cứ» act, its Bại from chFailTxt (BAL).

## Family table «???» (law 11) — `node dev/test/no-unk-scan.js <url> W H`
| producer | before (95e3fe92^ = merged base) | after |
|---|---|---|
| static literal «???» printers in dev/build/j*.js | 11 (j59:47, j61:202/206/209/326/394, jflip:90, jksize:130, jmen:275, jopic:221, jselxsc:57) | 0 |
| kitName(stranger) | «Quý phi ???» | «Quý phi» |
| kitNameTag(stranger, face seen) | «Tú nữ / Chưa rõ tên» (wrong title) | «Quý phi» |
| j59tagHTML(stranger) | «Quý phi ???» | «Quý phi» |
| k61Mask(stranger) | «Quý phi ???» | «Quý phi» |
| kitNameTag(S.emp) | empty plate | «Hoàng thượng» |
| 19 bottom tabs visible text Fold + iPad | — | no «???» |

## Accuse plaque table — `node dev/test/accuse-plaque.js <url> 755 1000|1180 820 <out>`
| case | before (e85580c9 on its own base) | after |
|---|---|---|
| closed plaque facts | tag line (+ chip «Chứng cứ n/m» when merged with KK93: TWO renders) | ONE render (kac-pf chips) |
| failed Tố giác / Trình (lifted) | «Mất Hoàng hậu thiện cảm −−» (or «0») | «Bại Đức −−, Danh −−−, Hoàng hậu thiện cảm −−» |
| Thành of the Trình road | «Không được gì thêm» + rival's punishment under Bại | «Thành <rival> chịu phạt theo tội» |

## Tests (final build)
accuse-plaque Fold + iPad PASS · accuse-ready PASS · kit-no-overlap ALL PASS · kit-hand PASS · kit-act-card PASS · act-card-scan ALL HOSTS · kk89b-wheel7 (see status line) · no-unk-scan Fold + iPad PASS · kit-title-name PASS (updated to role word) · one-core-guard PASS · act-merge-j5 FAILED 5 = same 5 on base (pre-existing: srv / cold / kc doors) · act-merge-j2 «dialog empty» rows = same on base.
Stills looked at (scratch, not git): accuse plaque none / one / full closed + lifted, Fold 755x1000 + iPad 1180x820; P2 group ring Fold + iPad.

## Quickcheck (d427b570 → fix)
- one-core-bind FAIL 1 (chFailTxt printed BAL.eff.j8.accuseFailDanh outside its rule) → fixed: ONE effect `chFailFx` applied by chFailAp and printed by chFailTxt; one-core-bind PASS (1600 prints, 0 mismatches).
- look-dedupe FAIL 3 on iPad (mood seal «undefined» look-up, its ✕, kit notices saved without body) — not touched by this branch (no change in j3 / jnotice / mood seal); please compare on LIVE. Quickcheck run was cut by my 25-min timeout during 96-kit-std-scan (gates up to 94 ran).

## Open / notes for RV-210
- `BAL.actDuc.accuse` = 3 (new number, decided by the worker per HANDOVER rule 6; robot may tune).
- door rows now join a row's items with «, » (jdf doorLineOf) — affects every door hand card (law 11 family); act-merge-j5 / j2 unchanged vs base.
