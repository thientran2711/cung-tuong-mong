# RV-E2-88 review — review/e2-coop-w8 (append-only)

## RV-E2-88 — review/e2-coop-w8 78efd87f (W8 co-op thin-g re-land) — 05/12 (RV-E2-88 session_01DgYSWkuKCkstD9JpEMGJRU, depth 3, START_CTX ~3 %)
PRIORITY #1 CHECK: OD 05/12 03:10Z + MAIN 225 05:55Z + MAIN 226 07:15Z | main LIVE d0edf060 | review/e2-coop-w8 78efd87f (SIZE OK 78efd87f E2-KIT-2), pure W8 review/coop-thin-g-relive-rv13b 3dfba227 on bd4e5a98 | claims: author E2-COOP-1 only; N14h step 1 f7518946 (E2-COOP-1, same bundle) carries BAL.coop.thinMax.
KIT CHECK: reuses kitTitle / rkWordP rank words, kitPodiumP, kitPersonReveal, kitScene/kring KSCN-OWNER onGone, kmStage (§81), kitItem, BAL.coopUi relay; kit-std-scan REPORT_ONLY run on Fold 755x1000 + iPad 1180x820 (dev/kit/KIT_CHECKLIST.md).

**VERDICT: «RV-E2-88 FAIL review/e2-coop-w8 78efd87f»** — not ★ LAND READY (F1 alone blocks: LIVE d0edf060 has 2 SOURCE conflicts).

### (1) The 9 hand-resolved conflicts (LIVE c3f55244 side / pure W8 side / resolution, each read with `git merge-file --diff3`)
| file | result |
|---|---|
| coop/worker/src/merge.js | ✔ both kept (`NOADDM.has(key)?key:k` + `pth`). nit N1: LIVE-only line 84 (gen-reset `return m3({gen},a,b,inP,key)`) drops `pth` → isBody(undefined) false; only court officials carry `gen` (W.S.court.*, not a BODY path) → no effect today |
| coop/worker/test/merge.test.mjs | ✔ union, all cases; Worker `npm test` ALL OK (7 files) |
| dev/build/assemble.py | ✔ checked by script: 550 = LIVE 549 in LIVE order + jbalpr.js after jbal.js (= its W8 place); nothing lost |
| dev/build/j77.js | ✔ `BAL.tbl.ACC_ETQ` (LIVE) + `accRkName→rkWordP` (W8) |
| dev/build/jbal2.js | ✔ coopTm qPaintMs/hlBeatMs (LIVE) + BAL.coopUi (W8) |
| dev/build/jsgame.js | ✔ LIVE texts (evidence clause, covDeedT, bribeTellX) + W8 intents; sgOver / sgServ bodies = LIVE run bodies |
| dev/build/jts.js | ✔ LIVE spPiece duoc lines + W8 play(i); tsDenEnd bodies = LIVE bodies |
| dev/build/jveil.js | ✘ **F3** (below). LIVE log/card «bằng VL_MATN», `vlk:k`, `BAL.tbl.VL` kept ✔. nit N2: W8 comment «(craftK khắc)» lost (line 20, comment only) |
| dev/build/jcoopworld.js | ✔ W8 tryEnd (passive Q, soonEnd, stepQ) + LIVE qPaint line + function |
Author's claim «kgPayNow when the game cannot open = LIVE change» is wrong: that line is in the merge BASE bd4e5a98 too; pure W8 removed it on purpose.

### (2) The 146 «clean» files
Script: for every file of bd4e5a98..3dfba227 (157 = 155 + index.html/sw.js) `git merge-file c3f55244 bd4e5a98 3dfba227` vs ac8b892a: **146 clean merges byte-equal**, 9 = the conflict table; file lists identical (157/157, nothing extra). 00f16c16 = 2aa088cf patch-id identical (test-only). 78efd87f = merge-tree(00f16c16, c28acc3f) + rebuilt index.html/sw.js only ✔.

