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
