# RV-E2-36 — re-review of review/e2-night-flow 66b2cbab (author E2-NIGHT-FLOW-2, archived) — BIG, core «đêm»

PRIORITY #1 CHECK: OD night flow (OD 30/11 ~13:50Z + ~14:20Z; law 2 core ≤2 taps) + RV-E2-22 FAIL report + author §r2 read | main = LIVE b8f2bd02 at start; LIVE moved 5× during the review (541d6edc → 2f27bb49 → da09b0f4 → 46c4d082 → **482f9c25**) → merged each time | review/* e2-night-flow 66b2cbab (= rv ab2a973c + 2 commits) | claims: RV-E2-22 FAIL (archived) → this seat.
KIT CHECK: reuses the kit option card hand (title «<việc> · nhẹ|vừa|nặng» + kitOdds badge + LB-1 face rows Tốn · Được/Thành · Mất/Bại), kgt person ring (iPad) / kit person card (Fold) picker for Nặng, kitHint marks, word()/chanceW(), jne kitNightEnd, kit close word «Lui». No private part. kit-std-scan (quickcheck hook 96, Fold + iPad): total 6 vs baseline 28 ({"X06":4,"X08":2}, none on the night screens) — same as RV-E2-22.
START_CTX ~5 %, depth 5. Reviewer; Foreman E2 opens any successor.

