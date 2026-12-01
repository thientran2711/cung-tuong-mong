# RV-E2-56 — review of review/e2-roll-pct 714608a6 (author E2-ROLL-PCT session_01DgYSWmCDhPmnkoNowcn1GJ)

Reviewer RV-E2-56 (opus), session_01DgYSWpfoDWQRzAEiQUR4hn. START_CTX ~6 % (own estimate). Never the author.
Foreman E2 now = session_01DgYSWnTfenCcHiR8z79tmA (root-c1; message 12:02Z).

PRIORITY #1 CHECK: OD L190 («tư tình child → trích huyết nghiệm thân … same rules for NPCs»), OD L2965 (rarity tuned after she plays), none for «rtNpcMonth / roll fraction» | main LIVE cda4109c jroute.js:296 `roll(k.tf?1:.15)`, :411 `roll(k.tf?2:.6)`, :295 `roll(.8)`, j92.js:399, j1.js:115 roll = percent, j61.js:352 k61Scrub | review/* review/e2-roll-pct 714608a6 only | claims E2-ROLL-PCT (author, done).
KIT CHECK: no UI part touched (no CSS, no frame, no chip); the only face change is the case of one letter inside prose through the ONE name mask (k61Scrub). kit-std-scan not needed (no UI).

## VERDICT: PASS f2ad8513 (review/e2-roll-pct-rv-e2) ★ LAND READY — descendant of origin/main cda4109c
Commits on the rv branch: 7944c96f = merge 714608a6 on LIVE cda4109c (only sw.js / index.html conflicted → rebuilt) · f2ad8513 = reviewer fix (below).

## 1. Unit scan re-run (law 11) — mine, not the author's
- Static: `python3 dev/measure/roll-unit-scan.py` → the same 4 multiplier hits (j3:236, jmort:205, j35:30, j42:611) = right.
- **Dynamic (new, catches computed args the static scan cannot see):** wrapped the live `roll()` and ran 10 lives × 36 months idle on the merged build:
  **165 call sites, 112 273 calls**; every site whose argument fell in (0,1) was read against its design:

| site | arg seen | verdict |
|---|---|---|
| jroute rtNpcMonth `roll(k.tf?BAL.route.ngAuto.tf:…ok)` | .6 | branch key; percent by design (her side 2 / .6) ✓ |
| j92 `roll(clumsy?…ntLoss.clumsy:…base)` | .8–2.5 | branch key; percent, values unchanged ✓ |
| jmort.js:134 `roll(accY(p,K)/12)` | .004–.0125 | NOT in the author's table. BAL.mort.acc {me .05, npc .08, emp .15} = **% a year** per dev/PROGRESS_mortality.md:37 («Accidents per year: her .05 %, NPC .08 %, Emperor .15 %») → /12 = monthly % → right |
| jmort.js `roll(mortPlotY(k,pw())/12)` | .025–.059 | NOT in the author's table. BAL.mort.emp {ass .45, poi .3} = % a year per PROGRESS_mortality.md:38 → right |
| j? `roll(2*w)` / `roll(2.5*w)` / `roll(3*w)` (tdProbe/tdAsk/tdGift) | .36–3.2 | percent × a weight; right unit (typed base, see §6) |

  → no missed fraction. The jcoopthinb.js:102 `roll(a)` is a LOCAL function inside its IIFE (co-op new-life handler); it shadows the odds roll only inside that file, and the file's only other call (line 138) is to that same local handler → not the odds unit, nothing to fix (agrees with the author).
- Inverse form (`Math.random()<BAL.x` where BAL.x is a percent): one site, j72c `Math.random()<BAL.j72c.twist` = .3 (fraction, right). `Math.random()*100<x` sites (jky, jnf ×2) take percents, right.

## 2. Intent + laws per rate
- **ngAuto {tf 2, ok .6}** — one key read by her side (jroute:411) AND the NPC side (rtNpcMonth) = law 1 two-way + law 4 one core; OD L190 «same rules for NPCs» supports it. ✓
- **npcNun .8**, **ntLoss {2.5, .8}** — values unchanged, now BAL (law 4). ✓
- Law 3 / law 7: no face prints any of these odds (grep: ngAuto / npcNun / ntLoss appear only in jbal / jbaleff / jroute / j92) — background NPC events → nothing to word. ✓
- Law 1 note (pre-existing, not this branch): the GATES around the same number still differ — her child: age ≥2, foe = Xảo quyệt + danger band ≥2 vs her; NPC child: age ≥3, foe = Xảo quyệt + hates the mother; an NPC lover's child (k.tf) is tested with NO foe at all (rtNgNpcAuto `if(truth&&!foe)return""`), her tf child still needs a foe. Not a FAIL here (the brief is the rate); listed for the foreman.

