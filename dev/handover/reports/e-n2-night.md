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
