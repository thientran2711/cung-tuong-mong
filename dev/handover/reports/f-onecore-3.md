# F-ONECORE-3 — module rule tables, typed khắc and bare game rolls into BAL (law 4 ONE CORE + law 11)

Worker F-ONECORE-3, session_01UV1SzkdJGNToMrPA7t98iU, for FOREMAN F c7 (session_01UV1SzjFdVyC6omjzKXwtxG), MAIN 222 order. START_CTX ~4 % (get_session used_tokens read 0; estimate).
Branch **review/f-onecore-3** @ 13341449 (code 5e943f43 + measure follow-up), built on review/f-law1-bundle-r2 89c2845f, which went LIVE during the work: the branch is a fast-forward of LIVE 89c2845f.

PRIORITY #1 CHECK ('J70CFG SCAR70 OHARD69' / 'private table BAL one core' / 'Math.random jlant jsgame'): OD 0 | ledger 0 | claims 0 (F-ONECORE-3 = me, per F) | main: the tables named by main-audit-1 §3 (3046dde8) | review/*: no BAL.tbl / no table move on any review/*; review/robot10-onecore(-rv) = choice-value-scan --numplant (B, DONE, a different guard, nothing to reuse here); review/f-law2-cure 209e6099 edits jface / jrash / j70 cure lines — I did not touch jface.js / jrash.js and none of its j70 lines (my j70 hunks: lines 11, 299, 355, 576-577, 604).
Reused: one-core-guard (lexer, joinCode, maskBal, ratchet), one-core-bind (index / reads / prints), the f-law1-gaps-b seeded harness (Math.random + Date.now), BAL.btn (the khắc-key home of d-followups-1), BAL.actK, BAL.artLes.k, SRVA.<act>.k, BAL.odb.<module>.

## What changed (behaviour: none; every number is the same)

### 1. Private rule tables → BAL.tbl (57 tables, 41 modules)
Form (one rule, one place, same load order): `Object.assign(BAL.tbl,{NAME:<the very literal>});const NAME=BAL.tbl.NAME;` where the table stood.
The old name stays as an alias of the SAME object, so every reader, jdiff (mutates J70CFG.mot by key), CRAFT.speed (tests) and the co-op paths are unchanged.
`BAL.tbl={}` is declared in jbal.js (module-table block, with the rule). The guard's maskBal already treats `Object.assign(BAL.tbl,{…})` as a rulebook body.

| group | tables |
|---|---|
| MAIN 222 list (16) | H54 (j54) · TD (j55) · E68CFG, E68S (j68) · OHARD69 (j69) · J70CFG, SCAR70 (j70) · J71 (j71) · Q72CFG (j72) · R97CFG (j97) · PD_V (j52) · KCGTU (jkc) · KC2CD (jkc2) · LO (jlost) · WK = j83 craft needs (j83) · CRAFT (jcraft) |
| same family found by scan (41) | H54G · TDAMB · OBON69 · HDR70 · PD_END · TRW (jkc2) · WFAT (j83) · KV, KVT, KVACT (j51) · KT, KTG, KTPT (j53) · WD, WD_GMIN, WD_PR (j92) · KIEP · TM96_W (j96) · SUCC (j99succ) · VL, VL_CRAFT (jveil) · MEN, MEN_SHIFT (jmen) · RTC (jroute) · HT (jht) · TR_MH, TR_MW (jtrong, split out of one const) · DEED (jtrong) · BOUNDS (j65) · BD (jlogsync) · EFF (j75) · LUX_W, LUX_V (jinv) · TSB_THU_W (jtsb) · WKR_LV (jwkr) · K91VE_BASE (jcraft_ve) · COST (jaudit, inside its IIFE) · ACC_ETQ (j77, holds the typed greeting khắc) · MGP_ALMS_SHAPE (jmgpool_c) · ER (jstory, inside mg67) · KG82_R0 {go, pattern, steps} = the three typed `R0=[…]` round tables of j82 kg82Go / kg82Pattern / kg82Steps (read-only, now one BAL entry) |

