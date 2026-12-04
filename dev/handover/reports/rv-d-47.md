# RV-D-47 — review of review/d-face-pace-5 7bb63f5a (on cc4ae454 = D BUNDLE 18, not LIVE; LIVE = origin/main 8da3277f)
Reviewer session_01964izCiw8hz2oXrmr2J3Zw · 04/12 · coordinator FOREMAN D (ROOT 4 child 6 session_01964izD6h5jxcFELpZ8WgNP, per END of FOREMAN_D_STATUS.md).
PRIORITY #1 CHECK: OD none new on title pace | main 8da3277f (no spPiece / spPieceOf / dhTi: bundle 18 not landed) | review/* d-face-pace-3-r2 cc4ae454 (RV-D-46 PASS, base of this unit), d-face-pace-5 (this) | claims: D-FACE-PACE-5 session_01964izCm95zLJ99K2RMUv81 (report d-face-pace-5.md).
KIT CHECK: text + logic only — reuses rgSay / affTxt / balSg / the fmt `<span class="g|r">` item; 0 chip / row / frame / size hunks (class/style/pbtn tokens on changed lines − vs + identical, the only extra `class="${kGood(k,u)…}"` is fmt's own existing item span for the range form). kit-std-scan not run (no UI hunk).
START_CTX ≈ 4 %; finished well under START + 40 %; no handover needed.

## VERDICT: FAIL (5 items) — the RNG fix and the core fold are right; the face family is not closed
What PASSES: the author's key claim is TRUE and is the ONLY gameplay delta (A/B control byte-same); no preview in the family draws RNG any more; her spPiece / NPC spPieceOf + sgOf / affSg / pvQuy are exact with titles AND gear (0 bad, vs 35 / 56 / 23 / 19 bad on cc4ae454); tests ×3 PASS; perf inside the gates; 0 page errors. What FAILS: several faces of the SAME share still print one number (the low end) where the real result rounds by chance — law 3 «ranges honest» + law 11 (whole family).

### FAIL list (for the author)
1. **Hoàng hậu → ta (hh) faces miss the queen-liking «hau» share.** spSeeSay / spPart / fmt decide «range or not» for hh with `spHas(S,"hh")` (= addGains gTren only), but hhSee runs `affPreview(queen, her, …)` = the hau share (her gHau gear / «hau» titles cankiem, phonghoa, kieu) at the SP_TM end → one pass → low end only. Own probe (lp.js), her hh 30, n = 3: gHau gear «Hoàng hậu → ta: thiện cảm +3» real 3|4; cankiem «+2» real 2|3; gHau + cankiem «+2» real 2|3|4; phonghoa+kieu «+2» real 2|3 (fmt, spSeeSay hh, q72See hh all the same). rl.js gHau n=7: hhSee 8, real 8|9. Fix: hh «on» must also be true when the queen's liking for her has a hau share (spHauHas(queenP(),S)), or spHas(S,"hh") must include it.
2. **Single-number faces of the share left outside the range printers** (one end printed, the other end happens): j68:44 relSee th `Math.round(spSee("th",n))` (gTren / hien: face 3, real 3|4); j72:62 q72See hh `Math.round(spSee("hh",n))` + fallen `affPreview(a.o,S,n)`; jky:245 SE th `spSee("th",n)`; jcardv:219 + jcardv2:48 `balSg(cvSeeN(…affPreview(…)))`; jgift:31 queen `affTxt(affPreviewRun(…))`. Probe: affPreview / affPreviewRun rows 25 / 96 bad on the branch, e.g. gHau n=4 «+4» real 4|6; cankiem n=4 «+3» real 3|4. (In LIVE these drew a random number — now they say the low end: better, still not honest.) Fix: print them through spSay / spRg (both ends) like affSg.
3. **j78:168 «Thái hậu quý ngươi» prints a `th` gain with the `rel` face.** Rule j78:149 `apply({th:BAL.eff.j78.trinhth})` (+ trinhth_2), face `spSeeSay(balSg,"rel",…)` → no gTren / tren-title share and not the th pace. th.js, her th 10: gTren gear / hien / maubang «+2», real 2|3; th 50: face «+2», real 0 (pace; the wrong key is pre-existing, but this unit rewrote the line). Fix: `spSeeSay(balSg,"th",…)` (2 amounts). Scan rule: a «rel» face whose amount is applied as th / hh (my scan: only these 2).
4. **Result lines that print the preview (law 3 after the tap).** j72 q72Rel and j68 relDo return the dry-run number (q72See / relSee) and the logs print it with raw=1; with a share that rounds by chance the line names the wrong number: rl.js gTren / hien / gHau n=3: q72Rel printed 3, landed 4; relDo(th) printed 3, landed 4. Pre-existing in kind (LIVE: an independent random preview), but it is this share. Fix: measure (spGot / affGot before → after) as the RV-D-46 result lines do.
5. **The scan does not see items 1–4.** face-pace-5-scan counts only `balSg|affTxt(spSee("rel|danh|th|hh",…))`; add: `Math.round(spSee(`, bare `spSee("th"|"hh",…)` in a face, `affPreview(` / `affPreviewRun(` printed directly, a `rel` face over a th / hh amount, and the hh «on» check. Add hh (gHau / hau titles), th and the affPreview prints to face-pace-5.js rows.

## (1) LIVE's dry run drew RNG — PROVED
rng.js (Math.random counted around ONE call; her: cankiem + phonghoa + kieu + hien + quocsac + niebann + maubang + thatduc + tham + chuyensung + trungcan, gHau gear (w_hoa, d 6); an NPC: same titles), fresh:
| call | cc4ae454 draws | branch draws |
|---|---|---|
| affPreview(v,her,9) / affSg / pvQuy / affPreviewRun | 2 / 2 / 2 / 2 | 0 |
| affPreviewRun with hhSet (jgift form) | 4 | 0 |
| hhSee(6) / spSee("hh",6) / fmt({…,hh:6}) | 2 / 2 / 2 (hhSee → affPreview(queen)) | 0 |
| the other 30 family calls (spSee*, spPiece*, spPart, sgStat/Of/Range/See, htsDnP, pvOan*, aaSee, aaMulRange, fmtOf …) | 0 | 0 |
Save unchanged after every call (both builds). Branch at week 17: 0 draws on all 40 calls. Root: jdh affAdd wrapper `fr` / `dhRepG` Math.random inside AFF_DRY.

## (2) Control A/B — PASS (the RNG fix is the only gameplay delta)
Control = cc4ae454 + ONLY: in the jdh affAdd wrapper, `Math.random` stubbed (0.9999999) while AFF_DRY is set (1 line, jdh.js). ab2.js = RV-D-46 ab.js + a second save hash without S.logs.
| seed | rounds | week | logged calls | cards | faces | log equal | hashes full (no-logs) | RNG control / branch | errors |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 240 | 113 | 16403 | 369 | 1094 | yes | 27/240 (240) | 106554 / 106554 | 0/0 |
| 2 | 300 | 141 | 14954 | 449 | 1275 | yes | 15/300 (300) | 113238 / 113238 | 0/0 |
| 3 | 168 | 168 | 10775 | 82 | 162 | yes | 168/168 (168) | 101129 / 101129 | 0/0 |
| 4 | 300 | 132 | 13730 | 395 | 1109 | yes | 13/300 (300) | 102086 / 102086 | 0/0 |
| 5 | 56 | 29 | 3780 | 80 | 235 | yes | 13/56 (56) | 28393 / 28393 | 0/0 |
Byte-same in calls / cards / RNG / save; only log text differs. cc4ae454 vs branch (seeds 1–3): differs as expected (RNG 125881 / 106554, 106222 / 113238, 155598 / 101129; cc4ae454 rows = RV-D-46's rows exactly; branch rows = control rows exactly).

## (3) Preview family RNG grep — PASS
Static (every preview function body: spSee, spSeeRel, spSeeSay, spSay, spRg, spAt, spTi, spHas, spHauHas, affPreview(Run), affSg, sgSee, sgReal, sgStat, sgOf, sgRange, hhSee, hhPace, aaSee, aaSay, aaMulRange, pvOan, pvOanAny, pvOanSet, pvQuy, pvQuyAny, fmt, fmtOf, spPiece, spPieceOf, spPart, spGainOr, htsDnP, seeV, fxT, dhTi, opSeeEach, cmMul, spG): no Math.random / roll( / R( / pick( / fr( / dhRepG( except hauX + dhTi→addGains, both at a fixed end when m is given. All 9 affAdd wrappers: only jdh draws (now fixed under AFF_DRY); jfeel / jtalkset / jtrong / jmood / j28 / jemo / jnet / jwhyn: no draw. Runtime: rng.js 0 draws (above).

## (4) law 3 face == real — FAIL (items 1–4), core PASS
lp.js (own; her + NPC × gear none / gHau / gDanh / gTren / gSung / gBac / gTrung × titles none / hien / thatduc / cankiem / phonghoa+kieu / quocsac+chuyensung / niebann+maubang / hien+trungcan+khiem; danh / sung / bac / th / hh / NPC danh + sung / liking; real = 40 seeded + 2 forced draws, state restored; fmt Danh rows crossing 0 left out = the known pre-existing fmt clamp), fresh:
| face | branch rows / bad | cc4ae454 bad |
|---|---|---|
| her spPiece | 384 / **0** | 35 |
| NPC spPieceOf | 384 / **0** | 56 |
| NPC sgOf | 128 / **0** | 23 |
| liking affSg | 96 / **0** | 19 |
| liking pvQuy | 96 / **0** | 19 |
| her fmt | 544 / 31 (hh hau share item 1 + fmt clamp rows) | 101 |
| her spSeeSay (danh/th/hh) | 256 / 23 (hh item 1) | 53 |
| her q72See hh | 96 / 47 (items 1–2) | 44 |
| liking affPreview / affPreviewRun prints | 96 / 25 each (item 2) | 19 each |
| liking spSeeSay / spPart with who | 96 / 64 | 25 |
Liking spSeeSay / spPart rows are also off with NO share (n 9: face +8, real 9): those sites take n already × nết and skip her mood bar (jmood) — pre-existing, not counted; but note the gHau row «+4 đến +5» real 4|6 (the share then the multiplier) for the hau-approximation residual the author lists.
face-pace-5.js (author): branch PASS ×3; cc4ae454 FAIL 212 (exit 1); origin/main: crashes (`spPiece is not defined`, bundle 18 not landed) → exit 1.

## (5) law 4 — PASS (nit)
One formula: dhTi / hauX run the real addGains / hauX at a fixed end; no typed number (1000 in spHas is a probe amount, not a game number). Nit (pre-existing): `fr` is typed twice (jdh + jdh3), edited the same way.

## (6) Tests ×3 — PASS (one known test flake)
face-pace PASS 4/5 (run 1: FAIL 2 «Tát oán … nàng oán ngươi không đổi đến +5», real 0/0/5 — the face is RIGHT; the test's `nums()` reads «không đổi đến +5» as [5,5]; unseeded life, cc4ae454 rolled another NPC; test bug for the test owner) · face-pace-3 / -4 / -5 PASS ×3 · relshow-rt PASS ×3 · one-core-guard PASS ×3 · one-core-bind PASS ×3 · tell-face PASS ×3 · deed-duc-face PASS ×3 · face-pace-scan FAIL 0 ×3 · face-pace-5-scan clean ×3.

## (7) Perf + page errors — PASS
quickcheck.js --runs 5 (new = branch, old = cc4ae454; my A/B running alongside, equal load): open 3461 ms, old save loads + plays a buổi, 0 errors. Medians new/old: render 300/242, tab 589/607, tasks>200 82/75. Like with like (buổi runs closing 0 cards): new [3221,2068,3787,2747] ≈ 2984 vs old [1992,3439,2063,2403,3102] 2403 → +581 ms, inside the gate (+1500). Exit 1 only on the absolute ceilings, which the old build also breaks on this box (worst 10303 ms, 90 tasks) → environment, as RV-D-45/46. errs.js Fold 755x1000 + iPad 1180x820: 0 page errors; A/B 0/0; probes 0.

## (8) UI / comments / wording — PASS
0 UI / kit / size hunk; tplc.py (own lexer, sanity-tested): 0 comments inside template-literal text on added lines. Wording: ranges «a đến b» via rgSay (VANPHONG row 42), «không đổi» zero; jss rival line «được lợi: … / không đổi»; no %, no new odds words.

Harness: dev/handover/reports/rv-d-47-harness/ (rng.js, lp.js, lpb.js, th.js, rl.js, ab2.js, tplc.py, tests2.sh; plus RV-D-46's). Control build: cc4ae454 + the 1-line jdh stub (in rv47-ctl, not pushed). No shots in git; no CDN review folder used.

---
# RV-D-47 delta — review/d-face-pace-5 010be7e2 (r2 = 7bb63f5a + 1 commit) — **PASS 010be7e2**
PRIORITY #1 CHECK: OD none new | main dd05b9e7 (D BUNDLE 18 LIVE 03:55Z; 010be7e2 still sits on cc4ae454 → LD-3 restacks it into bundle 19, as the author says) | review/* d-face-pace-5 (this) | claims: D-FACE-PACE-5 session_01964izCm95zLJ99K2RMUv81, report «Round 2» in d-face-pace-5.md.
KIT CHECK: text + logic only — reuses rgSay / spRg / spSay / G6 R6 G72 R72 tokens; class / style / token counts on the r2 changed lines − vs + identical (G6 7 · R6 7 · G72 4 · R72 4); 0 comments inside template-literal text (tplc.py, vs 7bb63f5a and vs cc4ae454). Diff = 8 build files (j68, j72, j78, jcardv, jcardv2, jgift, jky, jstatpace) + the 2 face-pace-5 test files — all in the family; no other hunk.
Context: START 4 %, delta started at 29 % (get_session), finished under 44 %.

## The 5 FAIL items — closed (own probes, not the author's)
| item | 7bb63f5a | 010be7e2 |
|---|---|---|
| 1 hh face misses the queen-liking hau share | gHau «+3» real 3\|4; cankiem «+2» real 2\|3 | lp2.js fresh: her fmt / spSeeSay / q72Tok hh rows 0 bad (only the known pre-existing fmt Danh-clamp rows remain, 8); week 17 (hh17b.js, queen alive): gHau n3 «+5 đến +7» real 5\|7, cankiem n6 «+8 đến +9» real 8\|9, gHau+cankiem n3 «+4 đến +7» real 4\|5\|7, no-share rows one number = real |
| 2 single-number share faces | relSee th / q72See hh+fallen / jky / jcardv / jcardv2 / jgift low end only | relTok 192 rows 0 bad; q72Tok hh 128 + fallen 96 rows 0 bad; jcardv spShift form 0 bad; jgift spSay form 0 bad (96 each). My grep: the only single-end spSee / affPreview calls left are the inner ends wrapped by spRg (j68:44, j72:62, jky:245) and the negative-amount ones (tatRelTxt, jhtseek:104, relSee rv n<0: hauX adds no share below 0) |
| 3 j78 trinhth th gain printed as rel | «+2», real 2\|3 / 0 | j78:168 `spSeeSay(balSg,"th",…)` both amounts; th.js: gTren / hien / maubang «+2 đến +3» real 2\|3, th 50 «+1 đến +2» real 1\|2 |
| 4 relDo / q72Rel return the preview | printed 3, landed 4 | rl.js: printed == landed on every draw (relDo th 4/4\|3/3, q72Rel hh 6/6\|5/5, 7/7\|6/6 …); callers (j68f / j68h / j72 / j72c) only print the value |
| 5 scan blind | — | R1–R4 added; mutation proof re-run by me: reverting each of jstatpace / j68 / j72 / jcardv / jcardv2 / jgift / jky / j78 to 7bb63f5a → exit 1 with the matching rule; cc4ae454 → exit 1; 010be7e2 → «all hold», exit 0 |

## Still true from round 1
- **A/B control vs 010be7e2 — byte-same** (control = cc4ae454 + the dry-run draw stubbed; ab2.js, 5 seeds × 300): 16403 / 14954 / 10775 / 13730 / 3780 calls, cards 369 / 449 / 82 / 395 / 80, log equal yes, no-log save hashes 240/240 · 300/300 · 168/168 · 300/300 · 56/56, RNG 106554 / 113238 / 101129 / 102086 / 28393 both sides, errors 0/0 — the same rows as round 1 → r2 moved no live number.
- **RNG family 0 draws** (rng.js, 40 preview calls, her + NPC holding hau / danh / sung / tren titles + gHau gear): 0 draws, save unchanged.
- Her spPiece, NPC spPieceOf / sgOf, affSg, pvQuy: 0 bad (fresh + week 17).

## Tests ×3 — PASS (one known-kind flake)
face-pace PASS ×3 · face-pace-3 / -4 / -5 PASS ×3 · one-core-guard / one-core-bind / tell-face / deed-duc-face PASS ×3 · face-pace-scan FAIL 0 ×3 · face-pace-5-scan «all hold» ×3 · relshow-rt PASS 2/3 + 6/6 extra (8/9): run 3 MISS «ghen→oán 9» (NPC→NPC oán from ghenUp, want +10) — that path is not in this unit's diff (no ghenUp / oanAdd / oanCool change), unseeded life; the test's want ignores the oán pace carry. Control 6/6 PASS on the same box; for the test owner.
Page errors: errs.js Fold 755x1000 + iPad 1180x820 0 / 0; A/B 0/0; probes 0.

## Notes (not FAIL)
1. Scan R1, R2 (relTok / q72Tok / jky) and R4 are string checks anchored to the fixed functions: they guard these sites but would not see a NEW site of the same shape (e.g. a fresh `Math.round(spSee("th",…))` face). R2-affPreview-print and R3 are generic. Worth a generic rule later.
2. jcardv / jcardv2 spShift moves the sandbox result by (high − low) without the sandbox clamp (−100..100 / ±1e9): only off when the liking already sits at the clamp; probe rows pass.
3. Pre-existing (control shows the same in the same world): liking faces through spSeeSay / spPart with a `who` take the BAL amount without the target's nết / her mood bar (face +8, real 9 with no share) — for the pace owner; and the fmt Danh clamp past 0 (known).
Harness added: rv-d-47-harness/lp2.js, hh17b.js.
