
## r2 — B-KIT-ROWS-2 (kit keeper; session_01N1tNP2oh7Dvgd96MfTUsmM; depth 2; START_CTX ≈ 3 % of the 1M window (get_session reads 0; own estimate))

PRIORITY #1 CHECK: OD L2896–L2897 (30/11 ~02:35Z/~02:40Z tier range, verbatim read) + law 2/3 (OD 30/11 ~01:24Z–01:41Z, START_CORE law 2 «NO MULTI-STEP CHAINS» 08:05Z) | main 93b74df9: jkpcard actOf (odds + Tốn only), jfocus btnHTML/subHTML, jone tierRows / doorFold tier `d.x` (tier odds list), jk2b kitMk / markTxt (one global band), BAL.mark.cut.word (unused) | review/*: kit-tier-rows-r1 553fd2e2 (base, reused kitParse / kitHint / kitHideOut / kitOptFinal / tonIt + its scan), talk-merge a6372bc8 (BAL.ts.talk.rel — read only), btn-count-3011 §v2 harness (pops.js / pops-live.json — reused its 19 «no card» list) | claims: FOREMAN_B_STATUS 04:52Z / 05:28Z (E) / ~03:17Z (1) / ~04:50Z (TALK-MERGE-2) — this seat.
KIT CHECK: reuses the kit `.kb` row grid (kr / krl / krv, j63), kit odds meter (kitOdds), kit `.ef` g / r / t chips, kitParse / kaRows (j19 / j63), kitPick plaque (jkpick) + kitFocus.btn (jfocus) — no new row kind, no new art. New kit functions: `kitFaceOf` (one reader), `faceHTML` (inside kitFocus.btn), `faceFit` (lifted face), `kitLineRange` + `kitLineOf` (one range reader), `kitMkCut` / `kitMarkSet` (set band), BAL.mark.set.

