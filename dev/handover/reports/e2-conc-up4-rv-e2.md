# RV-E2-27 — review of review/e2-conc-up4 bb2d3555 + review/conc-up3-rv2-e2 471b1569 (land as one) — VERDICT: PASS 7e8775aa ★ LAND READY
PRIORITY #1 CHECK ('kidHarm|jkharm|child harm|harem.cap'): OD 30/11 ~13:25Z (THE order, L2945–2946) | main: none of jkharm.js / BAL.kidHarm (LIVE d127a760) | review/*: review/e2-conc-up4 bb2d3555 + review/conc-up3-rv2-e2 471b1569 (RV-E2-17 PASS, held to land WITH conc-up4) + review/e-n3-thai-rv-e2 bfccc456 (RV-E2-9 PASS, carried inside conc-up4) | claims: E2-CONC-UP4 session_01DgYSWnKPLFQchYC7rr5bUg DONE (archived).
KIT CHECK: no kit part touched or added (BAL + logic; the child-harm deeds speak through the existing j70 notice / news / evidence cards). kit-std-scan inside quickcheck G4: PASS.
Reviewer: RV-E2-27 session_01DgYSWmBEAkrYNPAxd2yGb9 (opus, BIG: rules / numbers / save), coordinator FOREMAN E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz. I am NOT the author.