## Branch
**review/e2-night-flow-rv2-e2 head 966d75f5** (pushed; descendant of LIVE 482f9c25). Commits: 9664a1c2 merge on b8f2bd02 · 38f24c8c night-flow harness fix · 8d52e1e6 re-merge 541d6edc · ksp tray «Lui» fix · c896821b re-merge 2f27bb49 · 0cffd08c re-merge da09b0f4 · f2b89683 re-merge 46c4d082 · 3c51d032 re-merge 482f9c25 · 966d75f5 Nhẹ wording fix. Conflicts each time: assemble.py (= LIVE list + jpregroads.js, jgthai.js — set diff checked every time; LIVE's new jmaidacc/jktop, jbalff/jffav kept), CHANGE.txt (night line 1, LIVE lines kept), index.html / sw.js rebuilt with dev/site/build_site.sh; j8.js auto-merged with f-origin. Diff vs LIVE: 0 files deleted; the only .html is the root index.html (normal built page); **no idx-live.html or other stray big built file**.

## 1. FIX-6 hook 95 next-dead — harness race under load, NOT a unit regression (verified)
Same script (branch next-dead.js with WHY), LIVE b8f2bd02 and the merge run AT THE SAME TIME each round, Fold + iPad, 6 rounds:
| round | 1 | 2 | 3 | 4 | 5 | 6 | red |
|---|---|---|---|---|---|---|---|
| LIVE | fold B stale ×2 | — | fold B stale ×2 | — | — | fold B real «Sang» ×1 | **3/6** |
| merge | fold B stale ×2 | — | — | — | — | — | **1/6** |
WHY on every stale red, LIVE and merge alike: `"on":["[id^=\"kroul\"] Luân hồi … kiếp này ta là ai?"]` = the start-of-life **«Luân hồi» roulette comes up late** (after the harness's removal loop) and dqMgStale rightly waits for a real screen. Real reds = «Sang buổi» enabled, the tap fell before the turn (timing).
**Real play, Fold + iPad:** probe = same B steps, but a late roulette is played like a player (real tap «Bỏ qua»), then the stale record is checked; 3 rounds LIVE + merge in parallel: late roulette caught 6×; after the tap every time `{"mg":false,"next":false}` within BAL.dayq.wake + 2.2 s and «Sang buổi» turns → **3/3 PASS both; «Sang buổi» never stays dead.** Final sha alone: FIX-6 PASS. (Note for the next-dead owner: tap the roulette's «Bỏ qua» instead of only removing it once.)

## 2. preg-roads root cause (pgGain passes the charge) — VERIFIED
pgGain(h,t,n,c) → evA(h,t,n,c) (jcharge one evidence write: c while chRoom has room, else chFor). Callers: pgKqFound «kq», intelAdd father chOfDeed("tryst")=«tt», gtSoat chOfDeed("musk")=«mh» (BAL.charge.deed keys exist). Law 6a + law 11.
| build | run 1 | run 2 |
|---|---|---|
| old ab2a973c | **FAIL** fold + iPad «NPC hidden + newer tư thông deed: kq pieces went elsewhere (0/3) {"tt":2}» | **FAIL** (iPad, same) |
| merge | PASS | PASS (+4 PASS on the later merges incl. the final one) |

## 3. Reviewer fixes (small, on the rv branch)
a. **night-flow harness flake (38f24c8c, test only).** First runs showed 2c / 6 / 1 / 8 red at random — on branch head 66b2cbab too. Probe (40 fresh worlds): 6/40 head, 5/40 merge lost the night, all = «Ma ma Kính sự phòng soát người … kỳ nguyệt sự mà sổ ghi khác: tội khai man. Đêm nay mất, Sủng 50 → 42/44» = real jcycle rule (law 6a) tripped by the harness's own `S.cyb.lie=wk()`. fresh() now also sets `lck:wk()` (check rolled this week) → 0/40; night-flow 13/13 ×3 head, ×3 merge, then on each later merge. Residual: case 3 «aff < a0» red now and then on head and merge alike = LIVE oan-pace «ghét» capped per day (joanpace opDn) when the rival's liking already fell that day — harness, not game (left as is).
b. **dead-card gate 85 — ksp on the tray (jcycle).** quickcheck core gate went red with `| ksp | PEND | 0 | lk |`: this unit's lockCyc("ksp",/./,1) closes every pillow act while she is on the tray (kỳ nguyệt sự) and the card had no road in its data (LIVE kept «Cáo bệnh» / «Tiến cử … hầu thay» there). Reachability checked: flip never picks her on the tray (nightCh 0); a leak got the jnolock net's «Lui» at show time (logged as a dead card). Fix: on the tray the ksp card itself carries the kit close road «Lui» with the reason (RSN) — the same road the net adds; off the tray unchanged. Probe on the tray: 3 acts [LK] + «Lui», kitCancelIx 3; dead-card PASS on every later merge.
c. **law 3 face (966d75f5) — interaction with LB-1 (landed LIVE 2f27bb49).** LB-1 prints Tốn · Được · Mất on the card face and reads «kèm» without a number as a loss → the Nhẹ card showed «Mất: ngài kể chuyện lòng, ta biết thêm một điều ngài thích» (a GAIN). Nhẹ text now: «thành: Sủng +a, Ân tình +b, có khi ngài kể chuyện lòng (<odds word>): ngươi biết thêm một điều ngài thích». Re-shot Fold + iPad: Nhẹ face Tốn không · Được Sủng +, Ân tình ++; no false Mất. night-flow 13/13 incl. 1b.

## Laws (whole unit again, on the final merge)
| law | result |
|---|---|
| 1 two-way | PASS — night-flow 7 (NPC night = same acts, no prep, no maid); night-twoway PASS; NPC hidden pregnancy → same khi quân road (preg-roads NPC cases). |
| 2 one flat set / taps | PASS — flip «Vào tẩm cung» → ONE night screen (Tựa vai lắng nghe · nhẹ / Xin ân · vừa / Thì thầm bên gối · nặng) → result «Nhận» = **3 taps** (old flow 14); Nặng +1 target pick (one level, ✕ backs out); every road (ksp, nfsum, ctnsum, nightScene, old saves prep / night1 / ksp) = the same one screen (night-flow 6, 8). |
| 3 Tốn/Được/Mất + named result | PASS after fix 3c — faces: Nhẹ Được Sủng +/Ân tình ++; Vừa Thành «xin cho: gia đình, Danh ++» / Bại «ngài mệt, Sủng −−»; Nặng Thành «Đối thủ: Sủng −−−» / Bại «bị lộ, thiện cảm −−» (kitHint marks by Tâm cơ, owner-ruled); Báo tin có thai Được Sủng +, Thái hậu thiện cảm ++ / Mất «Phi tần ghen ++, kẻ ác biết ta có thai» (Fold). Results name real numbers (night-flow 2b/2c/3). |
| 4 one core | PASS — quickcheck G1 one-core guard PASS; reviewer fixes add no number. |
| 6 real world | PASS — 6a kq / tt / mh pieces land on the charge they prove (item 2); khai-man check real (3a); 6b Xin ân picks the real person in need (night-flow 2, 2b). |
| 7 odds words | PASS — night-flow 1b no %; faces: Vững / Có cơ / Tùy duyên badges. |
| 9 kit | PASS — kit parts only; «Lui» = the kit close word (KIT_NOLOCK_LEAVE). |
| 11 whole group | PASS — every pgGain + gtSoat writer passes its charge; ksp tray road = the jnolock family's one road. |

## Tests (final merge 3c51d032 / 966d75f5, built root served locally)
| test | result |
|---|---|
| next-dead hook 95 | ×6 interleaved vs LIVE: LIVE 3/6 · merge 1/6 red, all late roulette / tap timing; real-play probe 3/3 PASS both; final sha FIX-6 PASS |
| preg-roads | merge PASS ×6 (every merge) · old ab2a973c FAIL ×2 (deterministic case) |
| night-flow | 13/13 (final sha incl. wording fix) |
| night-twoway / night-multi / log-sync-night | PASS / 0 fail / PASS (final sha) |
| dead-card | PASS (final sha, after fix 3b) |
| coop-night (2 browsers, LIVE Worker) | **112/112 PASS** (final merge); 111/111 and 112/112 on earlier merges |
| coop-one-world (hook 50) | alone seeds 3+7: merge 2/2, LIVE 2/2; 3 rounds of 4 runs at once (LIVE+merge × seeds): 12/12 PASS; final sha PASS |
| look-family (hook 92b) | alone interleaved: LIVE 6/6, merge 5/6 (one «Tâm trạng · Hoàng thượng» ✕ race; RV-E2-22 saw LIVE 1/2 red, the author LIVE 1/6 on the same panel) → flake |
| button-crawl (hook 90) | alone --fast: LIVE PASS, merge PASS (in-qc red = «crawler crashed» at its 600 s budget under gate load) |
| quickcheck --runs 5 | 4 full runs (541d6edc / da09b0f4 merges). Run 1 perf PASS: open 2076 ms · **old save ok** · render 280/245 · tab 484/477 · buổi 2122/1980 · tasks>200 33/29 (new/live). Each run had ONE different core gate red under 1900–2100 s of gate load (85 dead-card [real → fix 3b], 50 coop-one-world, 90 button-crawl crash, 92b look-family, 95 next-dead) — each re-run alone A/B vs LIVE above: green / equal to LIVE. Last run perf: tasks>200 52/61 (merge fewer), longTaskMax 5233 > 5000 ceiling once under that load (medians inside perfgate). G1 one-core, G2 old save, kit-std (6 vs 28) PASS every run. |

## Pictures (dev/test/night-flow-shot.js, Fold 755x1000 + iPad 1180x820, looked at; final shots after fix 3c)
Night screen: one 3-card hand on the chamber backdrop + notice «Hoàng thượng lật thẻ bài của tiểu chủ…» + chamber lines; LB-1 faces with Tốn / Được / Thành / Bại rows; odds badges on Vừa/Nặng; hidden-pregnant risk line + «Báo tin có thai · vừa»; Nặng picker (iPad kit ring with name tag, Fold kit person card); result scene «Đêm mặn nồng». No cut text, no overflow. Shots in reviewer scratch only (no CDN key in this container).

## Notes for the foreman (not blocking this unit)
- **KIT REQUEST (keeper, LB-1 face family, law 3):** the iPad compact face reads «kẻ ác biết ngươi có thai» (pregAnnRoad, also LIVE's Hành sự «Báo tin có thai») as «Có thai −» — looks like losing the baby; the Fold face prints the words correctly. jk2b KK78 knowing-phrase rule misses «<third person> biết …».
- Fold person card in the Nặng picker: the name under the rank («Phi / Lư Lạc Tuyết») is very pale on cream (kit person card, not this unit).
- nfsum / ctnsum (ngự giá đổi ý, đứng đầu hội thi) are not closed on the tray, on LIVE either (pre-existing).

## K-CARD-SUBLINK «Đổi người»
Not wired (kit-hand-flip not KEEPER OK on LIVE). **Acceptable as is**: the Nặng card opens ONE level (the kit target picker, ✕ backs out) — law 2 holds; wire «Đổi người» on the card when review/kit-hand-flip lands (follow-up, not a land condition).

## VERDICT: **PASS 966d75f5 — ★ LAND READY** (descendant of LIVE 482f9c25)
RV-E2-22 items 1–2 verified; reviewer fixes 3a–3c on the rv branch. If LIVE moves before landing: built-only restack (assemble = LIVE list + jpregroads.js, jgthai.js; CHANGE night line first).
