# E-N3-THAI — «Giữ thai» guard + one Cầu tự set + Thái y info (Foreman E ROOT c4)

session_018GAZkAVFadDx2bUaZ4E4nQ · depth 6 · START_CTX ≈ 3 % (get_session reads 0; own estimate ~30k of 1M). Model opus.
PRIORITY #1 CHECK ('giữ thai|hại thai|cầu tự|bài thuốc|an thai|bắt mạch'): OD 6 (L627 «Mời thái y bắt mạch … with an equivalent non-bạc road», L1398-1399 miscarriage risk, L2759/2762 Cầu tự never a card, L2875 PREG-CARD) | ledger 0 | claims: E-N3-THAI only | main: j8.js:194 ACT.musk, j8.js:71 oSee / :163 caughtOdds, jagacts3.js:28-30 + :68 + :85 An thai (her + NPC), j2.js:48 Cầu tự, j2.js:85 An thai card, j2.js:196 Xin HH che chở, j2.js:207 Bài thuốc (Thái y viện), jact2.js:57 Cầu con (Nguyên tiêu), j8.js:320 item Thuốc an thai (it.ant), j70.js:238 «Đề phòng», jthaiy.js:130-160 bắt mạch ×3 wordings, j9.js:172 pond push, j8.js:360 taint xạ hương, jpoison.js:53 pgGuard (reads oSee) | review/*: review/preg-card(-rv213) f2dac69c = my base (PREG-CARD «Báo hay giấu thai», not landed) — not duplicated, its chip/card untouched.
Branch: review/e-n3-thai from origin/review/preg-card-rv213 f2dac69c (= LIVE a2e40e74 + PREG-CARD + PREG-DUE r3).
KIT CHECK: reuses the Hành sự deck card (Tốn / Thành / Bại / Kèm rows), the event choice card opts (fx + x, as PREG-CARD), the kit tier title form «<việc> · nhẹ|vừa|nặng» (review/talk-merge TS.title form), oddsChip words. No new part.

## What the code does today (finding)
- Every hại-thai road by others runs through ONE detection: `caughtOdds(a,t,ps)` → `oSee(t,ps)` (j8.js:71/163): ACT.musk «Bỏ xạ hương» (j8.js:194) is stopped ONLY by that roll; jpoison «xạ hương» reads oSee via pgGuard. No other guard exists.
- «An thai» (card j2.js:85, item Thuốc an thai j8.js:320, NPC jagacts3.js:68) sets `anthai=1` = natural miscarriage risk ½ (j8.js:491 / jkh.js). It does **nothing** against hại thai.
- j70 «Đề phòng» on a musk plot adds `p.g`, which reaches the act as `__err`; ACT.musk has no odds (`o:()=>null`), so for hại thai it is **dead** (no effect).
- So she has NO direct guard of her pregnancy (law 1 gap, btn-count §v2.3 B).

## BEFORE → AFTER (table before code; MAIN 213 order)

