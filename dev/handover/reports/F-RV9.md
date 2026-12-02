# F-RV9 — independent review of review/f-psync (C-PLAY-1 B12, B34, B63) — append-only
Reviewer F-RV9 (opus, BIG tier: time/buổi + save), child of FOREMAN F ROOT 10 child 3. START_CTX ≈ 4 % of the window.
PRIORITY #1 CHECK: read worker report f-psync.md + brief f-play-0112.md «SEAT F-PSYNC» + c-playtest-0112.md rows B12/B34/B63; no other review of review/f-psync exists (reports/ has none); worked only on the worker's branch + origin/main 269f21d2.

## VERDICT 12/01 — FAIL (one item, small; everything else passes)

### (1) FF of current origin/main — OK
`git merge-base --is-ancestor origin/main origin/review/f-psync` = true (main 269f21d2, branch 8adb1225, one commit).

### (2) Bugs, real runtime, Fold 755x1000 + iPad 1180x820
| Bug | Fold | iPad | Evidence |
|---|---|---|---|
| ★B12 top bar follows buổi/khắc on the tú nữ selection days | PASS | PASS | psync-header.js (Fold) and the same test re-run at 1180x820 by me: 21 beats, buổi seen 1:sáng/trưa/chiều/tối 2:sáng/trưa, mismatch k3time + hud2 chip vs card = 0 (main: 13 of 21). |
| B34 no mistress named before the selection ends | **FAIL (family)** | **FAIL (family)** | #me-r plate, srvTitle, rows, road, self card: OK (no name). BUT j42 `srvHud2()` still reads `srvM()` → the hud2 chip `c("mis","Chủ: <provisional>")` is in #hud2 during the pending selection (probe: `#hud2.innerHTML.includes(provisional name)` = true on both sizes; e.g. Fold «Diệp Ngọc Chiêu», iPad «Khổng Tú Uyển»). #hud2 is THE top-bar state source: j79 khGroup moves every hud2 chip into the status sheet (.khg «Tình trạng» column) when it is opened. Same for j42 `srvCourtRow()` (k:"mis", reads srvM()) = the «Trong cung» column of the same sheet (jk2b kitCourtHTML). Law 11: the fix covered 4 of the 6 mistress-mirroring header builders in the same file. |
| B63 same Kiếp on both devices after cloud/slot load, incl. OLD saves | PASS | PASS | My probe through the real slot path (ser → slotPut → loadSlot → deser): old save WITHOUT S.lifeNo loads fine, no page error; Fold (log 1) opens it → «Kiếp thứ hai», stamped 2 in the saved copy; iPad (log 0) loads that copy → «Kiếp thứ hai». Note (by design, not a fail): if both devices open the ORIGINAL untouched old copy each on its own, each stamps its own log count (iPad 1) — no source exists to do better; the first device that saves wins. |

