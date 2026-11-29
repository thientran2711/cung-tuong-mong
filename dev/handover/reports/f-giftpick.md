# F-GIFTPICK — «Gửi quà mừng» offered, the item grid it opens can give nothing (flight bug) — REPORT

Worker session_01UV1Szgp4K8F2Xhpm26gTrp (opus) · foreman F ROOT 8 child 5 session_01UV1SziPHbVUgh7guLM9FQn · brief briefs/F-GIFTPICK.md b093e35 · 28/11.
PRIORITY #1 CHECK: brief evidence reused (OD none for this gate; main jts.js:370 + j8.js:624 / j25.js:28-30; review/f-twotap-root dea421d5 = same «display gate ≠ action gate» shape, does not touch giftpick; CLAIMS: only old picker-dom kit work). Reused on LIVE: jptime «Chưa sai ai đi được» / giftRestNote reasons, jgift giftEval / giftWhyTop, jgpick kipLocked, the rule of dev/test/gift-dead-scan.js (can-pick predicate), the kit hand / §98.1d closed-card display (tsDis + Cần row). No kit part changed, no BAL number, no new player word.

**RV READY review/f-giftpick c69b2b82 (on LIVE main 7bf48fc5) — BIG** (9 game files + 2 new tests).

## Root (reproduced on LIVE 7bf48fc5, Fold 755x1000 + iPad 1180x820, real taps)
The opener and the picker used DIFFERENT gates:
- Opener «Gửi quà mừng» (jts tsLeNpcCard) offered on `S.inv.some(e=>!e.h&&!tsGiftNo(e))` («Cần ✓ một món trong rương»).
- The picker PEND.giftpick{v} (j8 + wrappers) can give nothing when: (a) **no free servant** — jptime «Tặng quà by hand» drops every piece («Chưa sai ai đi được: không còn ai rảnh để sai / trong cung chưa có người hầu nào để sai»); (b) every piece refused by her (jgpick giftEval lock → jptime rest wrapper drops them).
- Result on LIVE: plaque open → real tap + ✓ → «Quà mừng» dialog with **no piece** («Lúc này không còn việc để chọn»), nothing given, the rite card offers it again → the robot's «item pick grid re-opened 3× … every item locked / confirm never usable». Seats s21m (iPad) / s2o (Fold) are exactly case (a): their servants were away on errands.
- Same family (law 11 scan): «Dâng quà lên Hoàng thượng / Thái hậu» (jgift courtMeet) and «Dâng lễ vật» (j2 talkOpts th) counted `!e.h&&(e.wk||IT[e.k])` while PEND.giftto locks tainted pieces («không thể dâng đồ đã tẩm») → offered, every piece locked. «Cài đồ vào rương nàng» / «Dâng lễ vật» opened on `can(…)` silently (open, tap = nothing) when out of khắc.

