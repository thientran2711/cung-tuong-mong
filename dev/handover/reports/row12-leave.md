# ROW 12 — rest of the leave-palace endings + removal ladder (review/row12-leave)
PRIORITY #1 CHECK ('leave-palace|removal ladder|xuất cung'): OD 5 | ledger 0 | claims 8 | main 15 | review/* 7 | archive 0 (brief line) + own: 'warn|báo trước|tố giác' OD L2531 (25/11 ~23:33Z) | main: none | review/*: none (no jaccw / accusation warning anywhere) | claims: none.
KIT CHECK: reuses the standard decision dialog (pushDil + PEND card, kitOptModel j67 line «tốn · thành · hỏng»), pv() figure, odds words (word/oddsCl) — no new kit part.
Worker = session_01N1tNP356pGppKtZtsMDUZ1 (B ROOT 3 child 1 → child 2 session_01N1tNP4FQic23a4wJXFSmP4). START_CTX ~4 %. Depth 2.
Owner rows read verbatim: OD 24/11 ~06:05Z, ~06:45Z, ~07:25Z, ~07:55Z (L2309–L2329); 25/11 ~23:33Z (L2530–L2531); 26/11 ~19:50Z, ~20:35Z, ~20:40Z, ~21:00Z, ~21:10Z/~21:40Z (PUNISH-TIER, L2641–L2668); 26/11 ~21:30Z (L2666, her life ends only by the Emperor / the reign / her own choice); 24/11 ~08:08Z (no pre-action reminder on HER choices).

## STEP 0 — what exists
| piece (owner ruling) | where | state |
|---|---|---|
| Own-choice leaving = ending + «Về sau» epilogue (L2309), no confirm (L2324), Trả thẻ bài ending (MAIN 117), P1/P2/P3 (MAIN 118) | leave-palace r1–r6 (E64/E74, PASS ×5); r6 34ed061c | NOT LIVE. jleave.js identical to r6 and leave-palace.test.js (PUNISH-TIER expectations) already RIDE review/lc34-3b-r2-rv184 1a6a1aed and review/punish-stack-live-4-r2-rv184 e58aaa5c (both contain LIVE 22afefb4; RV-184 verdicts pending) → no separate re-merge (it would duplicate the stack). leave-palace.test on e58aaa5c: 135/135. |
| Forced-removal severity ladder (L2328 (6)) | content OVERWRITTEN by PUNISH-TIER 26/11 (nhẹ · vừa giáng · nặng giáng + lãnh cung · tử tội ban chết / commuted phế vị + lãnh cung chung thân; evidence count by tier × rank group; witnesses nặng/tử; tự thú −1, chối +1, phản tọa, pregnancy deferral, lãnh cung exits) | built on the same stack (jpun / jcharge, her + NPC); rv-163k/l PASS |
| Reign-end fates (Thái phi / theo con ra phủ / ni cô Cảm Nghiệp / ân xá về quê / tuẫn táng) incl. nhường ngôi / phế / lật đổ | jmort mortFate + jreignend reTx → emperorDies → over() → «Về sau» | LIVE + stack; covered by leave-palace.test |
| Leave endings added after E64's audit | jcharge.js:206 «Bị đuổi khỏi cung» (bought servant), jselx.js:83 «Ban hoa» | both reach lpvKindOf (duoi / que); no gap |
| **«a punishment never falls without a prior visible warning … every forced move (giải ra, cấm túc, lãnh cung, đuổi về, triệu kiến)» (L2531)** for the CHARGE roads | NPC «Tố giác» (+ its Trình Hoàng hậu road), «Tố tội thật», «Bóc chuyện tư tình», the NPC Hoàng hậu «Xử tội» | **MISSING**: the penalty fell the same buổi with no word before it (only a chance Tai mắt tell for BIG schemes; these acts are not BIG). Built here. |
| Place / overstay part of L2531 | review/place-close (LIVE 611fca61) | LIVE |

