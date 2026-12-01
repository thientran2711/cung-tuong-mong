# D-CHAIN-3 — fix RV-D-5 FAIL on review/d-chain-r2 (Foreman D; worker session_01964izGC2teijU4or6EyXL8) — PARTIAL, ROLLED OVER

PRIORITY #1 CHECK: OD 30/11 ~08:05Z (law 2 NO MULTI-STEP CHAINS) + OD L2732/L2733 (one button many real results) + law 3 | main b8f2bd02 LIVE (j70c.js ladder70 :37) | review/d-chain-r2 5ac8c29f (base) | reports d-chain-r2-rvd.md (RV-D-5 FAIL), d-chain-r2.md | claims D-CHAIN-2 → D-CHAIN-3.
KIT CHECK: no new kit part, no CSS. Data fed to the existing kit option card / result card only. One KIT REQUEST below (K-HINT-ROAD).
START_CTX ≈ 3 %; rolled over at ~58 % (ceiling 60 %).

Branch **review/d-chain-r2 85fe305a** (= 5ac8c29f + 1 commit, FF). Files: dev/build/j70.js · dev/build/jcover.js · dev/build/jts.js · index.html (rebuilt offline; assets.py 403) · dev/test/d-chain-plot-scan.js (new).
NOT yet done: LIVE b8f2bd02 merge, d-chain.js real-tap case, gates (see HANDOVER).

## 1. Root causes found (code, with proof)
| # | fault | where | proof |
|---|---|---|---|
| a | face text / odds from ladder roll 1, price + go from ladder roll 2 (mkP j70start re-rolls), matched by tier | j70.js j70Pick0 | probe: face «pha độc vào chung sâm…», plot started «Thêm vị lạ vào thuốc ngậm trị ho» |
| b | every draw re-rolls (ladder70 Math.random), J70PC kept only the last hidden read | j70Pick(v,k) without cache on the face | doorCardAll vs actLineRaw 2 s apart: two different routes |
| c | harm Đức −2 charged, never on the face | jtruth newPlot70 → deedAdd «plot» → jcover deedAdd hook → ducAdd(BAL.charge.cover.duc[covTier]) | Đức setter stack trace |
| d | «tốn: …, không» | fmt joins with « · » (ends the «tốn:» label) / empty fmt | raw line |
| e | Kèm road words lost on the face | door card face = kit HINT (jdoor doorHint → kitHint, cut = 2 «nhưng» pieces; jk2b kitHintPhrase reads a no-number piece containing thuốc / bệnh / ốm / Thái y as «Thân thể −» at hint level 0) | probe: «Kèm: Thân thể −, chờ ngày hội đông người» |
| f | «Bắt đầu bày mưu» card: «chỉ khi người ấy nhận» + «Đã tốn Bạc −40» | (a) + card printed fx, not what was paid | RV-D-5 iPad |
| g | `spend(2)` typed khắc in the route card go (law 4) while the act row's need shows harmK(v,k) | j70.js PEND.j70start card | code |