| matter (one result kind) | before (buttons · where · taps) | after: ONE flat set ≤3 (where · taps) | outcome variants kept (auto-pick: most useful to her now, never heavier than the tier) |
|---|---|---|---|
| **Giữ thai** (guard of her pregnancy) | «An thai» card (Hành sự, natural risk only) · item «Thuốc an thai» (Rương, same result) · «Tự bào chế thuốc an thai» (same card, Y ≥ 4) · «Xin Hoàng hậu che chở» (HH pop-up, all harm, not pregnancy) · j70 «Đề phòng» (dead for musk) · «Mời làm thái y tâm phúc» (Thái y viện) — no button guards the pregnancy against hại thai | **Nhẹ «An thai» · Vừa «Canh giữ long thai» · Nặng «Xin che chở long thai»** — Hành sự deck while pregnant (1 tap), the pregnancy chip «Mang thai» card (2 taps), Thái y viện pop-up while pregnant | Nhẹ: dùng Thuốc an thai in her chest (no bạc) / tự bào chế (Y ≥ BAL gate, Sức) / mua thuốc (bạc) → natural risk ½ + guard Nhẹ · Vừa (bạc): thái y tâm phúc sắc thuốc (if she has one) / ma ma thử từng bát canh (trusted maid) / không nhận đồ ai tặng → guard Vừa for BAL weeks (+ An thai) · Nặng (odds, regard gate): Hoàng hậu or Thái hậu, whoever likes her more → guard Nặng + «che chở» (S.shield, harm ½ frequency, the existing mechanic) |
| — effect | — | guard tier = `BAL.gthai.see[tier]` added inside **oSee(t, ps)** while pregnant → the ONE caught odds (caughtOdds, jpoison pgGuard) — no second odds function; a planted xạ hương item in her chest is found by the same oSee roll (Vừa+); pond-push loss roll = `BAL.gthai.pond[tier]` (was a typed 60) | j70 «Đề phòng» on a musk plot = runs the Vừa guard (same result kind) |
| — NPCs (law 1) | NPC An thai only (par3 provider) | the same 3 acts for every pregnant consort (par3 provider, same functions, same BAL); her plots against them meet the same guard | NPC variant = best for her (the NPC) |
| **Cầu tự** (easier conception) | «Cầu tự ở Phụng Tiên điện» (Hành sự, 1 tap) · «Bài thuốc dễ thụ thai» (Thái y viện only, ≥4 taps) · «Cầu con» (Nguyên tiêu lantern only) — 3 roads, 1 result | **Nhẹ «Cầu tự» · Vừa «Bài thuốc dễ thụ thai» · Nặng «Cầu con»** — Hành sự deck while not pregnant (1 tap); Thái y viện pop-up keeps Bài thuốc | Nhẹ = pray (BAL.tw.pray / prayO) · Vừa = fert (BAL.ag.cx2.fert; deck variant «sai người sang Thái y viện») · Nặng = pray + fert together, dearer (BAL.gthai.cau): variant «Thả đèn cầu con» on the Nguyên tiêu night (cheap) / «Lễ cầu con» at Phụng Tiên điện; the festival panel option stays (same act) |
| **Bắt mạch** (Thái y) | 3 wordings: «Mời thái y bắt mạch» · «Sang Thái y viện xin bắt mạch» · «Xin bắt mạch» | 2 roads, 2 fixed names everywhere: «Mời thái y bắt mạch» (bạc) · «Xin bắt mạch» (Sức, non-bạc twin; OD L627 asks for both) — deck, physician card, nausea card, Thái y viện | — |
| **Thái y info** (mạch án, next visit, thai state) | Hậu cung › Cung nhân › thái y card (≥4 taps) | the pregnancy chip card (1–2 taps): thai tuần/tháng, last pulse verdict, next visit, guard state + how long, Hiểm sinh nở word | — |

No feature cut. Every new number is a BAL key (`BAL.gthai.*`); every face prints Tốn / Được / Mất + odds word; every result names the variant and the change.

## RESULT — RV READY review/e-n3-thai d140ee58 (base review/preg-card-rv213 f2dac69c)

Files: new `dev/build/jgthai.js` (assembled last) · `BAL.gthai` (jbal2 end) · j2 (deck sets, Thái y pop-up) · j19 + jk3 (chip / Ân sủng cell → «Long thai» card when the pregnancy is not hideable; hideable keeps PREG-CARD) · j70 (Đề phòng on a musk plot = Vừa guard) · j9 (pond loss BAL.gthai.pond, was typed 60) · j24 (defence list names the guard) · jstagehere (Cầu tự faces walk to tn) · «Sang Thái y viện xin bắt mạch» → «Xin bắt mạch» in jthaiy/jact2/jone/jfcond/jstagehere + 6 test/tool files · test `dev/test/gthai.test.js` · act-audit scenario «thai».

**Robot life — hại thai vs guard (ACT.musk «Bỏ xạ hương», a real rival, ×400 each, gthai.test.js):**

| guard | oSee (her caught odds) | Fold: stopped / 400 | iPad: stopped / 400 |
|---|---|---|---|
| none | 6 / 25 (two lives) | 19 | 82 |
| Nhẹ An thai | +8 | 62 | 134 |
| Vừa Canh giữ long thai | +20 | 107 | 191 |
| Nặng Xin che chở long thai | +32 (+ che chở: harm frequency ½, j24) | 153 | 224 |

NPC (law 1): a pregnant rival's provider offers «cx3:gt2» (needs-driven); run → «Thượng Quan Tư Dao canh giữ long thai: đóng cửa không nhận đồ ai tặng… bậc vừa, 6 tuần», her oSee 31 → 51.