Branch **review/kit-tier-rows-r2** on r1 553fd2e2 (LIVE main 93b74df9 = r1's base: nothing newer to merge at KIT READY time).

### What changed (one kit unit, three asks)
1. **PLAQUE FACE §98.20b** (MAIN 213 04:52Z, E 05:28Z; law 3): every plaque `button.kpk-b` shows odds word · Tốn · Được · Mất, each in its own place (kit `.kb` row grid under the name; empty → «không»). ONE reader `kitFaceOf(button)` (jfocus) reads the card's own kit rows; hosts: jkpcard `actOf` (pop-up card), jdf `dfActs` (ring «Từng người» + focus view, incl. the in-person acts via their own door-card line), jkstage answers. Lifted face: `faceFit` (jkpick) = face width KIT_PLAQUE.faceW (kv1 250 / kv2 300) over free room only, rows wrap, moves up to stay above the bottom bar / stage / its clipped card. Navigation plaques («Chọn», «Theo đến») keep «odds · Tốn».
2. **N8 K-MARK-SET** (TALK-MERGE-2 KIT REQUEST ~04:50Z): `kitMk(…, set)` / `markTxt(h,row,set)` / `kitMarkSet(line,set)`; band `BAL.mark.set.talk = {lo .5, hi 1.5, big {rel 6}}` → shown regard 3 / 6 / 9 = «+» / «++» / «+++» (global band: «++» «++» «++»). Host step for TALK-MERGE: pass the talk-set line through `kitMarkSet(line,"talk")`.
3. **K-TIER-RANGE §28.6r** (MAIN 211 ~03:17Z (1), OD L2896–L2897): `kitLineRange(lines,o)` over the kept ways' kit lines (raw or kit-row HTML via `kitLineOf`): Tốn per stat lowest–highest (a price only some ways pay starts at 0), Được / Mất / Kèm union, odds = one word or the floor word + «(khả năng từ X đến Y)»; note names the ways. jone `tierRows`: a tier with ≥ 2 open ways shows the range (title «<matter> · <tier>»); pop-up ONE-door tier face `d.kline` = range over the open tiers (`o.sure`), closed tiers named in the note — door cards no longer put the tier odds in «Được» (②.c). optLine reads an option's `kline`.

### Before / after — `SCAN_ONLY=1 node dev/test/kit-plaque-face.js <url>` (seeded life SEED 4242; card counts vary run to run with the async paint, the faults do not)
| device | build | cards | plaques | F1 face place missing | F2 tier odds in «Được» | F3 | F4 | ring acts | F5 ring act without Được/Mất | tiers ≥2 ways | R1 range missing | R2 | D N8 (talk 3/6/9) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fold 755x1000 | LIVE 93b74df9 | 94 | 54 | 54 | 16 | 0 | 0 | 106 | 106 | 4 | 0 (first R1 form) | 0 | FAIL «++ ++ ++» |
| Fold 755x1000 | LIVE 93b74df9 (R1 = gains form) | 65 | 36 | 36 | 7 | 0 | 0 | 79 | 79 | 7 | 7 | 0 | FAIL |
| Fold 755x1000 | LIVE 93b74df9 (reg run) | 75 | 43 | 43 | 11 | 0 | 0 | 86 | 86 | 4 | 4 | 0 | FAIL |
| Fold 755x1000 | r2 da8f753b | 80 | 39 | 0 | 0 | 0 | 0 | 94 | 0 | 4 | 0 | 0 | PASS «+ ++ +++» |
| iPad 1180x820 | LIVE 93b74df9 (reg run) | 112 | 52 | 52 | 16 | 0 | 0 | 133 | 133 | 12 | 12 | 0 | FAIL |
| iPad 1180x820 | r2 da8f753b | 73 | 44 | 0 | 0 | 0 | 0 | 87 | 0 | 4 | 0 | 0 | PASS |
B-RV-2 FAIL 1..3 (`node dev/test/kit-tier-rows.js`, new T7 stat amount as digits / number words · T8 target pregnancy / death as hers, cast now has a PREGNANT rival): r2 398cf863 Fold rows 152 / iPad 149 — T1…T8 all 0, unit checks ok (incl. «a need is never a 2nd loss»), ALL PASS; MUTATE=tgt (story() path back) → T7 2 FAIL as it must; LIVE 93b74df9 Fold T1 119 · T2 107 · T3 122 · T4 26 · T6 106 (T7/T8 0 on LIVE — the number-word bug was r1's own). Phrase check (kitHintPhrase): «nàng nổi mẩn mặt, Sắc giảm 5–16 trong 1–4 tuần» → «…, Sắc nàng −−− trong vài tuần»; «nàng quỳ phạt: Sức -12» → «Sức nàng −−»; «nàng sảy thai» / «nàng không chết» stay the target's words (were «Có thai +» / «mất mạng»); Ngáng chân on a pregnant rival → «nàng vấp ngã: Danh nàng −− (có thai: có thể động thai); nhưng … thiện cảm −−, oán ta ++» (was «chẳng được gì; nhưng Có thai −−»); «cần Hoàng hậu thiện cảm 55+» → no piece (a need).

### Regression (same tests, LIVE 93b74df9 vs branch)
| test | LIVE 93b74df9 | r2 (398cf863 build) |
|---|---|---|
| kit-plaque-face | FAIL (table above) | ALL PASS (da8f753b, after the scan reads the face block under the name) |
| kit-tier-rows | FAIL (T1–T6) | ALL PASS |
| kit-pick | PASS | PASS |
| door-loss | PASS 656 ways | PASS 753 ways |
| kit-hint-kem | FAIL 2 (SERV-ROAD ndo / xtri Kèm, pre-existing) | FAIL 2 — the same two |
| kit-ton-row | PASS | PASS |
| door-row-hint | FAIL bad 102 (11 distinct) | FAIL bad 54 (3 distinct, pre-existing gh rows) |
| kit-page | FAIL iPad h-overflow 40 | FAIL iPad h-overflow 40 — the same (LIVE e4d1082a too) |
| opt-loss-ton | FAIL | PASS |
| odds-no-unknown | PASS | PASS |
| tmk-warn-witcard | PASS | PASS |
| kk78-hint-know | FAIL | ALL OK |
| kit-e-rows | PASS | PASS |
| kit-std-scan (REPORT_ONLY) | 16 (2 rules) | 16 (2 rules) — same |
After merging LIVE e4d1082a (7c1273fc) + perf fixes (78f44451): kit-plaque-face ALL PASS Fold 94 cards / 50 plaques / 105 ring acts + iPad 108 / 47 / 110 (F1–F5, R1–R2, D all 0); kit-tier-rows ALL PASS (T1–T8 0) on 398cf863+.
Found on the way (fixed, same family): jdfv `dfData` (what the ring «Từng người» hangs) dropped `duoc` / `mat` — the scan now reads dfData.

### QUICKCHECK (78f44451 on LIVE e4d1082a; quickcheck.sh core gates + quickcheck.js --runs 5, interleaved, same box)
- core gates PASS (one-core-guard · rules-one-source · kit-conform · coop-one-world · 18 hooks; the full .sh hit its 3000 s timeout after them, so quickcheck.js was run on its own with the LIVE index.html).
- open 2624 ms · old save from LIVE loads + plays a buổi.
- perf median new / live: render 388 / 331 · tab 720 / 752 · buổi 3151 / 2554 · tasks > 200 ms 81 / 92 · worst task 3125 / 4642 → every A/B gate PASS.
- Only FAIL = the ABSOLUTE «day life longTasks200 > 72» ceiling: new 76 / 81 / 69 / 107 / 109, and LIVE's own median on the same box is 92 (> 72) → box noise, the same line B-HC-RING-4 reported (LIVE 77).
- Perf history of this unit: first r2 build tasks 88 / live 55 — cause: the in-person act face called doorCardAll (rvGroups ≈ 40 ms) per act per dfActs → now through DOOR.more (jamove memo per paint) + kitLineOf / kitLineRange / face memo.

### Stills looked at (law 12; outside git: /home/user/wt/kr2-shots)
Fold 755x1000 + iPad 1180x820: lifted «Khiêu khích» plaque on Quý phi's card (odds · Tốn 1 khắc · Được green · Mất red, face under the name, inside the card, no cut word); «Hãm hại» tier card (nhẹ row = range «Đức 2 đến 4», Thành / Bại union of Ngáng chân / Bỏ thuốc vào trà …, floor word «Có cơ»; nặng row = its one way); kit page §53b (lifted face sample with a range «Tùy duyên đến Vững», tier range card, talk set + / ++ / +++).

### Notes for MAIN / reviewers
- The odds RANGE sits in the note («khả năng từ X đến Y», Ghi chú behind «!» on the card); the odds place shows the floor word (never better than the worst way). On a plaque the range shows as two meters. If MAIN wants the range in the card's odds place too, that is a kit meter change (oddsChip / kaModel / kitOptFinal), not done here.
- The «most useful variant» auto-pick (OD L2897) stays the merge seats' (jone `pick`: favour = top word + pref, harm = seeded equal chance); this unit only shows the range.
- Pre-existing, LIVE the same (not this unit): in the robot harness (`__bot` + `__kpcard`) a tab switch on a #popw card («Hại người») leaves the pane with no plaques (LIVE 93b74df9 shows the same empty pane).
- B-KIT-IPAD-2 (iPad one row per set, kg82Canvas, person panel): keeper OK pending its diff.

## HANDOVER r3 (next kit seat; Foreman B opens it) — non-plaque card faces, same family (law 3 «before: Tốn / Được / Mất + odds word»)
1. E2-N2-NIGHT-2 KIT REQUEST (FOREMAN_B_STATUS ~07:20Z, dev/handover/reports/e-n2-night.md): a ROLLED dialog option card (button.ka.kopt with odds) folds Bại + Kèm behind «!» (KIT §6.2, jopic kitOptFinal) → show Bại (+ Kèm) on the face, every rolled dialog option (first user: 10-s lật thẻ jnf nfch); a multi-option EVENT choice in the kitStage card form shows only odds + Tốn (its plaques already get the r2 face).
2. B-MAID-ACCUSE r2 KIT REQUEST (review/maid-accuse-r1 38c0576f KIT_REQUESTS; shots img/_review/maid-accuse/): receiver-card family (jrcv PEND.rcvJudge RCVJ.trinhhh / xinhh / rougeBeg, jmaidacc PEND.maidAccMe, any PEND with x-only options and fx:{}) shows only «Tốn: không» → Được / Mất / Kèm from x (dilLine → kitParse) + odds word when p set; + a standard face + name plate for a household maid / servant speaker (`who`, pServ → no face today; OD L2429). Tell Foreman B the sha + the kit call rcv cards use.
3. Reuse: kitFaceOf / kitLineRange / kitMarkSet (this unit), dev/test/kit-plaque-face.js + kit-tier-rows.js as the scan base; jopic kitOptFinal is the card face writer.
4. Kit-hand sign-offs given this seat: B-KIT-IPAD-2 dffd9389 OK (§98.1h set rows; merge note: jkpick KIT_PLAQUE keeps faceW + setW/setMin), B-KIT-TOPBAR 1de8d27c OK (§107; kg82 double offset solved by them, html.ktb-kgfit; later fold j82 kg82BarB → ktbTop).
5. Not done here: odds RANGE in the card's own odds place (today: floor word + note); the pre-existing harness tab-switch empty pane; kit-page iPad h-overflow 40 (LIVE the same).
Scratch (not in git): worktree /home/user/wt/kr2, shots /home/user/wt/kr2-shots, scripts /home/user/wt/kr2s (reg.sh, shots.js, dbg.js).

KIT READY: review/kit-tier-rows-r2 78f44451 (on LIVE e4d1082a) FOR B-RV-2 / MAIN 214.
