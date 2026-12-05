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
