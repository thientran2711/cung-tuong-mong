# RV-E2-55 — review/e-n15-phuc 05098b7f (E2-N15-PHUC-5, fix r5 for RV-E2-39) — VERDICT: **PASS 7032a3d1 ★ LAND READY**
RV-E2-55 = session_01DgYSWkbJELvCRAo2V4Fan2 · depth 1 · START_CTX ~3 % · opus · BIG · coordinator FOREMAN E2 (brief from root session_01DgYSWpT1GTKx722DqbNmqB; now root-c1 session_01DgYSWnTfenCcHiR8z79tmA) · 01/12.
PRIORITY #1 CHECK: OD N15 «Phúc duyên» deck rows L2740–L2763 (rulings in reports/e-n15-phuc*.md) | main LIVE cda4109c (no e-n15-phuc on it) | review/e-n15-phuc 05098b7f (author r5) + review/e-n15-phuc-rv-e2-r4 2efe0717 (rv base) | claims E2-N15-PHUC-5 session_01DgYSWo9otbm3aBNTZ2eMkD (author, done); no other reviewer on it.
KIT CHECK: r5 touches no markup (memo + test only); reuses kitRows / kit option cards / kitCancelIx ✕ / kitStageRail / k3r row / hud2 chip as in RV-E2-39; checklist dev/kit/KIT_CHECKLIST.md; kit-std-scan hook 96 (Fold + iPad) on the merge: **total 0 (baseline 28) PASS**.