## 3. Wording k61Scrub — one regression found and FIXED on the rv branch (f2ad8513)
Family scan of «(» masks on the STRING path (log() hook + jdlgs dlgsVeil both call k61Scrub on a whole HTML string):

| case (string path) | LIVE cda4109c | author 714608a6 | rv f2ad8513 |
|---|---|---|---|
| «… Thử nhi (X sai): …» mid-sentence | «(Một vị» ✗ | «(một vị» ✓ | ✓ |
| «— (X sai) —» dash mid-sentence | «(Một vị» ✗ | ✓ | ✓ |
| «(X sai …)» line start / «Bát giữ nguyên. (X …)» | ✓ | ✓ | ✓ |
| «… của ngươi.<br>(X hứa …)» (template j7 maid card) | «(Một vị» ✓ | **«(một vị» ✗ regression** | ✓ |
| «Bát giữ nguyên. <span class="r">(X …)</span>» | ✓ | **✗ regression** | ✓ |
| «Nàng khóc.<br>X sai …» (no bracket) | «một vị» ✗ | ✗ | ✗ pre-existing, not touched |

Cause: the author's bracket rule tested the raw string, so a tag between the sentence end and «(» hid the «.». Fix (one line, j61 k61Scrub): the bracket test reads the text with tags removed and `<br>` counted as a line break. DOM path (k61Node, text nodes) was already right in all rows.
`dev/test/mask-paren-cap.js` extended 5 → 8 cases (the two tag cases + dash): **rv 8/8 PASS, LIVE 6/8** (mid-sentence + dash), author 714608a6 6/8 (the two tag cases). 0 page errors.
Fold 755x1000 + iPad 1180x820: the three log lines read in the real log panel DOM on both sizes = «Một vị Quý phi sai người …» / «Bát giữ nguyên. (Một vị …)» / «… Thử nhi (một vị Quý phi sai): …», 0 errors. Pixel shots in my harness stayed under the title backdrop (no layout change exists: one letter's case inside a prose row), so the DOM text is the evidence. Scratch only, deleted.
Pre-existing for the foreman (not this branch): string-path «.<br>X» (no bracket) still gives «một vị» on LIVE.

## 4. Probe re-run (`node dev/measure/roll-pct-probe.js <rv root> out 20 36`)
| mode | months | NPC kid-months | with foe | NPC tests (lost/cleared) | lives ≥1 test |
|---|---|---|---|---|---|
| old | 714 | 1844 | 0 | 0 | 0 |
| new | 696 | 1915 | 0 | 0 | 0 |
| old-foe | 707 | 1912 | 1912 | 2 (1/1) | 2 |
| new-foe | 716 | 1663 | 1663 | 5 (3/2) | 5 |
Author: old-foe 2, new-foe 17. Direction and size reproduce (pooled both runs: old 4 tests / 3577 foe-months, new 22 / 3419 ≈ 5×, expected 4× from .15→.6); exact counts do not — the harness is not deterministic (same seeds, different month / child counts → other random streams run between). BAL fraction scan = the 4 branch keys only. 0 errors.

## 5. Gates
- quickcheck f2ad8513 (full, coregates): G1–G3 PASS; hooks 30–96 PASS incl. **90-button-crawl PASS (0 sure faults, 568 s, under the watchdog this time)**; **92b-look-family FAIL 1** (fold: Tâm trạng · Ngươi panel opened under a «Tiền truyện · Con gái nhà buôn muối 1/4» story card) → re-run alone (`node dev/test/look-family-scan.js <url>`): rv = fold PASS / iPad FAIL 1, **LIVE cda4109c = fold FAIL 1 / iPad PASS — the SAME row on LIVE** (mood «me» opened while the start-of-life Tiền truyện card 1/4 is up) → pre-existing flake of the look-family harness / Tiền truyện timing, not this branch (the branch touches no panel, no story card). Reported for the foreman (hook 92b flaky on LIVE).
- perf: first full run 3+3 FAIL only on worst task 3277 vs 1711 (box loaded by my probes). Per MAIN 213 05:28Z rule re-run **INTERLEAVED 5+5 vs LIVE cda4109c: QUICKCHECK PASS** · render 240/246 ms · tab 456/454 · buổi 1496/1674 · tasks>200 21/30 · open 2124 ms · **old save ok** (LIVE save loads + plays a buổi, 0 errors).

## 6. Author's QUESTION (foe gate) — recommendation with numbers: KEEP the gate, do not widen by trait
Gate probe (20 lives × 36 months idle, rv build, 1628 NPC child-months, child 3+ untested):
| gate (a rival other than the mother) | open in child-months |
|---|---|
| LIVE: Xảo quyệt AND hates her (aff ≤ ghét) | 1 |
| widened: (Xảo quyệt \| Thù dai \| Kiêu ngạo \| Tham vọng) AND hates her | 1 |
| ANY rival who hates her (no trait at all) | 1 |
| her-side mirror: Xảo quyệt AND danger band ≥2 vs the mother | 0 |
| a Xảo quyệt rival merely alive | 1044 (64 %) |
The trait is not the bottleneck — NPC↔NPC hatred is (1 in 1628 child-months even with NO trait condition). Widening to oán / ghen traits would change nothing in idle play. In real play hatred is made by her schemes / oán, and the foe-ready probe shows the new rate then gives ~0.25–0.85 tests per life per 3 years. Any change of rarity is the owner's call after she plays (OD L2965, law 16) → park; if E2 wants NPC tests in idle courts, the lever is NPC↔NPC hatred growth, not the trait list.

## 7. Pre-existing, not FAILs (for the foreman's queue)
- 231 `roll(<typed number>)` call sites remain in dev/build (e.g. j43 `roll(tc>=…?12:…18:20)`, jtsb `roll(W.heed?6:45)`, j99succ, td* `roll(3*w)`) — law 4 family far larger than this branch's unit scope.
- Law-1 gate asymmetry of the blood test (§2 note).
- String-path «.<br>X» mask lower case (§3).
- quickcheck hook 92b-look-family flakes on LIVE (Tâm trạng · Ngươi vs the Tiền truyện 1/4 card), fold or iPad at random.

## Files on rv branch
dev/build/j61.js (bracket rule tag-free) · dev/test/mask-paren-cap.js (8 cases) · index.html · sw.js (rebuilt) + the author's files via merge.
