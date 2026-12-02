# F-LAW1-GAPS-B — report (worker for FOREMAN F c6/c7; session_01UV1Szj21hrQfegtrPnELeB; START_CTX ~8 %)
Branch review/f-law1-gaps-b (base origin/main 6c72039e = LIVE). Order: FOREMAN F c6 02/12 13:32Z, gaps 3 + 4 + rider 5 of the f-law1-rolls «LIST FOR MAIN».

PRIORITY #1 CHECK: OD 02/12 ~13:25Z (owner: law-1 gaps are done without asking) + law 1 | main 6c72039e: jface pzWeek/pzcard (f-law1-rolls), j70 heal70/PEND.j70scar/scarWk70, jveil vlNpcMonth (NPC veils already two-way), jtruth deedCap (evidence = real deeds), j4.js:18 chanceW(15) | review/*: none on these sites (F-LAW1-GAPS-A = j21/j29 only, untouched) | claims: F-LAW1-GAPS-B → this session.
KIT CHECK: no UI part added or changed; the poison card (pzcard) and the wound card (j70scar) keep their ch70 / kitRows parts, only their prices/odds now read one table; new log lines are plain log() text.

## Gap 3 — ONE notice rule (jface fxNotice), poison AND wound, her AND every consort
| before | after |
|---|---|
| Only HER could notice poison on an NPC's lips (pzWeek: fxObservant() of S, roll rlPzWeek, clue roll FXF.docNotice 30 + typed 20 with a thái y); nobody noticed a wound (j70 had no clue act at all); NPCs never noticed anything | `fxNotice(o,p,kind)` — o = her or any consort, p = anyone else, kind = "pz" (poison) or "scar" (wound). Same gate for all: observant eye (Mắt ≥ 3, Y thuật ≥ yCareT, or a thái y tâm phúc `o.doctor`), sees p (together, or a passing glance BAL.odb.jface.rlPzWeek); once per observer per harm (her z.nt, NPC z.nk[id]). Clue: roll BAL.odb.jface.pzNt (+ docAdd with a thái y tâm phúc) → evA(o, author, BAL.eff.jface.evPzWeek / evScarNt) |
| clue text printed «Chứng cứ +1» even when evA added nothing (deedCap) | the clue counts only when evA really adds proof (law 6a: proof of a REAL deed; nothing new = nothing found) |
| — | the evidence lands in the ONE store (her t.ev / NPC h.evm) and opens the real acts against the author (Trình Thái hậu, Uy hiếp… — test: evG 1 → ACT.trinhth.ok / ACT.uyhiep.ok true for the NPC) |
| — | an NPC can trace HER (she poisoned / scarred someone): log «X để ý … lần ra dấu vết của ngươi: chứng cứ về ngươi +1» (law 3: she sees it) |
Weekly: `fxNoticeWeek()` in the jface weekly pass (everyone with a live pz or scar × [her + liveRivals]). Can it be wrong? Hers never pointed at a wrong person and still cannot; same for NPCs (a failed roll = nothing found). Same rule both sides.

## Gap 4 — the NPC takes HER cure roads, by what it can pay (one table each)
Poison (jface `PZRD` + `pzFx`, her pzcard reads the same prices/odds/effects):
| her road (tier) | price | NPC before | NPC after (pzNpcRoad order = what it can pay) |
|---|---|---|---|
| Uống thuốc giải trong rương (nặng) | 1 giaidoc from her chest, used up | never | first if a giaidoc is in ITS chest (takeItem: used up, law 6c) |
| Mời thái y bắt mạch (nặng) | bạc FXF.docMed | yes (no evidence roll) | bạc ≥ docMed; now with HER evidence roll (rbOk + docAdd with a thái y tâm phúc) |
| Sang Thái y viện xin thuốc giải (nặng) | Sức BAL.fcond.xinSuc | yes, even with Sức too low | only when Sức ≥ xinSuc |
| Tự sắc thuốc giải (vừa) | Sức BAL.fcond.selfSuc (was typed 3), odds pzSelfO = BAL.odb.jface.selfO + Y thuật × selfY (was typed 30 + y×15) | never | taken first by a skilled NPC (Y thuật ≥ yCareT), else when nothing dearer is payable; success −selfW tuần, failure +selfW (her rule) |
| Nằm nghỉ (nhẹ) | — | — | nothing payable = it rests |
Cadence: her card pops every FXF.cd tuần; the NPC decides at FXF.docNpcHeal, at most once per FXF.cd tuần (z.na), until a thái y road / antidote ends it.

