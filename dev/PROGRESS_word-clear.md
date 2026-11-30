# PROGRESS word-clear (worker WORD-CLEAR for MAIN CHÍNH 210, session_018GAZkA616pqMoCLkQ7QCeF; r2 = WORD-CLEAR-2 session_018GAZkBX7yVwYp18drzHKzs for MAIN CHÍNH 212)
Brief: dev/handover/briefs/word-clear.md (handover branch), owner row 30/11 ~02:25Z verbatim there. START_CTX ~4 % (get_session reads 0; own estimate) → roll at ~29 %, ceiling 60 %.
Branch review/word-clear on LIVE origin/main 98d3566b. Reviewer RV-215 (session_018GAZk8xGEkyYuSSopSGngm).

PRIORITY #1 CHECK: OD 1 (30/11 ~02:25Z row) | claims 2 (WORD-CLEAR, SERV-ROAD) | main jcover.js:132 door «Xử nhân chứng», jone.js ONE.M (wit missing), jopic.js:327 TMK-WARN-5 plaque rows, dev/test/tmk-warn-witcard.js + cover.js | review/* none for «Đối phó nhân chứng» / word-clear.
KIT CHECK: reuses jdoor door engine (DOOR.add, doorOpen, PEND.door card), jone ONE.M mode table, kit option rows (kitOptFinal plaques Tốn/Thành/Bại/Kèm + oddsChip) via covHint — no new part, no CSS. kit-std-scan (REPORT_ONLY, Fold + iPad): 16 on main = 16 on branch (pre-existing, nothing new).

