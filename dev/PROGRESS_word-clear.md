# PROGRESS word-clear (worker WORD-CLEAR for MAIN CHÍNH 210, session_018GAZkA616pqMoCLkQ7QCeF)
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
