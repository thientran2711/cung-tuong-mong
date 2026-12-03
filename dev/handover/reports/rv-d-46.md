# RV-D-46 — review of review/d-face-pace-3 1da3249b (base LIVE origin/main a98f9b96, 1 commit)
Reviewer session_01964izCnn58tveVqdDYL5Gb · 03/12 · coordinator FOREMAN D ROOT 4 child 5 (session_01964izEhtBciGHUWyQGiF6W).
PRIORITY #1 CHECK: OD none new for this unit | main a98f9b96 jstatpace spSee / spPart / spGainOr, j1 fmt / sgStat / sgReal / sgRange, j9 affTxt / affSg, jaudit aaSay / pvOanAny / pvQuyAny, j1 apply (0..100 clamp) / j8 ap | review/* only review/d-face-pace-3 (this; ancestor check: a98f9b96 is an ancestor of 1da3249b) | claims: D-FACE-PACE-3 seat session_01964izC8TE1GRE9i2kZWa1S (report dev/handover/reports/d-face-pace-3.md).
KIT CHECK: text + logic only — reuses spSee / sgStat / affTxt; 0 chip / row / frame / CSS / size hunks (class/style tokens on the 155 changed lines identical before/after, 15 = 15). kit-std-scan not run (no UI hunk).
START_CTX ≈ 3 %; finished well under START + 40 %; no handover needed.

## VERDICT: FAIL (3 items)
The core is sound: live gameplay is byte-same (a), spPiece itself is pure and equals apply() on every HER face I probed (4182 rows, 0 mismatch), j7 keys are clean (c), tests pass ×3 (e), wording fine (h). But law 3 is broken in two new ways by the conversion itself, and the law-11 family is not closed.

### FAIL list (for the author)
1. **NPC pieces converted to HER pace (regression vs LIVE, law 3 + law 1).** spPiece reads S (her stat, her pace, her 0..100 clamp) but these faces print ANOTHER person's change; LIVE printed the raw fall, which is exactly what that NPC loses (ap() on an NPC does not pace a fall). Seed 5 fresh, her Danh 3 / Sủng 8, the NPC at 60:
   | site | face text | branch face | LIVE face | NPC real |
   |---|---|---|---|---|
   | j17 AOUT.kframe (rule j8 `ap(t,{danh:kframeDanh})`, t = the mother) | «nàng ${spPiece(Danh)}» | Danh -3 | Danh -10 | -10 |
   | j55 «nàng mất chỗ dựa» (rule `ap(t,{danh:danhDadCut})`) | spPiece(Danh) | Danh -3 | Danh -4 | -4 |
   | jmaidacc «${m.name} Sủng» (rule fall(m,…) → m.sung) | spPiece(Sủng) | Sủng -8 | Sủng -15 | -15 |
   | jtsb «nàng đành thôi, nàng Danh» (rule `ap(a,{danh:danhGo_3})`, a = the rival) | spPiece(Danh) | -2 (at her Danh 1: -1) | -2 | -2 |
   Same by code read: jkcg «${f.name} ${spPiece("Danh",-C.witFoe)}» (rule `f.danh=Math.max(0,f.danh-C.witFoe)`, f = the foe); j92 AOUT.giahoa «nàng mang tội ăn trộm: ${spPiece(danhWdFrameResolve_2)}» (rule `punPlus(t,…)`, t = the framed one). Fix: put these back (an NPC piece is raw for a fall, or `lwOf(p, …)` / fmtOf as the other NPC faces), and make the scan + face-pace-3 tell her from them (the report itself says «NPC stat pieces … not on her» — these six slipped through because the classifier only reads the template opener, not whose stat it is).