Wound (j70 `SCRD`, her j70scar card reads the same table):
| her road | price | NPC before | NPC after |
|---|---|---|---|
| Mời thái y chữa trị (vừa) | bạc BAL.fcond.tyBac (was typed 30), Sức sucC | never | treatment: bạc road first when bạc ≥ tyBac (scarNpcTr) |
| Sang Thái y viện xin thuốc (vừa) | Sức xinSuc − sucC | yes, without a Sức check | when it cannot pay bạc and Sức is enough; neither = nothing |
| Ngọc dung cao from the chest (useItem) | the item, used up | never | first cure road (useItem: cure + BAL.eff.j70.ndcW tuần, was typed 4) |
| Mua Ngọc dung cao (nặng) | bạc cureBac (was typed 120 on her card) | yes | when bạc ≥ cureBac |
| Xin Thái hậu ban Tuyết liên (nặng) | odds scarLotusO = BAL.odb.j70.lotusO + Thái hậu favour/2 (was typed 20); refused: Thái hậu favour thLotus | never | when it has neither the item nor the bạc and the Thái hậu lives; the Thái hậu decides at the same odds, refusal costs the NPC the same favour (p.th) |
| Che mạng (nhẹ) | — | already two-way: jveil makes the veil a real item (buy / craft / ask / friends' gift) and vlNpcMonth has every scarred NPC get and wear one | unchanged (reuse) |
npcWhy j70Face (cure) now also has a reason when the NPC holds a Ngọc dung cao or can beg the Thái hậu (was: only bạc ≥ cureBac).

## Gap 5 — odds word with no roll (law 3/7), family scan
- j4.js:18 «kẻ vu cha: chanceW(15)»: the framing is npcWhy meHarm frame (a motive), no dice → the word is dropped: «từ năm thứ 3, kẻ có hiềm khích với ngươi có thể xúi người vu cha mưu phản». The f-odds-typed exception for it is removed.
- Family scan (/tmp script: every chanceW/word/chanceLo/chanceLvl/kitOdds of a BAL key never used in a roll + every typed number):
| site | before | after |
|---|---|---|
| j4.js:18 chanceW(15) | odds word, no roll | dropped (above) |
| jss.js:367 word(50) ×2 (HUD slot width samples) | typed odds number (f-odds-typed FAIL on LIVE, MAIN 13:15Z asked Foreman D) | the longest KIT_ODDS word (a width sample, no odds) — f-odds-typed PASS. ⚠ Foreman D may land the same one-line fix: keep whichever lands first |
| j24.js:91 chanceW(15) | already a comment | — |
| j25.js:10 chanceW(BAL.talk.gossip.tell) | false positive: rolled as agCap(G.tell) in jagacts3 (behind an npcTell motive) | — |
| j42.js:549 BAL.mline.poisonDie / j75.js:121 BAL.thy.seenPreg | false positives: rolled through aliases (jmline B.poisonDie, jthaiy T().seenPreg) | — |

## BAL keys added (law 4; old values kept)
BAL.odb.jface.{pzNt 30, docAdd 20, selfO 30, selfY 15} · BAL.odb.j70.lotusO 20 · BAL.eff.jface.evScarNt 1 · BAL.eff.j70.ndcW 4 · BAL.fcond.{selfSuc 3, selfW 1, tyBac 30}. FXF.docNotice removed (now pzNt).

## Seeded her-vs-NPC (dev/test/f-law1-gaps-b.js, N 1500, fixed seed) — F-LAW1-GAPS-B PASS
| case | her | NPC | NPC tracing HER | expected |
|---|---|---|---|---|
| poison notice / clue (= evidence) | .383 / .200 | .425 / .209 | .403 / .201 | .40 / .20 |
| wound notice / clue | .414 / .221 | .431 / .233 | .395 / .214 | .40 / .20 |
| «Tự sắc» odds (Y thuật 0) | 30 | 30 (real rate .285) | | 30 |
| «Tuyết liên» odds (favour 40) | 40 | 40 (real rate .380; refusal th −3) | | 40 |
NPC roads by purse (all PASS): antidote in chest → item (1 used, poison gone) · bạc → thái y (−40) · Sức only → Thái y viện (−6 Sức) · skilled → brew · low Sức → brew (−3) · nothing → rest. Wound: bạc → «Mời thái y» (−30 bạc, −5 Sức, 4 tuần) · Sức → Thái y viện (−11) · Ngọc dung cao in chest → used (1), cure, +4 · bạc ≥ 120 → buy · else Thái hậu.

## Economy (dev/test/f-law1-gaps-b.js econ 24 48: 24 seeded lives × 48 months of real endTurn, cards answered; every 4 months one NPC poisoned by another, every 8 a wound, every 12 a giaidoc + a Ngọc dung cao handed out) — no spiral
| metric | base LIVE 6c72039e | branch |
|---|---|---|
| NPC alive (avg, end) | 7.21 | 6.96 |
| NPC Sức (avg) | 84.2 | 83.5 |
| NPC bạc (avg) | 295 | 271 |
| months with a negative-bạc NPC | 0 | 0 |
| giaidoc left in NPC chests (sum of 24 lives) | 85 | 31 (used up: no hoarding) |
| Ngọc dung cao left | 72 | 66 |
| NPC poison roads taken / wound treatments / wound cures | 0 / 0 / 0 (fn absent) | 274 / 89 / 42 |
| notices / clues (real evidence) | 0 | 2083 / 413 |
| exceptions / page errors | 0 / 0 | 0 / 0 |
(bạc −24 avg = the NPCs now pay her prices for her roads; NPC alive −0.25 is inside the life-to-life spread 5–10; one life each side ended early by her own death.)

## Checks
- f-law1-gaps-b: PASS · npc-purpose-scan: PASS (419 rows) · backlash-parity: PASS · logsync-owner.test: PASS (30 cases) · f-law1-rolls: runs, numbers as its own report · f-odds-typed: PASS (static typed odds 0; was FAIL on LIVE via jss.js) · quickcheck (CTM_LIVE_REF=origin/main = 6c72039e), two runs:
  run 1 @ eb28ec89/c57c7395: CORE GATES FAIL G1 one-core-bind (j70scar «Mời thái y» printed BAL.eff.j70.sucC while its c read SCRD) → fixed in 1284dc5a (one-core-bind PASS 0 mismatches) · Q-SOFTLOCK FAIL 2 (fold person-view waiting card; not touched by this work) · perf FAIL day longTasks200 75 > 72.
  run 2 @ 1284dc5a: CORE GATES PASS (18 hooks; q-softlock PASS this time → run-1 softlock was flaky) · open 3184 ms · old save ok · perf median new/live render 309/294, tab 471/472, buổi 4323/6813 ms, tasks>200ms 68/68 · QUICKCHECK FAIL only on perf ceiling longTaskMaxMs 5360 > 5000 (single worst task; run 1 failed a different perf ceiling instead; buổi is faster than live). Machine was loaded (other sessions); this work adds only a weekly loop over people with a live poison/wound.
- Not in scope, seen: her poison card shows THREE «· nặng» buttons (item / Thái y viện / thái y) — law 2 «one button per tier» is for the owner's tier canon owners (not changed here).

## Commits
eb28ec89 (code + test) · c57c7395 (econ harness) · 1284dc5a (G1 fix) = HEAD

## F-RV17 REVIEW (FOREMAN F c7 order) — A: PASS review/f-law1-gaps-b 1284dc5a · B: PASS cap commit 02446e15 · C: bundle review/f-law1-bundle f247ac63 (FF of LIVE 90fafe4f)
PRIORITY #1 CHECK: OD 02/12 ~13:25Z + law 1 | main LIVE 90fafe4f (was b59d1b4b at order; LIVE moved during review → restacked): jface rlPzWeek/pzcard, j70 heal70/j70scar, j4:18, jss.js:367 (still word(50) on LIVE: Foreman D's fix has NOT landed → the gaps-b version is kept) | review/f-law1-gaps-b 1284dc5a, review/f-law1-gaps-a2-r7 02446e15 | claims F-RV17 = this session (session_01UV1SziNcR5Zz7yYVSLUFni; START_CTX ~3 %).
KIT CHECK: no kit part added or changed (pzcard / j70scar keep ch70 + kitRows; new lines are plain log()); kit-std-scan ran inside quickcheck hook 96 (no new rule hit).

### A — review/f-law1-gaps-b 1284dc5a (BIG tier)
- Law 1 (two-way), gap 3: PASS. ONE fxNotice(o,p,kind) for poison + wound, her and every consort (fxObservantOf = same eye gate: Mắt ≥ 3 / Y thuật ≥ yCareT / thái y tâm phúc; seen = together or glance BAL.odb.jface.rlPzWeek; clue BAL.odb.jface.pzNt + docAdd → evA). Seeded (bundle): poison notice/clue her .385/.201 · NPC .424/.209 · NPC tracing HER .405/.201; wound her .411/.220 · NPC .433/.234 · tracing her .396/.215 (expect .40/.20). Clue = real evidence: evG 1 → ACT.trinhth.ok + ACT.uyhiep.ok true for the NPC holder. She sees an NPC tracing her (log, 624 lines in the run). Small asymmetry noted, not blocking: her side also needs fxSeen(p) (knows/has met p); an NPC consort is treated as knowing every consort — same rule in effect.
- Law 1, gap 4: PASS. PZRD / SCRD are the ONE price table for her cards and the NPC chooser (her pzcard / j70scar read PZRD/SCRD or the same BAL keys — one-core-bind 0 mismatches). NPC road by purse (seeded): chest giaidoc → used up (1 leaves the inv, poison cleared) · bạc → thái y −40 (evidence roll = hers, rbOk + docAdd) · Sức only → Thái y viện −6 · skilled/low → brew −3 at her odds (30 vs 30; real rate .278) · nothing → rest. Wound: bạc → thái y −30 bạc −5 Sức 4 tuần · Sức → Thái y viện −11 · Ngọc dung cao in chest → useItem (item gone, cure, +ndcW) · bạc ≥ cureBac → buy −120 · else Thái hậu Tuyết liên at her odds (40 vs 40, real .385), refusal th −3 (BAL.eff.j70.thLotus, = hers). Veil: jveil vlNpcMonth (reuse).
- Law 2: PASS for this change (no new button, no chain; NPC takes one road per decision). ADVISORY (pre-existing, not changed by this work, worker flagged it too): her poison card holds THREE «· nặng» buttons (item / Thái y viện / thái y) and the wound card two «· nặng» (buy / Tuyết liên) + two «· nhẹ» (veil / tự lành): bạc + matching non-bạc road is allowed by law 2, the third nặng (antidote) is not → route to the tier canon owner (KK87 line).
- Law 3: PASS. Card prices unchanged in value (now read from keys); her result names the traced person + «Chứng cứ về X +1»; a clue counts only when evA really adds proof (deedCap). NPC-traces-her lines name the change.
- Law 4: PASS. New keys BAL.odb.jface.{pzNt,docAdd,selfO,selfY}, BAL.odb.j70.lotusO, BAL.eff.jface.evScarNt, BAL.eff.j70.ndcW, BAL.fcond.{selfSuc,selfW,tyBac}; typed 20 / 30 / 3 / 4 / 120 gone from the touched lines; one-core-bind PASS (1709 prints / 0).
- Law 6: PASS. Antidote / Ngọc dung cao really leave the NPC chest (takeItem / useItem); evidence exists only for a real deed.
- Law 7 / gap 5: PASS. j4 dtq hint: no odds word for «vu cha» (npcWhy motive, no dice). jss.js:367 word(50) → longest KIT_ODDS word (width sample); f-odds-typed PASS (STATIC typed odds 0). LIVE 90fafe4f still has word(50): Foreman D has not landed its fix → gaps-b version kept.
- Law 9: no UI part touched.
- Save compat: PASS (new optional fields z.na, z.nk; two-way-oldsave LIVE→bundle 20 weeks ok, 0 errors).
- ADVISORY (balance, not a law break): f-law1-rolls jfacePz «ythuat» NPC weeks 2.69 (LIVE) → 4.11 (bundle): a skilled NPC now always brews first (Sức 3, −1/+1 tuần per try) instead of the Thái y viện road (−2) — her road, her odds, but a poor pick; her_rest = 4. F may want pzNpcRoad to prefer the thái y roads when payable. Other f-law1-rolls rows = LIVE ± seed noise (j70 NPC sucPaid 9.35→9.07, 6.56→6.66).

### B — cap commit 02446e15 (vs ecf425e2): PASS
kspAf: +BAL.eff.j21.meTop at most once per BAL.eff.j21.meTopWk tuần per reader (S.court.ksp.afW[id], her "me" + NPC id, one function). Repeat read = whole book, regard 0; her result adds «Tổng quản đã quý ngươi tuần này; xem lại chỉ thấy sổ, không quý thêm.», NPC deed line adds «Tổng quản không quý thêm (đã quý trong tuần)»; card x before reads kspAfX (keys passed). Test regardCap (bundle): her af [1,0,1] rows 11/11/11, NPC [1,0,1] rows 10/10/10, text only on the capped read → PASS. Laws 1/3/4 PASS; afW optional in old saves. Nit (not blocking): kspAfX/kspRead say «tuần này» even if meTopWk is later set > 1.

### C — bundle review/f-law1-bundle
LIVE moved b59d1b4b → 90fafe4f (LE-4 bundle 7: theo-ht-3, epilogue-fix, f-perf-cold-r8) during the first quickcheck → bundle rebuilt from scratch: origin/main 90fafe4f + merge gaps-a2-r7 + merge gaps-b; only index.html / sw.js conflicted (theirs + dev/site/build_site.sh). Overlap with the LIVE delta: jbal2.js auto-merged (different lines). No other conflict.
Tests on the bundle (on 90fafe4f): f-law1-gaps-a PASS (regardCap PASS, j29 as F-RV16) · f-law1-gaps-b PASS · npc-purpose-scan PASS (419) · one-core-bind PASS · backlash-parity PASS · logsync-owner PASS (30, 0 page errors) · f-law1-rolls = LIVE except the advisory above (run on b59d1b4b-based build; LIVE delta does not touch jface/j70) · f-odds-typed PASS · f-odds-ladder PASS (Fold + iPad) · two-way-oldsave LIVE→bundle PASS (20 weeks, 0 errors).
Quickcheck (CTM_LIVE_REF=origin/main): run 1 (bundle on b59d1b4b, 2a380aa9): CORE GATES only G4 50-coop-one-world, merged-vs-host diff ONLY S.court.tq (known LIVE race, not a FAIL) · QUICKCHECK perf PASS (median of 3 new/live: render 289/273, tab 437/429, buổi 5424/4567, tasks>200 40/55). Run 2 (bundle f247ac63 on 90fafe4f): coop PASS (no diff) · G4 90-button-crawl FAIL 2 = «Cất đồ, ra Tiền sảnh» on the selx Dưỡng Tú viện klifewait overlay (jselx, LIVE delta, not this work) → re-run of the crawler: bundle PASS 0 faults, LIVE 90fafe4f PASS 0 faults = flake · perf buổi 5062/2563 over limit with the per-run spread 1770–8370 on both sides → re-run quickcheck.js --runs 5 on the same box: QUICKCHECK PASS (median of 5 new/live: render 310/297, tab 483/454, buổi 2848/2056, tasks>200 63/56; buổi runs new 7267/2049/2505/4538/2848 vs live 953/1687/6087/2304/2056 = noise; the work adds only a weekly loop over people with a live poison/wound). Open 2352 ms, old save ok.
VERDICT: A PASS · B PASS · bundle review/f-law1-bundle f247ac63 = FF of LIVE 90fafe4f (origin/main + merge gaps-a2-r7 6f999001 + merge gaps-b f247ac63), READY for the lander. Advisories for F (not blocking): (1) poison card third «· nặng» button (law 2 tier canon), (2) skilled-NPC brew-first pick (jfacePz ythuat 2.69→4.11 tuần), (3) kspAfX «tuần này» wording if meTopWk > 1. Note: my first push of review/f-law1-bundle (2a380aa9, on b59d1b4b) was replaced (force-with-lease) by f247ac63 after LIVE moved.

### F-RV17 restack r2 (F c7 order 20:26Z: LIVE moved to 3046dde8 = D bundle-15 incl. D-ODDS-JSS)
review/f-law1-bundle-r2 89c2845f = FF of LIVE 3046dde8 (origin/main + merge gaps-a2-r7 02446e15 → 7dc093a5 + merge gaps-b 1284dc5a → 89c2845f). Conflicts: index.html / sw.js (theirs + dev/site/build_site.sh) and dev/build/jss.js:367 → LIVE's D-ODDS-JSS fix kept (same idea: the longest KIT_ODDS word as width sample; gaps-b's version not needed: f-odds-typed PASS with LIVE's). jbal2 auto-merged. No other conflict.
Tests on 89c2845f: f-law1-gaps-a PASS (regardCap PASS) · f-law1-gaps-b PASS · npc-purpose-scan PASS (419) · one-core-bind PASS · f-odds-typed PASS (static typed 0) · f-odds-ladder PASS (Fold + iPad) · two-way-oldsave LIVE 3046dde8 → bundle PASS (20 weeks, 0 errors).
quickcheck --runs 5 (CTM_LIVE_REF=origin/main): QUICKCHECK PASS (open 2637 ms, old save ok, median of 5 new/live: render 244/212, tab 437/509, buổi 3138/1828, tasks>200 44/43) · coop-one-world PASS (no merged-vs-host diff) · CORE GATES only G4 92b-look-family FAIL 1 = iPad «Tâm trạng · Ngươi» panel ✕ (mood panel, not touched by this work) → re-run look-family-scan: bundle PASS, LIVE 3046dde8 PASS = flake.
VERDICT: review/f-law1-bundle-r2 89c2845f READY (FF of LIVE 3046dde8). Supersedes review/f-law1-bundle f247ac63.
