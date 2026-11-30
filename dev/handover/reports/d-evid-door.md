# REPORT D-EVID-DOOR — review/d-evid-door (worker session_01964izF5gMtmR7opKzzoNNN, Foreman D c7)

PRIORITY #1 CHECK: OD L2928–L2937 (3 pools RULED 06:21Z, one-button Vu oan / Minh oan L2935/L2936, SIMPLIFY 06:22Z) + [OD:L2934] story-roads.md | main 93b74df9 jbal2.js BAL.charge.C (8 charges, overwritten), jcharge, jcover, j78, jdoor P11/P12, deeds frame/plant/giahoa/kframe | review/evid-trade 460a298f + review/d-accuse-tier d14d65c5 + review/d-back 0b77b9ed + review/kit-tier-rows-r1 553fd2e2 (all merged, reused) | claims: this seat owns the «Chứng cứ» door; rival/HH pop-ups (E2-N1-RIVAL) not touched; PREG-ROADS «kq» only mapped (K.kq = Vừa).
KIT CHECK: reuses the ONE door engine (DOOR.rowsJ2 → PEND «door» / DOOR.card, KIT §7.1 tier in the row title), the j79 kitPanel evidence panel (kaRows rows, button.opt + kitParse lines), kitEvidence rows, AOUT act lines. No new CSS / frame. kit-std-scan + kit-no-overlap below.

