RV-E2-49 = session_01DgYSWpg4LTUEHvDV9LqtKB, depth 6, START_CTX ~3 % (get_session read 0; own estimate). Reviewer of FOREMAN E2 (c5 → c6 session_01DgYSWp2GyiPTCZaNqAFLkQ).
# REVIEW RV-E2-49 — review/e2-home-guest 660ef247 (r4, author E2-HOME-GUEST-4 session_01DgYSWkvh3yvLoBaoULm94m) — 4th round, runtime probes

PRIORITY #1 CHECK: OD HOME-GUEST row (TASKS_OPEN OWNER SPLIT E/E2) + RV-E2-28 / RV-E2-34 / RV-E2-42 FAIL reports (read in full) + author report «r4 fix» | main LIVE 482f9c25 at start (now 4bc3de03): j95b j95bPresent → j95bPut + j95bPlaceCard (E95B «at» table / P95B / lexicon), j95c next-binds, jptime invite (rows «home» → gate), jagent / jagday ag_* rows (pl home, t me) + agSeekCard, **jplrule agScene / plArrFix (retitles «Có người tìm đến» → «Người bên cạnh» at birth when plWith(v))**, jevc evcKind, jspread sp13Movable, j68 EVHOLD, jevc EVCW | review/*: e2-home-guest 660ef247 (this), e2-ht-seeks-rv3-e2 8cbca7db (shared tea block) | claims: E2-HOME-GUEST-4 (author), RV-E2-42 FAIL, this seat.
KIT CHECK: reuses the Q event card (kit act cards + Tốn plaque + odds chip), the visitors' own kit cards (j24 / jgreet / jagent / e68), kitNotice chip. No new CSS / frame / chip in the diff (dev/kit/KIT_CHECKLIST.md: no line touched beyond reused parts). kit-std-scan ran inside quickcheck hook 96 (gate list below).
Review size: BIG. Rv branch: **review/e2-home-guest-rv4-e2 80c673fc** = 660ef247 + LIVE 482f9c25 (merge 6e771414) + my 2 probe files in dev/test (conflicts index.html / sw.js only, site rebuilt), FF-able from 482f9c25 (LIVE is now 4bc3de03: the fixer merges LIVE again).

## VERDICT: FAIL (1 blocking + 1 blocking-family + robot)

RV-E2-42 item 2 (shown tea = spent tea) is fixed at runtime on both devices; the e68 «at home» binds are one card (48/48 clean); RV-E2-34 1–6 hold; button-crawl LIVE vs branch is clean. But «one visit = one card» still breaks on a road that is NOT on HG_ROADS, and my own long runs find a second family of double «Có khách tới thăm» cards.

