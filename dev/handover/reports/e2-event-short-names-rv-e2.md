# RV-E2-73 — review/e2-event-short-names (a6649e23) on LIVE 7b45d484 — sonnet reviewer
PRIORITY #1 CHECK: OD 01/12 ~22:00Z «tên ngắn» on the FRONT + MAIN 220 EVENT-SHORT-NAMES | main jkhand.js kitHandShort (derived) | review/e2-event-short-names a6649e23, review/kit-flip-move-r7-wip 1d2eb585 (reads o.sn first, NOW pushed) | claims E2-EVENT-SHORT-NAMES + P2/P2b/P3/P4 DONE, this seat RV-E2-73. KIT CHECK: reuses kitHand only (branch adds no CSS/kit part).

## VERDICT: **FAIL** review/e2-event-short-names-rv-e2 (= a6649e23, already a fast-forward of LIVE 7b45d484, nothing fixed by me). Reasons: (1) coverage hole 232 lines, (2) quality sample 12/150 = 8 % definitely bad (+9 weak) > 5 %, plus 3 whole-family defects. Loader, front and quickcheck are fine.

## (1) COVERAGE — scan rerun: `options 9145 · need 6103 · MISSING 0 · authored 6103 · BAD 0` ✓ — but the scan is blind to a family (law 11)
The scan regex needs `{n:"…"`; option literals whose `n:` is NOT the first key are never listed: `{need:["hh"],n:…}`, `{a:"tt_co",tag:…,w:"dad",n:…}`, `{k:"khac",g:"gian",who:"c",n:…}`, `kcCard({g:"khue",n:…})`, `rtCard`, `{id:"x",n:…}`, `{cap:1,n:…}`. Independent scan (any `n:` key, > 4 words, not in SN, not a SNPAT match, non-option files removed): **232 option lines have NO short name** → the card front falls back to the derived rule. By shard (source file): j97 47 · jrd_cn 36 · jkc 25 · jemoact 25 · jkc2 23 · jroute 8 · jrd_muoi 7 · jrd_pt 5 · 4 each: jrd_tt jrd_thd jrd_td jrd_pt2 jrd_nc jrd_dtq jrd_cnv jrd_ch jrd_bd2 jrd_bd jkc3 · jtsb 3 · jpromsv 2 · 1 each: jttw jscent jrcv jmen jkcco jeitem jdoor jact2 j78. Examples: «Bẩm Hoàng hậu cấm đồn» is short enough, but «Xin cha giao sổ môn sinh vào tay ngươi», «Viết nhật ký giấu kín (kcCard)», «Mắng cung nữ cung khác», «Ngẩng lên bắn đôi nhạn đang bay qua ngự giá», «Xin Hoàng thượng cho viết thư khuyên cha thu mật lệnh, đóng cả ấn Đại Hy» have none. Full list: reports/e2-event-short-names-rv-e2-lists.tsv § A. FIX: widen the scan (any `n:` key, e.g. `(?<![A-Za-z0-9_$.])n:`) then author these (stamp works for them: snStamp keys on c.n only).

## (2) QUALITY — 150 random pairs (seed 20260202, all 100+ shards; list § C of the TSV)
I judged each against VANPHONG + QUALITY RULES a–e + law 3 (meaning / hidden cost). **DEFINITELY BAD 12 = 8 %** (> 5 % → FAIL), by shard:
- #7 jrd_muoi «Nhận lời, lấy diêm dẫn» → «Nhận lời lấy dẫn» (dẫn = diêm dẫn, unreadable)
- #12 jrd_muoi «Xin Hoàng hậu nói với Hoàng thượng một lời» → «Nhờ tâu giúp vua» (drops WHO; same act as jreign #1 «Nhờ Hoàng hậu nói giúp một lời» → «Nhờ nói giúp lời» — two names for one act)
- #13 jrd_bd2 «Đòi thư lại trả bạc cho người chạy nạn» → «Bắt thư lại hoàn» (dangling, object «bạc» lost, Đòi→Bắt)
- #23 j67 «Mời thái y chứng minh không phải do học» → «Mời thái y chứng» (cut mid-word)
- #24 jkc3b «Bảo gia nhân trông lầm người» → «Bảo gia nhân» (no act at all)
- #43 jrd_muoi «Xin Hoàng thượng đọc cả sổ đê» → «Xin vua đọc đê» (nonsense: sổ → đê)
- #63 jrd_dtq «Nhờ Hoàng hậu chuyển lời» → «Nhờ Hậu chuyển lời» and #130 jrd_tt «Xin Hoàng hậu tra rõ» → «Xin Hậu tra rõ» (bare «Hậu»; elsewhere «Hoàng hậu» is kept, #17 #51)
- #90 jrd_bd2 «Bảo lão tướng: đổi cả bạc giữ lửa, ta trả giá cao» → «Bảo đổi bạc lửa» (garbled)
- #94 jrd_pt2 «Im lặng, xin Hoàng thượng xét» → «Làm ngơ» (hides the appeal to the Emperor; law 3). The shared «Làm ngơ» is wrongly applied wherever «Im lặng» is followed by another act («để Hoàng thượng phán», «để triều thần quyết», «để cha tự đáp») — check the 25 «Làm ngơ» rows
- #125 j67 «Đổi im lặng lấy việc thả thuyền» → «Mua sự im lặng» (meaning REVERSED: she keeps silent in trade; the name says she buys silence)
- #9 jkc3a «Khuyên cha ở lại kinh thành» → «Ở lại kinh thành» (subject flips to the player)
WEAK (9, fix if touched): #2 «Xin được bảo hộ» (person Thái hậu dropped), #15, #19 «Đòi lại phần cắt», #64 (condition «đao để lại ngoài ải» dropped), #81 jrd_pt2 «Bỏ bạc lo gia hạn độ điệp» → «Gia hạn độ điệp» (the cost word «bạc» vanishes — law 3), #83 «Dồn nghi sang người», #92 («Xin Hoàng thượng cho rước…» → active «Rước tượng sang chùa»), #106/#108 same act «Thưa: không dám bàn…» → «Thưa không dám bàn» vs «Không dám bàn», #146.
Clean: the other ~129 pairs read fine (verb + object, cổ trang, ≤ 4 syllables, no %/digit/comma).

