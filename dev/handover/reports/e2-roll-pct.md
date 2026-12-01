# E2-ROLL-PCT — roll() unit scan, NPC-child blood test odds, «(Một vị» wording

Seat E2-ROLL-PCT (opus worker of FOREMAN E2 session_01DgYSWpT1GTKx722DqbNmqB). Worker session_01DgYSWmCDhPmnkoNowcn1GJ. START_CTX ~5 % (own estimate).
Branch **review/e2-roll-pct 714608a6** (from origin/main LIVE 59bfd421).

PRIORITY #1 CHECK: OD none for «rtNpcMonth / roll fraction»; OD L190/L192/L1401/L1409 (blood test, two-way, NPCs same rules), OD L2965 (rarity tuned after she plays) | main dev/build/jroute.js:296 `roll(k.tf?1:.15)`, :411 `roll(k.tf?2:.6)`, :295 `roll(.8)`, j92.js:399 `roll(clumsy?2.5:.8)`, j1.js:115 roll = percent, j61.js:352 k61Scrub capit | review/* none on jroute/roll (ls-remote), template of the nit = review/e2-n16-cards-u2-rv3-e2 jcardv2.js:65 (not LIVE) | claims none.
KIT CHECK: no UI part touched; the only face change is one word's case inside text (name mask, kit k61 one path). No CSS, no new part.