2. **Four RESULT lines (printed after the tap) turned into a preview (law 3 after the tap).** The code applies first, then spPiece re-previews from the NEW state, so a partly-landed change prints wrong: j3:188 log «trách ngươi gây chuyện … Danh», j55:61 `r=` «Hoàng thượng để ý: Danh», j92:447 «Tự thú» Q.push card «Danh», jgift:262 log «Ngài khen ngươi khéo léo. Danh». Measured (fresh + week 17): 20 of 72 rows wrong, e.g. j3 her Danh 3, fall -8: real -3, printed «Danh không đổi»; j55 her Danh 50, rise +4: real +1, printed «Danh không đổi»; j92 Danh 5, fall -3: real -3, printed «Danh -2». (LIVE printed the raw amount: also wrong when clamped, but never «không đổi» for a real change.) Fix: a result line prints the measured change (b0 → after, as SG_LAND / affGot do) — or leave these four for the «measure after» unit the report already lists, but do not preview them.
3. **Law 11: the same family is left on ≥ 22 face lines the scan does not see.** The scan only matches «Lab ${balSg(…)}»; the typed-sign form «Lab +${…}» / «Lab -${…}» on HER stat is the same raw number. With the author's own opener classifier (FACECTX, not RESCTX) on the branch: j7:60 «Thăm nhà» nặng «thành: Sủng +${BAL.visit.show.sung}, Danh +${BAL.visit.show.danh}», j85:188 «Phát bạc cứu giúp» «thành: Đức +${BAL.charity.duc}, Danh +${BAL.charity.danh}», j83:199 «Bày ở yến tiệc» «Danh +${WSHOW[w.ti]}», jact:184 «Sủng +${w}», j8:532 / j8:534 «Sủng +${…}», j10:141 / j15:83 / j24:94 / j13:70 / jcycle:250 cost «Danh -${…}», jdress:105 «ngươi Danh +${…}», jdh2:85 / jdh2:101, jbalcore:121/125/126 (text rewrites that splice «Danh +${BAL…}» into faces) … (list: 22 lines; j85:180 help + NPC «Tài ${k.name}» excluded). Runtime (her Danh 30): j85 face «Danh +5», apply lands +1; j7:60 face «Danh +2», lands 0; her Đức 100: «Đức +3», lands 0; her Sủng 30: «Sủng +6», lands +1. Fix: convert them to spPiece (her) and extend PACEGAP to the typed-sign form.