**Tests (all on this branch build):** gthai.test.js ALL OK (Fold 755x1000 + iPad 1180x820: Cầu tự set, Giữ thai set, chip → Long thai card real tap, tap 2 runs Vừa, robot trial, NPC, old save without gt fields, Cầu con runs, 0 page errors) · preg-card.js PASS · illness-cure.test.js 79 ok / 0 FAIL · act-audit «thai» Fold: 0 page errors, ③ result names the variant + numbers (e.g. «Ngươi canh giữ long thai: đóng cửa không nhận đồ ai tặng… Canh giữ bậc vừa, 6 tuần.»); its «HIỆU ỨNG ẨN» on the Tốn bạc row hits every bạc act in this build (Hối lộ KSP, Dưỡng nhan, Phát bạc …) = harness baseline, not this change · kit-std-scan REPORT_ONLY: 16 hits, all on tab:court (X06 bare odds word, X08 ellipsis), none on the changed doors.
KIT CHECK: reuses deck act card (Tốn/Thành/Bại/Kèm rows), event choice plaques (the Long thai card renders as 5 kit plaques with art), odds chip word, tier title form «· nhẹ|vừa|nặng». No private part. Plaque face prints Tốn + odds only (Được/Mất after lift) = the known kit job B-KIT-ROWS (btn-count ②.a), not a new request.

**Find-ability (btn-count v2/path.js, real taps from home, built root index.html):**

| act | Fold | iPad |
|---|---|---|
| An thai · nhẹ / Canh giữ long thai · vừa / Xin che chở long thai · nặng (Hành sự) | 1 + scroll ✓ | 1 + scroll ✓ |
| same three + Mời thái y / Xin bắt mạch (chip «Mang thai» → Long thai card) | 1 ✓ | 1 ✓ |
| Thái y info (mạch án, next visit, guard, hiểm sinh nở) on the Long thai card | 1 ✓ (was ≥4) | 1 ✓ |
| Cầu tự · nhẹ / Bài thuốc · vừa / Cầu con · nặng (Hành sự) | 1 + scroll ✓ (was random pool / ≥4 / festival only) | 1 + scroll ✓ |
(Fold G2/C2 missed once in the batch = the deck-toggle noise btn-count noted; re-run alone: 1 ✓.)

**Honest limits:** (1) at a place stage with an activity open, the chip card waits (DIALOG-ORDER jdayq) until she leaves — the same for PREG-CARD's card (measured), pre-existing. (2) Xin che chở win shows Thái hậu +1 real against BAL hhShield.w 3 (regard scaling of the existing road). (3) act-audit run on Fold only (≈10 min/run); iPad covered by gthai.test.js + path.js. (4) Giấu thai pregnancies: NPC guard acts only after announcement (an NPC hiding hers does not guard openly), her own set is shown either way.
Handover: none needed (work done). Worktree /home/user/wt/n3thai.

