# RV-D-22 — delta review review/d-focus-gm-b dee63278 → 833e1d42 (D-FOCUS-GM-6) — for FOREMAN D

PRIORITY #1 CHECK: OD law 3 (Tốn exact, one khắc) + law 11 + law 12 | main LIVE cda4109c at start (ls-remote; foreman says now ceb21a16 — lander restacks) | review/d-focus-gm-b 833e1d42 (prior RV-D-21 FAIL 1 reports/d-focus-gm-b-rv21.md, RV-D-20) | claims: D-FOCUS-GM-6 row.
KIT CHECK: reuses kitLineRange (j19, K-TIER-RANGE), kitParse + kitFaceOf (plaque reader), jdf dfOneFace; delta touches no kit file (j19 / jk* / j3) and no CSS (diff: dev/build/jone.js +5 −1, dev/test/d-tier-range.js new). KIT_CHECKLIST line touched: plaque Tốn row (exact, one khắc, each stat once). kit-std below.

## VERDICT: FAIL 2 — review/d-focus-gm-b 833e1d42 (game code fix is RIGHT; the new forced gate is not reliable — both items are test-only)

### The fix itself (jone.js doorFold) — OK
- `jone.js:216–220`: the door range now takes the MEMBER lines of every open way of a multi-way tier (F = `x.T` minus off / empty lines = the same `free` set the tier row merges at `:181`), a one-way tier gives its own line as before. Read it against tierRows: `both` rows carry `T:[m]` (one way) → unchanged; locked tier (lm) is filtered out by `OK` → unchanged. Correct.
- Gate bites: dee63278 **FAIL 4/101** and **FAIL 2/45** (every forced P5: «0 đến 2 khắc·Bạc 0 đến 40·1 đến 2 khắc·Bạc 0 đến 15»); mutation (833e1d42 with the old `RL` line put back, scratch build) **FAIL 3/312** and **FAIL 7/66**. On 833e1d42 every door face seen is right (0 face FAILs over ~800 face checks, P5/P6/P14/dola/ndo/xtri, both devices).
- Plaque Tốn == what the real tap takes (my probe, re-staged forced rival, ✓ on the lifted «Dò la» plaque, then each tier card option run by `chooseM` = the card's tap handler), Fold 755x1000 + iPad 1180x820:
  | dev | plaque Tốn | tier card (one level) | path → taken |
  |---|---|---|---|
  | Fold | 1 đến 2 khắc · Bạc 0 đến 44 | nhẹ «1 đến 2 khắc, Bạc 0 đến 17» · vừa «2 khắc, Bạc 44» · nặng «2 khắc» | nhẹ→Thử lòng 1 khắc · nhẹ→Dò la→Giao cho người làm 2 khắc + Bạc 17 · nặng 2 khắc · vừa→Tự ra tay: Mặc cả (game pending, 0) |
  | iPad | 1 đến 2 khắc · Bạc 0 đến 40 | nhẹ «… Bạc 0 đến 15» · vừa «2 khắc, Bạc 40» · nặng «2 khắc» | nhẹ→Thử lòng 1 khắc · nhẹ→Dò la→Giao 2 khắc + Bạc 15 · nặng 2 khắc |
  Every amount taken lies in the plaque range; both ends are a real tier price. One path took «2 khắc · Đức 2», no Bạc (vừa → Giao cho người làm → jtamco «Làm như thường», maid refused): j8 ACT.bribe pays the bạc only when the maid takes it (AG-ALL-2f3, OD 17/11), the card says «không mất bạc», Đức −2 is an outcome — not a cost fault, and not this delta.
- Family claim «no other pre-merged kitLineRange input» — TRUE. grep: 4 call sites outside the kit = jone tier row `:181` (raw member lines), jone door `:220` (fixed), jevdoor voRange `:101` (optLine(voOpt) — voOpt has no door / kline, so jone's kline wrapper `:245` does not fire), jkitpage `:82` (demo lines). Runtime hook (kitLineRange0 wrapped, every input line containing «a đến b» logged) over the forced worlds, both devices: **34 calls, 0 range inputs**.
- Shots (offline, /home/user/wt/rv22-shots, not in git, no CDN folder), looked 3× per device: iPad lifted «Dò la» Tốn «1 đến 2 khắc · Bạc 0 đến 40» (one khắc piece, each stat once), later re-stage «2 khắc · Bạc 0 đến 40» after Thử lòng was spent = the tier card. Fold: same row read from the DOM; the lifted plaque's top rows sit above the frame (kit plaque height = B, not a blocker per order; K-PLAQUE-TONCUT cut «Hạ uy thế» Tốn seen again, B).

### FAIL 1 — d-tier-range.js re-deal never re-deals: the «forced» case is still world-dependent (false FAIL on the right code)
- The world comes from what localStorage holds: `p.goto` on the same page deals the SAME world again (my probe: two gotos → same rivals «Uông Lăng Ba, Từ Lệ Hoa…»; after `localStorage.clear()` a new world, which then repeats). When the first world's reachable rivals have no maid to bribe (P5 «Dò la» is then a ONE door, `one:"one"`, all three ways in nhẹ — TRDBG shows `Dò la/P5/one` for every rival), all 16 «worlds» are that world.
- Repro on 833e1d42, gate as committed: run 1 **FAIL 1/298** «iPad: the forced multi-way tier was met (0 door faces over 112 rivals, 16 world(s))»; run 3 **FAIL 1/280** (same line); runs 2 and TRDBG ALL PASS 45/45, 154/154 (TRDBG Fold met only at world 7). The mutation run also missed on Fold (0 over 110 rivals, 16 worlds), so half the bite was luck. 2 false FAILs in 4 runs; on those runs that device's real-tap check is skipped.
- Fix (proved, scratch copy `/home/user/wt/rv22-probe/tr-fix.js`): before each re-deal `await p.evaluate(()=>{try{localStorage.clear()}catch(e){}});` then `p.goto`. With it: forced case met in world 1–2 on 8/8 device runs (branch ×2, base, mutation).

### FAIL 2 — the real-tap step re-stages and can land on a ONE door, then compares it with the tier range (false FAIL)
- The loop records `tap={vid,exp}` and later re-stages that rival with `__trGo`; by then her state moved (e.g. «Thử lòng» used, the maid's shift) and P5 can come back as a ONE door. Repro (fixed-redeal gate, 833e1d42): **FAIL 1/50** «Fold Lương Hương Ngưng «Dò la» (forced multi-way nhẹ), real tap: lifted plaque Tốn «2 khắc · Bạc 25» = «1 đến 2 khắc · Bạc 0 đến 66»»; my probe on the same kind of re-stage logged `p5.one:"one"` and the ✓ ran `t:Dò la` directly — the plaque was right for a ONE door, the gate's expectation was stale. (A second fixed run: ALL PASS 45/45.)
- Fix: in the tap stage, after `__trGo(v)`, re-run `check()` for that rival and take `exp` from THAT result; if P5 is not a multi-way tier door now, try the next forced candidate (keep a list in the loop, not one `tap`), FAIL only if none is left.
- Then re-run the gate ≥3× serial on 833+fix (both devices met + real tap each run) and once on dee63278 / mutation (must FAIL).

## Gates (my runs, offline build CTM_IMG_BASE="", images blocked; :8941 833e1d42, :8942 dee63278, :8943 mutation)
| gate | dee63278 | mutation | 833e1d42 |
|---|---|---|---|
| d-tier-range.js as committed | FAIL 4/101 | FAIL 3/312 (Fold not met) | FAIL 1/298 · ALL PASS 45/45 · FAIL 1/280 · ALL PASS 154/154 (FAIL 1 above) |
| d-tier-range.js + localStorage fix (scratch) | FAIL 2/45 | FAIL 7/66 | ALL PASS 45/45 · FAIL 1/50 (FAIL 2 above) |
| d-focus-gm.js 6 rivals ×2 | – | – | FAIL 2/179 (Fold home maid «Nâng đỡ» plaque not drawn + «Xử trí» tier card not up: a day card «Kính sự phòng» held the queue — load class, not this delta) · **ALL PASS 178/178** |
| d-focus-gm-b.js | Fold half PASS 72/72, then timed out at 25 min (run beside another) | – | run 1 FAIL 1/132 (iPad «Tung tin đồn (nơi chốn)» → «Giao cho người làm» not lifted = the known load flake RV-D-20/21 + worker) · run 2 **FAIL 8/132** · run 3 renderer crash (3 browsers at once) · run 4 alone **FAIL 4/138** — runs 2 and 4 = Note N1 (not this delta) |
| d-focus-gm-lines.js | – | – | **LINES PASS** |
| plot-scan SCAN_VIA=auto,talk,focus | – | – | **SCAN PASS** |
| plottap (DC_ONLY=plottap d-chain.js) | – | – | run 1 timed out (30 min, 4-way CPU load, no FAIL) · run 2 renderer crash (3 browsers) · run 3 alone **D-CHAIN ALL PASS 16/16** |
| one-core-guard | – | – | **PASS** (fails 0) |
| kit-std REPORT_ONLY SUBS=0 Fold+iPad | FAIL 6 (2 rules) | – | FAIL 6 (2 rules) = base |
| deleted files vs dee63278 | – | – | 0 (2 files, +70 −1) |

## Note N1 (NOT this delta, kit side → B; the gm-b gate goes red in some worlds)
- d-focus-gm-b, Fold, 2nd card «Tự ra tay: … / Giao cho người làm» of a harm deed with a plot road: lifted Mất holds «ra tay ngay chỉ Có cơ – Hoàng hậu Tăng Linh Vận sinh nghi thì khó thành hơn – sa xuống Mong manh thì đành bỏ mưu» (run 2: «Tung tin đồn», «Bỏ độc vào trà nàng» ×(nơi chốn) = 8; run 4: «Đẩy con nàng xuống hồ» ×2 ×2 = 4, with «Quý phi Tăng Thanh Ca sinh nghi»). It shows only in worlds where the road's «ra tay ngay chỉ …» half names a suspicious senior consort and is split off as its own piece; other worlds (RV-D-21, the worker, my run 1) never hit it.
- Cause: the kit card reader's road test `KIT_HINT_ROAD=/^Bày mưu\s/i` (`jk2b.js:275`, K-HINT-ROAD, unchanged in this unit since 11b4cda2) catches only the «Bày mưu …» half; dfNoHint (`jdf.js:61`, /^(Bày mưu|ra tay ngay chỉ)\s/) covers the focus plaques only. The delta (jone doorFold tier range) is not on this path (these deeds are ONE-door members, not tier rows).
- Route: KIT REQUEST for B — K-HINT-ROAD to also keep the «ra tay ngay chỉ …» piece out of Mất (same regex as DF_HINT, or keep the road as one piece). D must not edit jk2b (law 9). The lander should expect d-focus-gm-b red in such worlds until then; it is not a regression of 833e1d42.

## Laws touched
3: the door/plaque Tốn now exact (one khắc piece, each stat once, = what the tap takes) — fixed; the gate meant to guard it is unreliable (FAIL 1–2). · 4: no typed number; one-core PASS. · 9: no kit part made or changed. · 11: family scan correct (grep + runtime hook, 0 pre-merged inputs). · 12: Fold + iPad, looked 3×; Fold plaque top clip = kit B. · 2 / 6 / 7: untouched by the delta.

## Fix order for the worker
Test file only (`dev/test/d-tier-range.js`): FAIL 1 one line (localStorage clear before each re-deal) + FAIL 2 (expected taken at tap time, next candidate if the re-staged door is not a multi-way tier). No game code change needed; jone.js stays as is.

Cleanup: worktrees /home/user/wt/rv22 (833 built), rv22b (dee6), rv22m (mutation, never pushed), rv22-ho (docs); outputs /home/user/wt/rv22-out; probes /home/user/wt/rv22-probe (tr-fix.js, take3.js, fam.js, seed.js); shots /home/user/wt/rv22-shots. Nothing pushed to any code branch.

## RE-REVIEW (delta 833e1d42 → eb3531d6, test-only) — VERDICT: PASS review/d-focus-gm-b eb3531d6
PRIORITY #1 CHECK: same as above | review/d-focus-gm-b eb3531d6 (ls-remote ✓) | claims D-FOCUS-GM-6.
KIT CHECK: no kit / CSS / game file touched (diff = dev/test/d-tier-range.js only, +13 −7; game tree identical to 833e1d42 → the 833 build is reused).
- Diff read: F1 = `localStorage.clear()` before each re-deal (as proposed). F2 = every multi-way P5 rival of the met world is a candidate; at tap time the rival is re-staged and its face re-checked (`__trCheck`): not multi-way now → passed over (listed), wrong face → FAIL, else the expected range is THAT face's; new hard check «a forced multi-way «Dò la» was tapped for real» FAILs when no candidate is left. `__trCheck` lives in the last world's page and `out.taps` is that world's list — consistent.
- d-tier-range eb3531d6 on 833e1d42 code, serial pairs: **ALL PASS 88/88 · 67/67 · 89/89 · 101/101 · 74/74**; one run killed by my 25-min timeout during the iPad tap stage (renderer hang class RV-D-21 / worker saw; 55 PASS, 0 FAIL before it). Forced case met in 1–3 worlds and a real tap made every run (Fold 6/6, iPad 5/5); lifted plaque Tốn = the tap-time range each time.
- Still bites: dee63278 **FAIL 5/86**, mutation **FAIL 5/68** (forced P5 faces «0 đến 2 khắc·Bạc 0 đến 48·1 đến 2 khắc·Bạc 0 đến 18» + the new re-staged-face check).
- one-core-guard PASS. Deleted files 0. Every other gate result above stands (code unchanged); Note N1 (KIT_HINT_ROAD, B) stands, relayed by the foreman as a KIT REQUEST.
- Lander: index.html / sw.js / assets.json not committed on the branch — rebuild on LIVE.
