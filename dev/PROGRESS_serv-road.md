# PROGRESS serv-road (worker SERV-ROAD for MAIN CHÍNH 210; reviewer RV-215)
START_CTX ~3 % of 1M (get_session reads 0; own estimate). Session session_018GAZkAcvD4S8CCYctaFbss. Branch review/serv-road on LIVE origin/main 98d3566b.

PRIORITY #1 CHECK: OD brief row 30/11 ~02:25Z | main: jhouse.js hsvActs (Thưởng phạt door, «Tiến cử»=recommend j14:88, «Đề bạt» jaudit dbDo + jpromsv spOpen),
j2.js:221 maid card (no reward/rank/dismiss), j8:396 + jagmaid sendMaid/amRise/amFav, j29 fireServ/servSellO, jsvt svTouch (Chủ tin −), NPC jaudit dbPromo,
jagacts3 cx3:staffUp/cx3:staff, jsvt svtMonth doi | review/*: none | claims: this seat.
KIT CHECK: reuses DOOR engine (jdoor DOOR.add + PEND «door» card, KIT §7.1 tier in title), jone TIER mode (ONE.M), kit act rows (optLine/kitParse),
result frame (resultShow), bondBars info line (span.past). No new kit part, no private CSS.

## What changed (dev/build/jsrvroad.js, loaded LAST in assemble.py)
Her personal maid (S.maid) and every own S.staff maid/eunuch: the old rows Thưởng vì/vô cớ · Phạt vì/vô cớ · Tha lỗi · Tiến cử (merit) · Đổi người · Đề bạt lên
are replaced by TWO tier doors (jone TIER mode = choice card, she picks; never a one-tap auto pick):
| door | tier | row | real effect function | Tốn | Được | Mất | odds |
|---|---|---|---|---|---|---|---|
| Nâng đỡ | nhẹ | Ban thưởng (fault → Tha lỗi cho nàng/hắn) | judgeServ thuong / tha | 1 khắc, Bạc BAL.house.thuongBac | thiện cảm +loyalJudgeServ_7/_9 (tha +_5) | (tha: others −_6) | sure |
| Nâng đỡ | vừa | Xin ghi công (công lao < BAL.dbMerit) → Thăng phẩm lên <bậc> | recommend / servMerit → staff: jpromsv spOpen (2 roads), maid: dbDo | Bạc upBac+Danh upDanh / dbCost or favour | công lao +BAL.ag.par3.house.merit / lên bậc, thiện cảm +dbGain | others −dbEnvy; hỏng −dbFail | dbOdds word |
| Nâng đỡ | nặng | Tiến cử lên hầu Hoàng thượng (maids; eunuch row locked «chỉ cung nữ…») | sendMaid(S) / amRise / amFav | 2 khắc, Bạc BAL.srvRoad.tc.bac | phong RANKS[0]; loyal ≥ riseLoy/close → ally | maid leaves (new one, thiện cảm newLoy); below → rival; tonight given up if hers | room: sure (jagmaid) / BAL.rk.maidRise |
| Xử trí | nhẹ | Răn dạy (vì <lỗi>) / Tra khảo (found spy) | judgeServ phat / servAct phat | 1 khắc | kỷ cương / răn đe (svDread) | thiện cảm −, no cause: Đức −, grudge | sure / traO |
| Xử trí | vừa | Điều đi việc ngoài ↔ Gọi về hầu trong | srNgoaiSet (s.ngoai) | 1 khắc | slips ×ngoai.leakK, reach ngoai.reach, sell −ngoai.sell; not sent/watcher | thiện cảm −ngoai.loy; Dò la/Giao việc locked; stops being thân cận | sure |
| Xử trí | nặng | Trả về Nội vụ phủ | fireServ / srFireMaid | 1 khắc, Bạc swapBac, Danh swapDanh (twice: swapTwiceDanh) | she leaves, replacement | sells secrets servSellO; grudge | BAL.house.fireOk |
- Dismissed servant (hers AND an NPC's, fireServ + servDo doi) lives on in the Nội vụ phủ pool with s.grudge + oán (BAL.relMS.srvGrudge) (law 6b).
- WHY: svTouch (m===S, Chủ tin fell through a witness) records s.svtWhy (who, how, week; BAL.srvRoad.why). Shown on: stage card info line, «Xử trí» card header,
  Cung nhân tab info line (bondBars). Tab stays INFO ONLY: owner OD 27/11 ~00:32Z «Hậu cung = info only; acts only by MEETING the person» (jamove) — the doors are on
  her person card (reached by «Tìm gặp»), not as tab buttons (MAIN 210 ask (b) answered this way, law 16).
- NPC (law 1): existing Thưởng/Phạt (cx3:staff), ghi công (staffUp), Thăng phẩm (dbPromo), Trả về (svtMonth) + NEW srNpcMonth: Chủ tin < npc.ngoaiTin → outside work, ≥ backTin → back.
- Result frame: one result per tap, title «<row> · <person>», real numbers (resultShow).

## BAL old → new
- BAL.house.fireOk: (typed roll(80) in j29 fireServ) → 80 (law 4; j29 now reads it)
- BAL.srvRoad (new, jbal2.js): tc.bac 30 (= house.upBac) · ngoai {loy 8, back 4, leakK .5, sell 15, reach 50} · newLoy 45 (= j8 sendMaid) · why {keep 3, weeks 12} · npc {ngoaiTin 35, backTin 50, ngoaiRoll 30}
- Khắc of each row = talkK (BAL.time.cost talk 1 / talkAct 2), no new khắc number.

## Tests
- node dev/test/serv-road.test.js dev → 42/42 PASS (4 runs; a servant away from the room by the day schedule skips the later steps with INFO).
- Real taps (host mode) Fold 755x1000 + iPad 1180x820: maid card + staff card show «Nâng đỡ» «Xử trí»; tap → choice card 3 rows «… · nhẹ/vừa/nặng» with Tốn/Được(+Mất/odds);
  Ban thưởng → result «Ban thưởng · <name>: thiện cảm +6 (70), Bạc −10». No h-overflow, 0 page errors. Shots: /home/user/wt/sr-tmp/shots (not in git).
- kit-std-scan REPORT_ONLY Fold+iPad: 27 FAIL (5 rules) vs LIVE 24 (3 rules) — line diff shows no new rule hit by this branch (base-only random cases).
- act-merge-j4.test.js and servant-trust.js crash identically on LIVE main (stale selectors) — pre-existing, not touched.
## Open notes for RV / MAIN
- Focus (in-scene) compact door card shows a short Được summary (e.g. Tiến cử «thiện cảm +»); the full Thành/Bại lines are in the row / «!» — kit unit K-DOOR-ACTCARD-ROWS (Foreman B) owns that look.
- Witness door wording = WORD-CLEAR seat (untouched).
## r1 (RV-215 FAIL 1c3cfe32 → fixed)
1-3. every row face built by srFace (jsrvroad): x = gains (Được/Thành) + every certain loss as «kèm:» (Kèm/Mất, kit kcls red words), a.lx = only what a failed roll adds
   (Thăng phẩm: Nội vụ phủ không duyệt…; Trả về: Nội vụ phủ không duyệt, she stays, Bạc+Danh still paid; Tiến cử without jagmaid: one night only), and o.hint in the
   kitHint grammar «thành …; hỏng thì …; nhưng …» (set on the PEND «door» rows, as jcover covHint) with the numbers (Bạc, Danh, twice-fired Danh, new maid thiện cảm 45,
   loyalty line). No commas/colons inside an item (the kit splits / relabels at them). Tiến cử: act flag dropped (the act path folded Kèm into Được) → Tốn 1 khắc (talk).
   Real taps iPad: compact face now shows TỐN · ĐƯỢC · MẤT per row.
4. door face on the person card (tier names as Được, Bạc/Danh hidden) = jone tier face → waits for B-KIT-ROWS (kit).
Old save: a LIVE 98d3566b save (ser()) loads on the branch (deser), maid card shows both doors, servMonth + srNpcMonth run, 0 page errors.
## r2 (MAIN 211 ruling on rv215)
(1) Tiến cử: Được/Kèm real (phong · nhớ ơn | mất <tên> khỏi cung · người mới chưa thân · đối thủ tranh sủng và oán · mất đêm nay); odds word whenever rolled (BAL.rk.maidRise,
    or no seat); a SURE row (seat free under jagmaid) shows no word — the kit adds an impossible «Bại» to any row with a word.
(2) Điều đi việc ngoài: Kèm/MẤT = thiện cảm −8, no dò la/việc kín/phòng bị, thôi thân cận; gains only in Được.
(3) Trả về: «hỏng:» row in her words = BẠI «Nội vụ phủ không duyệt: <tên> ở lại» + Kèm «Bạc và Danh vẫn mất».
(4) interim door face (until B-KIT-ROWS): «Nâng đỡ»/«Xử trí» line = per tier «nhẹ <row> — tốn <khắc, Bạc…> — mất: <losses>; hỏng thì …» (jsrvroad doorFold wrap).
Whole group: all 6 rows of both doors on maid + staff checked (probe q10). serv-road.test 42/42.
## r3 (RV-215 on r1 item 4 + MAIN 211 «don't wait for KIT READY»)
Door face «Nâng đỡ»/«Xử trí» on the person card (pop-up opt button + door rows): optLine of these two doors = srvFace (kit act-row parts kb/kr/krl/krv/ef):
TỐN row lists every tier «Nhẹ <việc>: 1 khắc, Bạc 10 · Vừa …: 1 khắc, Bạc 30, Danh 2 · Nặng …» (exact amounts), GHI CHÚ row «Mất (<tier> <việc>): …» per tier
(the pop-up keeps only Tốn / Ghi chú rows on a door face — a Kèm/Mất row there is dropped); no tier names under ĐƯỢC. Checked Fold + iPad pop-up text, 0 errors.
Swap to B-KIT-ROWS at KIT READY. «thôi làm cung nữ thân cận» shows only for the CHOSEN thân cận (jtc thcOf); «Cung nữ thân tín» is the personal-maid title
(kitMaidTitle), not the thân cận — correct as is.
## Log
- 30/11 ~02:50Z table → MAIN 210; OK + (a)–(d) received; code 2e27e95f, a1a10f5b (+ report commit); RV READY sent.