## E2 successor — E2-N3-THAI-2 (session_01DgYSWpPtVt9QUQqwQWzqa8, depth 1, START_CTX ≈ 6 %)
PRIORITY #1 CHECK ('Giữ thai|Cầu tự|e-n3-thai'): OD 5 | ledger 0 | claims 8 | main 15 | review/e-n3-thai d140ee58 (predecessor, pushed after the 06:20Z re-check) | PREG-CARD + PREG-DUE LIVE 2f501f8d — stacked, not duplicated.
- 06:20Z re-check: branch not on origin → started a rebuild from the table on LIVE; at first push the predecessor's d140ee58 had landed. Law 13: **kept d140ee58 as the work**, dropped my duplicate (local ref n3-mine only, never pushed).
- **0d2371b0** merge LIVE 93b74df9 (built-only conflicts index.html / sw.js → rebuilt).
- **5421ec9d** law 1 regression fix: `dev/test/ag-par3.js` FAILED «An thai card (pregnant) = P3C.anthai(S)» on d140ee58 (her Nhẹ was gtNhe, the NPC's Nhẹ the old P3C.anthai + a wrapper = two builders). Now `P3C.anthai = gtNhe`: ONE Nhẹ builder (chest item / own medicine / bought) for her deck, the Thái y pop-up and the NPC deed cx3:anthai.
- **ee2ff664** law 3: act-audit «thai» showed «Xin che chở long thai · nặng» THÀNH with an EMPTY result sentence (go wrote `a.rs` on the builder's object, the run uses a copy). go / fail now write `this.rs` / `this.rf` and her log line names the variant + numbers («Thái hậu nhận lời che chở long thai của ngươi: canh giữ bậc nặng 9 tuần, 2 tháng phi tần khó hại.»). Site rebuilt.
- Tests on ee2ff664 (LIVE 93b74df9 base): gthai.test.js exit 0 (20 ok, Fold + iPad; robot stopped unguarded 36 · nhẹ 64 · vừa 104 · nặng 158 / 400 Fold) · ag-par3 ALL PASS · preg-card PASS · preg-due PASS · illness-cure.test exit 0 · thaiy 27/49 = LIVE baseline 27/49 (same pre-existing fails) · act-audit «thai» Fold 755x1000: 0 page errors, every Giữ thai row runs win + lose with the card's Tốn (soft-fail «Bại» on the sure rows = the existing odds-cap rule BAL.odds.hi) · KIT-STD-SCAN FAIL 16 (2 rules) = LIVE's 16 (same as E-N2-NIGHT measured), none new.
- For the reviewer: overlap with PREG-ROADS b4e2e427 / CONC-UP3 (misX .62→1.5) on the an-thai miscarriage halving — check together (FOREMAN_E_STATUS 06:27Z / 06:46Z lines).
RV READY review/e-n3-thai ee2ff664.

## E2 successor — E2-N3-THAI-3 (worker, opus, START_CTX ≈ 4 %) — RV-E2-9 FAIL 1..4 fixed → RV READY review/e-n3-thai 43e2fbeb
PRIORITY #1 CHECK ('Giữ thai|Cầu tự|e-n3-thai'): OD 5 | ledger 0 | claims 8 | main 15 | review/e-n3-thai ee2ff664 + review/preg-roads 35572c6e → **review/preg-roads-rv-e2 a97a240c (RV-E2-6 PASS; Foreman E2 order 09:01Z)** | conc-up3 c3df7401 not stacked (separate) | reuse, no new system.
**BUNDLE: review/e-n3-thai CARRIES PREG-ROADS (a97a240c merged in, on LIVE fc86f259). They land together in one bundle.**
Commits: cbd3a8cc fixes · aac7639d merge LIVE e4d1082a · 43e2fbeb merge a97a240c (LIVE fc86f259) + jact2 door. Conflicts were built files / assemble.py (list = other side + jpregroads, jgthai), except j2 deal() (= FAIL 1, solved by the fold).

| FAIL | fix |
|---|---|
| 1 law 2: Giữ thai set + «Xin ngự y chăm thai» = 4 buttons one matter; 2 chest searches; 2 halvings multiply | «Xin ngự y chăm thai» = the **Vừa variant «ngự y chăm thai»** of «Canh giữ long thai · vừa» (jgthai gtVuaWay / gtNgy): auto-picked first when the court physician can take a KNOWN pregnancy he does not care for yet and she has his price (pgCanCare / pgCareCost); face Tốn Bạc = pgCareCost · Được «thái y chăm thai: rủi ro động thai còn một nửa đến ngày sinh; …» · Kèm «ông bị mua chuộc thì thai dễ sảy (… mỗi tháng)» (badX kept); otherwise the old ways (thái y tâm phúc / cung nữ nếm / đóng cửa). Standalone deck card removed (j2). j75 «Báo tin, xin ngự y chăm thai» and the NPC monthly hire (pgNpcCare) call the SAME gtNgy (law 1). ONE chest search = jgthai **gtSoat** (xạ hương taken out as tang vật, ilGone «evid», BAL.gthai.ev pieces vs the giver), called by the guard (taintHit, Vừa+) and the ngự y visit pool (jpregroads' own copy removed; BAL.pgRd.care.taintEv → BAL.gthai.ev). **No stacked halvings:** j8 pregMonthP an thai (BAL.gthai.anX, was typed /2) and an HONEST ngự y (riskX) → ×min; a bought one still worsens (×anX×badX). jact2 Hành sự door «An thai» → «Giữ thai» = the 3 tier buttons; /^Xin ngự y chăm thai$/ kept in its m list (E2 ask; no such card is dealt now); «Báo tin có thai» (PREG-CARD matter, own chip card) stays its own card so the door opens ≤3. npc-purpose-scan PASS (419 rows). |
| 2 law 2: «Long thai» door 5 buttons | door = An thai · nhẹ / Canh giữ long thai · vừa / Xin che chở long thai · nặng + Lui; bắt mạch moved OFF this door (Thái y door, deck H5, nausea card unchanged = same everywhere); one info line names where bắt mạch is. |
| 3 law 4/11: j9 «Ngáng chân» roll(25) | `BAL.gthai.trip[guard tier]` = [25,20,15,8] (old 25 at [0], pond twin's ratios), her + NPCs. Scan of every pregnancy loss by another's hand (`grep '\.preg=0'`): musk j8 (oSee ✓) · taint j8 (gtSoat ✓ Vừa+) · jpoison xạ hương (pgGuard ✓) · pond j9 ✓ · trip j9 ✓ now · jcoopworld preg0 (friend's musk → oSee on the mirror ✓ with FAIL 4). Weather slip / jkh / own abortion are not hại thai. |
| 4 law 1 co-op | jcoopworld famLive + famIn + friend build carry gt / gtTo while the pregnancy is shown (old blobs: absent = 0); the week is a world key (turn/tuan), so gtTo reads the same on both seats. |

**Whole-pregnancy NATURAL loss (robot, j8 pregMonthP real rolls, 4000 pregnancies each, Sức 90, jkh extra causes off):**

| | misX LIVE .62 | misX 1.5 (conc-up3) |
|---|---|---|
| no guard | 20.0 % | 42.0 % |
| An thai every month | 10.6 % | 25.1 % |
| ngự y only | 10.7 % | 23.5 % |
| An thai every month + ngự y (RV stack had ≈15 % at 1.5) | 10.3 % | **23.9 %** (not under LIVE's 20 %) |
| ngự y bought | 28.3 % | 56.6 % |

**Tests on 43e2fbeb:** gthai.test.js ALL OK Fold + iPad (new checks: door = 3 + Lui; ngự y = Vừa variant with real Tốn/Kèm → care on, guard 2, bạc −pgCareCost, one-line named result; no standalone card; after hire the Vừa falls back to the old way; ×min / ×anX×badX on the rolled odds; guard gtSoat takes a planted xạ hương out; trip rolls BAL.gthai.trip[0..3]; co-op source carries gt/gtTo; robot hại thai Fold unguarded 79 · nhẹ 119 · vừa 173 · nặng 239 / 400; old save without gt fields OK; 0 page errors) · preg-roads PASS (test updated: act = Vừa variant, one-line result) · preg-card PASS · preg-due PASS · ag-par3 ALL PASS · npc-purpose-scan PASS · act-audit «thai» Fold + iPad: every Giữ thai row runs win + lose, 0 page errors, ③ names the variant + numbers («Ngươi canh giữ long thai: thái y Trương Hoài Nhân nhận chăm thai đến ngày sinh, rủi ro động thai còn một nửa; …»); soft «Bại» on sure rows = odds cap (BAL.odds.hi); iPad lose rows show a late invite card over the result (harness); «no option» only on unrelated tier doors.
**Find-ability (real taps, served built root):** Fold + iPad — the 3 Giữ thai + Cầu tự · nhẹ / Cầu con · nặng: Hành sự 1 tap + scroll ✓; chip «Mang thai» → Long thai → Vừa 1 tap ✓; no «Xin ngự y chăm thai» anywhere; 0 page errors.
**Old save + perf (quickcheck vs LIVE fc86f259, 5 interleaved pairs, iPad CPU throttle):** old save ok · medians new/live: render 388/424 ms · tab 760/800 · buổi 3452/2841 (+21 %, inside gate, known ±25 % noise) · tasks>200 100/90 · worst task 5133/4571 (inside the vs-live limit). Tool verdict FAIL only on ABSOLUTE ceilings that LIVE breaks on this box too (LIVE day lives tasks>200 = 82/75/36/105/110 vs ceiling 72; LIVE worst task 5301 > 5000). Unthrottled per-card probe of the tú nữ days: same cards, same times as LIVE (Thái hậu card 350–470 vs 330–360 ms).
**Honest limits:** (1) the ngự y variant's price is preg-roads' pgCareCost (BAL.thy.cost[rank]×4 = 24…140 bạc): at high ranks the Vừa costs more bạc than the Nặng gift (50) — a BAL ladder call for E2 (preg-roads numbers untouched). (2) NPC provider offers cx3:gt2 only when its needs say so (unchanged); NPCs also hire ngự y monthly via the same gtNgy. (3) bắt mạch bạc / Sức roads (OD L627) stay two buttons on the Thái y door and deck H5 — merging them everywhere is a separate law-11 job if E2 wants it.
RV READY review/e-n3-thai 43e2fbeb.

**Update (Foreman E2 BAL call, law 2 cost ladder) → RV READY review/e-n3-thai fde6202d:** Nặng gift = max(BAL.gthai.n.bac 50, ⌈pgCareCost × BAL.gthai.n.cx 1.25⌉). gthai.test row per rank (Fold + iPad): Tốn bạc Nhẹ 20 < Vừa (ngự y) 24/32/40/48/60/80/100/140 < Nặng 50/50/50/60/75/100/125/175 at ranks 0..7. gthai ALL OK, preg-roads PASS, ag-par3 ALL PASS.
