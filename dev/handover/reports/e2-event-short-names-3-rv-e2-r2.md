# RV-E2-78 — review/e2-event-short-names-3 ec2a8252 — PASS d688836d
PRIORITY #1 CHECK: OD short-names rulings (FOREMAN_E_STATUS RV-E2-73/75/77, «never hide who is asked») | main none (short names not on LIVE) | review/* e2-event-short-names-3 ec2a8252, -2-rv-e2 269873b1 | claims E2-SN-INTERMED-2 (author, done).
Reviewer: RV-E2-78 session_01DgYSWoVb22WFu5jStMQkTC (sonnet, SMALL). Never the author.

## Verdict: PASS d688836d (review/e2-event-short-names-3-rv-e2, pushed; descends from LIVE 1dfa1331). Lands AFTER a fixed B card r7.
Restacks (LIVE moved 48a27e70 → 5dd8f836 → 1dfa1331 while reviewing): built-only conflicts (index.html, sw.js) → ours + build_site.sh each time. LIVE 1dfa1331 added 3 new home-guest options (jhguest «Nhẹ · Cáo bệnh, không tiếp» …) with no short name → MISSING 3; added shard dev/build/sn/jhguest.js («Nhẹ · Cáo bệnh», «Vừa · Mời trà», «Nặng · Giữ bữa») → MISSING 0.

## 1. Own strict scan (not the author's)
Own script (first word / first two words after the verb + alias table, exempt Hoàng thượng/ngài/bệ hạ/vua/ngự giá and cho/được/để leads), all 1271 Nhờ/Xin/Cầu/Mời/Sai/Thỉnh lines. Loose candidates: 284 at fa3eda5d → 91 at the end. Reading the 95 left at ec2a8252 by hand: ~88 are aliases (thái giám→giám, đại sứ→sứ, Hoàng thượng→vua, phủ X→X, người trong X→X) or self-acts; 6 truly hide WHO (fixed below). Reconciliation: RV-E2-77's 250 vs the author's 186+15: RV-77 counted every line whose person is not the first word of the short name (incl. aliases/self-acts); the author's scan keeps alias/self-act exemptions — both are the same family, the strict set that is really hide-WHO was ~200. After the fixes both repo scans: hide-WHO 0 / flips 0; short-names-scan MISSING 0 BAD 0 (6409 names).
Reviewer fixes (6 names, shards only): «Mời các cung đến xem sổ»→«Mời cung xem sổ»; «Mời các phu nhân đến nghe đàn…»→«Mời phu nhân nghe»; «Mời phi tần đến xem ngươi thắp hương»→«Mời phi tần xem»; «Nhờ thương nhân đưa thư cho Ô Cửu trước»→«Nhờ buôn đưa thư»; «Nhờ gia đinh nhà bắt kẻ bám theo»→«Nhờ nhà bắt kẻ»; «Dâng lễ, khéo xin bà đừng nhúng tay»→«Xin bà đừng nhúng». VANPHONG: «Nhờ sứ nhắn tin»→«Nhờ sứ nhắn lời» (no modern «nhắn tin»). All 374 names changed since 269873b1 read: no %, no digits, cổ trang.

## 2. Own random 150 (LCG seed 20261202, all 6406 pairs)
2 hard BAD (#131 «Mời xem thắp hương», #140 «Dâng lễ xin tránh» — both fixed) + 3 placeholder asks that hide WHO but are not checkable by scan (#31 «Xin {mis} cho một chỗ rõ ràng»→«Xin chỗ rõ ràng», #55 «Hỏi lại {v} lấy tin ở đâu»→«Hỏi lấy tin đâu», #96 «Mời {v} cùng che chở Tố Nga»→«Mời cùng che chở») = 1.3 % hard, 3.3 % worst case; ≤5 % PASS. Nit list (readable but cryptic, not hide-WHO): «Xin bà vua chứng», «Xin cha để bầu», «Xin phạt bổng hươu», «Xin sứ mỗi năm», «Bạc cho y đi», «Xin Tổng quản chỗ ấm», «Xin chỉ đứng hỏi», «Xin Hộ bộ tờ phê» — FOLLOW-UP for a wording pass, not blocking.

## 3. Ruling (b) — TITLE2 as ONE word
Author's TITLE2 list is wider than titles (Phụ thân, Mẫu thân, Sứ đoàn, Triều đình, Phật đường, Diễu binh, Lái buôn, Hình nhân, Bà đỡ, Khâm thiên, Đại Hy …). Only 145 of 6406 short names exceed 4 syllables through it. Face fit measured (below). FOLLOW-UP: trim the list to real titles/names if foreman wants it strict.

## 4. Fronts (B card r7 1d2eb585 merged LOCALLY in a throwaway worktree, never pushed; rebuilt)
- kit-hand-sn.js PASS Fold 755x1000 + iPad 1180x820 (short face, whole line on back).
- kit-q72-back.js «FAIL 0» (no failing card; lives with a hand fold 6 / ipad 5, need 6 → iPad one life short: harness note).
- Fit of the widest TITLE2-dependent names (copy of kit-hand-sn with the short name swapped and .kan scroll/clientWidth/Height + card-in-viewport measured): «Sai Ngự thiện phòng dâng thang», «Nhờ Kim Hựu Thành mượn thuyền», «Xin Hoàng hậu cấm diễu binh», «Xin Thượng cung cục cho về», «Xin Thiên văn đài xem gió» — all fit on Fold and iPad (2 lines max, scroll = client within 1 px, nothing outside the card), pageerror 0. NOT done: a broad probe of all 147 wide names (the browser crashed «Target crashed» twice with 45/15-name batches, same shared-memory limit the author hit); UI-tour shots of Bàn bài / event pop-up (E has no Cloudflare key) → MAIN/C-LOOK-1 shoot at d688836d (+ r7 merge).

## 5. quickcheck on d688836d WITHOUT r7 (CTM_LIVE_REF=1dfa1331, full sparse checkout)
QUICKCHECK core PASS: open 2055 ms, old save ok, perf render 251/241, tab 341/340, buổi 2585/1479 (new/live; SN median hit a run with a card open — buoiCards 1 vs 0, the ruled card-matched case), tasks>200 ms 32/25. Gates: 30 31 40 50 60 70 70 80-dialog-fixed 85 90-button-crawl (599 s) 92 93 94 96-kit-std 96-noise-hygiene anchor-table PASS (no env fails on this box). Two FAIL, A/B per gate:
| gate | LIVE 1dfa1331 | d688836d |
|---|---|---|
| 92b look-family | FAIL 2 (mood «Tâm trạng · Ngươi» panel) | FAIL 1 (same family; rerun) → not SN |
| 95 next-dead FIX-6 | PASS | PASS on rerun (FAIL 2 once in the quickcheck run: flaky, not text-related) |
Names-only change (shards + 2 test scripts + rebuilt files).

## 6. Hand-off
Land AFTER fixed B r7 (r7 alone makes dialog-fixed FAIL 6, known). SN lander must restack on LIVE again if it moves (built-only conflicts → rebuild; new options on LIVE need shards: run `node dev/test/short-names-scan.js --list`).