## 2. What changed (85fe305a)
- **ONE pick per draw** (j70.js): PEND.j70start cards keep their own ladder entry `c.j70x`, odds `c.o1`, khắc `c.kh`; j70Pick0 reads ONLY those cards (no 2nd ladder). The pick is frozen in J70PC per (her, target, act, sig = tuần · Bạc · Sức · Đức · own plots · free slot) and served to every reader (face: door rows, Phi tần card, pop-up, sgCan; tap: j70Auto). The pick ignores an open card in the queue (j70WantsP), so a face drawn under the door card = the pick the tap runs. j70Auto deletes the entry after the tap.
- **Face Tốn** = route price (card fx, or the Bạc a target's servant takes at once) + harm Đức (`covDucOf("plot")`, new ONE reader in jcover.js next to the hook, law 4); pieces joined «, ». A Bạc paid only when the deed lands (payW: win / bribe / block) = red Thành piece → kit Tốn «Bạc N (khi thành)» (KA_PAY_WIN).
- **Face Kèm** = 2 pieces (the 2 the kit hint keeps), no «, »/«; » inside: «Bày mưu <route>: chuẩn bị N tuần chờ <thời cơ> [– người ấy không nhận thì không mất bạc]» · «ra tay ngay chỉ <word> – <người> sinh nghi thì khó thành hơn – sa xuống Mong manh thì đành bỏ mưu».
- On a plot face the act-now add-ons rvGroups appends (ducWarnTxt «Đức a → b» of the act, ptHarmX sent-servant wait) are left out.
- **Tap** spends `c.kh` (= harmK(v,k), the khắc the act row shows); the «Bắt đầu bày mưu» card prints the REAL S deltas (before → after: khắc, Bạc, Sức, Đức); the road text says «Bạc −N trả khi mưu thành» only for payW routes (never «chỉ khi người ấy nhận» next to a paid Bạc).
- **RV-D-5 #2** (jts.js tsOptHelp locked): Được = «bề trên che chở: kẻ muốn hại ngươi phải dè chừng» (PEND.tshelp's words); road names + their reasons in the need. Family scan of every tsOpt locked face in jts.js (lines 218 mend, 243 help, 256 guard, 312 gifts): only 243 had road names in Được → fixed.
- NPC side (law 1): NPC plots already pick once (pickRoute70 wrapper → ONE ladder70 call → route stored on p.r); the harm Đức hook is the same for NPCs. No change needed.

## 3. Family scan (law 11) — dev/test/d-chain-plot-scan.js (10 j70 own-plot acts × 4 targets × 4, Fold viewport)
BEFORE 5ac8c29f — SCAN FAIL 176:
| act | draws | plot faces | face re-rolled | route ≠ face | S Δ ≠ Tốn | card ≠ Δ |
|---|---|---|---|---|---|---|
| poison (Hạ độc) | 16 | 16 | 16 | 14 | 16 | 11 |
| rumor (Tung tin đồn) | 16 | 16 | 11 | 6 | 16 | 16 |
| block (Rút thẻ bài) | 16 | 16 | 0 | 0 | 16 | 7 |
| huydung (Hủy dung) | 16 | 16 | 15 | 5 | 16 | 11 |
| musk · catswap · kpoison · pond · kframe · ksab | 16 each | 0 | 0 | 0 | 0 | 0 |
AFTER 85fe305a — SCAN PASS 0: poison 16 plot faces / rumor 16 / block 16 / huydung 16 / pond 4 → re-rolled 0 · route ≠ face 0 · S Δ ≠ Tốn 0 · card ≠ Δ 0; page errors 0.
(musk / catswap / kpoison / kframe / ksab: no plot face in this world — needs a pregnant target / a child; the code path is the same.)

## 4. Still OPEN (for the successor)
1. **Door card face (hint) Tốn row** (Fold + iPad real door «Hãm hại»): the drawn row showed «Tốn: Bạc 20» / «Tốn: không» while the option line says «tốn: 2 khắc, Bạc -40, Đức -2» — the door face is repainted by jone.js `parts()` (~line 297: rawTon from the «tốn:» words, then kitParse) and the hint card; find why khắc + Đức drop and the Bạc differs (probe: /tmp scratch probe4c/4d.js — open door: S.visit={k:S.place,people:[{kind:'rival',ref:v,name:v.name}],...}; popIdx=0; doorOpen(pp,'P7'); showModal()). Also the option line carries sent-servant pieces from another wrapper («Chủ tin với X +++», «X được sai đi bị bắt thì khai ra ngươi …») that are not the plot's — find that wrapper (not ptHarmX) and skip it on a plot face like ptHarmX.
2. **KIT REQUEST K-HINT-ROAD** (file in dev/kit/KIT_REQUESTS.md — not filed yet): jk2b kitHintPhrase reads a no-number Kèm piece containing thuốc / bệnh / ốm (row `[/thuốc|bệnh|ốm/i,()=>"Thân thể","w"]`) as «Thân thể −» at hint level 0 → the plot road «Bày mưu thêm vị lạ vào thuốc ngậm trị ho …» shows as «Thân thể −». Ask: a plot-road piece («Bày mưu …») keeps its own words (story()), like KIT_RUNNER_DIE / «kẻ hầu khác».
3. **d-chain.js «plot» real-tap case** (brief item 3): Fold 755x1000 + iPad 1180x820 — open door «Hãm hại» for a target whose Hạ độc pick is a plot, read the drawn row, mouse-tap it, assert S deltas (Bạc / Sức / Đức / khắc via `used`) == visible Tốn and the started plot route == the row's road; must FAIL on 5ac8c29f, PASS after. The scan above already proves the data path (FAIL 176 → PASS).
4. Merge LIVE b8f2bd02 (FF), rebuild offline, gates: d-chain ×2, mutations, one-core, kit-std ≤ base 16, dialog-fixed (2 = base), oldsave/quickcheck, role-parity (no new cells), 0 deletions.

## HANDOVER
Worktree /home/user/wt/dchain3 (review/d-chain-r2 85fe305a, server :8777), base /home/user/wt/dchain3base (5ac8c29f, :8778). Build: `python3 dev/build/assemble.py && bash dev/site/build_site.sh` (assets.py 403 = OK). Scan: `node dev/test/d-chain-plot-scan.js http://127.0.0.1:8777/index.html 4`.

SSK review/d-chain-r2 85fe305a (PARTIAL — items §4 open)
~70% xong / ~60% chơi được

---
# D-CHAIN-4 — continue RV-D-5 fix on review/d-chain-r2 (Foreman D; worker session_01964izCJ6QA9bH8ykUPXHrb, successor of D-CHAIN-3)

PRIORITY #1 CHECK: OD 30/11 ~08:05Z (law 2 NO MULTI-STEP CHAINS) + OD L2732/L2733 + law 3 | main LIVE 541d6edc merged (then 2f27bb49 / da09b0f4: see §5) | review/d-chain-r2 85fe305a (D-CHAIN-3) → this | reports d-chain-r2-rvd.md (RV-D-5 FAIL), d-chain-r3.md §4 | claims D-CHAIN-3 → D-CHAIN-4.
KIT CHECK: reuses the kit option card / hint face (kitHideOut reads the option's own `ton`), kit result card «Bắt đầu bày mưu»; no new kit part, no CSS. One KIT REQUEST filed: K-HINT-ROAD (FOR FOREMAN B keeper).
START_CTX ≈ 3 %.

Branch **review/d-chain-r2** (commits after 85fe305a): f5c03c8f merge LIVE 541d6edc · bf8884d0 fix · d2b5b208 scan · 8d1e892d kèm-ngay + rebuild · eea9a056 take-route bạc with no servant. Built offline (assets.py 403).

## 1. What was really wrong (found with real taps, not only §4 of d-chain-r3)
| # | fault (law 3: face ≠ what the tap runs) | where | fix |
|---|---|---|---|
| a | **door / place pop-up tap ran the ACT NOW, not the plot the face showed** (real tap: face «Bày mưu … · Tốn 1 khắc · Đức 2» → «Hạ độc: … phát giác … Đức −14»). The j70 one-tap hook sat on `doAct` only; the door card («Hãm hại» → Hạ độc) and the place pop-up run members by `talk(oi)` (talk khắc + act-now `a.c` + act-now odds roll) | j2 talk / jdoor doorPick | j70.js: `talk` wrapper — an OWN70 act member whose frozen pick is a plot runs `j70Auto` (its khắc c.kh, its price), marks the visit talk used |
| b | same path opened the «Thời cơ» mini-game card for a plot face | jsgame talkOpts wrapper (q.j="place") | skip the place game when `j70Pick(v,k).plot` (same rule as sgCan) |
| c | door card hint face Tốn kept khắc/Sức/Bạc only (KIT_COSTRE) — Đức (and Danh / Sủng / Tâm cơ) the tap takes dropped («Tốn: Bạc 20» / «không») | jk2b kitHideOut keeps an option's own `ton`; door rows had none | jdoor.js `DOOR.tonOf(x)` = the row line's own Tốn → `row.ton` on every J2 door row (rowsJ2) and the basic door path (merged with its khắc) — data fed to the kit, kit untouched |
| d | plot face Tốn had no khắc | j70FaceLine | Tốn leads with `c.kh` (the khắc the tap spends) |
| e | sent-servant pieces on a plot face («Chủ tin với X +++», «X được sai đi bị bắt thì khai ra ngươi», «có khi bị đánh chết») — from jaudit's actLineRaw wrapper (outer to j70) | jaudit.js §3 | skip when `J70F.plot` |
| f | act-now «kèm ngay» (jtoil look reaction «Được ngay: nàng chuộng giản dị: quý ta +») on a plot face; it is applied only in the act-now member run | j25 optLine kx | j70 optLine wrapper redraws a plot face without `kem` |
| g | take-route note «– người ấy không nhận thì không mất bạc» was filed by kitParse under **Bại** as a green «failure gain» | j70FaceLine | reworded «– người ấy chịu nhận mới phải trả» (stays in Kèm) |
| h | take route (r.acc tsv) with NO servant of the target to approach: face Tốn «Bạc 60», tap paid nothing (newPlot70 pays only when a servant takes it) | j70PayK | no servant → no bạc on the face |

## 2. KIT REQUEST K-HINT-ROAD (law 9, not patched) — appended to dev/kit/KIT_REQUESTS.md on the branch
kitHintPhrase (jk2b) at hint lv0 reads the plot ROAD piece by keyword as her stat: «thuốc / bệnh / ốm» → «Thân thể −» (route «thêm vị lạ vào thuốc ngậm trị ho», moment «chờ lúc nàng đang đau ốm»), «bạc» → «Bạc −». Ask: a piece starting «Bày mưu » keeps its words (story()). **The rest lands without it**: Tốn, route, tap and result card are right; only the drawn hint row hides the road name for those routes (the test checks the drawn road only when the row shows «Bày mưu»).

## 3. Tests (Fold 755x1000 + iPad 1180x820)
- **dev/test/d-chain.js `plottap`** (new, real mouse taps on the door «Hãm hại» card, `DC_ONLY=plottap`): drawn «Hạ độc» row → tap → S deltas (khắc via `used`, Bạc, Sức, Đức) == visible Tốn (a refused take route: no Bạc); started plot route == the row line's road (+ the drawn row's, when shown); no sent-servant / «Được ngay» piece. **5ac8c29f: FAIL 4/6** (Tốn «không», no plot started, «Chủ tin với …» on face). **Branch: PASS.**
- Mutations: MA (talk wrapper off) → plottap FAIL 4/6; MB (`row.ton` off) → plottap Tốn FAIL 2/6 (Đức dropped).
- d-chain full: 24/24 ALL PASS ×2 on 8d1e892d (run 3 had one harness watchdog stall at iPad page load, box memory). Final build: eea9a056 d-chain ALL PASS 24/24 ×2, plot-scan SCAN PASS (both paths).
- **d-chain-plot-scan.js** (law 11, 10 j70 own-plot acts × 4 targets × 4): now runs BOTH paths (`SCAN_VIA=auto,talk`), checks khắc too; a talk tap that starts no plot = route ≠ face. **5ac8c29f talk path: SCAN FAIL 67** (poison 16 / rumor 16 ran the act now, re-rolls 35). **Branch: SCAN PASS 0** (both paths).
- one-core guard / bind / khac / text / text-rule: PASS. kit-std REPORT_ONLY Fold+iPad: **16 = LIVE 541d6edc 16**. dialog-fixed: 2 FAIL (#80 ×2) = LIVE same 2. quickcheck.js (offline: quickcheck.sh build step needs the CDN, 403): **PASS · open 2402 ms · old save ok** · perf 1 run new/live render 381/329, tab 626/556, buổi 2904/2235, tasks>200 68/62 (single run, noisy).
- role-parity (branch): 1 FAIL «no NEW gap» = cx3:hire N-ONLY cells (t3–t7, hh) + up P-ONLY cx3:sta… — hire/staff, not touched by this delta (no act added/removed; the talk wrapper only changes which road an OWN70 member runs). The LIVE-side run was killed by a container restart before it finished → **side-by-side still to do** (reviewer).
- 0 deletions vs main except inherited dev/test/kit-wear-row.js.

## 4. NPC side (law 1)
NPC plots already pick once and pay in newPlot70 (same tsv rule: no servant → no bạc); the talk path is hers only. No change needed.

## 5. LIVE merge — BLOCKED (for Foreman D / LD-1)
Merged LIVE 541d6edc (FF ok). LIVE then moved to 2f27bb49 (B lb1-8) and da09b0f4: `git merge 2f27bb49` conflicts in 12 files (assemble.py, jdf, jfocus, jkhand, jkpcard, jkpick ×2, jrcv, KIT.md, KIT_REQUESTS.md, CHANGE.txt, role-parity-exempt.json, index.html) — all from **lc51-b** (LC51-B unit / act-card3, carried by d-chain-r2's base) vs B's lb1-8 kit parts (e.g. jkhand §101.10a placement vs K-FACE-HAND khton lift; jfocus accuse proof row vs `ways` note row; jdf `src/proof` vs `ways`). These are kit-part semantic merges (B keeper / LD-1 restack of lc51-b onto lb1-8), not D-CHAIN code. Merge aborted; branch stays on 541d6edc. My delta (j70 / jaudit / jdoor / jsgame / tests) does not touch those files and re-applies cleanly once lc51-b is restacked.

## HANDOVER
Worktree /home/user/wt/dchain4 (review/d-chain-r2, server :8790), LIVE copy /home/user/wt/dchain4base (541d6edc, :8791). Logs /home/user/wt/dchain4-out (mutA/mutB/base-*.log). Open: §5 merge (needs lc51-b on lb1-8), role-parity side-by-side, K-HINT-ROAD (B).

---
# D-CHAIN-5 — RV-D-9 FAIL 1 fix on review/d-chain-r2 (Foreman D c3; worker session_01964izGYcdQa4jHPFGaUBjD, successor of D-CHAIN-4)

PRIORITY #1 CHECK: OD law 2 NO MULTI-STEP CHAINS (30/11 ~08:05Z) + L2732/L2733 + law 3/11 | main LIVE da09b0f4 (now 46c4d082) | review/d-chain-r2 eea9a056 → d768a312 | reports d-chain-r2-rv9.md (RV-D-9 FAIL 2), this file D-CHAIN-3/-4 | claims D-CHAIN-4 → D-CHAIN-5.
KIT CHECK: reuses the kit option card (`button.ka` rows Tốn / Thành / Bại / Kèm + odds word), the kit hint face (kitHideOut reads the line's own Tốn pieces), the act «Cần» need list (kaTimeNeeds / data-kneed), the focus plaque. No new kit part, no CSS, no custom row/chip. K-HINT-ROAD NOT built (law 9).
START_CTX ≈ 3 %.

Commit **d768a312** (one commit on eea9a056). Built offline (assemble + build_site; assets.py 403 = expected). Deletions vs 541d6edc: only dev/test/kit-wear-row.js (allowed).

## 1. RV-D-9 #1 — fixed (law 3 + 11)
| # | fault | root cause | fix |
|---|---|---|---|
| a | Hậu cung CARD door «Hãm hại» → Hạ độc drew Tốn «2 khắc · 1 khắc · Đức 2» (tap took 1); kit row.ton summed khắc −3 | jdf `doorCardBtn` put the card button's need khắc (act-now «2 khắc») in front of a «tốn:» that already led with the plot's own `c.kh` (j70FaceLine) | doorCardBtn: a line whose «tốn:» already leads with «N khắc» keeps it, no second khắc |
| b | the card button's «Cần» khắc / Bạc were a typed act-now need (`kaTimeNeeds(2, a.c.bac)`), ≠ what the tap takes (plot: c.kh; act now: doAct spends `harmK` = 1 when a servant is sent) — off-greying and the inserted khắc lied on every act of the card (law 11) | j63 rvGroups need wrapper | khắc = plot `c.kh` / else `harmK(v,k)`; Bạc = plot's paid-now price / else act price (no typed 2) |
| c | «take» route: Tốn «Bạc 60» flat, condition only in Kèm (hidden on the hint face); refused → 0 paid | j70Ton added the take bạc to fx | Tốn piece now carries its condition: «Bạc -N khi người ấy nhận» (kit prints «Bạc 40 khi người ấy nhận»); Kèm note removed; DOOR.tonOf already skips a conditional piece (row.ton never counts it) |
| d | focus view (RV-D-9 §4): doorFocus played the class-A on-figure game before a plot face's talk → j70Auto | jdoor doorFocus / jdf dfActs cls from act-now odds | `j70PlotOf(p,a)` → cls «C» (no game) in doorFocus and in the dfActs plaque; plaque Tốn = plot face Tốn (`j70TonL`), word = plot odds |
Shared helpers (j70.js): `j70TonL(P)` (khắc · price · conditional take, ONE order for the line and the plaque), `j70PlotOf(p,a)`, `j70TakeTxt(P)`.

## 2. Tests (Fold 755x1000 + iPad 1180x820)
- **d-chain plottap** now runs BOTH door kinds (`DC_DOOR=person,card`): CARD door = the consort card door button path (mkP("door",{r,k:"P7"}) → pushDil, rows DOOR.rowsJ2 → doorCardBtn), real mouse taps. New checks: ONE khắc piece on the drawn Tốn; take route says «Bạc N khi người ấy nhận», no flat Bạc; paid Bạc = 0 or N. Harness: exact «Hạ độc» row (not «Hạ độc dần»); a tap that lands while the card slides is re-tapped (≤3, only when nothing happened). Watchdog 480 → 1200 s.
  - **eea9a056: card door FAIL 4/8** (Tốn «2 khắc · 1 khắc · Bạc 40 · Đức 2», take flat «Bạc 40/60»). **d768a312: plottap ALL PASS 12/12**; full d-chain **ALL PASS 33/33**.
- **d-chain-plot-scan** (10 own-plot acts × 4 targets × 4): new column «door rows» = the DRAWN card-door row (doorCardAll → rowsJ2) + in-person door row (PEND.door) per plot face: ONE khắc = c.kh, row.ton.khac = −c.kh, take route conditional; new path `SCAN_VIA=focus` (doorFocus with stubbed F/dfPlay: a plot face plays no game and starts the plot).
  - **eea9a056: SCAN FAIL 158** (auto+talk: card «2 khắc, 1 khắc» / «2 khắc, 2 khắc» rowTon khắc −3/−4, take flat) · **focus SCAN FAIL 56** (game played 16). **d768a312: SCAN PASS 0** (auto + talk, 4 reps; focus 2 reps).
- one-core guard / bind / khac / text / text-rule: **PASS** (5/5).
- kit-std-scan REPORT_ONLY Fold + iPad: **16 = LIVE 16**.
- dialog-fixed: **2 FAIL (#80 ×2) = the same 2 known on base/LIVE**.
- quickcheck.js (old = LIVE 541d6edc index.html): **QUICKCHECK PASS · open 2547 ms · old save ok** · perf median new/live render 341/358, tab 653/606, buổi 2073/2469, tasks>200 55/47.

## 3. Still OPEN
1. **RV-D-9 #2 = K-HINT-ROAD (kit-blocked, law 9)**: drawn plot rows still read «Kèm: Thân thể −» for thuốc/bệnh/ốm routes. Not patched, no custom row. No «KIT READY K-HINT-ROAD» from B yet (FOREMAN_B_STATUS 01/12 ~02:00Z only the blocker relay). When B posts it: merge it, make plottap's drawn-row road check strict (today it checks the drawn road only when the row shows «Bày mưu»).
2. **LIVE merge**: still gated on the 541d6edc base — LIVE da09b0f4/46c4d082 conflicts with the lc51-b kit files carried in the base (B restacking lc51-b, 62d8e597). Not resolved here (kit conflicts are B / LD-1); my delta (j63 / j70 / jdf / jdoor / 2 tests) re-applies at land. Note: j63 + jdf are also lc51-b-touched files — LD-1 should check those hunks at restack.
3. role-parity side-by-side not run (no act added / removed).

## HANDOVER
Worktree /home/user/wt/dchain5 (d768a312, :8795), base /home/user/wt/dchain5base (eea9a056, :8796). Logs /home/user/wt/dchain5-out (base-plottap.log, base-scan.log, dchain-full.log, qc/, kitstd/). Commands: `DC_ONLY=plottap node dev/test/d-chain.js <url>`; `node dev/test/d-chain-plot-scan.js <url> 4` (SCAN_VIA=auto,talk,focus).

SSK review/d-chain-r2 d768a312 (FAIL 1 fixed; FAIL 2 waits K-HINT-ROAD)
~80% xong / ~70% chơi được

## D-CHAIN-5 part 2 — K-HINT-ROAD merged (RV-D-9 #2) + RV-D-12 FAIL 1 (focus plaque Tốn)
Branch review/d-chain-r2: d768a312 → **11b4cda2** (K-HINT-ROAD + strict plottap) → **5c501874** (RV-D-12 FAIL 1).
KIT CHECK: reuses kit hint (jk2b kitHintPhrase + B's KIT_HINT_ROAD guard, KIT.md line), kit focus plaque (jfocus faceHTML, untouched), kit option card. No new part, no CSS.

1. **K-HINT-ROAD (RV-D-9 #2)**: `cherry-pick -x 2d39a6c0` (B keeper commit: jk2b guard, KIT.md, dev/test/kit-hint-road.js) — kit hunks only; its base is LIVE, so `kitHintNamed` / the `it.l` arg (LIVE-only, not in this 541d6edc base) were left out; index.html / sw.js rebuilt offline. **cb3e94b4 (B-RV-7 land candidate) = 2d39a6c0 + merge LIVE 482f9c25**: its jk2b / kit-hint-road.js are byte-identical to 2d39a6c0; a trial `git merge cb3e94b4` gives 13 conflicts (assemble.py, jdf, jfocus, jk2b, jkhand, jkpcard, jkpick, jrcv, KIT.md, KIT_REQUESTS.md, CHANGE.txt, role-parity-exempt.json, index.html) = the lc51-b kit conflicts → NOT merged (brief: do not resolve lc51-b kit conflicts). The K-HINT-ROAD content on the branch equals cb3e94b4's; LD-1 unions cb3e94b4 at the lc51-b restack.
   - plottap drawn-row road check now STRICT (drawn row must show «Bày mưu <route that runs>»; no «Thân thể −» / «Kèm Bạc −»). **d768a312: FAIL 6/17 → 11b4cda2: PASS 16/16**. kit-hint-road.js: PASS (1179 checks, bad 0).
2. **RV-D-12 FAIL 1 (law 3/11)**: the focus plaque Tốn (jdf dfActs → kit faceHTML, which escapes html and splits on « · ») got raw html from the plot face (j70TonL fmt «<span class="r">Đức -2</span>», minus kept), and the in-person act path kept fmt's minus. Fix: ONE feeder `dfTon()` (jdf) for every plaque Tốn (plot face, in-person act, TALK-MERGE tonx): tags stripped, minus dropped, «, » pieces split (a «<way>: …» tonx piece stays whole). Kit untouched.
   - plot-scan `SCAN_VIA=focus` now reads every dfActs plaque of the person + its faceHTML: **11b4cda2 SCAN FAIL 16** (Hãm hại plaque «2 khắc · <span class="r">Bạc 20</span>, <span class="r">Đức -2</span>») = the mutation; **5c501874 SCAN PASS** (384 plaques, bad 0).
3. Gates on 5c501874 (Fold 755x1000 + iPad 1180x820): plottap strict (card + in-person, real taps) **ALL PASS 17/17**; d-chain tap **4/4**; full d-chain on 11b4cda2: every check PASS (32/32), then the run stalled at a page load of the last «tap» case (box memory, harness watchdog — the case passes alone, above); plot-scan auto + talk + focus 4 reps **SCAN PASS**; one-core 5/5 PASS; kit-std REPORT_ONLY **16 = LIVE 16**; deletions vs 541d6edc: only dev/test/kit-wear-row.js. The d-chain watchdog is a whole-run timer: 1200 → 2400 s.

## HANDOVER (D-CHAIN-5 at roll mark, ctx ≈ 45 %)
- Done: RV-D-9 FAIL 1 + FAIL 2, RV-D-12 FAIL 1 (as written in Foreman D c4's order; the RV-D-12 report file was not on the handover branch when I fixed it — if it lists more items, they are open).
- Open: (a) union of cb3e94b4 = a LIVE merge → blocked by lc51-b kit conflicts (B b559d43b / LD-1); (b) quickcheck not re-run after 11b4cda2/5c501874 (last PASS on d768a312; the delta is the jk2b guard + jdf plaque text only); (c) role-parity side-by-side not run.
- Worktrees: /home/user/wt/dchain5 (review/d-chain-r2 5c501874, server :8795), /home/user/wt/dchain5base (11b4cda2), /home/user/wt/d5ho (handover). Logs /home/user/wt/dchain5-out (pt4 / tap4 / scan4 / kitstd4 / old-strict / dchain-full3).

SSK review/d-chain-r2 5c501874
~85% xong / ~70% chơi được
