# F-LAW1-ROLLS — report (seat F-LAW1-ROLLS-2, session_01UV1SzjhhQTXUp1RAL6rxLf; depth 5; START_CTX ~6 %)
Successor of F-ODB-SWEEP-2 / F-LAW1-ROLLS (session_01UV1SzjVzTK3kMEPeCR7wbF, rolled on context before code; its handover + the order verbatim = this file @ 94b4ffc3).
Branch review/f-law1-rolls = review/f-odb-sweep-rv 36e739e3 (FOREMAN F c5 02/12 02:32Z: build on it; it holds LIVE 726c4b1c) + this work.

PRIORITY #1 CHECK: OD «thử lòng / scar / tsbHeal / heal70 / Kính sự phòng» → no ruling on these odds (OD:L91 items never free, same for NPCs; OD:L107 rash heals over weeks / Thái y, two-way) | main ba9c62c8: same sites as the base (heal70 j70:592, pzWeek jface:131, j54:103–105, j28:108) | review/*: E2-J92-PARITY-2 = j92/jwd92b only; FOREMAN D ev-face-* touches j70 other hunks (this work: 3 j70 lines edited in place, line count unchanged) | claims: F-LAW1-ROLLS row → this session.
KIT CHECK: no UI part added or changed; the only card whose text changes («Chữa vết thương», j70scar) reuses ch70 / kitRows as before.