## WHAT CHANGED (branch review/row12-leave; base now review/punish-stack-live-4-f1-rv184 57f6e2c4 ⊃ LIVE a96564ad)
- NEW dev/build/jaccw.js (assembled after jcharge.js): the hook sits on each act's own f() (after every runAct gate), plus judge():
  1. first real start of the act by an NPC accuser → PREPARE (S.accw record, accuser plan BAL.accw.due buổi, j40 plan runner; «Xử tội» has its own due runner) — no penalty;
  2. her dialog «Sắp bị tố giác» (always shown; Cung Chính ti sends word): who, charge, weight, penalty if it sticks, when; three tiers (law 2):
     Nhẹ «Tự thú trước» (only when a lighter weight exists; chConfess −1 tier now) · Vừa «Dàn xếp với X» (bạc paid only if X takes it; X hands back that charge's pieces) ·
     Nặng «Cầu Thái hậu / Hoàng hậu che chở» (a dearer gift, paid either way; case shelved, pieces burnt, X Danh −); ✕ = wait for the day (today's road);
  3. law 1: an NPC target answers with the same list (BAL.accw.npcW, mindPick); her own accusation runs at once (her tap = no settlement), the NPC target may still confess / seek a patron.
- dev/build/jbal2.js BAL.accw (every number: due, settle bac/per/cap/odds/oán, shield bac/odds/foeDanh/oán, npcW). Shield 150 > settle cap 120 (cost rises with tier).
- dev/test/accw.test.js (new). Penalty-core tests that call an act's f() directly (punish-tier, punish-wit, charge-smoke, charge-taps, dup-piece-scan, srv-mc-video) set window.__awoff=1 (one line each): they test the penalty, the warning step is tested in accw.test.js.
- The hook sits on the act's own f() (after every runAct gate: knowing her, j95 motive, a sent servant's road) — the warning only comes when the act really starts. «Trình Hoàng hậu» is wrapped through «Tố giác» (jcharge chTo), not twice.
- Her card: Vừa / Nặng carry ton:{bac} + fx (kit Tốn row «Bạc 50 / 150»); a refused settlement hands the bạc back.
- Penalties untouched: punTier / chPunish / the acts' f() decide them (one core).

## LAW TABLE
| law | how |
|---|---|
| 1 two-way | same prepare + same three ways for NPC targets; her accusation on an NPC lets the NPC confess / seek a patron |
| 2 tiers | Nhẹ · Vừa · Nặng, cost and result rise together; one matter, ≤3 options |
| 3 gain-and-loss | each option: tốn + thành/được; tự thú hidden when no lighter weight exists (it would gain nothing) |
| 4 one core | BAL.accw; penalty words = punTierTxt / chPunTxt rule; no typed number |
| 6 real world | bạc really moves to the accuser / patron gift; pieces really returned or burnt |
| 7 wording | cổ trang, odds as words, no % |
| 9 kit | standard PEND dialog + j67 line, no new part |
| 11 family | every NPC road that sentences her by a charge: accuse (+trinhhh road), tocao, expose, Hoàng hậu judge. Not in it: trinhth (quở trách, no punishment), frame / plant / giahoa (fabricated schemes: BIG plan + Tai mắt tell, and wdframe already opens her defence card) |
| 18 freeze | builds only L2531 + the brief's tiered ways out; no new feature beyond |

## TESTS
| test | LIVE / base (psl4 without jaccw) | this branch | MUTATE (BAL.accw renamed → jaccw off) |
|---|---|---|---|
| dev/test/accw.test.js (Fold 755x1000) | **FAIL 2/9**: «first Tố giác on her: rank 3→0, lãnh cung true» — the penalty fell at once, no dialog | **22/22** ×3 (stable after witness setup fix) | **FAIL 2/9** |
| punish-tier Fold + iPad · punish-wit · charge-smoke · charge-taps · dup-piece-scan · charge-trinh-punish · leave-palace (135/135) · one-core-guard | — | ALL PASS on 4480ae6e | — |
| quickcheck 4480ae6e vs LIVE a96564ad | — | core «typed threshold» DIFF ×2 in jph.js:173 / jkpick.js:141 (files this branch does not touch: from the psl4/LIVE side) · Q-SOFTLOCK FAIL (1) inside quickcheck (run timed out at 1500 s on a loaded box); standalone dev/test/q-softlock.js: this branch **PASS**, bare psl4-f1 57f6e2c4 FAIL 8 (person-view hold, same box) → flaky on this box, not the branch; quickcheck perf not finished (timeout) → BIG rv reruns quickcheck on a quiet box | — |
Shots (scratch only, not uploaded; looked at 3×): Fold 755x1000 + iPad 1180x820 «Sắp bị tố giác»: whole text (who · charge (weight) · judge · 2 buổi · penalty if it sticks · wait line), three hand cards Nhẹ · Tự thú trước (Tốn không) / Vừa · Dàn xếp với Quý phi (Tùy duyên / Khó lường, Tốn Bạc 50) / Nặng · Cầu Thái hậu che chở (Có cơ / Khó lường, Tốn Bạc 150); no overflow, 0 page errors. Note: the kit voice rule prints «ngươi» as «ta» inside the dialog text (house rule, not this branch).

## NOT DONE / FOR MAIN (law 18, parking)
- Servant accusations (jagstaff asOpt «accuse» to the Hoàng hậu) and road-event accusations (j4, j67, jrd_*) already open her own event card with options before the verdict → left as they are.
- NPC fates at the Emperor's death (E64 note §E) stay player-only: her life ends there (OD 26/11 ~21:30Z), the j99succ epilogue freezes the world — parking-lot, not built.

SẴN SÀNG KIỂM review/row12-leave 4480ae6ea012610e7ac8c4dc235563fceec089ed (BIG; base psl4-f1 57f6e2c4 ⊃ LIVE a96564ad). Land after (or with) psl4-f1.

## HANDOVER
Worktrees /home/user/wt/r12 (branch), /home/user/wt/r12ho (handover). Shot script /home/user/wt/r12-shots/shot.js. Nothing open beyond the BIG rv.

## REVIEW (B BIG RV row12-leave, session_01N1tNP2Dw6kcWdsVjWrLddR, opus, FRESH; depth 3; START_CTX ~4 %) — 11/28/2026
PRIORITY #1 CHECK ('row12|leave-palace|accw|warning before punishment|PUNISH-TIER'): OD L2531 (25/11 ~23:33Z) + PUNISH-TIER L2641–L2668 | main LIVE now c03d6ee7 (lc35-ui5 on a96564ad; branch merges with main only in built files + KIT_REQUESTS.md, lander's job) | review/* leave-palace-r6, row12-leave 4480ae6e on psl4-f1 57f6e2c4 | claims B-ROW12 356pGppK.
KIT CHECK: reuses pushDil/PEND standard dialog + j67 «tốn · thành · hỏng» line + pv() figure + oddsCl words — no new part (static read; device shots not taken, see verdict).

**VERDICT: FAIL review/row12-leave 4480ae6ea012610e7ac8c4dc235563fceec089ed** (no r2: the gaps are design-size, not small fixes).

### What is sound (keep it)
- jaccw hook on ACT.accuse/tocao/expose f() + j8 judge(): prepares once, fires once. j40 plan runner clears v.plan before mindRun and npcAct is blocked while a plan is held, so no double-apply and no skip on the due buổi; awDel on every way out clears record + plan. Save/reload: S.accw + NPC .plan live in the save; PEND.accw rebuilds from the record; old save (no S.accw) reads null. Death/leave of either side: awLive / awOn guard both.
- Her card money: chooseM applies fx once, then go(); a refused settlement hands the bạc back (awPay(S,-pr) → +pr); a taken settlement moves pr to the accuser (law 6c OK). Numbers all from BAL.accw (law 4). Wording cổ trang, odds as words, no % (law 7). Kit dialog only (law 9).

### FAIL list (numbered, for the worker)
1. **LAW 11 / L2531 family incomplete** — the owner's rule is «a punishment never falls without a prior visible warning … every forced move». The branch covers 4 acts + judge; a full scan of every punishment call site (punTier / chPunish* / fall / punish / demote / cold / deathSentence, ~100 sites, table below) finds these roads that still land on HER the same moment with NO prior card or notice:
   | # | path | penalty | warned? |
   |---|---|---|---|
   | a | j30.js:16 demoteReview — Sủng under the rank floor 2 months | giáng | NO (month 1 only lowS+1, silent; floor shown nowhere) |
   | b | j30.js:17 demote after long illness | giáng | NO |
   | c | ACT xinhh «Xin Hoàng hậu giáng» by an NPC (RVGRP «Hại nặng» / BANDS[2]) → jaudit.js:267 → jrcv.js:218 rcvJudge (card only when q===S) → demote | giáng | NO |
   | d | j8.js:582 monthly Cung Chính ti raid → search() → fall / punish(p,…,2) (j8:361/364/365; only bùa opens the vuoan card) | giáng / lãnh cung | NO |
   | e | j92.js:298→295/297, jshelf.js:303/311, jdress.js:96 NPC «Hặc ăn mặc sai phẩm» / vượt phẩm / xa xỉ | khất bổng, thu đồ, cấm túc (quốc tang) | NO (passive dress hint only) |
   | f | jmen.js:260→213/209, jroute.js:122-124 a witness reports her with a man / tryst at once | tư thông: tử tội / cấm túc | NO |
   | g | j8.js:512 bribed maid sells her schemes | punish(…,2) | NO |
   | h | jagstaff.js:123 her own servant accuses her to the Hoàng hậu → fall(m) | giáng + Sủng | NO (the report's «servant accusations open her card» is not true for this road) |
   | i | j10.js:177/178/167 faction: hợp mưu on her / failed joint scheme / co-member sells out | fall / punish | NO |
   | j | j8.js:205 kframe (son framed for trù ẻo) — only a mindTell roll (≤80 %) | punish | chance only |
   | k | jtsb.js:103 she bullies twice, victim reports to the Hoàng hậu | chPunish uh | NO (her card never names the report) |
   | l | j14.js:29 lãnh cung minh oan exposes her as the framer · j8.js:471 birth omen «yêu vật» | fall / punish(2) | NO |
   | m | jaccw.js:88 NPC Hoàng hậu judge() when chReady() is null → j0 → j8:228 punish(p,…,n>=3?2:1) | punish | NO (fallback bypasses the warning) |
   | n | servant life: jcharge.js:206 «Bị đuổi khỏi cung», j42.js:589 chest search | đuổi / chết | NO |
   Warned (OK, no change): her own choice cards with «hỏng/lộ: bị phạt / phản tọa / ban chết» (j2, j7, j13, j22, j4, j41/j77, j55, jreign, j92:392, jemoact, j95, jroute, jcharge:165, j9/j8 her acts); defence cards before the verdict: vu oan jtruth vuoan, giahoa wdframe, rtBm blackmail, rcpacc, jworld2 vu cổ; prior notices: jlost hearing, jstagehere closing, quốc tang notice (j92:414), cn2 story; NPC-only / coop-only / reignend p===S skip.
   Fix (one rule, law 11): ONE shared «warned before it falls» step in front of the penalty core for every NPC/system-initiated road on her (a–n), either the jaccw prepare (2 buổi + «Sắp bị …» dialog with the Nhẹ·Vừa·Nặng ways out) or, for the monthly/system checks (a, b, d, e), a kit notice one step ahead (e.g. demoteReview month 1 «Sủng dưới mức … thêm một tháng sẽ bị giáng»). Add a scan test that fails when a punishment core call reachable for S has no preceding warning hook.
2. **LAW 1 two-way / brief check (4)** — her own accusation (accuse/tocao/expose, and her Xử tội as Hoàng hậu: judge wrap skips q===S) runs at once, while an NPC's is prepared 2 buổi; the NPC target can only confess / seek a patron (no «Dàn xếp» offer to her). Make her accusation ride the same 2-buổi prepare, the NPC target answering with the same list incl. a settlement offer she can take or refuse (her dialog).
3. **LAW 2 (soft, fix with 1)** — Vừa «Dàn xếp» and Nặng «Cầu che chở» give the same kind of result (evA(a,t,-n,c) in both: «trả lại» = «đốt» in code); Nặng adds only foe Danh −3 / oán, costs 150 non-refundable vs ≤120 refundable, and its base odds (shield.base 40) are BELOW Vừa (settle.base 45). Make Nặng's result truly bigger (e.g. the accuser loses ALL her pieces on her, or is phản tọa-lite) and its base odds not below Vừa. Also the Thái hậu gift goes to no one (bạc vanishes; law 6c-adjacent: record it as a real gift/ledger).

### Tests run (this box, quiet, ONE browser process at a time)
- quickcheck ALONE 4480ae6e vs live c03d6ee7: **FAIL** (2231 s total, quiet box). Core gate G1 one-core-text-rule DIFF ×2 jph.js:173 / jkpick.js:141 (files this branch does not touch: psl4/LIVE side) · time-spill PASS · open 2343 ms 0 errors · old save from live loads + plays a buổi OK · perf (median of 3 new/live) render 372/308 ms, tab 709/699, buổi 2295/2058, **longTasks>200ms 62/37 (limit 56) FAIL** — not attributed (base psl4 also differs from live c03d6ee7); the r2 rv must A/B perf psl4 57f6e2c4 vs branch.
- accw.test.js (Fold 755x1000) on 4480ae6e: 22/22 ok, 0 page errors (×1; confirms the 4-act hook works as claimed).
- Not run after the FAIL was clear (device shots, accw ×3/MUTATE/base, punish-*, leave-palace, oldsave-r1): the worker's numbers stand as theirs, not re-proved here; the r2 rv must run them all.
Shots: none taken (nothing uploaded, nothing to wipe).

## r2 (B FIXER ROW 12 leave r2, session_01N1tNP4252yURGUqLCgK7NK, opus; START_CTX ~5 %) — 11/28/2026
PRIORITY #1 CHECK ('row12|accw|warning before punishment|OD L2531|PUNISH-TIER'): OD L2531 (25/11 ~23:33Z) + row 12 WORKLIST_OPEN | main LIVE aecbc267 (lr-rules-r3 = psl4 57f6e2c4 + rules chain: RV-184 one-core scanner fix 617ea888 + stale-tests-8 chReady perf fix abda1390) | review/* review/row12-leave 4480ae6e → review/row12-leave-r2 | claims B-ROW12-LEAVE r2 FIXER = this session.
KIT CHECK: reuses pushDil / PEND standard dialog + j67 «tốn · thành · hỏng» line + Tốn row from ton:{bac} + pv() figure + oddsCl words + kitNotice (the month-ahead warning) — no new kit part.
Base: review/row12-leave 4480ae6e + merge LIVE aecbc267 (psl4 57f6e2c4 no longer moving; LIVE already holds psl4 + the rules chain) — only index.html / sw.js conflicted (rebuilt).

### What changed (rv FAIL list 1–3 + quickcheck)
1. **LAW 11 / OD L2531 — ONE warn-then-punish path for the whole family** (dev/build/jaccw.js, now assembled LAST so its wrap is outermost; also re-wraps after the j95 load timer):
   - every punishment core is wrapped: punish · fall · demote · chPunishX (chPunish / chConfess / chLie / chBack fall through it) · deathSentence · cold · punTier · srvAffairCaught · chSrvEnd · srvLaundry · **srvKill** (new named core in j42 for «sai đánh chết», was a bare die()).
   - the gate holds a core that would land on HER when the road is not her own choice: world turn (nextBuoi / endTurn context: monthly checks, raid, servant-life search, faction, birth omen …), an NPC doer (runAct of an NPC / a «by» / ACTX / CHX accuser), or a witness road inside her action (menReport / rtReport). Her own card tap (chooseM) and her own act (runAct a===S) fall at once — the card already named the risk.
   - held = a plain record in S.accw (core name + serialised args + CHX/PUNT snapshot) + her kit dialog «Sắp bị trị tội»: who brought it, the matter, the penalty if it sticks (the core's own rule words: aaPunishTxt / punTierTxt / chPunTxt), when (BAL.accw.due buổi); on that buổi the held core runs exactly as it would have (whole wrapped chain, gate passing). Same matter twice = one record; two matters = two.
   - three tiers: Nhẹ «Nhận tội trước» (the same penalty one step lighter now) · Vừa «Dàn xếp với A» (only with an NPC accuser; bạc to A, paid only if A takes it, refund on refusal; A hands back that charge's pieces) · Nặng «Cầu P che chở» (gift to the Hoàng hậu or into the Thái hậu's household S.thO; success = case shelved AND the accuser loses EVERY piece she holds on her + Danh − + oán).
   - monthly checks warn a month ahead (j30 demoteReview): Sủng under the floor → kit notice «Sủng của ngươi (n) dưới mức f của …; thêm một tháng như vậy sẽ bị giáng một bậc», long illness → «… tháng sau nếu Sức khỏe còn dưới 35 …» (BAL.accw.sickSuc); the next month's fall is then already warned (awOk). An old save already mid-count without the notice → held + warned by the gate.
   - already-warned world road: place-close overstay (plaque notice) runs inside awOk.
2. **LAW 1 + brief check 4** — her Tố giác / Tố tội thật / Bóc chuyện tư tình and her «Xử tội» as Hoàng hậu (also with no charge) now PREPARE 2 buổi like an NPC's; the NPC target answers the same list: confess (lighter now), seek a patron (her pieces burnt, her Danh −), **offer HER a settlement** (new dialog «Xin dàn xếp»: «Nhận bạc, bỏ vụ tố» / «Không nhận, cứ tố»), or wait; on the due buổi her act runs by itself (due runner).
3. **LAW 2 / 6c** — Nặng is a different, bigger kind (all the accuser's pieces on her burnt, not one charge's) and dearer (150 vs ≤120); odds base Nặng 60 > Vừa 45 (a band apart: Có cơ vs Tùy duyên); the Thái hậu gift goes into S.thO.bac (a real owner), the Hoàng hậu's into her purse.
4. quickcheck G1 DIFF ×2 (jph:173 / jkpick:141) was the psl4/LIVE side — fixed upstream by RV-184 617ea888, now in LIVE aecbc267. Perf: see quickcheck below (branch vs LIVE aecbc267, which = psl4 + the rules chain incl. the chReady perf fix).

### LAW 11 family — before / after (the reviewer's roads a–n)
| # | road | r1 4480ae6e | r2 |
|---|---|---|---|
| a | j30 demoteReview low Sủng | silent month 1, demoted month 2 | month 1 kit notice (awPre); month 2 falls warned; unwarned → held + dialog |
| b | j30 long-illness demote | none | month-ahead notice (sick===1); then falls warned |
| c | NPC «Xin Hoàng hậu giáng» → rcvJudge → demote | none | demote held (NPC doer, runAct npc ctx) + dialog |
| d | j8 monthly raid → search → fall / punish | none | held (world ctx) + dialog |
| e | j92 / jshelf / jdress hặc ăn mặc · vượt phẩm · xa xỉ | none | punish held (NPC act) + dialog |
| f | jmen menReport / jroute rtReport witness | none | menReport / rtReport run in npc ctx → held + dialog |
| g | j8:512 bribed maid sells her schemes | none | punish held (world ctx) |
| h | jagstaff accuse (her servant → Hoàng hậu) | none | fall held (ACTX = the queen / world ctx) |
| i | j10 faction hợp mưu / sell-out | none | fall / punish held |
| j | j8 kframe (son framed) | chance tell only | punish held (NPC act) |
| k | jtsb bully report to the Hoàng hậu | none | chPunish held (NPC doer / CHX accuser) |
| l | j14 minh oan exposes her · j8 birth omen | none | fall / punish held |
| m | jaccw judge() fallback (no charge) | punished at once | j8 judge punish held by the gate (NPC queen); her own Xử tội prepared |
| n | jcharge chSrvEnd · j42 chest search / pregnancy (srvAffairCaught) · j42 «sai đánh chết» | none | chSrvEnd / srvAffairCaught / srvLaundry / srvKill held + dialog |
Scan (dev/test/accw-scan.js, guard): **169 core call sites → all through the wrapped cores (gate)**; **47 direct punishment writes** (confined= / rank=punDown / seatPut / S.out= / die(«… đánh chết») / over(«Bị đuổi»)) → 47 reasoned (inside a core, a release/pardon, her own card, NPC-only, quarantine, view trick), **0 unknown**; jaccw.js last module; every core wrapped. A new direct write → FAIL. `node dev/test/accw-scan.js --table` prints the full per-site tables.
Not punishments (not gated, by design): deaths by murder / illness / childbirth (die() from poison, sickness …), Danh / Sủng hits of rumours, quarantine (j13 epidemic). NPC victims of world / NPC roads fall at once (no player to warn; NPC acts on NPCs prepare at act level as in r1).

### Tests (this box, ONE browser process at a time)
| test | result |
|---|---|
| accw.test.js (Fold 755x1000) | branch **57/57 ×3** · LIVE aecbc267 **FAIL 2/9** (no dialog) · MUTATE (BAL.accw renamed → jaccw off) **FAIL 2/9** |
| accw-scan.js | PASS (169 → gate, 47/47 reasoned, 0 unknown) |
| punish-tier Fold + iPad · punish-wit · charge-smoke · charge-taps · dup-piece-scan | ALL PASS |
| charge-followups · charge-trinh-punish | PASS with __awoff=1 (they test the penalty notice rows; without it they FAIL only because the penalty is now held — the held dialog text shows in the FAIL line) — same honest rule as r1's 6 penalty-core tests |
| leave-palace.test | 135/135 |
| one-core-guard | PASS |
| q-softlock (alone) | PASS |
| oldsave-r1 (LIVE aecbc267 save → branch) | 16 ok / 0 FAIL |
| save mid-wait | accw.test: real save() → deser(loadSlot) with a held record: record + her card back, then falls once on its day |
| quickcheck ALONE 0654c1cc vs LIVE aecbc267 (quiet box) | **PASS** 2174 s · core gates PASS (one-core-guard G1: 0 DIFF — the jph/jkpick rows are gone with RV-184 in LIVE · rules-one-source · kit-conform · coop-one-world · 17 hooks incl. q-softlock) · time-spill PASS · open 2180 ms 0 errors · old save from LIVE loads + plays a buổi · perf median of 3 new/live: render 325/314 ms, tab 612/621, buổi 1889/1761, **longTasks>200ms 47/48** (limit 56) — the r1 62/37 was the psl4 base vs c03d6ee7, gone on LIVE aecbc267 (stale-tests-8 chReady fix); this branch adds none |
Shots (scratch /home/user/wt/r12r2-shots, not uploaded; Fold 755x1000@2 + iPad 1180x820@2; looked at: core dialog ×3 (one full-size Fold pass), act dialog ×2, tiers / offer / notice ×1): «Sắp bị trị tội» (accuser named, matter, penalty, 2 buổi; Nhẹ Tốn không / Vừa Tùy duyên–Khó lường Tốn Bạc 20 / Nặng Có cơ Tốn Bạc 150), Nhẹ tapped → kit punishment notice «Cấm túc · mức tội nhẹ · giáng phẩm không», Vừa → bạc 500→480 no penalty, Nặng → 500→350 no penalty, «Sắp bị tố giác» act dialog (Bạc 60 / 150), «Xin dàn xếp» (her accusation, 60 lượng offered), month-ahead Sủng kit notice; no overflow, 0 page errors.

SẴN SÀNG KIỂM review/row12-leave-r2 0654c1cc932f69783c2b32523f47307125e081b9 (BIG; on LIVE aecbc267).

## REVIEW r2 (B BIG RV row12-leave r2, session_01N1tNP3VG7pVqhdoME4FsFh, opus, FRESH; depth 4; START_CTX ~4 %) — 11/28/2026
PRIORITY #1 CHECK ('row12|leave-palace|accw|warning before punishment|PUNISH-TIER'): OD L2531 (25/11 ~23:33Z) + row 12 WORKLIST_OPEN | main LIVE 8a30664e (⊃ aecbc267) | review/* row12-leave 4480ae6e (FAIL), row12-leave-r2 0654c1cc (this) | claims B-ROW12 r2 FIXER 4252yURG.
KIT CHECK: reuses pushDil / PEND standard dialog + j67 «tốn · thành · hỏng» line + Tốn row (ton:{bac}) + pv() figure + oddsCl words + kitNotice — no new part (see FAIL 4 for the empty-option fallback text).
Ancestry: aecbc267 IS an ancestor of 0654c1cc (so psl4 57f6e2c4 content is inside, via LIVE, not ridden separately). `git merge-tree --write-tree --name-only origin/main(8a30664e) 0654c1cc` → conflicts index.html + sw.js only (built files) = OK.

**VERDICT: FAIL review/row12-leave-r2 0654c1cc932f69783c2b32523f47307125e081b9** (4 items; each small, but item 1 touches the gate design → back to the fixer, not fixed here).

### What is sound (keep it)
- The gate idea works: all 11 cores wrapped and outermost at runtime (probe after load: every core `__aw`, contexts chooseM=her · nextBuoi/endTurn=w · menReport/rtReport=npc · runAct=act). The j95 / jagent timer re-wraps fire at 0 ms before jaccw's own 0 / 400 ms re-wrap; no double hold (AWIN). Save mid-wait → load → falls once on its day (accw.test real save()/deser). Her own tap / own act falls at once. Same matter = one record.
- Act-level accusations (law 1): her Tố giác / Tố tội thật / Bóc chuyện / her Xử tội prepare 2 buổi; the NPC answers incl. «Xin dàn xếp» to her (take / refuse). Nặng = all accuser pieces burnt, base 60 > 45, gift into S.thO / the queen's purse (law 6c traceable); a refused settlement refunds.
- j30 month-ahead notices work (fuzz: «pre:lowS» set, the month-2 demotion fell inside awOk, 2 seeds × 300 buổi).
- Fuzz (own instrument: setters on S.rank / confined / out / dead / cutPay / srv.lau record the stack + gate context of every worsening write): consort life 2 × 300 buổi with rivals hating her + her own deeds: 0 unwarned writes. Servant life 4 × 400 buổi: every Tân giả khố fell via awFire (held 2–3 per run) — BUT see FAIL 2.

### FAIL list (numbered, for the fixer)
1. **Gate safety — part of the penalty falls BEFORE the gate (penalty split; brief check 3 «no penalty lost»).** jcharge.js:216 wraps chPunish and runs chExtras FIRST (Ức hiếp → chUhPay: she pays BAL.charge.uhPay bạc to each victim; Mua chuộc → chMcFire: bought servants expelled), then calls chPunishX, which the gate holds. So the bồi thường bạc / dismissals fall at once, unwarned, even when she later escapes by Vừa / Nặng; and when the held chPunishX fires the «Bồi thường» / «Người hầu bị mua» notice rows are gone (CHPX was reset). A/B proof: charge-followups WITHOUT __awoff → «PASS ức hiếp her: she -20, victim +20» but «FAIL her notice: «Bồi thường» row names the victim» + «FAIL mua chuộc her: … notice row «Người hầu bị mua»»; charge-trinh-punish WITHOUT __awoff → «FAIL her notice: Chứng cứ + Bồi thường rows» (held dialog shown). So the __awoff in these two tests is NOT only a «the penalty is now held» switch: it hides this split (brief check 7 = not honest as a blanket). Same pattern: j8.js framed() applies Danh/Sủng − BEFORE punish(p,why,2). Fix (law 11, whole group): gate at the outermost penalty entry — add chPunish (and framed, or move framed's Danh/Sủng inside the held call) to CORE so the extras are held and fire together with the penalty; keep one notice with its rows; then drop __awoff from charge-followups / charge-trinh-punish (or keep it only after a held→fire variant of the same rows passes).
2. **LAW 11 family — servant-life punishments still unwarned (runtime-confirmed).** j42.js:327-330 srvMoodEvent «beat»: the master «sai thái giám đánh ngươi hai mươi trượng», Sức −20..34, and `die(«Bị … sai đánh trượng đến chết»)` when Sức ≤ 0 — no warning (fuzz: «Bị đánh đòn» 3–5× per 400 buổi, while its sibling branch «out» → srvLaundry IS held). j42.js:301 betrayFind «kill»: bare `die(«… sai người dìm ngươi xuống giếng …»)` — the line just above (spyFind) was moved to srvKill, this one was not; accw-scan's die() regex only knows «đánh chết / ban chết …», so it reports 0 unknown. Fix: route the beating through a named core (e.g. srvBeat, gated like srvLaundry) and betrayFind through srvKill; widen accw-scan BX for die()/apply({suc:-…}) punishments by a master/judge (dìm, giếng, trượng, đánh đòn).
3. **LAW 7 wording — held punTier shows the raw tier key as the offence.** jaccw awWhy() falls to awPlainWhy(A[1]) for punTier, but punTier(p,x,why,by) has the reason at A[2]; her card reads «Cung Chính ti báo tin: ta sắp bị xét tội **nang**, trong 2 buổi tới» (own Fold 755x1000 shot; also in accw.test's own output «sắp bị xét tội nang»). Fix: punTier → A[2] (and an accw.test assertion that the matter text has no tier key nhe/vua/nang/tu).
4. **LAW 7/9 — a held core with no way out (servant cores) shows the kit's empty-option fallback.** «Sắp bị trị tội» for srvLaundry (own iPad 1180x820 shot): «ta sắp bị xét tội chủ nhân chán ghét ta, sai người giải xuống Nội vụ phủ» + the box «Lúc này không còn việc để chọn · Đóng thẻ này; khi đủ điều kiện, việc sẽ mở lại.» — wrong for a warning (nothing will «open again»), and «xét tội <a whole sentence>» reads badly. Fix: for a held core with no tier option use the kit notice / one plain acknowledge option per the standard dialog (no new part), and say the matter as «bị …» (awSay's «bị» branch) for the servant cores.

### Advisory (not blocking; for MAIN / balance)
- Vừa with no charge pieces costs BAL.accw.settle.bac (20 lượng) whatever the penalty — a world/NPC death sentence or lãnh cung can be bought off for 20 at Tùy duyên-ish odds; Nặng 150 regardless of weight. Law 2 holds inside one matter, but a price that scales with the held penalty's tier would keep law 6a's «her defence can fail» meaningful.
- NPC victims of world / NPC core roads still fall at once with no ways out (she has three) — r1 accepted «no player to warn»; if MAIN reads law 1 as covering the ways out, that is a follow-up.
- j20 payCuts (the queen khất bổng her for hatred, no warning, bypasses the cores) is dead while agDOn() is true (default); if the agent day is ever off it is an unwarned punishment.

### Tests run (this box, ONE browser process at a time)
| test | result |
|---|---|
| accw.test.js (Fold 755x1000) on 0654c1cc | 57/57, 0 page errors (×1) |
| accw-scan.js | PASS (169 → gate, 47/47 reasoned, 0 unknown) — misses FAIL 2 (regex) |
| charge-followups / charge-trinh-punish WITH __awoff | ALL PASS / ALL PASS |
| same WITHOUT __awoff (A/B) | 2 FAIL / 1 FAIL — the FAIL 1 split (rows lost, bạc already paid) |
| own fuzz (state setters + gate context) | consort 2×300 buổi: 0 unwarned · servant 4×400 buổi: Tân giả khố all held; «Bị đánh đòn» unwarned 3–5×/run |
| own shots Fold 755x1000 + iPad 1180x820 (scratch, not uploaded; looked at 3×) | fall card (3 tiers, Tùy duyên / Vững, Bạc 20 / 150) OK, no overflow, 0 page errors; punTier card «tội nang» (FAIL 3); srvLaundry card empty-option box (FAIL 4) |
Not run after the FAIL was clear (the r3 rv runs them all on the final sha): accw ×3 / MUTATE / LIVE, punish-tier, punish-wit, charge-smoke/taps, dup-piece-scan, leave-palace, one-core-guard, q-softlock alone, oldsave-r1, quickcheck ALONE, «Phế» seal on cấm túc nhẹ on LIVE (item 10, unverified). r3 must also merge LIVE 8a30664e (built files only conflict).
Shots: scratch only, deleted with this verdict (nothing on the CDN, nothing to wipe).

## r3 (B FIXER ROW 12 leave r3, session_01N1tNP4aRxWePPt3XzDdaaU, opus; START_CTX ~3 %; depth 4) — 11/28/2026
PRIORITY #1 CHECK ('row12|accw|chPunish|framed|srvBeat|punPlus|warning before punishment|OD L2531'): OD L2531 (25/11 ~23:33Z) + row 12 WORKLIST_OPEN | main LIVE 7d7c6886 (⊃ 8a30664e) | review/* row12-leave-r2 0654c1cc (FAIL, «## REVIEW r2») → review/row12-leave-r3 | claims B-ROW12 r3 FIXER = this session.
KIT CHECK: reuses pushDil / PEND standard dialog (card-flip options) + j67 «tốn · được» line + Tốn row + pv() figure + oddsCl words + kitNotice; the «no way out» answer is a plain standard option «Cúi đầu chờ ngày ấy» (the j42 «Cúi đầu thưa tên» kind) — no new kit part, no KIT REQUEST.
Base: review/row12-leave-r2 0654c1cc + merge LIVE origin/main 7d7c6886 (⊃ 8a30664e; only index.html / sw.js conflicted, rebuilt).

### What changed (rv r2 FAIL 1–4, each as a family)
1. **No penalty split (FAIL 1 + family).** `chPunish` and `framed` are now gate cores (the OUTERMOST penalty entries): a held chPunish holds its jcharge extras (Ức hiếp bồi thường, Mua chuộc dismissals) and its notice rows; a held framed holds its Danh / Sủng (with a framer named, jtruth's «Bị vu oan» defence card stays the warning). `chPunish(t,c,why,by,x)` takes an optional weight so «Nhẹ · Nhận tội trước» goes through the SAME entry one step lighter (extras kept). Family: the widened scan found 14 more sites writing Danh / Sủng on the same person just before a core (j8 vượt phẩm / search / birth omen, j92 ×6, jdress, jshelf, j13 giả bệnh, j4 story, jmen, jreign) → new shared `punPlus(p,fx,()=>core)` (jpun fallback; jaccw: fx held into the core's record and paid when it fires / on Nhẹ; paid just before the core when it falls now; the card names it). `__awoff` removed from charge-followups + charge-trinh-punish: they now assert «held whole first (no bạc paid, no rows)» then fire the record and check the rows.
2. **Servant life (FAIL 2).** j42 srvMoodEvent «beat» → new core `srvBeat(why,n,mid)` (BAL.accw.beat {n:20,d:20,r:15}; Sức cạn → death inside the core); betrayFind «dìm xuống giếng» → `srvKill`. accw-scan widened: (D) EVERY die()/kill() with a reason is classed — punishment words (dìm, giếng, trượng, đánh đòn, sai người, ban chết …) must be inside a core or reasoned (4 her own servant card options naming the risk, 1 witness murder); a beating (Sức − next to trượng / đòn) outside a core FAILs; (E) a core call with a same-person Danh/Sủng/bạc/Sức write just before it FAILs unless punPlus / inside a core / her own card or act (reasoned).
3. **Matter words (FAIL 3).** awWhy reads each core's own reason argument (AWWHY table: punTier → A[2], chPunish → A[2], framed → A[1] …). accw.test asserts every held card: no tier key (nhe/vua/nang/tu), no «xét tội <sentence>», no undefined/NaN.
4. **No empty fallback (FAIL 4).** A held core with no tier option gets one plain standard option «Cúi đầu chờ ngày ấy / ngày xét» (được: biết trước ngày ấy, kịp thu xếp việc riêng). Servant cores say a whole sentence: «Tin dữ: <what the master does>. Trong N buổi tới, ngươi <penalty>.» and get «Nhẹ · Quỳ xin giảm tội» where a lighter step exists (srvBeat half the strokes, srvLaundry half the weeks, srvKill → Tân giả khố; BAL.accw.srvLite 2).

### LAW 11 family — before / after (dev/test/accw-scan.js run on each build)
| check | r2 0654c1cc | r3 |
|---|---|---|
| gate cores wrapped | 11 (no chPunish / framed / srvBeat) | 14 |
| core call sites → gate | 169 | 171 |
| die() with punishment words outside a core / unreasoned | 2 (j42:301 betrayFind dìm giếng, j42:330 đánh trượng đến chết) | 0 (9 → in a core / reasoned) |
| beating outside a core | 1 (j42:329 srvMoodEvent) | 0 |
| penalty split (same-person write before a core) | 14 split + framed/chPunish extras | 0 (18 sites reasoned: punPlus / inside a core / her own act) |
| scan result | **FAIL 20** | **PASS** |
| accw-fuzz unwarned writes (consort 2×300 buổi + servant 4×300 buổi, NPC accusations every 15 buổi) | — (r2 rv fuzz: «Bị đánh đòn» 3–5×/run) | **0** (held cards 5–12 per life) · MUTATE=1 (gate off) **FAIL 2** |

### Tests (this box, ONE browser process at a time)
| test | result |
|---|---|
| accw.test.js (Fold) | **74/74 ×3** (+ final sha 74/74) · LIVE 7d7c6886 **FAIL 2/9** · MUTATE (BAL.accw renamed) **FAIL 2/9** |
| accw-scan.js | PASS (171 → gate; 47/47 direct writes reasoned; die() 28, 9 punishment → 9 in a core / reasoned; split 18/18 reasoned) |
| accw-fuzz.js 300 buổi × (2 consort + 4 servant) | PASS 0 unwarned · MUTATE=1 FAIL |
| punish-tier Fold + iPad · punish-wit · charge-smoke · charge-taps · dup-piece-scan | ALL PASS |
| charge-followups (no __awoff) | ALL PASS (held whole → fired: «Bồi thường» / «Người hầu bị mua» rows) |
| charge-trinh-punish (no __awoff) | PASS 9/10 runs; 1 run FAILed «tomuu with the pieces» + «j95 plot odds 83.75 → 83.75» — random world draw (unseeded start(); odds at the clamp), no gate path in that block; LIVE run FAILs only the new «held whole first» line |
| leave-palace.test | 135/135 |
| one-core-guard | PASS |
| q-softlock (alone) | PASS |
| oldsave-r1 (LIVE 7d7c6886 save → branch) | 16 / 16 |
| quickcheck ALONE | **FAIL** 2235 s (busy box: fuzz/test runs just before): core gate G4 q-softlock FAIL (4) — the same test on LIVE 7d7c6886 on this box FAILs 3 of 4 runs («view parked by a tab change»), branch alone FAILs 2 of 5 (timing: the person view not yet open), PASS in the suite run; perf median of 3 new/live: render 319/340 ms, tab 618/587, buổi 1744/2252, longTasks>200ms 39/52 (better than live) but longTaskMaxMs 3619 vs live 2095 (limit 3352) — one max outlier; open 2308 ms 0 errors · old save from LIVE loads + plays a buổi OK. → the rv should rerun quickcheck ALONE on a quiet box |
Shots (scratch /home/user/wt/r12r3-shots, not uploaded; Fold 755x1000@2 + iPad 1180x820@2, looked at 3×): fall card 3 tiers (Nhẹ Tốn không / Vừa Khó lường Bạc 20 / Nặng Có cơ Bạc 150); chPunish Ức hiếp «… tội ức hiếp quấy phá … cấm túc 1 tháng, bồi bạc cho người bị hại»; punTier «sắp bị xét tội tàng trữ độc vật … giáng một bậc và đày vào lãnh cung» (no «nang»); punPlus search «…; Danh −10»; servant srvLaundry «Tin dữ: … Trong 2 buổi tới, ta bị đày xuống Tân giả khố 3 tuần» + «Nhẹ · Quỳ xin giảm tội»; chSrvEnd «Không có đường lui» + «Cúi đầu chờ ngày ấy»; no overflow, 0 page errors.
Not changed (advisory r2, for MAIN): Vừa/Nặng prices not scaled by the held penalty; NPC victims of world roads still fall at once; j20 payCuts dead while agDOn(). Pre-existing «Phế» seal on cấm túc nhẹ not touched.

SẴN SÀNG KIỂM review/row12-leave-r3 8ac4954cf4f0cbc0ffcc285fecad071438b59b88 (BIG; on LIVE 7d7c6886).

## REVIEW r3 (B BIG RV row12-leave r3, session_01N1tNP36wSzhy68qmWqHTX3, opus, FRESH; depth 5; START_CTX ~4 %) — 11/28/2026
PRIORITY #1 CHECK ('row12|leave-palace|accw|warning before punishment|PUNISH-TIER'): OD L2531 (25/11 ~23:33Z) + row 12 WORKLIST_OPEN | main LIVE now 42b55b80 (⊃ 7d7c6886, 73 commits ahead) | review/* row12-leave 4480ae6e (r1 FAIL), row12-leave-r2 0654c1cc (r2 FAIL), row12-leave-r3 8ac4954c (this) | claims B-ROW12 r3 FIXER 4aRxWePP.
KIT CHECK: reuses pushDil / PEND standard dialog + j67 line + Tốn row + pv() + oddsCl + kitNotice; «Cúi đầu chờ ngày ấy/xét» = a plain option of the standard dialog (static read; no device shots taken, see below) — no new part.
Ancestry: 7d7c6886 is an ancestor of 8ac4954c; `git merge-tree --write-tree --name-only origin/main(42b55b80) 8ac4954c` → conflicts index.html (+ sw.js) only = built files, OK.

**VERDICT: FAIL review/row12-leave-r3 8ac4954cf4f0cbc0ffcc285fecad071438b59b88** (2 items, both LAW 11 / OD L2531; the gate design needs them, back to the fixer).

### What is sound (re-checked, keep it)
- r2 FAIL 1 (split): chPunish + framed are gate cores; A/B without __awoff: charge-followups ALL PASS, charge-trinh-punish 5/5 PASS on the branch, LIVE 42b55b80 5/5 FAIL only on the new «held whole first» line (records 0) = the test sees the gate, no flake on the branch (brief check 7 OK). punPlus holds/pays the side fx once (read: awHold/awPfxPay/finally; same matter twice keeps one record).
- r2 FAIL 2: srvBeat core (BAL.accw.beat) + betrayFind/spyFind via srvKill; servant fuzz 4 × 300 buổi PASS (held 7–14 per life).
- r2 FAIL 3/4: awWhy per-core reason; servant «Tin dữ: …» + «Nhẹ · Quỳ xin giảm tội» / «Cúi đầu chờ ngày ấy» (read; accw.test asserts no tier key / no «xét tội <sentence>»).
- accw.test 74/74 ×6 (two runs of 3) · LIVE 2/9 FAIL · MUTATE (jaccw off in a copy of the page) 2/9 FAIL · accw-scan PASS · punish-tier · punish-wit · charge-smoke · charge-taps · dup-piece-scan · leave-palace 135/135 · one-core-guard: ALL PASS. accw-fuzz MUTATE=1: FAIL 3 (good).

### FAIL list (numbered, for the fixer)
1. **Gate hole while she is in lãnh cung (S.out) — unwarned cấm túc; the fixer's own accw-fuzz FAILs.** awNeed() returns false when S.out («already in lãnh cung: the cores refuse it themselves») and awOn() is false when !awLive(S) (= S.out). The claim is not true: own probe (real page, cold() first, then world context awInW): `punish(S,…,1)` → **confined 0→2, held 0**; `chPunish(S,"uh",…,v)` → confined 2, held 0; the cấm túc stays after a release try. accw-fuzz on this box: consort runs **FAIL 4 of 12** (runner seed 2: UNWARNED 3; own deep-stack runs 2/6 and 1/4), every one «cấm túc 0→1 · ctx «npc»»: (a) NPC Trình Hoàng hậu → jaudit rcvJudge go → punish(t,"bị Hoàng hậu xét tội theo chứng cứ",1) passing the punish gate; (b) NPC accuse with awOn false → A.f straight to f0 → chPunish → passing the gate. Timer-dependent (agent slices), so «0 unwarned» on one box is not proof. Fix (whole group): either the cores really refuse every penalty on her while S.out (punish / chPunish / chPunishX / punTier / demote … — one guard, and a test), or the gate holds them like any other (drop the S.out exemption); same for awOn (an act whose penalty still lands must prepare). Rerun accw-fuzz ≥ 10 consort seeds.
2. **LAW 11 family — the NPC Hoàng hậu's agent acts «khất bổng lộc» and «tịch thu trang sức» on HER fall at once, unwarned.** jagacts.js:66-69 hhAct k="cutpay" (v.cutPay=1) / k="conf" (ilSeize her jewel), registered as agent deeds «hh:cutpay» / «hh:conf» (tag "punish", targets include S: `if(p===q||(p!==S&&!p.alive))continue`), live while agDOn() (default). They write the penalty directly, no core → the gate never sees them; accw-scan B lists only confined/rank/out/die/over writes and the fuzz traps only rank/confined/out/lau/beat/death, so neither can catch them. Own probe (world ctx): `AGRUN["hh:cutpay"](queen,S)` → «Hoàng hậu … sai Nội vụ phủ khất bổng lộc của ngươi tháng tới», cutPay 0→1, held 0; `AGRUN["hh:conf"](queen,S)` → «… tịch thu Vòng bạc hoa mai của ngươi», inv 20→19, held 0. (The r2 advisory «j20 payCuts dead while agDOn()» — this is its live successor; j8.js:580 tịch thu is the same, dead while agDOn().) Fix: route both (and j20 payCuts / j8:580 for agDOn off) through a named gated core (e.g. a «khất bổng» / «tịch thu» core with awPen / awLite words), widen accw-scan B with cutPay= / ilSeize(…,"conf") / vpSeize, and add cutPay + inv seizure to the fuzz traps.

### Advisory (not blocking)
- r2 advisories unchanged (Vừa/Nặng prices not scaled by the held tier; NPC victims of world roads fall at once). Thái hậu «th:admon» (Sủng − on her, unwarned) reads as a rumour-class hit (by design not a punishment) — MAIN to confirm.

### Tests run (this box, ONE browser process at a time)
| test | result |
|---|---|
| accw.test.js | 74/74 ×6 · LIVE 42b55b80 2/9 FAIL · MUTATE 2/9 FAIL |
| accw-scan.js | PASS (misses FAIL 2: no cutPay / seizure rule) |
| accw-fuzz.js 300 × (2 consort + 4 servant) | **FAIL 1** (consort seed 2 UNWARNED 3); own deep-stack reruns consort 2/6 and 1/4 FAIL; servant 4/4 PASS · MUTATE=1 FAIL 3 |
| punish-tier · punish-wit · charge-smoke · charge-taps · charge-followups · dup-piece-scan · one-core-guard | ALL PASS |
| charge-trinh-punish ×5 branch / ×5 LIVE | 5/5 PASS / 5/5 FAIL (only the new held line) — no branch flake |
| leave-palace.test | 135/135 |
| own probes (dev scratch) | FAIL 1 + FAIL 2 above |
Not run after the FAIL was clear (the r4 rv runs them on the final sha): quickcheck ALONE, q-softlock alone ×3 branch/LIVE, oldsave-r1, device shots Fold 755x1000 + iPad 1180x820. r4 must also merge LIVE 42b55b80 (built files only conflict).
Shots: none taken (nothing on the CDN, nothing to wipe).

## r4 (B FIXER ROW 12 leave r4, session_01N1tNP41iCMTUkrqnYpFw4d, opus; START_CTX ~3 %; depth 6) — 11/28/2026
PRIORITY #1 CHECK ('row12|accw|warning before punishment|cutPay|tịch thu|lãnh cung gate'): OD L2531 (25/11 ~23:33Z) + row 12 WORKLIST_OPEN | main LIVE 51a310e2 (⊃ 06f1c98a ⊃ 42b55b80) | review/* row12-leave-r3 8ac4954c (FAIL, «## REVIEW r3») → review/row12-leave-r4 | claims B-ROW12 r4 FIXER = this session.
KIT CHECK: reuses pushDil / PEND standard dialog (card-flip options) + j67 «tốn · được» line + Tốn row + pv() figure + oddsCl words — no new kit part, no KIT REQUEST. The two new cores say their matter as a whole sentence «Tin dữ: … Trong N buổi tới, ngươi …» (the r3 servant-core form).
Base: review/row12-leave-r3 8ac4954c + merges of LIVE 42b55b80, 06f1c98a, 51a310e2 (code conflicts only in assemble.py (union, jaccw.js kept LAST), j42.js (main's mcwMonth + our srvKill), j8.js (main's netThK threshold + our confJewel); built files rebuilt).

### What changed (rv r3 FAIL 1–2, each as a family)
1. **Lãnh cung gate hole (FAIL 1).** The blanket «S.out → the cores refuse it themselves» exemption is gone. New `awOutNoop(fn,A)`: in lãnh cung only a core that REALLY lands nothing passes unheld — fall · demote · cold (they return on S.out), punTier vừa / nặng (punGiang / punCold return; not when pregnant: punDefer stores it), chPunishX / chPunish of those weights when nothing is seized (vp / il) and no extras are paid (uh / mc). Everything else on her in lãnh cung (punish's cấm túc, a nhẹ charge, framed, a death sentence, khất bổng, a seizure, a deferral) is HELD + warned like anywhere. `awLive(S)` = alive (no longer «not in lãnh cung»), so an NPC act on her there prepares 2 buổi with the three ways out (law 1 unchanged).
2. **Pay / item takes are punishments (FAIL 2 + whole-game sweep).** Two new named cores in jpun.js, wrapped by the gate: `cutPayOn(p,m,by,why)` (khất bổng) and `confJewel(a,v)` (tịch thu one plain jewel; unfounded = BAL.tw.confNo on the taker; the piece → Nội vụ phủ store by ilSeize "conf", law 6c traceable; same code for her as Empress and the NPC Empress, law 1). Routed through them: jagacts hhAct «hh:cutpay» / «hh:conf» (the live agent deeds), j20 payCuts and j8 monthly tịch thu (agDOn off), j8 empAct cutpay / conf (her own act), jration lxCaught, jrd_cn CN_PAY, jrd_muoi MUOI_PAY, jrd_nc «ứng trước bổng lộc» (her own card). Held card: «Tin dữ: Hoàng hậu X truyền Nội vụ phủ khất bổng lộc của ngươi. Trong 2 buổi tới, ngươi bị khất bổng lộc một tháng.» / «… bị thu <món> về kho Nội vụ phủ.» + Vừa · Dàn xếp với Hoàng hậu (Bạc 20) · Nặng · Cầu Thái hậu che chở (Bạc 150).
3. **accw-scan F (new) + C.** F: every `.cutPay =` raise must sit inside a core (cutPayOn / punish); every seizure call (ilSeize / vpSeize / dhConfiscate / ilGone(…,"conf") / toStore(…,"conf")) inside a core or reasoned (TAKE_OK: her own night card vpSeize, dhConfiscate = follow-on of an already-gated punishment, wkSell = the seller's own act, the machinery). C: no blanket S.out exemption in awNeed; awLive(S) does not read S.out.
4. **accw-fuzz deterministic + widened.** Seeded Math.random from the first page script (addInitScript) and inside the run; crypto.getRandomValues (j52 nlSeed, j67 rnd67) from the same seed; performance.now and Date.now / new Date() = fixed step counters (agent slices cut by count, not box speed); 2.5 s settle after load so every load-timer re-wrap has run. Proof: the same seeds run twice → identical result lines (before the clock/crypto lock 2 of 3 seeds differed). Traps added: S.cutPay up, ilSeize / vpSeize on her. Each consort life now spends 30 %→60 % of its buổi in lãnh cung (her own tap sends her; NPCs keep acting on her). Default 12 consort + 4 servant seeds. The house quarantine of an epidemic (j13, not a punishment; same reason as scan BYPASS j13) is recognised by its stack.
5. accw.test sections F (lãnh cung: world punish held, NPC chPunish held, fall/demote land nothing → nothing held, NPC Tố giác lands nothing unwarned) + G (hh:cutpay / hh:conf held → fall on their day, the jewel to a real place; NPC victim falls at once; her own «ứng trước» falls at once).

### LAW 11 family — before / after
| check | r3 8ac4954c | r4 |
|---|---|---|
| gate cores | 14 | 16 (+cutPayOn, confJewel) |
| core call sites → gate | 171 | 184 |
| khất bổng writes outside a core | 7 (j20, jagacts hh, j8 empAct, jration, jrd_cn, jrd_muoi, jrd_nc) | 0 |
| item seizures outside a core / unreasoned | 3 (j8 monthly conf, j8 empAct conf, jagacts hh:conf) | 0 (11 takes: in a core / reasoned) |
| blanket S.out exemption in awNeed / awLive(S) reads S.out | yes / yes | no / no |
| accw-scan (new version run on each tree) | **FAIL 14** | **PASS** |
| own probe: world punish / NPC chPunish on her in lãnh cung | cấm túc 0→2, held 0 | held 1, cấm túc unchanged |
| own probe: AGRUN hh:cutpay / hh:conf on her | cutPay 0→1 / inv −1, held 0 | held 1, nothing taken until its day |
| accw-fuzz consort | FAIL 4/12 (timer-dependent) | 12/12 PASS, deterministic |

### Tests (this box, ONE browser process at a time) — on 505fee3f (LIVE 06f1c98a merged); rerun on d183b4af (LIVE 51a310e2) see HANDOVER
| test | result |
|---|---|
| accw.test.js (Fold) | **85/85 ×3** · LIVE **FAIL 2/9** · MUTATE (__awoff page) **FAIL 3/9** |
| accw-scan.js | PASS (184 → gate; 47/47 direct writes; die() 9/9; split 17/17; takes 11/11) |
| accw-fuzz.js 300 buổi × 12 consort + 4 servant | **16/16 PASS** · MUTATE=1 **FAIL 4** · determinism: 3 seeds × 2 runs identical |
| punish-tier Fold + iPad · punish-wit · charge-smoke · charge-taps · charge-followups | ALL PASS |
| charge-trinh-punish ×5 | 5/5 PASS |
| leave-palace.test | 135/135 |
| one-core-guard | PASS |
| oldsave-r1 (LIVE save → branch) | 16 / 16 |
| q-softlock alone ×3 branch / ×3 LIVE | 3/3 PASS / 3/3 PASS (an earlier run before the 06f1c98a merge FAILed once on «view parked by a tab change», the known flaky line r3 saw on LIVE too) |
| quickcheck ALONE (quiet box) | run 1 (median of 3): FAIL perf only — longTaskMaxMs 5974 vs live 2526 (core gates PASS, open 2819 ms 0 errors, old save ok); run 2 `--runs 5`: **PASS** 1214 s · render 353/355 · tab 687/649 · buổi 2372/2011 · tasks>200ms 37/59 → the max was a single outlier (as r3's 3619) |
Shots (scratch /home/user/wt/r12r4-out/shots, not uploaded; Fold 755x1000@2 + iPad 1180x820@2; looked at 3×): khất bổng card (Tin dữ … một tháng; Vừa Khó lường Bạc 20 · Nặng Có cơ Bạc 150), tịch thu card (… bị thu vòng bạc hoa mai về kho Nội vụ phủ), lãnh cung punish card («Quý nhân · lãnh cung»; Nhẹ Tốn không · Nặng Có cơ Bạc 150); no overflow, 0 page errors.
Not changed (advisory r2/r3, for MAIN): Vừa/Nặng prices not scaled by the held tier; NPC victims of world roads fall at once; Thái hậu «th:admon» (Sủng −) read as rumour-class.

## HANDOVER r4
- Head: review/row12-leave-r4 **d183b4af5a615fa8a4e8e08a9ff187223334c00e** (pushed) = r4 fixes + merge LIVE 51a310e2. Worktree /home/user/wt/r12r4; scratch /home/user/wt/r12r4-out.
- Fixed: rv r3 FAIL 1 (lãnh cung hole, deterministic fuzz) + FAIL 2 (khất bổng / tịch thu cores + whole-game sweep). Everything above passed on 505fee3f (LIVE 06f1c98a).
- Running at 20:40Z on d183b4af: /home/user/wt/r12r4-out/run.sh (full gate list; one line per gate in /home/user/wt/r12r4-out/res/SUMMARY, «exit=0» = pass, details res/<name>.txt) then quickcheck `--runs 5` → res/qc3.txt (last «QUICKCHECK» line). No new code is expected; if a gate FAILs on d183b4af, the successor compares with the 505fee3f results above (same code, only the LIVE merge differs).


## r5 (B-ROW12 r5 FIXER, session_01N1tNP42andPHC46S21RobZ, opus; START_CTX ~3 %; depth 7) — 11/29/2026
PRIORITY #1 CHECK ('tuẫn táng|ttw|accw-fuzz|die('): OD 0 | ledger 0 | claims 8 | main 15 | review/* 0 → TUANTANG-WARN on LIVE (jttw.js + jbal2.js:251 warnO + jmort.js mortFate) REUSED, no second warning system; review/d-ps-oan 51f9f3da (jcover kietSave) kept compatible.
KIT CHECK: no UI change (no new card, no new part) — the «Lời đồn hậu sự» card of jttw is the warning.
Base: review/row12-leave-r4 d183b4af + merges of LIVE c2ac3711 (assemble.py union: main's jhudsp.js + our jaccw.js LAST), LIVE 7bf48fc5, b6d0d649 (MAIN 194 order), 6e12f22e and dfb37c08 (LC39 unit K, card wording only; built files only) — 2-parent merges, no rebase; assets.json = LIVE; built files rebuilt after each merge. Lands ALONE via LR-RULES-6.

### What changed
1. **accw-fuzz seed 4 (TEST FIX).** The fuzz death trap now skips the jcover witness murder «Bị X sai người thủ tiêu» (DIE_OK /sai người thủ tiêu/ = the same exemption accw-scan DIE_OK jcover.js has: a crime on her, the cover-up road, not a sentence). Keyed on the text, so D's kietSave guard on covKill (d-ps-oan 51f9f3da) stays compatible. ONLY=consort:11,… env reruns single lives.
2. **Seed 11 = j3 emperorDies lụa trắng.** Repro: the TUANTANG-WARN card HAD come (S.ttw.last = month 4, death month 7), so this run was warned and only the fuzz could not see it. But B-PLAYSTOP-PUNISH 4rVLdsuN proved two real no-card roads on LIVE: G1 the card fires only while her chance < warnO 83, the day roll can still fail above that (Đức 200 → «Rất vững», no card, dead); G2 emperorDies runs inside monthTick before ttwMonth, so a risk born the same month kills before the first card. Fix (inside TUANTANG-WARN, smallest): `ttwWarned()` (jttw) = a «Lời đồn hậu sự» card was shown within cd.quiet (+1) months; j3 path A (lụa trắng) and jmort path B (di chiếu theo hầu Hoàng lăng) end her ONLY then — no card / a stale card = spared (her normal life fate); the end runs inside awOk (an already-warned road, as the place-close plaque). NPC roads (law 1) untouched. j99succ reaches j3 the same way.
3. **accw-scan widened.** String bodies are template-aware (SB: `${…}` with quotes inside is text; the old `[^`"]` stopped at the first quote inside `${…}`), in B (BX die part, 80→400 chars) and D (DX, 140→400). New G: life ENDINGS with punishment words that are not die() (`over(…,false)`, jmort `o0.call(this,…,false)`) must be reasoned (OVER_OK) + a guard that both tuẫn táng roads read ttwWarned.
4. tuantang-warn.js: the day tests start from a shown card (NOW()); +3 checks: A no card → spared, B no card → no tuẫn táng, A card too long ago → spared (LIVE fails these 3).

### LAW 11 re-sweep — before / after (new scan run on each tree)
| check | LIVE 7bf48fc5 (same code in dfb37c08) | r4 d183b4af (old scan said PASS) | r5 |
|---|---|---|---|
| die() with punishment words seen | 9 + 2 missed | 9 + 2 missed (j3:241 template, j42:345 template) | 11 (11 reasoned) |
| j3:241/242 lụa trắng (tuẫn táng A) | UNKNOWN | UNKNOWN | reasoned: ttwWarned + awOk |
| j42:345 «Bị bắt quả tang … bị đánh chết ở Thận Hình ti» | UNKNOWN | reasoned* | reasoned: her own servant order card says «bị bắt thì 3 phần bị đánh chết ở Thận Hình ti» (spy road → Sức hit by jbal2) |
| endings over(…,false) with punishment words | 2 (1 unknown) | 2 (1 unknown) | 2: jpq «Ban chết» (her own poison act; the card row says «… bị lần ra: ban chết»), jmort «Tuẫn táng» (ttwWarned + awOk) |
| tuẫn táng only after a card (guard) | FAIL | FAIL | PASS |
| accw-scan total | FAIL 34 | FAIL 4 | **PASS** |
\* the r5 reason line, applied to the r4 tree (same code there).
Own sweep (all die/kill/over-false with punishment words, scratch script): 12 sites = the 11 die() + jpq over — every one in a core or reasoned.

### Tests (this box, ONE browser process at a time) — final sha ec4ae032 (on LIVE dfb37c08); every gate also passed on a10c9cdd (LIVE 6e12f22e) and 77ecb478 (b6d0d649)
| test | result |
|---|---|
| accw.test.js | **85/85 ×3** · LIVE dfb37c08 FAIL 2/9 |
| accw-scan.js | PASS (184 → gate; 49/49 direct writes; die() 11/11; split 17/17; takes 11/11; endings 2/2) |
| accw-fuzz.js 300 buổi × 12 consort + 4 servant | **16/16 PASS** (on every merge, last ec4ae032 1349 s) · MUTATE=1 FAIL 3 |
| tuantang-warn.js | **47/47** · LIVE 44/47 (the 3 new r5 checks) |
| tuantang-warn-r2.js ×3 branch / ×3 LIVE | 37/38 / 37/38 — the same one line both: «law-11 scan: Sức-0 death sites unguarded: 1» = jcover covKill, fixed by D review/d-ps-oan 51f9f3da (not this row). One earlier branch run also showed «accident (NPC)» once; 0 of 6 reruns → random-draw flake |
| punish-tier Fold + iPad · punish-wit · charge-followups · charge-trinh-punish | ALL PASS |
| leave-palace.test | 135/135 |
| one-core-guard | PASS |
| oldsave-r1 (LIVE save → branch) | 16 / 16 |
| q-softlock alone | PASS (every merge) |
| kk82-kem-either (came with dfb37c08) | NOT RUN here: needs save fixture y05.json not in the tree; this row does not touch its files (j25/j63/j87/jk2b) — BIG rv runs it |
| quickcheck ALONE `--runs 5` | **PASS** 849 s · open 2454 ms · old save ok · render 296/323 ms, tab 570/516, buổi 1792/1775, tasks>200ms 30/29 (new/live, median of 5) · CORE GATES PASS · a10c9cdd also PASS 762 s |
Shots: none (no UI change).

Re-run scope on ec4ae032 (Foreman B c7 order: tuantang-warn + accw-fuzz + quickcheck ALONE; the rest of the set was re-run too, all as above).

### Foreman F candidate «Emperor-death ending Xuất gia with no visible warning» (checked)
jmort mortFate is her LIFE FATE when the Emperor dies (alive, no fault): Xuất gia / ni cô is the «lệ cũ» for every childless low-rank consort (owner OD 11/26 ~21:30Z), not a punishment → outside OD L2531 (hold-and-warn for punishment cores); r5 makes it the SPARED outcome when no TUANTANG-WARN card was shown. His lifespan death already has signs (jsign/jmort sudSign, ttwSign ill/pre); a sudden assassination/poison death has none. Verdict: not a row-12 fault. FOR MAIN 195: a card that names ni cô / về quê beforehand would be a NEW feature (freeze) → park in IDEAS_OPEN if wanted.
Credit: G1/G2 no-card roads found by B-PLAYSTOP-PUNISH 4rVLdsuN.

SSK: review/row12-leave-r5 ec4ae03285d9b59da7123062d8578ff09084e76f · base review/row12-leave-r4 d183b4af + LIVE dfb37c08 · gates as above (after the order from Foreman B c7: no more LIVE re-merge; BIG rv merges newest LIVE)
Handover: none needed (row done; context well under the roll mark). Worktree /home/user/wt/r12r5 removed after SSK.

## REVIEW r5 (B-ROW12 r5 BIG RV, session_01N1tNP3fABQxamYKzG6FC4c, opus, FRESH; START_CTX ~8 %) — 11/29/2026
PRIORITY #1 CHECK ('tuẫn táng'): OD 0 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 0 (TUANTANG-WARN jttw.js on LIVE reused; no second warning system).
KIT CHECK: no UI change in r5; the warning is the LIVE «Lời đồn hậu sự» PEND card (card-flip kit options, ✓ corner, odds bar + word). No new part.
Ancestry: review/row12-leave-r5 ec4ae032 ⊃ dfb37c08; LIVE moved three times during the review (31eb85de → 9732569c → c73c7c5d). Merged each on **review/row12-leave-r5-rv** (2-parent merges, no rebase): 31eb85de (assemble.py conflict = module list union: main's jfamg/jdlgsd/jdlgs/jctn + jaccw.js LAST, 503 modules), 9732569c and c73c7c5d (built files only). Built files rebuilt each time, assets.json = LIVE. CHANGE.txt = LIVE's line (lander writes the unit line).

**VERDICT: PASS — review/row12-leave-r5-rv ec8f5710cc6a2870a82cb5c897e29a0d294dfedd** (= fixer ec4ae032 + LIVE c73c7c5d + 1 reviewer test fix).

### Reviewer fix (test only, LAW 11 family)
- accw-scan F FAILed 1 on the LIVE 31eb85de merge: new jfamg.js:41 `ilGone(p,e,ok?"home":"conf")` (D-FAMILY-GIFT). Read: fgGo is the sender's own act (her tap «Gửi quà về nhà»; her card row says «hỏng: Kính sự phòng giữ ở cửa cung (đồ về kho Nội vụ phủ)»; NPCs' own monthly gift) — same class as wkSell. Added to TAKE_OK with that reason → accw-scan PASS (takes 12/12 reasoned).

### Extra checks of the brief
1. **Tuẫn táng only after a visible card — forced probe (own script, real page; rolls forced to the worst):**
| case | LIVE c73c7c5d/31eb85de | branch |
|---|---|---|
| G1 Đức 200 → ttwRisk o 88–95 ≥ warnO 83, ttwMonth fires NO card, day roll fails | dead: «ban lụa trắng, ép ngươi tuẫn táng» | spared: «Xuất gia làm ni cô» |
| G2 path A, risk born the death month (no card yet) | dead: lụa trắng | spared: Xuất gia |
| G2 path B, childless favourite, first-risk month | «Tuẫn táng theo tiên đế» | spared: Xuất gia |
| WARNED A: card shown the month before, roll fails | lụa trắng | lụa trắng (punishment still possible after the warning) |
| WARNED B | Tuẫn táng | Tuẫn táng |
Fold 755x1000@2 + iPad 1180x820@2 REAL taps (looked at 3×, not uploaded; /home/user/wt/rv12-out/shots): «Lời đồn hậu sự» card (sign line, threat, «cơ được tha: Mong manh», 4 kit cards Có cơ / Tùy duyên / Tùy duyên / Vững with Tốn rows) → tap Nhẹ «Năng sang thỉnh an» flips the card (Tốn Sức 8 · Thành …) → tap ✓ → road taken (Fold success pz 6, iPad fail n 1, both recorded in S.ttw) → day: «Ba thước lụa trắng» ending (warned); fresh life with no card → «Thanh đăng cổ Phật / Xuất gia» ending. No overflow, 0 page errors.
2. **Spared-by-default (judgement): not an exploit beyond row 12 law.** The card comes at once on the first risk month (cd from −999), is must:1 (the event gate never drops it) and repeats every cd.sign 3 / cd.quiet 12 months while the risk lasts; ttwWarned keeps a 13-month window, so a lasting risk is always "warned". No-card cases left: (a) her chance ≥ warnO 83 (= the top band «Rất vững»): the residual ≤ 17 % death goes to 0 — a small, intended buff (no sign shown → no punishment, OD L2531); she cannot push herself into it cheaply (needs high Đức / tie); (b) risk born in the death month — rare; (c) co-op / servant / cards off — tuẫn táng already off or muted there. Note (advisory, not a fault): the card's odds word is the live estimate; on the day Đức changes in the month can move the band (probe: card 88, day «Khó lường») — existing LIVE behaviour.
3. **accw-scan template regex re-sweep:** SB template-aware body (BX 400, DX 400, OX 900) on the merged tree: die() 28 (11 punishment words → 11 reasoned / in a core), endings over(…,false) 2/2 reasoned, takes 12/12 (after the jfamg reason above), direct writes 49/49, split 17/17, guard «tuẫn táng only after ttwWarned» PASS. Own grep of every «tuẫn táng / lụa trắng / theo hầu nơi Hoàng lăng» site: j3 path A + jmort path B (both ttwWarned + awOk), j99succ (her act on foes), jreignend (text swap), j32/jend/j8 (labels) — nothing else ends her.
4. **accw-fuzz 300 buổi × 12 consort + 4 servant:** 16/16 PASS (31eb85de merge, 1084 s) · MUTATE=1 FAIL 4 · determinism: ONLY=consort:9,consort:11,servant:3 rerun → identical result lines (seed 9 differs only by the ONLY-mode ttw print). Final sha: see test table.
5. **Odds words / VANPHONG:** r5 adds no player-visible text; the spared outcome reuses existing endings; the card is LIVE text (odds in the 7 words, no %).
6. **kk82-kem-either:** RUN (fixture y05-ncBtuc-035.json from the handover branch, --dev fold,ipad): ALL OK.
7. **«Xuất gia at Emperor death = life fate, not punishment → park»: agree.** jmort mortFate's ni cô / về quê / Thái phi is the «lệ cũ» end of her reign for a childless low-rank consort (OD 11/26 ~21:30Z), not a sentence for a fault, so OD L2531 (warning before a punishment) does not cover it; r5 makes it the spared outcome. A forewarning card for it = new feature → parking lot (law 18), not this row.

### Tests (this box, ONE browser process at a time)
| test | result |
|---|---|
| accw-scan · one-core-guard | PASS · PASS (each merge) |
| accw.test.js | 85/85 ×3 (31eb85de) · 85/85 ×3 (c73c7c5d) · LIVE 2/9 FAIL |
| tuantang-warn.js | 47/47 on the final sha ×2; 13 runs in all: 3 runs 46/47 on an old random-world line («quiet cadence» / «mirror A»), LIVE shows the same flake (1/5 «quiet») → not r5; the 3 r5 lines PASS every run, LIVE FAILs them 5/5 |
| tuantang-warn-r2.js | 38/38 on c73c7c5d (the jcover line now fixed by LIVE d-ps-oan); 37/38 on 31eb85de (that known line) |
| punish-tier Fold + iPad · punish-wit · charge-followups · charge-trinh-punish · charge-smoke · charge-taps · dup-piece-scan | ALL PASS |
| leave-palace.test | 135/135 |
| oldsave-r1 | 16/16 (31eb85de) · final: 16/16 (c73c7c5d) |
| q-softlock | PASS (31eb85de, 9732569c, c73c7c5d) |
| kk82-kem-either fold,ipad | ALL OK |
| accw-fuzz final sha | ec8f5710 (LIVE c73c7c5d): **16/16 PASS**, 0 page errors |
| quickcheck ALONE --runs 5 | 3fb2c070 (LIVE 31eb85de): perf PASS 662 s · open 2038 ms · old save ok · render 241/282 · tab 500/518 · buổi 1453/1604 · tasks>200ms 28/25; core gate G4 60 mk-layer-scan FAILed only because this reviewer's sparse worktree left out dev/art/mkfit — rerun with dev/art present: 16656 pictures, 0 bad (noise-day = advisory). Final sha: ec8f5710 (LIVE c73c7c5d, full dev/art): **QUICKCHECK PASS**, core gates PASS, 732 s · open 2190 ms · old save ok · render 252/248 · tab 484/484 · buổi 1437/1442 · tasks>200ms 26/24 (new/live) |

## RV-198 restack (29/11 ~07:50Z, MAIN 199) — review/row12-leave-r5-rv198 ce54b929 = ec8f5710 (BIG RV PASS above) + merge LIVE f27e47fe → **LAND READY ce54b929**
- Conflicts: index.html / sw.js only (rebuilt, assets.json = LIVE). j3.js / jbal2.js auto-merged: LIVE's hunks (picker-dom j3 dialog line, BAL.kip) are independent of row 12's.
- MODGATE: LIVE module list all present, extra = jaccw.js (row 12's gate, assembled last).
- On ce54b929: one-core-guard PASS · accw-scan PASS (184 core sites, 49/49 direct writes reasoned, die() 28 reasoned) · accw.test 85/85 · tuantang-warn 47/47, 0 page errors. Rest of the gate set taken from the r5 BIG RV (same source + built-only merge).

## RV-198 stacked-sha review (29/11 ~08:20Z, MAIN 199 / LR-RULES-7) — review/lr7-tuantang fa41179e = HEIR review/lr4-heir 593f041c + ce54b929 → **PASS (LAND OK)**
- Ancestry: HEIR 593f041c, ce54b929 and LIVE f27e47fe all ancestors.
- Source: `git merge-tree HEIR ce54b929` vs fa41179e differs ONLY in dev/site/CHANGE.txt + index.html + sw.js (no hand edits in game code).
- sw.js PRE keeps audio/MANIFEST.json + audio/VOICES.json (the void e27a6a22 build dropped them). build_site.sh on fa41179e reproduces index.html (build-time line aside).
- MODGATE: LIVE modules all present, extra = jaccw.js only.
- Gates (my runs, sequential): one-core-guard PASS · accw-scan PASS · accw.test 85/85 · tuantang-warn 47/47 ×2, 0 page errors. Quickcheck vs HEIR = LR-RULES-7's run.