## (a) witness door — DONE (commit 685a6c1c)
ROOT CAUSE of «tôi bấm bừa vào thì mới biết là thủ tiêu người đó»: door row `wit` (jcover, 27/11) was never listed in jone's ONE.M table, so it fell to
the default ONE mode: the person card showed ONE picked tier (often Thủ tiêu, its tier name hidden in «Ghi chú»), and a tap RAN it. Proven by mutation
(MUTATE=onemode: one tap → 5 log lines, a person gone).
FIX: (1) jone.js ONE.M `wit:{mode:"keep"}` → a tap only OPENS the door card; (2) jcover.js door renamed «Đối phó nhân chứng» (card title), her button
«Đối phó nhân chứng <tên>» (the witness's own name), help line «Người này đã trông thấy việc ngươi làm. Chọn một trong ba cách đối phó (nhẹ · vừa · nặng);
xem rõ Tốn, Thành, Bại của từng cách trước khi chọn:»; tiers unchanged «Đe dọa bịt miệng · nhẹ» · «Mua chuộc nhân chứng · vừa» · «Thủ tiêu nhân chứng · nặng»,
each with odds word + Tốn / Thành / Bại / Kèm BEFORE the tap (covHint, TMK-WARN-5). No number changed (law 4). NPC side (covNpcTurn) untouched (law 1).
Family (law 11): runtime scan of every DOOR.T row → only `wit` was a tiered door in ONE mode; guard added to the test.
Tests: dev/test/word-clear-wit.js (real click on her button: nothing runs; 3 tiers with Tốn/Được/Mất + odds; family guard) 23/23 Fold 755x1000 + iPad 1180x820;
MUTATE=onemode 6/11 FAIL, MUTATE=oldname 20/23 FAIL (as designed). cover.js ALL PASS (name check updated), tmk-warn-witcard 19/19, door-onetap 0 errors,
door-loss 0 bad, door-row-hint: 0 bad on branch (main build had 9 «gh» rows on one run — flaky, unrelated). Page errors 0.
Shots (scratchpad, not in git): wit-pop-755 / wit-door-755 / wit-pop-1180 / wit-door-1180.

## (b) WHOLE-FAMILY label scan → TABLE — MAIN 210 OK 30/11 ~02:44Z «all 13 as written — go» + witness door → «Mưu kế» tab → APPLIED (commit below)
Scan: every quoted label (n:/tag:/title/array) in dev/build/j*.js starting with a vague verb (Xử, Ra tay, Giải quyết, Động thủ, Lo liệu, Xử lý/trí, Hành động,
Ra đòn, Xuống tay, Thu xếp, Dằn mặt, Trừ khử, Đối phó, Định đoạt…). «Lo lót / Lo hậu sự / Lo bạc …» = concrete deeds → keep. «Xử án» (judge a case) → keep.
| # | where | old label | what it really does | proposed new |
|---|---|---|---|---|
| 1 | jcover.js:138 | Xử nhân chứng | witness door, 3 tiers | **Đối phó nhân chứng <tên>** — DONE (owner-ruled) |
| 2 | j15.js:51, j78.js:206, jdoor.js:219 rep | Xử tội | Hoàng hậu power: the consort is punished by the evidence she holds | Định tội theo chứng cứ |
| 3 | j34.js:37 | Ra tay với <tên> | seat contest: cut her next-round score; caught = out of the contest, Danh/Sủng − | Ngầm phá buổi diễn của <tên> |
| 4 | j70.js:257 | Ra tay <thời cơ> | her plot runs at the chosen moment | <tên cách> <thời cơ> (e.g. «Hạ độc lúc nàng đang đau ốm») |
| 5 | j70.js:304 | Ra tay ngay: <cách> | the plot runs now, without waiting for a moment | <Cách> ngay, không đợi thời cơ |
| 6 | j70.js:471 | Ra tay trước | opens a plot against her (method chosen next) | Bày mưu hại nàng trước |
| 7 | jroute.js:233 | Ra tay trước: tố nàng | accuse her first with the evidence held | Tố giác nàng trước |
| 8 | jroute.js:419 (result row) | Ra tay | poison-bowl result row label | Bỏ thuốc |
| 9 | jdh3.js:228 (record title) | Ra tay trong tối | hidden harm succeeded, not exposed | Hại người không lộ mặt |
| 10 | jrd_cnv.js:508 (choice tag) | Xử cho êm | both punished lightly | Phạt nhẹ cả hai cho êm chuyện |
| 11 | jrd_cn.js:196 | Xử đúng phép, không nặng không nhẹ | punish by the rule | Phạt đúng phép, không nặng không nhẹ |
| 12 | jgedata_w3.js:234, jrd_thd.js:730 | Xử kẻ đầu sỏ(, tha kẻ bị lôi theo) | sentence the ringleader | Trị tội kẻ đầu sỏ(, tha kẻ bị lôi theo) |
| 13 | jgedata_w3.js:235 | Xử tất cả, khoa trường mới sạch | sentence everyone | Trị tội tất cả, khoa trường mới sạch |
| 14 | j68q.js:110 / :111, j68e.js:32 | Xử theo lý, tra cho rõ · Xử cho <A> thắng · Xử nghiêng về <A> | a dispute ruling | Tra cho rõ rồi phân xử · Phân xử cho <A> thắng · Phân xử nghiêng về <A> |
| keep | j7.js:79 Dằn mặt ngay buổi đầu · jmgx.js:34 Ra tay đúng lúc (mini-game skill text) · j72sd.js:178 Xử hai cung nữ tranh trâm (event title, «phân xử» is the deed) · tab «Hành sự» | — | already says the deed | keep |
Each rename = label only (no number, no road change). Applied in source (rdfrag/cnv_ban.js + thd_tro.js too, so a road rebuild keeps them):
#2 her buttons j15 / j6 («Định tội» + «theo chứng cứ») / j78, result title j19, verdict jverdict, why-texts j78, NPC queen verb jagacts AGHH («định tội theo chứng cứ», law 1);
picture + kit group kept through an alias (jcover WCOLD: img/ACTS.json is keyed «Xử tội» → tra-khao); door rows' rep:"Xử tội" = art key, not a label.
#4 joins «vào» when the moment does not start with lúc/khi/sau («Hại thai vào một đêm vắng»). Path lists (jrd_thd path / jgedata_w3) renamed with their options.
Tests updated for the new labels: kawhy-verdict, ob-verdict, robot-save-replay, cover. Story dialogue lines («Thái hậu dặn: “Xử kẻ đầu sỏ thôi…”») = speech, kept.
NOT in the table, kept: jsgame «Ra tay» = the tap button of the «Thời cơ» mini-game (jmgx skill «Ra tay đúng lúc»), j84 «Hành động» (a word map).
Name mask: her witness button shows the name only when she knows it (k61Named, as the card title); else the bare «Đối phó nhân chứng».
Scan after: python3 dev/test/word-clear-scan.py → only the KEEP list remains.

## (c) faces that HIDE a cost (door button face on the person card shows only Tốn khắc; the member's own price sits on the opened card only)
Runtime scan (4 boots × every place × every person × every folded door; member c/w vs the face text):
| door | mode | hidden on the face |
|---|---|---|
| wit «Đối phó nhân chứng» | keep | Sức (nhẹ), Bạc (vừa — the face's «nhận 15 lượng bạc» is her gain-line, not a Tốn), Đức/Danh (Kèm/Bại) |
| sj «Thưởng phạt» (servant) | one | Danh |
| gh «Giao hảo» | tier | Bạc (Tặng quà) |
| P6 «Khiêu khích» | tier | Danh |
| P7 «Hãm hại» | tier | Bạc, Đức |
The opened card (tier rows) shows every cost before the tap; the FACE does not. Per brief: rows come from Foreman B's kit unit «tier/door row cost-gain rows»
(B-KIT-ROWS, CLAIMS 30/11 01:58Z) — NOT KIT READY yet; I wire it when it lands, no second row maker.

## (b) tests (Fold 755x1000 + iPad 1180x820)
word-clear-wit 26/26 ×3 each device (adds: witness door in «Mưu kế», «Định tội theo chứng cứ» keeps the «Xử tội» picture, no ACT named Xử tội / Ra tay…).
After the renames: split-merge ALL PASS, accw 85/85, cover ALL PASS, hadoc-loop ALL PASS (its «Ra tay ngay» finder updated), tmk-warn-witcard 19/19, or20-j68q PASS.
PRE-EXISTING, same on the build before the renames with the ORIGINAL test files: kawhy-verdict + ob-verdict crash «locator.click Timeout 8000ms — element is not
stable»; shown-odds-spend 5/6 (sgplace/frame noroll); or20-j68q / tmk-warn-witcard flaky boots (fail once on the old build, pass on rerun). Not touched.

## RV-215 FAIL r1 (f05bf2d5) → fixed
1. Door FACE hid costs (law 3): TỐN «2 khắc» only, ĐƯỢC merged the three tiers' Thành (the 15 lượng read as her gain), no Mất. INTERIM (MAIN 211 pick, until B-KIT-ROWS
   KIT READY): jcover covWitFace → her button's face drops the merged list and shows ONE WHOLE LINE PER TIER «(Nhẹ — Đe dọa bịt miệng — <odds>: tốn Sức N; được: …;
   hỏng thì …; kèm Đức −−)» · «(Vừa — … : được …; <tên> nhận thì ta tốn N lượng bạc, Đức −−; từ chối thì ta không mất gì)» · «(Nặng — … : được …; hỏng thì Danh −−−, …; kèm Đức −−−)».
   Each line is wrapped in «( … )» → kit j63 kaRows puts it whole in Ghi chú (never parsed into Tốn / Được — the SERV-ROAD trap MAIN 211 warned of). Same BAL values as the
   opened card; no kit part added. Checked on Fold + iPad: rows = Tốn · Ghi chú only, no loss under Được.
