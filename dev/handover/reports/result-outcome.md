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
  so nothing that rode the span before it), adds the promise to Được on success / the «hỏng» words to Mất on BẠI (deduped), and when the act wrote no
  line at all says «Việc đã thành.» / «Việc đã xong.» / «Việc không thành.» (`KA_OUTW`). Seal untouched (THÀNH / BẠI / BỎ DỞ / KẾT QUẢ per KIT §7.1).
- «Đút lót lật thẻ» (j2 talk ksp, also the deck card «Hối lộ Kính sự phòng» via directActs): own sentence
  «Tổng quản Kính sự phòng nhận bạc, hứa đặt thẻ bài của ngươi lên trên mâm.»; the «2 tuần» and S.tablet now read BAL.tw.g.ksp (law 4; jtwoway already
  set S.tablet from it, the card text had a typed 2).
- KIT.md §7 item 2 written in place (canon overwrite). CHANGE.txt line. No new UI part: same kit rows (.kr-duoc / .kr-mat), same seal.

## Scan `node dev/test/result-outcome-scan.js <url> <WxH>`
Every act she can press, through the real button act(i) → runOpt → result card: the Hành sự deck (deal), the direct place acts, the talk options of
every person kind (ksp, th, maid, ty, peddler, emp, hh, 2 rivals); a weather turn is forced into the act's khắc (the owner's case). Faults:
weatherSen (sentence = weather / walking line), noSen (no sentence), noPromise (worked, card promised sure Được words, result does not show them).

| build | size | acts run | weatherSen | noSen | noPromise | acts with a fault |
|---|---|---|---|---|---|---|
| LIVE c019fcef | 1180x820 | 77 | 77 | 0 | 57 | 77 |
| LIVE c019fcef, weather not forced (earlier run) | 1180x820 | 70 | 3 | 51 | 48 | — |
| review/result-outcome | 1180x820 | 70 | 0 | 0 | 0 | 0 |
| review/result-outcome | 755x1000 | 75 | 0 | 0 | 0 | 0 |

LIVE faults by source (forced weather): deck 24, talk:rival 7, talk:hh 7, talk:ty 6, talk:maid 6, talk:ksp 6, talk:emp 5, talk:th 5. Skipped (no card in
the scan's state: opens a picker / not offered): ~10 per run, listed as SKIP in the output. Page errors 0.
Other tests on the new build: wx-khac.js ALL OK. result-reason.js FAILS the same way on LIVE c019fcef (stale «withWhy» expectation, not this branch).

## Stills (looked at; PNGs are git-ignored, local in dev/handover/reports/result-outcome/)
- live-1180x820 / live-755x1000: the owner's box reproduced — KẾT QUẢ · «Trời bỗng đổ mưa rào.» · Mất Bạc −30.
- index-1180x820: KẾT QUẢ · «Tổng quản Kính sự phòng nhận bạc, hứa đặt thẻ bài của ta lên trên mâm.» · ĐƯỢC «2 tuần tới dễ được lật thẻ: khả năng vừa →
  dễ hơn một bậc» · MẤT Bạc −30. Fits above the tab bar.
- index-755x1000: same box, fits, over the VIỆC band.

## Left for others (not changed here)
- NEWS-LAYOUT (result-gon): on iPad the Được row also lists other people's doings («Phi Tư Mã Diệu Âm mua lư hương đồng nhỏ ở Nội vụ phủ», «Thường tại …
  hầu hạ Thái hậu») — same on LIVE; those are news lines, its scope.
- Law 7 question for MAIN: the card's promise uses `chanceW` (j1) words «khả năng thấp / vừa / không có khả năng», not the 7-band ladder; at night
  chance 0 the card reads «không có khả năng → dễ hơn một bậc». Existing card text, shown now in the result too; not changed (law 16).
- Sure acts keep the kit's grey «KẾT QUẢ» seal (KIT §7.1, owner 11/15 «THÀNH / BẠI come ONLY from the act's own roll»); the outcome is told by the
  sentence + Được. If MAIN wants a word for a sure act that landed, that is a kit change for the kit keeper.

## Handover
Done in one session; nothing pending.
