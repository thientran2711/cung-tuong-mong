# F-LAW1-GAPS-A — report (session_01UV1SzjmappJhWnVvVpDY2u, child of FOREMAN F c6; START_CTX ~5 % est.)
Branch review/f-law1-gaps-a (base origin/main 6c72039e). Commits: 0186f0f5 (code + test) · 30e06a75 (site rebuild) · 89c4ae07 (weak-look log prints the real row count; one-core-bind PASS) = land sha 89c4ae07.

PRIORITY #1 CHECK: OD 02/12 ~13:25Z (owner: law-1 gaps, build them, never ask) + law 1 | main: f-law1-rolls LIVE (its LIST FOR MAIN items 1 + 2 = this work) | review/*: none on these gaps | claims: F-LAW1-GAPS-A (this session); F-LAW1-GAPS-B owns items 3 + 4 (jface / j70) — not touched.
KIT CHECK: no UI part added or changed. Her cards are unchanged (only the typed «3» / «2 khắc» now read BAL keys). The NPC side is chooser-driven (no new button, law 2).

## Gap 1 — j21 «Hỏi Kính sự phòng» (the bed book): NPCs read it too, one rule
| piece | before | after (ONE rule, her + NPC) |
|---|---|---|
| read | her only: courtAct hoi ksp (roll BAL.odb.j21.rlFull → whole book / top 3) and the talk «Xem sổ thị tẩm» (whole book) | `kspRead(x, full)` (j21): kspAf (eunuch regard +BAL.eff.j21.meTop) + rows `kspRows(full)` (all, or top BAL.eff.j21.bookTop). Her: favorBook (S.kf + Sổ, as before). NPC: `kspLearn` → v.kf[key] = {s, n, w} (the same fact S.kf keeps), v.kfW |
| NPC chooser | — | AGC2.book (jagacts2) «hỏi Kính sự phòng xem sổ thị tẩm», at "ksp", tag scheme, AGC2BTN.book = «Hỏi chuyện» (her court-card button); BAL.ag.cx2.book {g:{sung:1.5}, fresh:4}: offered only when her last read is ≥ fresh tuần old; runner AGRUN["cx2:book"] rolls the SAME BAL.odb.j21.rlFull; ledger ACT95 «xem sổ thị tẩm» |
| cost | her: 2 khắc typed (law 4) | her: BAL.btn.courtHoi.k (= 2); NPC: the buổi slot (time, as her khắc) — gain-only, law 3 ok |
| real result (law 3) | — | jagharm haScoreT0 need "sung": a rival she READ weighs by the Sủng she read (may be stale); one she read AHEAD of her weighs ×(1 + BAL.ag.cx2.book.aim = .5). Unread rivals: unchanged |
| player sees it (law 1 visible) | — | j78 fact (spying / news sellers, where she learns NPCs' doings): «X đã sang Kính sự phòng xem sổ thị tẩm (tuần này), biết Sủng của ngươi là N.»; ledger deed «xem sổ thị tẩm» |
| typed numbers fixed | favorBook slice(0,3), «chỉ xem lướt được 3 người đầu», «chỉ nghe được 3 người đầu», can(2)/spend(2) | BAL.eff.j21.bookTop, BAL.btn.courtHoi.k |

Seeded (dev/test/f-law1-gaps-a.js gaps 1500): whole-book share her 0.592 / NPC 0.609 (key 60); eunuch regard +1 / +1 per read; NPC rows per read 6.87 (whole book = 9 others, top-3 = 3). Chooser: offered to a low consort (u 0.08, at ksp), not offered again while fresh. Later choice (Lưu Mạn Nhu, Sủng 22): Hoàng hậu weight 57.4 → 70.6 after a whole read; a rival behind her (Thôi Như Yên) stays 15.6; top-3 read lifts only the top 3. Player fact text shown above.

## Gap 2 — j29 servTraitMonth: NPC mistresses' servants run her model
One loop over every consort (her + NPCs), same npcWhy kinds (ctx now {s, p}), same BAL.odb.j29 odds; numbers typed before now BAL.eff.j29 {stealB 5, stealR 10, mktF .7, mktKeep 3, leaveStall 12, fireLoy 30, fireHarsh 25, fireSoft 8}; svLeave loyalty gate = BAL.ag.why.sv.leaveLoy (75, same value).
| kind | before (NPC) | after (both) |
|---|---|---|
| nết known | her only (s.kn, servLearn) | svLearnBy(p, s): her = servLearn; NPC = s.netK. NPC acts on it: a servant she KNOWS steals is sent back (fireServ = her «Đổi người», same price/Danh) |
| svSteal | both stole; only she could catch | both catch (rlServTraitMonth); steal capped at the bạc there (no negative bạc, both) |
| svMarket | her only | NPC: same offer + price round(pr × mktF); she buys only if bạc ≥ price × mktKeep; the piece goes into v.inv (real, traceable: j78 «Trong rương … có …» lists illegal pieces) |
| svSpy / svTalk tell | her only | learnTraitBy(p, t): her = learnTrait; NPC = p.trK. While BAL.news.netOpen = 1 every consort's nết is open to all → nothing to learn on either side (same no-op both ways) |
| svTalk blab | her Danh − | NPC Danh BAL.eff.j29.danhServTraitMonth; reaches her via newsAdd (witness / eyes / talkative servant) |
| svLeave | her servants only, ignoring the cap | any mistress whose rank stalled ≥ leaveStall months: he moves to a higher palace (incl. HER palace — «xin chuyển sang hầu ngươi (nết chưa rõ)»); a full house keeps him and sends its least-kept servant of that role back via capTrim(v, him) → srvRehome (real person; her house shows the Nội vụ phủ notice); npwReg svLeave why reads HIS mistress's stall |
| NPC firing | loyal < 30 typed, 25/8 typed | + a known thief; keys in BAL |
| one month per servant | — | s.svM = S.turn (a moved servant is not run twice) |

Seeded twin palaces (1500 months, same 5 servants cloned per side): decisions her / NPC — svTalk 1500/1456 · svSpy 532/489 · svLeave 227/219 · svMarket 167/133 · svSteal 162/141; nết learned 600/741 (NPC also learns when she buys); market: her cards 167 / NPC buys 133 (item in chest); moves her 227 / NPC 294 (NPC count includes 20 sent back the same month by the higher house's capTrim), every move to a higher-rank palace, 0 left over cap; blab Danh − 247/259.

## Economy (F-RV15's check repeated; 24 lives × 48 months, monthTick + servTraitMonth, seeds 1000–1023)
| build | NPC alive | mean Sức | Sức ≤ 10 | mean bạc | bạc < 0 | exceptions | servants known by NPC | illegal pieces in NPC chests |
|---|---|---|---|---|---|---|---|---|
| base 6c72039e | 207 / 240 | 55.8 | 30 | 3048 | 0 | 0 | — | 0 |
| branch 0186f0f5 | 201 / 240 | 57.9 | 24 | 3104 | 0 | 0 | 140 | 79 |
(an earlier branch run before the field rename gave 212 / 240 → the alive gap is seed noise.) No starving, no spiral, no negative bạc.

## Checks
- npc-purpose-scan: PASS (419 rows) — the 5 j29 fingerprints moved to the new both-sides lines (dev/test/npc-purpose-rows.json).
- backlash-parity: PASS. logsync-owner.test.js: PASS (30 cases). f-law1-rolls: unchanged numbers (j28 55/55, j70 8/4 vs NPC 5.7, …).
- ag-all.test.js: only «perf: day draw p95» FAIL, same as base 6c72039e (pre-existing); the new cx2:book shows in «consorts get the missing cards».
- quickcheck 89c4ae07 vs LIVE 6c72039e: QUICKCHECK PASS stage (open 2914 ms, old save ok, perf median new/live render 365/361 ms, tab 528/528, buổi 2596/2516, tasks>200 63/72); CORE GATES: only G4 50-coop-one-world «merge differs from the host» on SEED 3 under qc load — run alone on the same build: SEED 7 ×3 PASS, SEED 3 ×2 PASS (the load flake FOREMAN F c6/c7 already logged 13:40Z). First qc run's one-core-bind mismatch (j21:33 printed BAL.eff.j21.bookTop) fixed in 89c4ae07 → one-core-bind PASS (1707 prints, 0 mismatches); q-softlock alone PASS.
- Field note: `s.mk` is already used on servants (jlux / jagtoil make-up) → the NPC's knowledge field is `s.netK`.

## Open / not done
- With netOpen = 1 the NPC nết store (p.trK) never fills (both sides learn nothing new) — kept for netOpen = 0, no other reader.

## F-RV15 REVIEW of 89c4ae07 (FOREMAN F c7 order 02/12 ~15:06Z) — VERDICT: FAIL (1 blocking item; the rest passes)
PRIORITY #1 CHECK: OD 02/12 ~13:25Z + law 1 | LIVE c9f2eca8, base 6c72039e | review/f-law1-gaps-a 89c4ae07 | claims F-LAW1-GAPS-A.
KIT CHECK: no UI part added or changed (true — her cards only read BAL keys now).

### BLOCKING
1. **Law 1, j21 — her read is still better than the NPC's.** She has two live roads to the bed book. One is the court card «Hỏi chuyện» at Kính sự phòng (j15:84 → courtAct hoi ksp: 2 khắc, roll BAL.odb.j21.rlFull 60 → whole book or top 3). The other is the talk / deck «Xem sổ thị tẩm» (j2:101 deck card, j2:230 talk option o:100, j21:32 run → kspRead(S,true)), which is ALWAYS the whole book, no roll. The NPC (AGC2.book → cx2:book) gets only the 60 % roll road. Fix: one rule. EITHER the NPC read takes her sure whole-book road, at that road's cost (it is her main road since TALK-MERGE); OR her two roads become one (law 2: same result kind ⇒ one button), with the same odds both sides. Re-run the seeded share (her vs NPC whole-book share must match on the road both use).

### PASS items (checked)
- j21 kspRead / kspRows / kspAf / kspLearn: one function set for her and the NPC. Eunuch regard +BAL.eff.j21.meTop both sides. NPC knowledge v.kf = her S.kf shape. haScoreT0 reads what she READ (stale allowed) ×(1+BAL.ag.cx2.book.aim). Player-visible j78 fact. The typed 3 / 2 khắc now read BAL.eff.j21.bookTop / BAL.btn.courtHoi.k (law 4). Worker test re-run: whole-book share her 0.592 / NPC 0.609 on the roll road, regard 1/1, chooser fresh gate works.
- j29 servTraitMonth: one loop for every mistress, same npcWhy kinds (ctx {s,p}), odds in BAL.odb.j29, prices / gates in BAL.eff.j29 (+ sv.leaveLoy). Law 6: the bought piece lands in v.inv via invAdd; a moved servant really moves (staff splice/push, capTrim → srvRehome); steal is capped at the bạc there (no negative bạc). No typed number left on the touched lines (only the pre-existing itm(k).pr||40 fallback).
- Tests on 89c4ae07: npc-purpose-scan PASS (419 rows); one-core-bind PASS; f-law1-gaps-a numbers = report.
- **coop-one-world (F c7 add-on)**: SEED=3 ×5 with each tree's own test + build (dev/index.html assembled). Base 6c72039e: 4 PASS / 1 FAIL. Branch 89c4ae07: 4 PASS / 1 FAIL. A captured FAIL of each: the ONLY merged-vs-host diff is `S.court.tq 1`, on base and on branch alike = the known LIVE race (F-RV14), not this branch. Section 1 (guest raw endTurn) moves R.staff / R.inv / R.danh on BOTH builds (staff 62 vs 63). The safety net takes them back and the merge equals the host on every servant / inv / Danh path. servTraitMonth still runs on every seat (no npcOK guard, same as base); it is cleaned by guestNet. Advisory: a host-only guard on its NPC part would save guest work.
- Economy (own harness: monthTick + servTraitMonth, 24 lives × 48 months, seeds 0–23): NPC alive base 213 / branch 201 of 240; per-life pairs swing both ways (10→5, 7→10, 10→7, 8→10). Paired sum −12 against a spread of ~±9 is about 1.3 σ, not shown to be real. Sức 55.5 / 54.2, bạc 2763 / 2864, negative bạc 0 / 0, exceptions 0. The worker's run gave 207 / 201. No death spiral shown. ADVISORY for F: NPC chests now collect black-market pieces (worker: 79 per 24 lives), including lethal poison (Hạc đỉnh hồng). If NPC harm acts draw on v.inv, more NPC deaths would follow from that, two-way-consistent but worth one look when re-running.
- Not run here (context budget): backlash-parity / logsync-owner.test / f-law1-rolls / quickcheck on 89c4ae07. The worker's runs PASS; the fix round should rerun them.

## FIX ROUND (F-LAW1-GAPS-A2, FOREMAN F c7 order 02/12 ~15:21Z) — branch review/f-law1-gaps-a2 = LIVE c9f2eca8 + 3 commits (land sha 7b81a16c)
PRIORITY #1 CHECK: OD 02/12 ~13:25Z + laws 1/2 | main j2:101, j2:230, j15:84, j10:141, j21 | review/f-law1-gaps-a 89c4ae07 | claims F-LAW1-GAPS-A.
KIT CHECK: no UI part added; the court card «Hỏi chuyện» at Kính sự phòng keeps its kit button, only its cost / result text now reads the one road (kspBookK, BAL.eff.j21.meTop).
### Blocking item 1 (law 1 + 2): ONE road to the bed book
| entry | before | after |
|---|---|---|
| Nhẹ «Xem sổ thị tẩm» (KSP flat set jone hs-soksp; talk option j2:230 + run j21; deck card j2:101) | whole book, sure, talk cost BAL.time.cost.talk (1 khắc), regard +meTop | = kspBook(S): the same |
| court card «Hỏi chuyện» at Kính sự phòng (j15:84 / j10:141 → courtAct hoi ksp) | 2 khắc (BAL.btn.courtHoi.k) + roll BAL.odb.j21.rlFull 60 → whole book or top 3 — a worse duplicate road | = kspBook(S): cost kspBookK() = BAL.time.cost.talk, whole book, sure; card text «1 khắc · được: xem trọn sổ thị tẩm · Tổng quản quý ngươi +1» |
| NPC cx2:book | the rolled road only | = kspBook(v): whole book, sure, regard +meTop; her khắc ↔ the NPC's buổi |
| keys | BAL.odb.j21.rlFull | removed (no roll left); BAL.eff.j21.bookTop stays only for a visitor's gossip (j24 favorBook(false), a different matter, unchanged) |
Seeded (f-law1-gaps-a gaps 600): whole-book share her 1.0 (both entries: talk 1 khắc, court 1 khắc) / NPC 1.0 (10 of 10 rows); regard +1 / +1; chooser offers cx2:book (u 0.08), not again while fresh; the later choice (low consort, Sủng 22): rivals read ahead of her ×1.5, one behind unchanged; player fact unchanged.
### Report fix (coop line)
The earlier «coop-one-world alone 5/5 PASS» is WRONG (worker correction sent 15:10Z). F-RV15: base 6c72039e and branch both 4 PASS / 1 FAIL on SEED 3, the only diff `S.court.tq` = the known LIVE race (F-RV14), not this work.
### Advisories
- Guest guard for servTraitMonth: NOT added (a guest's own palace runs her servant month too; guarding would drop her side; F-RV15 shows the safety net restores R.staff / R.inv / R.danh and the merge equals the host) — left for the coop owner.
- Black-market pieces in NPC chests: yes, NPC harm acts read v.inv — jagharm haPlantIx (plants an illegal piece / a tainted one in the target's rương) and jpoison (poison owned) → the bought piece is used, not just stored (law 6).
### Checks (7b81a16c)
npc-purpose-scan PASS (419) · one-core-bind PASS · backlash-parity PASS · logsync-owner PASS (30) · f-law1-rolls unchanged · quickcheck 7b81a16c vs LIVE c9f2eca8: CORE GATES PASS (one-core-guard, rules-one-source, kit-conform, coop-one-world, 18 hooks); stage = perf ceiling only: tasks>200ms new 75 / LIVE 82 (both over the absolute day ceiling 72 on this loaded box), longTaskMax 6751 / 5883 ms (> 5000); render 372/375, tab 539/575, buổi 2754/3320 ms, open 3251 ms, old save ok — new is not slower than LIVE on any median; the ceiling FAIL is the machine (LIVE fails it too). QC re-run on a quiet box advised.

## F-RV16 REVIEW of review/f-law1-gaps-a2 7b81a16c (FOREMAN F c7 order) — VERDICT: PASS ecf425e2 (review/f-law1-gaps-a2-r6 = 7b81a16c merged onto LIVE b59d1b4b + 2 reviewer small fixes; fast-forwardable from origin/main b59d1b4b)
PRIORITY #1 CHECK: OD 02/12 ~13:25Z + laws 1/2 | main j2:101, j2:230, j10:141, j15:84, j21 (LIVE b59d1b4b) | review/f-law1-gaps-a2 7b81a16c (fix round of 89c4ae07, F-RV15 FAIL) | claims F-LAW1-GAPS-A (worker), F-RV16 (this session).
KIT CHECK: no kit part added or changed; the only player-visible text touched reads BAL keys (kspBookK, BAL.eff.j21.meTop). kit-std-scan not run (no UI change).
Note: the branch was based on c9f2eca8 while LIVE is b59d1b4b (LE-4 bundle 5): merged cleanly (only index.html / sw.js conflicted → rebuilt with dev/site/build_site.sh).

### (1) j21 bed book — laws 1 / 2 / 3 / 4 / 7
- Law 2 (one flat set, no duplicate road): PASS. Live roads checked in the game (probe on the merged build): the KSP flat set jone hs-soksp Nhẹ «Xem sổ thị tẩm» and the H6 deck card (j2 directActs, the SAME talkOpts option object) both run kspBook(S): 1 khắc (= BAL.time.cost.talk), whole book (11 rows of 11), Tổng quản +1, S.kf +10 facts. LIVE b59d1b4b gives the same numbers (no player change on her side). Callers of kspRead/kspBook: j21 (talk run, courtAct alias), jagacts2 cx2:book only; favorBook(false) only in j24 visitor gossip (a different matter, no act). No «Hỏi chuyện» button at Kính sự phòng exists: j10:141 and j15:84 return `k==="ksp"?[]` (TALK-MERGE) — staffHTML / staffTabHTML render 0 `data-cv="hoi" data-ck="ksp"`. So the «court card road» named by F-RV15 and in the fix round's report was not a live road; the j21 courtAct("hoi","ksp") wrapper and the inner `k==="ksp"?` card texts in j10/j15 are unreachable aliases (harmless: they now equal the one road). Reviewer fix: j21 comment says so (no second road can be re-added by mistake).
- Law 1 (same act, same cost, same result): PASS. Seeded (f-law1-gaps-a gaps 600 on the merged build): her whole-book share 1.0 (talk 1 khắc; alias 1 khắc) / NPC 1.0 (10 of 10 other rows); regard +1 / +1; chooser offers cx2:book (Lưu Mạn Nhu u 0.08 at ksp), not again while fresh (4 tuần). Cost: her 1 khắc vs the NPC's one buổi slot = the standard her-khắc ↔ NPC-buổi mapping every AGC2 deed uses (likes, old, maidTalk …) — equal under the agent model. Reviewer fix: AGC2BTN.book said «Hỏi chuyện» (a button that does not exist at KSP; ag-all's «label in code» check passed vacuously) → «Xem sổ thị tẩm», her real button (ag-all «consorts get the missing cards» ok, cx2:book listed).
- Law 3: PASS. Gain-only with a time cost (1 khắc); card x before = «thấy Sủng và số đêm của từng người · Tổng quản quý ngươi +1», after = the whole book table + log; the NPC side has the j78 fact «… xem sổ thị tẩm (tuần này), biết Sủng của ngươi là N».
- Law 4: PASS. one-core-bind 1708 prints, 0 mismatches; no typed number on the touched lines (meTop / bookTop / talk cost from BAL).
- Law 7: PASS. BAL.odb.j21.rlFull removed; no reader left (git grep: only dev/measure/*.tsv and old reports, historic). No odds word printed for the sure read; «chỉ xem lướt» only on j24 gossip (no roll).
- Save compat: PASS. two-way-oldsave LIVE b59d1b4b save → branch, 20 weeks, no page errors (the removed key lives in BAL, never in a save; v.kf / v.kfW are optional).
- Advisory (not blocking, pre-existing on LIVE): she may re-read every khắc (+1 regard each), the NPC chooser waits `fresh` tuần — a pick heuristic, not a rule gap; F may want a once-per-tuần regard cap both sides later.

### (2) j29 servTraitMonth
UNCHANGED since F-RV15's PASS: `git diff 89c4ae07 7b81a16c -- dev/build` touches j10/j15/j21/jagacts2/jbal2/jbaleff (+ j19/j63 from the LIVE base 6c72039e→c9f2eca8); j29.js, jagharm.js, jagwhyg2a.js identical. Seeded j29 (600 months) her/NPC: svTalk 600/572 · svSpy 231/227 · svMarket 60/51 · svSteal 66/53 · svLeave 81/90; learned 254/299; 0 moves to a full house.

### (3) Coop
coop-one-world SEED=3 ×3 on the merged build: 3 PASS; LIVE b59d1b4b ×3: 3 PASS (quiet box; no S.court.tq flake hit this time).

### Tests (merged ecf425e2 unless stated)
npc-purpose-scan PASS (419) · one-core-bind PASS (1708/0) · backlash-parity PASS · logsync-owner PASS (30, 0 page errors) · f-law1-rolls = LIVE (only j70 NPC sucPaid 6.56 vs 6.55, seed path) · f-odds-ladder PASS · f-odds-typed FAIL 1 = «jss.js:367 word(50)» — the SAME FAIL on LIVE b59d1b4b (pre-existing, not this work; owner of jss STORY-SPINE-D) · ag-all: only «perf: day draw p95» FAIL (13.5 vs 8 ms), pre-existing on base per worker + F-RV15 · two-way-oldsave PASS. Perf ceilings / quickcheck not re-run (no hot-path change: kspBook is a sure call, one roll fewer).

### F-RV16 follow-up commit (F c7 order 16:31Z; NOT self-approved — the gaps-b bundle reviewer re-checks it): review/f-law1-gaps-a2-r7 02446e15 (= ecf425e2 + 1 commit)
- Regard cap (laws 1 + 3): kspAf gives +BAL.eff.j21.meTop at most once per BAL.eff.j21.meTopWk (= 1) tuần per reader, her and every NPC one rule (S.court.ksp.afW[id] = tuần of the last gain). A repeat read inside the window still shows / teaches the whole book, regard 0; her result adds «Tổng quản đã quý ngươi tuần này; xem lại chỉ thấy sổ, không quý thêm.», the NPC deed line adds «Tổng quản không quý thêm (đã quý trong tuần)». Card text before: «… · Tổng quản quý ngươi +1 (mỗi tuần một lần)», and once gained this tuần «… · Tổng quản đã quý ngươi tuần này, xem lại không quý thêm» (kspAfX, keys passed by the caller).
- Test: f-law1-gaps-a j21.regardCap: her [+1, 0, +1 after meTopWk] rows 11/11/11, NPC [+1, 0, +1] rows 10/10/10, no-regard text only on the capped read → PASS true; share loop unchanged (her / NPC whole 1.0, +1 per read in a fresh window).
- Checks: one-core-bind PASS (1707/0) · npc-purpose-scan PASS (419) · backlash-parity PASS · coop SEED 3 ×4: 3 PASS / 1 FAIL whose only merged diff is S.court.tq (known LIVE race); SEED 7 PASS. Old saves: afW is optional (missing = no gain yet).
