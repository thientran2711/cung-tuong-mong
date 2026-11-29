# ROAD DIALOGUE SCENES — report (B ROW4 ROAD-DIALOGUE helper; brief dev/handover/briefs/b-row4-road-dialogue.md; E70 job)
PRIORITY #1 CHECK ('E70|road dialogue|dlgsMk|road-dlg'): OD 1 (24/11 ~10:05Z STORY = DIALOGUE SCENES) | ledger 0 | claims 1 (ROWS 4+22 session_01N1tNP2GvCVsyLKPfx7RhNt) | main 0 | review/* 0 road-dialogue branch before this one | archive briefs/E70-road-dialogue.md = the job text. REUSED: side-line engine jdlgs.js (dlgsResolve / dlgsCtx / dlgsActor / dlgsPlay / DLGS.R), jdlgsd_build.py, dlgs_validate.py, dlgs-play.js, BAL.dlgs — one schema, one player; no second engine.
KIT CHECK: reuses kitScene.open / kitScene.light / kitDialogue.play / kitTypeLine (KIT §95) through jdlgs dlgsPlay; nothing drawn of its own (law 9).

## STATUS
- (11/28/2026 ~08:00Z) helper session_01N1tNP6X94bVbzA5TSJzzxJ (opus), depth 3. START_CTX ~3 % (used_tokens reads 0 → estimate; 1M window) → roll ≈28 %, ceiling 60 %. Worktrees /home/user/wt/rdlg (code, local rdlg = review/road-dialogue) + /home/user/wt/rdlg-ho (handover).
- Branch **review/road-dialogue** from review/sideline-dlg-4 98fbcccb (carries the side-line engine; rebase onto LIVE when sideline-dlg-4 lands).
- ecfe9831: adapter + inventory + validator family rd + style model rd_tt.md (51) + dlgs-play family rd. → WRITERS NEEDED (plan below).