## The one rule per roll (law 1) — before / after
| site | before | after (ONE rule) | kept side |
|---|---|---|---|
| j70 heal70 (face wound, weekly) | her: +1 step with S.doctor, +1 with Y thuật ≥ yCareT; NPC: +1 when `p.doc` (DEAD field) OR a FREE weekly roll 20 (rlJ70Face); no doctor / Y thuật bonus | everyone: +1 with a thái y tâm phúc (`p.doctor` = her S.doctor, an NPC's agent act cx2:doctor), +1 with Y thuật ≥ yCareT, +1 while a treatment runs (s.tr). The free roll is gone: npcWhy("j70Face", roll 20) now makes the NPC take HER «Sang Thái y viện xin thuốc» road (Sức −BAL.fcond.xinSuc + BAL.eff.j70.sucC, s.tr = BAL.fcond.trW), only while no treatment runs | her card roads (KK87) |
| j70 NPC cure (Ngọc dung cao) | pays BAL.ag.why.g2b.face.cureBac 120; why() needs bạc ≥ 120 | unchanged — already her price (120) and her «can pay» gate | — |
| j70 her «Mời thái y chữa trị» | s.tr = 4 typed, «4 tuần» typed | s.tr = BAL.fcond.trW, the text prints it (law 4; the key the NPC road reads) | — |
| j70 scarOf weeksLeft (her chip + «Để tự lành» Kèm) | = steps left (need − pg): with a thái y tâm phúc or Y thuật it said 8 tuần while it took 4 (law 3 lie) | = real tuần at heal70's fixed steps (scarWk70: 1 + doctor + Y thuật + running s.tr) | — |
| jface pzWeek (poison, weekly) | NPC: free −1 tuần on roll 35 (FXF.docNpcHeal), and every week with Y thuật ≥ yCareT; her: no free cure (roads only) | no free weekly cure for anyone. The NPC takes her «Mời thái y bắt mạch» (bạc FXF.docMed) / «Sang Thái y viện xin thuốc giải» (Sức BAL.fcond.xinSuc) road once (roll FXF.docNpcHeal = her decision chance; z.dx, −BAL.fcond.pzW tuần). Y thuật works through her «Tự sắc thuốc giải» odds, as before | her pzcard roads (KK87b) |
| j54 h54Gift (NPC mother → married daughter) | bạc −15 typed, Mẫu tử +8, no joy, no month gate | = her «Gửi thư, quà thăm con»: bạc −BAL.bacFee.h54Thu, h54ThuFx (Mẫu tử +8, a nhà match's joy +3, k.hL once a month) — one function for both | her card |
| j54 h54Plead | NPC bạc −10 typed | −BAL.bacFee.h54Noi (her «Nhờ con nói giúp» fee, = 10) | her card |
| j54 h54Sad (NPC's answer) | odA(p, 40 + fond/2) typed | odA(p, BAL.odb.j54.odO_2 + fond/2) = her «Xin Hoàng thượng răn dạy phò mã» key | her card |
| j54 h54NpcArts teach (F-RV15 find, rmH54NpcArts_2) | NPC «tự dạy con»: no Sức, no Sức floor, no month gate; gain h54TeachG, Mẫu tử +2 | = her «Tự dạy con»: Sức −BAL.btn.h54Day.suc, needs Sức ≥ BAL.sucNeed.kid, once a month (k.hTt); same gain | her card |
| j54 h54NpcArts tutor (rmH54NpcArts) | NPC sets k.hP when bạc ≥ fee×6 | unchanged — the same k.hP + H54.fee monthly through stipend as her «Mời thầy dạy nghệ»; the roll is only the NPC's decision cadence | — |
| j28 SOC.test.run | 60 when t = her / 50 when t = an NPC | the body is DEAD on LIVE: jtwoway (lines 88–94) replaces SOC.test.run by twDo(v,t,"test") = TWD test, odds BAL.tw.g.test[2] = 55 for any target, the same deed as her «Thử lòng» button. The dead body now reads one key (rlOk 60); rlOk_2 dropped from jbal2 | live rule untouched |
| jtsb tsbHeal | her S.doctor / NPC roll | DEAD (returns at once: j70 scarOf is a hoisted function in the one assembled script) — left as is | — |

## Seeded rates her vs NPC (dev/test/f-law1-rolls.js, N = 1500, fixed seed; sev-2 wound / sev-2 poison; tuần to heal)
| case | base her no road | base her Thái y viện | base NPC | after her no road | after her Thái y viện | after NPC |
|---|---|---|---|---|---|---|
| j70 plain | 8 | 4 | 6.77 (free, Sức 0) | 8 | 4 | 5.82 (pays Sức ~9.3 avg) |
| j70 + thái y tâm phúc | 4 | 3 | 6.79 (no bonus) | 4 | 3 | 3.64 |
| j70 + Y thuật ≥ yCareT | 4 | 3 | 6.79 (no bonus) | 4 | 3 | 3.64 |
| j70 her card «còn N tuần» vs real | plain 8/8 ok; Thái y viện 8 vs 4; doctor 8 vs 4 / 8 vs 3; Y thuật 8 vs 4 / 8 vs 3 (5 of 6 wrong) | | | all 6 equal (8/4, 4/3, 4/3) | | |
| jface poison plain | 4 (rest) | 2 | 3.15 (free) | 4 | 2 | 2.69 (her road, paid) |
| jface poison + Y thuật | 4 | 2 | 2.00 (free every week) | 4 | 2 | 2.67 |
| j28 thử lòng odds (live twDo) | 55 | | 55 | 55 | | 55 |
(The harness sets her road's s.tr / z.dx directly, so her price is not counted there; it is the card's price, the same the NPC pays.)

## LIST FOR MAIN (the other side has no such act — no new feature built)
1. j21 «Hỏi Kính sự phòng» rlFull 60 (her: the whole bed book or the top 3): NPCs have no «read the bed book» knowledge act (they read sủng directly; their KSP acts are «đút lót» and «hỏi sở thích Hoàng thượng», other deeds). An NPC «xem sổ thị tẩm» would be new.
2. j29 servTraitMonth (her only): servLearn / svSpy / svTalk tell + blab / svMarket / svLeave fire only for her palace; NPC mistresses have no «know my servant's nết» model, no market card, and their servants never ask to leave for a higher palace nor blab (Danh −). svSteal already hits both. Two-way = new NPC acts.
3. jface rlPzWeek (she notices poison on an NPC's lips) and the j70 scar notice: NPCs have no «notice poison / a wound on someone» clue act.
4. Her other cure roads — jface «Tự sắc thuốc giải» (Y thuật odds), «Uống thuốc giải trong rương»; j70 «Xin Thái hậu ban Tuyết liên», «Che mạng»: the NPC chooser takes only the thái y road (+ Ngọc dung cao); an NPC using an item / Thái hậu favour / a veil for her wound would be new.
## Already one rule (no change)
- j10 servMonth _2/_3 (NPC bribe / plant, legacy path only when the agent day is off): the same bribeServ / plantServ as her day-plan «Mua chuộc / Cài người»; the monthly roll is only the NPC's decision cadence.
- j54 h54Hoa / _2 (NPC offers a daughter to the envoy): the same h54Hoa(k,p) as hers; the roll is only the NPC's decision cadence.
- j8 npcMonthly (lessons, shop, gifts, ally — legacy !agd path, «the same lesson as hers») and rivalsMonth / _2 / _3 (Thái hậu gift, Hoàng hậu confiscate / reward): p runs over her AND the NPCs with the same core (confJewel, BAL.tw.reward).

## Checks
- npc-purpose-scan: PASS (419 rows) — the j70Face / h54* «done» texts are unchanged, no fingerprint edit needed.
- Shots (Fold 755x1000 + iPad 1180x820, outside git): see below.
- quickcheck: see below.

## Checks (final)
- quickcheck (`CTM_LIVE_REF=origin/main`, LIVE 726c4b1c, sha 3f2490c5): QUICKCHECK PASS stage (open 2751 ms, old save ok, perf median new/live render 311/313 ms, buổi 2267/2271 ms); CORE GATES FAIL only G4 96-noise-hygiene = TEXT-HYGIENE j52.js:55 «cần §, có §» (pre-existing, same on base) + NOISE-DAY advisory; «NOT BUILT» fixed by the site rebuild committed after it (build_site.sh; no game code changed since).
- npc-purpose-scan: PASS (419 rows).
- Shots (outside git, /home/user/wt/law1-shots): Fold 755x1000 + iPad 1180x820, her with a thái y tâm phúc and a sev-2 wound — header chip «Hủy dung 4 tuần» (base: «8 tuần», real 4). The «Chữa vết thương» card's «Để tự lành» Kèm prints the same scarOf weeksLeft; its layout / buttons are unchanged (only the number and «Mời thái y» printing BAL.fcond.trW = 4).

## RV2 restack (FOREMAN F c6 order 02/12 ~07:26Z) — review/f-law1-rolls-rv2
PRIORITY #1 CHECK: review/f-law1-rolls-rv 520a62ab (F-RV15 PASS) | base review/f-perf-cold-rv3 3b21635e (= LIVE 1dfa1331 + F bundle1 + perf-cold) | claims F-LAW1-ROLLS-2 (this session).
Merge of f-law1-rolls-rv 520a62ab onto f-perf-cold-rv3 3b21635e. Source conflicts (all one cause): E bundle 4 (8cbf3fc6 E2-LOGSYNC-FAMILY owner marker) wrapped the result strings in lwOf(t / a, …); f-odb-sweep (inside f-law1-rolls-rv) moved the roll literals on the same lines to BAL keys. No law-1 line of this unit was in conflict (heal70, scarWk70, «Mời thái y» trW, pzWeek, j54 ×5 auto-merged; markers checked).
| file | E's side (kept) | ours (kept) | resolution |
|---|---|---|---|
| j30.js:28–29 slowpoison / tocao | `return lwOf(t,…)` ×1, `return lwOf(a,…)` ×1 | `roll(60)` → `roll(BAL.odb.j30.rlF)` (= 60) | E's lines + the BAL key |
| j70.js:570–572 huydung fail / phan clue | `return lwOf(t,…)` + `lwOther(\`Sắc -…\`)` | `roll(40)` → `BAL.odb.j70.rlF` (40), `roll(35)` → `BAL.odb.j70.rlF_2` (35) | E's lines + the BAL keys |
| jrash.js:57–58 phấn lạ | `return lwOf(t,…)` | `roll(40)` → `BAL.odb.jrash.rlF` (40) | E's lines + the BAL key |
| index.html / sw.js | — | — | rebuilt (build_site.sh) |
Tests on the merge: BACKLASH PARITY PASS (9 cases, 0 diff) · LOGSYNC OWNER PASS (30 cases, marker on) · npc-purpose-scan PASS (419) · f-law1-rolls seeded table identical to the one above (j70 NPC 5.82 / 3.64 / 3.64; jface NPC 2.69 / 2.67; j28 55 / 55; her card weeks true in all 6 rows).

## RV3 re-base (FOREMAN F c6 order 02/12 ~07:56Z: f-perf-cold-rv3 failed qc) — review/f-law1-rolls-rv3
Same merge of f-law1-rolls-rv 520a62ab, now onto LIVE 0f13127a (F bundle1, no perf-cold). `git diff 3b21635e 0f13127a --stat -- dev/build` = empty (perf-cold touched no dev/build JS). The three source hunks (j30:28–29, j70:570–572, jrash:57–58) are taken exactly as in rv2 26be5dc2; `git diff 26be5dc2 -- dev/build` = empty (only dev/test/perf-cold.js + perf.js differ, perf-cold's own files). index.html / sw.js rebuilt.
