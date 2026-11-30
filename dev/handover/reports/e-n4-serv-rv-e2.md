# RV-E2-5 — review of review/e-n4-serv @ 80661e5f (BIG: door rules + BAL) — reviewer session_01DgYSWmimEMuB6VgwMmDiyu, Foreman E2, 30/11

PRIORITY #1 CHECK ('Phận sự|Lãnh cung|e-n4-serv'): OD 56 | ledger 2 | claims 8 | main 15 | review/* 1 (review/e-n4-serv) | archive 0 → reviewed the author branch, nothing rebuilt. Author brief dev/handover/briefs/E-N4-SERV.md HAS its PRIORITY #1 line; the author report has it for both seats.
KIT CHECK: reuses DOOR.card kit option rows, jone tierRows / deckPaint, kit odds words, hireCard ring (KIT §101.9), ✕ = Thôi. No new kit part (checked the diff: no CSS, no new chip / row / frame). Checklist dev/kit/KIT_CHECKLIST.md: kit-std-scan REPORT_ONLY Fold + iPad = FAIL 16 (X06 12, X08 4), the same pre-existing counts the author found on LIVE; nothing new.
Read: ★18 LAWS + START_CORE, START_WORKER, START_REVIEWER, REVIEWER.txt, E2-RV-COMMON, E-COMMON-3011 (OD L2897 row), author brief + report.

## VERDICT: **PASS d79ab72d — ★ LAND READY** (review/e-n4-serv-rv-e2, FF on LIVE 93b74df9; 2 law-2 tier faults fixed by the reviewer, below)

Base: origin/main 93b74df9 (LIVE) is an ancestor of the author tip 80661e5f (author merged it), so no merge was needed. Reviewer branch review/e-n4-serv-rv-e2 = 80661e5f + 1 reviewer fix commit **d79ab72d** (descendant of LIVE 93b74df9, FF-able).

## Laws checked