## Review branch
**review/e2-conc-up4-rv-e2 7e8775aa** = LIVE d127a760 + merge conc-up3-rv2-e2 471b1569 (index.html / sw.js only) + merge e2-conc-up4 bb2d3555 + 3 reviewer fixes + rebuilds. Descendant of current origin/main d127a760.
Merge conflicts (all from e-n3-thai, which is not on LIVE): dev/build/assemble.py (LIVE added no module → branch list = LIVE + jpregroads, jgthai, jkharm); jbal2.js (both: LIVE BAL.kitReach + branch BAL.gthai / BAL.kidHarm); j75.js pregCard (branch side = PREG-ROADS Nặng road + gtNgy, with LIVE's shorter «Còn n tuần … thì bụng lộ. Báo tin thì được thưởng» line kept). index.html / sw.js rebuilt with dev/site/build_site.sh.

## Laws checked
| law | result |
|---|---|
| 1 two-way | ✓ her children are targets like every mother's (kdhMoms includes her, same threat table); NPC↔NPC children too; her own side = door P9 «Hại hoàng tự» (LIVE) with the same acts; kpHit.lo 75 / pondDrown 75 apply to her acts too. Probe: 22 + 42 schemes on her kids, the rest on rivals' kids. |
| 2 tiers / no chains | ✓ no new button; NPC scheme = one roll → one existing act. A scheme on HER child goes into the existing j70 Mưu kế plot (pre-existing system; part of MAIN's CHAIN-AUDIT, not new here). |
| 3 named result | ✓ after reviewer fix 2/3: every notice names the real child («Thường tại X định đẩy Hoàng tử Y xuống hồ nhắm vào ngươi. Vì sao: nàng sợ Hoàng tử Y được lập Thái tử …»); NPC↔NPC news names the child («Công chúa X chết đuối ở hồ sen. (Y sai Z đi)»). |
| 4 BAL | ✓ BAL.kidHarm (jbal2), kid.risk 40, newbornP 15, harem.cap 8, kpHit.lo 75, pondDrown 75; j79 kpDeathP now reads the acts' BAL hits (was typed; poison was wrong on LIVE). one-core-guard PASS. Nits: kdhThreat `/7` (= momRank's own top value, typed in j1) and kdhApt default 50 — not player-visible. |
| 6 real people / evidence | ✓ acts are the real j8 ACT.f (own odds, caught(), evA into the 3 pools, convict / Danh loss, sent servant via jptime who can be caught and name the master); only mothers she knows (npcKnows); the planned child rides along (tKid/kidsOf/sonsOf) and a j70 plot strikes the child it named. Probe: caught deeds give 1–2 evidence to the mother; uncaught ones on her later surface as «Ngươi có thêm chứng cứ về X: … bày mưu đẩy con của ngươi xuống hồ». |
| 7 wording | ✓ no %; reasons in cổ trang. |
| 9 kit | ✓ nothing new; shots below = existing report card. |
| old saves | ✓ quickcheck old LIVE save loads + plays a buổi, 0 errors; save made mid-scheme on THIS build (v.__kdh + plan.kdh / j70) reloads and the schemes land after 40 buổi, 0 errors. |

## Reviewer fixes (on review/e2-conc-up4-rv-e2)
1. **59461367 — a scheme on HER child never became a j70 plot** (author report says it does): the j95 gate on newPlot70 (kind «plot») did not know the child-harm motive → newPlot70 null → plain tell. Probe before: 0 j70 plots of 24 schemes on her kids. Fix: kdhMonth sets window.__kdhRun around mindTell; the motiveOK wrap accepts «plot». After: plots appear up to J70CFG.capMe (2), naming her real child (p.kid), the rest fall back to the plain tell as before.
2. **59461367 + a50013a1 — j70 notice (note70) family, law 3**: the act names «Hạ độc con nàng» / «Đẩy con nàng xuống hồ» read «… đẩy con nàng xuống hồ nhắm vào ngươi. Người được sai đi đẩy con nàng xuống hồ ngươi» on HER child; ksab read «phá việc học ngươi». Now every ACT.kid act (kpoison / pond / kframe / ksab / takeaway) names the child (the planned child, else «con của ngươi»), no stray «ngươi»; «Vì sao» for a child-harm deed = the real reason (kdhWhy) instead of her grudge toward her. Also: a deed that cost her something (loss70 non-empty: a child, the baby, Sức…) reads «mưu ấy đã thành» even when the sent servant was caught after (was «Kết quả: không thành. X chết đuối ở hồ sen»).
3. **ed77e204 — «Bát chè độc … bị thử ra»** (the taster caught the poison) read «mưu ấy đã thành» → «không thành».
These were pre-existing in note70 on LIVE but rare (NPC kid acts only at the «sát hại» band); this branch makes them frequent.

## Tests (7e8775aa unless noted)
- **quickcheck.sh --runs 6 vs LIVE d127a760**: open 1875 ms 0 errors · old save ok · **perf PASS** medians new/live render 280/265 ms, tab 484/484, **buổi 1542/1765**, **tasks>200 33/35** (quickcheck.js alternates the builds). Core gates G1–G4 all PASS except **G4 95-next-dead «FIX-6 FAIL 2»** (iPad part B stale S.mg) inside the loaded quickcheck run; **standalone re-runs: branch FIX-6 PASS 2/2, LIVE d127a760 FIX-6 PASS 2/2** (same test file, same box, quiet); the author saw the same FAIL 2 on LIVE 77352d20 on a loaded box; no S.mg code in this unit → box-load flake of the gate, not this unit.
- gthai.test ALL OK · preg-roads PASS (Fold + iPad real taps) · preg-seq PASS · preg-due PASS · preg-card PASS · npc-harm-heat ALL PASS (one run on a copy page gave H3 FAIL, re-run PASS → flake) · one-core-guard PASS.
- Child-harm probe (my own, /home/user/wt/rv27-scr/probe.js; 3 lives × 12 months, kidHarm.rate ×4 to force traffic, her 2 children added): 0 page errors; every landed scheme traced roll → plan → act → result; children named; caught → evidence; her kids hit both ways.
- pop-bot (author's robot) 2 lives × 5 y on the final build: living children 6.5 / 8.5 / 11.5 / 12.5 / 12.5 (author 20 lives: 5.9 / 8.2 / 10.1 / 11.3 / 12.7), consorts 6–7 → same as the author's table (fix 1 only touches schemes on HER kids, capped at 2 plots).
- Shots (scratch, looked at): Fold 755x1000 + iPad 1180x820 «Tin dữ» notice of a child-harm deed on her son — kit report card, child names highlighted, no overflow.

## FOR MAIN (copied from the author's report; NOT decided here)
1. **Child-harm cut — her own children**: robot (never defends) 4.0 → 1.4 of her children alive at 10 y; NPC harm on her kids ≈ 0.3/yr. Lever = BAL.kidHarm (threat weights / rate), same table for her (law 1). With fix 1 some schemes on her kids now become j70 plots she can see and foil (her defences already exist: canh chừng, thử độc, kidGuard, j70 foil).
2. **Consort turnover**: harem.cap 8 makes the harem small (≈ 6.5 + her), not stable — ≈ 37 enter / ≈ 39 die per 10 y in both builds (lifespan dice, childbirth, executions of caught schemers). Separate lane (consort mortality), untouched.
3. Small: the author's report plan table says «harem.cap 20 → 12 (tuned)» but the shipped value is **8** (BAL + text elsewhere agree on 8).
4. Follow-ups (not blocking): (a) ruling (1) lists catswap; the NPC child-harm road does not use it (catswap is a birth-time act) — fine unless MAIN wants it; (b) two typed normalisers in jkharm (`/7`, default aptitude 50) could read BAL.

## Verdict
**PASS 7e8775aa ★ LAND READY** — review/e2-conc-up4-rv-e2 (= conc-up3-rv2-e2 471b1569 + e2-conc-up4 bb2d3555, which carries e-n3-thai bfccc456, on LIVE d127a760 + 3 reviewer fixes). Land THIS sha (one unit).