2. Flaky tests: new dev/test/lib/witwait.js (settle = boot really over: no roulette, no boot card, 3 quiet polls; doorCard = all three tiers drawn with Tốn/Thành/Bại);
   word-clear-wit + tmk-warn-witcard use it instead of fixed sleeps, and re-open her card if a late game card painted over it. Name check = the button's name is one her
   card already shows (name mask; meeting her can teach the name). 12 runs each test, Fold + iPad: all PASS (word-clear-wit 28/28, tmk-warn-witcard 20/20). cover ALL PASS.

## Rollover / next
(a) + (b) RV READY. Next: on B-KIT-ROWS KIT READY → wire (c) faces. MAIN is now 211 (session_018GAZk8sS21dc37jhkCbogL).

## r2 — WORD-CLEAR-2 (session_018GAZkBX7yVwYp18drzHKzs, MAIN CHÍNH 212) — RV-215 FAIL on ab3c3192 fixed + (c)
START_CTX ~5 % (get_session reads 0; own estimate) → roll at ~45 %, ceiling 60 %.
PRIORITY #1 CHECK ('word-clear'): OD 30/11 ~02:25Z row | review/word-clear ab3c3192 (RV-215 FAIL) | review/serv-road b2543fc3 (PASS → LAND, its jsrvroad interim face for ndo/xtri = the model) | main none | claims WORD-CLEAR seat (stopped).
KIT CHECK: reuses kaRowH (kit act row, j63) with the kit list layout (krv klist), the PEND «door» card rows the tap opens (jdoor / jone tier / jcover hint), kitParse, markTxt (Tốn form), kitRows + kitParse act line (jsgame result) — no new part, no CSS.