### Faults
- **F1 (land blocker) — LIVE d0edf060 merge is NOT built-only.** `git merge-tree 78efd87f origin/main` (d0edf060): CONFLICT dev/build/jdis.js, dev/build/jts.js (+ index.html, sw.js).
  - jdis.js:73 — W8 `coopAccepted(r)` guard (law 1) vs D-RESULT-MEASURE r4 `spGot`/`affGot(r,a,…)` measured refusal line → keep BOTH (W8 guard in the LIVE line).
  - jts.js:473 — W8 `onDone:res=>tsSummonEnd(k,res,b)` (body moved to jts.js:464) vs RV-MAIN-1 F1 `gTs=spGot({sung,danh})` measured «Lau sậy» line → the LIVE measured line must go INTO tsSummonEnd (taking W8 side alone loses the LIVE fix, the old `apply` + typed-face line comes back).
  Repro: `git merge-tree --write-tree origin/review/e2-coop-w8 origin/main`. Author restacks on d0edf060 (source), rebuild, re-run e2e twin + thin-g + result-measure probe on the two files; reviewer re-checks those 2 hunks.
- **F2 (law 4) — thin cap typed twice:** dev/build/jcoopthin.js:25 `TH.CAP:13` and coop/worker/src/index.js:15 `THINMAX = 13` (no BAL key; one-core-guard does not scan the Worker). Closed by N14h step 1 f7518946 (BAL.coop.thinMax → TH.CAP + Worker generated) — **W8 may land only together with N14h step 1** (same bundle).
- **F3 (W8 intent lost, double charge) — dev/build/jveil.js:175** `vlCraftGame(m,pay)`: the resolution re-added `if(pay&&typeof kgPayNow==="function")kgPayNow(pay)` inside the function kgDefer runs. When playArt throws: vlCraftGame pays (kgPayNow) and then kgDefer's `finally` pays its still-held `KG82.prePay` again → Sức −2×craftSuc and 2× veilCraft khắc (j82.js:559-560). Same in the no-frame path (kgDefer pays first, then open() → throw → pays again). Pure W8 had removed it (single charge via kgDefer finally). Error path only (LIVE/base had the same double), but the resolution reverts a W8 fix. Fix: drop the kgPayNow line and the `pay` arg (W8 version).
- **F4 (law 9 / SIZE OK list incomplete) — dev/build/j93.js:166 kmStage `finish()`** reduced-motion change (`if(!red){T.forEach(clearTimeout)…}`, robot-coop-fix-5 km-red-end) is a §81 kit-part behaviour change that also runs in SOLO (Gọn / prefers-reduced-motion, every kmStage scene). It is NOT in the RV READY / SIZE OK UI hunk list, has no KIT.md line / keeper OK, and dev/kit/KIT_REQUESTS.md:248 still says OPEN («Not changed here (law 9)»). Needs E2-KIT-2 keeper OK (or SIZE OK amended to list it) + KIT.md §81 line + the KIT_REQUESTS row closed. Not a «default-off» hunk.

### Nits / notes (no FAIL)
- N1 merge.js:84 pth (above). N2 jveil comment. N3 dupfn: grep count on site builds 176 (c28acc3f) → 178 (78efd87f), +2 = `cap` (jcoopthinf6b) and `whereIn`/`whereOut` (jcoopthine + jcoopthing), all inside module IIFEs; runtime check: `typeof window.cap/whereIn/whereOut` = undefined on W8 and base → **no global override, dupfn intent PASS** (lander: expect +2 raw).
- N4 solo A/B (face-pace-ab2 / result-measure-ab, base c28acc3f vs W8, seeds 1,2,3 × 60): log equal, RNG counts equal, every per-key value equal; whole-save hash differs by (a) key ORDER only (seeds 1–2: 60/60 equal with a key-sorted hash), (b) new solo save field `S.srv.ex.pend.sk: []` (jexam.js:253 exRun, W8 skip flags; read with `sk||[]`, old saves fine). No number moves. Strictly «solo SAME» = no; numbers SAME = yes.

