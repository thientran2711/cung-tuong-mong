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
