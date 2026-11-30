# PROGRESS event-cull (worker EVENT-CULL, MAIN CHÍNH 210 → 211 session_018GAZk8sS21dc37jhkCbogL; reviewer RV-215 session_018GAZk8xGEkyYuSSopSGngm)
HANDOVER LINE: START_CTX ~3 % (get_session reads 0; own estimate) → rolled at ~28 % (START + 25 %). Branch review/event-cull (base LIVE main 98d3566b).
Brief: dev/handover/briefs/event-cull.md (handover branch), owner row verbatim there + owner 02:55Z correction (relayed by MAIN 210; MAIN edited the OD row in place — it was not yet on the handover branch at 02:55Z, re-check it):
«bỏ cái phần thi mà liên quan tới mấy cái màu quần áo đó».
PRIORITY #1 CHECK ('vô dụng'): OD 2 | ledger 0 | claims 0 | main 15 | review/* 0 | archive 1 · reused act-audit snapshot + EVENT-BUDGET robot harness.

## MAIN 210 OK (02:52Z), with one change
Proceed with the audit proposals EXCEPT B: jdc «Y phục dự <lễ>» = CUT ENTIRELY (no check, no modifier, no card, no colour-prep/buy errand, BAL.dc, contest «y phục −N», item «Màu / Hợp mùa» rows); items stay.
night1 «Hầu chuyện» → fix, but coordinate with TALK-MERGE session_018GAZk9o1A1sNg1UsA2mYij (owns talk buttons). Split with EVENT-BUDGET-2 session_018GAZk9G5J6yrTo3sFVpDUo: EVENT-CULL = the cards in dev/reports/event-cull.md; EVENT-BUDGET-2 = news / notice summary cards (told it 30/11). Coordinate with FEST-FAVOR session_018GAZkAURymaqBNsshBxfeE (its festival work must not use a dress modifier any more).

## STATUS
- Step 1 AUDIT: DONE → dev/reports/event-cull.md (+ event-cull-static.tsv, event-cull-runtime.md).
- Step 2, done so far — B (jdc dress code) REMOVED:
  - dev/build/jdc.js rewritten to THE ONE LOAN RULE only (dcBorrow / dcGiveBack / dcReturn / dcMigTs / loan book / «not hers» guards / co-op dcout·dcin / item row «Mượn của …»). Gone: colours, season fit («Áo trái mùa», «Sang mùa mới», NPC season dress), festival gate «Y phục dự <lễ>» (Cài / Mượn / Mua / Cứ thế vào dự / Cáo lỗi), NPC festival roads + mocking, «<tên> xin mượn trâm», j71 SC7 / det7 «y phục −N» / present7 / fMake7 wrappers, item «Màu / Hợp mùa» rows, wear-slot «Trái mùa», calendar «Y phục:» line.
  - jdc0.js: the hook now only returns loans. jbal2: BAL.dc → BAL.loan {use, thanks, wait}.
  - Family scan: no other module calls a removed dc* function (jnolock mentions dcGateK in a comment only); jevb «Cho mượn» (dcBorrow / dcFree / dcLend) and jts (dcGiveBack / dcMigTs) keep working.
  - Old saves: queued «dcGate» / «dcAsk» cards are dropped on load (rcpMk «no generator»); S.dcF / dcNk / dcNp / dcAk / dcSw are ignored.
  - Tests: retired dresscode.test.js, dresscode-npc-scan.js, dresscode-shots.js, dc-borrow-fail.js, coop-dresscode.js, dresscode-loan-scan.js, coop-dresscode-scan.js (all drove the removed gate). dresscode-loans.js → dev/test/loan-rule.test.js, ALL PASS: no dc function / BAL.dc / dress card over 12 tuần of robot play; a lent piece moves, shows «Mượn của …» and comes home exactly once on 4 paths; an old save with a dcGate card loads. NOTE: the old dresscode-loans.js already FAILED on LIVE main (1/52), because a bare endTurn() no longer ends a tuần; the new test drives time with the robot bot. save-unseen-lists.js: dcAsk generator line removed.
  - Smoke after: robot Fold + iPad, 0 page errors, 0 dress-code cards. Root index.html + sw.js rebuilt (dev/site/build_site.sh).
  - KIT NOTE for the kit keeper: kitColDot / kitColDots (KIT §60.1, jtoil) now have NO caller in the game (their only user was the dress code). They read BAL.dc.fam (gone) behind a guard → retiring or keeping them is the kit keeper's call. dev/test/kit-e-rows.js sets BAL.dc itself and still runs.

