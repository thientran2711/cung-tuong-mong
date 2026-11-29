# RESULT-OUTCOME — the result box says what the act did (worker RESULT-OUTCOME, child of MAIN 204)

PRIORITY #1 CHECK: OD/KIT — KIT §7 result card (j63 resultShow, kitResultSeal: no roll → grey «KẾT QUẢ»); main — j63 kaSentence already knew «the oldest
span line is the ambient weather line» (person-dialog-restore) but only fixed the j65 path; review/* — news-layout 87bf752d touches no j63/jwxk/j2;
review/result-panel-fit and review/result-gon do not exist yet on origin (ls-remote 29/11). Split kept: this branch owns the act's sentence + Được/Mất
outcome rows; the news lines inside the box stay with NEWS-LAYOUT (see «Left for NEWS-LAYOUT» below).
START_CTX ≈ 8 % of the window.

## Owner bug (29/11 ~19:35Z, iPad 1180x820, LIVE c019fcef)
«Hối lộ Kính sự phòng» → KẾT QUẢ box: «Trời bỗng đổ mưa rào.» + «MẤT Bạc −30» + «Xem đủ trong Sổ ghi». Verbatim: «Khung báo Kết quả mà không thấy kết quả
được mất gì vậy, thấy tốn bạc là có báo, còn thành hay bại hay kết quả thế nào không thấy là sao».

## Root (reproduced on LIVE, both devices)
1. The result sentence = the OLDEST plain line of the span (j63 kaSentence). The act's own line «Hối lộ Kính sự phòng. Bạc 300 → 270.» is dropped
   (it holds «→»), so the next line wins: the weather line jwxk logs when spend() moves the khắc, or the walking line «Đến <nơi>.» (j2 goTo) when the
   card walks her there.
2. The act's real gain is not a stat: «Đút lót lật thẻ» only sets S.tablet (go), so the Được row had nothing; the card's promised Được words (a.x, the
   j19 Thành/Được cell) never reached the result card. Same for every act whose gain is knowledge, a deferred effect, or a person's change in words.
3. Sure acts (o:100) have no roll → kit seal «KẾT QUẢ» (KIT §7.1, kept: law 9/16); with no sentence and no Được the box told nothing.

## Fix (whole group, law 11)
- `jwxk.js` the weather line is logged as `<span class="kwx">…</span>` (plain() strips it: Sổ ghi text unchanged; wx-khac.js still ALL OK).
- `j63.js` `KA_WXRX`: a kwx line or a walking line «Đến <nơi>.» is never the result sentence nor a cause (kaSentence + kaWhyCl). Same filter j65 / j68i
  already use for «Đến ».
- `j2.js` runOpt → `kaOptNote(a,ok,rolled)`: records the act's own outcome for the next result card: its sentence (`a.rs` win / `a.rf` fail), the SURE
  promise words (`kaPromiseW(a.x)`: pieces with «có khi / có thể / nếu / chọn một / chờ …» or a number are left out — numbers come from the real deltas),
  and the «hỏng: …» words.
- `j63.js` resultShow: with that note in the span the card leads with the act's own sentence (else the first plain line from the act's OWN log line on,
  so nothing that rode the span before it), adds the promise to Được on success / the «hỏng» words to Mất on BẠI (deduped). NO verdict word is
  written in the box (r1, owner 29/11 19:37Z via MAIN 204: «Thành bại là có dấu mộc thành bại rồi. Ghi thêm chi nữa»): the first push's KA_OUTW
  «Việc đã thành / đã xong / không thành» fallback is removed. The verdict = the existing seal stamp (j93 kitResultFx img.kmseal, mo-seal-thanh/bai).
- «Đút lót lật thẻ» (j2 talk ksp, also the deck card «Hối lộ Kính sự phòng» via directActs): own sentence
  «Tổng quản Kính sự phòng nhận bạc, hứa đặt thẻ bài của ngươi lên trên mâm.»; the «2 tuần» and S.tablet now read BAL.tw.g.ksp (law 4; jtwoway already
  set S.tablet from it, the card text had a typed 2).
- KIT.md §7 item 2 written in place (canon overwrite). CHANGE.txt line. No new UI part: same kit rows (.kr-duoc / .kr-mat), same seal.

## Why her box had no seal stamp (r1)
The seal stamp (dấu mộc) is drawn only on a ROLLED act (j93 kitResultFx: card class ok/bad; owner 11/15 «no roll → no seal stamp», KIT §7.1).
«Hối lộ Kính sự phòng» / «Đút lót lật thẻ» is a sure act (o:100, the bribe always lands) → grey «KẾT QUẢ», no stamp — by the kit rule, not a bug.
Whole-family check (scan fault rolledNoSeal = an act that rolled THÀNH / BẠI but the box has no img.kmseal): LIVE 0 of 26 rolled acts (iPad),
new 0 of 26 (iPad) / 0 of 31 (Fold); 44 sure acts per run carry no stamp by rule. So on a sure act the outcome is told by the sentence + Được
(this branch); giving a sure act a stamp would change the 11/15 rule (law 16) → MAIN's call.

## Scan `node dev/test/result-outcome-scan.js <url> <WxH>`
Every act she can press, through the real button act(i) → runOpt → result card: the Hành sự deck (deal), the direct place acts, the talk options of
every person kind (ksp, th, maid, ty, peddler, emp, hh, 2 rivals); a weather turn is forced into the act's khắc (the owner's case). Faults:
rolledNoSeal (rolled but no stamp), weatherSen (sentence = weather / walking line), noSen (neither a sentence nor a Được / Ghi chú row, BẠI + Mất
counts as told), noPromise (worked, card promised sure Được words, result does not show them). An act that ran nothing in the span (a talk option
whose real button is elsewhere) is SKIP.

| build | size | acts run | rolledNoSeal | weatherSen | noSen | noPromise |
|---|---|---|---|---|---|---|
| LIVE c019fcef | 1180x820 | 70 | 0 | 70 | 0 | 49 |
| LIVE c019fcef | 755x1000 | 79 | 0 | 79 | 0 | 53 |
| review/result-outcome r1 | 1180x820 | 70 | 0 | 0 | 0 | 0 |
| review/result-outcome r1 | 755x1000 | 75 | 0 | 0 | 0 | 0 |

(acts run varies by the random start: rank / places / people of the new game.)
LIVE faults by source (first run, forced weather): deck 24, talk:rival 7, talk:hh 7, talk:ty 6, talk:maid 6, talk:ksp 6, talk:emp 5, talk:th 5. Skipped (no card in
the scan's state: opens a picker / not offered): ~10 per run, listed as SKIP in the output. Page errors 0.
Other tests on the new build: wx-khac.js ALL OK. result-reason.js FAILS the same way on LIVE c019fcef (stale «withWhy» expectation, not this branch).

## Stills (looked at; PNGs are git-ignored, local in dev/handover/reports/result-outcome/)
- live-1180x820 / live-755x1000: the owner's box reproduced — KẾT QUẢ · «Trời bỗng đổ mưa rào.» · Mất Bạc −30.
- index-1180x820: KẾT QUẢ · «Tổng quản Kính sự phòng nhận bạc, hứa đặt thẻ bài của ta lên trên mâm.» · ĐƯỢC «2 tuần tới dễ được lật thẻ: khả năng vừa →
  dễ hơn một bậc» · MẤT Bạc −30. Fits above the tab bar.
- index-755x1000: same box, fits, over the VIỆC band.

## Left for others (not changed here)
- RESULT-GON session_018GAZkA2bxh1EmbGz1zfChh (coordinated: it edits only jnsieve.js / jbal2.js BAL.news.card, not j63; this branch does not touch kaKnowSince or .kalog): on iPad the Được row also lists other people's doings («Phi Tư Mã Diệu Âm mua lư hương đồng nhỏ ở Nội vụ phủ», «Thường tại …
  hầu hạ Thái hậu») — same on LIVE; those are news lines, its scope.
- Law 7 question for MAIN: the card's promise uses `chanceW` (j1) words «khả năng thấp / vừa / không có khả năng», not the 7-band ladder; at night
  chance 0 the card reads «không có khả năng → dễ hơn một bậc». Existing card text, shown now in the result too; not changed (law 16).
- Sure acts keep the kit's grey «KẾT QUẢ» seal (KIT §7.1, owner 11/15 «THÀNH / BẠI come ONLY from the act's own roll»); the outcome is told by the
  sentence + Được. If MAIN wants a word for a sure act that landed, that is a kit change for the kit keeper.

## Handover
Done in one session; nothing pending.

## r2 — RV-206 FAIL on cd940452 (rv206.md, handover branch @556363be): all six points, whole group
Rebased onto LIVE f7dca011 (conflicts were built files + CHANGE.txt only; rebuilt). 7382fb1b fixed none of the six; r2 fixes all:
1. FALSE GAINS — j2 runOpt: the promise reaches Được / Mất only when the act's own go / fail REALLY did something: her world changed
   (`kaStateKey` = JSON of S without logs, before vs after) or it opened the panel it promised (Q grew). Otherwise only the real deltas show.
2. «tốn: N khắc» — kaPromiseW drops time prices («tốn …», «chờ …», any «N khắc»).
3. odds words — kaPromiseW drops the 7-band ladder words + «khả năng / chắc chắn»; «X: <odds> → …» keeps X; «(nay khả năng …)» is cut.
   (This also removes the chanceW words from the result card; the act CARD's own text is unchanged — still a law-7 question for MAIN.)
4. «Được: được:» — labels «thành: / được:» stripped (repeated).
5. target words / ++ −− / duplicates — pieces about another person («nàng …», «người ấy …», «hắn …») are dropped (the «Người ấy» row tells
   them); sign marks without a number («++», «−−−», a lone «+») count as numbers and are dropped; repeated pieces shown once; pieces split on «·» and «;».
6. cut clauses — a piece ending on a dangling word («… được», «… đúng», «… là», «… của») is dropped («mỗi món ghi đúng điều được»).
Scan extended: falseGain (the act's go / fail instrumented INDEPENDENTLY of the game's own check), badItem (label / time / odds / sign / cut in
any Được or Mất item), dupItem (a repeated promise piece; other repeats = info kakDup, RESULT-GON's KAK lines). The promise filter in the scan is
the game's own j2 source (passed in), so LIVE and the reviewed sha are measured by the same rule. Talk options with their own run() are now played
through talk() (the real path), not act().

| build | size | acts run | falseGain | badItem | dupItem | rolledNoSeal | weatherSen | noSen | noPromise |
|---|---|---|---|---|---|---|---|---|---|
| LIVE f7dca011 | 1180x820 | 65 | 0 | 0 | 0 | 0 | 65 | 0 | 8 |
| LIVE f7dca011 | 755x1000 | 66 | 0 | 0 | 0 | 0 | 66 | 0 | 10 |
| cd940452 (RV-206 FAIL) | 1180x820 | 74 | 7 | 26 | 0 | 0 | 0 | 0 | 1 |
| cd940452 (RV-206 FAIL) | 755x1000 | 67 | 5 | 26 | 0 | 0 | 0 | 0 | 2 |
| r2 | 1180x820 | 66 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| r2 | 755x1000 | 74 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Stills r2 (looked at): iPad + Fold — KẾT QUẢ · «Tổng quản Kính sự phòng nhận bạc, hứa đặt thẻ bài của ta lên trên mâm.» · ĐƯỢC «2 tuần tới dễ
được lật thẻ» · MẤT Bạc −30. The other ĐƯỢC lines in those shots («… mua câu đối đỏ … ở Nội vụ phủ», «Hương trầm vào Tư trang», «… đi khắp cung
khoe quà») are palace news / KAK lines = RESULT-GON's (session_018GAZkA2bxh1EmbGz1zfChh) sieve, not this branch.

## r3 — time passing leaves the act card (MAIN 205 → 206 order, RESULT-GON find)
Her own time-passing rows (stipend «Bạc +N», the Nội vụ phủ pieces «… vào Tư trang», «Ân tình −4 · sang tuần mới», «Sức +18 · ngủ một đêm»,
the Thái hậu / Hoàng hậu drift) landed on an ACT card whenever the clock turned between the act's snapshot and its card (a card drawn after the
buổi / tuần passed: deferred cards, the night in between). Fix (j63, one place, every caller):
- `KA_TICK`: at the FIRST nextBuoi / endTurn step after an act's snapshot, a full rsnap is kept (re-armed at every rsnap, so it stays the
  outermost wrapper even when a later file re-wraps nextBuoi / endTurn; a j76 travel turn INSIDE an act is skipped — the act lands after it).
- `kaTickBase(before,title)`: an act card whose snapshot is older than that step reads its numbers from a copy shifted by everything since the
  step (now − step: numbers, relations, servants, court, evidence, the bag), and its sentence / «why» words stop at the step (`seqEnd`, kaSkipT).
- The time cards keep the turn's rows: «Trong cung vừa qua» and every road8 «… vừa qua» name, the night card «Đêm thị tẩm».
- «Lệ tuần» (×5 pieces → one row): the monthly Nội vụ phủ issue already reaches her as ONE kitReward chest «Bổng lộc tháng N» (jstip stipShow) +
  its Sổ ghi line; with r3 the pieces no longer repeat on the act card. No new wording added (law 16). RESULT-GON reverted its own merge (1ca14f00).
Scan `node dev/test/result-outcome-tick.js <url> <WxH> [N]`: every deck / direct act → its own dialog → the clock crosses into the next tuần the
way she does (closeModal / chooseM, the night, the dawn) → the act card with the act's own snapshot. Leak = a stat row whose stat the act did not
move (measured after its own dialog), a time line of hers, or a piece that came in after the act. Control: the «Trong cung vừa qua» card over the
same turn must still show rows.

| build | size | acts run | acts with a time row of hers on the act card (items) | time cards with no row (control) |
|---|---|---|---|---|
| LIVE f7dca011 | 1180x820 | 26 | 26 (104) | 0 |
| LIVE f7dca011 | 755x1000 | 28 | 27 (115) | 0 |
| r3 | 1180x820 | 28 | 0 (0) | 0 |
| r3 | 755x1000 | 16 | 0 (0) | 0 |
Page errors 0. The r2 scan (result-outcome-scan.js) on the r3 build: 0 on every column, both devices. Travel check (j76 walk that turns the
buổi inside the act): the act card keeps the act's own rows, same as LIVE. Other people's palace news inside Được («Nội vụ phủ bớt xén bổng lộc
của …») is RESULT-GON's Tin row, not counted here.