### (3) Whole family (law 11)
dev/test/psync-header.js: branch ALL PASS (Fold; and iPad re-run ALL PASS); main 7 FAIL — reproduces the worker's table. My own scan of header/top-bar fields: buổi/khắc (j6 me-d, j19/j42/jkc/jkc2 hud2 chip, jk3 k3time) all hudClock(); date from save; Kiếp chip from S.lifeNo; master/rank: **2 left** (srvHud2 «Chủ:» chip, srvCourtRow) — see B34.
Not counted against this seat (worker open note 1, agreed): before the selection the provisional mistress stands on the stage (#tokens figure tag .j59n with her name) because S.place = her palace; it is covered by the Tiền truyện cards (elementFromPoint ≠ tag on every card). Game-logic placement (srvInit order) = foreman decision.

### (4) Regressions (same harness, branch vs main 269f21d2, dev/index.html assembled both sides)
| Test | main | branch |
|---|---|---|
| hdr-kiep (Fold+iPad, 1/2/3/10/11) | PASS | PASS (11 × pass:true) |
| maid-ladder-6 | PASS | PASS 11/11 |
| newgame-ui 755x1000 | PASS (exit 0) | PASS (exit 0) |
| selx-map | crash `TypeError … reading 'click'` (selx-map.js:11) | same crash — pre-existing, NOT a regression (worker said ALL PASS: not reproduced on either side here) |
| selx-days | 4 FAIL (kept lives / drama every day / podium 0 / edict) | 1 FAIL (drama every day) — a subset of main's; the other 3 are random-life rows |
| selx-flow (Fold+iPad) | FAIL rows: card not visible fold/ipad day 1 «Đông sở», hidden choice cards 2 | rows identical (`diff` of ok/FAIL row names = empty) |

### (5) Laws 3/4/9, VANPHONG
No new kit part, no CSS, only existing chips/plates. CHANGE.txt line cổ trang, no %, no number typed. OK.

## FIX LIST (F-PSYNC, same branch, one commit)
1. j42 `srvHud2()`: `const m=srvMShown()` (the «Chủ: …» chip and anything else in it naming the mistress).
2. j42 `srvCourtRow()`: read `srvMShown()` (return null while pending) — the «Trong cung» sheet column.
3. psync-header.js: static list += srvHud2 / srvCourtRow; runtime B34 += `#hud2.innerHTML` (and the opened status sheet .khg) must not hold the provisional name; run at BOTH 755x1000 and 1180x820.
4. Re-scan j42 (and any j* hook on srvM for a display: srvHud/hud-sung, srvMapFix plaque) once more; table before/after in the report.

## RE-CHECK 12/01 (rv2 05c47a1c + rv3 1679bec8, F c3 decision «pre-selection maid placed nowhere») — PASS (QC line below)
Order from F c3, verdict to F c4 (session_01UV1SzjKxCfHKkJABXmWZPW, replaces c3). Reviewed on a MERGE with LIVE (the branch was FF of 269f21d2 only).
Restack chain (review/f-psync-rv, each a merge of the then-current origin/main): aa348e26 (LIVE e3831aa9; source conflict j42 srvRows: LIVE D-PLAY-A srvUpTxt kept, m=srvMShown()) → d854e72e (LIVE 3edaeb16, built-only) → 6fe44780 (LIVE 98fc3b0d, built-only) → **816ab3e0 (LIVE 918e1419; source conflict j19 hud2 «buổi» chip: LIVE cdChip(c) kept + hudClock())**. Built files rebuilt with dev/site/build_site.sh each time.

### F-RV9 FAIL items (first verdict) — all fixed
srvHud2 / srvCourtRow / srvMapFix / room name («Phòng cung nữ · <palace>») / srvVisitOf / srvColleagues / srvCards now read srvMShown(); psync-header.js static list covers 7 j42 sites + runtime checks #hud2 innerHTML, kitCourtRows, room name, stage, visit list, deck, at 755x1000 AND 1180x820.

### F c3 rule «before the selection ends the provisional mistress shows NOWHERE» — runtime, Fold + iPad (own probes rv3probe / b34loop / vephong)
| Check | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| roulette (NLP up): srvPend, title, Trong cung row, name anywhere in DOM | pend, «Cung nữ tam đẳng», none, 0 | same |
| after nlAccept, through the 4 Tiền truyện cards: S.place / placeOf | nvp «Nội vụ phủ» | nvp «Nội vụ phủ» |
| provisional name in body HTML on any card | 0 | 0 |
| visit list / «đi vắng» / deck («Theo hầu chủ») | [] «Không gặp ai.» / [] | same |
| stage art at Nội vụ phủ (shots rv3-nvp-*.png, looked at) | real nvp art (gate, ma ma, 3 maids), header «Cung nữ tam đẳng» | same |
| after kc2Place: place, title, deck redealt | home, «… của <real>», 12 acts incl. Theo hầu chủ | same, visit list «<real> · chủ nhân của ngươi» |
| 24 cnv lives loop (12 per size): any field naming the provisional mistress | 0 / 12 | 0 / 12 |
| OLD mid-selection save (made on LIVE main: place home, selx pending) loaded on branch | place → nvp on first render, saved as nvp, no name in hud2/stage, its 4 cards kept | — |
| placed (done) save reloaded | place / mistress unchanged | — |
| «Về phòng» plaque (iPad header) while pending | tap = no move (stays nvp; cards up or not) | |
Observation (not a fail): the iPad «Về phòng» plaque is shown while she has no room yet; it does nothing (stays at Nội vụ phủ). Cards cover it in real play. Foreman may hide it later.
One psync-header iPad run on 6fe44780 printed 1 B34 FAIL (row cut at 200 chars by my grep, field unknown); NOT reproduced in 4 full re-runs + 24-life loop + 2 runs on 816ab3e0 → logged as an unexplained rare flake, risk low.

### B12 / B63 — still PASS on the merge (psync-header ALL PASS on 816ab3e0; STATIC all zero; hdr-kiep 11 × pass:true).

### Regressions (merge vs LIVE, same harness)
hdr-kiep, maid-ladder-6 (11/11), newgame-ui: PASS both. selx-flow FAIL rows identical to LIVE. selx-days: the 4 FAIL rows identical to LIVE. selx-map: same `TypeError … 'click'` crash on LIVE and branch (pre-existing).

### qcard-reload-scan (F c3 asked: tool crash on LIVE?)
NOT a crash: it is slow (~5 min per life × 12 lives with defaults) and was cut by outer timeouts. Run that concludes: `qcard-reload-scan.js index.html fold,ipadAir 1 36` (8 lives each side):
LIVE e3831aa9 `QCARD-SCAN LOST 20 · kinds 2` (Sáng nay 18, Tin đồn trong cung 2) · merge `QCARD-SCAN LOST 16 · kinds 2` (same 2 kinds). No new kind; both kinds are LIVE faults, not this unit.

### Quickcheck (alone)
6fe44780: `QUICKCHECK FAIL · CORE GATES FAIL · G4 96-noise-hygiene` — the only new-text item is `j52.js:55 data-why="thiếu Phúc duyên (cần §, có §)"`; the SAME text-hygiene --static FAIL 1 is on LIVE 98fc3b0d (j52 + text-hygiene-known.json identical to LIVE; branch does not touch j52). Perf ceilings (day longTasks200 > 72) are exceeded by the LIVE build itself in the same run (live 109–126). → no quickcheck item caused by this unit.
816ab3e0: see the line appended below when it ends.

### UI-tour (new review rule, MAIN 22:05Z)
dev/test/ui-tour-states/cap.js (from review/ui-tour-states-0112) fold + ipad, sections cnv,tabs: 46 / 58 shots, 0 page errors; header on a filled consort life reads the clock normally both sizes (tabs-001). The tool's «cnv» section takes no shots (it clears the selection cards), so the touched cung nữ frames (pre-selection Nội vụ phủ stage + header, selection-day top bar) are my own real-art shots (rv3-nvp/card-755/1180). Touched frames are the top bar and the stage of a place: no card / act-button / list layout changed. Shots outside git (scratchpad).
816ab3e0 (FF of LIVE 918e1419), alone, 3510 s: `QUICKCHECK FAIL · CORE GATES FAIL · G4 96-noise-hygiene` — again only the LIVE j52.js:55 text-hygiene item (static: «new (not frozen) 1», identical on LIVE). Perf line: `render 640/601 ms, tab 1080/947, buổi 5842/5692, tasks>200ms 143/118` + absolute ceilings (day longTasks200 > 72, longTaskMaxMs 9549 > 5000) that the LIVE build also exceeds in the same runs. Perf new/live across my 3 runs: tasks>200ms 107/109, 142/126, 143/118 — noisy box, no gate on the ratio fired; the unit adds only O(1) work per render (hudClock, srvPendPlace) and a renderHUD per selection beat (selection days only, not the measured palace day). Flagged for the foreman, not counted as a fail.
**VERDICT: PASS — review/f-psync-rv 816ab3e0, FF of LIVE 918e1419.**

## REVIEW 12/02 — review/f-psync-2 c35ef35e (F-PSYNC-2: no «Về phòng» while unplaced) — FAIL (1 item, family)
Order: F c5 (session_01UV1SziczcU5ExAMSnxjCuk). START_CTX of this seat ≈ 4 %; now ≈ 33 % (rollover at 44 %).
Tested on a local merge c35ef35e onto review/f-psync-rv2 3d6cfd34 (built-only conflict, rebuilt; FF of LIVE ba9c62c8). Not pushed (FAIL).

### What the branch does — PASS
| Check | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| unplaced (cards up / no cards): homeWay()=null, #k3room hidden, no visible «Về phòng» button anywhere, Dư đồ [data-go=home] 0 | yes | yes |
| k3RoomTap() + homeGo() while unplaced: S.place stays nvp | yes | yes |
| OLD mid-selection save made on LIVE main, loaded on the merge: unplaced, no «Về phòng», place nvp | yes | yes |
| consort life away (nvp): homeWay «Về phòng · 2 khắc» unchanged | yes | yes |
| psync-header.js on the merge | ALL PASS (STATIC 0, new F-PSYNC-2 rows ok both sizes) | |
Law 9: no new part (one gate + hidden flag). Every caller scanned (homeGo / homeWay / k3Home / «Về phòng» / data-go="home" in dev/build/j*.js): jk3 #k3room + k3RoomTap, jplrule homeGo, jstagehere chipGo + stay notice (read homeWay → off), j27 map focus (reads the DOM spot, none), jpm kpmArrive → k3Home (page switch only, no walk), jk3 KIT_SAMPLES §75 (kit sample page, not play). CHANGE.txt: a blank line now sits between two entries (only line 1 is read by buildinfo.py — harmless nit).

### FAIL — the same dead «Về phòng» on PLACED cung nữ (law 3 + law 11 «every Về phòng entry point»)
jplrule homeWay() returns null for every servant / Kính sự life by design («null = no walk at all (lãnh cung, servant / Kính sự modes)»), but jk3 k3Shell shows #k3room whenever alive (only the new homeUnplaced gate hides it). So a PLACED cung nữ standing anywhere but her room sees «Về phòng»; k3RoomTap → homeWay null → k3Home() (page flag only) → she does not move.
Proof (iPad 1180x820, probe vp3: cnv life, selection done, place set to nvp): `#k3room` visible, label «Về phòng»; click → S.place stays «nvp». IDENTICAL on LIVE (main worktree, same probe) → pre-existing, same family as the owner's shot (plaque + dead tap).
Fix asked (one rule, foreman picks the meaning):
 (a) give the servant life a real way home in homeWay (her palace = srvMisHome / «home», same walk + spill rule as consorts), or
 (b) hide #k3room (and every homeWay reader) whenever homeWay() is null AND she is away (generalise homeUnplaced to «no way home»).
 Check the Kính sự / kc home-road life (mode «kc») the same way. psync-header (or a home-way test) must cover placed-away for srv (+kc) on both sizes.

## RE-REVIEW 12/02 — review/f-psync-2 07730463 (r2: one gate homeNoWay) — FAIL (1 small item)
FF of LIVE (merge-base check true). psync-header.js on the branch: ALL PASS, 24 ok (STATIC 0).
Gate check (probe vp4/vp6, Fold 755x1000 one-page view + iPad 1180x820; placed cung nữ at Nội vụ phủ = no way home; consort control):
| Case | #k3room | tap result |
|---|---|---|
| iPad, placed cnv away, room page or any tab | hidden | — |
| Fold, placed cnv away, on her room/place page | hidden | — |
| Fold, placed cnv away, tab Hậu cung (staff) / Ân oán (rv) | shown «Về phòng» (no «· N khắc») | panel hides, place page (stage) back = real navigation ✔ (F's condition met) |
| **Fold, placed cnv away, tab Dư đồ (go)** | **shown «Về phòng»** | **panel (map) stays, stage stays hidden, tab stays «go»: only the plaque vanishes = nothing visible happens ✘** |
| Fold, consort at home, tab Dư đồ | hidden (LIVE rule) | — |
| unplaced cnv (both sizes) | hidden always | — |
FAIL (law 3, F c5's own condition «FAIL it if it … does nothing»): on the Dư đồ tab k3Home() does not bring the room page back (map tab keeps the panel), so the no-way plaque there is a dead button. Fix: show the no-way plaque only where k3Home really changes the screen — exclude the map tab (same as the consort-at-home rule), or make k3Home leave the map tab; add Fold «placed-away + Dư đồ tab → plaque hidden or tap shows the stage» to psync-header.
UI-tour (touched frame = top bar plaque) deferred to the PASS round. Context of this seat ≈ 36 % (rollover 44 %).

## RE-REVIEW r3 12/02 — review/f-psync-2 e15d8968 — PASS → review/f-psync-2-rv 38b95ec6 (FF of LIVE fd1d6205)
Order F c6. Merge of e15d8968 onto LIVE fd1d6205 (built-only conflict index.html/sw.js, rebuilt); diff vs LIVE = jk3, jplrule, CHANGE.txt, psync-header.js (+ built files) — the F-PSYNC core is already on LIVE.
psync-header.js on the merge: ALL PASS, 25 ok (incl. Fold placed-away + Dư đồ).
Whole group (law 11), probe vp7: every tab of #tabs (act, go, court, rv, men, staff, rel, fac, kid, kvo, kin, hon, qt, inv, art, story, q72, log) × lives, Fold 755x1000 + iPad 1180x820, rule «plaque shown ⇒ tap visibly changes the screen» and «no-way label has no khắc cost»: **0 violations**.
| Life | Fold | iPad |
|---|---|---|
| placed cung nữ away (nvp, no way home) | room page: hidden · Dư đồ: hidden · every other tab: shown «Về phòng» → tap brings the place page back | hidden everywhere |
| lãnh cung (S.out) | hidden everywhere | hidden everywhere |
| kc home road (iPad run was a real kc life, isKc) | — (Fold run did not land in kc: not counted) | hidden everywhere, homeNoWay true |
| consort away (vuon) | probe shows hidden everywhere — IDENTICAL on LIVE fd1d6205 (same probe on a LIVE worktree) → probe-state artifact, not this unit | same |
| unplaced cung nữ | hidden always (psync-header) | same |
Other readers of homeWay (jstagehere chip / stay notice, Dư đồ home spot) drop out on null (checked in round 1, unchanged).
UI-tour (cap.js tabs, real art): Fold 53 / iPad 56 shots, 0 page errors; consort header plaque unchanged from LIVE (Fold small room mark on tab pages, iPad «Về phòng · <palace>» plaque). Shots outside git.
Laws 3 / 9 / 11 OK (one gate homeNoWay; kit parts only). No quickcheck re-run by me (worker: stage2 PASS); the unit is 2 small JS lines + test.
**VERDICT: PASS — review/f-psync-2-rv 38b95ec6, FF of LIVE fd1d6205.**

## HANDOVER (F-RV9 seat closes; context ≈ 40 %, rollover line 44 %)
Done: F-PSYNC reviewed to PASS (landed on LIVE); F-PSYNC-2 r3 PASS above. Nothing open on this seat. Notes for a successor: (1) qcard-reload-scan is slow, not broken — run `index.html fold,ipadAir 1 36` with a ≥ 60 min timeout; (2) quickcheck on this box fails only on LIVE items (j52 text-hygiene, perf ceilings) — compare with LIVE before blaming a branch; (3) probes that loop start() leave the Luân hồi roulette layer on top: set NLP=null and remove .kroul before screenshots / clicks. Scratch probes (not in git): b34*, rv3probe, vp2–vp7 in the seat's scratchpad.