1. **BLOCKING — RULING (1) «announced ONCE» + law 11 (source list incomplete): a jagent deed visit at her palace gives TWO cards — «Người bên cạnh» + «Có khách tới thăm» for the same visitor; on LIVE it is one card.**
   Road: jagent ag_* row (pl home, t me) → the gate (hgScan line 181) calls `agWatch()` → jagent `agScene` builds «Có người tìm đến» → **jplrule's agScene wrap retitles it «Người bên cạnh» at birth** because `plWith(v)` is true (the stage from the j95sync just before the gate still shows her) → `hgRoads` road "visit" needs evcKind «visit» (title Có người đến / Có người tìm đến) and the tag is only taken in hgDedupe, AFTER the retitle → `hgQHas(v)` misses it → the gate holds her at the door and pushes «Có khách tới thăm». jplrule `plArrFix` (every showModal) retitles the same way for any «Có người đến / Có người tìm đến» card whose person is already beside her.
   Runtime (my repro `agrepro.js`: a real S.ag.pend entry + record row «home, ag_talk, me», then j95sync → showModal): **branch Fold 6/6 and iPad 6/6 → Q = [«Người bên cạnh» (her portrait), «Có khách tới thăm» (__hg)], st door**; **LIVE 482f9c25: 6/6 one card** («Người bên cạnh»). Long runs saw the same in play: busy Fold 202 «Lôi Hàm Yên 12-3: Người bên cạnh + Có khách tới thăm», «Cố Tử Tô 23-0» ; busy Fold 101 «Trình Thải Vân 25-1».
   The author's natural counter cannot see it: it lists «Người bên cạnh» under «other portrait cards (not visits, not counted)» (my run of home-guest.js: Fold 8, iPad 48 such cards, «Người bên cạnh» named in both).
   FIX: tag the card BEFORE any retitle (the visit road must also read jplrule's own marks: `m.plDup`, PR dupSeek — or a portrait card born from agScene / AP_MK / gmCard while she is at her palace), or have the gate tag the card it gets from its own `agWatch()` call; add «Người bên cạnh» (plDup) to HG_ROADS with a row in the source table (law 11). Robot: count «Người bên cạnh» cards; add the agrepro case (pend + row → ONE card).

2. **BLOCKING (same family, ruling (1) + law 6b): a «Có khách tới thăm» card is drawn while S.hg holds no state for that visitor (st undefined) and her record row puts her elsewhere; it leaves the queue unanswered and the gate later makes a fresh card for her in the same buổi → two cards for one visit (sometimes the first one announces a visitor who is asleep in her own palace / in the garden).**
   My own probe (`probe.js`: seeded Math.random, real rendered taps, **independent double counter** = per buổi + consort: the __hg card, any card during whose draw or tap J95B.bind got a new «home» entry for her, any visit-titled card with her portrait while her row says home; traced with hgCard / hgTakeWaiting / hgOwnWrap / chooseM / closeModal / hgOwnDone hooks):
   | run (320 steps each) | draws | hg cards | double | of which «hg + hg» | notes |
   |---|---|---|---|---|---|
   | natural Fold 101 / 202 / 303 | 160 / 149 / 140 | 21 / 17 / 31 | 0 / 0 / 0 | – | 0 page errors |
   | natural iPad 404 | 173 | 24 | **1** | 1 (Tần Chi Nhi 18-0: hg#20 drawn st undefined, then hg#21 made + answered) | |
   | natural iPad 404, player-faithful (never advances with a card queued) | 159 | 16 | **1** | hg#2 drawn while Liêu Thanh Uyển's row = «vuon, walk», then e68gossipTea seats her → 2nd card | |
   | natural iPad 404, player-faithful, 3rd run | – | – | 0 | – | |
   | busy Fold 101 / 202 / 303 (new visitor every 5 steps, queen every 20, tea added, E95B home event every 17) | 286 / 258 / 253 | 91 / 107 / 84 | **4 / 5 / 3** | 2 / 4 / 3 | rest = item 1 |
   | busy iPad 404 | 259 | 95 | **1** | 1 | |
   | busy Fold 202 player-faithful (3 reruns) | ~250 | ~95 | **6 / 7 / 8** | 5 / 6 / 6 | traces below |
   Typical traces (key = week-buổi | visitor): «13-0|1: MAKE hg#48 (kh3) · DRAW hg#47 st door (kh0) · DRAW hg#48 · ANSWER hg#48» (hg#47 never answered, never closed); «7-1|9: DRAW hg#23 st undefined, row r4 ag_cx3:dance · MAKE hg#26 (kh3) · DRAW · ANSWER hg#26»; «0-3|1: DRAW hg#1 st undefined, row «kn, sleep, ở cung mình» · MAKE hg#2 · ANSWER hg#2». The first card does not leave Q through Q.splice / Q.shift (my stack trace on both caught nothing) — Q is filtered / rebuilt elsewhere, and S.hg loses her state while her card is still queued. Root cause NOT pinned by me; candidates: the card made at kh3 / during the buổi roll (S.hg keyed by j95key, card not), a Q rebuild (kitQClean / jdayq / save restore) that drops or copies the hg card, the gate's newcomer path (line 183) never looking for a queued __hg card of hers (only the «door» path does).
   FIX: key every hg card to the visit (`m.__hgKey = j95key()`, kh); before every draw drop an hg card whose key / visitor row no longer says «at her door» (and never draw one for a visitor whose row is elsewhere); the gate re-adopts a queued / held hg card of hers in ALL paths (newcomer too), never makes a 2nd; find what removes the first card unanswered. Robot: a ≥4×320 busy + natural run with a counter that does NOT rely on hgCardOf and counts «Người bên cạnh»; report 0.

R. **Robot (part of FIX):** (a) the natural counter excludes «Người bên cạnh» (item 1); (b) shots fold/ipad-6 «e68 received» show a person panel left open from the host-tea step covering the stage — no received guest, no chip on screen (iPad); ipad-5 «e68 card» shows a blank portrait column. Shots must show what the line claims (close the panel first, wait for the portrait).

## RV-E2-42 ITEMS — RUNTIME (my probes, Fold 755x1000 + iPad 1180x820)
| # | item | result |
|---|---|---|
| 1 | e68 binds = one card | **FIXED for the E95B road**: all 11 consort «at home» rows (gossipTea, embroidery, proudVisit, kindVisit, slyVisit, newGirlAdvice, autumnMoon, clanFather, borrowDress, doubtVisit, lotusSeason), each in a fresh buổi, 3 reps × 2 devices: 48 event cards, **0 visitors with >1 card**, bound visitors received / on stage + chip, 0 page errors. **Hole on the jagent road → item 1.** |
| 1b | own card closed unanswered = received | code + traces: OWNDONE «in» on close; one card (OK). |
| 1c | jspread never moves her card | sp13Movable wrap in place; my doubles are not jspread moves (SP13.L held no hg card at any step) — item 2 is another road. |
| 2 | hg set rebuilt at every draw, shown tea = spent | **FIXED.** tea2 probe both devices: A (1 QS + 1 LT): card 1 «Tốn 1 hộp Trà Quân Sơn» → QS 1→0; card 2 RENDERED «Tốn 1 gói Trà Long Tĩnh» → LT 1→0. B (1 LT): card 2 «Vừa · Tiếp chuyện · Tốn không» → nothing spent. D (2 LT): LT 2→1→0. C (empty chest when queued, 1 LT added before the draw): card 1 face names Long Tĩnh, card 2 «Tiếp chuyện». E (tea taken out after the draw): the next draw rebuilds to «Tiếp chuyện», honest line. Long runs: **every tapped «Mời trà» spent exactly the tea its face named — 0 mismatches over ~120 tea taps** (8 runs). |
| R | robot not vacuous, shots render | own cards 11 / 14 forced+wrapped (not vacuous for e68 / j24 / jagent «Có người tìm đến»); vacuous for «Người bên cạnh» → R (a); shots render with pictures but 5/6 do not show their claim → R (b). |

## RV-E2-34 1–6 + MUST-VISITS + LAWS
- RV-E2-34 1–6: author robot home-guest.js r4 on rv4 6e771414: **PASS 80 ok** Fold + iPad (own cards → one card, refusal = gone, queen no free refusal, two guests one tea, stacked chest 4, she-as-queen at a hating host, dò la printed = applied), 0 page errors.
- Must-visits both ways: long runs drew 3 + 3 + 2 + 2 queen cards at her palace: **free refusal 0** (Vừa · Nặng only, «Không thể cáo bệnh từ chối: Hoàng hậu là chủ lục cung.»). Code: j21 visitPal (`hgMustOf(S)`), jagday agShNpc (NPC Hoàng hậu / order) — present, same helper.
- Law 1: host pours her own tea (robot step 11), must-visit two-way (above). Law 2: one flat set ≤3 (must-visit: 2). Law 3: Vừa face = tap (item 2 above); thiện cảm printed = applied (robot). Law 4: BAL.hg / BAL.stip.teaHost only. Law 6: tea used up + named; **6b broken by item 2 (a card announces a visitor who is elsewhere)**. Law 7: odds words only. Law 9: kit only — looked: Fold 2nd-guest card (three kit act cards, «Tốn 1 gói trà Long Tĩnh trong rương», «Có cơ» chip on Nặng, nothing cut), Fold + iPad «Đang có khách: … (cùng 2 người hầu)» chip at the top, readable without swiping. **Law 11: item 1** (a road missing from the source list).
- Tea helper: jhguest.js **lines 123–131** (not 122–130 as the author wrote — line 122 is hgPv) are **byte-identical** to review/e2-ht-seeks-rv3-e2 8cbca7db jhguest.js lines 5–13 (md5 8ece8f4f… both). Land order unchanged: HT-SEEKS first, HOME-GUEST's jhguest.js wins.
- Stale render note (not this unit): in both builds a game showModal call often leaves the modal showing a card ≠ Q[0] for a moment (my counter: branch 89 / LIVE 73 per 80 steps); at every real tap rendered == Q[0] (0 mismatches) — not counted.

## BUTTON-CRAWL — LIVE vs branch, equal load (each round runs both at the same time, --fast, http)
| round | branch 6e771414 | LIVE 482f9c25 |
|---|---|---|
| 1 | PASS 107 · FAIL 0 (dead 0) · 615 s | PASS 107 · FAIL 0 (dead 0) · 529 s |
| 2 | PASS 107 · FAIL 0 (dead 0) · 797 s | PASS 108 · FAIL 0 (dead 0) · 800 s |
| 3 | PASS 107 · FAIL 0 (dead 0) · 838 s | PASS 107 · FAIL 0 (dead 0) · 805 s |
0 dead buttons, 0 crawler crashes on either side (selx 25 taps each run, so the Dưỡng Tú viện selection was walked). Inside quickcheck: hook 90 done in 572 s, PASS. The «Dưỡng Tú viện» dead button did not show in my 6 runs; FOREMAN E2 c5 reports RV-E2-46 saw it on LIVE ×2 → LIVE's, not this unit.

## QUICKCHECK (6e771414 vs LIVE 482f9c25, --runs 5, 2849 s)
perf + old save **PASS**: open 2385 ms · old save from LIVE loads + plays a buổi · median of 5 new/live: render 219/235 ms, tab 387/420 ms, buổi 1416/1482 ms, tasks>200 ms 20/20. CORE GATES: one hook FAIL — **G4 50-coop-one-world** («merge differs from the host», seed 7 under gate load). Re-run ALONE, A/B on the same box: **branch PASS ×2 (seeds 7, 3), LIVE PASS ×2** → gate-time load flake; jhguest is off in co-op (j95on). Not counted. All other hooks passed. (dev/test/rt-serve-build.sh line 23 patched locally to `--depth=30` per FOREMAN E2 c6 disk order; not committed; .git 920 MB after.)

## FOR THE FIXER (base review/e2-home-guest-rv4-e2 80c673fc; merge LIVE 4bc3de03 first)
Fix 1 (jplrule «Người bên cạnh» road on HG_ROADS + source table; tag before the retitle) and 2 (an hg card never outlives its visit: keyed, re-adopted in every gate path, dropped when her row is elsewhere; find who removes it unanswered). Re-run: agrepro (6/6 → one card), home-guest.js (counter counts «Người bên cạnh»), a ≥4×320 busy + natural run with an independent counter (my probes are on the rv4 branch: dev/test/home-guest-rv49-probe.js «nat|busy|e68|tea2» and dev/test/home-guest-rv49-agrepro.js), charge-smoke, punish-wit, cover, quickcheck --runs 5.
Shots (scratch only, deleted with the verdict): fold/ipad-1…6 from home-guest.js SHOT run.

## r5 fix (E2-HOME-GUEST-5)
E2-HOME-GUEST-5 = session_01DgYSWp9FRwtkdKi5u4ZajJ, depth 7, START_CTX ~4 %. Fixer r5 for RV-E2-49 FAIL 1–2 (FOREMAN E2 c6 → c7/c8 → standby root session_01DgYSWpT1GTKx722DqbNmqB).

PRIORITY #1 CHECK: OD HOME-GUEST rows (TASKS_OPEN OWNER SPLIT E/E2) + reports e2-home-guest*.md r1–r4 (this family failed r3 + r4) | main LIVE 4bc3de03 → cda4109c (jagent agWatch/agScene, jplrule plWith/plArrFix, j95b j95bPlaceCard, jdayq DQ.park, jspread SP13.vo, jevc EVCW, j68 EVHOLD) | review/* e2-home-guest 660ef247 (r4), e2-home-guest-rv4-e2 80c673fc (base), e2-ht-seeks-rv3-e2 8cbca7db (tea block, untouched) | claims RV-E2-49 FAIL → this seat.
KIT CHECK: reuses the Q event card (kit act cards + Tốn plaque + odds chip), the visitors' own kit cards, the kit notice box (kitNotice / kitNoticeOpen). No new CSS / frame / chip / button (diff: jhguest.js logic + tests only). One new player line (VANPHONG, cổ trang, no %): «X đứng chờ ngoài cửa hồi lâu không thấy truyền vào, đành quay về cung mình.»

Branch **review/e2-home-guest 6cd685db** = rv4 base 80c673fc + LIVE 4bc3de03 (merge 8b50d15b) + fix commits + LIVE cda4109c (merge 6cd685db; conflicts = assemble list / built files only; site rebuilt). FF-able from LIVE cda4109c.

### Root cause of (2) — traced (stack-tagged MAKE + trace per buổi|visitor, probe on r4 merged with LIVE)
1. **The gate re-announced a visit whose card had left the queue unanswered.** r4 hgScan: st «own» + her card no longer in Q → `delete z.st` → «the gate below tells her again»; st «door» + no hg card in Q → «a card lost from the queue is told again». Trace (r4, busy Fold 202): `4-3|9 kh2 WRAP own «Có người đến» e68kindVisit · DRAW (retitled «Người bên cạnh») · [no OWNDONE] · kh2 MAKE hg#16 stk hgScan<j95sync<chooseM` → 2 cards. Deterministic repro = gate test case **B2** (her own card up while her row says home, taken out of Q unanswered by another road): **r4 2 cards ×6, r5 1**.
2. **Cards held / copied outside Q**: jevc day cap (evcHoldable → EVCW) and j68 (evOptional → EVHOLD) took her claimed card; jdayq's tap park (DQ.park = Q.slice(); Q.length = 0 — not splice/shift, why the reviewer's hooks saw nothing) puts back what is «missing» on unpark. Meanwhile the gate saw no card in Q.
3. **Cards outliving their buổi**: endTurn sets S.buoi before `used` resets and j95sync runs in between (trace `MAKE hg#14 key 4-0 used 2 …<endTurn`), S.hg resets on the new key while the card stays → drawn with st undefined, beside a fresh card. An own card answered after the turn seated her in the next buổi (the «unannounced» family).
4. **Counter artifact (not a card)**: jspread makes `#modal.hidden` READ false during a buổi change (SP13.vo, «a JS-only view … nothing painted»; computed display none). The RV-E2-49 probe read `M.hidden`, so the card answered at the end of buổi N counted as «drawn» again in N+1 (my dbg: `hidden false · attr hidden true · css display none`). Probe + robot now read the hidden ATTRIBUTE (painted only).

### Fix — ONE CHOKEPOINT (FOREMAN E2 direction: stop patching road lists)
- `hgReg(v,m,k)` (jhguest) is the only door a visit card passes, keyed **visitor + buổi** (S.hg.vc saved with the buổi state + HG.cm runtime card object): at the hg card's BIRTH (the gate is the only place it is born) and at every draw (hgDedupe runs before EVERY showModal, outermost) and gate check (hgOwnWrap) for every other road's card (j24, jgreet, jagent/jplrule «Người bên cạnh», j95b binds, any future road reaching the visit/bind marks). First card claims the buổi; a later card for the same visitor is **withdrawn** (hgDrop: Q, DQ.park, SP13.L, EVHOLD, EVCW, screen) — except her own card replacing an hg card she has not seen yet.
- **Visit state lives with the card**: hg card carries its buổi (`__hgKey`, checked ALWAYS — also while the gate is busy/off at the turn); answered/withdrawn/old-buổi hg card never drawn nor left painted; the gate never tells a visit twice — claimed card gone unanswered = visit over (own card seen → received; hg card → she gives up at the door, one log line); answered card leaves every hold (hgOut) and the tap park never puts it back (dqUnpark wrap); a claimed card held elsewhere is pulled back (hgPull); no hold takes a claimed card (sp13Movable / evcHoldable / evOptional); an own card is claimed for THIS buổi and answered after the turn does not seat her in the next.
- Item (1): «Người bên cạnh» / plDup on the visit road + source-table row (law 11); jagent agScene's card tagged at its BIRTH (wrap reads the call, not the title).
- Kept r4 PASS parts: tea face = spent (tea block lines untouched), e68 binds one card, RV-E2-34 1–6 (robot), queen free refusal 0, button-crawl (below).

### PROOF (old r4 = 8b50d15b build = r4 + LIVE 4bc3de03, same box, same probes)
| check | r4 | r5 |
|---|---|---|
| (1) agrepro (reviewer) Fold / iPad | 6/6 · 6/6 two cards | **6/6 · 6/6 one card** («Người bên cạnh») |
| gate test home-guest-r5-gate.js (A agent road, B, B2, C, C2, D tap park, E; ×3 × Fold+iPad) | **FAIL 12** (A ×6, B2 ×6) | **PASS** (one flaky run under 4-way CPU load, re-run PASS) |
| (2) busy 320-step runs, independent counter (painted cards), r5 final build: Fold 101 / 303 / 202 player-faithful, iPad 101 / 404 | – | **0 / 0 / 0 · 0 / 0 doubles** (+ 7 busy runs on build 62e486a5: 0 doubles each) |
| (2) same probe, r4 (same box, same day): busy Fold 101 / 303, iPad 404 / 101 | **0 / 0 / 1 / 1 doubles** (hg + «Tin triều đình» bound, same buổi) | (above) |
| natural 320-step runs r5: Fold 101 / iPad 202 | – | **0 / 0 doubles**, 0 page errors |
| queen free refusal (all runs) | 0 | **0** |
| tea shown = spent (all r5 runs) | – | **0 mismatches** over ~250 «Mời trà» taps (1 hit was another card «Mời trà bánh trước khi kiểm», not this unit) |
| «unannounced» (portrait on her stage, no card counted this buổi) | 2–7 per busy run | 0–8 per run — same family on both builds (guests seated across the buổi turn), r5 last fix (own card claimed for its buổi) brings the final runs to 0–3; robot natural 0 |
Honest note: the RV-E2-49 r4 numbers (4/5/3 doubles) were partly the counter artifact (root cause 4); with the painted-only counter r4 still shows real doubles (iPad 404, 101) and the deterministic ones (gate test A, B2).

Robot home-guest.js (r5 final build): **PASS 81 ok** both devices (natural 200 steps: double 0, unannounced 0; counter counts «Người bên cạnh», painted cards only). 0 page errors.
Shots (scratch /home/user/wt/hg5-shots, looked at, not committed): fold/ipad-1 hg card (three kit act cards, Nhẹ/Vừa/Nặng, odds chip); -3 retinue: notice box open «Đang có khách trong phòng: Quý phi … (cùng 1 người hầu), một vị cung nữ …»; -6 e68 received: notice box names the bound guest; -5 e68 card with portrait. R (b) fixed: person panel closed, pictures waited for, the guest line shown (kit notice box opened).
Note (not this unit, same on r4): j24 «Có người đến» (apSorry) is not consumed by ONE real tap (zz-tap probe: r4 and r5 identical) — the robot counts it many times on Fold; visible more now because visit cards are no longer parked by the jevc day cap.

### QUICKCHECK (6cd685db vs LIVE cda4109c, --runs 3, alone)
perf + old save **PASS**: open 1930 ms · old save from LIVE loads + plays a buổi · median of 3 new/live: render 231/237 ms, tab 355/348 ms, buổi 1323/1603 ms, tasks>200 ms 21/23.
CORE GATES: (a) hook 90-button-crawl killed at its 600 s hook budget (rc 143) — re-run ALONE, branch and LIVE side by side at the same time: **branch PASS 107 · FAIL 0 (dead 0) · 559 s · LIVE PASS 105 · FAIL 0 · 561 s** (gate PASS both) — a time-budget flake under gate load; (b) hook 92b-look-family FAIL 1 = known LIVE flake (FOREMAN list), jhguest touches no look code. All other hooks passed.

### Files
dev/build/jhguest.js (r5 §12–14 header + chokepoint), dev/test/home-guest-r5-gate.js (new), dev/test/home-guest.js (counter + shots), dev/test/home-guest-rv49-probe.js (painted-only counter, face wait shortened with pictures off). rt-serve-build.sh: LIVE cda4109c already bounded the fetch (no local patch left).

### RV READY
review/e2-home-guest **6cd685db** (FF from LIVE cda4109c). Reviewer probes: dev/test/home-guest-r5-gate.js (FAIL on r4 = 8b50d15b build, PASS here), home-guest-rv49-agrepro.js, home-guest-rv49-probe.js «busy|nat» (counts painted cards), home-guest.js robot (SHOT dir for shots).
