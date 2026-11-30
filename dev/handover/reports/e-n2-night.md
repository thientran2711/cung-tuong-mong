# E-N2-NIGHT — nights find-ability (TASKS_OPEN N2, area (c) nights) — worker of Foreman E ROOT c4

Session session_018GAZkCDFEHkpYgoJH7hK8F · depth 6 (limit 8) · START_CTX ≈ 4 % (get_session reads 0; own estimate) · roll at 44 %, ceiling 60 %.

PRIORITY #1 CHECK ('chặn ngự giá|tranh đêm|đêm nay|nfParked|Xin ân điển'): OD L1479 (16/11 22:45Z NIGHT RULE FINAL), L1478 (22:10Z), L1482 (22:50Z Giữ chân), L2722 + L2733 (27/11 00:54Z 6 Emperor moves, 01:05Z «Ok làm như khuyến nghị»), L2716 (00:42Z go-where-he-is), L2897 (variants kept) | main LIVE a2e40e74: jnf.js:66-76 (ACT.steal/road ok forced false unless nfParked), jnf.js:241-259 (10-s modal), jamove.js:86-96 (ACT-MOVE-6 HT pop-up: Chặn ngự giá + Xin ân điển + Đút lót), j2.js:70-73, 187, 214-216 | review/* none for N2 (coop-night-* = co-op relay, kit-night-strip = kit) | claims none.
KIT CHECK: reuses the existing act objects (talkOpts / doorRaw) + the Hành sự deck card + pcard plaques; no new part. Plaque face Được/Mất = KIT job of B-KIT-ROWS (already requested by Foreman E 05:27Z).

## ⛔ STOP (law 16) — owner ruling parks Tranh sủng / Chặn ngự giá outside the flip

Brief item 2 asks: «if an owner ruling parked it, STOP and write the line to Foreman E». It did:

- **OD L1479 (16/11 ~22:45Z, owner verbatim):** «cái nút tranh sủng và chặn ngự giá này loại bỏ hẳn ra khỏi hành sự luôn. Chỉ xuất hiện ở trong cái option lật thẻ bài thôi … Cái option tranh sủng hoặc là chặn ngự giá không tốn sức, không tốn khắc đi. Chỉ có được và mất thôi.» and «Phải quyết định trong vòng 10 giây thôi» → RULE: (2) Tranh sủng and Chặn ngự giá are REMOVED from Hành sự / every act list; they exist ONLY inside the card-flip scene; (3) a forced choice with a 10-second countdown.
- jnf.js:66-76 is exactly that rule in code (not a bug): `ACT.steal/road.ok()` = false unless `nfParked()` (co-op thin room).
- **But a later approval contradicts it for Chặn ngự giá:** OD L2722 (27/11 ~00:54Z MAIN REC) lists six Emperor moves, including «(4) Chặn ngự giá (bold, risky)» and «(6) Đút lót lật thẻ». The owner approved it at L2733 (27/11 ~01:05Z): «Ok làm như khuyến nghị … 6 tranh-sủng moves». ACT-MOVE-6 (jamove.js:91-94) built that button, but it gates on `ACT.road.ok`, which jnf forces false. The flip also only happens at the END of tối, so the button is grey by design, with the reason «chỉ khi đêm nay ngài đã lật thẻ người khác».
- «Tranh sủng» (the Nặng of the brief's set) is in NO later owner row. Only the flip scene has it.

So the brief's item 1 (a non-timed «Đêm nay» set: Nhẹ Đút lót · Vừa Chặn ngự giá · Nặng Tranh sủng) and item 2 (revive both as doors) would change an owner rule (L1479 (2)+(3)). I did NOT code it.

**Question for the owner (via Foreman E → MAIN):** two owner rows disagree. 16/11 22:45Z says the night acts exist only inside the 10-s flip. 27/11 01:05Z approved «Chặn ngự giá» as one of six Emperor moves. Which one holds? There are two options. Both reuse the SAME acts and the same resolve (no new mechanic, law 18):
- **(A) recommended: «Đêm nay» = pre-choose tonight's flip answer.** One 1-tap card (Hành sự, Sủng tab) any time before the flip. It shows the flat set Nhẹ «Đút lót lật thẻ» (as today) · Vừa «Chặn ngự giá» · Nặng «Tranh sủng». Picking Vừa or Nặng stores her answer (S.nfX pre-pick). At the flip the 10-s modal still plays, but it starts on her pick instead of «Thôi». She can change it in the 10 s, and the timeout keeps her pick. If she herself is flipped, the pre-pick is ignored and she gets «Giữ chân» as today. No khắc and no Sức, the same as the flip choice. NPCs still choose at the same tick (L1478). The pre-pick is blind (she does not yet know who is flipped), and the face says so: «nếu đêm nay thẻ người khác được lật».
- **(B) keep L1479 as is:** the night acts stay only in the 10-s modal. «Chặn ngự giá» leaves the HT pop-up (ACT-MOVE-6 placeholder cut, dead button gone). «Đêm nay» then holds only Đút lót + KSP info.

## Before → after table (what I CAN do without the ruling)

Taps are counted from her room (home); scrolling is not counted. «Before» = btn-count-3011 §v2.2 live counts (LIVE 98d3566b), re-checked in code on LIVE a2e40e74.

| act | before (path · taps) | after (path · taps) | how | blocked? |
|---|---|---|---|---|
| Đút lót lật thẻ / Hối lộ KSP | Hành sự card · 1 (also HT pop-up, KSP pop-up) | Hành sự «Đêm nay» (= the renamed «Hối lộ KSP» card) · 1–2 | same act object (doorRaw ksp) | no |
| Xem sổ thị tẩm (KSP) | Dư đồ › Ty sở › KSP › arrival scene › Tổng quản › tab · ≥6 | Hành sự door H6 «Xem sổ Kính sự phòng» › Nhẹ · 2 | same talkOpts(ksp) acts, sent by a servant | no |
| Hỏi sở thích Hoàng thượng (KSP) | same as above · ≥6 | Hành sự door H6 › Vừa · 2 | same | no |
| Xem sổ nguyệt sự (KSP + Hành sự H6) | Hành sự «Xem sổ Kính sự phòng» door · 2 | same door › Nặng · 2 (variants kept) | — | no |
| KSP «Hỏi chuyện» (court generic, j19.js:81 courtAct) ≡ «Xem sổ thị tẩm» | KSP pop-up · ≥6 | merged into «Xem sổ thị tẩm» (outcome variant kept, L2897) | dup cut | no |
| Hầu chuyện / Hiến nghệ / Dâng lễ vật with HT | Hậu cung › Tìm gặp (roll) › Vào › tap HT · 4 | Hậu cung › «Tìm gặp» (same roll + walk, L2716 kept), arrival opens his pop-up directly · 2 to his face, act = 3rd tap | reuse Hậu cung «Tìm gặp» + auto-open pop-up on arrival | **partly**: if «≤2» must include the act tap, only a remote act would do it, and that breaks L2716 (go where he is). I propose 2 to his face. |
| Chặn ngự giá | dead (grey, wrong reason) · ∞; real choice only in the 10-s modal | (A) «Đêm nay» › Vừa · 2 · or (B) modal only, HT placeholder cut | — | **YES, owner ruling** |
| Tranh sủng | only the 10-s modal | (A) «Đêm nay» › Nặng · 2 · or (B) unchanged | — | **YES, owner ruling** |
| Xin ân điển (HT) | gives Bạc +60 (BAL.ag.cx2.favor.w); result text «chuẩn lời ngươi xin» names nothing | KEEP the Bạc result. Ân điển = a bestowal, and Bạc is the «silver need» road for NPCs too (jagacts2.js:10, law 1). Switching it to Sủng would make it a same-result twin of Hầu chuyện (law 2). Fix ③: the result names the gift («ngài ban Bạc +60»); the face already prints «thành: ngài ban Bạc +60» | result text only, BAL constant printed | no (no OD row on its result; OD L2722 «(5) Xin ân điển (ask a favour)») |

Law 1 (brief item 5), NPC side checked in code:
- Đút lót KSP: jtwoway.js:55 TWD ksp.
- Tranh sủng / Chặn ngự giá: jnf.js:150-154 stealWant at the same tick.
- Giữ chân: BAL.steal.keep.npcP.
- Xin ân điển: jagacts2 favor.
- Gap: Hỏi sở thích / Xem sổ thị tẩm have no NPC twin. They only show information, so nothing is done to her (no gap under law 1).

## Plan if Foreman E says go on the unblocked rows (law 2: one matter per set)

- **Night («Đêm nay»)**: the Hành sự card «Hối lộ Kính sự phòng» becomes «Đêm nay». It is the same act, so no card is added.
  - Today it holds Nhẹ Đút lót lật thẻ only.
  - After the ruling: (A) adds Vừa Chặn ngự giá · Nặng Tranh sủng as pre-picks, or (B) stays a single act.
- **KSP info**: the existing Hành sự door H6 «Xem sổ Kính sự phòng» (jact2.js:89) becomes ONE flat set. This is BTN-COUNT's v2.1 row:
  - Nhẹ «Xem sổ thị tẩm»: free, sure.
  - Vừa «Hỏi sở thích Hoàng thượng»: BAL.ag.cx2.likes.
  - Nặng «Xem sổ nguyệt sự»: its bạc / lén ways kept as variants, L2897.
  - The path is 2 taps (Hành sự › door › act). The KSP pop-up keeps the same acts. Its «Hỏi chuyện» is merged into Xem sổ thị tẩm.
- **HT company**: Hậu cung › Hoàng thượng «Tìm gặp» stays, still a roll and a walk (L2716). On arrival his pop-up opens by itself, which drops the «Vào» result card and the tap on his figure. Before: 4 taps to his face. After: 2 taps (the act is the 3rd).
- **Xin ân điển**: the result names the gift.
- **Old saves**: no new state for the unblocked rows.

Status: table posted, waiting on the Foreman E / owner ruling for the Chặn ngự giá / Tranh sủng rows. I go on with the unblocked rows unless E says stop.
Worktrees: /home/user/wt/n2 (review/e-n2-night @ LIVE a2e40e74, no commits yet) · /home/user/wt/n2ho (handover).

---
## RESULT (unblocked rows) — branch review/e-n2-night b160bce1 (on LIVE a2e40e74), 8 files, +~30 lines

Foreman E 05:34Z: «go on with the unblocked rows; hold items 1–2 until the answer arrives» (A/B sent to MAIN 213).

| change | file | what |
|---|---|---|
| KSP info = ONE flat set | j2.js directActs, jact2.js HSD H6, jone.js `hs-soksp` | «Xem sổ thị tẩm» and «Hỏi sở thích Hoàng thượng» are Hành sự cards. The same talkOpts(ksp) objects are sent by a servant, like the bribe. They fold into door H6 «Xem sổ Kính sự phòng»: **Nhẹ Xem sổ thị tẩm · Vừa Hỏi sở thích Hoàng thượng · Nặng Xem sổ nguyệt sự**. The Nặng tier keeps both nguyệt-sự ways (bạc / xem lén) as variants (L2897), and the favour pick takes her best usable way. |
| KSP «Hỏi chuyện» merged | j15.js court card, j21.js | The Kính sự phòng court card loses «Hỏi chuyện», the twin of Xem sổ thị tẩm. Its outcome detail is kept on the merged act: Tổng quản +BAL.eff.j21.meTop. The card line prints it. |
| HT company 4 → 2 | jgift.js | «Tìm gặp» on his person card opens his pop-up on arrival, the way goSee does for a consort (j21). This covers both roads, the walk (kgmgo) and «Xin yết kiến» (its roll) › «Vào». The mark is in memory only, with no save state. «Go where he is» (L2716) and the roll are unchanged. |
| Xin ân điển ③ | jamove.js amCause | The result now names the gift: «… chuẩn lời ngươi xin: ban Bạc +60» (BAL.ag.cx2.favor.w). The result stays Bạc on purpose: it is the bạc road (NPC need, jagacts2.js:10), and giving Sủng would make it a twin of Hầu chuyện (law 2). No OD row sets its result. |
| not done (held) | — | «Đêm nay» set with Chặn ngự giá / Tranh sủng (items 1–2): waiting on the owner's A/B. The Hành sự «Hối lộ Kính sự phòng» card stays as is. The owner kept it separate in act-merge J3, 26/11 ~07:32Z «để riêng». |

### Find-ability (real taps from her room; btn-count v2 path.js harness, copied to /home/user/wt/n2-test)

| act | before (v2.2, LIVE) | after Fold 755×1000 | after iPad 1180×820 |
|---|---|---|---|
| Hối lộ KSP | 1 | 1 ✓ | 1 ✓ |
| Xem sổ thị tẩm | ≥6 | **2 ✓** (run 2; run 1 missed the door tap) | **2 ✓** |
| Hỏi sở thích HT | ≥6 | **2 ✓** | **2 ✓** |
| Xem sổ nguyệt sự | 2 | 2 (harness missed the door tap 2/2; the door IS on the panel, same tap passed for the rows above) | **2 ✓** |
| Hầu chuyện / Hiến nghệ / Dâng lễ vật with HT | 4 to his face + act | **2 to his face** (Hậu cung › Tìm gặp › «Vào» › pop-up open, act = next tap); t2.js forced roll: pop=emp, Hầu chuyện + Hiến nghệ visible on BOTH devices | same |

- path.js N4 did not finish end to end on either device. A random arrival event (Kỳ ngộ «Tổng quản Tô Kính Trung») covered the stage on Fold, and on iPad a tip dialog came up before «Tìm gặp». The same noise is in the v1/v2 counts.
- The deterministic t2.js check closed it: roll forced, real «Vào» tap. Result: place = thu, popIdx = emp, Hầu chuyện («Có cơ» / «Vững»), Hiến nghệ shown; 0 page errors.
- Counting rule: «Hậu cung» is the 1st tap and «Tìm gặp» the 2nd. «Vào» is the result card of the roll, and the old count left it out too.

### Law 3 check of the changed acts (t3.js; old save from LIVE a2e40e74 loaded in this build)

- Old save: loads with 0 page errors on both builds. No new save state is added.
- Xem sổ thị tẩm (deck card):
  - card says «thấy Sủng và số đêm của từng người · Tổng quản quý ngươi +1»;
  - real effect: KSP af.me +1, Bạc 0;
  - result dialog «Sổ thị tẩm» lists each consort's Sủng and nights.
  - ✓
- Hỏi sở thích HT (deck card):
  - card says Tốn Bạc 15, «biết thêm một điều ngài thích hay không ưa»;
  - real effect: Bạc −15, S.emp.known changed;
  - log names the like («Hoàng thượng thích mẫu đơn»).
  - ✓
  - Side note (pre-existing): the same tap also logged a makeup dislike line (jdis disUnk, its own discovery). It is not from this branch.
- Xin ân điển:
  - w Bạc +60;
  - cause text names «ban Bạc +60».
  - ✓
- KSP court card: 0 «Hỏi chuyện» buttons for ksp. ✓
- Full `act-audit.js` was not run (>10 min per run, v1 note). The targeted snapshot above covers the 4 changed acts.

### Law 1 (item 5)

The NPC side exists for every night act:
- Đút lót KSP: jtwoway TWD ksp.
- Tranh sủng / Chặn ngự giá: jnf stealWant, at the same tick.
- Giữ chân: BAL.steal.keep.npcP.
- Xin ân điển: jagacts2 favor.

The KSP info acts do nothing to her (information only), so no gap.

### KIT CHECK

- Reuses the deck card (cardH), the jdoor deck door + jone tier card (DOOR.card kit option rows), and pbtn. No new part. No CSS.
- kit-std-scan Fold + iPad: 16 findings (X06 ×12 bare odds word on button.kbtn.kppb, X08 ×4 «Trong cung: Chương 1…» ellipsis). All are in tab:court, the person-card buttons, which this branch does not change. LIVE comparison: see the line below.
- LIVE a2e40e74, same scan: **KIT-STD-SCAN FAIL 16 (X06 12 · X08 4), identical**. These are pre-existing, and 0 are new from this branch. Page errors: 0 on both builds.

### For the reviewer

- Rebuild: `bash dev/site/build_site.sh`. Built files are not committed.
- Test scripts are in /home/user/wt/n2-test (h.js / path.js copied from btn-count-3011/v2 with paths fixed; t1 KSP door, t2 HT open, t3 old save + law 3). Shots are in /home/user/wt/n2-shots, not in git.
- Overlap: E-N17-EMPDAY (review/e-n17-empday) owns the Emperor day data and touches none of jamove / jdoor / jgift. Both seats were told.
- TALK-MERGE (review/talk-merge) changes jone.js too. My jone change is one table row, `hs-soksp`. A rebase conflict there is trivial.

ROLLOVER: not reached (ctx ≈ 20 %). Held: items 1–2 until the owner rules A/B (OD L1479 vs L2733).

---
## HANDOVER → FOREMAN E2 (account E) — E-N2-NIGHT STOPPED (sếp 06:20Z: all E work leaves the main account)

**Done:** review/e-n2-night **b160bce1**, RV READY, on LIVE a2e40e74. Contents are in RESULT above:
- KSP info flat set in Hành sự H6, ≥6 → 2 taps;
- KSP «Hỏi chuyện» merged into Xem sổ thị tẩm;
- HT «Tìm gặp» / «Xin yết kiến» › «Vào» opens his pop-up, 4 → 2;
- Xin ân điển names Bạc +60.
It goes to E2's reviewer pool.

**Rulings that arrived after b160bce1 (act on them):**
1. **MAIN 213 = B (OD 30/11 ~06:05Z; Foreman E c4 05:41Z):** the night flow stays exactly per L1479: end of tối, lật thẻ, the 10-s choice. NO «Đêm nay» pre-pick. Do now:
   - (a) REMOVE the dead «Chặn ngự giá» on the HT pop-up (jamove.js:91-94 amEmpOpts, the ACT-MOVE-6 placeholder).
   - (b) Whole group, law 11: remove every other dead night-act button outside the lật-thẻ moment. Scan for: ACT.steal / ACT.road offered anywhere while `nfParked()` is false (RVGRP / BANDS lists are already spliced by jnf nfActs); j2.js:70-73 deck cards (already parked-only); jamove «Đêm nay»-like faces; any «Tranh sủng» plaque.
   - Keep the parked (co-op thin / roomOff) live path untouched.
2. **The 10-s choice (jnf.js:241-259) must show Tốn / Được / Mất + odds word clearly on Fold + iPad (law 3).** Each of Tranh sủng / Chặn ngự giá / Giữ chân shows:
   - the odds word: nfOdds → kit odds chip;
   - Được: «đêm nay Hoàng thượng sang cung ngươi»;
   - Mất on failure: stealFail / BAL.steal.m[mode].lose via stealLose(mode);
   - for Giữ chân: success = attackers drop BAL.steal.keep.rung rung(s), plus the keep.gain Sủng if no one takes the night.
   Use the kit option rows (kaRows), no private part.
3. **Xin ân điển, MAIN 213 note:** it should give favour (Ân sủng), not only Bạc (law 3, name = result). This overrides my «keep Bạc» call above.
   - Suggested: w = {an: BAL…, bac: …} via a new BAL.ag.cx2.favor key, OR the L2897 variant pick (bạc when she is short of bạc, else Ân sủng).
   - Check the NPC need table jagacts2.js:10 (favor = the bạc need) stays consistent (law 1).
   - Numbers in BAL only.
4. Cầu tự set = E-N3-THAI, not N2.

**Next steps for E2's N2 seat:**
- Start from b160bce1 (or LIVE after it lands).
- Do 1(a)+(b), then 2, then 3.
- Re-run: /home/user/wt/n2-test t1/t2/t3 + path.js (copies of btn-count-3011/v2 with fixed paths) + kit-std-scan (LIVE baseline FAIL 16, X06 12 · X08 4, tab:court).
- Act-audit on the 10-s choice.

---
## E2 successor — E2-N2-NIGHT-2 (session_01DgYSWm9w29wcuGCz9EBGY3, account E, coordinator FOREMAN E2)
START_CTX ≈ 6 % (own estimate) · roll at 46 %, ceiling 60 %.
PRIORITY #1 CHECK ('Chặn ngự giá|Xin ân điển|e-n2-night'): OD 15 | ledger 1 | claims 8 | main 15 | review/* 1 (review/e-n2-night b160bce1) | archive 0 → reused that branch; NIGHT-TWOWAY (MAIN seat) owns «she can't Chặn ngự giá when another is flipped» — not touched.
KIT CHECK: reuses the kit dialog option card (button.ka.kopt, kaRows / kitOptFinal), the odds meter (kitOdds), the §69 clock chip; no new part, no CSS.

Branch: review/e-n2-night = b160bce1 + merge of LIVE 93b74df9 (clean) + this work. Rulings followed: MAIN 213 = (B) (no «Đêm nay» pre-pick, OD L1479 stays).

### Before → after
| # | item | before (b160bce1 / LIVE) | after | file |
|---|---|---|---|---|
| 1a | HT pop-up «Chặn ngự giá» | grey dead plaque «chỉ khi đêm nay ngài đã lật thẻ người khác» on every visit (ACT.road.ok is false outside nfParked → never live) | gone; the live plaque stays only while ACT.road is live (nfParked rooms, untouched) | jamove.js amEmpOpts |
| 1b | law 11 scan: every Tranh sủng / Chặn ngự giá door outside the flip | deck cards j2:72-74 (nfParked only) · RVGRP / BANDS (spliced by jnf nfActs unless parked) · SOC.steal (off) · j75 / jcycle deck wrappers (act only on those parked cards) · HT pop-up placeholder (DEAD) | only the HT placeholder was dead → removed; the rest already show only in parked rooms; runtime check t3: HT pop-up with another consort flipped → no «Chặn ngự giá» (before: LOCKED) | — |
| 2 | 10-s flip choice face (law 3) | treated as an EVENT (KIT §28.6 cost mode): attacker's two options fell into the kitStage card form = odds + «Tốn: không» only; defender's row = the private nfHint text glued into one Thành row («dựa vào … · thành: … · hỏng: …», not kit grammar) | dialog flagged `act:1` (her act, not a hidden event) → normal kit option card from o.x via kaRows: odds word · Tốn · Được/Thành (the night Sủng / Ân tình, its own prize, có thai, ban thưởng) — Kèm (ghen / oán of the flipped one) and Bại (Sủng / Đức / Danh lost) behind the kit «!»; private `hint` dropped (nfHint kept for old callers) | jnf.js showChoice |
| 2b | «thêm Sủng 0» on Tranh sủng | a 0 prize printed | zero items dropped | j79.js stealX |
| 3 | «Xin ân điển» result (law 3, name = result) | Bạc +60 always | Ân sủng: Sủng +BAL.ag.cx2.favor.ws (3); only when the asker is short of bạc (bac < favor.poor 60) the bạc variant Bạc +60 (OD L2897 variant most useful to her). ONE function `favorW(p)` (j8) for her card, its locked face, the result line, and every NPC (jagacts2 ag2Roll) — law 1/4; NPC pick weight g = {bac 6, sung 3} | jbal2.js, j8.js, j2.js, jamove.js, jagacts2.js |

Faces after (shots in /home/user/wt/n2-shots, not in git; Fold 755×1000 + iPad 1180×820, both roles): attacker card «Tranh sủng — Có cơ · Tốn không · Thành thị tẩm đêm nay Sủng ++, Ân tình ++ trở lên, thêm Sủng +, có thai …, ban thưởng …»; «Chặn ngự giá — Tùy duyên · … thêm Sủng ++, Danh ++ …»; defender «Giữ chân — Có cơ · Tốn không · Thành ai tranh đêm của ta cũng khó thêm một bậc, Sủng ++». 0 page errors.

### KIT REQUEST (law 9) — not built here
A ROLLED dialog option card folds its Bại row (what failure costs) and Kèm row behind «!» (KIT §6.2 «a rolled card's Bại stays folded»). Law 3 wants Mất visible BEFORE the tap. Request: the rolled kit option card shows its Bại (and Kèm) row on the face, whole family (every rolled dialog option, not only the flip). Written at END of FOREMAN_B_STATUS. The flip cards pick it up with no change on my side.

### Tests (branch 79376548 vs LIVE 93b74df9, both built here)
| test | LIVE | branch | note |
|---|---|---|---|
| night-final ×2 | fails 4 / 7 / 9 | fails 4 / 7 / 8 / 9 | 4 / 7 / 9 pre-existing. 8 («his visit after the choice») is FLAKY on both: cases 7+8 alone (c78 harness) LIVE 0/4 pass, branch 2/4 pass; with act:1 removed the full run passed 8 once — no link to the flip card found |
| night-multi | ALL OK | ALL OK | |
| steal-mg-nf | — | PASS, 0 page errors | |
| timed-choice-fit | — | OK 12 cases | the 10-s clock fits |
| night-coop-park | — | ALL OK 13/13 | parked live path intact |
| act-merge-j1 | 40 ✗ | 40 ✗ | identical, servant/maid rows, not this branch |
| act-move-reach | PASS | FAIL→ updated F (ruling B) → PASS | F now: «Chặn ngự giá» on the HT pop-up only in nfParked rooms; outside = FAIL (dead button) |
| kit-std-scan Fold+iPad | FAIL 16 (2 rules) | FAIL 16 (2 rules) | identical, pre-existing tab:court |
| old save (LIVE save → branch) | — | loads, renders, 0 page errors | no new save state |
| t3 Xin ân điển / HT pop-up | — | rich: Sủng +3 · poor (bạc<60): Bạc +60 · NPC same via favorW · locked face «thành: ngài ban Sủng +3» · HT pop-up with another flipped: no «Chặn ngự giá» (LIVE: grey LOCKED) | |
Find-ability: no door moved (only a dead plaque removed); the b160bce1 counts stand (KSP info 2, HT 2 to his face, Hối lộ 1).
Scripts: /home/user/wt/n2-test (choice.js shots, c78.js, t3.js, oldsave.js, cmp.sh); shots /home/user/wt/n2-shots (not in git).

RV READY review/e-n2-night 79376548.
