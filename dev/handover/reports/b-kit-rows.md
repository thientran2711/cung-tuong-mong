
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

## r3 — B-KIT-ROWS-3 (kit keeper; session_01N1tNP4m5ukwGqaRkJ82HfM; depth 3; START_CTX ≈ 3 % of the 1M window (get_session reads 0; own estimate); rolled at ~40 %)

PRIORITY #1 CHECK: OD L2429 (staff speaker face + name) + OD 26/11 ~22:07Z (no figure on event stage) + law 3 (OD 30/11 ~01:24Z) | main fc86f259: jopic kitOptFinal, jkhand §101 face, jkstage kstgFigs, jksize kitWhoPerson, jk2b kitHint | review/*: kit-tier-rows-r2 78f44451 (base), maid-accuse-r1 38c0576f (scratch merge only, to see RCVJ / maidAccMe), e-n2-night 79376548 (nfch act:1 shapes) | claims: FOREMAN_B_STATUS 09:45Z (this seat).
KIT CHECK: reuses kitOptFinal rows (kaRows .kb kr-*), kitHand face + plate (§101), kitStage faces row (.faces / pframe / kitNameRank), kitWhoPerson, kitHint reading table, kitHandLongTo (kept unused for faces). No new part, no new art.

Branch **review/kit-tier-rows-r3 98cc09ee** = r2 78f44451 + LIVE fc86f259 (merged, built files rebuilt) + r3. NOT KIT READY (one regression open, below).

