PRIORITY #1 CHECK: FOREMAN_B_STATUS LB-1 «STALE / NEEDS UNION» (~12:29Z) + CLAIM 12:33Z | main e070cba6 → 6c72039e → c9f2eca8 | review/lb1-43 66064adc, review/lb1-42 187fa917, 3dfba227 (W8) | claims: seat 12 (B-ACT-ART-2 archived) | START_CTX ~4 % (get_session context_usage 0 → own estimate) | depth 4
# B-UNION-1 report (Foreman B seat 12, session_01N1tNP2eC7S8wZhz6kEqh4v)
KIT CHECK: reuses kitRing (§104 picker, kitRing.close), the #modal .kring-held rule (jkring DAYQ-RING); no new kit part, no CSS.

## Branches
- (A) review/lb1-43-union = lb1-43 66064adc (lb1-42 + W8 coop 3dfba227) + LIVE c9f2eca8 + test-coop-making-ring a35453c9 + ring-picker fix.
- (B) review/lb1-43-union-now8 = lb1-42 187fa917 (no W8) + LIVE c9f2eca8 + ring-picker fix.

## Hand-hunk table
| file:line | B side | D side (LIVE) | result | variant |
|---|---|---|---|---|
| dev/build/j10.js:216 «Mời vào phe» | act-art `data-kactn="Mời vào phe"` | `rcvSabAdd(...)` small text (EV-FACE) | D line + data-kactn | A, B |
| dev/build/jsgame.js:252 «Mua chuộc» | W8 `run:m=>sgServ(s.sid,m)` (thin-guest engine) | EV-FACE line covDeedT/bribeTellX | D `line:` + B `pay/run` line | A only (lb1-42 does not touch jsgame) |
| dev/build/assemble.py | lb1-42 +jhcring.js; W8 +jbalpr.js AND 3 non-list lines (js+= jcoopthinf6b.js, js+= jcoopthing.js, subprocess gen_coop_ranges.js) | +jss*.js | 3dfba227's file + list union | A (B: list union +jhcring.js) |
| dev/kit/KIT_REQUESTS.md:689 | K-ACT-ART-KPPB | K-PLAQUE-KEM | append both | A, B |
| dev/kit/KIT.md:1003 K-EF-UNIT | K-EF-TAG text on the line | + K-EF-NBSP sub-line | B line + D sub-line | A, B |
| srvRehome/capSweep/figGC coop guards | W8 coopGuest() | untouched since bd4e5a98 | W8 as is (N14 COOP OK) | A |
| jksize.js (lost-tap 6c72039e vs frame-ratio) | frame-ratio L39-660 | lost-tap L681-689 | auto-merge, both present | A, B |
| j19.js / j63.js (K-EF-NBSP c9f2eca8) | K-EF-TAG/act-art | K-EF-NBSP | auto-merge, every added line of both present | A, B |
Built files index.html / sw.js: rebuilt with build_site.sh each step; no conflict marker anywhere.

## Fault found in lb1-43 66064adc (LB-1 merge)
assemble.py lost W8's 3 non-list lines → the built game had NO thin part G / F6b (grep «thin G her week» in index.html = 0; thin-g crashed at G6 «COOPW.thin.G undefined»). LB-1 confirmed; 66064adc dead. Added gate: every module named by assemble.py has its lines in dev/build/all.js (554/554; j80.js unreferenced on every side, pre-existing).

## Source-delta proof (A, vs LIVE)
B-only files == lb1-43 / 3dfba227; D-only == LIVE; shared files hunk-equal except the hand hunks; every '+' line of the W8, lb1-42 and LIVE deltas is present in the union except the replaced hand-hunk lines (script check).

## Ring-picker fault (ring-all unit, lb1-42) — fixed here (Foreman B ruling 14:22Z, keeper 23 OK)
Shape (coop thin-g wk 3): «Tuần mới» #modal up with the Hậu cung picker .kscn.kring still live. Cause: the #modal hidden-flip observer reads kitRing.cur.hc, which done() sets only after the open resolves → a card that shows in between is missed. Fix dev/build/jhcring.js: ONE rule hcFrameUp() (#modal on screen, not .kring-held) → hcGuard closes the hc picker; observer on hidden+class, re-attached from hcAfter; hcAfter checks; guard tick 400 ms ONLY from hcOpen until no hc picker is open/opening (keeper 23 condition). Toasts (#rtoast, Tin báo) keep the picker (they sit on top).
Family test dev/test/hcring-frame-close.js (Fold 755x1000 + iPad 1180x820; tabs court/rv/staff; F1 event card, F2 result toast, F3 notice, F4 opening race, F5 class-path card, F6 .hc-after-card race; every card button hit by elementFromPoint; guard tick stops):
| build | F1 | F2 | F3 | F4 | F5 | F6 | total |
|---|---|---|---|---|---|---|---|
| before (union 9f0dce30) | 6/6 | 6/6 | 6/6 | 6/6 | 6/6 | 0/6 (picker stays) | 30/36 |
| after (A + B) | 6/6 | 6/6 | 6/6 | 6/6 | 6/6 | 6/6 | 36/36 |

