# F-RV15 — review of F-LAW1-ROLLS (review/f-law1-rolls 20a8855b) → review/f-law1-rolls-rv
reviewer F-RV15 · FOREMAN F c5 (session_01UV1SziczcU5ExAMSnxjCuk) · 12/02/2026 · START_CTX ~4 %, at this review ~30 %
PRIORITY #1 CHECK: OD law 1 TWO-WAY (OD:L33, L1534), OD:L91/L107 | base review/f-odb-sweep-rv 36e739e3 (not yet on LIVE) | review/f-law1-rolls 20a8855b | claims F-LAW1-ROLLS-2 (session_01UV1SzjhhQTXUp1RAL6rxLf).
KIT CHECK: no UI part made or changed. The «Hủy dung» header chip and the j70scar card reuse the existing kit (fcond chip / ch70 kitRows).

## VERDICT: PASS — sha in FOREMAN_F_STATUS (review/f-law1-rolls-rv = 20a8855b + LIVE b11f392e, a clean merge of a test-only LIVE change). Lands after f-odb-sweep-rv (it contains it).

## Law 1 — one rule per roll (read line by line)
- j70 heal70: the doctor step reads p.doctor for everyone (her S.doctor = p.doctor when p = S; NPC v.doctor is set by agent act cx2:doctor, jagacts2:96). Y thuật ≥ yCareT gives a step to everyone. The NPC's free weekly roll is gone: the NPC now takes her «Sang Thái y viện xin thuốc» road at the same Sức price (−BAL.fcond.xinSuc + BAL.eff.j70.sucC), and s.tr = BAL.fcond.trW (4, jfcond) as on her card (j70:600). Only while no treatment runs. ✔
- j70 her «Mời thái y chữa trị»: s.tr and the text both read BAL.fcond.trW (= 4, same as before). ✔
- jface pzWeek: the NPC's free weekly cure and passive Y thuật −1 tuần are gone. The NPC takes her «Mời thái y bắt mạch» (bạc FXF.docMed) or «Sang Thái y viện xin thuốc giải» (Sức BAL.fcond.xinSuc) road once (z.dx, −BAL.fcond.pzW), the same effect as her card (jface:136/138). ✔
- j54: h54ThuFx is now ONE function for her card and the NPC gift (fee BAL.bacFee.h54Thu, once a month k.hL). Plead fee = BAL.bacFee.h54Noi. Sad-match odds = her key odO_2. NPC «tự dạy con» = her gate (Sức ≥ BAL.sucNeed.kid, −BAL.btn.h54Day.suc, k.hTt once a month). ✔
- j28 SOC.test.run: confirmed dead (jtwoway maps «test» to twDo, BAL.tw.g.test). The body now reads one key and rlOk_2 is dropped. jtsb tsbHeal: dead while window.scarOf exists (jtsb:43). ✔
- The worker's seeded her-vs-NPC table re-run (dev/test/f-law1-rolls.js): same numbers as the report; the her card's «còn N tuần» equals the real tuần in all 6 cases.
- LIST FOR MAIN (4 items) and «already one rule» stay lists; nothing built. ✔

## Law 4 / 3 / 6
- No new typed number. Pre-existing typed numbers carried into the shared code, advisory only: h54ThuFx Mẫu tử +8 / joy +3 (moved from her card unchanged); FXF.docNpcHeal / docMed sit in the FXF const table of jface, not in BAL.
- Law 3: scarOf «còn N tuần» now = the real weeks (scarWk70). Before it showed 8 tuần while 4 was real.
- Law 6: the NPC really pays (ap bạc / Sức) where it was free; no item is involved.

## Economy — no NPC death spiral (own seeded harness, outside git; 48 months, Math.random/Date/crypto frozen)
| build | lives | NPCs alive at month 48 | mean Sức | NPCs Sức ≤ 10 | mean bạc | NPC bạc < 0 | exceptions |
|---|---|---|---|---|---|---|---|
| base 36e739e3 | 24 | 211 / 240 | 56.5 | 23 | 2953 | 0 | 0 |
| branch 20a8855b | 24 | 205 / 240 | 56.0 | 26 | 3048 | 0 | 0 |
Per life the alive count moves ±1–3 in BOTH directions once the random stream changes (e.g. 9→6 and 7→9, 10→7 and 8→10). A paired sum of −6 against a spread of ~±9 is noise; no Sức or bạc slide. No end-of-run scar or poison left open in either build.

## UI
Fold 755x1000 + iPad 1180x820 (shots in scratch, looked at): her sev-2 wound with a thái y tâm phúc → header chip «Hủy dung 4 tuần» (Fold). On iPad the same girl has Y thuật ≥ yCareT too, so it shows «3 tuần» = need 8 / 3 steps a week, correct. No overflow, 0 page errors. Pre-existing on iPad: the «!» badge sits over the Buổi sáng dots (not this branch).

## quickcheck (bash dev/tools/quickcheck.sh, run alone on ba6fa50f vs LIVE b11f392e, 2142 s)
QUICKCHECK PASS stage: open 2444 ms, old save ok, perf median new/live: render 324/275 ms, tab 495/509, buổi 2152/1809, tasks>200ms 29/36 (within the stage's limits).
CORE GATES: only G4 96-noise-hygiene FAIL = TEXT-HYGIENE «leak why j52.js:55 (cần §, có §)», the known LIVE fault (F-G4-HYG) + noise-day advisory. npc-purpose-scan passes.

## LIVE moved: b11f392e → 48a27e70 (f-psync-rv4 + ui-tour-hands-2)
Merged. One real conflict in j19.js on two adjacent lines: ours (f-odds-typed BAL.birthHot, status chips) and theirs (psync, hud2 line). Resolved as ours line A + theirs line B, each checked against the 3-way base. Rebuilt. On the merge: psync-header.js ALL PASS; f-odds-typed.js PASS; f-law1-rolls.js same numbers. quickcheck above is on ba6fa50f, before this merge.