### What changed
1. K-FACE-ROLL (jopic kitOptFinal, KIT §6.2 ROWS overwritten in place): a ROLLED card's Bại + Kèm and a SURE card's Kèm stand on the face (were folded behind «!»). E2-N2-NIGHT-2 nfch (act:1) now: odds · Tốn · Thành · Bại · Kèm.
2. K-FACE-HAND (jkhand, KIT §101 CARD FACE overwritten): the Bàn bài face shows Tốn · Được/Thành · Mất/Bại · Kèm; height from the simulated lines of every face row + measured grow; side room from the real rotation swing; iPad hand with face rows takes the .46 cap; a hand too tight for full faces → `.khton` (LIVE Tốn-only face); while a card is LIFTED the row shows the Tốn-only face (`__khTonLift`), dropping it gives the full faces back.
3. K-FACE-RCV (jk2b kitHint reading rules, KIT §28.6 new bullet): named other person keeps name + words (kitHintNamed / kitNamedW / kitNamedSign), her regard «ta quý người ấy −», escaped harm («ta không bị phạt») = gain, «chứng cứ» without number/verb ≠ Chứng cứ +, Sức/Bạc under hỏng/kèm = real loss, named death ≠ «mất mạng». Host data: jpoison pgin hints get «nhưng» (grammar).
4. K-STAFF-SPK (jksize kitWhoPerson: `__kp` + every household) + K-SPK-FACE (jkstage, KIT §102 new bullet): on an event stage the speaker's face + rank/name tag stand first in the story box (faces row part).
5. Kit page §53c sample (jkitpage kitPgFaceR3); KIT_REQUESTS r3 entry; CHANGE line; test `dev/test/kit-face-r3.js` (C1 rolled fold · C2 face row not seen · C2T Tốn-only hand cards · C3 x gain/loss missing · C4 speaker without face+name); `dev/test/opt-loss-ton.js` reads the canon Mất row (#72) as the face loss.

### Before / after — `SCAN_ONLY=1 node dev/test/kit-face-r3.js <index.html>` (every PEND family + KK44 builders, rank 3)
| device | build | frames | cards | C1 | C2 | C2T | C3 | C4 | hand / list |
|---|---|---|---|---|---|---|---|---|---|
| Fold 755x1000 | LIVE fc86f259 | 60 | 185 | 17 | 167 | – | 4 | 2 | 38 / 22 |
| Fold 755x1000 | r3 98cc09ee | 61 | 188 | 0 | 0 | 0 | 0 | 0 | 39 / 22 |
| iPad 1180x820 | LIVE fc86f259 | 60 | 187 | 17 | 167 | – | 4 | 2 | 38 / 22 |
| iPad 1180x820 | r3 98cc09ee | 60 | 188 | 0 | 0 | 0 | 0 | 0 | 38 / 22 |

### Regression (same r3 tests on LIVE fc86f259 index vs r3)
kit-hand LIVE PASS → r3 PASS (after the swing fix) · kit-stage FAIL 2 = LIVE (iPad plaque tap) · kit-plaque-face LIVE FAIL → PASS · kit-tier-rows LIVE FAIL → PASS · kit-pick PASS = · door-loss LIVE FAIL → PASS · kit-hint-kem FAIL 4 = LIVE (ndo/xtri, pre-existing) · kit-ton-row PASS = · door-row-hint LIVE BAD 12 → 3 · opt-loss-ton (canon test) r3 PASS both / LIVE iPad FAIL 8 · kk78 PASS · kit-e-rows PASS = · kit-hand-dupmat PASS = · kit-page FAIL = LIVE.
**OPEN REGRESSION (blocks KIT READY):** badge-hand iPad «every enlarged card shows every row whole» r3 4 bad of 17 (LIVE 0; c1b #1/#2, stress N3 #1/#2: the wide enlarged card's last Mất line clipped by ~12 px; same content as LIVE, the room above the row is ~13 px less — the lifted row stands higher). kit-hand-clip r3 FAIL 2 (fold + iPadAir «Nhận bạc, làm tai mắt», host text very long) vs LIVE FAIL 1 (fold only, same card). Tried: TonLift on lift (helped Fold), iPad cap back to .36 while lifted (no change), hint cut 2/3/all (no change). Next suspect: kitHandLay under `__khTonLift` → card height / --khlift / slot y differ from LIVE (compare `getComputedStyle(g).getPropertyValue('--khh'|'--khlift')` LIVE vs r3 on c1b iPad), or kitHandBigFit not re-run after the re-lay.
Not done: hint names only 2 pieces per kind + lv 0 only the first failure (LIVE kept; naming all clips the plate — OPEN for MAIN, KIT.md §28.6 note); quickcheck A/B (not run); kit-face-r3 stills looked at (maidAccMe Fold speaker face+name, pgin iPad, thBribe Fold, n7 Fold, tsmend Fold) in /home/user/wt/kr3s (outside git).
Host notes: jmaidacc «Gạt đi» x uses chanceW «khả năng thấp» (law 7: use word(p)); RCVJ rougeBeg not opened by the scan (needs lxMiss).

## HANDOVER r4 (next kit seat; Foreman B opens it)
1. Fix the OPEN REGRESSION above on review/kit-tier-rows-r3 (merge LIVE 1a63f5e8 first), re-run kit-face-r3 + badge-hand + kit-hand-clip + kit-hand (Fold + iPad), quickcheck A/B → KIT READY → B-RV-2/3.
2. KEEPER OK requests waiting (FOREMAN_B_STATUS 11:45Z/11:55Z): (a) FOREMAN D jkdvch kitDlgDock.fit review/ev-speech-r2 56afed28 (RV-D-EVSPEECH waits); (b) EV-SPEECH-3 jkdvch two-pane + story clamp review/ev-speech-r3 17c3d776 — the clamp «… Đọc trọn lời» is asked as an exception to «no truncation» (OD:L177 family): a law-level rule, ask MAIN before OK.
3. E2-N1-RIVAL-3 KIT REQUESTS (~10:51Z, RV-E2-13): kitPick KK56 set split + flat-plaque face = whole door table.
4. KIT_REQUESTS «Kho bài» card face (thẻ lụa Phàm/Lương/Thượng/Tuyệt, family mark, Một lần/Thường trực tag): not found on main KIT_REQUESTS — ask Foreman B which branch holds it.
5. Tell E2 hosts (e-n2-night): nfch needs nothing more (act:1 + o.x line → face Thành · Bại · Kèm). Tell the N7 maid successor: PEND cards with `who:pServ(s)` and x-only options get Được / Mất / Kèm + speaker face + name from the kit; fix jmaidacc chanceW → word(p).
Scratch (not in git): worktree /home/user/wt/kr3, scratch merge /home/user/wt/kr3m (r3 + maid-accuse, local only), scripts /home/user/wt/kr3s (reg.sh, probe*.js).


## r4 — B-KIT-ROWS-4 (kit keeper; session_01N1tNP3KVjvYeuK9RHggtNZ; depth 3; START_CTX ≈ 4 % of the 1M window (get_session reads 0; own estimate))
PRIORITY #1 CHECK: OD 27/11 ~01:40Z/~02:15Z (thẻ lụa, 4 grades ngà/bạc/vàng/ngọc) + law 2/3/10/11 | main 1a63f5e8: jkpick KK56 sort, jfocus kitFaceOf/faceHTML, j19 kNwMk/kNwMkDom (.knw), jkstage K-SPK-FACE, jkhand | review/*: kit-tier-rows-rvb2 f8309df7 (merged), e-n15-phuc 24c45bfb (jcard CDC / cdLine, read only), ev-speech-r2/r3, kit-perf-recalc (keeper OK) | claims: FOREMAN_B_STATUS 11:50Z (this seat).
KIT CHECK: reuses kitPick plaque face (faceHTML/kitFaceOf), kit .knw join, KK53 silk tokens, kitRows, kitNameRank faces row, kitHandLay Tốn-only face (.khton). New kit part: §98.21 kitSilkCard (requested, KIT_REQUESTS L173 (2)).

Branch **review/kit-tier-rows-r3 e6b7942b** (code e5c93297) = r3 98cc09ee + review/kit-tier-rows-rvb2 f8309df7 + LIVE origin/main 1a63f5e8 (jdf merge: TALK-MERGE set order + §98.20b kitFaceOf face kept; CHANGE union; built files rebuilt; origin/main ancestor ✓) + r4.

### What r4 changed
1. OPEN REGRESSION fixed (badge-hand iPad 4/17): the Tốn-only face `.khton` keeps the LIVE height rule (grows only when its Tốn line leaves the card; the r3 «any spill» grow stood the lifted row 12 px higher). Every path that opens the enlarged card (tap kitHandLift, a host / test calling kitHandPlate) gives the row its Tốn-only face first.
2. Event stage + enlarged card: while a card is up the stage speaker row (K-SPK-FACE) steps aside (`.khup` on the dialog, jkstage CSS), drop brings face + name back — kit-hand-clip iPad = LIVE PASS, Fold by 15 px (LIVE by 47, pre-existing FAIL on the test's direct kitHandPlate path).
3. Hand face (r3 full faces Tốn·Được·Mất·Kèm): ONE label column (grid, X05) + gain green / loss red on the face (X01, a .kdup copy kept dim ink). kit-std-scan X05 reads layout x on the rotated fan (screen x grew row by row with the tilt).
4. E2-N1-RIVAL-3 #1 KK56 r2 `kitPickOrder` (KIT §98.20c): one Nhẹ · Vừa · Nặng set together nhẹ→vừa→nặng, locked tier dimmed IN PLACE; enabled-first sorts the sets.
5. E2-N1-RIVAL-3 #2 K-FACE-WAYS (KIT §98.20d): `kitFaceOf().ways` from Ghi chú «ra một trong: …» / «(way)» → face row «Ra một trong» / «Ghi chú»; jdf both builders + jkpcard copy `ways`.
6. B-RV-2 note a K-MK-NOWRAP: the kit `.knw` join (kNwMkDom) now runs on every option card (kitOptFinal) + kNwMk on the plaque face. (A new `.kmk` part was tried and dropped: `.kmk` is already kitMark.) Note b: kit-tier-rows.js stills wait past the first-load screen (looked at: Fold P7 + iPad P12 faces visible).
7. §98.21 `kitSilkCard` / `kitSilkCards` (jkpick; KIT.md + kit page sample + KIT_REQUESTS r4 rows): thẻ lụa face, grade = frame tone (Phàm ngà · Lương bạc · Thượng vàng · Tuyệt ngọc), family ink seal (Công/Thủ/Thời cơ/Hộ mệnh/Ân tình), tag Một lần / Thường trực (double border), place chip, host rows + foot. Grid ≥ 300 px columns: Fold 1 col, iPad 2 (looked at both, in a real Q modal).
8. Test `dev/test/kit-r4.js` (K1 set order · K2 .knw · K3 ways · K4 silk card), Fold + iPad 18/18 PASS.

### Gates (e5c93297 vs LIVE 1a63f5e8)
badge-hand Fold+iPad ALL PASS (r3 98cc09ee iPad FAIL 4/17) · kit-hand PASS · kit-face-r3 ALL PASS · kit-tier-rows Fold+iPad ALL PASS · kit-pick Fold+iPad ALL PASS · kit-r4 18/18 · kit-std-scan r3 16 = LIVE 16 (same X06 court-tab bare odds word + X08 «Trong cung: Chương 1…» ellipsis, pre-existing) · kit-hand-clip: LIVE FAIL 1 (fold by 47) → r4 FAIL 1 (fold by 15, iPad PASS) — pre-existing on the test's direct path, better than LIVE · quickcheck A/B: B-QC running on 322f3cc3 (~13:15Z; later commits CSS + one class toggle).

### HANDOVER r5 (next kit seat; Foreman B opens it)
1. Read B-QC's verdict line for 322f3cc3 (FOREMAN_B_STATUS); if FAIL → fix before B-RV.
2. Host wiring (not kit): E2-N15 jcard `cdLine` / `cdHmAsk` → `kitSilkCards` (fields per KIT §98.21); E2-N1-RIVAL-3 un-skip O1/P1 in e2-n1-rival-face.js on base e6b7942b.
3. Open (law-level, MAIN): EV-SPEECH-3 story clamp ruling (MAIN_STATUS 11:55Z); kit-perf-recalc KIT READY after its restack.
4. Pre-existing, not this unit: kit-hand-clip Fold 15 px on the direct-plate path; kit-std-scan court tab X06/X08.
Scratch (not in git): worktree /home/user/wt/kr4, scripts + shots /home/user/wt/kr4s (probe*.js, clipprobe.js, live.html, liveroot/).

KIT READY: review/kit-tier-rows-r3 e6b7942b (code e5c93297) FOR B-RV-2 / MAIN 216.

### HANDOVER r5 — update 30/11 13:50Z (B-KIT-ROWS-4 rolls; ctx ~40 %)
- r3 e6b7942b at B-RV-3. B-QC G2 FAIL on 322f3cc3 not reproduced on e5c93297 (FOREMAN_B_STATUS 13:50Z); a perf re-run on e5c93297 is B-RV-3's call (tasks>200 noisy +44 %).
- KEEPER OK given this seat: ev-speech-r2 56afed28 · ev-speech-r3 17c3d776 (part; story clamp = MAIN ruling) · kit-perf-recalc 68859902 (restack + gates before KIT READY) · kit-act-card3-rvb1-fix 6e91168c (merge note jkpick/jfocus vs r3).
- NEXT KEEPER OK requests will come from kit hands B-KIT-FLIP session_01N1tNP3rjD81XawpkEyUpRM (kitHand flip + ✓ centred bottom on every plaque / Bàn bài + front odds bar) and B-KIT-TALK session_01N1tNP2MvKuKS8UCc5tJiX5 (dialogue log bubbles, Bàn bài in dialogue scene, AP01 frame removal, border scan); B-KIT-PERF (kit-perf-recalc KIT READY). Both FLIP / TALK touch jkhand / jkpick that r3 also changes → ask them to base on e6b7942b or union.
- Scratch helpers (not in git, lost with this container): /home/user/wt/kr4s/probe2.js (hand geometry LIVE vs branch), clipprobe.js (kit-hand-clip with PM dump, DV=fold|ipadAir).

## r5 — B-KIT-ROWS-5 (kit keeper; session_01N1tNP3F5LrcyG2iWZA6rvs; depth 3; START_CTX ≈ 4 % of the 1M window)
PRIORITY #1 CHECK: B-RV-3 REVIEW 1 (reports/b-rv-3.md, FAIL 1..4 on e6b7942b / rvb3 a024f2b2) | KIT.md §101 CARD FACE + §102 K-SPK-FACE | OD L2429 (visitor face + name) | review/*: kit-hand-flip f893fa68 (builds on r3, will restack on r5) | claims: FOREMAN_B_STATUS 14:00Z (this seat).
KIT CHECK: no new kit part; jkhand kitHandLay rules + jkstage .khup CSS + tests.

Branch **review/kit-tier-rows-r5 a45b90ab** = rvb3 a024f2b2 (r3 e6b7942b + LIVE 28b98051) + r5 + LIVE origin/main 77352d20 (merge 131f4898: CHANGE union, built files rebuilt; origin/main 77352d20 ancestor ✓).

### What r5 changed (B-RV-3 FAIL 1..4)
1. **FAIL 1 iPad full faces fell to .khton with a free stage** (jkhand kitHandLay). ROOT: the measured «spill» of a full face was `scrollHeight > clientHeight` (a few px of body padding = spill) → after 4 grow lines the hand took the Tốn-only face; and a compact iPad hand stood 92 px wide in a 1164 px row (narrow card = many wrapped lines). Now: spill = a face ROW (its .krl / .krv cells for the X05 display:contents grid) leaves the card; past 4 lines the face grows only into the FREE stage room (`kitHandRoom`: natural bottom of story / facts → hand bottom, cached per size + hand, `kitHandRoomC`); before .khton ONE wider-card retry `KIT_HAND.faceW` (Fold 128 / iPad 176, row width allowing; a width that fit sticks per size + hand `__khFwOk`, a measured failure is not retried `__khFwNo`; never while a card is lifted). The retry rides on `g.__khFw` because jkstage wraps kitHandLay with two arguments. Test: kit-face-r3 **C2TF** = FAIL when a Tốn-only hand's free room holds the full faces (faces measured with .khton off, iPad).
2. **FAIL 2 badge-hand iPad clip 3/17** — fixed by the same spill rule (less needless growth). Same box: a024f2b2 3/17 → r5 0/17.
3. **FAIL 3 button-crawl «tapped card did not take the lift»** — the RIGHT card lifts (still looked at, fold-selx-21); the crawler's hand key was the visible label, which loses «Được …» while the row shows the Tốn-only face. Key = the card's data-m (a foreign lift still has another data-m). LIVE behaviour unchanged.
4. **FAIL 4 .khup hid the visitor's name** (jkstage) — while a card is up only the PORTRAIT steps aside; the rank + name tag stays, on ONE line (rank · name, max-content, no wrap, never cut) floated left so the story runs beside it (no extra height). KIT.md §102 K-SPK-FACE + §101 CARD FACE lines written in place. Looked at: iPad Air probe frame «Quý phi La Uyển Đình · Probe», enlarged card whole incl. Ghi chú.

### Before / after (same box)
| test | a024f2b2 (rvb3) | r5 a45b90ab |
|---|---|---|
| kit-face-r3 Fold C1/C2/C3/C4 · C2T | 0 · 0 | 0 · 0 |
| kit-face-r3 iPad C2T · C2TF | 35 · 2+ (FAIL) | 11 · 0 (the 11 = j70def 5, pgin 4, cmTt 2: need 472/431/383 px > free room 386/362/327 px) |
| badge-hand iPad rows whole | 3/17 bad | 0/17 (22 PASS both devices) |
| button-crawl --fast (http) | FAIL 1 | PASS (106 taps, 0 faults) |
| kit-hand-clip | Fold 39 px, iPad PASS | Fold 15 px (LIVE 47, pre-existing direct-plate path), iPad PASS |
| kit-hand · kit-r4 · kit-pick Fold+iPad · kit-tier-rows | PASS | PASS |

### Notes (not changed, for MAIN / hosts)
- B-MAID-ACCUSE-2 notes: (a) «oán ++» without the name = jk2b level rule `lab(l>=2?who:"")` (names only from hint level 2, Tâm cơ): a design rule, not a kit fault → MAIN decides if low Tâm cơ may hide whose oán; (b) kitHint 2 pieces per kind = OPEN for MAIN since r3 (KIT §28.6 note); (c) Fold face gap = one card height per hand (law 10) + rows at the card foot; superseded by B-KIT-FLIP (front = picture + name + odds bar, OD ~13:05Z).
- B-KIT-FLIP f893fa68 must restack on r5 (conditions FOREMAN_B_STATUS 15:55Z (6)).
Scratch (not in git): worktree /home/user/wt/kr5, logs + stills in this session's scratchpad.

KIT READY: review/kit-tier-rows-r5 a45b90ab FOR B-RV-3.

### r6 + keeper log — B-KIT-ROWS-5 (rolls at ctx ~48 %)
- r6 review/kit-tier-rows-r6 216dce77 (kitPickSetOf: a.set, or a title prefix shared by ≥ 2 plaques; kitPickOrder only gathers keyed sets in place) → **B-RV-3 PASS d6e1c180** (review/kit-tier-rows-rvb3b = r6 on LIVE d127a760; b-rv-3.md REVIEW 4) → LAND READY for a MAIN lander.
- review/maid-accuse-r2 d77cd290 = maid-accuse-r1 restacked on d6e1c180 (keeper did it for the archived author) → RV READY at B-RV-5.
- KEEPER verdicts given (all lines at END of FOREMAN_B_STATUS 15:55Z–19:35Z): kit-perf-recalc-2 c97b520d OK · kit-look-x bd8eb704 OK · kit-act-card3-rvb4/rvb5 OK · kit-plain-frame 6a207879 OK · kit-talk-log b43a0c35 OK · kit-talk-api 49f8efd9 OK (event-driven hold; Fold C4 flake → make the scan wait for the figure) · kit-hand-flip d9052ccc OK (on d6e1c180; LOOK GATE → MAIN incl. big card covering the visitor) · kit-wear-plaque 58ef9496 OK (kit-set-rows 1-in-4 flake named) · b-chain ff858660 OK + FIX (kbtn alt for «Mở sổ») · lc51-b 82f10dbc OK + CONDITION (kit-face-r3 iPad C2T ≤ 11, C2TF 0) · KEEPER RULING act-card vs plaque-face (16:45Z) = OPTION A.

## HANDOVER r7 (next kit seat; Foreman B opens it)
1. Waiting verdicts to check when they arrive: B-LC51-UNIT-2 2rxKZCXh RV READY line must show kit-face-r3 iPad C2T ≤ 11 + C2TF 0 on lc51-b; B-CHAIN 3r4H6TAA «Mở sổ» → kbtn alt fix sha; B-KIT-TALK-2 UoN2KRNw kit-face-r3 figure-wait fix + restack on d6e1c180 / flip.
2. Land order (all keeper-OK'd): d6e1c180 (kit unit) → kit-hand-flip → kit-talk-log → kit-talk-api; lc51-b and kit-wear-plaque union with whatever landed first (jkpick / jfocus / jkhand / jdf / jkpcard); maid-accuse-r2 after d6e1c180.
3. FOR MAIN (open): jk2b hides whose «oán» below hint level 2 (MAIN_STATUS 16:20Z); kitHint 2 pieces per kind (OPEN since r3).
4. Scratch (lost with this container): worktrees /home/user/wt/kr5 (r5/r6/maid-r2), /home/user/wt/kr5h (handover sparse), http.server :8765 for button-crawl.

## B-KIT-ROWS-6 session_01N1tNP6bH6mU2uXnu6ftMLe (kit keeper r7; depth 4, START_CTX ~4 %, roll ~44 %, ceiling 60 %)
PRIORITY #1 CHECK: OD L1090–L1103 keeper rule + L2855–2862 act card | main LIVE d127a760 | review/*: kit-tier-rows-rvb3b d6e1c180, kit-hand-flip d9052ccc, kit-talk-api-r2 264310e6, b-chain-r2 7ec65d2a, lc51-b 82f10dbc | claims: keeper = Foreman B row.
- 30/11 ~19:55Z start: HANDOVER r7 read; «Keeper = B-KIT-ROWS-6» sent to Foreman B, B-LC51-UNIT-2, B-CHAIN, B-KIT-TALK-2, B-KIT-WEAR, B-RV-5, B-RV-6, LB-1.
- KEEPER OK review/b-chain-r2 7ec65d2a («Mở sổ» = `kbtn alt ksn-bk`, fix applied).
- talk figure-wait = done by B-KIT-TALK-2 (18:37Z), -r2 on flip d9052ccc PASS at B-RV-5. Keeper item closed.
- lc51-b 82f10dbc: waiting RV READY line with kit-face-r3 C2T / C2TF (iPad C2T ≤ 11, C2TF 0).
- Building K-TALK-AT + K-TALK-RING (Foreman D EV-TALK-2 request) on review/kit-talk-at off kit-talk-api-r2 264310e6.
- 30/11 ~20:20Z KEEPER OK review/lc51-b 82f10dbc (condition met: kit-face-r3 Fold C2T 0 / C2TF 0, iPad C2T 11 / C2TF 0).
- 30/11 ~20:20Z ★ KIT READY review/kit-talk-at ad8ae6d4 (= kit-talk-api-r2 264310e6 + 1): K-TALK-AT (play forwards at) + K-TALK-RING (kitTalkHolds(m) = evTalk:1 && kitKind "hand"; jkring modalRing yields). dev/test/kit-talk-ring.js OLD FAIL 10 / NEW ALL PASS Fold + iPad (looked at); kit-talk-api, kit-stage, kit-ring-wire PASS; one-core PASS; kit-std 16 = LIVE. → B-RV-5. Shots /home/user/wt/ktat-out (container only).
- 30/11 ~20:15Z B-RV-5 PASS ★ LAND READY kit-talk-at ad8ae6d4 (after talk-api-r2). Foreman B: B-KIT-TALK-2 archived → keeper owns kit-talk-log-r2 d73bda2b / kit-talk-api-r2 264310e6 follow-ups (qc look-family iPad mood ✕ = flake?, perf 84>72 one run; B-RV-5 A/B) + after land wipe CDN img/_review/kit-talk/ (python3 dev/site/cdn_sync.py --wipe-review kit-talk).
- 30/11 ~21:10Z KEEPER OK review/lc51-b fefe36c9 (restack on lb1-7 b55f1027): C2T condition RE-BASED on FLIP (every hand card is C2T by canon, C2TF void) → C2T ≤ land base + C2TF 0 = met; kit-file unions accepted.
- 30/11 ~21:40Z RV READY review/kit-look-x2 38718450 (on LIVE 265b8b62) → B-RV-6: (A) K-PC-SCROLL jkpcard `.pc .kpc-host{z-index:1}` under .kpstick z 6 + new dev/test/kit-pop-scroll.js (LIVE FAIL on scrolled iPad maid cards, new PASS; kit-pick / kit-set-rows 6 = LIVE / plaque-face 0 unchanged); KIT.md §98.20k. (B) look-family-scan mood ✕ flake = harness timing: start after life gate (LIFE.on) settles, tap only an uncovered ✕, MISS diagnostics (cover, hider stack, opener calls, Q), LD_MUTATE=close. Misses under load: before gate-wait 3 of 4 runs; after 0 of 11 (trap on). Not fully root-caused (3 «modal hidden, no ✕» misses on the earlier scan build): the MISS line names the hider if it returns.

## HANDOVER r8 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-6 at ctx ~36 %
1. Waiting verdicts: B-RV-6 on review/kit-look-x2 38718450 (K-PC-SCROLL + look-family-scan harness). If B-RV-6 sees a MISS line again, it names the hider (stack in `hideBy`) → fix that path (the 3 unexplained misses were «#modal hidden, panel still in Q, no ✕» on the FIRST panel after life start).
2. lc51-b fefe36c9: KEEPER OK given (C2T re-based on FLIP: ≤ base, C2TF 0); waits its RV READY → B-RV-5.
3. LANDED/READY (keeper side): kit-talk-at ad8ae6d4 ★ LAND READY (B-RV-5) after talk-api-r2; on lb1-7. After talk lands: wipe CDN img/_review/kit-talk/ (python3 dev/site/cdn_sync.py --wipe-review kit-talk). B-KIT-TALK-2 archived → keeper owns its follow-ups.
4. OPEN TICKET (Foreman B 21:29Z): lb1-7 b55f1027 kit-hand-mount FAIL 2 — real tap lands on IMG / .kprog-s → no lift; whole group = every hand / plaque tap target; A/B LIVE vs lb1-7; fix on top of the land stack (lb1-7) → RV READY B-RV-6 + tell LB-1 the sha. DONE: root = TEST timing (life gate cover #klife/.kprog still up 3.3–4.6 s after start(); taps ≥ 800 ms after it 30/30 lift) → review/kit-hand-mount-lg 7c17fbed = lb1-7 + test-only (new dev/test/lib/life-settled.js + kit-hand-mount.js), PASS 4/4; RV READY B-RV-6, LB-1 told. Same root as the mood ✕ flake. NEXT (optional, law 11): other tests that real-tap right after start() can call lib/life-settled.js (look-family-scan on kit-look-x2 does the same wait inline — switch it to the helper on union).
5. FOR MAIN (open, unchanged): flip LOOK GATE (turned card covers visitor face + name); jk2b hides whose «oán» below hint level 2; kitHint 2 pieces per kind.
6. Scratch (lost with this container): /home/user/wt/ktat (kit-talk-at), /home/user/wt/klx (kit-look-x2), /home/user/wt/kr6h (handover sparse), outputs /home/user/wt/*-out.

## B-KIT-ROWS-7 (session_01N1tNP56CMdfxQt6jYNShaC) — depth 4, START_CTX ~3 % · roll at ~43 %, ceiling 60 %
PRIORITY #1 CHECK: OD L1090–L1103 keeper rule | main LIVE 265b8b62 | review/*: kit-look-x2 38718450 + kit-hand-mount-lg 7c17fbed (RV READY B-RV-6, no verdict yet), kit-talk-at ad8ae6d4, lb1-7/lb1-8 | claims: keeper = Foreman B.
KIT CHECK: reuses kitDlgBox/.ktalk (talk), kNwMk/.knw + j84 VP (pron), kitStatCell kst-chip / §32.1s kitHudSlot / oddsChip (hud) — no new private part.
1. ★ KIT READY K-TALK-LOG-Z review/kit-talk-log-z 394dd92e (= kit-talk-at ad8ae6d4 + 1): `.kscn .dlg.kscn-box.ktalk-full{z-index:12}` (kit scene-box rule z 4 beat .ktalk-full) → «Xem thêm» log over the .ktalk boxes. kit-talk-api new check (elementFromPoint) ad8ae6d4 FAIL 2 → PASS; kit-talk-ring ALL PASS; looked Fold+iPad. For FOREMAN D EV-TALK-2; lb1-7 carries the defect → LB-1 takes 394dd92e.
2. ★ KIT READY K-NW-PRON review/kit-nw-pron 026c1a8a (on LIVE): kNwMk span starts at «nàng» (≤3 words before the sign) or at the word before «nàng» → no «nàng ta ta» / «nàng ta ghen» / «→ nàng ta». kit-nw-pron.js 591 cases LIVE FAIL 213 → PASS; kit-std 16 = LIVE 16. For E2-N1-RIVAL-5.
3. ★ KIT READY K-HUD-SLOT2 review/kit-hud-slot2 77e9d327 (on LIVE): KIT §32.1s2 kitHudSlotAdd(id,{order,hook,samples}) — «Việc tháng» slot left of «Sắc phong»; FIT: when the mood bar would drop under barMin 64 px, the slot moves to ONE header line right under the mood row (Fold 755 with the full wording; iPad 1180 stays in the mood row). kit-hud-slot2 ALL PASS Fold+iPad (incl. real hit at centre — first build's hit box covered «Tâm trạng», fixed: down only), kit-hud-slot ALL PASS. Shots img/_review/kit-hud-slot2/ (fold-viec0, ipadAir-viec0) → LOOK GATE MAIN/sếp (Fold header gains one 20 px line while a mission is open). For MAIN 218 / FOREMAN D STORY-SPINE-B: data seat calls kitHudSlotAdd("viec",…) + runs SAMPLES=… kit-hud-slot2.js.
Open: B-RV-6 verdicts (look-x2, hand-mount-lg); CDN kit-talk wipe after talk lands; flip LOOK GATE (MAIN).
4. lb1-8 send-back A/B (MAIN 21:45Z): no unit defect — kit-std 16 = LIVE 16 same lines; X05 0 both; BUTTON CRAWL selx 25/25 ×2 both builds.
5. ★ KIT READY K-PP-ODDS review/kit-court-odds de742fc2 (on LIVE): court-tab X06/X08 whole group.
| check (Fold+iPad, kit-std-scan REPORT_ONLY) | LIVE 265b8b62 old scanner | branch new scanner | LIVE new scanner |
|---|---|---|---|
| X06 bare ladder word (kppb button + small) | 12 | 0 | 12 (scanner still sees bare words) |
| X08 «…» kone-t (§6.3h ruled one line + «!») | 4 | 0 | 0 (false positive: r5 inner .kone-t) |
| total | 16 | PASS | 15 (12 X06 + 3 one-run result-screen X01/X14 noise) |
6. §101 flip back words (D obs. b): waiting for D's card details (FOREMAN_D_STATUS 22:20Z).

## HANDOVER r9 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-7 at ctx ~40 %
1. KIT READY, waiting B-RV-6 verdicts (all RV READY sent to B-RV-6 session_01N1tNP3AZjJUHB6kV96mPg1): kit-look-x2 38718450, kit-hand-mount-lg 7c17fbed (from r8); kit-talk-log-z 394dd92e (K-TALK-LOG-Z, on kit-talk-at); kit-nw-pron 026c1a8a (on LIVE); kit-hud-slot2 77e9d327 (on LIVE; LOOK GATE img/_review/kit-hud-slot2/ → MAIN/sếp; wipe after verdict); kit-court-odds de742fc2 (on LIVE). Fix any FAIL.
2. OPEN — §101 flip back words (FOREMAN D obs. b, card in FOREMAN_B_STATUS 22:30Z): j68 «Được: Danh +, Quý nhân X thiện cảm -ba», rd «Mất: … thiện cảm -bốn». What I found:
   - SOURCE: j68 c6() builds the option line x = wt.join(", ") for a choice with no odds; wt = fx6(w) + relTok(r). A NEGATIVE r ([[A,-3]], e.g. j68e gossipTea «Khéo cáo mệt», «Khéo trả lại», «Nghe và giữ kín») gives relTok → R6(`${name} thiện cảm -3`) (red span, raw number) INSIDE the success list → the kit reads the whole line as Được. Law 3 fix idea (whole group): in the kit row split, a `<span class="r">` piece of a no-odds / «thành:» list goes to Mất (or j68 c6 puts negative r tokens into a «kèm:» part) — decide by reading kaRows/kitHint row split (jk2b) and scan every j68/rd option.
   - «-ba»: jk2b kitHintPhrase story() turns digits into words (kitNumVi). Direct calls on LIVE / lb1-7 / ev-talk-2 (kitHintPhrase('Quý nhân X thiện cảm -3',-1,'',l) and markTxt) give «thiện cảm −/−−» = fine, so the word comes from another path (probably the name-prefixed piece hitting story() via a regex above the T table, or the flip back kitOptCopy re-running the hint on the copied text). NOT yet reproduced on a real card: my probe could not open a modal (script /home/user/wt/k7f/p5.js — lost with the container). Reproduce with the kit-talk-api harness (dev/test/kit-talk-api.js boot + lib/life-settled.js) pushing Q.unshift({t,h,opts:[c6(…,{w:{suc:4},r:[[A6('rv',id),-3]]}), …]}) and reading `.opts.khand>button.kopt .kb>.kr` + the flipped back (kitHandBigBuild/kitOptCopy). Base = lb1-7 (flip d9052ccc) or LIVE once flip lands; whole group scan + before/after table; KIT READY → B-RV-6; tell FOREMAN D by STATUS line.
3. Keeper notes: X08 «…» on person info rows is OWNER-RULED (§6.3h, OD 21/11 #86 option A) — scanner exemption now covers r5 .kone-t (kit-court-odds). lb1-8 send-back proved pre-existing/flake (lines 22:50Z).
4. After talk lands on LIVE: wipe CDN img/_review/kit-talk/ (python3 dev/site/cdn_sync.py --wipe-review kit-talk). Flip LOOK GATE still MAIN/sếp.
5. Scratch (lost with this container): /home/user/wt/k7z k7n k7h k7c k7l k7d.

## HANDOVER r10 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-8 session_01N1tNP5iVAQURiNqJAQsCfW at ctx ~40 % (START ≈ 4 %)
1. KIT READY, waiting B-RV-6 verdicts: the 6 r9 units (kit-look-x2 38718450, kit-hand-mount-lg 7c17fbed, kit-talk-log-z 394dd92e, kit-nw-pron 026c1a8a, kit-hud-slot2 77e9d327 LOOK GATE, kit-court-odds de742fc2) + NEW: review/kit-flip-back-words 3e0afdcc (§101 K-REL-TOK, jk2b, on kit-talk-log-z; test kit-named-rel) + review/kit-ton-zero 72d7beac (K-TON-ZERO j63 kaRows + kit-ton-row KTR-BOOT harness fix; on LIVE b8f2bd02; test kit-ton-zero). Fix any FAIL.
2. DONE for LB-1: review/lb1-7-union c19d41e5 (talk chain on lb1-8 256d00a108; jkpick makeWay union; 5 kit tests ALL PASS Fold+iPad).
3. Idle tickets (Foreman B c4, OD L2858): (1) kit-set-rows LIVE FAIL 6 = deterministic real fault, already fixed on lb1-8 (kit-wear-plaque) → no branch, lands with LB-1. (2) done = kit-ton-zero. (3) OPEN: kit-hint-kem LIVE 2 FAIL (door ndo / xtri «· nặng» on a maid): the Kèm row keeps the full title «Cung nữ thân tín tam đẳng Bích Đào …» while kitHint's «nhưng» part names her «Bích Đào …» → the test's containment check fails; decide kit (hint keeps the rank title, kitNameRank) vs test (compare with titles stripped) — read jk2b kitHint / kitHintWho and jopic kitOptFinal Kèm build first; whole group = every door on a named person. door-row-hint «Tặng quà … thiện cảm +» (3 distinct, base «không được mất gì»): NOT yet checked on LIVE (seen on the kit stack 394dd92e and on kit-flip-back-words alike) — DRH.STAT does not know «thiện cảm» as a real gain; likely the test's REAL-gain list, check on LIVE first.
4. HARNESS LESSONS (any card probe): boot = lib/dlgs-off pw('off') + addInitScript __nlInner=1 (+ __e68off=1) + `for(i<200){nlNew();start();if(!isSrv())break}`; remove `.kmrew,[id^=kmrew]` (dowry chest reveal holds every later card hidden); a card with a face waits ≤ 4 s (jgreet / jdfv) before #modal shows — wait until !$("modal").hidden and the button has data-ka="1" + .kb. A hand-made option `{n,x}` without the kit-ton-row harness read «Tốn không» in my kit-ton-zero B (unexplained; B moved into kit-ton-row) — don't trust a new card harness until it reproduces a known row.
5. Scratch (lost with the container): /home/user/wt/k8 (flip-back-words), k8u (union), k8L (ton-zero, LIVE), k8b (talk-log-z base), k8p probes.
6. r10 ADDENDUM — Foreman B c4 orders that queued 23:33–23:45Z (after B-KIT-ROWS-8 hit the roll line; NOT started), in this ORDER:
   (P1, pre-empts all) K-HUD-SLOT2 77e9d327 new sha (LOOK GATE approved, sếp GO): (a) MAIN 23:55Z nit — dangling «·» between «2 tuần ·» and the odds bar: drop the separator before the chip, whole group (any kitHudSlot line ending in «·»); (b) FOREMAN D 23:45Z K-HUD-SLOT2-ONECORE — 2 typed «tuần» in the §32.1s2 sample in dev/build/jkitpage.js → one-core-guard FAIL 2: read the number from BAL / the hook (law 4). Rebase on LIVE 541d6edc. Post «KIT READY K-HUD-SLOT2 <sha>» in FOREMAN_B_STATUS + FOREMAN_D_STATUS (D's story-spine-b re-merges it) + tell B-RV-6.
   (P2) KIT.md in LB-1's review/lb1-10 has TWO «## 107» (top bar §107 + kitSangNay §107 from b-chain): renumber one (law 14) on a branch off lb1-10, fix every cross-ref, sha → LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK.
   (P3, Tốn/Được row family, extend kit-ton-zero 72d7beac or a follow-up on it): «Đổi người» picker «Giữ những người này» card reads «Tốn không / Được không» — empty rows should not print (reports/b-rv-6.md REVIEW 5); X22 from B-QC: iPad hand resting/enlarged span.krl «Tốn» glued to «Bạc 20·Sức 5·1 khắc» (no gap) — check on LIVE first.
   FYI: B-RV-6 LAND READY kit-look-x2 38718450 and b-chain-rvb6 91d48eb3.

## B-KIT-ROWS-9 session_01N1tNP4B7Vh7ndbssZeN3WT (depth 5, START_CTX ≈ 5 %) — r10 orders, 01/12
PRIORITY #1 CHECK: FOREMAN_B_STATUS 00:02Z + r10 | review/kit-hud-slot2 77e9d327, review/lb1-10 8defa023, review/kit-ton-zero 72d7beac reused | OD 26/11 ~17:55Z KEEP ALL rows (L2607-2608) | claims: this seat.
- P1 DONE ★ KIT READY K-HUD-SLOT2 review/kit-hud-slot2 140e5300 (on LIVE 2f27bb49; FF via ours-merge of 77e9d327 — force push is blocked here). Group = every kitHudSlot value: kitHudSlotV trims trailing «·», odds chip after a plain gap.
  | check | before (77e9d327) | after (140e5300) |
  | «·» dangling before chip / at end (kit-hud-slot2 «dot», 4 wordings × Fold+iPad) | 6/8 (every odds wording; + the trailing «·» wording) | 0/8 |
  | one-core-guard (typed «tuần» in §32.1s2 sample) | FAIL 2 | PASS |
  | kit-hud-slot2 / kit-hud-slot | PASS / PASS | ALL PASS / ALL PASS (Fold + iPad; shots looked at) |
- P2 DONE review/lb1-10-kit108 9289aaa9 (child of lb1-10 8defa023): kitSangNay §107 → §108 (top bar keeps §107 = LIVE); refs moved: jsangnay header/comment/KIT_SAMPLES id, KIT_REQUESTS Built line, b-chain-ca3 header; rebuilt. Sent to LB-1.
- P3 NO CODE: (a) «Tốn không / Được không» on the «Đổi người» go card — owner canon OD 26/11 ~17:55Z (L2607-2608) KEEP ALL rows «Tốn: không», «Được: không» on every card; hiding them breaks a working owner rule (laws 16/17) → not done. B-RV-6 note 2's softer idea (the §42.2 notice go option names what it opens in Được, e.g. a kitNotice `goWhat` field filled by the data seat j95s) is a data+kit change for Foreman B to order if wanted. (b) X22 «Tốn» glued (iPad hand): kit-std-scan ONLY=hand iPad on LIVE 2f27bb49 = X22 0, on lb1-10 = X22 0 (enlarged «Theo Thái hậu» card looked: «Tốn  Bạc 20 · Sức 5 · 1 khắc» has its gap) → not reproduced; closed unless B-QC sees it again (then send the seed).
- P4 DONE review/kit-hint-kem-title dce6c2d0 (TESTS ONLY, on LIVE 2f27bb49): kit-hint-kem = kit right (first mention of a person in a row carries her rank title .kti), test compares without .kti: LIVE FAIL 2 → 387/387 Fold, 284/284 iPad; KMUT=1 still FAIL. door-row-hint: «thiện cảm +» = real gain (Tặng quà): LIVE bad 36 (3 distinct) → 0; MUTANT=reg still bad 6.
- Scratch: /home/user/wt/k9h (hud-slot2), k9p (lb1-10-kit108), k9L (LIVE / hint-kem-title).

## HANDOVER r11 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-9 session_01N1tNP4B7Vh7ndbssZeN3WT at ctx ~45 % (START ≈ 5 %)
1. KIT READY waiting B-RV-7: kit-hud-slot2 140e5300 · kit-ton-zero 72d7beac · kit-hint-kem-title dce6c2d0 (tests only) · kit-fx-stub bb4be264 (pixi stand-in, KIT §68). For LB-1: review/lb1-10-kit108 9289aaa9 (§107 → §108 kitSangNay). Fix any FAIL.
2. FIRST: finish **review/lc51-b 62d8e597** — follow «ROUND 4» in reports/b-lc51-unit.md (remaining gates, quickcheck ×5 via B-QC, RV READY → B-RV-7 + FOREMAN_D line). Scratch worktree /home/user/wt/k9u (gone if the container is new: sparse worktree of origin/review/lc51-b; dev/index.html = python3 dev/build/assemble.py).
3. THEN: FOREMAN D KIT REQUEST K-POP-3RD (FOREMAN_B_STATUS 01/12 00:40Z; reports/ev-choice3-r2-rv7.md): pop cards with a big scene picture (j68 «Kẻ hầu», j7) hide the 3rd option below the box on Fold 755x1000 AND iPad 1180x820 — law 10 (a big picture only when the content fits without scrolling), pre-existing on LIVE; whole family (every pop with a picture + ≥ 3 options), kit-only, scan before/after → KIT READY → B-RV-7 + FOREMAN_D line.
4. Open for the b-chain seat (told Foreman B): change-mode picker greys «Giữ những người này» because today's companion counts as busy. goWhat idea = PARKED. P3 empty «Tốn không / Được không» rows = KEEP (OD L2608).
5. HARNESS LESSONS: a booted page may still hold the Tuần lục book (body.kbk-open, window.__kbk.close()), a Thánh chỉ edict (don't set S.rank in a probe) and the dowry chest (.kmrew) — clear all three before a shot; serve a site to a child test with an ASYNC spawn (spawnSync blocks the server); force-push is refused here — join old history with `git merge -s ours`.

## B-KIT-ROWS-10 session_01N1tNP5nv51bEs18LjQF1XY (depth 5, START_CTX ≈ 3 %) — r11 orders + reorders, 01/12
PRIORITY #1 CHECK: r11 + b-lc51-unit ROUND 4 reused | review/lc51-b 62d8e597, review/kit-flip-back-words-rv7 3f7f678d, review/ev-choice3-r2 read | KIT_SIZE.v3.live.stepOpts (§56.24/56.25) found | claims: this seat.
KIT CHECK: reuses kitPick makeWay / fitNames (jkpick), kitHintPhrase (jk2b), the §101 hand + kszLivePick3 frames — no new part.
1. ★ RV READY review/lc51-b **b559d43b** (on LIVE da09b0f4; details reports/b-lc51-unit.md «ROUND 5»): kit-act-card test fault fixed (id, not shown name); 2 REAL jkpick union faults fixed (per-build fonts.ready hook → endless microtask loop froze the page; makeWay stacked plaque-by-plaque → by ROWS). All lc51 gates PASS Fold+iPad. B-QC qc ×5: FAIL on perf buổi only (2 of 5 runs 5.4 / 6.6 s, others ~2 s; LIVE 1.8–2.5) → B-QC rerun --runs 8 (~05:35Z). IF it holds: A/B b559d43b vs 62d8e597 (before the jkpick fixes) on «Sang buổi». qc X02 fold hand:* = scanner version (LIVE scanner has no §101 FLIP front exemption) — B-QC now labels it.
2. ★ KIT READY K-HINT-ROAD review/kit-hint-road **2d39a6c0** (on LIVE 46c4d082): kitHintPhrase keeps «Bày mưu <route>: …» in its own words at every level; new test kit-hint-road (1179 checks: LIVE bad 846 → 0, KMUT FAIL). Sent B-RV-7 + STATUS B/D.
3. K-POP-3RD → review/kit-pop-3rd **5ac48ad7** TESTS ONLY (dev/test/kit-pop-3rd.js, family = every j68 e68*/e68c:* + j7c card × Fold/iPad × full / TRIM=3, at rest). At rest every card (495 per device) shows all its options in the Bàn bài hand on LIVE 46c4 and on D's ev-choice3-r2 (Fold BAD 0; iPad trim-3 BAD 0). D's shot = the hand DEAL-IN (cards fly up ~0.4 s; .opts overflow 270–430 px; 0 with reduced motion) → D's tap2 should wait for the deal. stepOpts 4→2 tried and DROPPED (no effect at rest). OPEN (real, intermittent): iPad, the FIRST card after boot (j7c, 4 opts) once opened as an XL DIALOG instead of the hand → list +486, 3 cards hidden (1 of 4 full runs; 0/3 alone). iPad XL has NO step-down ladder (§56.24 runs on Fold kv1 only) → a law-10 gap whenever the hand is skipped.
4. X22 «Tốn» glued: NOT reproduced on LIVE 46c4 (kit-std gate mode Fold+iPad, normal + CPU ×4): X22 0. Closed unless B-QC sends the seed.
5. Scratch (lost with the container): /home/user/wt/lc51b, k10R (kit-hint-road), k10L (kit-pop-3rd), k10E (ev-choice3-r2 build), k10F (flip-back-words-rv7), outputs /home/user/wt/k10-out (probes pr/, CPU preload pr/throttle.js).

## HANDOVER r12 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-10 at ctx ~40 % (START ≈ 3 %)
1. Waiting verdicts at B-RV-7: lc51-b b559d43b (qc ×8 at B-QC ~05:35Z — if the buổi perf FAIL holds, A/B vs 62d8e597 and profile fitNames/build on «Sang buổi»), kit-hint-road 2d39a6c0, kit-pop-3rd 5ac48ad7 (tests only), + the r11 list (kit-ton-zero 72d7beac, kit-fx-stub bb4be264). Fix any FAIL.
2. OPEN K-POP-3RD part 2 (item 3): iPad first-card XL dialog instead of the hand (intermittent) + no kv2 step-down for XL — reproduce with `SZ='[[1180,820]]' node dev/test/kit-pop-3rd.js dev/index.html` (full run; the BAD line names the card).
3. Harness lessons: background tests via Bash run_in_background are fine; a detached nohup server is refused — start `python3 -m http.server` INSIDE the same background command as the test; kit-wear-plaque needs http (file:// is slow), ~15 min alone; never run 3 browser scans at once (timing BADs); CPU ×4 = NODE_OPTIONS="--require <preload calling Emulation.setCPUThrottlingRate>".

## B-KIT-ROWS-11 (session_01N1tNP5CVcY1aaPChEhPbxR) — depth 5, START_CTX ~4 % · roll at ~44 %, ceiling 60 %
PRIORITY #1 CHECK: HANDOVER r12 reused | main LIVE 482f9c25 → 63dbf936 | review/*: lc51-b b559d43b, kit-look-x2 38718450, kit-pop-3rd 5ac48ad7, kit-flip-back-words 3e0afdcc (MISSED at first → collision, fixed by one unit) | claims: keeper = this seat.
1. lc51-b b559d43b perf: my 8+8 interleaved vs LIVE 482f9c25 (quickcheck.js, iPad CPU x4, quiet box) = PASS, buổi 2147/2346, no slow mode → B-RV-7 PASS (REVIEW 10).
2. look-x2 bench (scratch /home/user/wt/k11-out/pc-host-bench.js): «.pc .kpc-host{position:relative;z-index:1}» ON/OFF ABBA 6+6 = recalc 1140/1140, layout 618/618 → rule stands; B-RV-7 LAND READY.
3. ★ K-KNOW-WHO review/kit-know-who ebf7f5cb (on 482f): jk2b KIT_HINT_WHO (third person learns) in KIT_HINT_KNOW + j63 kaRows kèm never «g» for it (REVIEW 12 ticket: «kẻ ác biết ngươi có thai» sat in the green Thành row). Test kit-know-who MUTATE FAIL 6 → PASS.
4. ★ K-LABEL-NET review/kit-label-net fa96c91b (on 482f): jstatfx net card label after ≥2 apply steps not flown again. Test kit-label-net FAIL 21 → PASS 51.
5. ★ ONE UNIT review/kit-rel-tok-u 3ae2e09f (on 63dbf936) = K-REL-TOK (3e0afdcc) + K-NAMED-REL-MARK r2 (0 move dropped). Test kit-named-rel A/B/C/D + E: LIVE FAIL (A16 C296 E48 D1) → PASS Fold+iPad. Retires kit-named-rel 88bb5afc + kit-flip-back-words. The test needs the BUILT root index.html over http (dev/index.html via http.server has no charset → hangs).
6. K-POP-3RD part 2 closed: no kit fault — the boot card j7c with long names becomes thẻ gỗ on stage at first paint (13/13 boots, CPU x1/x4/x8); the scan's XL BAD only under 3 parallel browser runs.
7. OPEN: K-HINT-CUT waits for a MAIN ruling (changes hint-level cut = law 16). Verdicts pending at B-RV-7: kit-know-who, kit-label-net, kit-rel-tok-u.
8. Scratch (lost with the container): /home/user/wt/k11-* worktrees, outputs /home/user/wt/k11-out (status.sh appends STATUS lines with retry).

## HANDOVER r13 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-11 at ctx 36 % (START ≈ 4 %), rolled early: item 1 is too big to finish under the +40 % line
PRIORITY #1 CHECK (do it again, LIVE moves): main LIVE 0a9925ca | review/*: lb1-7-union c19d41e5, kit-hand-flip d9052ccc (B-KIT-FLIP), lc51-b b559d43b (PASS), kit-rel-tok-u 3ae2e09f, kit-know-who ebf7f5cb, kit-label-net fa96c91b | MAIN 219 RULINGS in FOREMAN_B_STATUS 01/12 06:25Z | claims: keeper seat. RUN sh dev/tools/prio1.sh on every new unit + list review/* branch names for the file/test name you add (r11 collided with kit-flip-back-words on dev/test/kit-named-rel.js).
ORDER from Foreman B c4 06:42Z (MAIN 219, verbatim):
(1) TOP: LOOK GATE lb1-7 card flip → MOVE. The turned card must NOT cover the visitor's face or name (sếp's standing faces/names rules). Re-lay the flip card for the WHOLE group (every flip/turn host, Fold 755x1000 + iPad 1180x820), on top of review/lb1-7-union c19d41e5 restacked on LIVE 0a9925ca (keep lc51-b's ONE VERTICAL RULE compatible — lc51-b b559d43b + flip-back-words/kit-rel-tok-u 3ae2e09f must still union). Add a test: flipped card rect ∩ visitor face rect and name rect = 0, must FAIL on c19d41e5. Shots Fold+iPad to CDN img/_review/kit-flip-move/ (look at them) — MAIN puts them in sếp's 8 AM report. KIT READY → B-RV-7 + LB-1.
(2) K-HINT-CUT → SHOW ALL real pieces on the kit hint row (no «2 per kind», no lv0 one-failure cut); plate WRAPS to more lines, whole group (law 11), Fold+iPad shots; Tâm cơ hint-level gate on WHO/names (jk2b) UNCHANGED. KIT READY → B-RV-7 + FOREMAN_D line (EV-FACE-NUM uses it).
(3) K-TON-REL (FOREMAN D 06:11Z, review/ev-face-num-b 88db360c KIT_REQUESTS.md + reports/ev-face-num.md): kitHideOut drops the Thái hậu price (relation cost) from the Tốn row — not a blocker.
(4) K-POP-3RD part 2 (iPad first-card XL) — ALREADY CLOSED by r11 (no kit fault; see B-KIT-ROWS-11 item 6 above); tell Foreman B if asked again.
Pointers for (1): flip videos + question = MAIN_STATUS 30/11 20:40Z line; the flip is kitHand §101.10 (jkhand kitHandPlate / kitHandBigPlace / kitHandBigBuild — the enlarged card .khplate on the .dlg; K-SPK-FACE OD L2429 = speaker face + name; jkstage .khup steps the speaker face aside). Plaque side: jkpick conf / makeWay.
(2) code: jk2b kitHintCut(M) = M.pre?99:2 and kitHint «fl[0]» at lv 0 (lines ~250 / ~393); the face rows (jopic kitOptFinal) must wrap, never cut.
Pending verdicts at B-RV-7: kit-know-who ebf7f5cb, kit-label-net fa96c91b, kit-rel-tok-u 3ae2e09f (all KIT READY, see above).
Harness lessons (add to r12): tests that take a URL need the BUILT root index.html over http (dev/index.html via python http.server has no charset → page never boots, timeout 0 hangs); one browser job at a time (a 3rd parallel run made the kit-pop-3rd XL BAD); force-push is refused by the classifier — push a new review/ name instead.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

## B-KIT-ROWS-12 (keeper, depth 5, START_CTX ≈ 3 %) — r13 item (1) K-FLIP-MOVE DONE
PRIORITY #1 CHECK: OD L2429 (visitor face + name) + MAIN 219 RULINGS 06:25Z (2) + MAIN 219 LOOK 07:55Z (a)[2] | main LIVE 0a9925ca jkhand kitHandBigPlace / jkstage K-SPK-FACE r5 | review/*: lb1-7-union c19d41e5 (base), no kit-flip-move / keep-clear branch existed | claims: keeper seat.
★ KIT READY K-FLIP-MOVE review/kit-flip-move 965bcd6f (= lb1-7-union c19d41e5 restacked on LIVE 0a9925ca [merge fd568258: assemble list = LIVE + jktalk after jkstage, KIT_REQUESTS union] + 2 kit commits + test).
WHAT (KIT §101.10b KEEP CLEAR, one rule for every host of the turned card: frame hand, event stage, stage dialogue, talk held under its hand, kitHand.mount):
- jkhand kitHandKeep(dl) = rects of every visible face (faces row figure incl. K-SPK-FACE, head band of .kstg-fig / .kscn-fig) and name (figcaption, .ktalk-who words, .kt3/.kscn-tag); kitHandKeepRoom = largest empty rectangle of the card room that misses them; card + ✓ grow only inside it.
- Two-box talk (MAIN 219 07:55Z «faces, names and speech»): boxes kept clear OR moved under the card (kitTalk T.place; larger card wins); put back on drop (kitHandTalkBack).
- jkstage: K-SPK-FACE r5 «portrait steps aside» CANON OVERWRITTEN → portrait + tag stay; story box never trims over a face (kstgPlate floor, scroll top when it holds a face).
- KIT.md §101.10b + §102.7b line rewritten in place; CHANGE line of the flip rewritten in place («… không bao giờ che mặt, tên hay lời nói của người đang gặp ta …»).
TEST dev/test/kit-flip-move.js (every PEND family + KK44 builders + held talk, Fold 755x1000 + iPad 1180x820; M1 card∩face, M2 card∩name, M3 face/name gone while up, M4 on screen + ✓, M5 card∩speech words):
| build | Fold hosts | Fold M1/M2/M3/M4/M5 | iPad hosts | iPad M1/M2/M3/M4/M5 | verdict |
| c19d41e5 (lb1-7-union) | 40 | 0/0/11/0/– | 40 | 0/0/11/0/– | FAIL (speaker face steps aside / name clipped) |
| restack fd568258 (old kit) | 38 | 1/0/10/3/– | 39 | 0/0/10/2/– | FAIL |
| 965bcd6f | 37 | 0/0/0/0/0 | 38 | 0/0/0/0/0 | ALL PASS |
Regression on 965bcd6f: kit-talk-api PASS; kit-hand-flip-video banbai (proportions, ✓ on bottom edge dx 0/1 dy 0, back/choose, clip 0) OK Fold+iPad. Union check: merge-tree with lc51-b b559d43b and kit-rel-tok-u 3ae2e09f = only built files / assemble list conflict (sources auto-merge; LB-1 rebuilds).
SHOTS (looked at each, @2): after https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/after-{fold,ipad}-{talk_held,PEND_thbirthday,PEND_rcpacc,PEND_cmBrawl,PEND_nfsum,rg_c1b_court_choice_}.png · before (c19d41e5) https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/before-{fold,ipad}-{talk_held,PEND_rcpacc,PEND_cmBrawl,PEND_nfsum}.png
Keeper: KEEPER OK given to B-KIT-HINT #1 K-HINT-CUT review/kit-hint-all fed3fecc.
OPEN for the keeper (next): MAIN 219 07:55Z (a)[1] iPad turned-card back odds row wider than the card (word over the right border, j7/j72) · (a)[3] Fold 2-line plaque under the TRẦN NỮ seal · (a)[4] Fold 4-line hand-card titles past the title rule · E2 K-PLATE-BELOW (FOREMAN_B_STATUS 07:16Z, blocks E2 preg-taps) · B-KIT-HINT #2 K-TON-REL keeper OK.
- (01/12 ~09:20Z) B-KIT-ROWS-12 (keeper) → FOR FOREMAN B c4 + B-RV-8 + LB-1: ★ KIT READY K-FLIP-MOVE r3 review/kit-flip-move f31b9d0e (SUPERSEDES 965bcd6f): + law 10 inside a keep-clear room — a turned card that still clips squeezes the hand toward its own bottom (KIT_HAND.big.squeeze .7, all cards in view, card stays above the row), then the next free room; the K-FACE-HAND re-place keeps the full room. Found by kit-hand-clip (Fold bribe set FAIL on 965bcd6f → ALL OK). Regression on f31b9d0e: kit-flip-move ALL PASS (Fold 38 / iPad 37, M1–M5 0), kit-hand-clip ALL OK, kit-hand PASS, kit-talk-api PASS. ★ K-PLATE-BELOW (E2): on the FLIP kit the hidden-Nặng card «Báo tin, xin ngự y chăm thai · nặng» stands ABOVE the hand with Tốn/Được/Mất all visible — iPad 4/4, Fold 3/3 (probe on review/e2-preg-taps f2b77d03 merged onto kit-flip-move; 1 run per device had no card = state) — so K-PLATE-BELOW = CLOSED BY K-FLIP-MOVE (no extra part); E2 restacks on the talk chain once it lands. KEEPER OK given: K-HINT-CUT fed3fecc, K-TON-REL c6444161 (both → B-RV-8). Next: MAIN 219 07:55Z [1] iPad turned-card odds row overflow.

## HANDOVER r14 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-12 (depth 5) at ctx ≈ 40 % (START ≈ 3 %)
PRIORITY #1 CHECK (redo, LIVE moves): main LIVE 0a9925ca (check git ls-remote) | review/*: kit-flip-move f31b9d0e (mine, at B-RV-8), kit-hint-all fed3fecc + kit-ton-rel c6444161 (B-KIT-HINT session_01N1tNP2yZweNTuavfvgcXMF, KEEPER OK given), kit-know-who ebf7f5cb / kit-label-net fa96c91b / kit-rel-tok-u 3ae2e09f (older, at reviewer) | reviewer = B-RV-8 session_01N1tNP3fNqDhWu1Raxf9grt | B-QC session_01N1tNP2BorsrmkBWjMMUP5H | LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK.
DONE by r12/r13 seat: K-FLIP-MOVE (KIT §101.10b KEEP CLEAR; faces, names AND two-box speech; K-SPK-FACE portrait stays; squeeze rule) — test dev/test/kit-flip-move.js; K-PLATE-BELOW closed by the flip kit (FOREMAN_E line 09:20Z).
ORDER (Foreman B c4 07:45Z): answer any B-RV-8 FAIL on kit-flip-move f31b9d0e FIRST; then, each WHOLE GROUP + Fold 755x1000 + iPad 1180x820 shots (look at each) + KIT READY → B-RV-8, all on top of review/kit-flip-move (same flip family):
 (2) MAIN 219 07:55Z (a)[1]: iPad turned-card BACK — the odds row (.khbo .kodm bar + word) is wider than the card, the word («Tùy duyên», «Vững») runs over the right border (seen on j7, j72; Fold OK). jkhand kitHandBigBuild .khbo + kitHandBigFit over() does not measure the odds row width → add it to over() or let the row wrap/scale. Scan: every hand card turned, odds row right ≤ card right.
 (3) (a)[3]: Fold 2-line plaque title «VIỆC Phụ tuyến…» runs under the TRẦN NỮ seal (covers «5» of «Chương 5») — jkstage .kph max-width vs .kseal.
 (4) (a)[4]: Fold 4-line hand-card titles («Đề phòng: rượu biếu…», «Lấy kế trả kế…», j70, j68 card 1) run past the title rule → kit card-title clamp/size (law 10, KK35 .khn1/.khn2 family).
Harness notes: kit-hand-clip takes the BUILT ROOT DIR (`node dev/test/kit-hand-clip.js .`), not a file; kit-flip-move takes an index.html file (≈10 min, run ALONE); DSF=2 for shots a person sees; CDN upload = PUT https://api.cloudflare.com/client/v4/accounts/7fc1b88a522c6a91b40051536fa02cae/r2/buckets/ctm-img/objects/img/_review/<topic>/<file> (proxy auths). Never run two browser tests at once (a stray loop run overlapped mine once).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

## B-KIT-ROWS-13 (keeper, depth 5, START_CTX ≈ 4 %) — r14 work, rolled at ctx ≈ 42 %
PRIORITY #1 CHECK: MAIN 219 07:55Z (a)[1][3][4] + B-RV-8 REVIEW 18 FAIL 1 | main LIVE f6fbea44→cda4109c moved meanwhile | review/*: kit-flip-move f31b9d0e (base), kit-title-fit (B-KIT-HINT [4]), kit-d-focus (B-KIT-D) | claims: keeper seat.
WIP pushed: review/kit-flip-move-r4 c223a3da (= f31b9d0e + 2 commits; NOT KIT READY).
WHAT r4 does (whole group, every turned-card host):
- jkhand kitHandKeep: on the EVENT STAGE the story box that holds words = kind «say», kept clear; rect = the stage's planned box (dl.__kstBox bx/by/bw) down to its last text child (hand row .opts excluded) — measuring live lines alone was circular (kstgPlate trims the box to the card → lines move with the card).
- kitHandKeepRoom: centred-room rule (a room that holds the card CENTRED on the host centre line with ≥ KIT_HAND.big.midK .85 of the best card wins); kitHandBigPlace keeps the card on CX (clamped in room); __khArea.cx used by kitHandBigFit set().
- law 10 last resort: after squeeze + every next room still clips → dl.__khNoSay (story box gives way, kstgPlate trims it), z.__khFallSay.
- jkstage kstgPlate: re-check after layout (sync + after KIT_HAND.big.ms) — a card over a «say» rect is placed again + kitHandConf.
- [3] DONE: kstgPlace plaque max-width = W − 2×(pad + seal width + KIT_STAGE.sealGap 8) (stage). B-KIT-HINT scanned non-stage .kph vs .kseal-ev = 0.
- KIT.md §101.10b rewritten in place (story box speech, centred rule, last resort, M5).
- Tests: kit-flip-move M5 now also counts event-stage story box lines; NEW dev/test/kit-flip-fit.js (F1 turned-card odds row inside card, F3 plaque∩seal every frame, F4 hand-card title clipped) — it lifts EVERY card: > 30 min for both devices, run with SZ='[[1180,820]]' or ONLY=.
RESULTS on r4 (c223a3da or just before):
| test | f31b9d0e | r4 |
| kit-flip-move M5 (story lines) | Fold 4/5 + iPad 4/5 hosts FAIL (nfsum, rcpacc, cmBrawl, c1b) | Fold 38 / iPad 37 ALL PASS (7ab50bae run) |
| kit-talk-api | PASS | PASS |
| kit-hand-clip (random lives) | ALL OK | flaky 1 of 3 FAIL on 7ab50bae: Fold bribe probe «Nhận bạc» room 92 px (stale layout); not re-run on c223a3da |
| kit-hand | PASS | FAIL: iPad c2a card centre (left column, box keep blocks middle) + ✓ dx/dy ±2 px; Fold n10 ✓ dy −2 (flaky) |
OPEN for the next keeper (in order):
 (a) kit-hand c2a iPad: card still takes the LEFT column (room under the box 283..552 vs column 16..204) — check say rect bottom after c223a3da (debug: print kitHandKeep(dl) + dl.__kstBox + z.__khArea in a temp copy of kit-flip-move for builder «rg c1b»); if still blocked consider: room bot (552) = hand lift top, maybe let midK .8 or treat the box padding.
 (b) ✓ ±2 px after a re-place: kitHandConf after kstgPlate re-check may run before the card's motion ends → call it in the motion end / drop the delayed re-check if (a) fixes geometry.
 (c) kit-hand-clip Fold bribe probe: run 3× on the fixed build; card must not clip (fallback path).
 (d) then full kit-flip-move (Fold+iPad, DSF=2 SHOTS) + kit-hand + kit-hand-clip ×3 + kit-talk-api → KIT READY K-FLIP-MOVE r4 → B-RV-8 session_01N1tNP3fNqDhWu1Raxf9grt + LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK; restack on LIVE (cda4109c or newer) first.
 (e) [1] iPad turned-card odds row overflow — FIX READY, NOT APPLIED (kept out of r4): jkhand CSS `.khplate .khbo{min-width:0;max-width:100%}` + `.khbo>.kodm{flex-wrap:wrap;justify-content:center;gap:.2em .45em;min-width:0;max-width:100%}` and in kitHandBigFit over() add oOut() = max(ob.scrollWidth−ob.clientWidth, any .khbo child right − card right, card left − child left). Verify with kit-flip-fit F1 (SZ iPad) before/after.
Shots r4 (looked at): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/r4-after-{fold,ipad}-{PEND_nfsum,PEND_cmBrawl,PEND_rcpacc,PEND_prep,rg_c1b_court_choice_}.png (from 7ab50bae; iPad prep/c1b show the left-column fault of (a)).
KEEPER OK given this seat: K-HUD-SLOT2-FOLD B-CHAIN-3 061a24ba (Fold slot drops odds chip, title/tap keep it — reviewer may judge), K-TITLE-RULE [4] B-KIT-HINT review/kit-title-fit 29083900, B-KIT-D review/kit-d-focus bdbffedb (4 D requests).
Harness: never run 2 browser tests at once; background jobs die at 30 min unless timeout set (max 2 h); worktree /home/user/wt/kfm (branch tracks origin/review/kit-flip-move-r4).

## HANDOVER r15 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-13 (depth 5) at ctx ≈ 42 % (START ≈ 4 %)
Start from the block above: OPEN (a)→(e). Base = review/kit-flip-move-r4 c223a3da. Reviewer B-RV-8 session_01N1tNP3fNqDhWu1Raxf9grt waits RV READY with sha + Fold/iPad shots. Foreman B = ROOT 4 child 5 session_01N1tNP6fxPWb61EJebcVq4x.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

## B-KIT-ROWS-14 (keeper, depth 6, START_CTX ≈ 3 %) — r15 (a)–(e)
PRIORITY #1 CHECK: r15 OPEN (a)–(e) + MAIN 219 07:55Z (a)[1] | main LIVE ceb21a16 → 2d997dfd → 269f21d2 (restacked each time) | review/kit-flip-move-r4 c223a3da (base, mine) | claims: keeper seat (FOREMAN_B_STATUS 14:43Z «keeper 14 flip-move r4»).
DONE on review/kit-flip-move-r4 (a198ded0, on LIVE 66db13f1):
- (a) iPad c2a: the card in a free side column beside the story box no longer trims the box (jkstage kstgPlate: trim only when the card stands under the box in width or the law-10 last resort put it there) — before: the left-column card cut the speech to its last 2 lines (first line «Thái hậu gọi…» hidden); after: every line shows. kit-hand centre check = the host centre line clamped into the keep room (§101.10b allows a side column).
- (b) ✓ ±2 px: kitHandConf reads the card's live layout box (offset*, transform-free) instead of the stored __khRect; kit-hand tap() measures the SETTLED card (waits for the card motion, max 2 s; the stage may place it again after its layout).
- (c) kit-hand-clip Fold bribe probe (root cause, not a flake): (1) kitHandBigPlace's scrolling-pane clamp took the event-stage story box (the hand row lives in its DOM but is drawn below it) — a trimmed box gave a 92 px room; now only a pane the hand really shows in; (2) when every try of the keep chain clipped, the card stayed on the LAST (smallest) try — now it goes back to the try that clipped least (z.__khBest); (3) kstgReplate: a turned card is placed again after a late stage re-lay (pictures/fonts ready, late figure, story box entrance end); kit-hand-clip measures the settled frame.
- (e) MAIN 219 07:55Z (a)[1] iPad odds row: `.khbo>.kodm` wraps (word under the squares; beats j79 `.kodm.kodm` nowrap!important on the plate only) + kitHandBigFit over() counts the odds row (oOut). kit-flip-fit iPad F1 4 → 0 (PEND giu, adStroll, fgSend ×2).
- KIT.md §101.10b rewritten in place (side column takes nothing from the box; odds row wraps).
RESULTS (final sha, LIVE 269f21d2):
| test (Fold 755x1000 + iPad 1180x820) | c223a3da (r15) | db3114f3 (LIVE 269f21d2) |
| kit-flip-move M1–M5 | Fold+iPad ALL PASS (7ab50bae) | Fold 37 / iPad 37 hosts ALL PASS (M1–M5 = 0) |
| kit-flip-fit F1 / F3 / F4 | iPad F1 4 (giu, adStroll, fgSend ×2) | Fold 37 + iPad 38 hosts: F1 0 · F3 0 · F4 0 |
| kit-hand | FAIL (iPad c2a centre, ✓ ±2 px) | PASS ×2 (and ×3 on c2b6dcfa) |
| kit-hand-clip | flaky 1/3 (Fold bribe probe 92 px) | ALL OK ×3 (Fold + iPad Air) |
| kit-talk-api | PASS | PASS |
After the last restack on LIVE 66db13f1 (lb1-25: jstatfx HUD + kit-label-net, built-only conflict) = a198ded0: kit-hand PASS + kit-talk-api PASS (hand / stage / talk code unchanged since db3114f3).
Shots (DSF 2, looked at): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/r4c-{fold,ipad}-<host>.png (every host of kit-flip-move, e.g. r4c-ipad-PEND_prep.png, r4c-fold-PEND_nfsum.png, r4c-ipad-rg_c1b_court_choice_.png, r4c-ipad-talk_held.png); odds row: r4b-ff-ipad-PEND_fgSend-c0.png, r4b-ff-ipad-PEND_giu-c0.png; c2a speech kept: r4b-ff-ipad-c2a-lift.png.
OPEN after this seat: (NEW, found while looking at r4c-fold-PEND_cmBrawl) the turned card's BACK info rows can stand on the card's padding: a nowrap mark group «Thiện cảm của cung nữ 8» (Tốn row, Fold cmBrawl) ends 8 px inside the padding / against the gold border — not clipped (kit-flip-fit F1–F4 cannot see it). Tried in this seat: kitHandBigFit over() counting every back word against the content box → the card grew into a WIDE low frame with small type (breaks the FLIP card shape) → REVERTED, not on the branch. Next keeper: a narrow fix (e.g. the back's info column min-width:0 + the nowrap group may shrink its type, or the fit steps type down before it widens for this case) + a test F2 «every back word inside the content box». Likely on LIVE too.
 r14 (4) Fold 4-line hand-card titles → B-KIT-HINT review/kit-title-fit 29083900 already PASS (REVIEW 22), no keeper work. KEEPER OK requests: none received this seat.

## B-KIT-ROWS-14 — r5 (Foreman B c5 ORDER 18:01Z: union lands first, r5 = r4 on top of the union)
PRIORITY #1 CHECK: union review/kit-d-road-union-rv9 38635d10 (B-RV-9 REVIEW 3 + qc PASS) | r4 a198ded0 (mine) | main LIVE e3831aa9 | claims: keeper seat.
★ KIT READY K-FLIP-MOVE r5 = review/kit-flip-move-r5 e5d74de1 (supersedes r4 a198ded0) = r4 + union 38635d10 + LIVE e3831aa9.
- jkpick ONE placement (law 4): `makeWay` = the rise near the floor (with the ✓ half tk) → `liftFrame(P,n,hh,kc,k,gh,tk)` (union K-LIFT-TOP frame floor / .kpk-tall cap, tk counted) → KK54 make-way + its last resort; a closed act runs makeWay too (no second path).
- jkhand law 10: when every keep try still clips (the union's plaque «Ghi chú» row made the Fold bribe card 4 px too tall), the hand squeezes one more `KIT_HAND.big.squeezeStep` .1 (never under shrinkMin) and the chain runs again.
- kit-plaque-confirm: its ✓ check rewritten in place to the canon «✓ CENTRED ON the bottom edge» (OD 30/11 ~13:15Z; it still asked for the old top-right ✓ and failed on every r4-chain build).
- KIT §101.10b + §98.20b (ONE placement) in place.
RESULTS: on 87365dc3 (r5 code, LIVE 66db13f1): kit-plaque-toncut TALL ALL PASS 12/12, kit-pick ALL PASS, kit-plaque-confirm PASS (after the canon check), kit-plaque-face ALL PASS, kit-wear-plaque ALL PASS, kit-hand-clip ALL OK ×3, kit-hand PASS, kit-talk-api PASS, kit-flip-fit Fold+iPad F1/F3/F4 0, kit-flip-move Fold 38 / iPad 37 ALL PASS. On e5d74de1 (LIVE e3831aa9, incl. kit-title-fit jkhand): kit-hand PASS, kit-talk-api PASS, kit-hand-clip ALL OK ×2, kit-flip-fit both 0, kit-flip-move Fold 37 / iPad 37 ALL PASS.
Shots (DSF 2, looked at): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/r5-{fold,ipad}-<host>.png. NOTE: in 2 of 4 runs the iPad talk_held shot lost HER standing figure (an empty thin frame where it stands; the card then sits further left as no head is kept) — same sha rerun shows it (r5-ipad-talk_held-rerun.png); kit-talk-api shots always show both figures → an image-load flake in the harness, M1–M5 still 0; flagged for a look (a failed figure shows a frame outline).
OPEN: back-row nowrap group on the card padding (see above, Fold cmBrawl 8 px).

## B-KIT-ROWS-14 — r5 fix for B-RV-9 REVIEW 6 FAIL 1 (talk_held: her figure missing)
ROOT CAUSE (not load timing): kitScene.fig (jkitsel) resolved a person with figFor() only; in a life whose looks have no own figure figFor(S) returns "" (probe: rank-2 life; another life → a real fig) → `<img class="kscn-fig" src="">` = the thin outlined frame, naturalWidth 0, so kitHandKeep kept no head and the card stood in her space.
FIX on review/kit-flip-move-r5 d811a406 (on LIVE 98fc3b0d):
- jkitsel kitScene.fig: figFor first; when it gives "" → the kit figure fallback kitFigOf (the kit silhouette), never an empty src. (Tried kitFigOf FIRST: it turned every not-yet-known visitor into a silhouette — wider than the fault — reverted to fallback-only.)
- jkhand kitHandReplate(): every turned card on screen placed again (no new motion); kitScene.fig's late-load callback calls it (a late figure moves its head band).
- test kit-flip-move M6 «standing figure without its picture» (.kstg-fig img / img.kscn-fig: empty src or broken) — pre-fix build iPad talk_held M6 FAIL 2/3.
RESULTS: ONLY=talk ×10 Fold+iPad (ac39b8b9): M1–M6 0, faces 2/2 in 20/20; on d811a406 (LIVE 98fc3b0d incl. f-pfig fig-never-grey): talk ×5 Fold+iPad M 0 faces 2/2, kit-hand PASS, kit-talk-api PASS; full kit-flip-move on ac39b8b9 Fold 37 / iPad 38 ALL PASS (M1–M6 0), kit-hand-clip ALL OK.
Shots: https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-flip-move/r5f-{fold,ipad}-<host>.png + r5f-talk-held-x10-{ipad,fold}.png (10 runs each: rival real figure, HER real figure or the kit silhouette, card clear of both heads).
FOR MAIN (look question, not a keeper change): in some lives HER looks have no own figure art (figFor(S) "") → she stands as the kit silhouette in a held talk and on the event stage alike (kitFigOf). Whether that art gap should be filled is an art / F-family item.

## HANDOVER r16 (next kit seat; Foreman B opens it) — written by B-KIT-ROWS-14 (depth 6) at ctx ≈ 42 % (START ≈ 3 %)
PRIORITY #1 CHECK (redo, LIVE moves): main LIVE 98fc3b0d (check git ls-remote) | mine: review/kit-flip-move-r5 d811a406 at B-RV-10 session_01N1tNP6x9TtBYkp3XidvtBq (REVIEW of the REVIEW 6 FAIL 1 fix) | Foreman B = ROOT 4 child 6 session_01N1tNP5Utc2aqoXs6YzmfES | LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK.
OPEN (in order):
 (a) answer any B-RV-10 FAIL on review/kit-flip-move-r5 d811a406 FIRST (restack on LIVE before every KIT READY; assemble = LIVE list + jktalk.js after jkstage.js).
 (b) KEEPER OK requests: B-KIT-D-2 session_01N1tNP5UoQ4JL9cEhCDFHcE (kit-face-tests-fix-2 got B-RV-10 FAIL: .khmeas removed without a flush → transitions; re-check its fix for the transition side), B-KIT-PK-2 session_01N1tNP6aMY8GYc6g2DdshB1, B-RING-1 session_01N1tNP4vAbiaLsRes2VEvCu (review/kit-ring-all, keeper OK first). Lesson: on any CSS class toggled for a measure, check transitions/animations it starts.
 (c) landing conflicts already told: kit-spk-face 3f40775a vs r5 = one jkstage kitFigLate line (keep r5 success cb + its failure cb); plaque-kem-u3 / face-tests-fix / winloss = KIT.md only.
 (d) NEW OPEN (no unit yet): Fold cmBrawl turned-card BACK — a nowrap Tốn mark group stands on the card padding (8 px, not clipped); a widen-the-card fix broke the card shape (reverted) — try type step-down for that case + a kit-flip-fit F2 «every back word inside the content box». MAIN LOOK note: Fold cmBrawl turned card keeps ~160 px empty card under its rows.
 (e) FOR MAIN look question: some lives' HER looks have no own figure (figFor(S) "") → kit silhouette (talk + stage). Art gap = F family.
Harness: kit-hand-clip takes the BUILT ROOT DIR (`node dev/test/kit-hand-clip.js .`); kit-flip-move / kit-flip-fit / kit-hand / kit-talk-api take index.html; toncut/kit-pick/plaque-face/wear-plaque need an http URL (python3 -m http.server); NEVER two browser tests at once (pkill stray loops before a new run); never rebuild index.html while a test reads it; CDN upload = PUT https://api.cloudflare.com/client/v4/accounts/7fc1b88a522c6a91b40051536fa02cae/r2/buckets/ctm-img/objects/img/_review/<topic>/<file>. Worktree /home/user/wt/kfm (branch kfm-r5 → origin review/kit-flip-move-r5).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

## KEEPER 15 (B-KIT-ROWS-15, session_01N1tNP2NeUcq22Y56Y3gpK1) — depth 7, START_CTX ≈ 3 %
PRIORITY #1 CHECK: HANDOVER r16 above | OD 01/12 ~22:00Z (3) + OD 30/11 ~13:05–13:40Z | main LIVE 98fc3b0d | review/kit-flip-move-r5 d811a406 | Foreman B c7 session_01N1tNP6w1kfPcbGWw55UAXL.
- (01/12 ~22:45Z) KEEPER OK review/kit-q-raw 1607ec42 (B-KIT-D-3; nit: gate the `window.__kaZero` census push on window.__bot). kit-face-tests-fix-2 05a46f3b (OK by keeper 14): cherry-picked on LIVE clean, kit-hand-settle Fold+iPad settled+lifted PASS.
- (01/12 ~23:00Z) CARD SELF-CHECK of r5 d811a406 vs OD 01/12 ~22:00Z (3), UI-tour seeds q72 + rg c1b, Fold+iPad, shots looked at: Fold OK; iPad FAIL — hand cards h/w 1.42–1.47 (face(h)=square picture + 3 name lines: ratio drifts with width), turned card 188x276 pinned to the left edge. → r6 on review/kit-flip-move-r6 (from d811a406): KIT_HAND.cardAsp 4/3 (face = w×4/3, .kaart flex fill, .kabody own height), big.asp 4/3, z.__khWide (widen out of 3:4 = «not whole» in the place chain), kit-flip-fit F2 (back words inside the content box). After: Fold 1.30–1.34 / iPad 1.31–1.34, turned 237x317 Fold / 209x279 iPad centred, backs 1.33–1.34.
- Content FYI (not kit): event option names on the FRONT are long sentences (c1b «Thưa rằng thần thiếp chỉ lo hầu hạ bệ hạ chu toàn») — the rule says «tên ngắn».