## Gates
(filled below)
### (B) review/lb1-43-union-now8 b96d18f3 (on LIVE b59d1b4b) — gate run 2 (alone on the box unless noted)
| gate | result |
|---|---|
| one-core-guard | PASS |
| hcring-frame-close Fold+iPad (36 cases + guard tick stops ≤1.3 s) | PASS 36/36, armed=false both |
| ksz-lost-tap-reaim | PASS |
| tell-face / rcv-sab-face / deed-duc-face Fold+iPad (D EV-FACE) | PASS ×6 (run 1 deed-duc Fold R14 FAIL once = one-off: run 2 PASS, LIVE 2/2 PASS) |
| f-odds-typed | FAIL 1 = PRE-EXISTING ON LIVE b59d1b4b: «STATIC typed odds left: jss.js:367 word(50) word(50)» (D story-spine module; LIVE run prints the same) → ticket FOR FOREMAN D |
| act-art-scan Fold | OVF 0; Giao tình › Phe phái: «Mời …» ×5 REAL + data-kactn «Mời vào phe», «Bán đứng» REAL, «Rời phe» PH (= waits the GO-LIVE CDN ACTS.json push «Rời phe»:"roi-phe-h", reports/b-act-art-1.md) |
| act-art-scan iPad | test crash in the seed (frame.evaluate «Cannot read properties of undefined (reading 'origin')», act-art-scan.js:34) ×2; LIVE has no act-art-scan.js (B's test) → OPEN |
| frame-ratio-scan | Fold 19 frames FAIL 0 · iPad 12 frames FAIL 0 |
| kit-std-scan Fold+iPad vs LIVE | NOT RUN (killed for the perf runs) |
| quickcheck vs LIVE b59d1b4b | FAIL perf: open 3008 ms, old save ok, core gates PASS; median 3 new/live render 339/302, tab 645/491 (limit 638), buổi 2863/2602, longTasks>200 85/42 (limit 63), longTaskMax 5073/2974; day-life longTasks200 85–89 > ceiling 72. Foreman ruling: REAL fail → perf bisect by unit. |
| perf bisect step 1 | see table below |

### (A) review/lb1-43-union — local head 79535a6e (pushed: 3dd2afbc; 79535a6e = + review/coop-week-wait-seatlag 2aa088cf, RV-16 REVIEW 13 PASS, test-only)
- On LIVE b59d1b4b (NOT yet 90fafe4f). Same gates as (B) apply + coop. Done on (A): EV-FACE ×6 PASS and one-core PASS on e070cba6 base; module gate 554/554; hcring 36/36.
- thin-g history: pure W8 3dfba227 swap1 = 31/31 in 5 min (fresh worker). (A) stalls were (1) the hc picker counted by lib/coop-clear MAKING → fixed by N14 a35453c9 (merged); (2) a card shown while the picker finished opening → fixed by the jhcring guard; (3) runs 14:14–14:39 were CONTAMINATED (two room tests at once); (4) clean run on 1cc7cafd: week-1 stall at a plain .kscn scene with Q 4–5 cards held, #modal hidden, body kdlgs-on — cause OPEN; another clean run FAILED G6 (pick not tapped). Not yet compared against pure W8 with the same seed/swap.

### Perf bisect step 1 (quickcheck vs LIVE b59d1b4b, alone on the box, sequential; LIVE numbers move run to run)
| build | open ms | render new/live | tab new/live (limit) | buổi new/live | tasks>200 new/live | day-life longTasks200 (ceiling 72) | longTaskMax | core gates |
|---|---|---|---|---|---|---|---|---|
| (B) b96d18f3 run 1 | 3008 | 339/302 | 645/491 (638) FAIL | 2863/2602 | 85/42 FAIL | 85–89 FAIL | 5073 FAIL | PASS |
| (B) b96d18f3 run 2 | 2249 | 309/270 | 621/494 | 2416/2331 | 78/54 | 78–92 FAIL | 5903 FAIL | FAIL g4 50-coop-one-world (first time; run 1 PASS) |
| (B) minus ring-all (temp f2a81287, local only) | 2686 | 280/258 | 577/602 | 2456/2028 | 56/50 | 91 FAIL | 7181 FAIL | FAIL g4 90-button-crawl |
Reading: removing ring-all brings the RELATIVE numbers back (tab and tasks>200 ≈ LIVE), so ring-all is the main relative cost; but the ABSOLUTE day-life ceiling 72 and longTaskMax 5000 fail even without it → either another unit or the box/LIVE itself is over those ceilings (LIVE's own day-life count was not printed: quickcheck compares only new vs ceiling). Core-gate failures differ per run (noise or real) — not judged.

## HANDOVER (B-UNION-1 rolls: context ~40 % of 1M, start ~4 %, roll line 44 %)
State (all pushed review/*, never main):
- (A) review/lb1-43-union **79535a6e** (on LIVE b59d1b4b; LIVE is now 90fafe4f → restack needed). (B) review/lb1-43-union-now8 **b96d18f3** (on b59d1b4b; restack on 90fafe4f).
- KEEPER OK (keeper 24, carried by keeper 25) on jhcring 5d3e5524: «hcArm() 400 ms tick only from hcOpen, self-clears when no hc picker is open/opening; hcWatch() re-attaches the #modal observer from hcAfter; no polling while nothing is open = keeper 23's condition met. Conditions for RV: hcring-frame-close Fold+iPad PASS incl. HCR.armed()=false ≤1.3 s, kit-std-scan Fold+iPad count = LIVE, quickcheck vs LIVE PASS.» — quote it in RV READY.
Restack recipe (per variant): sparse worktree; `git merge --no-commit origin/main`; built files `git checkout --theirs index.html sw.js`; KIT_REQUESTS append-union + assemble list union with /home/user/wt/union-out/res.py (keeps the HEAD file, i.e. W8's 3 extra assemble lines in (A)); `bash dev/site/build_site.sh`; commit; gate `python3 /home/user/wt/union-out/gate.py <base>..<ref> …` (every module in all.js; every added line of each side present; only hand-hunk lines «lost») — copy both scripts into your worktree if the scratch is gone (texts in this report's hand-hunk table).
Next steps:
1. (B) perf bisect, alone on the box, cap ≥ 60 min per quickcheck (a full run takes ~40 min): union minus act-art, minus frame-ratio, then the rest of lb1-42's units (lb1-42 = act-art + raw-id + ring-all + frame-ratio + spk-face + K-EF-TAG + newlife-leak-2 + KIT-MG-BACK + test-ksz-late-tap-reaim); also run quickcheck on LIVE itself (CTM_LIVE_REF = previous LIVE) to see whether LIVE passes the absolute day-life 72 / longTaskMax 5000 ceilings on this box. Report the table to Foreman B (session_01N1tNP3415dYdwrgRDmCUok); culprit → its author/keeper.
2. (B) open gates: kit-std-scan Fold+iPad (REPORT_ONLY=1 node dev/test/kit-std-scan.js index.html <out>) on (B) AND LIVE (counts must match); act-art iPad crash (act-art-scan.js:34 seed «reading 'origin'») → copy the script into a LIVE worktree to see if LIVE crashes the same; kit-ef-unit needs `<url> <outdir>` (serve the worktree over http).
3. (A): after (B) is clean, same gates + thin-g ×10 swap0+1, ALONE (one room test at a time; `pkill -f coop-thin-g` before; fresh `npx wrangler dev --local --port 8787 --ip 127.0.0.1` in coop/worker of the (A) worktree after `npm install`). Recipe: `WEEKS=4 timeout 1500 node dev/test/coop-thin-g.js http://127.0.0.1:8787 13 <0|1>`; DBG=1 prints per-step seat dumps. Compare EVERY stall with pure W8 3dfba227 (build it: `python3 dev/build/assemble.py` in a 3dfba227 worktree, it needs dev/index.html) with the same swap. Open (A) stall shape: week-1 plain .kscn with Q cards held, #modal hidden, body «kdlgs-on».
4. RV READY → B-RV-16 session_01N1tNP5jKmTuMugYZNwC4tp + B-QC-2b session_01N1tNP51jU8S9vbh5sknv4c + LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK + Foreman B.
Tickets out: f-odds-typed jss.js:367 word(50) ×2 = LIVE (FOR FOREMAN D). GO-LIVE notes unchanged from lb1-43 (CDN ACTS.json 5 adds; co-op Worker deploy for (A)).
Scratch on this box (may vanish): /home/user/wt/union (A), /home/user/wt/union-now8 (B), /home/user/wt/bis-ring (temp, do not push), /home/user/wt/w8base (3dfba227), /home/user/wt/union-live, logs /home/user/wt/union-out/.

## B-UNION-2
B-UNION-2 = session_01N1tNP3PC11yy3hsVvANRnu; START_CTX ~4 % (get_session context_usage 0 → own estimate); depth 7
PRIORITY #1 CHECK: OD 0 | ledger 0 | main 90fafe4f (LIVE; includes F f-perf-cold-r8 0f137ad5) | review/* lb1-43-union 79535a6e, lb1-43-union-now8 b96d18f3 | claims B-UNION-1 → B-UNION-2
KIT CHECK: reuses kitRing / jhcring guard as landed by B-UNION-1; no new kit part, no CSS.

### Restack on LIVE 90fafe4f (fresh box: scratch scripts were gone, rewritten at /home/user/wt/uo/res.py + gate.py)
| variant | new branch | head | conflicts | resolution | gate (modules in index.html; '+' lines of each side present) |
|---|---|---|---|---|---|
| (B) | review/lb1-43-union-now8-l90 | 3ca517e2 | assemble.py list, CHANGE.txt, index.html, sw.js | list union (+jght.js after jnotefix.js); CHANGE keeps both; built files rebuilt | 548/548; only the hand-hunk list line «lost» on both sides |
| (A) | review/lb1-43-union-l90 | 2e6e7338 | same | same; W8's extra assemble lines kept («thin G her week» in index.html = 1) | 549/549; only the list line «lost» |

### LIVE moved to 3046dde8 (Foreman B 19:42Z) → second restack (built-only conflicts, rebuilt)
- (B) review/lb1-43-union-now8-l90 **8275e429**, (A) review/lb1-43-union-l90 **28803352** (both = previous head + merge 3046dde8). Gate: 548/549 modules; only the list hand-hunk «lost».

### LIVE-alone quickcheck (90fafe4f vs its previous build 8775d3af, full quickcheck.sh, alone on the box, 2504 s)
- perf PASS: day lives 3/3, longTasks200 [52,39,54] (≤72), new median longTaskMax 4170 (live side runs 5255/3507/…): LIVE passes the absolute ceilings on this box in this run.
- CORE GATES FAIL on LIVE itself: G4 93-press-keep («Tuyển chọn · Cúi đầu chờ xét · row text covered: DIV#kveil.kscrv», iPad); hooks 94-q-softlock (4) and 95-next-dead (FIX-6 4) also rc=1. → LIVE ticket, not union.

### Perf bisect on LIVE 3046dde8 (dev/tools/quickcheck.js perf part, 3 new + 3 live INTERLEAVED per run, same box, alone; ~8 min/run)
tasks = longTasks200 per run (all runs are day lives), max = longTaskMaxMs; ceilings day 72 / max 5000
| build | new tasks | live tasks | new max | live max | tab new/live (median) | verdict line |
|---|---|---|---|---|---|---|
| (B) 8275e429 run 1 | 72,68,63 | 37,59,64 | 5608,4477,3626 | 5006,6134,4391 | 646/506 | PASS |
| (B) 8275e429 run 2 | 89,91,68 | 48,61,69 | 5646,5351,4050 | 4731,3885,5874 | 589/524 | FAIL day 89,91 >72; max 5351 |
| (B) minus act-art | 88,63,95 | 51,40,66 | 3861,3921,4359 | 4957,5319,5468 | 606/606 | FAIL day 88,95; buổi 8100 |
| (B) minus frame-ratio | 60,88,73 | 49,74,58 | 6906,6019,8917 | 6938,5317,4566 | 600/530 | FAIL day 88,73; max 6906 |
Reading so far: act-art and frame-ratio are NOT the cost (removing either leaves new ≈ (B)). LIVE also breaks the longTaskMax 5000 ceiling in 4 of 4 runs (5006–6938) → longTaskMax is box noise, not a union fault. The day-life count is the real gap: (B) median ~70–89 vs LIVE ~59.

### Perf bisect step 3 (same method: quickcheck.js perf, 3 new + 3 LIVE 3046dde8 interleaved, alone; tasks = day-life longTasks200 per run, ceiling 72)
| build (union (B) 8275e429 minus …) | new tasks | live tasks (same run) | new max ms | verdict |
|---|---|---|---|---|
| ring-all (whole unit incl. jhcring) | 76,104,84 | 51,65,66 | 5458,6455,3794 | FAIL day |
| jhcring only | 70,100,62 | 48,51,58 | 4274,5290,6358 | FAIL day 100 |
| LIVE vs LIVE (noise control) | 36,49,49 | 46,56,56 | 10734,4752,4375 | PASS |
| raw-id + spk-face + K-EF-TAG + newlife-leak-2 + KIT-MG-BACK | 51,41,43 | 53,57,65 | 3658,3731,3902 | PASS |
| every unit (≈ LIVE + jhcring) | 53,53,60 | 54,70,55 | 3751,3982,3954 | PASS |
| newlife-leak-2 only | 98,72,72 | 74,46,59 | 4940,6474,5369 | FAIL day 98; tab 693/500 |
| raw-id + spk-face + K-EF-TAG + KIT-MG-BACK | 52,52,44 | 63,42,55 | 5066,5128,3302 | day OK; max 5066 (LIVE 5928 same run) |
| KIT-MG-BACK only | 65,61,45 | 52,64,48 | 4904,4290,4757 | PASS |
| spk-face only | 60,67,49 | 47,59,38 | 7321,4252,4258 | PASS (max 7321 one run; LIVE 7036 same run) |
CULPRIT (two units, each about half; removing EITHER brings (B) to PASS; together ≈ +20 day-life long tasks):
1. KIT-MG-BACK (KIT 32.10b) dev/build/jk4.js:1196 — CSS `body:has(#ov:not([hidden])) #kdaytc{…}`: a `:has()` on body re-matches on every DOM change in the page (style invalidation over the whole tree); + jk4.js:1186 kitDialogOpen() `ov.getClientRects()` (a layout read in a function called from MutationObserver syncs, jk4.js:1059/1133).
2. K-SPK-FACE-2 dev/build/jkstage.js:99-139 kstgSpkFace() — caps() (jkstage.js:114) calls getComputedStyle(f).display per faces row on every stage paint (forced style recalc; with the body:has rule above each recalc is the full-page match → the two multiply).
Hint for the authors (not done here, worker order = report): replace the body:has rule by a class toggled where #ov opens/closes (kitOvSync already watches #ov), and in caps() test the class/hidden state instead of getComputedStyle.
NOT the cost: act-art, frame-ratio, ring-all, jhcring guard, newlife-leak-2, raw-id/K-EF-TAG (not tested alone; inside the PASS groups). longTaskMax 5000 fails on LIVE too in most runs (box noise).

### (B) open gates on 8275e429 (LIVE 3046dde8)
| gate | (B) | LIVE 3046dde8 | result |
|---|---|---|---|
| kit-std-scan Fold+iPad (REPORT_ONLY) | X01–X23 all 0, page errors 0 | X01–X23 all 0, page errors 0 | PASS (count = LIVE). Coverage note: Fold «result» scene not reached on (B) (reached on LIVE); iPad result not reached on both |
| act-art-scan iPad run 1 | 139 buttons / 46 views, no crash: REAL 37 · EMPTY 35 · PH 33 · NONE 34 · OVF 0; Phe phái «Mời …» REAL, «Rời phe» PH (waits CDN ACTS.json) | (B's script copied to a LIVE tree, removed after) 137 buttons / 46 views: REAL 55 · PH 24 · NONE 58 · OVF 0; Phe phái all NONE | the old seed crash («reading 'origin'», act-art-scan.js:34) does NOT reproduce on 3046dde8 (2/2 runs rc 0) |
| act-art-scan iPad run 2 | 81 buttons / 20 views (walk: «no sub-tabs for court/rel/kid» — the Hậu cung / Hoàng tự tabs are ring views on (B), so ui-tour walk finds no sub-tab row; Phe phái, pets, Việc nhờ not reached this run) | – | TEST FLAKE (walk coverage differs run to run); EMPTY 35 in run 1 = CDN pictures not loaded within the 8 s wait (run 2: EMPTY 5). Not a game fault. OPEN for the act-art author only if RV wants a stable count: walk should treat ring views as views |

### K-UNION-PERF folded + LIVE 3ca8c801 (third restack)
- (B) review/lb1-43-union-now8-l90: ff to d5f3c9f1 (B-KIT-PK-7 K-UNION-PERF) → merge LIVE 3ca8c801 = **6dcbabdd** (built-only conflicts, rebuilt). Gate: 548 modules; lost = list hand-hunk + exactly the 2 lines K-UNION-PERF replaces (jk4 body:has rule, jkstage caps()).
- (A) review/lb1-43-union-l90: K-UNION-PERF source hunks applied (3cb3cb54) → merge LIVE 3ca8c801 = **e6cdb5ce** (rebuilt). Gate: 549 modules, same lost set; «thin G her week» in index.html = 1.
### (A) thin-g run 1 (on 28803352, before the fold; local Worker wrangler dev 8787 from (A) coop/worker; WEEKS=4 swap 0; alone)
- G0, G0b, G6b, G6 (×2), G9, G9b, G1 week 1, G1 week 2 ok; week 3 STALL → timeout 1500 s («press1 … Target page closed» = the timeout kill). Same open stall shape B-UNION-1 left (week stall, cause OPEN). Next: final perf ×3 (B)+(A) vs LIVE 3ca8c801 alone, then thin-g ×10 swap 0/1 with DBG=1 on e6cdb5ce + pure W8 3dfba227 same swap for every stall.

### FINAL PERF (Foreman B c7 format): ×3 INTERLEAVED with LIVE 3ca8c801 in the same session, alternating first-run order; quickcheck.js --runs 1 per run (live-new = the LIVE tree run as «new», the union html as «old»); alone on the box. cards = leftover cards at the buổi (buoiCards)
| variant run (order) | union tasks / max / tab / buổi / cards / render | LIVE tasks / max / tab / buổi / cards / render |
|---|---|---|
| (B) 6dcbabdd r1 (new-live) | 34 / 5510 / 538 / 1228 / 0 / 189 | 48 / 4273 / 428 / 5619 / 1 / 306 |
| (B) r2 (live-new) | 38 / 8664 / 535 / 1548 / 0 / 177 | 57 / 4814 / 500 / 7449 / 3 / 288 |
| (B) r3 (new-live) | 41 / 5197 / 564 / 1924 / 0 / 354 | 64 / 7116 / 411 / 1883 / 0 / 313 |
| (A) e6cdb5ce r1 (new-live) | 41 / 4561 / 479 / 1866 / 0 / 300 | 30 / 4216 / 466 / 1407 / 0 / 248 |
| (A) r2 (live-new) | 49 / 4502 / 398 / 9585 / 5 / 216 | 31 / 5972 / 366 / 938 / 0 / 170 |
| (A) r3 (new-live) | 47 / 4460 / 457 / 2066 / 0 / 272 | 43 / 7521 / 449 / 1985 / 0 / 288 |
Medians (B): union tasks 38 / max 5510 / tab 538 / buổi 1548 / render 189 vs LIVE 57 / 4814 / 428 / 5619 / 306 → day ceiling 72 PASS (all ≤41); tab 538 ≤ limit 556 PASS; longTaskMax: union over 5000 in 3/3, LIVE over 5000 in 1/3 here and 3/6 across the session (4814–7521) → box noise per the B rule (LIVE fails the same ceiling in the same session). (B) = PASS.
(A) first 3: union tasks 47 vs LIVE 31 (relative limit 31+15.5 = 46.5 → 0.5 over; LIVE's three A-runs 30/31/43 were the lowest of the session, all six LIVE runs median 45.5); max PASS (union ≤4561 all, LIVE 5972/7521); buổi r2 9585 ms with 5 leftover cards (once; LIVE B-r2 also 7449 ms / 3 cards) → 3 more (A) runs (live-new, new-live, live-new) below.
| (A) r4 (live-new) | 33 / 3592 / 516 / 1462 / 0 / 184 | 34 / 3649 / 358 / 1382 / 0 / 161 |
| (A) r5 (new-live) | 62 / 4404 / 499 / 10250 / 4 / 311 | 37 / 4058 / 544 / 2906 / 1 / 211 |
| (A) r6 (live-new) | 31 / 3679 / 480 / 1867 / 0 / 215 | 34 / 3443 / 438 / 1624 / 0 / 275 |
Medians (A) ×6: union tasks 44 vs LIVE 34 (limit 51) PASS; day ceiling 72 PASS (max 62); longTaskMax union ≤4561 all 6 PASS; tab 479 vs 443.5 PASS; buổi 1966 vs 1515 PASS on medians.
⚠ WATCH (A only): a buổi with 4–5 LEFTOVER CARDS and ~10 s (9585 / 10250 ms) in 2 of 6 (A) runs; LIVE 0 such in its 6 (A) runs (max 1 card, 2906 ms) and 1 in 12 session-wide (B-r2: 3 cards, 7449 ms); (B) 0 cards in 3/3. Not a ceiling FAIL (buổi ceiling 45000) but a likely real (A)-only shape (W8 co-op code is the (A)-only delta) → flagged for RV / W8 author; not bisected here.

### RV READY (B) sent (≈23:45Z) → B-RV-17 + B-QC-2b: review/lb1-43-union-now8-l90 @ 6dcbabdd
- hcring-frame-close on 6dcbabdd: 36/36 ×2 alone, armed=false Fold+iPad; one run made while a co-op thin-g ran = 35/36 (iPad staff F6 race, picker not closed) → load-sensitive, flagged to RV.
### (A) thin-g week 2/3 stall — diagnosed (watchdog probe, uncommitted)
- Ring on the guest = the PLACE ring opened on arrival: kitRing.cur.o = {mode, arrive, at} (dev/build/jkring.js:376 arrive(), called from the goTo wrapper :378 and renderStage :382); cur.hc false, HCR.armed false, tab «act», place home. NOT the Hậu cung picker.
- Shape 1: «Tuần mới» #modal ABOVE it; elementFromPoint at the card button = #modal ✕ → reachable (RING-YIELD jkring.js:42/64: #modal z 280 above the ring by design). Shape 2: no card, ring live at home, «Sẵn sàng» under it → a player taps the ring's ✕.
- The bot (dev/test/lib/coop-clear.js SCN :121 / MAKING :141) exempted only kitRing.cur.hc (B-COOP-N14), no step knew the arrival ring → waited for good = HARNESS shape. LIVE A/B impossible (LIVE has no ring-all; coop-thin-g needs W8). Foreman B c7 accepted the diagnosis.
- Test-only fix (A) **9d8880b9** lib/coop-clear.js: SCN/MAKING also exempt the arrival ring (tab view); step 0d: no card up + arrival ring → tap its ✕ ONLY when the ✕ is really on top (elementFromPoint), no hidden close (a ring with no reachable ✕ stays a stall → FAIL).
- Pre-fix-variant run (with a close fallback, before Foreman's no-self-heal rule): coop-thin-g 31/31. ×10 (swap 0/1 alternating) on 9d8880b9 running.
- Note to ring keeper (filed by Foreman to keeper 27): arrive() via the goTo wrapper (jkring.js:378) ignores window.__bot / __kringOff / __kringArriveOff that renderStage (:382) honours.

### REVIEW 18 (B-RV-17) FAIL → fix: jhcring F6 late-.hc race under load (no timer window) + restack on LIVE bc4a38e4
- Cause: the 400 ms tick self-cleared when it saw «no .hc AND not busy» — exactly the window between an open resolving and R.hc being set (F6: card shown, .hc lands 50 ms later); under load the tick lands in that window, stops, and nothing closes the picker (= co-op week-3 stall on a weak device).
- Fix dev/build/jhcring.js (in (B) **ce849552** = merge LIVE bc4a38e4 + fix): the picker is marked OURS at the moment its open resolves — `hcMark(R,key)` sets R.hc AND a WeakMap HCM ring→tab, and runs the frame check AT the mark (a card already up closes it at once). `hcIs(R)` (R.hc or marked) / `hcKey(R)` are read by hcGuard, the #modal observer, hcAfter (both tab-change and frame closes) and the tick (never self-clears while a marked ring is up). No wall-clock dependence. HCR.is exported. 3 call sites (rank ring, chunk ring, plain ring) `R.hc=key` → `hcMark(R,key)`.
- Proof, hcring-frame-close Fold+iPad under load (co-op thin-g ×10 + quickcheck probe running beside it, loadavg 4.5–8.1 on 4 cores):
| build | runs | result |
|---|---|---|
| old 6dcbabdd | 3 | 36/36, 36/36, **35/36 (Fold court F6: picker not closed)** |
| fix ce849552 | 5 | 36/36 ×5, armed=false Fold+iPad every run |
- Source gate ce849552: 548 modules; lost = list hand-hunk + K-UNION-PERF's 2 replaced lines + the 7 jhcring lines this fix replaces. Built-only conflicts with bc4a38e4.
- Needs KEEPER OK again (jhcring changed) → via Foreman B.
### (A) leftover-card probe (quickcheck copy, untracked; 3 runs (A) 9d8880b9-base vs LIVE 3ca8c801)
| run | union cards (after the buổi; still there after 3 s) | LIVE cards |
|---|---|---|
| 1 | 1: «Việc chủ sai» (pid err, 3 opts) at [turn 0, buổi 1, month 3, year 1] | 2: «Có khách tới thăm» (ev id 1), «Có khách đến chơi» (pid rcvAsk) |
| 2 | 0 | 0 |
| 3 | 1: «Việc chủ sai» (pid err) | 0 |
The 4–5-card buổi did not recur in these 3 runs; every leftover is a normal pending card (options, waits for the player), none clears by itself in 3 s.

### KEEPER OK (keeper 27, session_01N1tNP6wuLXhTUJ8fLgfyAQ) on ce849552 jhcring hcMark/hcIs/hcKey; nit answered: kitRing.close(now) (jkring.js:356) never calls o.onClose (only the ✕ handler does), same as the existing hcGuard path → HCR.off is not flipped.
### (A) thin-g ×10 on 9d8880b9 (swap 0/1 alternating; container restart lost run 5+)
| run | swap | result | s |
|---|---|---|---|
| 1 | 0 | 31/31 | 316 |
| 2 | 1 | 31/31 | 329 |
| 3 | 0 | 31/31 | 339 |
| 4 | 1 | **30/31 FAIL G6** (her pick not tapped): guest Q[0] «Lễ Phật đản» (+ Việc tháng, Nội vụ phủ điều người, Ngự giá tuần du) but #modal hidden; the hidden #modal still holds «Lễ ra mắt» buttons (Cúi đầu chờ xét / Dâng điệu múa Ba Tư); body kscn-on with #ov display none; jdayq dq {h:true, qh:true} (queue held); same after +4 s | 318 |
| 5 | 0 | lost (container restart) | – |
G6 shape = B-UNION-1's «clean run FAILED G6 (pick not tapped)». Next: compare with pure W8 3dfba227 same swap (own build + own local Worker), and rerun (A) after restack on bc4a38e4 + jhcring fix.
### REVIEW 18 r2 (B-RV-17): union (B) ce849552 ★ RV PASS (hcring under load 36/36 ×3 armed=false; source = 6dcbabdd delta + jhcring fix, FF of bc4a38e4).
### FINAL PERF (B) ce849552 vs LIVE bc4a38e4 — ×3 interleaved, alternating order, quiet box (loadavg 0.2 before), quickcheck.js --runs 1 each
| run (order) | union tasks / max / tab / buổi / cards / render | LIVE tasks / max / tab / buổi / cards / render | quickcheck perf fails |
|---|---|---|---|
| 1 (new-live) | 60 / 4924 / 553 / 4713 / 1 / 295 | 51 / 5430 / 581 / 4312 / 1 / 283 | none |
| 2 (live-new) | 70 / 5691 / 426 / 4657 / 1 / 350 | 70 / 4222 / 518 / 6610 / 1 / 390 | none |
| 3 (new-live) | 62 / 4261 / 609 / 1516 / 0 / 242 | 64 / 3694 / 489 / 10349 / 3 / 291 | none |
Medians: union tasks 62 vs LIVE 64 (day ceiling 72: all ≤70); longTaskMax 4924 vs 4222 (>5000 once each side: union 5691, LIVE 5430 = noise rule); tab 553 vs 518 (limit 674); buổi 4657 vs 6610; leftover cards 1/1/0 vs 1/1/3. → (B) final perf PASS. (Note: LIVE bc4a38e4's own day-life count sits at 51–70, higher than earlier LIVEs 30–64.)
### (A) restack on LIVE bc4a38e4 + jhcring REVIEW 18 fix folded → review/lb1-43-union-l90 @ **cca16734** (d22e3092 fold + merge bc4a38e4, rebuilt). Gate: 549 modules; lost = list hand-hunk + K-UNION-PERF 2 lines + jhcring 7 lines + coop-clear 2 SCN/MAKING lines (all replaced on purpose); «thin G her week» = 1.
### (A) thin-g A/B vs pure W8 3dfba227 (own build in /home/user/wt/w8, own local Worker :8788; (A) Worker :8787), one room test at a time, order A1 W1 A0 W0 A1 W1 A0 W1 A1 A0 W1 A1 A0 — running (results in the handover below).
| # | build | swap | result | s | note |
|---|---|---|---|---|---|
| 1 | (A) cca16734 | 1 | 31/31 | 396 | |
| 2 | W8 3dfba227 | 1 | **30/31 FAIL G6** | 241 | same shape as (A) 9d8880b9 run 4: pick «Cúng dường hậu hĩnh» not tapped (guest queue held) |
| 3 | (A) | 0 | 31/31 | 301 | |
| 4 | W8 | 0 | 31/31 | 343 | |
| 5 | (A) | 1 | 31/31 | 329 | |
| 6 | W8 | 1 | **STALL** (timeout 1500 s) | 1500 | |
| 7 | (A) | 0 | **30/31 FAIL G2** «her month on the host = the solo rules, same dice (personal keys)» [["inv",16,15]] (host 16 items vs solo twin 15; twin ran with q 3 cards) | 380 | OPEN |
| 8 | W8 | 1 | 31/31 | 324 | |
| 9 | (A) | 1 | 31/31 | 323 | |
| 10 | (A) | 0 | 31/31 | 343 | |
| 11 | W8 | 1 | **31/32 FAIL setup** «week merged once» (thq: «Việc khó xử» j7c live card) | 1040 | |
| 12 | (A) | 1 | 31/31 | 436 | |
| 13 | (A) | 0 | 31/31 | 356 | |
Reading: (A) cca16734 7/8 PASS (G6 0/8 this batch); pure W8 2/5 PASS (G6 ×1, stall ×1, setup ×1) → the G6 pick-not-tapped shape is W8's OWN (pre-existing, not the union). (A)'s one G2 inventory mismatch (16 vs 15) has no W8 twin in 5 runs → OPEN until shown on W8 or explained (a FAIL until then).

## HANDOVER (B-UNION-2 → B-UNION-3) — context 40 % of 1M (START ~4 %, roll 44 %), depth 7
State (all pushed review/*, never main):
- (B) review/lb1-43-union-now8-l90 **ce849552** (FF of LIVE bc4a38e4): RV PASS (B-RV-17 REVIEW 18 r2) + KEEPER OK (keeper 27) + final perf ×3 PASS → LAND READY, with LB-1 (READY TO PUSH posted). Nothing left for (B) unless LIVE moves before landing (then: restack = built-only merge + rebuild + gate + perf ×3 interleaved alternating vs the new LIVE).
- (A) review/lb1-43-union-l90 **cca16734** (= (B)'s content + W8 coop 3dfba227 + test-only bot fix 9d8880b9 lib/coop-clear.js arrival ring + LIVE bc4a38e4). NOT RV READY yet.
Next steps for (A):
1. G2 inv 16/15 (run 7, swap 0): rerun (A) swap 0 ×5 + pure W8 swap 0 ×5 (A/B as above). If W8 shows G2 too → W8's own; if only (A) → find which item differs (DBG=1 dumps; G2 prints personal keys) and route to the unit that adds/removes items (act-art pets / newlife-leak / ring-all gift ring are suspects; not checked).
2. (A) gates still owed on cca16734: hcring-frame-close Fold+iPad ×5 under load (36/36, armed=false); kit-std-scan Fold+iPad = LIVE; final perf ×3 interleaved alternating vs LIVE bc4a38e4 (quiet box) with leftover cards; source gate.
3. Then RV READY (A) → B-RV-18 session_01N1tNP64hM3saMkv5E9KgDv + B-QC-2b session_01N1tNP51jU8S9vbh5sknv4c + Foreman B (c8 = session_01N1tNP3rZY3vS5io8LfsCgR) + LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK; quote KEEPER OK keeper 24 (hcArm…) + keeper 27 (hcMark/hcIs/hcKey) and the arrival-ring diagnosis (Foreman c7 accepted: test-side, not a self-heal).
Recipes (this box's files are gone in a new session — rebuild them):
- worktree: sparse (`'/*' '!/dev/shots/' '!/dev/owner-shots/' '!/dev/figwork/'`), fetch --depth=30 under flock /home/user/wt/fetch.lock; `bash dev/site/hooks/install.sh`.
- restack: `git merge --no-commit origin/main`; built files `git checkout --theirs index.html sw.js`; assemble list conflicts = union (HEAD order + new names after their predecessor); CHANGE.txt keep both; `bash dev/site/build_site.sh`; commit. Gate: every assemble module's first lines present in index.html + every '+' line of base..side present (only replaced hand-hunks «lost»).
- perf: `node dev/tools/quickcheck.js <wt> <live index.html> --runs 1 --out <dir>`; for live-new order run it with the LIVE worktree as <wt> and the union's index.html as the old file; read steps.perfRuns (longTasks200, longTaskMaxMs, tabMs, buoiMs, buoiCards). Quiet box only.
- thin-g: `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1` in the (A) worktree; `WEEKS=4 timeout 1500 node dev/test/coop-thin-g.js http://127.0.0.1:8787 13 <0|1>`; pure W8: worktree at 3dfba227, `python3 dev/build/assemble.py && bash dev/site/build_site.sh`, its own Worker on :8788. One room test at a time. Stall probe: a 60 s watchdog dumping both seats (#modal, Q, .kscn, kitRing.cur.o keys, elementFromPoint at the card button) — uncommitted, rebuild if needed.
- under-load proof: run the gate while a heavy test (thin-g or act-art-scan) runs beside it; note loadavg.
Takeover prompt lines (copy verbatim):
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER: you do not open your own child; write the handover in your report and tell Foreman B.)
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
FOR MAIN: Foreman B c8 is at depth 8 (cannot open seats) → B-UNION-3 is to be opened by MAIN / B standby from this handover.

## B-UNION-3 (session_01N1tNP6gm1qizrZwRzhv7mo, depth 1, START_CTX ~6 %)
PRIORITY #1 CHECK: B-UNION-2 handover (this file) + QC-5 owner table FOREMAN_B_STATUS 13:25Z/13:40Z + OD L2835/L2840 (WHEEL CAP) + OD L2429 (K-SPK-FACE) | main: LIVE 8424b65f has no kitWheelMax | review/*: lb1-92 70832dae (unit 82 on edf4bf77), KK89b report kk89b.md (row 9 kit sample ≤ cap) | claims: B-UNION-3.
### Unit 82 restack + fixes → review/lb1-82-r7 **d03e9a6c** (NOT READY: SIZE OK + QC owed)
- c18ffa46 = lb1-92 merged on LIVE 8424b65f (built-only conflicts index.html / sw.js, rebuilt).
- FAULT kit-ring-all (bag 7 Fold / 12 iPad of 40) = NOT a game fault: unit 82 carries KK89b WHEEL CAP (owner OD 29/11 ~20:12Z / ~20:13Z, BAL.kring.maxWheel {kv1 7, kv2 12}); the kit §104 sample slices to kitWheelMax() on purpose (KK89b row 9, reviewed). dev/test/kit-ring-all.js part B + KIT.md §104 RING line still said «bag 40 → 40» (never canon-overwritten). ee42d77c: test B wants min(bag, kitWheelMax()) and tiles == listed (no cap function = LIVE → 40); KIT.md line overwritten in place. Game code unchanged. Runs: branch PASS (Fold 7/7, iPad 12/12, A rows 10/24/40/120 all tiles), LIVE 8424b65f PASS (40/40).
- FAULT PEND:ttw 220/200 (iPad, end-fit) = REAL unit-82 bug: K-SPK-FACE-2 r2b (jkstage kstgSpkFace) showed HER as the speaker. ttw's who = pMe() (HER face object, w ["me"]); kitWhoPerson returns the bare face → nameless branch → her own frame figure + her rank tag («Tú nữ» / «Công chúa Phù Tang») as «the one who speaks» (law: never HER), +73 px row → scroll. d03e9a6c: HER face object (w0===S, __kp===S, w includes "me") = S → no row. Family = 83 `who:pMe()` call sites (jkc 12, jkc2 9, j92 8, jge 5, …): one check covers all.
- end-fit-scan iPad 1180x820 (REPORT_ONLY, one run each):
| build | scrolls | rows |
|---|---|---|
| train-3 e8464957 (81+85+83) alone | 3 | night2 130/127, prep 130/127, pmLad 457/431 (known LIVE/intermittent) |
| train-3 + 82 r7 before fix | 2 (+1 run: 3) | **ttw 220/200**, **kc2Sel 164/126** (+ pmLad) |
| train-3 + 82 r7 + d03e9a6c | 2 | **kc2Sel 164/126**, pmLad 457/431 — ttw gone (kpmain 142, no speaker row) |
- STILL OPEN PEND:kc2Sel 164/126: the speaker row is legit (Hoàng thượng, OD L2429 face + name) but the kit face card is 73 px and the event-stage speech box is only 128 px (hand 406 px). Widening the box 760→1148 gives 145/126 (not enough); compact foot-faces CSS no change. Look change = kit keeper → KIT REQUEST «K-SPK-FACE-FIT» filed in dev/kit/KIT_REQUESTS.md (review/lb1-82-r7). Gate not met until the keeper's rule lands.
- Other 82 gates on d03e9a6c: hcring-frame-close PASS, kit-ring-all PASS.
- GO-LIVE note for 82 unchanged: CDN img/ACTS.json 7 keys via dev/site/cdn_sync.py.
### Union (A) cca16734 G2 inv 16/15 — A/B swap 0, local Workers (A :8787, pure W8 3dfba227 :8788), one room test at a time
| build | runs | PASS | fails |
|---|---|---|---|
| (A) cca16734 swap 0 | 5 | 4 | run 5: G6 (pick not tapped, = W8's own shape) + **G3 host fiN 1→2** (new shape, OPEN) |
| W8 3dfba227 swap 0 | 5 | 3 | G6 ×2 (W8 own) |
G2 did not recur: (A) 1 of 13 runs so far (B-UNION-2 run 7 only), W8 0 of 10. 5 more (A) swap-0 runs (6–10) are running; still OPEN (no dump of the one G2 case).

### B-UNION-3 r8 — unit 82 on LIVE c1d9d1bd → review/lb1-82-r8 **bda0803b** (= lb1-102 888c9b94 + r7 fixes c6485b61 / 510089ac + r3b) — RV READY 82
PRIORITY #1 CHECK: KEEPER 28 SIZE table 03/12 ~16:57Z (reports/b-kit-rows.md row «82 … lb1-102 888c9b94cc6 SIZE FAIL») | guard review/kit-size-guard-r2 6a7b9bab | claims B-UNION-3.
- (a) «kitStage figures ~38 px» = the K-SPK-FACE-2 r2b speaker faces row: the frame FIGURE (fig-*, full body) sat in the 34 px face frame (guard rows: src fig-emperor-a18-1.webp, cont kin<pcp.pfr<pfwrap<figure, body 38.4–38.8, Fold ch1 ksp night2 prep nfsum ctnsum · iPad ch1 ch2 trungcuu ksp night2 giu · dongchi). Fix r3b (jkstage kstgSpkFace): the row shows a PORTRAIT — the .who face object's own picture, else j39 porOf(person), else the file's por-* twin (9341 of 9342 fig-* have one in assets.json; the 1 without is a tray prop). Whole family = every stage card with a title-only / nameless speaker.
| guard run (Fold + iPad, KSG_SEED 7) | kitStage 38 px rows | two-scale NEW | other NEW |
|---|---|---|---|
| lb1-102 (KEEPER 28) | many (ch2 ksp night2 giu trungcuu …) | – | (b) L/XL grown · (c) Fold ring 0 < 51 |
| r8 portrait from .who / porOf only | 3 (dongchi Fold + iPad, no .who) | cmTd 19.6 (once) | (b) · (c) |
| **r8 bda0803b** | **0** | **0** | (b) L/XL grown only (shared with 81, waits MAIN — not touched) · (c) |
- (c) Fold ring 0 < floor 51 = the owner WHEEL CAP (OD L2835/L2840: Fold ≤ 7, iPad ≤ 12; over the cap = the frame's list, KK89b row 12), not a ring that cannot open. Proof on this build (u82s, Fold 755x1000, same lives): cap 7 → itarget 11 options / plantsv 9–10 → ring false (list); the SAME run with BAL.kring.maxWheel.kv1 forced to 12 in the page → itarget ring true (10 people), plantsv ring true (9). iPad (cap 12): evpick ring 10, plantsv ring 8. The guard's Fold ring floor 51 was frozen on LIVE, which has no cap → the floor is the keeper's to lower for Fold (changing the cap needs the owner, law 16).
- Also on r8: ttw HER-as-speaker fix (510089ac), kit-ring-all test/KIT.md WHEEL CAP overwrite (c6485b61), KIT REQUEST K-SPK-FACE-FIT (kc2Sel 164/126 iPad) open for KEEPER 29. kit-ring-all PASS, hcring-frame-close PASS.

### B-UNION-3 union (A) r8 (Foreman B GO 17:32Z) → review/lb1-43-union-a-r8 **5035e84d** (NOT RV READY)
- deed9288 = (A) cca16734 + unit 82 r8 bda0803b (LIVE c1d9d1bd). Source unions: j77 (LIVE BAL.tbl ACC_ETQ + W8 accRkName→rkWordP), jsgame (LIVE «Nghe lén» line text + W8 run:m=>sgOver(m)), jveil (LIVE BAL.tbl VL + F-LAW2-FAM3 log/Q texts + vlk on vlnvp + W8 F6b vlCraftGame/vlCraftEnd split kept), assemble list (W8 jbalpr.js kept), KIT_REQUESTS both. a6233209 built files. SOURCE GATE (dev/build +lines vs base bc4a38e4): r8 side lost 0; (A) side lost 3 = jkstage 2 lines replaced by r3/r3b + jveil Q.push replaced by LIVE text (all on purpose).
- aacf3bc1 / 5035e84d = thin-g G3 DIAGNOSTICS only (test file): host trace keys + closeSeen, plWarn, fiN (stacks in «TW host»), FILOG host (every feelIntentTick that moves S.fiN).
- thin-g on 5035e84d's predecessors (local Worker :8787, WEEKS=4, swaps 0 1 0 1 0 0 1 0 1 0; loop /home/user/wt/ef/thinR.sh, logs thinR-<i>.log): run 1 swap0 **G3 FAIL [closeSeen "7-0|tn|2"→"8-0|tn|2", plWarn "7-0|tn"→"8-0|tn"]** (FILOG empty) · run 2 swap1 PASS · run 3 swap0 G6 (W8-own shape). Runs 4–10 continue (they pick up the 5035e84d trace).
- G3 READING (not proven): both shapes are host-own keys that follow the WORLD clock: closeSeen / plWarn = jstagehere tick() closing-chip memo keyed by bkey() (runs inside every render() wrapper); fiN = jfeel feelIntentTick NPC intent id counter stored on S (write-only, never read). A host repaint / world buổi in HIS context inside the probe window at the new world time writes them — the probe comment at coop-thin-g.js:170 already brings his person to the probe's world time first, so this is either a probe-window race (host repaint after her week end moved bkey 7→8) or her week end moving the world turn for him. Foreman B rule: hunt before RV READY → the next G3 prints the writer stack; then decide: (i) world-clock display memo (closeSeen/plWarn) and the world counter (fiN → a world store) = fix in game code, or (ii) probe race = fix the probe baseline (never hide a real leak).
- hcring-frame-close under co-op load (loadavg 5–7): (A) 7/9 PASS, (B) r8 bda0803b 4/6 PASS — the SAME shape on both: case F5 («card shown by the CLASS path only», frame drawn later) taps '-' (no tappable button at the fixed read), picker closed=true every time → not W8, not the picker. An unquoted read-timing copy (wait ≤3 s for buttons) broke the toast cases (F3 toast gone) → discarded; the F5 question (harness timing vs a card that draws late under load) is OPEN for RV/keeper. B-UNION-2 had 36/36 ×5 on ce849552 at loadavg 4.5–8.
- Still owed for (A): kit-std-scan Fold+iPad = LIVE; final perf ×3 interleaved alternating vs LIVE c1d9d1bd (quiet box, after thin-g); G3 hunt; F5 note; then RV READY → B-RV-20 session_01N1tNP6rRBk7SdPF1h31Hwq.

## HANDOVER (B-UNION-3 → B-UNION-4) — context 36 % of 1M (START ~6 %, roll 46 %), depth 1
State (all pushed review/*, never main):
- 82: review/lb1-82-r8 **bda0803b** (on lb1-102 / LIVE c1d9d1bd) — RV READY sent to B-RV-20 (17:20Z). Needs KEEPER 29 SIZE re-sign (session_01N1tNP2CCRb968pj7DuFMtn): (a) fixed (guard 0 kitStage 38 px rows), (c) = wheel cap (proof above), (b) waits MAIN. KIT REQUEST K-SPK-FACE-FIT (kc2Sel 164/126 iPad) open for KEEPER 29. If LIVE moves: restack = merge, built-only conflicts → rebuild.
- (A): review/lb1-43-union-a-r8 5035e84d — next steps in the section above.
Recipes: worktree sparse ('/*' '!/dev/shots/' '!/dev/owner-shots/' '!/dev/figwork/'), fetch --depth=30 under flock /home/user/wt/fetch.lock, `bash dev/site/hooks/install.sh`. W8 tests need `python3 dev/build/assemble.py` (dev/index.html) before coop-serve runs. Worker: `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`. thin-g: `WEEKS=4 timeout 1500 node dev/test/coop-thin-g.js http://127.0.0.1:8787 13 <0|1>`. Size guard: worktree of review/kit-size-guard-r2 6a7b9bab, `KSG_BUILD=<wt>/dev/build node dev/test/kit-size-guard.js file://<wt>/index.html <out>`. end-fit-scan / pend-open only on branches with 81 (train-3) or the guard branch. handover post: fetch with a FORCED refspec (+claude/…:refs/remotes/origin/handover) — the branch was rewritten once today.
Takeover prompt lines (copy verbatim):
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

### B-UNION-3 (A) r8 gates (review/lb1-43-union-a-r8 5035e84d vs LIVE c1d9d1bd) — final numbers
- thin-g ×10 (swaps 0 1 0 1 0 0 1 0 1 0): 7 PASS · G3 ×1 (run 1, closeSeen/plWarn 7-0→8-0) · G6 ×1 (W8-own shape) · setup «week merged once» ×1 (run 4, W8-own shape seen on pure W8 before). After the writer-stack trace was armed (runs 4–10), G3 did NOT fire again (0 of 7) → G3 cause still UNPROVEN (reading in the section above). G2 0 of 10.
- kit-std-scan Fold+iPad (SUBS=0): (A) PASS · LIVE PASS.
- hcring-frame-close under co-op load: (A) 7/9, (B) r8 4/6 — same F5 «taps -» shape on both (see above).
- PERF quickcheck --runs 1, quiet box (loadavg 1.3–2.4), two sets, alternating order. tasks>200 / longMax (union then the LIVE run of the same invocation):
| set | run (order) | (A) | LIVE | (B) r8 | LIVE |
|---|---|---|---|---|---|
| 1 | r1 new-live | 69 / 4942 | 64 / 5440 | | |
| 1 | r2 live-new | 76 / 5521 | 54 / 5665 | | |
| 1 | r3 new-live | **81 / 6225** | 46 / 4468 | | |
| 2 | B1 live-new | | | 87 / 4635 | **108 / 7781** |
| 2 | A4 new-live | 72 / 5896 | 68 / 4661 | | |
| 2 | B2 new-live | | | 62 / 5019 | 52 / 5526 |
| 2 | A5 live-new | 72 / 5297 | 71 / 5903 | | |
| 2 | B3 live-new | | | 59 / 5385 | 71 / 4958 |
| 2 | A6 new-live | 63 / 5436 | 65 / 5018 | | |
(A) pooled 6: median 72 (mean 72.2) vs its LIVE runs median 64.5 (mean 61.3); (A) over the day ceiling 72 in 2 of 6 (76, 81), LIVE in 0 of those 6 (but LIVE hit 108 beside (B) in B1). Set 1 alone = a FAIL shape (81 vs 46, r3); set 2 = tie (72/72/63 vs 68/71/65). (B) r8: median 62 vs LIVE 71 (no added cost). → (A) PERF FLAG (+~8–10 day tasks over LIVE, (A)-only delta = W8 co-op code, as B-UNION-2's WATCH) — needs a profiled set (QC attribution) before RV READY. buổi / tab medians: (A) tab 500 vs 495, buổi 2402–6508 noisy both sides.
- (A) NOT RV READY: open = G3 unproven, perf flag, F5 under load.

## B-UNION-4 (session_01N1tNP5eXJCZSwpt7Jg5omk, depth 3, START_CTX ~5 %) — (A)-a98 gates
PRIORITY #1 CHECK: this file (A) r8 gates + HANDOVER B-UNION-3→4 | main a98f9b96 | review/lb1-43-union-a-r8-a98 f64fd774 (LB-1 restack) | claims B-UNION-4.
- CARRY CHECK f64fd774: every added line (dev/build + coop) of (A) 5035e84d vs base c1d9d1bd present (0 lost of 2009), of LIVE a98f9b96 (0 lost of 77); assemble.py reproduces the committed build.
- Pushed **999ff2bc** on review/lb1-43-union-a-r8-a98 = f64fd774 + test-only: thin-g write trap on the HOST's closeSeen / plWarn / fiN (B-UNION-3's __tk trace sat on HER seat b, so the host-side G3 shape had no writer stack).
### PERF ATTRIBUTION (scripts untracked: dev/tools/qcprof*.js = quickcheck.js + CDP Profiler 1 ms (+ call counters, + seeded Math.random per pair); qcdom.js = same-save DOM probe)
18 (A) + 18 LIVE profiled runs (all day lives; profiler adds ~25 tasks both sides), ×3 interleaved alternating ×3 sets.
| set | tasks>200 per pair (A − LIVE) |
|---|---|
| 1 | −23 +14 +22 +17 −5 +16 |
| 2 (+counters) | +12 +23 +11 +48 −5 +10 |
| 3 (seeded per pair) | −17 +6 +16 −19 −18 +3 |
Pooled medians 100 vs 90. Call counts equal (render 50.5/48, showModal 122/120, chooseM 26.5/25.5) = same play; DOM churn per life (19k–67k scrvLateBg calls) drives the count; joint fit lt = a + b·churn + d·isA → d = +6.2 ± 4.2 (~1.5σ). Same save in both builds: added nodes +0.1 %, render×10 +2 %.
Δ>25 ms/run in (A)-CHANGED code: jcoopthing.js:47 Storage P.setItem wrapper (W8) +72–81 (part = native setItem moved off save/slotEnc, −30..−72); jkstage kstgSpkFace caps() getClientRects (unit 82) +38–45; jkitsel kscnGeo +44; j8/jkc consorts +34; jkring overOn +26; jk4 kitOptFit +27 / ovSync +25.
Largest deltas in UNCHANGED code (forced layout landing on the next reader): jk3 k3Shell +58/+147/+193, jk4 kitHdFit→jseal kitSealHud +188/+193, jkhand kitHandLay fit +95..+775 (unseeded only), grArc rows +200..+1350. Suspect (unproven): jk4 kitDialogOpen #ov.getClientRects() (KIT-MG-BACK) + ACT-ART kitActAreaOn class writes per kitActCompactOn pass.
→ no single (A) path > ~0.2 s/run; residual ≤ ~+6 tasks.
### thin-g ×10 on f64fd774 + host trap (local Worker :8787, WEEKS=4, swaps 0 1 0 1 0 0 1 0 1 0, alone)
- run 1: setup «G1 week 3: week merged once» → timeout before G3 (W8-own shape, seen before).
- runs 2–9: PASS. Run 5 trap: where[902] written in HIS context (ctx undefined, keepFriendPos via render) = the allowed key.
- run 10: **G1 week 3 FAIL: her phone inv 35 vs host store 34** (did not settle; hw [2,3]). New G1 shape, same «inv off by one» family as B-UNION-3's G2 inv 16/15 (1 of 13). OPEN.
- **G3: reached 9 of 10, 0 fails, host trap armed (0 writes to host closeSeen / plWarn / fiN in any context).** Reasoned bound: closeSeen/plWarn = jstagehere tick() keyed bkey() = wk()-buổi in the render() wrapper; the probe sets the WORLD tuan 2 (wk 7→8) before the baseline, so the earlier 7-0→8-0 can only come from a repaint at the new wk; with her context open none happened in 9 runs; across B-UNION-3+4 G3 fired 1 of 16 reached runs. Next time it fires, the trap names the writer and whose context.

### B-UNION-4 inv off-by-one hunt (Foreman B order 21:59Z) — INVTRAP=1 (every inv write on phone S / host S / host stores a,b: op, item, COOPW.ctx, inFC, stack)
| build | runs | inv off-by-one | other fails |
|---|---|---|---|
| pure W8 3dfba227 (:8788) | 10 | **0** | G6 pick not tapped ×2 (runs 4, 5), G0b trung y Danh ×1 (run 5) = W8-own |
| (A) 999ff2bc + trap (:8787) | 10 (container restart after run 5; runs 6–10 resumed same swaps) | **0** | setup «week merged once» ×1 (run 1), G1 «week merged once» timeout ×1 (run 10, W8-own shape), G6 not tapped ×1 (run 5), **guest console «lens rows TypeError: Converting circular structure to JSON … property '__cvR' closes the circle» ×1 (run 8)** |
- inv off-by-one: (A) 1 of 20 G1 runs (B-UNION-4 run 10 above, before the trap) + B-UNION-3 G2 inv 16/15 1 of 13; W8 0 of 10. Did not recur with the trap → writer NOT named; trap stays in the test (INVTRAP=1) for the next hit. Not filed as T8 (not seen on W8).
- NEW (A) run 8: jcoopthinc.js:95 lens rowsOf → snapRoot J(v) of a world row (R) that holds a jcardv.js:318 face proxy (Object.create(rival) + __cvR: rival) → the proxy got STORED inside world state (a real person record holds the card-face stand-in). 1 of 10 (A), 0 of 10 W8, 0 in thinR ×10. OPEN (jcardv is LIVE code; jcardv diff vs LIVE = lifeStore line only).
- G3 over the 20 trapped runs of B-UNION-4: 0 fails (reached 18).
- branch: review/lb1-43-union-a-r8-a98 **d9ab4a09** (= f64fd774 + test-only G3 host trap + INVTRAP).

### B-UNION-4 — __cvR circular: WRITER NAMED → ticket **T11 FOR MAIN** (LIVE fault, law 6 + law 11)
- Store (file:line, identical on LIVE 9f16ddc4 and (A) d9ab4a09): **jcardv.js:318** `xF=Object.assign(Object.create(x),{name:"nàng",__cvR:x})` (the card-act FACE stand-in, cvCards) + **jcoopthinc.js:63** lens proxy `set(t,k,v)` that ignores the RECEIVER. On the co-op GUEST every rival in `rivals` is a lens proxy (lp); Object.assign onto Object.create(proxy) has no own key, so each [[Set]] climbs to the proxy's set trap, which writes into the RAW rival row (cur/cow) instead of onto xF: the real rival row gets `name = "nàng"` and `__cvR = <the row>` (a self loop). Then jcoopthinc.js:95 close → rowsOf → snapRoot J(row) → «Converting circular structure to JSON … '__cvR' closes the circle» (console «lens rows»), and the rival's real name is overwritten with «nàng» in that frame (law 6b: a real person renamed by a display face).
- Repro (plain JS, same semantics): `raw={id:7,name:"Lan"};P=new Proxy(raw,{set(t,k,v){t[k]=v;return true}});Object.assign(Object.create(P),{name:"nàng",__cvR:raw})` → xF own keys [] · raw.name "nàng" · raw.__cvR===raw · JSON.stringify(raw) throws the same message. Game: guest seat in a thin room (lens on), her Hành sự hand holds a targeted card-act (rival target) → the face is built on render.
- Solo LIVE (no lens): 0 stores in 3 lives × 600 faces (probe dev/tools/qccv.js, untracked) — the fault needs the guest lens; seen 1/10 in (A) thin-g (run 8), 0/10 W8 3dfba227 (its hand did not draw such a card in those runs). The twin ×10 LIVE vs (A) is not runnable as asked: LIVE has no coop-thin-g harness (W8 test file); the writer is proven by code + repro instead.
- Fix options (for MAIN / the lens owner): (a) GENERIC, law 11: jcoopthinc.js:63/66/67 traps honour the receiver — `set(t,k,v,rc){if(rc!==p)return Reflect.defineProperty(rc,k,{value:v,writable:true,enumerable:true,configurable:true})…}` so any Object.create(lens) child keeps its own keys; (b) local: jcardv.js:318 builds the stand-in with Object.defineProperties / a plain object + reads through cvR. Same family to check: jcoopworld.js:975 (LIVE :878) giftFrom `Object.assign(Object.create(f),{id,rank,queen,out})` — f = friendAny() (the friend entry is returned raw by the lens, so likely safe; verify).

## HANDOVER (B-UNION-4 → B-UNION-5) — context ~42 % of 1M (START ~5 %, roll 45 %), depth 3
State:
- (A)-a98: review/lb1-43-union-a-r8-a98 **d9ab4a09** (= LB-1 f64fd774 + test-only: G3 host trap + INVTRAP=1). Foreman B child 5 ruling: NOT RV READY (also parked behind MAIN KIT 56.17). Perf attributed (no (A) path > ~0.2 s/run; churn-adjusted +6 ± 4 tasks). G3 0 fails in 18 reached runs. inv off-by-one = T9, not reproduced with trap (0/20), stays open FOR MAIN.
- T11 FOR MAIN filed (LIVE fault): jcardv.js:318 stand-in through the guest lens set trap jcoopthinc.js:63 renames a real rival + __cvR self loop. Open question to Foreman: twin with (A)'s test file on the LIVE build?
Box (gone on a fresh container): /home/user/wt/{a98u (d9ab4a09), live (9f16ddc4), w8 (3dfba227), ho, pf}. Untracked probes in a98u/dev/tools: qcprof.js / qcprof2.js (+counters) / qcprof3.js (+QCSEED) = quickcheck.js + CDP profiler; qcdom.js (same-save DOM probe); qccv.js (face __cvR scan). Recreate qcprof: in quickcheck.js perf() after the CPU throttle start Profiler (setSamplingInterval 1000) and after `const lt=` stop it and write {who,ver,day,lt,profile}. Runner pf/run.sh (QCNEW/QCOLD tags, alternating order), aggregator pf/agg.js (per-run self/js/incl deltas, function key = name or the anon source snippet). Workers: `npx wrangler dev --local --port 8787` in a98u/coop/worker (8788 for w8); thin-g loop pf/thinX.sh <tree> <port> <tag> (INVTRAP=1, WEEKS=4, swaps 0 1 0 1 0 0 1 0 1 0).
Takeover prompt lines (copy verbatim):
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