| law | result |
|---|---|
| 2 one flat set ≤3, no nested tiers, ONE BUTTON MANY RESULTS (L2897) | author: PASS for structure; **2 tier-content faults found and fixed by the reviewer** (below). After fix: «Hầu việc» = nhẹ · vừa · nặng (≤3 rows, no row splits again); «Ra khỏi lãnh cung» = nhẹ (4 pleas) · nặng (kêu oan letter), 1 tier present = one tap; «Thêm người hầu» = ONE button → the Nội vụ phủ candidate card (she picks WHOM, MAIN 168 keep-choice, not tiers). |
| 2 no feature lost | «Xin ân xá» (Cầu xin · Nhờ <con> cầu xin · Gửi bài thơ cũ) and «Kêu oan» (Nhờ người bên ngoài · Nhờ <người> đưa thư kêu oan): all 5 ways survive as variants of the ONE door (d_cold1 regex, test B lists them in the door's ways; 30-seed scan: the door ran Cầu xin / Gửi bài thơ cũ / offered the kêu oan row). «Theo hầu chủ» and (reviewer fix) «Việc chủ sai» stay as their own cards. Per-kind hire stays for NPC / tests (hireCard(role)). SERV-ROAD «Nâng đỡ» / «Xử trí» untouched (not in the diff; both present on the maid pop-up). PASS |
| 3 Tốn/Được/Mất before + named result after | tier rows print odds word · Tốn · Thành · Bại (LIVE kit row). Face = run: 30-seed scan of the Lãnh cung door, every one-tap face named the way that ran (Cầu xin ×12, Gửi bài thơ cũ ×2, card ×16). Result names the way (ONE.last / Nhật ký, test A/B; shot: «THÀNH Cầu xin · được tha · MẤT Bạc −20»). PASS |
| 1 NPC parity | NPCs run coldActsOf / SRVA / p3HireRole directly; tiers change only her picker; the hire price for NPC (jagacts3 hireTake) = the same BAL.house.hireBac. PASS |
| 4 one hire price key | charge, refund, log, face, guard, NPC all read BAL.house.hireBac; `git grep j29.bacFx` = 0. PASS |
| 7 wording | new words: «Thêm người hầu», «thêm 1 người hầu: chọn một cung nữ hay thái giám Nội vụ phủ đưa sang», «hậu cung hết người hầu», «chọn mức». No %, odds words only. PASS |
| 9 / 11 kit + group | no private part; the hire button changed in BOTH places (j10 house panel + j15 maid pop-up). PASS |
| 12 Fold 755x1000 + iPad 1180x820 | looked at: Fold «Hầu việc» card (2 rows: Quét sân · nhẹ Rất vững Tốn 1 khắc Sức 5 / Dâng trà · vừa Rất vững Tốn 1 khắc Sức 2, Bại Chủ tin −−), iPad lãnh cung deck (door face «Ra khỏi lãnh cung · Gửi bài thơ cũ · Tùy duyên · Tốn 2 khắc» + result card «Cầu xin»). Clean, no overflow, no cut text (pictures blank: CDN blocked in this box). PASS |
| old save | saves written by LIVE 93b74df9 (cung-nữ road, lãnh cung, household) load into the new build, deal + render, 0 page errors, Fold + iPad. PASS |
| perf (MAIN 213 interleaved) | quickcheck.js INTERLEAVED new/LIVE 93b74df9, 5+5, same box: render 283/263 ms · tab 509/582 · buổi 1979/1573 (gate base+max(1500, ×0.5) OK) · tasks>200 35/37 · open 2065 ms · old save ok → **QUICKCHECK PASS**. Full quickcheck.sh stopped at G4 92b look-family «FAIL 1» (Fold «Tâm trạng · Ngươi» ✕ tap): the SAME «FAIL 1» on LIVE 93b74df9 (2/2 runs each, same box) → pre-existing, not this branch. playableMs higher on new = more «ban hoa» rerolls in its runs (16), not gated. PASS |

## Faults found → fixed by the reviewer (d79ab72d, small: 2 regex lines in jone.js, 1 in jdoor5.js, tests)

1. **Lãnh cung nhẹ / vừa did not rise (law 2: «cost (Tốn) and result (Được / Mất) rise together by tier»; «look-alike buttons with the same result kind merge into one»).** Nhẹ Cầu xin = Bạc 20 + 2 khắc, odds 10 + Ân/2 + Sủng/4 → «được tha»; Vừa Gửi bài thơ cũ = 2 khắc, no bạc, odds 10 + Ân/2 + thi·8 → the same «được tha» (BAL.ag.par3.cold, odb.j14): vừa was cheaper and at least as likely. Fold run: vừa picked Nhờ người bên ngoài «Khó lường» + faction thế lực −−− while nhẹ was «Tùy duyên» → vừa strictly worse. Fix: the 4 pleas (same result kind) = ONE nhẹ row, the game picks the best of the 4 for her (L2897); nặng = the kêu oan letter (minh oan + phục vị, his life at stake) — Tốn / Được / Mất all rise. When no lover can carry the letter the door is one tap (mode ONE), face = the way that runs.
2. **«Việc chủ sai» inside «Hầu việc» nặng shadowed «Hầu trà khi ngự giá» and walked her away (law 2 / L2897 «real results», no feature lost).** Việc chủ sai is o 100 (Rất vững): the favour pick (best odds word) always took it over the rolled ngự-giá tea, so on an errand day the maid's only road to the Emperor's eye was never picked; its face read «Được trả lời lệnh chủ…» while the tap accepts the errand and walks her to the place (srvGoTo) — the very reason the author split «Theo hầu chủ». Fix: Việc chủ sai leaves the door like Theo hầu chủ (its own deck card when offered); nặng = Hầu trà khi ngự giá (highest Được: Hoàng thượng để ý; highest Mất: chủ ghen). Author open point «Việc chủ sai in Nặng shows 1 khắc» is closed by this.
3. Tests: dev/test/e-n4-serv.js follows (Việc chủ sai own button, not in the door; lãnh cung 1–2 rows or one tap; robust to the scenario world re-roll — was flaky 1/4 runs) → **ALL OK 38 checks, 5 runs in a row**, Fold + iPad. dev/test/act-merge-j4.test.js hire line → «Thêm người hầu» (that test already crashes at its step 1 «Học» on LIVE 93b74df9 too — pre-existing, not this branch).

## Non-blocking notes (not this branch; for the owners named)
- jone favour pick ties ignore Tốn: with equal odds words it picks Cầu xin (Bạc 20) or Gửi bài thơ cũ (free) by chance; L2897 «most useful to her» would prefer the cheaper one (engine-wide, jone owner).
- Hầu việc vừa «Dâng trà» costs less Sức than nhẹ «Quét sân» (2 vs 5); accepted: vừa carries the Mất (Chủ tin −−) and the bigger Được (Chủ tin ++), so the stake rises.
- jagacts3:168/172 the NPC hire is labelled «Thêm cung nữ» even when the role is a thái giám (NPC log label, pre-existing).
- deck door face prints «Tốn không» next to «1–2 khắc» (deckPaint, engine-wide; author note).
- act-merge-j4 / act-merge-j5: stale since DOOR-ONETAP (crash / 5 FAIL on LIVE as well).

Shots: scratch only (deleted with this verdict), none in git, none on the CDN.
