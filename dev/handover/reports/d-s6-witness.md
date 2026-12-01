# D-S6 — FOR FOREMAN D — review/d-s6-witness 2f1eb1b7 (base review/ev-face-svt-r3-rv35 de5d60e6) — SẴN SÀNG KIỂM

PRIORITY #1 CHECK: OD L2677 (choice faces: Tốn exact for sure costs, Được / Mất marks only) | main 3edaeb16 jcover covWitOpts / covHint (witness nhẹ / nặng sure deed Đức in «kèm» / «nhưng») | review/* review/ev-face-svt-r3-rv35 de5d60e6 (base; covDeedN / covDeedSee / covDeedX one source, reused) — S6 noted open in RV-D-35, EV-FACE-SVT-FIX, -FIX-2, «RV-D-35 delta 2» | claims none on S6.
KIT CHECK: reuses the kit option field `ton` (§13.16, display only), the row line «tốn:» part read by optLine / kitParse / kaRows (Tốn exact, Kèm marks via markTxt), jone ONE.face (door face reads the row line), covDeedSee (jcover); no kit part added or changed. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **branch PASS = LIVE PASS**.

## What changed (faces only; law 16: no mechanic change)
- covWitDo (jcover) writes the deed of nhẹ «wthreat» and nặng «wkill» on EVERY try (before / regardless of the roll; nặng with COV.force on failure) → the deed hook's Đức is SURE at the pick. vừa «wbribe» writes it only when she accepts → an outcome.
- **covWitOpts row line**: nhẹ / nặng now start «tốn: Đức −n · thành: …» (covDeedT, clamped at her Đức = the real ducAdd take); the trailing «· kèm: Đức …» is gone.
- **Door card** (PEND.door «wit» wrapper): new `covWitTon(x)` (= covDeedSee of the tier's deed) merged into the row's kit field `ton` → the card's Tốn row shows «2 khắc · Sức 10 · Đức 2» / «2 khắc · Đức 8». **covHint** no longer adds «nhưng Đức −−» for nhẹ / nặng (it would read as a Kèm mark).
- **Person-card door face** (jone ONE.face) reads the row line → Tốn «Nhẹ Đe dọa bịt miệng: 2 khắc, Sức 10, Đức 2 · … · Nặng Thủ tiêu nhân chứng: 2 khắc, Đức 8»; the «mất Đức −−» Ghi chú piece is gone. No code change there.
- vừa unchanged: «Kèm Bạc −−, Đức −−» under Thành (paid only on acceptance; Bại = no bạc lost).

## Before / after (law 11; scan `python3 dev/tools/wit-face-scan.py` = every deedAdd of wthreat / wbribe / wkill + every face / caller)
| site | deed | sure? | LIVE 3edaeb16 / base de5d60e6 face | branch face | real Đức (tap) |
|---|---|---|---|---|---|
| covWitOpts nhẹ row line (talkOpts wrapper) | wthreat uh | sure | «… · kèm: Đức −2» → Kèm mark | «tốn: Đức −2 · …» → Tốn «Đức 2» | −2 win and lose |
| covWitOpts nặng row line | wkill mh | sure | «… · kèm: Đức −8» → Kèm mark | «tốn: Đức −8 · …» → Tốn «Đức 8» | −8 win and lose |
| covWitOpts vừa row line | wbribe mc | outcome | Kèm (under Thành) Bạc −−, Đức −− | same | −2 on accept, 0 on refusal |
| Door card nhẹ (PEND.door + covHint) | wthreat | sure | Tốn 2 khắc·Sức 10 · Kèm Đức −− | Tốn 2 khắc·Sức 10·Đức 2, no Kèm | −2 |
| Door card nặng | wkill | sure | Tốn 2 khắc · Kèm Đức −−− | Tốn 2 khắc·Đức 8, no Kèm | −8 |
| Door card vừa | wbribe | outcome | Kèm Bạc −−, Đức −− | same | −2 / 0 |
| Person-card door face (ONE.face) | all 3 | — | Tốn without Đức; Ghi chú «mất Đức −−» | Tốn «…, Đức 2» / «…, Đức 8»; vừa «Bạc 50 khi thành» + its mark | as above |
| Clamp Đức 1 / Đức 0 (all 3 surfaces) | — | — | Đức −2 / −8 shown at Đức 1, piece at 0 (marks) | Tốn «Đức 1» at Đức 1, no piece at 0 | −1 / 0 |
| NPC side covNpcTurn → covWitDo (law 1) | same 3 | same | no face (NPC picks by nết) | no face — same code, same take | same |
| Her as witness RCVK.witBribe | none on her | — | «Nhận bạc, im lặng» / «Từ chối» (no deed on her) | unchanged | 0 |

## Gates (built offline, CTM_IMG_BASE=""; index.html / sw.js / assets.json NOT committed)
- **deed-duc-face R15 extended** (16 rows: nhẹ / nặng / vừa × Đức 60 / 1 / 0 × win / lose; row line tốn = DRAWN Tốn (optLine → kit rows) = door-card `ton` = real take, no Đức mark on hint / card hint / drawn rows for nhẹ / nặng; vừa: Tốn 0, mark in Kèm, win Δ = covDeedSee, lose 0). **Branch: Fold 4/4 + iPad 4/4 runs, R15 all ok;** one Fold run had 1 FAIL in **R14** «đem chuyện đi kể» (the told one holds chứng cứ +0, random; not S6, untouched code — flake note for the foreman), the other 7 runs PASS. **LIVE 3edaeb16 FAIL 45** (R15 14), **base de5d60e6 FAIL 8** (= exactly the 8 nhẹ / nặng rows at Đức 60 / 1).
- Own mutations (Fold): M1 card `ton` dropped → FAIL 4 · M2 nhẹ Đức back to «kèm» → FAIL 4 · M3 card ton not clamped (covDeedN) → FAIL 4.
- rcv-sab-face PASS · tell-face PASS · scheme-bac-face PASS · tat-duc-face Fold + iPad PASS · one-core-guard PASS (fails 0) · oldsave-r1 (LIVE 3edaeb16 build as old) **16 / 16** · kit-std-scan REPORT_ONLY PASS = LIVE · **0 file deletions** (3 files: jcover.js, deed-duc-face.js, new dev/tools/wit-face-scan.py).

## Real taps — said plainly
- Fold 755x1000 and iPad 1180x820, Playwright hasTouch, offline (no CDN art: portraits empty — expected). Staged a housemate witness (S.wsee), opened her person card (popIdx), Mưu kế tab, door face read.
- **The door button tap is a JS click, not a finger tap**: offline the person-card Mưu kế list draws its act buttons 20x15 px (empty list on screen) — **same on the LIVE 3edaeb16 build**, so it is an offline-art layout state, not this branch; a touchscreen tap on it opened nothing. Every later step is a finger tap.
- Card read, then a finger tap on the tier row (it runs at once, KEEP door): **Fold nhẹ: card Tốn «2 khắc · Sức 10 · Đức 2», Đức 60 → 58 (−2)** · **iPad nặng: card Tốn «2 khắc · Đức 8», Đức 60 → 52 (−8)**. Card Tốn = real take on both. LIVE iPad card read for the table: nhẹ «Kèm Đức −−», nặng «Kèm Đức −−−», Tốn without Đức.
- Shots: scratch only (/home/user/wt/ds6-scratch, not uploaded).

## Laws touched
1 (her + NPC: one covWitDo road; NPC has no face), 3 (sure cost before the tap, exact), 4 (one number covDeedN / covDeedSee), 7 (marks for outcomes, exact numbers only in Tốn), 9 (kit ton field + kit rows; nothing new), 11 (scan + table), 16 (faces only; real take unchanged).

## Seen, not changed (for the foreman)
- R14 «đem chuyện đi kể» flake in deed-duc-face (1 of 8 runs, told one +0 chứng cứ).
- Offline person-card Mưu kế list buttons at 20x15 px on LIVE too (offline only? not checked online — no CDN here).