Scan (law 11): every `const NAME={…}|[…]` with an ALL-CAPS name in dev/build/j*.js, pure data (numbers / true / false / null; keys may be quoted words), holding a non-zero number.
Before: **144** such tables outside BAL (the string-carrying SCAR70 / WK / ACC_ETQ / DEED / KTPT / MGP_ALMS_SHAPE / KVACT were moved besides). After: **90** = 88 non-rule tables kept with a reason (guard keep-list) + the 2 open rule tables below:

| reason | n |
|---|---|
| layout / art / colour / sound geometry (KIT_*, MGP_*, TOIL_*, NW_MARK, KIDBANDS …) | 41 |
| flag set (1 = member, no amount: SKIP, NIGHTP, SVT_*, HA_CAUGHT …) | 28 |
| timing ms / retry (VIB, VD, KFK_FIG, RK_HOLD, TD_MOOD …) | 10 |
| runtime state / counters (CR_B, TSB, MK, MW, KY) | 5 |
| index / enum map (HALL_IDX, SG_TR, KPK_TIER, ORD) | 4 |
| **RULE, open**: j20 BBAC — j20 loads at index 36, before jbal.js (58): BAL does not exist yet; needs a load-order move | 1 |
| **RULE, open**: jrash RASH (and jface FXF, which the detector skips because it reads a BAL key) — review/f-law2-cure edits those two files; move after it lands | 1 |

### 2. Typed khắc → BAL keys (whole family: guard kind `khac` 30 → 0, plus the typed `khac:2` fields and the `:1` fallbacks the guard does not see)
| site | was | now (value) |
|---|---|---|
| j2.js:256-257 art lesson (order) | can(2), kgDefer({…khac:2}), spend(2) | BAL.artLes.k (2) |
| jrcp.js:270 teacher lesson (order) | {…,khac:2} | BAL.artLes.k (2) |
| jrcp.js:208 read a recipe book | spend(1) (its gate already read BAL.btn.rcpRead.k) | BAL.btn.rcpRead.k (1) |
| j2.js:214 + j8.js:744 plant an item | can(2) / spend(2) | BAL.actK (2) |
| j6.js:25 rival act buttons, j70.js:604 «Hủy dung» gate, j19.js:164 guessWhy | can(2) | BAL.actK (2) |
| j21.js:86-93 «Sai tai mắt dò nơi ở» / «Mời đến cung ta» | `ptRow(..).o:1` ×4, spend(1) ×2 | new BAL.btn.scout.k / BAL.btn.invite.k (1) |
| j42.js:552/572/573/576 staff chat / frame | can(1) ×2, spend(1) ×2 | SRVA.chat.k / SRVA.frame.k (1; the card already printed SRVA.chat.k) |
| j55.js:177/213/214/212/219 court acts (tdBusy, tdAct, gift, probe/leak) | can(2) ×2, whyTime(2), spend(2) ×3 | new BAL.btn.tdAct.k (2) |
| j61.js:226 «Chào hỏi / Hành lễ», «Hỏi tên» | can(1) / spend(1) | new BAL.btn.k61Greet.k (1) |
| j70.js:299/355 start her own plot | can(2) / spend(2) | new BAL.btn.plot70.k (2) |
| jthaiy.js:142/144 «Hỏi chuyện» a physician | can(2) / spend(2) | new BAL.btn.thyHoi.k (2) |
| j77.js ACC_ETQ.khac (greeting) | typed in a private table | BAL.tbl.ACC_ETQ.khac (1) |

### 3. Bare Math.random game rolls → roll / BAL.odb (whole family scanned)
| site | was | now |
|---|---|---|
| jlant.js:45 Thắp đèn, tier ≥ 1 decoy shares shape/colour (order) | `Math.random()<.7` | `roll(BAL.odb.jlant.one)` = 70 |
| jsgame.js:76 Truyền lời board links (order) | `Math.random()<.6` | `roll(BAL.odb.jsgame.edge)` = 60 |
| j42.js:611-612 a maid's tư tình found (family) | `r=Math.random(); r<.25` … `r<.6?8:12` (one draw, two cuts) | `r=Math.random()*100; r<BAL.odb.j42.rlAffairOut` (25) … `r<BAL.odb.j42.rlAffairLaundry` (60) |
Same draw count; node proof over 1e7 draws + the exact float boundary: `x<t` ≡ `x*100<min(100t, BAL.odds.hi)` for t = .7 / .6 / .25 → 0 differences. None of the three is shown to the player (mini-game layouts / an outcome split), so no odds word (law 7) is printed.
Kept (not a rule number, with reason): j11:209 lightning, j90:64 / j91:257 / jtd:37 / jts:73 / jnwp:123,126 / jtoil:880 / jname:91 = cosmetic or name variety (main-audit-1 classed them so too); jdh:134 / jdh3:26,176 = stochastic rounding of a BAL amount; jky:145, jnf:131/310, jagharm:131, jsmg:42, jchat:134, j72c:106, j1:229 = the odds already come from a BAL key / rule function; jtsb:46 tsbSev, jrash:14, j70:587 = weighted picks over a table (TSB_THU_W / HDR70 now in BAL.tbl; RASH open).