## Fix — ONE gate
- `kipUsable(pid,pp)` (jgpick.js, next to kipLocked): builds the picker itself (`PEND[pid]`, every wrapper) and counts the pieces she can really pick with the grid's own per-piece rule `kipCanPick` (kipLocked · tsDis · unmet Cần · lk). 0 → `why` = the picker's own reason (`d.kipWhy`, set by jptime no-runner / rest wrapper, PEND.tsgiftpick, PEND.giftto; else the locked pieces' giftWhyTop; else «rương trống»). Memo per render pass (key: inv, bạc, khắc, servants, queue; 500 ms).
- Openers now ask it (offer gate = action gate = picker gate); 0 → CLOSED with that reason (KIT §98.1d: tsDis + Cần row ✗ / pbtn kwhy / talkOpts lock t), never offered-then-dead:
  | opener | file | before | after |
  |---|---|---|---|
  | «Gửi quà mừng» (NPC rite) | jts.js tsLeNpcCard | shown when any non-hidden piece; hidden when none | always shown; open iff kipUsable(giftpick{v}).n; closed «Cần ✗ một món trong rương: <reason>»; go re-checks |
  | «Tặng quà» (person talk) | j2.js talkOpts | lock only «rương trống» | lock = kipUsable why; open re-checks (else render) |
  | «Cài đồ vào rương nàng» (her chest) | j2.js talkOpts chest | open; open() silently refused on no piece / no khắc | lock = picker why or whyTime(2) («hết khắc buổi này») |
  | act cards gift / plant | j15.js rvGroups, j6.js rvButtons, j8.js doAct | ACT.ok only | + picker why; doAct refuses → render (lock shows) |
  | «Biếu quà làm lành» · Đồ trong rương / Tác phẩm | jts.js PEND.tsgift (+ outer offer) | tsGiftPieces w.ok | kipUsable(tsgiftpick{v,k}) (same list, now one gate); go re-checks |
  | «Dâng quà trong rương» (Hoàng thượng) | jamove.js amEmpMore | count of pieces + khắc | + picker why; go re-checks |
  | «Dâng lễ vật» (Thái hậu) | jamove.js talkOpts th | lock «rương trống»; open() silent on khắc | lock = rương trống / picker why / khắc |
  | «Dâng quà lên Hoàng thượng / Thái hậu» | jgift.js courtMeet + click | count + khắc | + picker why; click re-checks |
- Target pickers (item chosen first, then a person: giftpick{ix}, wkgive, taintpick, pgpick, evpick, itarget) are not item grids (no `ik` options → no grid / ring) — outside this family, not changed.
- Words: only existing game strings («rương trống», «hết khắc buổi này», ptNoSentWhy «không còn ai rảnh để sai (người hầu đang đi việc)» / «trong cung chưa có người hầu nào để sai», «không thể dâng đồ đã tẩm», «chưa đủ lễ với <nàng>», the giftEval reasons) inside the existing «Cần: một món trong rương» row.

## Before / after
### dev/test/giftpick-gate-scan.js (family scan, iPad 1180x820; 5 states × 9 openers; picker rule = grid rule)
| state | opener | LIVE 7bf48fc5 | review/f-giftpick |
|---|---|---|---|
| fresh | Gửi quà mừng | offered · usable 16 | offered · usable 16 |
| fresh | Cài đồ vào rương nàng | offered · usable 16 | offered · usable 16 |
| fresh | Dâng lễ vật | offered · usable 16 | offered · usable 16 |
| fresh | Biếu quà · Đồ trong rương | offered · usable 1 | offered · usable 1 |
| fresh | Biếu quà · Tác phẩm tự tay làm | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 |
| fresh | Dâng quà lên Hoàng thượng | offered · usable 16 | offered · usable 16 |
| fresh | Dâng quà lên Thái hậu | offered · usable 16 | offered · usable 16 |
| servant busy | Gửi quà mừng | offered · usable 0 · **DEAD** | offered · usable 15 |
| servant busy | Cài đồ vào rương nàng | offered · usable 16 | offered · usable 15 |
| servant busy | Dâng lễ vật | offered · usable 16 | offered · usable 15 |
| servant busy | Biếu quà · Đồ trong rương | offered · usable 1 | offered · usable 1 |
| servant busy | Biếu quà · Tác phẩm tự tay làm | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 |
| servant busy | Dâng quà lên Hoàng thượng | offered · usable 16 | offered · usable 15 |
| servant busy | Dâng quà lên Thái hậu | offered · usable 16 | offered · usable 15 |
| only tainted | Gửi quà mừng | offered · usable 2 | offered · usable 2 |
| only tainted | Cài đồ vào rương nàng | offered · usable 2 | offered · usable 2 |
| only tainted | Dâng lễ vật | offered · usable 0 · **DEAD** | closed «không thể dâng đồ đã tẩm» · usable 0 |
| only tainted | Biếu quà · Đồ trong rương | closed «món đồ đủ lễ với <nàng> (có 0)» · usable 0 | closed «món đồ đủ lễ với <nàng> (có 0)» · usable 0 |
| only tainted | Biếu quà · Tác phẩm tự tay làm | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 |
| only tainted | Dâng quà lên Hoàng thượng | offered · usable 0 · **DEAD** | closed «không thể dâng đồ đã tẩm» · usable 0 |
| only tainted | Dâng quà lên Thái hậu | offered · usable 0 · **DEAD** | closed «không thể dâng đồ đã tẩm» · usable 0 |
| chest empty | Gửi quà mừng | not shown | closed «một món trong rương: rương trống» · usable 0 |
| chest empty | Cài đồ vào rương nàng | closed «rương trống» · usable 0 | closed «rương trống» · usable 0 |
| chest empty | Dâng lễ vật | closed «rương trống» · usable 0 | closed «rương trống» · usable 0 |
| chest empty | Biếu quà · Đồ trong rương | closed «món đồ đủ lễ với <nàng> (có 0)» · usable 0 | closed «món đồ đủ lễ với <nàng> (có 0)» · usable 0 |
| chest empty | Biếu quà · Tác phẩm tự tay làm | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 |
| chest empty | Dâng quà lên Hoàng thượng | closed «rương trống» · usable 0 | closed «rương trống» · usable 0 |
| chest empty | Dâng quà lên Thái hậu | closed «rương trống» · usable 0 | closed «rương trống» · usable 0 |
| out of khắc | Gửi quà mừng | offered · usable 16 | offered · usable 16 |
| out of khắc | Cài đồ vào rương nàng | offered · usable 16 | closed «hết khắc buổi này» · usable 16 |
| out of khắc | Dâng lễ vật | offered · usable 16 | closed «hết khắc buổi này» · usable 16 |
| out of khắc | Biếu quà · Đồ trong rương | offered · usable 1 | offered · usable 1 |
| out of khắc | Biếu quà · Tác phẩm tự tay làm | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 | closed «tác phẩm đủ lễ với <nàng> (có 0)» · usable 0 |
| out of khắc | Dâng quà lên Hoàng thượng | closed «hết khắc buổi này» · usable 16 | closed «hết khắc buổi này» · usable 16 |
| out of khắc | Dâng quà lên Thái hậu | closed «hết khắc buổi này» · usable 16 | closed «hết khắc buổi này» · usable 16 |

Totals: LIVE **FAIL 4 rows** (DEAD: offered, picker gives nothing) · branch **PASS 50 rows**. Openers not reachable from a test hook on this surface (Tặng quà talkOpts rival / act cards gift·plant moved by ACT-MOVE to the door, «Dâng quà trong rương» inside the jamove closure) read the same kipUsable in code.

Note: the scan's states come from a new life each (seeded, plus one hired servant except «servant busy»); in the branch run «servant busy» the picker carried by hand (she is with the person), so 15 usable = consistent. «out of khắc» on LIVE: «Cài đồ vào rương nàng» / «Dâng lễ vật» showed open while their open() refused silently (can(khắc)) — now closed «hết khắc buổi này» (same offer≠action family).


### dev/test/giftpick-rt.js (REAL taps: touchscreen tap on the hand card, then its ✓; NPC rite card «Lễ tấn phong …»)
| device | case | LIVE 7bf48fc5 | review/f-giftpick |
|---|---|---|---|
| Fold 755x1000 | ≥1 piece, servant free | PASS (ring opens, 12 tiles, 12 open) | PASS (same) |
| Fold 755x1000 | 0 (servants away) | **FAIL**: option open → ✓ → «Quà mừng» with no piece («Lúc này không còn việc để chọn») | PASS: card closed «Cần ✗ một món trong rương: không còn ai rảnh để sai (người hầu đang đi việc)»; tap enlarges it with the reason, no ✓, no picker |
| iPad 1180x820 | ≥1 piece | PASS | PASS |
| iPad 1180x820 | 0 | **FAIL** (same dead dialog) | PASS (same closed card + reason) |
Shots looked ×3 (scratch, not in git): branch Fold + iPad zero (grey card, ✗ reason in Cần), LIVE Fold zero (empty «Quà mừng»), branch Fold one (gift ring «Quà mừng · Tặng cho …»).

## Checks
- quickcheck (dev/tools/quickcheck.sh on 475fe33a): build = own build (only the CTM_BI line differs) · images PASS · coregates: the 25-min run timed out (exit 124) with one line «FIX-6 FAIL 2» (95-next-dead hook) while the box was loaded; **next-dead.js re-run alone: FIX-6 PASS on the branch and PASS on LIVE** (flaky under load, not this change) → reviewer please re-run coregates.sh.
- time-spill guard: **PASS** (static + runtime).
- dev/tools/quickcheck.js (open · old LIVE save · perf vs LIVE, iPad): run 1 FAIL only on longTaskMaxMs 5077 > 5000 (one 5702 ms outlier; LIVE runs reached 4672); **run 2 QUICKCHECK PASS · open 2323 ms · old save ok · perf new/live render 350/334 ms, tab 694/651, buổi 2075/2143, tasks>200ms 50/58.**
- Old save: the LIVE-build save loads and plays a buổi (quickcheck.js «old save ok»).
- Perf: kipUsable on a 313-piece chest: giftpick 38 ms, giftto 24 ms, tsgiftpick 44 ms, plantpick 2 ms (once per opener build; memo per render pass).
- 0 page errors in both tests.

## Notes (not fixed here)
- «Gửi quà mừng» while out of khắc stays open (the picker itself does not lock on khắc; the servant road spends ptRow gift khắc as on LIVE) — same rule as the picker, unchanged (no rule change during the freeze).
- The robot message «every item locked / confirm never usable» is a harness heuristic (3 openings with no gift); with this fix the opener is closed, so the robot will not open it.