## EVENT-CULL-2 (session_018GAZk9bSNSShZmbm3x7nrV, START_CTX ~4 %): NEXT 1→8 ALL DONE — see dev/reports/event-cull.md «STEP 2 + 3 DONE». RV READY sent to RV-215 + MAIN 211.
Commits: afbfc0b4 (1) · 22f39f65 (2) · 848aea29 (3) · b74e66ec (4) · 24d1f9f6 + rebuild (5) · (6) · 815a7f1b (7) · step 3 commit (shots test, toil hint wording, after table).
If RV-215 asks for fixes: worktree /home/user/wt/ecull2; build python3 dev/build/assemble.py && sh dev/site/build_site.sh; tests listed in the report table.

## NEXT (successor), in this order; every line through the kit / dilLine, numbers from BAL
1. A: CUT j72c-court-040, j72c-craft-013, j72c-craft-036, j72c-fam-065 at their writer files dev/handover/content/thin/j72seeds*.md + rebuild (python3 dev/build/j72sd_build.py; validator dev/test/j72seeds_validate.py); CUT road step pf_lich#4 (writer dev/handover/content/thin/rdseeds_*.md → dev/build/jrdcsd_build.py). FIX j72c-court-009 (TH taste vs emperor: right pick named Được, wrong named Mất) and j72c-fam-043 (the pin becomes a real item that leaves her chest for the daughter + named Được/Mất). Family scan first (git grep the ids: DLGS_DATA «j72:<id>» dialogue scenes ride on them → cut those dlg rows too, writer dev/handover/content/dlg/*.md + jdlgsd_build.py).
2. C: jtoil.js ~L735-743 (TOIL reaction opts): praise cards (one «Tạ ơn / Cảm tạ — không đổi gì») → no card, one Sổ ghi line naming the change; scold / tease cards: drop «Cười trừ / Cười cho qua / Im lặng lui đi» (no-change roads), the rest name Được/Mất in the hint.
3. D: jty.js ~L64-67 «Ra ngoài khi mặc trung y?»: «Khoác y phục rồi đi» (really dresses her, Tốn khắc) + «Vẫn đi» (Mất named); drop «Ở lại».
4. One-button no-change cards → Sổ ghi line: «Kỳ nguyệt sự · Báo đúng ngày» (cyrep), «Tiếng thơm / Tiếng xấu · Đã hiểu», «Điềm báo · Đã rõ», «Danh hiệu mới · Đeo ngay», «Đeo «…» · Học mau tiến».
5. Decline-road family (RV-214 «Thôi»): j17 dilLine — a Thôi / Không dự / Để sau / Ngồi xem / Đứng xem rồi về road names what she keeps and gives up (j71i / j71x invitations, nfch Kính sự phòng, ttw, Lễ Phật, Sứ đoàn, Hội Phượng, Yến tiệc).
6. Craft material pick «<món>: dùng vật liệu gì?»: the plain tier says what it makes (not «ĐƯỢC không»). «Tắm gội chờ giá» (ksp): name its Được.
7. night1 «Hầu chuyện»: verify (forced roll) why Sủng does not move; fix with TALK-MERGE.
8. Step 3: node dev/measure/eventcull-run.js 6 <out> 36 on Fold (VP=755x1000) + iPad (VP=1180x820 SH=3), table vs BEFORE (cards/day 15.56: Fold 17.20 / iPad 13.88); real taps + shots on Fold + iPad; then RV READY → RV-215 + MAIN 211.

## Resume
Worktree used: /home/user/wt-ec (origin/main 98d3566b + review/event-cull). Build: python3 dev/build/assemble.py (dev/index.html), then sh dev/site/build_site.sh (root index.html + sw.js; commit both).
Tools: node dev/tools/event-cull-audit.js <out.json> (static) · node dev/measure/eventcull-run.js <lives> <out.json> 36 → node dev/measure/eventcull-table.js <runs…> · node dev/test/loan-rule.test.js dev/index.html.