## (a) LIVE gameplay byte-same — PASS
Own harness /home/user/wt/rv46-scr/ab.js (not the author's): seeded Math.random + crypto + clock + perf clock; fresh life; per round placeHarms over 6 rivals × 4 places (forces ACT faces), rivalsBuoi, endTurn; every queued card: all option faces stringified (forces the face code, spPiece included) and an option picked by a SEPARATE seeded picker (not always the first, so j7 rvframe / rvquarrel / rvmusk / rvbribe options are taken); logs every apply / ap / spAdd / ghenUp (args + her 8 stats after) and every applied oanAdd / affAdd; whole-save hash + RNG count each round.
| seed | rounds | week | logged calls | apply-family | cards answered | faces forced | log equal | round hashes | RNG A / B | errors A/B |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 300 | 137 | 17495 | 10392 | 428 | 1248 | yes | 300/300 | 125881 / 125881 | 0/0 |
| 2 | 300 | 140 | 13758 | 9345 | 463 | 1317 | yes | 300/300 | 106222 / 106222 | 0/0 |
| 3 | 246 | 246 | 15543 | 11448 | 97 | 192 | yes | 246/246 | 155598 / 155598 | 0/0 |
| 4 | 300 | 141 | 14046 | 9366 | 456 | 1325 | yes | 300/300 | 116913 / 116913 | 0/0 |
| 5 | 56 | 29 | 3678 | 1969 | 73 | 205 | yes | 56/56 | 28701 / 28701 | 0/0 |
Result: PASS byte-same (seed 3 and 5: her life ended at round 246 / 56 — normal deaths, both builds the same round). Total 1202 rounds ≈ 693 weeks (~13 years of game time), 64 520 logged live calls, 1517 cards answered with random options, 4287 faces forced.
Purity probe: spPiece / sgStat / spSee / rgSay / aaSay over every converted amount: 0 RNG calls, save identical except the save timestamp `.at` (Date.now). So a face can never move a live number.

## (b) law 3 preview == real — FAIL (items 1, 2)
- HER faces: own probe /home/user/wt/rv46-scr/probe.js — every spPiece site whose amount is a plain BAL path (danh 16, duc 8, sung 15, tai 1, sac 1 distinct amounts) × her stat 0,1,2,3,5,8,12,20,35,50,65,80,90,95,98,99,100 × rank as-is / 0 / 4 × two game states (fresh, week 17): **4182 rows, 0 mismatch** (Sủng low values 0..8 included; clamp at floor and pace ceiling both right).
- RESULT lines: item 2 (20 / 72 wrong).
- NPC targets: item 1.
- Classification check: 197 spPiece calls; 193 sit in a face, 4 in a result (item 2); 6 face calls are about another person (item 1).

## (c) law 4 — PASS (nit)
BAL.eff.j7.rel {pact 25, pardon 40, frameTell 25, frameHelp 20, quarrelStop 5, quarrelSide 15, muskWarn 30, bribeTell 20, bribeGhen 10} = the typed values option by option (Kết minh 25, ân xá 40, Báo cho 25, Giúp một tay 20, can ngăn 5 ×2, Đứng về phía 15, Cảnh báo 30, Mách 20 + ghen 10); rule (spAdd / ghenUp) and text (spSee / «ghen +N») read the same key in each option; A/B confirms no value moved. one-core-guard / one-core-bind PASS. Nits: spPiece types the 0..100 clamp again (a second copy of apply's bound — read one shared bound); `bribeGhen` is a ghen amount filed under `rel`. Pre-existing (not this unit): «ghen +${bribeGhen}» is the raw amount, ghenUp paces it (author already flagged it for the pace owner).

## (d) law 11 scan — PASS as written, family not closed (item 3)
My run: face-pace-scan.py branch FAIL 0 ×3; on LIVE build dir FAIL 194 (PACEGAP 189 + RANGE0 5) — matches the report. Missed: the typed-sign form (item 3), NPC pieces (item 1, a who-is-it check no lexer rule has), result lines converted (item 2; the scan correctly did not flag j55:61 / j92:447 on LIVE, they were converted anyway).

## (e) tests ×3 on branch — PASS
| test | run 1 | run 2 | run 3 |
|---|---|---|---|
| face-pace-3.js | PASS | PASS | PASS |
| face-pace.js | PASS | PASS | PASS |
| relshow-rt.js | PASS | PASS | PASS |
| one-core-guard | PASS | PASS | PASS |
| one-core-bind | PASS | PASS | PASS |
| tell-face | PASS | PASS | PASS |
| deed-duc-face | PASS | PASS | PASS |
| face-pace-scan.py | FAIL 0 | FAIL 0 | FAIL 0 |
(The tests pass because they only probe spPiece on HER stat, after the conversion — items 1–3 are outside what they look at.)
face-pace-3 on LIVE: FAIL 71 (exit 1) — as expected (the report says 68; mine includes the C rows).
**d-row37 C4 flake — confirmed timing flake, not this unit.** 6 interleaved runs each: LIVE FAIL 3/6 (C4 «at vuon, lost -2», C4 «at home», + one other row), branch 0/6. Both forms appear on LIVE with no branch code → fixed-80-ms wait in the test, as the author says; for the test owner.

## (f) perf / page errors
quickcheck.js --runs 5 (new = branch build, old = LIVE index.html; perf runs alternate new / live on the same box; my A/B was running at the same time, equal load on both):
- open Fold 755x1000: 3256 ms, 0 page errors; old LIVE save loads + plays a buổi on the branch, 0 errors (old build 0, new 0).
- iPad 1180x820 perf, medians new/live: render 195/288 ms, tab 584/587 ms, buổi 2479/2157 ms, tasks>200 ms 70/67, worst task 5098/6068 ms. Like with like (buổi runs that closed 0 cards; LIVE run 4 closed 1 card, 4884 ms): buổi new [3019,1999,1758,2802,2479] median 2479 vs live [2076,2157,2048,3793] median ≈ 2117 → +362 ms, inside the gate (addMs 1500); render faster, tab equal. No RELATIVE gate failed.
- quickcheck exit 1 only on the absolute ceilings (tasks>200 ms 72 per day life, worst task 5000 ms), which LIVE itself exceeds on this box (live worst 6068, live run 77 tasks) → environment, as in RV-D-45.
- Own page-error checks: Fold 755x1000 + iPad 1180x820 fresh life, cards rendered and answered: 0 page errors; A/B (Fold, 1202 rounds × 2 builds): 0 / 0 page errors.
- Build: build_site.sh builds index.html on both; the CDN step (assets.py, img/_index.json) is refused by this container's proxy (both builds, environment).

## (g) UI / kit / size — PASS
Diff = 47 dev/build js + 2 test files; 0 CSS / kit / layout; class / style tokens on changed lines identical; 155 added lines through the scan's template-literal lexer: 0 comments inside template literals.

## (h) wording «không đổi đến +4» — PASS (note)
VANPHONG row 42 (range on a card) = «Sủng +3 đến +8», forbids «0..10»; row 64: a 0 is «không đổi (gì)». rgSay keeps the row-42 form with the row-64 zero word: «thiện cảm không đổi đến +4». No %, no typed odds. Note for the wording owner: the report says «VANPHONG has no range rule» — row 42 is that rule; the 0-end case could be added there.

Scratch: /home/user/wt/rv46-scr (ab.js, probe.js, pure.js, miss.py, miss-rt.js, npc-rt.js, logs). No shots in git; no CDN review folder used.

---
# RV-D-46 delta — review/d-face-pace-3-r2 cc4ae454 (1da3249b + 2 commits, D-FACE-PACE-4) — **PASS cc4ae454**
PRIORITY #1 CHECK: OD none new | main a98f9b96 (ls-remote 20:5xZ; a98f9b96 is an ancestor of cc4ae454 → fast-forward OK) | review/* d-face-pace-3 (superseded), d-face-pace-3-r2 (this) | claims: D-FACE-PACE-4 (FOREMAN_D_STATUS 20:15Z).
KIT CHECK: text + logic only — reuses spPiece / affTxt / aoLz (j17) / the jcard ACT.x wrapper; 0 CSS / kit / size hunks (class/style tokens on all changed lines vs LIVE identical, 34 = 34); 250 added lines, 0 comments inside template literals (scan lexer, my run).

## The 3 FAIL items + nits — all fixed (own harnesses)
| item | 1da3249b | cc4ae454 |
|---|---|---|
| 1 NPC pieces on her pace | 6 sites, e.g. face «Danh -3», NPC real -10 | 32 sites through spPieceOf(target) (target's own spG peek + STATBD range; no target → raw as LIVE). Own probe npc2.js: 6 rivals × {danh 11 amounts, duc 3, sung 3} × NPC stat 0..100 (10 levels), fresh + week 17: **2400 rows; fresh 0 mismatch, week 17: 148 mismatch — all on NPCs holding a «tiếng xấu» reputation title (jdh addGains, see observation 1), pre-existing and the same for HER on LIVE**. spPieceOf peek pure: 0 RNG calls, save identical across every NPC × key × amount. |
| 2 result lines previewed | 20 / 72 wrong | j3:188 / j55:61 / j92:447 / jgift:262 print `affTxt(spGot("danh",()=>apply/ap(…)))` = the measured before/after change (j55 only for a===S). Probe 72 rows: **0 wrong**. |
| 3 typed-sign family | 22 lines missed | my miss.py (old classifier) on cc4ae454: the remaining typed-sign hits are all non-faces — kit demo page (jkitpage), status / condition rows (j70:643, jface:180, jfcond:69/107, jrash:52), help / rule text (j85:180, jlux:147, jbalcore rewrites of skill descriptions, jty:43 «trở lên»), result lines left to the «measure after» unit (jdh2:85/101, jnroadhp:55, jvisit:88, jty:117, jstory:137, jtruth:122), NPC (j17:90 «con nàng Tài», jtwoway:118, jemoact:361). Spot-read all of PACE_ALLOW: sane, no live card face hidden there. Runtime (her Danh 30 / Đức 100 / Sủng 30): j85 «Phát bạc» / j7:60 / j83:199 now print the landed number (law-3 probe below). |
| nit clamp typed twice | spPiece typed 0..100 | spLim reads BAL.tbl.STATBD (the one bounds table; the added keys equal the [0,100] default its readers used → no behaviour change, A/B confirms) |
| nit bribeGhen under rel | BAL.eff.j7.rel.bribeGhen | BAL.eff.j7.ghen.bribeTell = 10 (value unchanged) |
HER faces, own probe (279 spPiece sites now; plain-BAL amounts danh 16 / duc 9 / sung 15 / tai 1 / sac 1) × her stat 0..100 (17 levels) × 3 ranks × fresh + week 17: **4284 rows, 0 mismatch**.

## New item: 14 load-time pieces made lazy — PASS
- Runtime lazy.js (target set as J78.cardV): AOUT.frame / kframe / pond / xx / vp / giahoa / tyrob and ACT.frame / spyk / tocao / petsteal x re-read after changing her Danh / Tâm cơ and the target's Danh / Đức: 12 of 13 faces change with the state (AOUT.spyk has no stat number of hers left — correct to stay).
- Nothing reads them in a way the getter breaks: aoLz arrays index-read (actLine, j70 AO, jaudit def wraps `old[i]` lazily); the jcard cdFace wrapper still sits on the 4 new `get x()` (descriptor has its setter → a later plain write still works); the only plain `X.x=` writer (jshelf) touches ACT.xx / ACT.vp, which stay plain strings. placeHarms 6 × 4 rows render, 0 page errors.
- J78.cardV is set (and restored) only in j70 AO / j78 / jaudit placeHarms / jsgame; elsewhere it is null → spPieceOf prints the raw amount = LIVE (never a stale person).

## (a) live byte-same — PASS
My ab.js, LIVE a98f9b96 vs cc4ae454, same 5 seeds × 300 rounds, random option picks, all faces forced:
| seed | rounds | week | logged calls | apply-family | cards | faces | log equal | round hashes | RNG A / B | errors |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 300 | 137 | 17495 | 10392 | 428 | 1248 | yes | 300/300 | 125881 / 125881 | 0/0 |
| 2 | 300 | 140 | 13758 | 9345 | 463 | 1317 | yes | 300/300 | 106222 / 106222 | 0/0 |
| 3 | 246 | 246 | 15543 | 11448 | 97 | 192 | yes | 246/246 | 155598 / 155598 | 0/0 |
| 4 | 300 | 141 | 14046 | 9366 | 456 | 1325 | yes | 300/300 | 116913 / 116913 | 0/0 |
| 5 | 56 | 29 | 3678 | 1969 | 73 | 205 | yes | 56/56 | 28701 / 28701 | 0/0 |
PASS byte-same (identical rows to the 1da3249b run → the r2 changes moved nothing live either).

## Tests ×3 on cc4ae454 — PASS
face-pace PASS ×3 · face-pace-3 PASS ×3 · face-pace-4 PASS ×3 · relshow-rt PASS ×3 · one-core-guard PASS ×3 · one-core-bind PASS ×3 · tell-face PASS ×3 · deed-duc-face PASS ×3 · face-pace-scan FAIL 0 ×3.

## (f) perf — PASS (small, measured)
- quickcheck.js --runs 5 (my A/B running alongside, equal load on both, as in round 1): open 3080 ms, old LIVE save loads + plays a buổi, 0 errors. Medians new/live: render 253/186, tab 622/643, tasks>200 ms 77/77, worst 5564/5636. Like with like (buổi runs closing 0 cards): new [2921,1304,3376,3094] median 3008 vs live [2167,1330,4281,1940] median 2054 — inside the gate (live + 1500). No relative gate failed; only the absolute ceilings, which LIVE also exceeds on this box.
- Quiet-box microbench bench.js (iPad 1180x820, no throttle, 3 interleaved pairs): every ACT.x + AOUT face + placeHarms 6 × 4: live 2.6 / 3.0 / 2.8 ms, r2 6.4 / 3.0 / 4.4 ms; render(): live 4.4 / 4.4 / 4.8 ms, r2 11.2 / 6.5 / 6.5 ms → the lazy getters cost ≈ +2 ms per render unthrottled (≈ +8 ms at quickcheck's 4× CPU), far inside the gate (render +100 ms). Recorded so the perf owner can track it.
- 0 page errors: lazy.js, npc probes, A/B (Fold 755x1000), quickcheck (Fold open + old save, iPad perf).

## Observations (not FAIL; for the owners)
1. **Pre-existing law-3 gap in the whole pace preview family (spSee → j1 fmt, spPiece, spPieceOf): jdh addGains is not previewed.** apply / ap run `addGains(p,o,…)` = dhB gear gain shares + jdh3 dhRepG reputation titles (a «tiếng xấu» danhLoss title makes a Danh loss ×1.5; a gain title adds a stochastic share via Math.random). Proof: HER with an NPC's title copied (rp_tham), Danh 50: face «Danh -10», real -15; «-6» → -9; «-3» → -5 — **identical on LIVE (fmt)**. So every card face in the game is off for a title holder; not caused by this unit. Suggested unit for the pace owner: preview the deterministic part of addGains in spSee / spPieceOf (danhLoss, dhB) and print the stochastic title share as a range («+3 đến +4»).
2. Cards that print AOUT outside the 4 J78.cardV scopes show the raw amount for an NPC piece (as LIVE) — honest when no target is known; a later unit could pass the target there.
3. VANPHONG row 42 note from round 1 still stands (the 0-end range wording could be written into row 42).
Scratch: /home/user/wt/rv46-scr (ab.js, ab2.out, probe2.js, npc2.js, npc3.js, npc4.js, lazy.js, bench.js, miss.py, qc2/). No shots in git; no CDN review folder used.