Branch base: review/evid-trade 460a298f + merge d-accuse-tier d14d65c5 (carries kit-act-card3 2d41e801) + LIVE main 93b74df9 + kit-tier-rows-r1 553fd2e2 + d-back 0b77b9ed. Conflicts resolved (assemble list, jdf doorTonSg kept with act-card3 row split, j8 PREG-SEQ night + pushFront rpic, jaudit one ACT_NOSEND list). Only file deleted vs main: dev/test/kit-wear-row.js (allowed). Built OFFLINE (CDN index host blocked here): build_site.sh minus assets.py, IMGJ = the CDN img/*.json list of LIVE sw.js (script /home/user/wt/evdoor-build.sh). Lander may simply rebuild.

## 1. 3 POOLS (OD L2934, canon overwrite of the 8-charge BAL.charge.C)
- BAL.charge.C = 3 pools {nhe «Nhẹ», vua «Vừa», nang «Nặng»}; BAL.charge.K = the kinds (old 8 + kq) → ONE pool each, with piece / witness words and the Nhẹ penalty (lite bong / cam). Needs: tier.need Nhẹ 3 · Vừa 4 · Nặng 5 · tử tội 6; wit.need 0 · 1 · 2 · 3; rank plus (BAL.charge.rkPlus) on both counts (witness plus only on tiers that need witnesses, so the panel reads «Nhẹ x/3»). BAL.charge.more deleted (extra pieces raise odds only).
- jcharge: chPool / chKindOf / chKinds / chHasK / chLite / chFold / chTW / chSumRow / chRefPool / chLinePool / chPK / chKilled. Every reader that takes a charge id reads its POOL (one wrapper list at the end of jcharge) so old callers (chHave(S,v,"tt"), chPunish(t,"uh") …) and OLD SAVES (h.evc / h.ewc / h.evq / t.wsee keyed vp, uh …) fold into their pool on first read.
- Tử tội = a Nặng deed that really took a life (mưu hại whose victim is dead) + the existing khi quân tuDeed / tuTgt (kept, law 16 — flag for MAIN if the owner meant ONLY a death).
- Kind follow-ups kept per real deed in the pool: xa xỉ seized, đồ cấm seized, bồi bạc (uh), người hầu bị đuổi (mc), jcover Danh; phản tọa takes the accused pool's penalty.
- Wording: «tội nhẹ», «tội nặng (tử tội)» (no «tội vừa, mức vừa») — 9 templates in jcharge / jacct / jaccw / jaccp via chTW (law 11).
- Panel (owner ~07:35Z): section «Chứng cứ theo mức (cùng mức Nhẹ · Vừa · Nặng thì cộng chung, đủ là tố)»: summary row «Tổng: Nhẹ x/3 · Vừa y/4 (nhân chứng a/1) · Nặng z/5 (nhân chứng b/2)» (+ rank plus) then one row per pool (tier word as the head, «Việc: <kinds really in it>»); every record row (kitEvidence) says «Mức Nhẹ/Vừa/Nặng · cộng vào chứng cứ tội …».

## 2. DOOR «Chứng cứ» FINAL SHAPE (jevdoor.js, new module after jdback)
- ONE door row P11 «Chứng cứ» (key kept for two-way tables): L1 Giao dịch · nhẹ / Uy hiếp · vừa / Tố giác · nặng; Giao dịch → L2 Mua / Bán / Đổi; nothing deeper. P12 «Mặc cả chứng cứ», P15 «Đổi chác chứng cứ» (evid-trade) and P15 «Đòi lại chứng cứ» (d-back) folded in. Mua = muachung + dbmua (buy back proof on HER first), Bán = banphe, Đổi = doichung + dbdoi; Tố giác = accuse / trinhhh / tocao / xx / vp. Each row runs the member that suits her best now (enabled, then best odds) — every member and its outcome variants kept (OD L2897). «Sai người lấy trộm / đốt» (dbtrom) is a theft → «Lấy của» (P10) at Nặng. No fakes: Mua/Đổi/Bán only move real pieces (etMove).
- Same shape on all three surfaces: Hậu cung card door, face-to-face pop-up door, and the Chứng cứ panel «Dùng chứng cứ» (L1 rows; Giao dịch opens the L2 card).
- Law 1: NPC deeds read their tier from this row (DOOR.ofKey → P11 tiers, dbtrom nặng); NPC acts unchanged keys.
- «Trả chứng cứ lấy lòng» (tieuhuy) NOT folded (split-merge B2 decision, Giao thiệp tab) — EVID-TRADE handover said «Tiêu hủy = a result inside Giao dịch»: left for MAIN to rule (law 16).

## 3. ONE-BUTTON «Vu oan» / «Minh oan» (OD L2935/L2936)
- Door P16 «Vu oan» (TIER): Nhẹ / Vừa / Nặng = acts vonhe / vovua / vonang. One tap → pool of REAL outcomes: cài a real forbidden item of her own into the target's chest (item moves, e.gh = framer, traceable) / thư mạo bút tích / mua a real servant of hers as witness (Vừa, Nặng). The planted deed (marked pl) sits in the target's ledger → BAL.vuoan.n pieces in that tier pool (+1 bought witness Vừa/Nặng) held by the framer. Tốn Đức / Bạc / odds by tier (BAL.vuoan). Caught (caught() roll) → framer gets «Vu oan giá họa» deed (Vừa) and the target holds proof on her.
- «Minh oan» (act minhoan): one tap; clears the newest plant: deed gone, framer's planted pieces + bought witnesses burnt, item back to its owner, framer gets a Vừa «Vu oan giá họa» deed and the accused holds those pieces on her. On TRUE evidence it always fails (law 6a). Her button sits in the holder's panel section; an NPC framed tries it at once (BAL.vuoan.mo.npc).
- The old multi-step roads frame / plant («chọn món đồ») / giahoa are hidden in P8 (law 2 NO MULTI-STEP CHAINS); kframe (con nàng) stays in «Hại hoàng tự». NPC minds can pick vonhe / vovua / vonang (j24 BANDS).

## 4. act-card3 (RV-221) — kit part kitActCore (jfocus) is the kit keeper's (law 9)
- #4 FIXED data-side: AOUT.accuse / AOUT.trinhhh carry the accused's real punishment (chWinTxt, gain-marked) → Hành sự card = plaque = panel.
- #2 plaque «tội nhẹ (nhẹ)» doubled tier label fixed (jaccp via chTW).
- KIT REQUESTs KR-EVD-1..8 in dev/kit/KIT_REQUESTS.md (branch) + line in FOREMAN_B_STATUS for B-KIT-ROWS-2: #1 khắc lost from Tốn, #2 proof count twice (Tốn + chip), #3 kitName breaks the Thành row, #5 «Được nhẹ Rất vững», + EVID-TRADE (a)(b)(c).

## 5. SIMPLIFY before / after (evidence door; taps from home = Hậu cung tab → card door → row; same on Fold 755x1000 and iPad 1180x820 — same door engine, checked by real tap in evid-door.js)
| matter | before (LIVE 93b74df9 + evid-trade + d-back) | after |
|---|---|---|
| evidence doors on the card | 4 doors (Tố cáo P11, Mặc cả P12, Đổi chác P15, Đòi lại P15†) | 1 door «Chứng cứ» |
| buttons inside | 3 + 2 + 2 + 3 = 10 | L1 3 (+ L2 3 behind Giao dịch) = 6 |
| Tố giác | 3 taps (Hậu cung → Tố cáo → Tố giác) | 3 taps (→ Chứng cứ → Tố giác) |
| Uy hiếp / Bán | 3 taps | Uy hiếp 3 · Bán 4 (→ Giao dịch → Bán) |
| Mua / Đổi / chuộc lại | 3 taps, 2 separate doors | 4 taps, one door |
| evidence panel «Dùng chứng cứ» | 3 (+3 Đòi lại) = 6 buttons | 3 door rows + 1 theft (+ Minh oan when framed) = 4 |
| Vu oan | 3 roads in «Hạ uy thế», cài đồ = 2 steps (chọn món đồ) | 1 door «Vu oan», 3 tier rows, 1 tap each |
| Minh oan | none as one button | 1 button |
† d-back's P15 was shadowed by evid-trade's P15 after merging (a live clash this branch removes).

## 6. NO FAKES (owner 07:15Z) — git grep «chứng cứ giả / đồ giả / hàng giả / bằng chứng giả» in dev/build: 7 hits, NONE in the door: j68sd.js:549 (story motif source), j96.js:176 (HER defence option «Chối, nói tang vật là đồ giả» — her claim), jgedata_bd.js:52/71 + jrd_bd.js:419 (she hands an enemy a false map), jrdcsd.js:2, jtone_b2.js:54 (gossip line). For MAIN.

## Tests (built index.html of the SSK sha)
- dev/test/evid-door.js (NEW) Fold 755x1000 + iPad 1180x820: ALL PASS (22 checks + real tap panel → Giao dịch → L2, no overflow, 0 page errors); MUTATE=1 → 6 FAIL. Shots looked at (scratch only).
- accuse-tier.js reworked to 3 pools: Fold + iPad ALL PASS (grid 60/60); MUTATE=1 (chPool identity) → exit 1.
- dback.js reworked to the folded door: ALL PASS (both sizes). evid-trade.test.js: ALL PASS (2 of 3 runs; the npcAct / Đổi random-NPC checks flake ~1 in 3 — a same-tap NPC turn; the buy check now measures the trade's own payment).
- kit-no-overlap: ALL PASS. kit-std-scan REPORT_ONLY (Fold + iPad): 20 FAIL, 3 rules, all tab:court (X06 bare ladder word, X08 ellipsis) + tab:story (X18 «Thôi …») — the pre-existing family D-BACK / EVID-TRADE reported; none on the evidence panel / door.
- B-RV-1 (Foreman D 07:50Z): Hành sự «Tố giác» card (jaccr accrCard) now = the door plaque: Tốn «2 khắc, Chứng cứ -N» (chUseTxt, j25 a.tonX), Thành = the punishment, Bại = the road's hỏng (KR-EVD-9 filed: kitParse splits one Thành piece at «, »).
- quickcheck.js (root = this build, old = LIVE index.html): QUICKCHECK PASS · open 2664 ms · OLD SAVE OK (LIVE sổ 3 loads + plays a buổi) · perf median new/live: render 332/301 ms, tab 785/630 ms, buổi 2314/2611 ms, tasks>200 ms 55/53.
- role-parity.test.js: 1 FAIL = 25 «new gap» rows; EVID-TRADE measured 25 on clean main. 2 were mine (up:P-ONLY harm:vovua / vonang = the probe's rank-0 clone has no servant / bạc: shared resource gate) → exempted with reason (role-parity-exempt.json, roles up). The other 23 (staffUp, hh:reward ×8, label Răn dạy / Trả về Nội vụ phủ …) are the pre-existing family; «maid:P-ONLY:harm:accuse» to be checked against the LIVE baseline by RV. Open list: maid:N-ONLY:maid:accuse + maid:N-ONLY:maid:beside now closed (trim role-parity-open.json).

## HANDOVER
State: review/d-evid-door **a5c107c0** (SSK; built index.html + sw.js committed). Worktree recipe: sparse worktree, offline build script above. Key code: jbal2 BAL.charge (C pools / K kinds / tier / wit), jcharge (pool core + wrapper list at the end), jevdoor.js (door P11 shape, panel rows, AOUT fix, Vu oan / Minh oan + P16, BAL.vuoan), j78 evidenceDo «__evN» rows, j79 panel section, jaccp/jaccw/jacct/jmcwarn/jcover/j30/j71 pool reads.
Open: KIT REQUESTs KR-EVD-1/2/3/5/6/7/8 (kit keeper); tieuhuy fold (MAIN); tuDeed khi quân still tử tội (MAIN confirm); PREG-ROADS merge must put kq in BAL.charge.K (not C); act-card3 KIT review (kit-no-overlap PASS here, kit-std-scan family above).

## E2-EVID-DOOR-2 (fix round for RV-E2-11; worker session_01DgYSWkTNjtTbhjEr5Kydyv, coordinator FOREMAN E2) — START_CTX ~4 %
PRIORITY #1 CHECK ('evid|chứng cứ|3-pool|Vu oan'): OD 95 (L2934 3-pool, L2935 one-button Vu oan / Minh oan, L2936 SIMPLIFY, EVID-TRADE FINAL 07:20Z) | ledger 1 | claims 8 | main 15 | review/d-evid-door a5c107c0 + review/d-evid-door-rv-e2 40823574 | archive 0 — reuse: jevdoor voDo / voMinh / P16, jtruth frameDef (variant picker), j92 wdFrame clear/guilty, doorOpen(p,"P16").
KIT CHECK: no new part; door rows = the ONE door engine (P16), her defence card = the existing PEND dialog with one kit option (button.opt), panel row = E.back (jdback section).
Base: review/d-evid-door-rv-e2 40823574 + merge LIVE 7914b64d (assemble list + jsgmark.js; CHANGE = branch lines).

### TABLE (before → after), posted before code
| # | place | before (40823574) | after |
|---|---|---|---|
| 1a | NPC scheme bands j24 BANDS[2] / j15 RVGRP «Hại nặng» | frame, plant, giahoa, vonhe, vovua, vonang | vonhe, vovua, vonang (frame / plant / giahoa removed from every band + group) |
| 1b | NPC mind menus (j40 / jtruth §5 frameW / j92 giahoa w2) | may pick frame / plant / giahoa | the option is mapped to the vo* act of the doer's band toward the target (band 1 nhẹ · 2 vừa · 3 nặng, falls to a lower tier the doer can pay); weight kept |
| 1c | runAct(a,t,"frame"/"plant"/"giahoa") — npcFrame (jtruth), jwd92b monthly giá họa, any old caller | old roads (framed() → PEND.vuoan / wdFrame → PEND.wdframe) | ONE chokepoint: redirected to vo* (same band rule); jwd92b calls wdFrame directly → redirected too |
| 1d | her own old roads: doAct «plant»/«frame»/«giahoa», j2 chest «Cài đồ vào rương nàng» (chọn món đồ = 2 steps) | item picker chain | open the «Vu oan» door P16 (Nhẹ · Vừa · Nặng, one tap) |
| 1e | j42 servant-role order «plant» (mistress orders her maid) | framed() → old defence | the mistress's Vu oan Vừa hit (voHit, same pool / deed / witness rules) |
| 1f | her defence PEND.vuoan (5 options) / PEND.wdframe (3 options) — still fire from old saves, j8 month search (bùa), j70 plot «Vu oan bùa ngải», j4 story | multi-choice | ONE button «Minh oan»: the game auto-picks the best real road she has (sổ Kính sự phòng / cung nữ làm chứng / Thái y / chứng cứ về kẻ vu / Cung Chính ti; OD L2897 variants kept); result names the road that worked or that failed |
| 2 | law 4 | jevtrade evA(-1)×2, jevdoor relAdd -10, typed «1 khắc», BAL.vuoan in jevdoor, r.n||2, slice(-6) | all in jbal2 (BAL.vuoan beside BAL.charge; BAL.evtrade.mv; BAL.vuoan.mo.rel / keep / nDef); text prints hkK / the constant; one-core-guard + khac PASS |
| 3 | law 3 Vu oan rows (P16 card, AOUT) | Nhẹ «thành: Không được gì thêm» | Thành = «2 chứng cứ tội nhẹ về nàng» (+ «1 nhân chứng mua được» Vừa/Nặng) — the gain is the Được row |
| 4 | law 6c «thư mạo bút tích» | no object | a real item «Thư mạo bút tích» (IT.thumao, il) written by the framer (e.gh = framer, e.pl) lands in the target's chest; found + burnt by Minh oan (traceable, log names it); NPC/her same |
| 5 | tests | accuse-tier real tap 3 FAIL; evid-trade random | accuse-tier real tap on the 3-pool panel (enough real deeds for Tố giác); evid-trade seeded Math.random |

### E2-EVID-DOOR-2 RESULT — review/d-evid-door (commits 618c48a5 · 4138aec9 · 25084ff2 · a0eed564; HEAD a0eed564) on 40823574 + LIVE 7914b64d
FAIL 1 (law 1 / law 2 / OD L2935) — FIXED, whole family (jevdoor tail «LAW 1 + LAW 2» block, one chokepoint each):
- BANDS / RVGRP: frame / plant / giahoa removed from EVERY band and group (j24, j15, j92 adds giahoa → removed after it); vonhe / vovua / vonang in bands nhỏ / nặng / sát hại + «Hại nặng».
- mindMenu (j40 / jtruth §5 frameW / j92 giahoa ×2 / jwd92b): an old key becomes the vo* act of the doer's band toward the target (voTierFor: bandVT − BAL.vuoan.bandOff, falling to a tier she can pay); weights merge.
- runAct(any doer, frame|plant|giahoa) → vo* (npcFrame jtruth, j95c, any old caller); wdFrame (jwd92b monthly giá họa) → voDo. j95 motive gate H95 now covers vo* (it was skipped: NPC Vu oan needed no grudge — found + fixed). jptime sends / lands the vo* key.
- HER old roads: doAct plant / frame / giahoa → doorOpen(v,"P16"); j2 chest «Cài đồ vào rương nàng» (chọn món đồ chain) → row «Vu oan nàng» opening P16; j42 servant-role order «plant» → the mistress's voHit Vừa (same pieces / letter / witness rules).
- Her defence: PEND.vuoan (5 options) and PEND.wdframe (3 options) → ONE button «Minh oan»; the real roads stay as variants (OD L2897): sổ Kính sự phòng / cung nữ làm chứng / Thái y (Bạc) / chứng cứ về kẻ vu (jtruth) and trình chứng cứ / Cung Chính ti (j92); the game takes the best one she can do now; hint names it before, the result names it after («Không minh oan được (<road> nhưng không ai tin)»). «Nhận tội / Nhận lỗi» removed (owner: ONE button). wdframe also lost its «no evidence → drop option 1» slice bug.
- Still calling framed() (all now land on the ONE-button card for her): j8 month search finding a planted bùa (old saves), j70 plot «Vu oan bùa ngải» (plot system), j4 story accusation — left as roads of their own systems (not the act family).
FAIL 2 (law 4) — FIXED: BAL.vuoan + BAL.evtrade moved to jbal2.js beside BAL.charge (+ evtrade.mv, vuoan.keep / bandOff / mo.rel / mo.nDef); jevtrade evA(f,x,-BAL.evtrade.mv) ×2; Minh oan relAdd(VB().mo.rel), r.n||VB().mo.nDef, slice(-B.keep); khắc printed from harmK (the old `hkK` was a local of j78 → jevdoor always printed a typed 1: both the panel Minh oan row and evLine). one-core-guard PASS (0 fails; a first band table [0,0,1,2] collided with jmen → bandOff), one-core-khac / -text / -bind / -text-rule PASS, c6-cancel 0.
FAIL 3 (law 3) — FIXED: AOUT vo* Thành = «<span class="g">2 chứng cứ tội nhẹ về nàng (· 1 nhân chứng mua được)</span>» and AOUT.minhoan / the panel Minh oan row marked as gain → P16 rows read «thành: 2 chứng cứ tội … về nàng …» (evid-door #3).
FAIL 4 (law 6c) — FIXED: IT.thumao «Thư mạo bút tích» (Thư từ, il, keep; art = the Thư nhà picture via ITIMG): the «thư» outcome puts a real letter in the target's chest (gh / by = framer, pl); a palace search can find it (il, traced by e.by); Minh oan finds and burns it («thư mạo bút tích bị đốt trước mặt Cung Chính ti»); the «cài» item keeps its own former e.by and gets it back on return.
FAIL 5 (tests) — FIXED: accuse-tier real tap reads «Mức Nặng/Vừa» and sets the Tố giác up with real deeds + the pool's witness (window.__give); evid-trade seeded (mulberry32, ET_SEED) + no queued card before doAct + the npcAct deal partner pinned → 10/10 PASS; charge-smoke moved to the 3 pools (it failed 13 on 40823574 too: 8-charge expectations).

TESTS (build of this branch, served http://127.0.0.1, Fold 755x1000 + iPad 1180x820):
- evid-door.js ALL PASS ×4 (2 per size; 33 checks incl. new #1 ×6, #3 ×2, #4 ×2); MUTATE=1 → 6 FAIL; 0 page errors.
- accuse-tier.js ALL PASS iPad, Fold without shotDir ALL PASS; Fold WITH shotDir: real-tap checks PASS, 1 page error «r.updateLocalTransform is not a function» (pixi-8.5.2 render) — SAME on the reviewer's merge 40823574 with the same test, appears when kitEvidencePanel opens after the unit grid; the panel opened alone = 0 errors on this build and on LIVE → pre-existing, not this diff (FOR MAIN: a Pixi scene after heavy state mutation).
- evid-trade.test.js 10/10 ALL PASS. charge-smoke ALL PASS ×2 (and on 40823574 with the new test). dback.js ALL PASS (both sizes).
- kit-no-overlap ALL PASS (Fold + iPad). kit-std-scan REPORT_ONLY Fold + iPad: 20 vs LIVE 7914b64d 16; the 16 identical; the 4 extra = X18 on tab:story/sub2–5 «Thôi Yên La 1» = a random NPC whose SURNAME is Thôi (scanner reads it as a «Thôi» close button) — name noise.
- quickcheck.js (root = this build, old = LIVE 7914b64d index.html, interleaved, under concurrent test load): QUICKCHECK PASS · open 3227 ms · OLD SAVE OK (LIVE sổ loads + plays a buổi, 0 errors) · medians new/LIVE render 281/258, tab 641/717, buổi 2427/2078 (+17 %, < +30 %), tasks>200 48/45.
- old 8-charge evidence: evid-door «old save store {vp:2,uh:1,hd:1} → {nhe:3,vua:1}» PASS; charge-smoke «old save total 4 spread onto the real deeds' pools» PASS; an old save holding a pending PEND.vuoan / PEND.wdframe card now shows the ONE «Minh oan» button (evid-door #1).
- role-parity.test.js: 1 FAIL = 49 «new gap» rows, LINE-FOR-LINE IDENTICAL to LIVE 7914b64d's own run (full lists compared, 0 only-branch, 0 only-LIVE): staffUp, maid cx:gift / harm:accuse, hh:judge, hh:reward ×8, labels Răn dạy / Trả về Nội vụ phủ / Xin ghi công / Điều đi việc ngoài / Định tội theo chứng cứ — the pre-existing family. The 15 rows harm:frame / plant / giahoa P-ONLY that the retirement created are exempted (dev/tools/role-parity-exempt.json, reason written; same pattern as split-merge B1). Open-list note: maid:N-ONLY:maid:accuse + maid:beside closed (trim role-parity-open.json — left for the lander).

### FOR MAIN (RV-E2-11 asks, UNCHANGED — not decided here, law 16)
- «Tố giác · nặng» / «Uy hiếp · vừa» / «Giao dịch · nhẹ» door-tier words sit right under «Mức Nhẹ / Mức Vừa» evidence rows (owner 07:35Z wants to read evidence tiers at a glance): a Tố giác on a Nhẹ pool is labelled «nặng». Ask her whether the evidence door shows the door tier, or the tier of the case it will run.
- Tử tội: khi quân tuDeed / tuTgt still give tử tội besides «Nặng that really took a life» (author flag).
- «Trả chứng cứ lấy lòng» (tieuhuy) not folded (author flag).
- Witness rank plus is added only on tiers that need witnesses (Tần Nhẹ = «Nhẹ x/4», no «nhân chứng 0/1») — reads OD «on both counts» as «both counts where a count exists»; confirm.
- Find-ability (law 2 core ≤ 2 taps), measured by real tap on Fold 755x1000: Tố giác = Hậu cung → Phi tần → person → «Đủ chứng cứ tố giác ›» → «Tố giác» = 5 taps; the doors «Chứng cứ» / «Vu oan» show only on the face-to-face pop-up (after Tìm gặp). LIVE structure, not this branch — Foreman F area (c) (OD L2936).
- «Bán» (j78 banphe, LIVE face) has no odds word and Được «Bạc +, thiện cảm +», Mất «oán +» (marks, no numbers) — under KR-EVD (kit keeper) / law 3 family.
- (new, this round) her defence card lost «Nhận tội / Nhận lỗi, xin khoan hồng» (the safe light-penalty answer) by OD L2935 «ONE button Minh oan»; if she wants a safe road back it is a second tier, her call. Pixi «r.updateLocalTransform» page error (pre-existing, above).
KIT: no new part (door engine P16, kit option rows, E.back panel row); kit-tier-rows-r2 78f44451 face not merged here (not on LIVE yet; rows are data-only and read by it unchanged). KR-EVD-1..9 stay logged in dev/kit/KIT_REQUESTS.md.

### HANDOVER (E2-EVID-DOOR-2)
State: review/d-evid-door **a0eed564** (built index.html + sw.js committed; LIVE 7914b64d merged). Key code: jevdoor.js Vu oan block (voTierFor / voHit / voDo / voMinh, IT.thumao, VO_OLD chokepoints: RVGRP / BANDS / mindMenu / runAct / wdFrame / doAct, H95), jtruth PEND.vuoan + j92 PEND.wdframe (ONE Minh oan), j42 srvDoOrder plant, j2 chest row, jbal2 BAL.evtrade / BAL.vuoan. Tests: evid-door.js (#1 / #3 / #4 sections), accuse-tier.js, evid-trade.test.js, charge-smoke.js. Nothing left open in this seat.

## § E2-EVID-DOOR-3 (fix round of RV-E2-18; worker session_01DgYSWnYtBguCpJYLRyXozC, coordinator FOREMAN E2 c1 session_01DgYSWmFjnLp5RtuCoPTaY3)
PRIORITY #1 CHECK ('d-evid-door|evid-door|Minh oan'): OD 6 (L2934 3-POOL, L2935 one Minh oan, law 2 NO MULTI-STEP CHAINS) | claims D-EVID-DOOR rows, RV-E2-11 FAIL, E2-EVID-DOOR-2 done, RV-E2-18 FAIL, E2-EVID-DOOR-3 RUNNING | main 0 | review/* d-evid-door a0eed564, d-evid-door-rv2-e2 26fe937b | archive n/a — reused: jevdoor VO_OLD chokepoints, DOOR P16 + PEND.door rival path (jdf mkP("door",{r,k})), j70 ch70 rows.
KIT CHECK: reuses DOOR P16 (jone TIER), PEND.door rows (kit option rows), j70 ch70 threat-card rows; no new chip / row / frame. kit-std-scan gate (96-kit-std-scan.sh, Fold + iPad, SUBS=0): total 6 (X06 4 · X08 2) vs baseline 28 → PASS (same as RV-E2-18).
START_CTX ~4 % (40k / 1M); depth 2. Base: review/d-evid-door-rv2-e2 26fe937b + LIVE **016a8c7c** merged (3357ed22: CHANGE.txt union LIVE night-twoway line + branch lines, index.html / sw.js rebuilt; all sources auto-merged).

### FAIL 1 (law 1 regression: NPC mind menu Vu oan only at band 1) — FIXED
Cause (as the reviewer found): jevdoor stripped frame / plant / giahoa from BANDS, so the base menu (j40 add("frame") / add("plant"), j92 giahoa, jtruth frameW) never saw them and the old→vo* map had nothing to map. Fix: each band remembers its old keys (VO_BAND); the jevdoor mindMenu wrapper puts them back ONLY while the inner layers run (try/finally), then maps every old key to the vo* act of voTierFor(doer, target) (weights add up). BANDS stay clean for everyone else.
| band (bandVT pinned, motive + knows pinned) | LIVE 016a8c7c (old roads) | a0eed564 (RV-E2-18) | this branch |
|---|---|---|---|
| 1 nhỏ | frame 228/228 | vonhe 64/64 | vonhe 228/228 |
| 2 nặng | frame/plant/giahoa 228/228 | **none** 0/64 | vovua 228/228 |
| 3 sát hại | frame/plant/giahoa 228/228 | **none** 0/64 | vonang 228/228 |
(probe: 4 fresh worlds × 8 consorts × (her + 7 consorts), LIVE root index.html vs this build.)
Test (evid-door #1, rewritten): for every live consort toward her and toward each other, bands 1 / 2 / 3: the menu the old roads would give (`__voRaw` hook, same rolls) vs the real menu — wherever an old road stood, the real menu holds vonhe / vovua / vonang (the tier voTierFor gives), never an old key, never empty (the old check passed on an empty menu); hit counts per band must be > 0 (34/34 · 34/34 · 34/34). Plus «an NPC mind run at band nặng / sát hại lands Vu oan Vừa / Nặng» (spy on ACT.vovua / vonang .f) PASS.

### FAIL 2 (law 2 no chains / OD L2935: her old frame chain via j70) — FIXED, whole family
Scan of every entry into the old framing chain (grep of frame / plant / giahoa / start70 / OWN70 / j70start / plantpick / SG.K over dev/build):
| entry | before (a0eed564) | after |
|---|---|---|
| j70 threat card «Lời cảnh báo» row «Bày mưu hại nàng trước» → start70(v,"frame") → «Bày mưu» 7 rows (bài vị / búp bê / thầy cúng …) multi-week plot | open | row «Vu oan nàng trước» → ONE «Vu oan» door P16 (rival path mkP("door",{r,k:"P16"}): Vu oan · nhẹ / vừa / nặng + Thôi, one tap) |
| j70 OWN70.frame (j70Wants → «Bày mưu» card for her doAct frame) | present (doAct was caught first by jevdoor, but OWN70 kept the road alive) | OWN70 frame / plant / giahoa deleted; j70Wants(v,"frame") false |
| start70(v, frame / plant / giahoa) from any other caller | multi-step card | wrapped → P16 card (fallback «Lúc này chưa vu oan nàng được.» + Thôi) |
| jsgame scheme mini-game on frame (SG_THOI → SG.K.frame; act-card data-a="frame" / place «Vu oan» → sgpick → play → act) | chain reachable | SG.K frame / plant / giahoa removed → falls through to doAct → P16 |
| doAct plant / frame / giahoa · j2 chest · j42 servant plant · runAct · wdFrame | redirected (E2-EVID-DOOR-2) | unchanged, still redirected (evid-door #1 PASS) |
| j8 PEND.plantpick | only via doAct("plant") / j8:652 inside doAct | unreachable (doAct redirect) |
NPC side (law 1 mirror): NPC j70 plots read mindMenu → vo* keys have no M70 method, so NPCs frame through the same one-tap vo* acts too (no multi-week «Vu oan bùa ngải» plot for anyone).
Law 11 family (tables keyed by the old act, so the one-tap Vu oan keeps what the old «frame» had): voAlias() after the whole script adds vonhe / vovua / vonang to BIG (NPC plans + tells + Xảo quyệt clue), CRIME (cấm túc gate), ACAUGHT (card line «có thể bị phát giác» = voDo's real caught()), DIRTY (sent servant when not together), EMO_HARM, RT_HARM, window.MIND_MENU (jmind tag «frame»), **j70 ORD70 canh / giuchung (her defence orders now guard against Vu oan as they guarded against frame)**; j40 rash list + vo*; jmem ACT2DEED vo* → "frame" (NPC memory of being framed → mirror). Tests: evid-door #2 ×6 PASS (OWN70 / j70Wants, start70 → P16, threat row text, row opens P16 ≤3 rows one level, jsgame, alias list).

### FAIL 3 (wording: «nhét vào rương nàng» when the target is her) — FIXED, family scanned
voHit «thư» outcome: «… nhét vào rương ${t===S?"ngươi":"nàng"}». Scan (evid-door #3 new): every vo* tier × 12 draws (cài / thư / mua) with her as target (must never say «nàng») and her as doer (never her name / «Nàng …»), voDo lộ + hỏng lines, voMinh «là thật» / fail / success lines → 0 hits after (1 before: the «rương nàng» line). Other strings checked by reading: AOUT vo* / minhoan, panel Minh oan row («về ngươi»), voMinhO / voMinh («về ${fr===S?"ngươi":"nàng"}»), P16 h «Chọn mức vu oan nàng.» (her → NPC) — all right.

### FAIL 4 (evid-trade flaky 1/9) — FIXED
Root cause: the seed was set, but the world seed itself comes from crypto.getRandomValues (j52 nlSeed, also j67 rnd67, jrank), so start() drew a different world each run (3 fingerprint runs → 3 different hashes). The test now pins crypto.getRandomValues to the seeded mulberry32 before AA.scen → same world every run (3/3 same hash). **evid-trade.test.js 10/10 ALL PASS.** Same family in evid-door: the pre-existing runAct-redirect check (#1) picks the next doer when an earlier check confined the first one (was 1 flaky run in 4).

### KEPT (re-run on this build = LIVE 016a8c7c + branch, built root index.html)
- evid-door.js: Fold 755x1000 ALL PASS ×4, iPad 1180x820 ALL PASS ×4 (last 3+3 consecutive clean), 0 page errors. (Note: on the raw dev/index.html the test now stops at the real-tap step — document.scrollingElement null — on the merge BEFORE my change too; run it on the built root index.html as the reviewer did.)
- accuse-tier.js Fold + iPad (with shotDir): 28 checks PASS each; 1 page error «r.updateLocalTransform is not a function» (pre-existing Pixi, RV-E2-18 saw the same).
- charge-smoke.js ALL PASS (31) · dback.js ALL PASS · evid-trade 10/10.
- one-core / Thành pieces / thư mạo bút tích real item / Minh oan one button: evid-door #1/#3/#4 PASS unchanged. «Nhận tội» second tier stays dropped (OD L2935, law 17).
- role-parity: role-parity.test.js 1 FAIL = 25 «new gap» rows, LINE-FOR-LINE IDENTICAL to LIVE 016a8c7c's own run (0 only-branch, 0 only-LIVE; cx3:hire, labels Nội vụ phủ …); 0 rows on frame / plant / giahoa / vo* / minhoan / evidence.
- perf: quickcheck.js (root = this build, old = LIVE 016a8c7c index.html, interleaved 5 + 5, quiet box): **QUICKCHECK PASS** · open 2398 ms · OLD SAVE OK · medians new/LIVE render 292/244 ms (new runs 335/292/277…, LIVE 228/228/285… — box noise range as in RV-E2-18 276–303), tab 523/578, buổi 2213/2267 (new faster; the RV-E2-18 watch item), tasks>200 37/36, longTaskMax 2106/4023.

### HANDOVER (E2-EVID-DOOR-3)
State: review/d-evid-door **9054637e** (LIVE 016a8c7c merged, built files committed). Key code: jevdoor.js (VO_BAND + mindMenu wrapper with __voRaw hook; voDoorCard / OWN70 / start70 / SG.K / voAlias block), j70.js thrOpts70 row, j40 rash list, jmem ACT2DEED, tests evid-door.js #1–#3 + evid-trade crypto seed. Nothing open from RV-E2-18. Old FOR MAIN asks of RV-E2-18 unchanged (not decided here, law 16).

## § E2-EVID-DOOR-4 (fix round of RV-E2-23 FAIL 1; worker session_01DgYSWoshJ3e7sQ9WE9x8vg, coordinator FOREMAN E2 c3 session_01DgYSWm6eLUGEUK9U7eZ6fw)
PRIORITY #1 CHECK ('Vu oan|Minh oan|evid-door|kitHintSign|chứng cứ về nàng'): OD law 3 (18/11 ~09:20Z, 30/11 ~01:24Z) + Vu oan rulings (L2934/L2935) | main none (unit not LIVE) | review/* d-evid-door 9054637e, d-evid-door-rv3-e2 0c850e3e (base), lc51-b 5c674f50 | claims E2-EVID-DOOR-4 = me. Reused: the kit's own reading (jk2b kitHintPhrase «nắm (thêm) N chứng cứ về …» story rule, jdback «nàng mất N món đang nắm về ngươi» wording) — no kit code touched.
KIT CHECK: reuses DOOR P16 (jone TIER), PEND.door / PEND.dbask / PEND.wdframe / PEND.vuoan option rows, j70 ch70 rows, j79 kitEvidencePanel (kaRows, button.opt) — data/wording only. kit-std-scan gate (96-kit-std-scan.sh, Fold + iPad, SUBS=0): total 6 (X06 4 · X08 2) vs baseline 28 → PASS (unchanged).
Depth 4, START_CTX ~4 %. Base review/d-evid-door-rv3-e2 0c850e3e (= origin/main e4aca93f + review/lc51-b 5c674f50 + review/d-evid-door 9054637e). ⇒ this unit LANDS ONLY WITH / AFTER review/lc51-b.

### Cause (FAIL 1)
jk2b kitHintSign() runs kaSent() on the plain words of each Thành piece; «2 chứng cứ tội nhẹ về nàng» carries «tội» → coloured as a LOSS (−1) → kitHint put it in «nhưng …» / dropped it, so the face's THÀNH kept only the runner's «tin cậy <cung nữ> +++» (Nhẹ, or «chẳng được gì» when no runner was free / high Tâm cơ) and «một nhân chứng mua được» (Vừa / Nặng). The AOUT span also held « · », and jaudit tin() splices «· Chủ tin …» at the FIRST « · » → the raw line duplicated «1 nhân chứng mua được». The kit's own rule keeps «nắm (thêm) N chứng cứ về <người>» in its own words (kitHintPhrase pattern «sw») → fixed in DATA (law 9: no kit change, no KIT REQUEST needed).

### Fix (data / wording only)
| place | before | after |
|---|---|---|
| jevdoor AOUT vonhe/vovua/vonang (P16 card, Hậu cung + face-to-face) | `<g>2 chứng cứ tội nhẹ về nàng · 1 nhân chứng mua được</g>` | `<g>nắm thêm ${BAL.vuoan.n} chứng cứ về nàng (mức ${T})[ và ${wit} nhân chứng mua được]</g>` — one piece, no « · » |
| j70 «Lời cảnh báo» row «Vu oan nàng trước» | «một lần bấm, chọn mức Nhẹ · Vừa · Nặng: nàng mang tội, ngươi nắm chứng cứ về nàng» | «nắm thêm chứng cứ về nàng (chọn mức Nhẹ, Vừa hay Nặng)» |
| jevtrade etOut muachung / doichung, her own proof (P11 L2 Mua / Đổi) | «lấy lại N chứng cứ về ngươi, đốt đi» | «nàng mất N món đang nắm về ngươi, bị đốt» (jdback wording) |
| jdback PEND.dbask «Nhận đổi» (NPC → her) | «<tên> trả 1 chứng cứ về ngươi» | «nàng mất 1 món đang nắm về ngươi» |
| jdback PEND.dbask «Không bán» / «Không đổi» | «giữ N chứng cứ về <tên>» | «vẫn nắm N chứng cứ về nàng» |
| j92 PEND.wdframe «Minh oan» hint | «cách: … · minh oan được thì …» | «minh oan được thì … · cách: …» (same order as PEND.vuoan) |
| jevdoor L1 «Giao dịch» fallback (all ways locked) | «thành: Mua · Bán · Đổi chứng cứ» (kit cut to «Mua, Bán») | «thành: mua / bán / đổi chứng cứ» |

### LAW 11 scan — dev/test/evid-card-scan.js (NEW; reads the RENDERED #modal face, never the raw line), hint level 0 / 1 / 2 (S.tamco 0 / BAL.hintMid / BAL.hintSharp)
Family: P16 «Vu oan» (her), j70 threat card (her), PEND.vuoan + PEND.wdframe «Minh oan» (NPC framed her), Chứng cứ panel of the framer (Minh oan row + door rows, NPC → her), P11 «Chứng cứ» L1 (her), P11 L2 Mua / Bán / Đổi by a REAL tap (panel → Giao dịch), NPC offers dbask «Mua lại» / «Đổi chác», and the result of her Vu oan tap (Nhẹ / Vừa / Nặng, forced success). Checks: G no cost-only face («chẳng được gì» beside a Tốn) · P her real proof / witness gain named · D no «·» inside a chip, no clause twice · R result names pieces + tier (+ witness).
| card (lv 0 shown; lv 1 / 2 same verdict) | BEFORE 0c850e3e — rendered Được / Thành | AFTER — rendered Được / Thành |
|---|---|---|
| P16 Vu oan · nhẹ | «tin cậy <cung nữ> +++» or «chẳng được gì» (G P) | «nắm thêm hai chứng cứ về nàng ta (mức nhẹ), tin cậy <cung nữ> +++» |
| P16 Vu oan · vừa / nặng | «tin cậy … +++, một nhân chứng mua được» (P) | «nắm thêm hai chứng cứ về nàng ta (mức vừa / nặng) và một nhân chứng mua được, tin cậy … +++» |
| j70 «Vu oan nàng trước» | «một lần chạm, chọn mức Nhẹ, Vừa» + Mất «Nặng: nàng ta mang tội, ta nắm chứng cứ về nàng ta» (P) | «nắm thêm chứng cứ về nàng ta (chọn mức Nhẹ, Vừa hay Nặng)»; Mất «lộ: ta mang tội vu oan giá họa (tội vừa)» |
| PEND.wdframe Minh oan | «cách: xin Cung Chính ti tra xét · minh oan được …» (D) | «minh oan được thì kẻ giá họa bị lộ» |
| PEND.vuoan Minh oan · panel Minh oan row | «minh oan được thì kẻ vu oan bị lộ, bị phạt» · «chứng cứ vu oan về ngươi bị hủy» | unchanged (right) |
| P11 L2 Đổi (her proof back) | «Chứng cứ +, đốt đi» (P: reads as if she GAINS proof) | «nàng ta mất một món đang nắm về ta, bị đốt» |
| P11 L2 Mua (dbmua) / Bán | «nàng ta mất một món … (tội nhẹ)» / «Bạc +++, thiện cảm ++» | unchanged (right) |
| dbask «Nhận đổi» | lv0 «Chứng cứ +», lv2 «Chứng cứ về <the holder> +» (wrong person) | «nàng ta mất một món đang nắm về ta» |
| dbask «Không bán» / «Không đổi» | «Chứng cứ +» (fake gain) | «vẫn nắm bốn chứng cứ về nàng ta» |
| P11 L1 Giao dịch / Uy hiếp / Tố giác | right | unchanged |
| result after her Vu oan tap ×3 | «… nhét vào rương nàng: 2 chứng cứ tội nhẹ về X» / «… 2 chứng cứ tội vừa về X · 1 nhân chứng» | unchanged (already names pieces + tier + witness) |
Scan totals: **BEFORE Fold 755x1000 12 FAIL · iPad 1180x820 13 FAIL → AFTER ALL PASS both**, 0 page errors (the dbask wrong-person / fake «Chứng cứ +» rows were found by reading the scan rows; fixed too).
Note for B-KIT-ROWS-5 (not blocking, no request): a gain kept «in its own words» (kitHintPhrase story) renders in the neutral ink, not green; the face is still clear (law 3 needs the words). Kit keeper's call.

### Tests (built root index.html of this branch)
- evid-card-scan.js Fold 755x1000 ALL PASS · iPad 1180x820 ALL PASS (0 page errors).
- evid-door.js Fold ALL PASS · iPad ALL PASS (#3 tightened: Thành = «nắm thêm N chứng cứ về nàng (mức …)», no « · » inside a gain span).
- dback.js ALL PASS · evid-trade.test.js ALL PASS · charge-smoke.js 0 FAIL, 0 page errors · one-core-guard / -text / -khac / -bind / -text-rule PASS · kit-std-scan gate PASS (6 vs 28).
- Shots (scratch only, looked at): P16 Fold lv0 + iPad lv2 — all three tiers show the pieces (+ witness), Tốn / Thành / Kèm / Bại + odds word, no overflow, no cut text; her tap sends a free runner (notice «… đã đi vu oan …», the result comes back with the runner — the same voDo string the R check reads).
- QUICKCHECK (node dev/tools/quickcheck.js, new = this branch 97ec6aeb root build, old = origin/main e4aca93f index.html, interleaved 3 + 3): **QUICKCHECK PASS** · open 2054 ms · **OLD SAVE OK** · medians new/live render 306/290 ms, tab 574/505 ms, buổi 2334/1889 ms, tasks>200 41/42, longTaskMax 2975/3296. This commit only changes 8 text lines; the buổi gap is the base (main + lc51-b + unit, RV-E2-23 measured 1731/1677 on a quieter box) — for the lc51-b landing watch, not this fix.
- Full quickcheck.sh: the gate set ran past my 25-min bound (button-crawl etc.); its one gate fail LOOK-FAMILY («Tâm trạng · Ngươi» panel covered by a «Tiền truyện» story card) re-run alone on this build: **LOOK-FAMILY PASS** (Fold + iPad, 0 page errors) → flaky, not this change. kit-std-scan gate PASS (above).

### RESULT
review/d-evid-door **97ec6aeb** (fast-forward of 9054637e → RV merge 0c850e3e → this fix; built files committed). Files: dev/build/jevdoor.js, j70.js, jevtrade.js, jdback.js, j92.js (text only), dev/test/evid-card-scan.js (new), dev/test/evid-door.js (#3). No kit code, no BAL change (numbers print BAL.vuoan n / T / wit), no KIT REQUEST.
LAND: only WITH / AFTER review/lc51-b 5c674f50 (the branch now holds main e4aca93f + lc51-b).
FOR MAIN asks of RV-E2-18 / RV-E2-23 unchanged (not decided here, law 16).

### HANDOVER (E2-EVID-DOOR-4)
Done; nothing open. Next = reviewer of FOREMAN E2 on review/d-evid-door 97ec6aeb: run `node dev/test/evid-card-scan.js file://<wt>/index.html 755 1000` and `… 1180 820` (reads the rendered card at hint 0/1/2).