WHOLE-FAMILY DEFECTS (machine lists, TSV § B; each row to be eyeballed, ~40–60 % are real):
- **«Hậu» for Hoàng hậu: 25 names** (jrd_tt 10, j67 5, jrd_dtq 4, jrd_cnv 3, jrd_pt2 2, jrd_bd2 1) → rewrite «Hoàng hậu» (2 syll.; «Xin Hoàng hậu giúp» etc.). One of them: «Xin Hậu cho ở».
- **Names ending on a transitive verb with its object dropped: 152 candidates** (jrd_cnv 25, jrd_td 23, jrd_dtq 14, jrd_thd 11, jrd_cn 10, j67 8, jrd_ch 8, jrd_pt 8, jrd_muoi 6, jrd_pt2 6, jrd_nc 5, jreign 5, jend14 4, jrd_bd2 4, jrd_bd 3, jrd_tt 3, j7 2, j96 2, + 1 each) e.g. «Nhờ thái giám dẫn», «Nhờ Ngự sử dâng», «Nhờ phó tướng đưa», «Gửi quà người chưa», «Cúi đầu không dặn», «Báo bà tự lấy», «Xin Hoàng hậu hoàn». The scan's DANGLE list is too short (che canh ngã tha bắt đòi xin nhờ cho để theo chờ sai trả bán): add dâng dẫn đưa nói tâu giữ hỏi mang mời gọi kể hoàn ở … and fail on them.
- **Shared names over-applied:** «Làm ngơ» (25) and «Xin Thái hậu giúp» (9, incl. «Xin Thái hậu nói giúp cha», «Cầu xin Thái hậu che chở») merge acts that differ in object/appeal.
Extrapolated: 8 % of 6103 ≈ 490 names + the 25/152 families (overlapping). Not fixable on the rv branch in a review pass → a fixer should redo, by shard in this order: jrd_cnv, jrd_td, jrd_dtq, jrd_thd, jrd_cn, jrd_muoi, jrd_pt/pt2, jrd_ch, jrd_nc, jrd_bd/bd2, jrd_tt, j67, jreign, jend14 + the § A coverage list.

## (3) LOADER — PASS
Diff vs LIVE = assemble.py +4, jsn.js (new), dev/test/*3, sn/*.js data, built index.html/sw.js. jsn.js only stamps `o.sn` (showModal wrapper, idempotent, try/catch); touches no BAL number, odds, result or CSS (law 4, 9 ✓). 637 placeholder keys → SNPAT regex `.{1,40}?`: no key shorter than 14 literal chars; exact match wins over pattern; cross-check of every pattern against every literal key: 1 theoretical overlap, resolved by exact-first. Old save loads (quickcheck «old save ok»). Page errors 0 (quickcheck + short-names-hands, Fold + iPad).

## (4) FRONT — PASS with r7 merged locally (B's r7 IS now pushed: review/kit-flip-move-r7-wip 1d2eb585, «kitHandShort reads option sn first (face .khsn, whole line on the back)»)
Local merge of rv + r7 (built-only conflict, rebuilt; scratch, not pushed): `short-names-hands.js` (NOTAP) Fold 755x1000 + iPad 1180x820, 3 hands each: `front=sn` on all 6, sn missing/bad 0, page errors 0. Shots looked (scratch h755-1, h1180-2): faces read «Giữ phận hầu hạ · Giấu thư trong hộp · Cáo bệnh đóng cửa»; «Xin hầu cô mẫu · Dâng danh sách vua · Chép sổ giữ riêng · Cắt đứt tình cũ», 1–2 lines, no overflow. Back/whole line is r7's own gate (kit-q72 / kit-hand-sn); not re-tested here. DEPENDENCY: this branch changes no visible face without r7 → land r7 with/before it.

## (5) QUICKCHECK on the rv (HEAD a6649e23): `QUICKCHECK PASS · open 2375 ms · old save ok · perf new/live render 271/296 ms, tab 402/359, buổi 1430/1629, tasks>200 24/25`. Core gates FAIL = the known flakes only: 90-button-crawl (rc=143 watchdog 600 s), 92b look-family, 95 next-dead, 96 noise-hygiene (NOISE-DAY 0 full days). Per-gate A/B vs LIVE (same box, interleaved): 95 next-dead «FIX-6 FAIL 4» on LIVE AND new (identical); 92b look-family: new FAIL 1 once under load, then new PASS ×2, LIVE PASS ×3 → load flake; 90/96 are robot/watchdog, same as the lead's run. No gate regressed.

## WHAT THE FIXER DOES (new branch from review/e2-event-short-names, then back to a reviewer)
1 widen the scan regex (§ 1) and the DANGLE list; add a «Hậu»-alone check; 2 author the 232 lines (§ A); 3 redo the §-B lists + the 12 bad of the sample (+ the whole shard when the rate is high: jrd_* are the weakest); 4 re-sample 150 → ≤ 5 % bad; 5 r7 lands first.
~85 % xong / ~0 % chơi được (names exist and load; fronts wait on r7; bad-name rate and the coverage hole remain).