### Item 1 + (c): the DOOR FACE on the person card (law 3; MAIN 211 interim ruling, MAIN 212 (c) ruling)
ONE builder for every KEEP / TIER door face (jone.js end, `ONE.face`): the face is read from the SAME card the tap opens (PEND «door» rows: each way's own kit line), so
nothing new is computed (law 4) and nothing is torn by the hint parser:
- TỐN row = one whole item per way, exact amounts: «Nhẹ Đe dọa bịt miệng: 2 khắc, Sức 10 · Vừa Mua chuộc nhân chứng: 2 khắc, Bạc 15 khi thành · Nặng Thủ tiêu nhân chứng: 2 khắc»
  (a price paid only on success = the way's own negative w → «… khi thành»; a locked way keeps its price + «(chưa làm được: <why>)»).
- GHI CHÚ row = one whole item per way «Nhẹ Đe dọa bịt miệng (Khó lường): được <tên> sợ hãi, câm lặng; mất Đức −−; hỏng thì <tên> không sợ, càng ghét ta»
  (the pop-up keeps only Tốn + Ghi chú rows on a door face; plain text — a chip inside a chip is merged / de-duplicated by the kit row pass).
- no loss under «được»: a chip the kit colours as a loss (ef r) in a Thành / Được row goes to «mất»; the witness «nhận 15 lượng bạc» now stands beside «Tốn … Bạc 15 khi thành».
- a door whose ways cost only khắc and lose nothing keeps its old face. Interim until B-KIT-ROWS (KIT READY → swap; serv-road's srvFace doors ndo/xtri are left to their own face).
- sj «Thưởng phạt» (jhouse) was unlisted in ONE.M → ONE mode → one tap ran a picked reward / punishment / swap blind (same root as wit) → ONE.M.sj keep (serv-road replaces
  these rows on her own servants when it lands; nothing else uses sj).
Family scan (law 11), runtime, every place × person × KEEP/TIER door, 4–8 boots (script /home/user/wt/wc2/scan.js, copy in report):
| door | kinds | mode | BEFORE face | cost hidden before | AFTER | hidden after |
|---|---|---|---|---|---|---|
| wit Đối phó nhân chứng | rival hh npc serv maid | keep | Tốn 2 khắc · Được «<tên> sợ hãi · nhận 15 lượng bạc · không còn trên đời» | Sức, Bạc (+ Đức/Danh losses) | per-tier Tốn exact + Ghi chú được/mất/hỏng | none |
| sj Thưởng phạt | serv | one→keep | the picked way's line only, tap ran it | Bạc, Danh | 3 ways, Tốn exact + Ghi chú | none |
| gh Giao hảo | rival | tier | Tốn 1 khắc · Được «nhẹ … · vừa … · nặng …» (odds words) | Bạc | per tier | none |
| P5 Dò la | rival | tier | Tốn 1 khắc · Được … | Bạc | per tier | none |
| P6 Khiêu khích | rival hh | tier | Tốn 1 khắc · Được «vừa … · nặng …» | Danh | per tier | none |
| P7 Hãm hại | rival hh | tier | Tốn 2 khắc · Được «nhẹ … · nặng …» | Bạc, Đức | per tier (hh act rows: labelled words read too) | none |
| P8 Hạ uy thế / P9 Hại con / P10 Lấy của / P14 Ra uy | rival hh | tier | Tốn 1–2 khắc · Được = tier odds words | Đức / Bạc of act rows (not in d.m) | per tier | none |
| P11 Tố cáo / P12 Mặc cả | rival hh | keep | Tốn 2 khắc · Được merged | losses not shown | per way | none |
| dola Dò la tin tức · play Cùng chơi / Thách đấu | maid serv / rival hh | tier | Tốn khắc · Được tier odds words | losses (Thách đấu cược, dò la bị bắt) not shown | per tier | none |
| ndo / xtri (serv-road) | serv maid | tier | — (own srvFace, PASS b2543fc3) | — | untouched | — |
Pop-up DOM read (real person card, Fold 755x1000 + iPad 1180x820): wit, sj, P7 faces as above, no h-overflow, 0 page errors (shots in scratch).

### Item 2: jsgame.js «Ra tay» result button (law 3)
The button after the «Thời cơ / Mặc cả / Nghe lén» play now names the deed and its person (`sgDeedName`: «<act> <tên>», «Mua chuộc <tên>», «Nghe lén câu chuyện»)
and the result page shows the deed's own act line (Tốn / Thành / Bại with the odds after this play) in a kit row «Việc sẽ làm» right above it — the same line her
choice card showed; the ✕ (KG82.xdo) still presses it (KIT §13.9). jsgame:171 «Ra tay» inside the timing game = a game control, kept.

### Item 3: word-clear-wit
Reads the pop-up AFTER the tab switch (iPad opened «Giao thiệp» first; the old matcher took a non-door text), title only; boot queue cleared until quiet for 2 s
(the late «Thân phận kiếp này» card was the 8/12 flake); new face checks (exact Tốn per tier from BAL/covWitBac, Ghi chú per tier with odds + được + mất + hỏng thì,
nặng names Danh, no cost under Được). MUTATE=noface (old face) → 26/35 FAIL as designed.

### r2 tests (build python3 dev/build/assemble.py → dev/index.html; Fold 755x1000 + iPad 1180x820, real taps)
- tmk-warn-witcard (after merge, witwait + re-open retry): 20/20 iPad ×6 + Fold. word-clear-wit (now also reads the FACE): 35/35 Fold ×4, iPad ×9 of 10 then 35/35 ×6 after the tap check reads deed log lines only (a game log line in the same 2 s
  was the iPad flake); MUTATE=noface 26/35 FAIL, MUTATE=onemode 10/23 FAIL (as designed).
- word-clear-sgres (new, jsgame result page): 15/15 Fold + iPad — button «Hạ độc <tên>» / «Tung tin đồn <tên>» / «Dò la <tên>», act line above, real tap runs once.
- word-clear-face-scan (new, report only): table above; 0 page errors.
- cover 755 + 1180 ALL PASS · tmk-warn-witcard 19/19 Fold + iPad · door-onetap PASS · door-loss 0 bad · split-merge PASS · word-clear-scan.py → only the KEEP list.
- PRE-EXISTING (same on a main 98d3566b build in this container): door-row-hint 11 distinct bad card-hint rows (P11 Tố xa xỉ, gh Mượn son phấn / Tặng quà …; card
  hint, not the face), mg-back 2/12 (jts ✕ on top, jtd pay diff), kg82-phase «pixi really loaded» (images blocked offline), schemegames.js harness broken
  («document.scrollingElement» null on every key — replaced for this check by word-clear-sgres), kawhy-verdict / ob-verdict «element is not stable», shown-odds-spend 5/6.
- kit-std-scan REPORT_ONLY (Fold + iPad): branch X06 12 · X08 4 · X18 8 = main X06 12 · X08 4 · X18 8 (24, nothing new).
- Old save: no save field added or changed (face text + one ONE.M row + a button label) → loads as before.

### r2 merge note (04:45Z)
The old WORD-CLEAR seat pushed a183a98c (witness-only face via jcover covWitFace «( … )» lines + dev/test/lib/witwait.js) while WORD-CLEAR-2 worked. Merged:
witwait.js + its tmk-warn-witcard use KEPT (word-clear-wit uses WW.settle / WW.doorCard too); covWitFace REMOVED — the witness face is drawn by the one generic
builder ONE.face (no second face maker, law 9). MAIN 212 told.

### r2 on LIVE a2e40e74 (05:30Z): merged LIVE main (serv-road landed) — clean merge
serv-road's jsrvroad re-folds her own servants' raw list, so the witness name set in jcover's talkOpts wrapper was lost on her maid → the naming moved to the shared
fold wrapper (jone doorFold → jcover covWitName), every fold. serv-road ndo / xtri keep their own srvFace in the pop-up (the ONE.face optLine wrapper skips a srvFace row).
Re-run on the merged build: word-clear-wit 35/35 Fold + iPad · tmk-warn-witcard 20/20 Fold + iPad · word-clear-sgres 15/15 Fold + iPad · serv-road.test 42/42 ×2 ·
cover ALL PASS 755 + 1180 · door-onetap PASS · door-loss 0 bad (631 ways) · split-merge ALL PASS · face scan: 15 faces, hidden after = none, 0 page errors.
Root index.html / sw.js not rebuilt on this branch (dev/build only; the lander rebuilds, as for ab3c3192).

### r2 (b-wide) MAIN 213 ruling 04:48Z: every result / door button that says only a vague verb → name the deed (law 11 scan)
Scan: grep of every button label / option n in dev/build/j*.js equal to a bare vague verb (Ra tay, Ra tay ngay, Làm, Làm ngay, Tiến hành, Thực hiện, Hành động,
Động thủ, Xuống tay, Xử lý, Giải quyết, Thi hành) + every mini-game result button id (kg82ok, sgdo, toildone):
| where | label | what the tap does | before → after |
|---|---|---|---|
| jsgame.js:314 result (sgdo) | Ra tay | runs the deed the play was for | → «<act> <tên>» («Hạ độc …», «Tung tin đồn …», «Dò la …», «Mua chuộc <tên>», «Nghe lén câu chuyện») + the act line (Tốn / Thành / Bại) above it — DONE |
| jsgame.js:171 in-game tap | Ra tay | game control: tap while the watcher looks away (scores the round, runs nothing) | keep (game control, as RV-215 noted) |
| jroute.js:431 in-game tap (poison bowl) | Ra tay | game control: tap while no gaze touches the bowl | keep (game control) |
| jroute.js:420 / 449, j82, jexam, jts, jtd, jslap, jtoil results | Đã hiểu | closes the result of a deed already done in the game | keep (not a deed button) |
| jtamco.js:41 road card | Làm như thường | one of three priced ways (with its own Tốn / Thành rows) | keep (names the way; KIT §28.6i) |
Route (MAIN «through the door/act card»): the deed was picked on its act / door card before the play (sgpick card shows its full line); the result page repeats
that card's act line with the post-play odds, and the named button runs only that deed (no other road).