## Guards extended
- **one-core-guard G6** (dev/test/one-core-guard.js): fails any ALL-CAPS pure-data numeric table typed outside BAL that is not in the reasoned keep-list (the list may only shrink: a stale entry fails too), and any alias that is not `const NAME=BAL.tbl.NAME`. Self-test: planting `const NEWTBL={cd:3,fee:9}` in j54 and `const H54X={a:1}` → FAIL with the file:name; removed → PASS. Frozen inline list updated 3592 → **2337** (the moves and khắc removed 56 inline numbers vs the bundle's 2393; no growth).
- **one-core-bind** (dev/test/one-core-bind.js): a module-level alias NAME of BAL.tbl.NAME is read as BAL.tbl.NAME (locals of the same name inside functions are excluded); a print of `NAME.x` must name a key that EXISTS in that table (literal evaluated from the module) and the table must be read by a rule. 57 such prints now checked, all ok. Self-test: `${KTG.planted.fond}` → MISMATCH «NO SUCH KEY»; restored → PASS.

## Proof: numbers unchanged
- `node dev/measure/f-onecore-3-same.js --static` → **STATIC PASS: 57 tables carry the very literal they had at origin/review/f-law1-bundle-r2** (byte-equal; KG82_R0 vs the three R0 arrays).
- Seeded before/after (`f-onecore-3-same.js` before.html = bundle-r2 build, after.html = this branch; Math.random, crypto.getRandomValues / randomUUID, Date.now and performance.now all seeded/frozen — without the last two, two runs of the SAME build differ from month 2, so the old harness could not prove sameness): `--cmp before2.json after2.json` → **F-ONECORE-3 SAME PASS: tables, 178 month hashes (6 lives × up to 36 months of real endTurn, cards answered) and the sgGraph board (40 seeds) identical**; BAL: every old key the same value, 10 keys ADDED (BAL.btn.scout/invite/tdAct/k61Greet/plot70/thyHoi, BAL.odb.j42.rlAffairOut/rlAffairLaundry, BAL.odb.jlant, BAL.odb.jsgame). A first run made while quickcheck ran in parallel showed 2 month hashes apart (life 2 m0, life 4 m1); the same lives re-run alone (sdiff, whole S compared field by field) are identical, and the clean sequential run above has 0 differences: load noise, not a change.
- tables by name (all globally reachable ones) + BAL minus BAL.tbl: identical JSON before/after.

## Tests (after build)
| test | result |
|---|---|
| one-core-guard | PASS (fails 0; inline 2337 = frozen) |
| one-core-bind | PASS (1766 prints, 0 mismatches; 57 BAL.tbl prints) |
| one-core-khac / one-core-text / one-core-text-rule | PASS / PASS / PASS |
| npc-purpose-scan | PASS (419 rows) |
| f-law1-gaps-a / f-law1-gaps-b (gaps) | PASS / PASS |
| f-odds-typed | PASS both devices (shown = rolled: sab 48/48 · 50/50, probe 25/25; typed odds left 0) |
| f-odds-ladder | PASS both devices |
| quickcheck (coregates G1-G5, old save from LIVE loads + plays a buổi, perf) | core gates PASS (G1-G5), old save ok; the full run's browser step hit perf longTaskMaxMs 5078 > ceiling 5000 once (new faster than live on every median: render 277/293, buổi 2201/2454); the browser step re-run alone vs LIVE 89c2845f: **QUICKCHECK PASS** · open 2375 ms · old save ok · render 306/292, tab 473/510, buổi 2069/3943, tasks>200ms 49/57 |

## Open (honest)
1. j20 BBAC (bạc per event) is a rule table typed before the rulebook loads; moving it needs jbal.js earlier in assemble.py or a later fill — a load-order change, not done here.
2. jrash RASH + jface FXF: rule tables in the two files review/f-law2-cure edits; move after it lands (same pattern, ~2 lines).
3. ~90 named CONTENT tables mix words and rule numbers (RANKS s/d bars, ORIGINS, IT prices, ILL, M70, ORD70, PET, TH_ARCH, DIL, KTE …). Their typed gains are already counted by the guard's inline kinds; moving their numbers is a bigger per-field pass (next F order if wanted).
4. Twin clamp tables: j65 BOUNDS {th,hh} and jlogsync BD {th,hh,mat,bac} hold the same stat bounds; j65 falls back to [0,100] for mat where jlogsync uses [0,10] (log text «at cap» only). Kept as two BAL.tbl entries so nothing changes; one key for both = a behaviour change for the mat line → owner of j65 to decide.
5. Typed numbers the guard does not count, seen on the way: j42.js:612 `d=20+R(10)` / `d>25` (beating), j55.js:214 `<3` (ask cool-down), j53 ktPT fallback `[.35,.35,.4]`, scalar consts like j83 `WCAP=8`. Not in this order.
6. j55 court acts (tdAct) spend khắc but their cards do not print «tốn: N khắc» (law 3 display gap, not a number fault); now one key exists to print.

## Sign-off hunks
FOR FOREMAN D (j68 / j70 / j72), all «table → BAL.tbl alias» or «typed khắc → BAL key», values identical:
- j68.js:9 E68CFG · j68.js:137 E68S
- j70.js:11 J70CFG · j70.js:576-577 SCAR70 + HDR70 · j70.js:299 can(2) → BAL.btn.plot70.k · j70.js:355 spend(2) → BAL.btn.plot70.k · j70.js:604 «Hủy dung» gate can(2) → BAL.actK
- j72.js:8 Q72CFG
FOR FOREMAN E2 (jkc / jkc2):
- jkc.js:25 KCGTU
- jkc2.js:196 TRW · jkc2.js:255 KC2CD

## Files
dev/build: jbal.js (BAL.tbl + 6 BAL.btn keys), jbal2.js (3 BAL.odb keys), 41 modules (tables), j2 j6 j8 j19 j21 j42 j55 j61 j70 jthaiy jrcp (khắc), jlant jsgame j42 (rolls); dev/test: one-core-guard.js (G6), one-core-bind.js (aliases), one-core-baseline.json (2337); dev/measure/f-onecore-3-same.js (new); index.html + sw.js rebuilt.

## F-RV17 REVIEW (F c7 order 23:30Z) — VERDICT: PASS · review/f-onecore-3-r2 9dba7f22 = FF of LIVE bc4a38e4
PRIORITY #1 CHECK ('J70CFG SCAR70 OHARD69 BAL private table'): OD 0 | main LIVE 3ca8c801 → bc4a38e4 (f-law2-cure landed) | review/f-onecore-3 13341449 | claims F-ONECORE-3 (worker), F-RV17 (this session). D + E2 sign-offs: FOREMAN_F_STATUS 00:22Z / 00:25Z (per F c7).
KIT CHECK: no UI part touched.
Restack: 13341449 rebased on LIVE 3ca8c801 (test-only delta), then on bc4a38e4 (f-law2-cure-r2): only index.html / sw.js conflicted (build_site.sh); one rebuild commit 9dba7f22. No source conflict (f-law2-cure touched jface/jrash/j70 cure lines; this unit's j70 hunks are other lines; RASH / FXF stay on the keep-list as «open»).

### Numbers unchanged — independent proof (own harness, not the worker's)
- Own seeded A/B (/tmp script, not in git): Math.random (own seed per life), Date.now, performance.now, crypto.getRandomValues / randomUUID seeded via addInitScript (before any game code); 4 lives × up to 30 months of real endTurn, cards answered with their FIRST option (the worker's harness uses the last); the WHOLE save S compared per month as JSON (not a hash). before = LIVE build, after = branch build, served over http.
  - on LIVE 3ca8c801: 102 months, raw differences 13 (life 0 only) → every one is a clock-derived id/timestamp (sp13.id, e68.lid, nrl, colLid, nfX.at/myAt: Date.now-based strings shifted by one tick); masked → **0 differences**.
  - on LIVE bc4a38e4 (after restack): 102 months, 43 raw → masked clock ids/timestamps → **0 differences**. BAL (minus BAL.tbl): **0 old keys changed**, 10 added (BAL.btn.scout/invite/tdAct/k61Greet/plot70/thyHoi, BAL.odb.j42.rlAffairOut/rlAffairLaundry, BAL.odb.jlant, BAL.odb.jsgame).
- RNG stream: roll(o) = `Math.random()*100<Math.min(o,BAL.odds.hi)` (j1:118; BAL.odds.hi 95; no global wrapper of roll — jcoopthinb's roll is a local of the co-op thin module). jlant `Math.random()<.7` → `roll(70)` and jsgame `<.6` → `roll(60)`: ONE draw each, same order, cut equal by design (70, 60 < 95). j42 `r=Math.random()` → `r=Math.random()*100` with cuts 25 / 60: one draw, both cuts on the same r, as before. Law 7: none of the three is shown to the player (mini-game layout / an outcome split), so no odds word is owed.
- Typed khắc → keys: every new key holds the old value (A/B: BAL values; one-core-khac PASS).

### Keep-list (88) — reasons checked
Sampled the classes against the code: flag sets (KLOW, OUT, ACC_DAY, NIGHTP, XK, ONE, LO_EV, RANK_ROOM …) are membership maps (1 = member); layout/art (MEN_NT boxes, KIDBANDS/KIDH = kid portrait bands/heights, ROT/MAN mini-game pool geometry, jsl SE = scene-light weight per season); timing (VIB vibration ms, VD retry ms, J59SW, RK_HOLD); runtime state (KY, TSB). No rule table found hiding as content. Borderline (advisory, not blocking): jtd TD_MOOD {vui 0, lo .6, buồn .9, giận 1.3} = the «Tiếp đón» mini-game's calm window in seconds — a difficulty number (law 5 territory) more than plain timing; F may move it to BAL.tbl with the other mini-game tables later. The list may only shrink (guard), BBAC / RASH marked open with reasons.

### Laws
Law 4 PASS (57 tables one place, aliases = same object; khắc + rolls read BAL; one-core-guard G6 + bind alias reading). Law 7 PASS (no new shown odds). Law 3 n/a (no player text change; worker's open #6 noted). Save compat PASS (two-way-oldsave LIVE → branch, 20 weeks, 0 errors; quickcheck old save loads + plays a buổi; tables are never saved). Nit: j42 srvStaffAct gate `can(SRVA.chat.k)` also guards «frame» (frame.k = chat.k = 1 today; should read SRVA.frame.k for the frame road).

### Tests on 9dba7f22 (LIVE bc4a38e4)
one-core-guard PASS · one-core-bind PASS (1766 prints / 0) · one-core-khac / one-core-text / one-core-text-rule PASS · npc-purpose-scan PASS (419) · f-law2-cure PASS · f-law1-gaps-a PASS · f-law1-gaps-b PASS · f-odds-typed PASS · f-odds-ladder PASS (Fold + iPad) · backlash-parity PASS · two-way-oldsave PASS.
quickcheck --runs 5 (CTM_LIVE_REF=origin/main bc4a38e4; the container restarted twice during earlier attempts, third run complete): CORE GATES PASS (18 hooks, coop no diff) · old save ok · perf median of 5 new/live: render 341/315, tab 533/541, buổi 2428/2375, tasks>200 66/66, longTaskMax 5656/5555 → the run reports FAIL only on the absolute ceilings (day-life longTasks200 75 > 72, longTaskMaxMs 5656 > 5000). Re-run of quickcheck.js ×5: render 260/263, tab 570/537, buổi 2896/1983, tasks 74/59 — and LIVE's own runs on the same box break the same ceilings (LIVE longTasks200 89 / 85 > 72, LIVE longTaskMax 6014 / 7636 > 5000) → box load, not this unit (it adds no per-tick work: aliases are the same objects). Judged by new-vs-LIVE medians: PASS.
VERDICT: PASS — review/f-onecore-3-r2 9dba7f22 READY (FF of LIVE bc4a38e4).