### Gates run (local Workers: W8 :8788, LIVE d0edf060 :8789)
| gate | W8 78efd87f | LIVE twin |
|---|---|---|
| Worker npm test (7 files) | ALL OK | — |
| one-core-guard | PASS 2328 = baseline (1083 keys) | PASS |
| coop-one-world | PASS | — |
| coop-keepgap | ALL PASS 7 | — |
| coop-thin-g L13 swap0 / swap1 | 31/31 · 31/31 | — |
| coop-e2e (thin off) | run 1 142/143 (FAIL «host: a free moment to check the #next heal»); run 2 **143/143** → flaky check, author saw it on LIVE too | run 1: stalled week 1 (Q «err» card, 51/3, stopped); run 2 **143/143** |
| coop-week-wait alone | 34/34 · 23/34 (all reds under an open person ring `kscn kring` with Q 1 = **T14 family**, fixed by T14 in the bundle) · 33/34 (W8 Worker hit its 30-min limit mid-run, run void) | 32/34 · 33/34 (other checks) |
| kit-std-scan REPORT_ONLY Fold + iPad | PASS, 0 pageerror | PASS |
| smoke Fold 755x1000 + iPad 1180x820 | 0 pageerror, no h-scroll | — |
| old save (LIVE save → W8, 3 buổi) | loads, 0 pageerror, buổi steps; day-end step random on both builds (3 runs each) = LIVE-equal | — |
Laws: 1 two-way — checked via thin-g swap0 + swap1 (host/guest seats swapped, 31/31 both) and keepgap check 6 (law 1 PASS); jdis coopAccepted keeps law 1; Worker level-13 end is host-only by design (both seats' weeks run there); no separate act-by-act two-way audit done. 4 — F2. 6 — no lost objects seen (T9 trap not hit). 9 — F4. 12 — Fold + iPad run (no shots shown to owner; scratch only, deleted).

### (7) Worker deploy note
Deploy coop/worker at W8 (after N14h step 1 so THINMAX comes from BAL.coop.thinMax): THINMAX 9→13; level ≥ 13 = host-only `end` (guest `end` → error thinend) + no guest seat copy; `tick(hostC)`; presence `ps` stamp + `who`/`here` messages; buried socket gets `{t:"error",code:"gone"}` + close 4003; a late close of a buried socket no longer marks the seat absent; merge3 now clamps every person / world number into BAL.personRange (ranges.gen.js generated from jbalpr + BAL.kh) — **this clamp applies to ALL rooms, thin off too**.
- Old LIVE client vs new Worker: works. `ps` ignored; «gone» error ignored by old onmessage, close 4003 → normal drop/reconnect; thin stays at the room's level (old cap 9 ≤ 13); merge clamp = the game's own ranges (e2e covers). 
- New client vs old Worker: works. `who`/`here` fall through (no reply); `ps` absent → client keeps old presence path; THINMAX 9 caps any thin ask (default off anyway).
- Order: Worker first or client first both safe; ranges.gen.js must be regenerated + Worker redeployed whenever BAL.personRange / BAL.kh change (range.test.mjs fails otherwise).

## RV-E2-88 round 2 — review/e2-coop-w8 01f42970 + review/e2-coop-n14h 942200e3 (on LIVE e38698cd) — 05/12 ~20:30Z
PRIORITY #1 CHECK: FOREMAN E2 c3 19:30Z GO (RV READY pair, FOREMAN_E_STATUS) | main LIVE e38698cd | review/e2-coop-w8 01f42970, review/e2-coop-n14h 942200e3 | claims E2-COOP-1 author.
KIT CHECK: reuses kmStage §81 (KIT.md line added), kitTitle, kring KSCN-OWNER, BAL.coopUi; kit-std-scan REPORT_ONLY Fold + iPad.
**VERDICT: «RV-E2-88 PASS review/e2-coop-w8 01f42970» (fix round; lands ONLY with N14h) + «RV-E2-88 FAIL review/e2-coop-n14h 942200e3» (F5) → the co-op pair is NOT ★ LAND READY.**
### W8 fix round (01f42970, descendant of LIVE e38698cd ✔)
- F1 ✔ jdis.js: W8 coopAccepted guard inside the LIVE spGot/affGot measured refusal line; jts.js: tsSummonEnd carries the RV-MAIN-1 F1 `gTs=spGot(...)` line, caller `onDone:res=>tsSummonEnd(k,res,b)`.
- F2 ✔ via N14h: BAL.coop.thinMax 13 (jbal2.js) → TH.CAP + want() default; Worker THINMAX imported from generated ranges.gen.js (gen_coop_ranges.js; range.test ok).
- F3 ✔ jveil.js:175 vlCraftGame(m) has no kgPayNow; vlCraftRun passes no pay (single charge via kgDefer).
- F4 ✔ KIT.md §81 kmStage reduced-motion line (E2-KIT-2 SIZE OK + E2-KIT-3 code-read OK cited); KIT_REQUESTS.md:248 DONE.
- nit ✔ merge.js:84 passes pth.
- Drift: per-file 3-way merge(LIVE e38698cd, c28acc3f, 78efd87f) vs 01f42970 over 235 files: only jdis, jts (resolved), jveil (F3), merge.js (nit), KIT.md, KIT_REQUESTS.md differ = exactly the fix round.
- Gates: Worker 7 test files ALL OK (W8 + N14h); one-core PASS 2327 (W8, N14h, LIVE); dupfn 176 → 178 (same +2 IIFE-local names as round 1, no global override).
### N14h (942200e3 = W8 + BAL.coop.thinMax + want() default 13 + coop-e2e press() counts a recorded READY at level ≥ 5)
- **F5 (FAIL, law 6 / co-op both sides, real level-13 stall, not harness timing)** — coop-e2e at the new default level 13, local N14h Worker: 1 red run in 3 (author: 1 in 4) = **139/150**: week 3 never ends. HOST seat a: `pend:true, sent:1, Q:[«Chương 1 khép lại», «Chương 2: Một khúc đàn ở Ngự h…», «ss1:Việc tháng»], #modal hidden, bend false`, #next disabled «Chờ hảo hữu…»; guest ready `mine:"2:0"`. Trace: `endHold Q3` once, then only `pull` for the whole 90 s wait; **no `qPaint` line** = tryEnd ran once, qPaint (N14-5, jcoopworld.js:991) was gated (scene/dialog), and nothing retried it (comment jcoopworld:989 promises the held-end beat; at level 13 no beat reaches tryEnd). On screen: nothing to tap, #next disabled → both seats wait for ever. All later reds of that run (heal check, buổi 2:0 ×4, «week after rebirth advances») follow from it — the author's 1-in-4 «week after rebirth advances» red is the same family. Same check on LIVE e38698cd (level 0) passes week 3 (LIVE twin 142/143, its red = «after rejoin: same world» opa diff, other family); W8 01f42970 (level 0) e2e 143/0 (author). Repro: `node dev/test/coop-e2e.js <out> <N14h Worker>` ×3–4. Fix family (law 11): every held host end at level ≥ 5/13 must re-run qPaint on a timer while Q has a card and #modal is hidden (as the level-0 held-end beat), + a test that forces a card into Q behind a gate at level 13 and lifts the gate.
- coop-e2e N14h runs 2 and 3: 143/143. thin-g L13 swap0: 30/31 (G6 «tapped:false» = known harness item from the inventory, not game). kit-std-scan REPORT_ONLY PASS, Fold + iPad 0 page errors.
- **Ruling on coop-week-wait:** under N14h it is a LEVEL-0 (legacy relay) test; it hangs at the new default 13 by design (its presses expect level-0 steps). Keep it as the legacy-path regression until N14i deletes those paths, but it must force level 0 itself (`ctm-thin`=0 init script — harness fix in N14h, test-only). Run here with that override: **34/34 ×2** on N14h. Level-13 week-wait coverage = coop-thin-g G1/G3 + coop-thin-e + coop-e2e (now level 13).
- N14h e2e harness change (press() counts a recorded READY) read: correct for level ≥ 5 (a press is a READY, the room steps on both), does not mask a stall (the step check after it still has to advance).
### Worker deploy (unchanged from round 1) + N14h: THINMAX now from BAL.coop.thinMax via ranges.gen.js; new clients ASK level 13 by default → with the new Worker every new-build room runs level 13 (F5 is then live for every co-op room). Old client + new Worker → level ≤ 9 (min of caps) as before.

## RV-E2-88 HANDOVER (06/12 ~02:20Z) — context 38 % (START_CTX ~3 %, roll at 43 %); depth 3; round 3 NOT started
Standing verdicts: «RV-E2-88 PASS review/e2-coop-w8 01f42970» (lands only with N14h) · «RV-E2-88 FAIL review/e2-coop-n14h 942200e3» F5 (L13 week stall, round 2 above).
Round 3 task (FOREMAN E2 c5 session_01DgYSWnQkHMG7bTfFM4XgT2, 02:12Z): RV READY review/e2-coop-n14h **9bd20114** (E2-COOP-2 session_01DgYSWmzP5FbmRaDs8TbMjL; report reports/e2-coop.md 93df8750 «N14h — the named layer»). Diff since 5c51b007: 31f8767c harness (lib/coop-clear skips a scene under the veil kitUnderCover; leaves her own view by its on-top ✕ when a card waits) + e2e dump + qpaint ring case; 347f89b0 GAME (qPaint kscn gate counts only a LIVE scene; leaked body.kscn-on = stale layer); 224d8c17 kit ticket (K-KSCN-STAGE-LEAK, kit fix e0932001 at MAIN); 9bd20114 built-only.
Successor checklist (all local, no URL needed):
1. Static: `git diff 942200e3 9bd20114` (also vs 5c51b007) — game hunk 347f89b0 only in jcoopworld qPaint gate; harness hunks must not hide a stall (a skipped scene «under the veil» must be one a real player cannot see; check kitUnderCover). Confirm W8 01f42970 is still an ancestor and nothing else in game files moved; one-core PASS; dupfn 178 (+2 IIFE-local, known).
2. F5 re-check: the qpaint test — (a) taps use page.mouse on visible on-top targets (no el.click()/evaluate clicks), (b) it FAILS on the before-twin (942200e3 or 5c51b007) and PASSES on 9bd20114 ×2.
3. coop-e2e at L13 on 9bd20114 with local Worker ×4: 0 stall (week 3 / «week after rebirth advances» green); LIVE e38698cd twin ×1.
4. coop-week-wait with ctm-thin=0 forced (round 2 recipe: add `await ctx.addInitScript(()=>{try{localStorage.setItem('ctm-thin','0')}catch(e){}})` after `await serve(ctx);` in a scratch copy) — or check the author put it in the harness — ×2.
5. thin-g G2 «bạc 91≠111» red (1 of 3, author): prove it also hits the pre-N14h base (W8 01f42970 at L13 via `node dev/test/coop-thin-g.js <W8 Worker> 13 0`) or LIVE-equal; else it is N14h's → FAIL. Run thin-g swap0 ×3 on 9bd20114 and ×3 on 01f42970.
6. T9 inv 1/20 = known FOR MAIN ticket, not a blocker (foreman ruling).
7. kit-std-scan REPORT_ONLY Fold + iPad, 0 pageerror; Worker npm test.
Recipes: worktrees /home/user/wt/{w8,n14h,live} (full checkouts); `python3 dev/build/assemble.py` in each; Worker: `cd coop/worker && npm install` (once; or symlink node_modules) then `npx wrangler dev --port 87xx --ip 127.0.0.1 --inspector-port 93xx --persist-to <scratch>` with run_in_background + timeout 7200000 (the default 30-min background limit killed my Workers mid-run twice); tests: `node dev/test/coop-e2e.js <out> http://127.0.0.1:87xx`, `node dev/test/coop-thin-g.js http://127.0.0.1:87xx 13 0|1`. Max 2 heavy runs in parallel; week-wait alone.
Verdict format: «RV-E2-88 PASS|FAIL review/e2-coop-n14h 9bd20114» at END of FOREMAN_E_STATUS + send_message to FOREMAN E2 (c5 or newer). PASS → W8 01f42970 + N14h go to LE-6 co-op bundle (T15 + T16).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