**Review branch review/e-n15-phuc-rv5-e2 7032a3d1** = 05098b7f + merge LIVE cda4109c (conflicts index.html / sw.js only, both rebuilt with dev/site/build_site.sh; assemble.py auto-merged = main's list + jbalcd.js, jcard.js last). Descendant of origin/main cda4109c → fast-forwardable. No code change by me.
Diff vs LIVE (dev/build): jcard.js +224, jbalcd.js +18, j19.js / jk3.js / jpoison.js small hooks, assemble.py list (+ tests, robot tools, built files).

## RV-E2-39 item 1 — perf tab: CLOSED
- Code read (jcard.js): `CDM` Map exists only while renderHUD / renderStage / renderPanel run (cdMemoWrap; nested parts share the outer pass; `finally` sets it null). cdHand / cdPick memoised per holder (+ act + side). cdMemoOff() at the head of cdTok, cdSpend, cdDraw and in the Ân tình fade. Only other deck write = `t.at="used"` inside cdSpend (after the clear) and `p.cd=` on a lazy new deck (no memo entry yet). The roll paths (runAct → cdScope / odA outside render) never see CDM.
- **Staleness probe (mine, scratch /home/user/wt/rv55-probe/chk.js + stale.js)**: a copy of the merged page with a checker: every memo read inside a pass is re-computed fresh (cdHand0 / cdPick0 logic) and compared; counts rolls (cdScope / cdSpend / runAct) and S changes inside a pass, and nested render / goTo / presAll / nextBuoi / endTurn inside a pass. Driver: real NPC ticks (rivalsTurn + agFlush + monthTick), S.th flipped 100 ↔ 0 every 2 weeks (Thái hậu gate on/off), guard + công cards pushed into her hand, 2 random acts of hers per week, 12 tabs rendered after every tick and act, **save + loadSlot every 10 weeks**. 4 seeds (3, 11, 29, 41), 159 weeks, 316 acts, 15 save/loads, 5 856 render passes, two lives ended in real deaths (lãnh cung starvation, poison sentence):
  | memo pick reads | memo hand reads | **stale (memo ≠ fresh)** | rolls inside a pass | S changed inside a pass | nested render/goTo/presAll/nextBuoi/endTurn in a pass | page errors |
  |---|---|---|---|---|---|---|
  | 116 126 | 41 997 | **0** | **0** | **0** | **0** (seed 41 run, 744 passes) | 0 |
  → shown == applied holds; deck change, NPC plays, save/load all clear or re-key the memo.
- **Co-op seat swap (TH.withSeat, S=sb)**: by code: render / save are NOOP inside a seat context; renderStage runs there but opens its OWN pass with S=sb (withSeat is never entered from inside a render part: the only render-side caller presAll runs in the render() wrapper BEFORE the parts, and the probe saw 0 nested render / presAll / goTo inside a pass). The memo is keyed by object, so the guest's S and the stand-in are separate keys. No stale path found. (Live co-op tests need the Worker URL; not run.)
- card-deck.test on the merge: **ALL OK, 149 checks** (144 of RV-E2-39 + 5 memo checks). card-npc-play 36 months: exit 0 · her side 11 · NPC cards 23 · lines naming her card 11 · NPC CÔNG on her 7 · NPC↔NPC 16 · page errors 0.
- **Perf A/B, interleaved, idle box, `node dev/tools/quickcheck.js <rv wt> <LIVE cda4109c index.html> --runs 5` (iPad CPU×4), 3×5 — ALL PASS** (gate = live + max(add, ratio)):
  | run | render new/live | **tab new/live** | buổi new/live | tasks>200 | result |
  |---|---|---|---|---|---|
  | qc1 | 245/211 | **356/341** | 1487/1605 | 23/23 | PASS |
  | qc2 | 230/205 | **306/364** | 1463/1770 | 22/21 | PASS |
  | qc3 | 232/235 | **342/318** | 1366/1566 | 21/20 | PASS |
  Per-run tab ms new: 289 391 321 452 345 · 312 300 335 319 300 · 312 357 339 362 342; live: 340 313 364 349 342 · 364 361 330 397 455 · 303 312 318 417 472. The RV-E2-39 +110 ms tab gap is gone. Old LIVE save loads + plays a buổi on the branch every run (open 1.8–2.0 s, 0 errors). Note (not gated fault): render is +12–16 % in 2 of 3 runs (well inside the gate, the same as before the memo).

## RV-E2-39 item 2 — hook 96 text runtime: CLOSED (pre-existing family)
Both builds, same seeds (fold:sens:11, ipad:sens:21), each served over http, QC_NOISE_MIN=25:
| build | text-hygiene runtime | NEW |
|---|---|---|
| LIVE cda4109c | 2 814 lines · TEXT-HYGIENE FAIL 2 | 2 «))» bracket lines (Báo đúng ngày … Nguyệt sự) |
| branch 7032a3d1 | 2 712 lines · TEXT-HYGIENE FAIL 2 | 2 long [resrow]: «Để lại dấu vết; … đã trông thấy» (73>70), «Hoàng hậu … đang chạnh lòng, vì … khen» (84>70) |
The starter-deck draw shifts the RNG, so the same seeds play different lives (as the author found). The branch's two lines come from builders it does not touch (j40 / j51 / jcover and j68g / j68sd / jdlgsd / jemo / jrd_cn / jtone_b5: `git diff origin/main` on them = empty), no card words in them, and the author's LIVE f6fbea44 run showed the same [resrow] 73>70 family → **pre-existing, not this branch**. Hook 96 FAILs on LIVE too (rc 1 both). noise-day ADVISORY on both (same over-budget channels). FOR MAIN: text-hygiene owner (resrow > 70 family + «))» family).

## RV-E2-8 / RV-E2-39 items stay closed
card-deck ALL OK (one-core BAL.cd in jbalcd.js, spend scope on every ACTX road, every poison road hooked, hộ mệnh odds ≤ BAL.odds.hi, crisis cards, act face Tốn/Kèm, Ân tình fade, NPC identity decks + Thái hậu gate, kit rows + ✕, old save / starter / save-load); card-npc-play OK (item 12); robot item 9 untouched (r5 changes no rule or number: memo only, rolls never read it — probe rolls-in-pass 0).
Laws touched by r5: law 4 (no number added; BAL untouched) OK · law 3 shown == applied (staleness 0) OK · law 9/11 no UI change; kit-std 0 OK · law 1 NPC plays counted both ways OK.

## WATCH for sếp (note only, no tune)
Lãnh cung (ever sent) pooled from RV-E2-39: LIVE 2/134 vs branch 7/127 (p ≈ 0.10) — direction the same in both robot runs; not proven real. Not re-run here (r5 changes no rule).

## Housekeeping
- dev/test/rt-serve-build.sh not used. Scratch only: /home/user/wt/rv55-out, /home/user/wt/rv55-probe (no shots taken: r5 has no UI change; RV-E2-39 looked at Fold + iPad stills of every card screen). Worktrees rv55 / rv55-live / rv55-ho removed after the push.