## STEP 0 (what exists)
| piece | where | reuse |
|---|---|---|
| scene engine + KIT §95 player | review/sideline-dlg-4 dev/build/jdlgs.js | yes: one new resolver in DLGS.R |
| side-line scenes (2076) incl. NRASK road ASK hồi «nr:*» (644) | same branch, content/dlg/*.md | not redone |
| main-road chapter scenes | nowhere (main 0, review/* 0) | built here |
| road data | j67 ARC67 (premise arcs), jroad rdDef ROAD14 (.5–.11), jroadc RDC + jrdcsd RDCSD (THIN P8 composed) | read only |

## ENGINE (code on review/road-dialogue)
- `dev/build/jdlgs.js` `dlgsRd` (DLGS.R entry, card pid "j67"): plays before the FIRST hồi card of a chapter (thread A.i 0, no hồi yet), once; every later hồi has none. Unit id `dlgsRdId(A)`:
  `rd:<road>#<n>` (hand-typed road, .4 = premise arc ARC67[road], .5–.11 = rdDef) · `rd:<prem>#4` (THIN P8 composed premise) · `rd:<open part id>#open` (a composed chapter .5–.11 opens with ONE pool part: rdcComp(road,n).s[0] after a won chapter = s1, s[1] after a middle / lost one = s2) · `rd:<arc>#arc` (shared «*», st, eg, tm arcs).
- Roles = j67 cast words, resolved to the REAL person the road itself shows (`dlgsRdAct`, law 6b): v / v2 (the chapter's consorts, cast once by rdCast before the first hồi), hh (Hoàng hậu while there is one), th (while alive), emp, maid (her cung nữ thân tín), eun (Tổng quản), doc (Thái y), dad (tt/dtq father, dad67; speaks as an official: «vi thần» by her rank — a father's own word is typed «cha / con»), man (man67), lv (tm96 old love), kid / dau, mis (cn/cnv her mistress), foe (td enemy), me. A role with no living person = no scene (the card shows as before, never a wrong person).
- Text: {goi}/{xung} said by the line's speaker to the listener (jvoice kSay), then the road's TOK67 tokens ({v} {dad} {dadr} {sj} {land} …), then GEN ({S} {E} {M}). Strings only on the card (save-safe). Co-op: the story card is in the seat's own Q → the scene shows on the seat whose life it is. Old saves: nothing saved changes; a chapter already past its first hồi never gets a scene.
- Inventory `node dev/test/rdlg-inventory.js [--check]` (after build_site.sh) → dev/test/rdlg_units.jsonl (609 units; --check fails when stale). Validator `python3 dev/test/dlgs_validate.py [files] --strict --cover` family rd (roles per unit, placeholders per origin, 3–8 lines, ≤ BAL.dlgs.maxCh, no digit / % / odds word, xưng hô, speaker checks — all numbers from BAL.dlgs). `--units rd --o <origin>` = the writer list.
- Play: `DLGS_ONLY=rd:… node dev/test/dlgs-play.js <out> fold,ipadAir N` — starts the unit's chapter in a life of its origin (newThread67, the road's own cast()), fires its first hồi inside a tap (as her «Mệnh truyện» card does), checks the scene before the card, two painted figures, title = speaker, spotlight, tap-finish, card after, never twice, 0 page errors.

## RD RULES (writers; on top of b-dlg-writer.md)
1. The scene OPENS the chapter: who comes, the situation (the chapter goal g), the detail that makes it a story, last line leads into the first hồi. 4–6 lines, first line `nar` painting the moment.
2. `old` units (rd:<road>#<n>): both first hồi s1 (after a won chapter) and s2 (after a middle / lost one) can follow → the scene must fit BOTH (never say she won or lost the chapter before). `open` units: the part's `after` is known (win / lose / *) → match it. `prem` / `arc`: stand alone (also played in old 3-chapter lives and by NPC women).
3. L = a person who really comes in that hồi: the hồi's speaker w when it is a person who can stand there (v, v2, hh, th, emp, eun, doc, mis, foe); a letter / news from outside (dad's letter, a môn sinh, kin at home) → L = maid (her cung nữ brings it and tells it). dad as L only when he truly comes to court (an audience, a feast, a petition day); his lines type «cha / con», no {xung}/{goi}; her lines to him «con / cha». Never `man` unless the hồi's own man is the speaker (man67 picks any man of her life).
4. {v}/{v2} only in units whose roles list them (cast). hh / th only where the hồi needs them (they may be absent: no scene then). Never name a speaker by his own placeholder; the emp / th / hh figure never says its own title.
6. NEVER {goi}/{xung} in a `nar` line (nobody speaks it → the line cannot resolve → the WHOLE scene drops in game; validator now rejects it): write «nàng» or the person's name.
5. Servant origin cnv (she is a cung nữ): L = mis / eun / a fellow maid; she addresses up through {xung}/{goi}.

## COVER (law 11; `python3 dev/test/dlgs_validate.py --cover`, review/road-dialogue 11ca7ef3)
| family | units | before | after | plays in game |
|---|---|---|---|---|
| rd old (hand-typed roads .4–.11) | 384 | 0 | 384 | yes |
| rd prem (composed premise .4) | 44 | 0 | 44 | yes |
| rd open (composed chapter openings) | 164 | 0 | 164 | yes |
| rd arc (shared / st / eg / tm) | 17 | 0 | 17 | yes |
| rd ALL | 609 | 0 | 609 (100 %) | |
| ALL families (side lines + roads) | 2685 | 2076 | 2685 | |
validator --strict: 2685 scenes, 0 errors, 0 flat.

## LAW-11 FIXES (lead, while folding)
| fault (found by) | scan | before | after |
|---|---|---|---|
| {goi}/{xung} in a narration line → nobody speaks it → the scene never resolves (dropped) (lead read of rd_cnv) | every content/dlg/*.md nar line | side lines 0, rd 35 (cnv 18, nc 9, td 8) | 0; validator rejects it |
| game words in a person's mouth («Đây là kết cục truyện xuất thân…», «chương này», «Sủng, Danh, Đức») (lead read) | regex on every rd line | 10 | 0; validator rejects «truyện xuất thân» / «chương …» |
| {v2} counted as a digit (writer RDW-A) | validator digit check | {v2} unusable | placeholders stripped before the digit check |
| L = mis in a cn life (dlgs-play: no scene resolved) — her mistress exists only while she serves (j42 srvM) | rd scenes with role mis | cn 1, cnv 13 | cn 0 (maid tells it); validator: mis only for cnv |
| a name she has not met typed in a line (dlgs-play j61 veil check) | dlgs-play veil check | pf 4 | 0 (by role: «vị tăng ấy», «một thương chủ Tân La») |
| law 6b name scan (lead): every capitalised name run in rd lines vs the game sources | 368 runs | 0 unknown people / places | — |
| dad scene typed {xung}/{goi} (address core would make him «vi thần») | rd scenes with L/R dad | 0 | validator rule |
Test fixes (dlgs-play, not game): the box title may be the j61 veil of an unmet court name («thái y», «Tổng quản thái giám»); the dialogue layer is `.kscn[data-vp-skip]` (a story card that shows its people in the LIVE kit ring `.kscn.kring` is the card, not a scene).

## WRITER PLAN (sonnet; brief dev/handover/briefs/b-rd-writer.md; file content/dlg/rd_<slice>.md on the handover branch)
| W | file | origin units (old + prem + open) | ~scenes |
|---|---|---|---|
| R1 | rd_dtq.md | dtq | 51 |
| R2 | rd_muoi.md | muoi | 52 |
| R3 | rd_cn.md | cn | 52 |
| R4 | rd_cnv.md | cnv (servant origin) | 52 |
| R5 | rd_nc.md | nc | 51 |
| R6 | rd_td.md | td | 50 |
| R7 | rd_ch.md | ch | 50 |
| R8 | rd_thd.md | thd | 51 |
| R9 | rd_pf.md | pf + the 17 arcs («*», st, eg, tm: `--o '*,st,eg,tm'`) | 67 |
| R10 | rd_bd.md | bd (8 old roads) | 82 |
Total 558. Lead folds each file (validator --strict, read 10 random, rebuild jdlgsd.js), then the gates.

## WRITERS
- B RD WRITER B (sonnet, session_01N1tNP2Np9FjuaTENKCVB5w): R4 rd_cnv.md 52, R5 rd_nc.md 51, R6 rd_td.md 50 = 153 scenes, validator --strict 0 errors; all three pushed. HANDOVER rd_td: last id done rd:rc-td-o14#open (slice complete, nothing left).
- Foreman B 08:22Z: RDW-A session_01N1tNP4LvMJG9uWS2NZ4ou7 (R1 dtq, R2 muoi, R3 cn) · RDW-B session_01N1tNP2Np9FjuaTENKCVB5w (R4 cnv, R5 nc, R6 td) · RDW-C session_01N1tNP5unp7XKs9SvrxrGPy (R7 ch, R8 thd) · RDW-D session_01N1tNP3ksEX5jCyKC35RTiW (R9 pf+arcs, R10 bd).
- R1 rd_dtq 51 (d673e73d) folded cbdc8fd4. R4 rd_cnv 52 (938a68d8): lead fixed 18 nar lines carrying {goi} (law 11 scan: side-line files 0, rd_* 18 → 0; validator rule added).

## LOG
- 11ca7ef3: all 609 folded (writers RDW-A dtq/muoi/cn polished cc9291f7 · RDW-B cnv/nc/td · RDW-C ch/thd · RDW-D pf+arcs/bd · lead tt); Fold dlgs-play of 415 units before the fixes: 20 FAIL / 16157 (all fixed above, targeted reruns PASS); full gates running.
- 984ed3e8 adapter + inventory (609) + validator rd. ecfe9831 style model tt 51 (validator --strict 0); dlgs-play rd sample 6 units Fold ALL PASS 236 (tt_co#4, tt_oan#7, tt_tranh#6, rc-tt-o05/o12/o13#open); shots looked at: speaker lit left, her dimmed right, title = speaker, card «Chính tuyến · … Hồi 1» after.
- Test note: the first hồi must be fired inside a tap (jdayq holds every card the game posts at dawn / under an activity; a card she opens herself — DQ.user — shows). Same as the game: storyActs67 go() runs inside her tap.

## FINAL (11/29 03:05Z) — review/road-dialogue c662bd3fdbd64db788138d9e87a6df75addfff15
Base: LIVE origin/main dfb37c08 (newest, merged 01:57Z) + sideline-dlg-6 528af5ca. Built files (index.html, sw.js) = rebuilt on the merge.
| gate | sha | result |
|---|---|---|
| dlgs-play Fold, all 609 rd units | cc06b6fc | ALL PASS 23781 |
| dlgs-play iPad, every 3rd unit | cc06b6fc | ALL PASS 7926 |
| dlgs_validate (2685 scenes) / rdlg-inventory --check / text-hygiene --static / dlgs-guard-scan / j72seeds | c662bd3f | 0 errors / ok (609) / PASS (0 new) / PASS / 256, 0 errors |
| quickcheck (alone) | 9d9f2199 | PASS |
| quickcheck (alone) | 480df684 | perf PASS (median of 3 new/live: render 345/312, tab 583/644, buổi 2137/2083, tasks>200 32/53); CORE: G4 95-next-dead 4 FAIL («B real» stale S.mg not healed within 2000 ms) |
| next-dead.js run alone, same sha 480df684 vs LIVE dfb37c08 | A/B | branch ALL PASS · LIVE ALL PASS (fold + ipad, B stale + B real) → the quickcheck FAIL is a 2000 ms wake under load, not this branch |
| rdc-play | a5ca44af | 1 FAIL tt_fixa L2 «rival same person while alive» [tt_fixa_9 v3 → tt_fixa_11 v17] |
| rdc-play seeded A/B (Math.random seed 7, tt_fixa 2 lives) | 480df684 vs LIVE | branch ALL PASS 31 · LIVE ALL PASS 31 |
| rdc-play full, fixed check | c662bd3f | ALL PASS 59 (03:26Z) |
| coop-e2e | a5ca44af | timeout / page closed — fails the same with the rd resolver disabled (A/B earlier); not this branch |
rdc root cause: jroad rdCast recasts a rival who died or left (design, jroad.js:9/64); the test compared with the alive flag of the LAST sample, which can be a chapter old (ch.10 may not use v). Test now records whether the OLD rival was alive at the moment of the recast (pa); game code unchanged. rdc runs with scenes OFF (lib/dlgs-off 'off'), so the road-dialogue engine is not in that path.
Fixes in this branch (all families scanned): tm96 old-love name never veiled (j61 k61Own); inventory rank pin; text-hygiene id skip + «từng muỗng» dup (= sideline-dlg-6); 5 new LIVE tests guarded via lib/dlgs-off (dress-contest-off, wx-garden-acts tap; kk78-hint-know, kk78-kri-ring, playstop-dayq off); j72 seeds merged per field (256/0).
Shots (g5): speaker lit left, her figure dimmed right, box title = speaker (or the j61 veil of an unmet court name), card follows; a scene never plays twice (.kscn[data-vp-skip]).
- LOG 03:05Z: SSK c662bd3f.
- LOG 03:26Z: rdc-play full on c662bd3f (fixed rival check) ALL PASS 59.

## REVIEW (B-ROAD-DIALOGUE BIG reviewer, FRESH, session_01N1tNP6EQkGtNxpQZZy58Sw, 11/29/2026)
PRIORITY #1 CHECK ('road-dialogue'): OD 24/11 ~10:05Z «STORY = DIALOGUE SCENES» | main 9732569c carries R-BUNDLE (sideline-dlg-6 engine jdlgs + side-line scenes), no road scenes | review/* road-dialogue c662bd3f (helper 6X94bVbz), no other road-scene branch | claims: helper + Foreman B ROOT 3 child 7. Reused: jdlgs engine, KIT §95 player, validator / dlgs-play / dlgs-off — no second engine.
KIT CHECK: reuses kitScene.open / kitScene.light / kitDialogue.play / kitTypeLine (KIT §95) through jdlgs dlgsPlay; no private frame / chip / row (law 9). kit-std-scan (quickcheck hook 96) total 6 ≤ baseline 28.
START_CTX ~4 % (1M window, estimate); rollover not reached.

### Branch / merges
review/road-dialogue c662bd3f → **review/road-dialogue-r1**: 79efb296 merge LIVE 53b5a1d0 · 23088026 merge LIVE 9732569c (LC41 unit D; carries R-BUNDLE sideline-dlg-6) · 97226d62 law-11 test guards. Conflicts built-only (index.html, sw.js) → rebuilt with build_site.sh; assemble.py module list no duplicates; no conflict markers.

### Gates (commands in the worktree; outputs pasted short)
| gate | sha | result |
|---|---|---|
| `DLGS_ONLY=<all 609 rd ids> node dev/test/dlgs-play.js <scratch> fold 8` | 79efb296 | ALL PASS 23781, 0 page errors |
| `DLGS_ONLY=<every 3rd rd id, 203> node dev/test/dlgs-play.js <scratch> ipadAir 8` | 79efb296 | ALL PASS 7926 |
| same, every 10th rd id (61) Fold + iPad, on the final merge | 97226d62 | ALL PASS 2381 (Fold) · ALL PASS 2381 (iPad) |
| `python3 dev/test/dlgs_validate.py --strict --cover` | 97226d62 | 2685 scenes, 0 errors, 0 flat; cover 100 % every family (rd old 384, prem 44, open 164, arc 17) |
| `node dev/test/rdlg-inventory.js --check` | 97226d62 | ok (609) — flaky ~1 run in 7, see FOLLOW-UP 1 |
| `node dev/test/text-hygiene.js --static` | 97226d62 | PASS (0 new) |
| `node dev/test/dlgs-guard-scan.js` | 23088026 → 97226d62 | UNGUARDED 8 → 0 PASS (fix below) |
| `python3 dev/test/j72seeds_validate.py` | 97226d62 | 256 seeds, 0 errors |
| `node dev/test/next-dead.js index.html fold,ipad` ALONE, branch vs LIVE 53b5a1d0 | 79efb296 | branch 8 PASS / 0 FAIL · LIVE 8 PASS / 0 FAIL |
| `bash dev/tools/quickcheck.sh` ALONE | 79efb296 | CORE GATES PASS (17 hooks incl. 95-next-dead FIX-6 PASS); open + old save PASS; perf step cut by my shell time limit → `node dev/tools/quickcheck.js` rerun ALONE: QUICKCHECK PASS (render 252/243, tab 434/448, buổi 1383/2171, tasks>200 26/24) |
| `bash dev/tools/quickcheck.sh` ALONE (final) | 97226d62 | CORE GATES PASS (hooks 17, 95-next-dead FIX-6 PASS, kit-std 6/28) · open + old save PASS · perf median of 3 FAIL on one number only (worst long task 3343 vs live 1903, limit 3045; render/tab/buổi/tasks all PASS) → perf rerun ALONE (`node dev/tools/quickcheck.js <worktree> <LIVE index.html> --runs 5`): **QUICKCHECK PASS** (median of 5: render 237/246, tab 450/482, buổi 1564/1579, tasks>200 28/27, worst task 2969/1962 under limit) |
| coop-e2e A/B | 97226d62 vs LIVE 9732569c, run side by side | both hang at the SAME step (53 ok each, after «each sees the other as a person» week 1, then no progress until the 1200 s timeout) — identical on LIVE |

### Helper A/B claims (checked myself)
1. quickcheck G4 95-next-dead: next-dead.js ALONE passes on the branch and on LIVE (table above); quickcheck ALONE on 79efb296 and 97226d62 has 95-next-dead FIX-6 PASS → the earlier FAIL was the 2000 ms wake under load. CONFIRMED.
2. rdc tt_fixa L2 test fix c662bd3f: test-only (dev/test/rdc-play.js, 2 lines). jroad rdCast (jroad.js:64) recasts only when rv67 fails, rv67 = rvOk67 = `alive && !out` (j67.js:45). The new check flags a recast when the OLD rival is still `alive && !out` at the sample = exactly the game's own rule, so a real wrong recast still FAILs; the old check used the last sample's flag (can be a chapter old). Correct, hides no bug. CONFIRMED. Helper's full rdc-play on c662bd3f ALL PASS 59.
3. coop-e2e pre-existing: same hang at the same step on bare LIVE 9732569c (no road scenes) and on the branch → not this branch. CONFIRMED.

### Laws touched
- law 9 KIT: scenes only through KIT §95 (shots: box title = speaker, kind chip, ✕-free typed line, figures painted by the kit). PASS.
- law 6b REAL PEOPLE: dlgsRdAct resolves every role to the living person the road shows (rv67/qOn/A6/dad67/man67/srvMis67/enemy foe); a role with nobody → no scene, card as before. Names in lines checked against game sources (Ô Cửu, Kim Hựu Thành, Bạc Đồ, Thọ Khang cung, Minh Châu, Thận hình ty all exist in jrd_* / jgedata). PASS.
- law 7 + VANPHONG: 36 random scenes read across all 11 files (dtq muoi cn cnv nc td ch thd pf bd tt + arcs) + scans: 0 digits, 0 %, 0 odds words, 0 «bạn»/modern words, 0 «chương/truyện xuất thân» game words (the «điểm/chương/sủng» hits are trang điểm / tấu chương / ân sủng). xưng hô by {xung}/{goi} resolved per speaker (maid → «Tiểu chủ», emperor never says his title, dad «cha / con»). «cảm ơn» ×6 kept: the word is used across LIVE game text. PASS.
- law 4: no typed numbers (validator digit check; «mười ngày» is the road's own text in j67). PASS.
- law 11: helper's family fixes verified (nar {goi} 35 → 0 + validator rule, game words 10 → 0, mis only in cnv). Reviewer fix: LIVE 9732569c brought 8 tests that meet side-line / road scenes unguarded (contest-thitam, contest-thitam-video, dlg-clip-reach, family-gift, giftin-like-scan, row26-defect-tap → off; flight-mem, flight-offline → tap) — guarded the same way as the other 554; dlgs-guard-scan 8 → 0. (LIVE alone shows 13 unguarded; 5 were already guarded on this branch.)
- old saves: quickcheck old-save step PASS (LIVE build save → new build loads, plays a buổi); a chapter already past its first hồi never gets a scene (dlgsRd checks A.i===0 and no hist).
- co-op: rv() skips v.coop; the card lives in the seat's own Q.

### Shots (scratch, outside git; looked at 3×)
Fold 755x1000: rd:bd_hoa#4 (maid lit left, her dimmed right, title «Thanh Đại», «Tiểu chủ đã đến…», card «Chính tuyến … Hồi 1/3» after), an emperor scene («Hoàng thượng», «Trước khi về, sứ…»). iPad 1180x820: maid scene «Thúy Vi» → card «Chương 1 · Mắt của Hoàng thượng». No overflow, no cut text, figures whole.

### FOLLOW-UP (not blocking, test-only)
1. rdlg-inventory --check is flaky (~1 run in 7–12): the hồi texts read the dealt random life (jrd_cnv CNV_MT / CNV_MOK «has a living mistress», jrd_td «foe alive», TDVAO …), so `t`/`g`/`first.t` strings differ between runs; a seeded Math.random around start() did NOT make it stable (other state / timing). Suggest: --check compares only structure (id, kind, o, roles, ws, first.b/w) or pins a fixed life. Rerun passes; never a false PASS.

### VERDICT
**PASS** review/road-dialogue-r1 97226d62ec917d3ac7d4bead4fe3acee340a9904 (ancestor = LIVE 9732569c; R-BUNDLE / sideline-dlg-6 already inside LIVE).
WATCH (not blocking): worst long task on the perf smoke is higher than LIVE in 2 of 3 quickcheck runs (median 2969 vs 1962 ms, under the gate) — the lander's own quickcheck decides; if it trips, rerun perf alone (--runs 5) before reading it as real.
LIVE MOVED after the gates (05:33Z): origin/main 9732569c → c73c7c5d (LR-RULES-6 E2+oan, LR-RULES-4 unit Q / P2: E-tier, playstop-dayq2, b-qcard-reload). Trial merge of 97226d62 + c73c7c5d (local 6ec9a122, NOT pushed): conflicts built-only (index.html, sw.js; rebuilt); dlgs_validate --strict 2685/0, rdlg-inventory --check ok, text-hygiene --static PASS, j72seeds 256/0; dlgs-guard-scan UNGUARDED 8 = c73c7c5d's own new tests (bac-twin-scan, j70-tier, kyngo-oldsave, tier-b14-oldsave = card → off; playstop-q2, qcard-reload-scan = turn drive → tap; d-ps-maid, d-ps-oan-sweep already tap scenes themselves — scan does not see it, mark EXEMPT or tap). LIVE c73c7c5d alone shows the same family. A full quickcheck on that merge (~35 min) does not fit before the 06:00Z freeze → lander restacks onto newest LIVE (built-only), guards those tests the same way as 97226d62 (law 11), and runs its own quickcheck ALONE.
★ FOR MAIN 195 / LR-RULES-5: LAND READY review/road-dialogue-r1 97226d62ec917d3ac7d4bead4fe3acee340a9904 (BIG; road dialogue scenes; lands AFTER sideline-dlg-6 / R-BUNDLE — already in LIVE; base LIVE 9732569c)