## 1. Scan (law 11) — `python3 dev/measure/roll-unit-scan.py`
Every `roll(<arg>)` in dev/build/*.js whose argument holds a numeric literal in (0,1) (roll takes a PERCENT 0..100). Plus a live-BAL pass inside
`dev/measure/roll-pct-probe.js` (every `roll(BAL.x)` / `roll(c?BAL.a:BAL.b)` whose built value is in (0,1)), and a grep of `roll(x*100)` / `roll(c*100)` forms
(j24:8, j51:56, j71:433, j75:228, j96:68, j97:258, jpq:114 — all multiply a fraction by 100 = right). jcoopthinb.js:102 `roll(a)` is a LOCAL co-op
«new life» handler (argument = an action object), not the odds roll → not the same unit, nothing to fix. j13 / j14 / j54 / jagstaff hits from the order's grep are whole percents (roll(70), roll(6), roll(P*30) …) = right.

| # | site | before | verdict | after |
|---|------|--------|---------|-------|
| 1 | j3.js:236 | `roll((S.year-12)*1.5+…*.5)` | .5 = a multiplier inside a % formula → right | unchanged |
| 2 | jmort.js:205 | same formula | right | unchanged |
| 3 | j35.js:30 | `roll((ag-50)*.5)` | multiplier → right | unchanged |
| 4 | j42.js:611 | `…+m.letters*.5` | multiplier → right | unchanged |
| 5 | jroute.js:296 rtNpcMonth (NPC child, auto blood test) | `roll(k.tf?1:.15)` typed | a PERCENT (as a fraction `1` would mean "always" — absurd), but typed (law 4) and LOWER than her side (law 1: hers 2 / .6) | `roll(k.tf?BAL.route.ngAuto.tf:BAL.route.ngAuto.ok)` = 2 / .6 |
| 6 | jroute.js:411 (her child framed) | `roll(k.tf?2:.6)` typed | percent, typed | same BAL key `BAL.route.ngAuto` (one number both ways) |
| 7 | jroute.js:295 (NPC asks to take the veil) | `roll(.8)` typed | percent (0.8 %/month, rare by design) | `BAL.route.npcNun` = .8 |
| 8 | j92.js:399 (ngự tứ lost/broken) | `roll(clumsy?2.5:.8)` typed | percent | `BAL.eff.j92.ntLoss {clumsy:2.5, base:.8}` |

After: the literal scan holds only #1–#4 (multipliers); the live-BAL scan lists only the 4 keys above with their (intended percent) values.
Intent source: no doc gives the NPC auto-test rate; law 1 (two-way) + her side's existing 2 / .6 → same odds both ways. Values of #7/#8 unchanged.

## 2. Probe — `node dev/measure/roll-pct-probe.js <root> <out.json> 20 36` (20 lives × 36 months each mode, same seeds, idle play, dialog queue cleared each month)
OLD = BAL.route.ngAuto forced to the old NPC 1 / .15. «-foe» = the reviewer's case: one rival is Xảo quyệt and hates every mother, every month.

| mode | lives | months played | NPC child-months (3+, untested) | …with a foe ready | NPC blood tests | lost / cleared | lives with ≥1 test | first test (month) | nun | ngự tứ lost |
|---|---|---|---|---|---|---|---|---|---|---|
| old | 20 | 690 | 1787 | 13 | 0 | – | 0 | – | 0 | 1 |
| new | 20 | 644 | 1499 | 0 | 0 | – | 0 | – | 0 | 0 |
| old-foe | 20 | 679 | 1665 | 1665 | **2** | 1 / 1 | 2 | 30, 16 | 0 | 1 |
| new-foe | 20 | 720 | 1756 | 1756 | **17** | 8 / 9 | **11** | 5–33 (median 16) | 0 | 1 |

Read: with a real foe, NEW gives about one NPC blood test every ~3–4 years of a court, about half lost (oil 40 %), i.e. 0.85 per life in 3 years (was 0.1).
No other rate moved (nun / ngự tứ same values; counts are noise). 0 page errors, 0 run errors.

**QUESTION FOR FOREMAN (do not guess, law 16/17):** in idle play the gate, not the rate, keeps NPC tests at ~0: an innocent NPC child is only tested when another
consort is **Xảo quyệt AND hates the mother (aff ≤ ghet)** — that held in 13 of 1787 child-months. A lover's NPC child (k.tf) needs no foe but NPC affairs → tf children
were 0 in 40 lives. Should the auto test also open for a foe by oán / ghen (not only Xảo quyệt), or should NPC tư thông children be more common? (OD L2965: rarity tuned after she plays.) Not changed here.

## 3. Wording nit «(Một vị Quý phi sai)» (VANPHONG: giữa câu viết thường)
Cause (family source): j61.js k61Scrub — the ONE name mask — capitalised «một vị <tước>» after ANY «(» (`/[.!?:(“"]\s*$/`). Template: review branch jcardv2.js:65
`(${cvNm(p)} sai)`; every log line and DOM text goes through this one function, so the fix is there (law 11), not in the template. Scan of the other capital paths:
k61Node lead (`[.!?:]`), k61UnkChip lead (`[.!?:“"]`), kitLineCap (row start only), whyWho callers (j63 lower-case it, jwhyn:82 row start) → no other «(» rule.
Now «(» capitalises only when the bracket opens a line or follows a sentence end. `node dev/test/mask-paren-cap.js <root>` (log path + DOM observer path):

| case | LIVE 59bfd421 | branch |
|---|---|---|
| «… máu Thử nhi (X sai): …» | FAIL «(Một vị Quý phi sai)» | PASS «(một vị Quý phi sai)» |
| «(X sai người …)» line start | PASS «(Một vị» | PASS |
| «Bát giữ nguyên. (X sai …)» | PASS «(Một vị» | PASS |
| «X sai người …» line start | PASS «Một vị» | PASS |
| «Nghe nói X sai …» | PASS «một vị» | PASS |
LIVE 4/5 → branch 5/5, 0 page errors.

## 4. Checks
- Build: assemble.py + build_site.sh, index.html + sw.js committed.
- quickcheck 714608a6: **QUICKCHECK PASS** · open 1948 ms · old save ok · perf new/live render 190/203 ms, tab 337/403, buổi 1162/1480, tasks>200ms 20/22.
  Core gates: G1–G3 + hooks 30/31/40/50/60/70/80/85 PASS; hook **90-button-crawl was killed by the coregates 600 s watchdog** («PAGE CLOSED» after 13 screens, no FAIL line; box slow, whole run 2283 s).
  Re-run alone (same build, no watchdog): `node dev/test/button-crawl.js --fast` → **BUTTON CRAWL PASS · fold · taps 106 · PASS 107 · FAIL 0 (dead 0) · 642 s** → the gate FAIL is the watchdog on this box, not the branch. Reviewer: re-run on a quieter box.
- Fold 755x1000 / iPad 1180x820: no layout / face change (only the case of one letter inside prose, and odds numbers no face prints) → no shots taken.

## Files
dev/build/jbal.js (BAL.route.ngAuto, npcNun) · dev/build/jbaleff.js (BAL.eff.j92.ntLoss) · dev/build/jroute.js (3 rolls) · dev/build/j92.js (1 roll) · dev/build/j61.js (k61Scrub capit) ·
dev/measure/roll-unit-scan.py · dev/measure/roll-pct-probe.js · dev/test/mask-paren-cap.js · index.html · sw.js
