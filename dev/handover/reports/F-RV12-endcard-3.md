# F-RV12-endcard-3 — re-review of the REBIRTH part (N22 unit 3 D) on review/e2-n22-endcard-3 f5854594 (F-RV12 session_01UV1Szgi3ALBbzUyNMJkHrN, for FOREMAN F c6)
START_CTX ~8 % · now ~34 % · scope: rebirth part only (end-card part = RV-E2-76, not duplicated).
PRIORITY #1 CHECK: FOREMAN_F_STATUS 03:28Z/03:30Z E2 lines | review/e2-n22-endcard-3 f5854594 (= endcard-2 29409707 + F rv 5878906f + LIVE b11f392e) | report reports/e2-n22-endcard-3.md | my FAIL reports/e2-n22-rebirth-rv.md items 1–3 | claims F-RV12.
KIT CHECK: reuses kitRows (one «Phúc duyên» / «Kiếp dở dang» / «Mốc luân hồi» row each via j32 endRowsSet), kit .kbtn «Xem Bảng vàng», the kit «Chuyển kiếp» button; no new part, no private CSS.

## VERDICT (rebirth part): **PASS 09dba448** = f5854594 + merge LIVE 48a27e70 (built-only conflicts index.html/sw.js --theirs + rebuilt) on review/e2-n22-endcard-3-f12 — FF of LIVE 48a27e70. Landing still needs RV-E2-76's verdict on the end-card part (K-END-FIT kit dependency is theirs).

## My FAIL items → now
| item | before (5878906f) | now (09dba448) |
|---|---|---|
| 1 law 10, loose Phúc duyên lines | 2–3 loose `<p class="pdend">` + 2 «Tổng» | 0 loose lines on every case below; ONE kit row «Phúc duyên» (+N (parts) · Tổng · đổi thân phận cần 100); «Mốc luân hồi» its own row; dở dang = one red row in its place. The rebirth death cards fit with no scroller on Fold + iPad; remaining scroll on other card kinds = K-END-FIT (RV-E2-76 / kit keeper) |
| 2 tall «Chuyển kiếp» | 112 px on a scrolling card | 44 px on the rebirth death cards; 112 px only on still-scrolling cards = K-END-FIT part (1) |
| 3 coop-rebirth-end + re-merge + quickcheck | not run | coop-rebirth-end.js on a local Worker (wrangler dev --local :8799): **33/33 PASS** (my run, 09dba448) · re-merged LIVE 48a27e70 · quickcheck below |

## Numbers (own probe, Fold, Phúc duyên before 40, death «Bệnh nặng không qua khỏi»)
| life | Δ | end-card rows |
|---|---|---|
| cnv · Khó · trọn + 5th trọn | +48 | Phúc duyên +38 (kết cục +5, thân phận rất khó +20, kiếp khó +13) · Tổng 88 · đổi thân phận cần 100 / Mốc luân hồi «Năm kiếp trọn»: +10 |
| cnv · Khó · trọn (milestone already reached) | +38 | Phúc duyên +38 … Tổng 78, no Mốc row |
| tt · Vừa · trọn | +15 | +15 (kết cục +5, thân phận khó +10) · Tổng 55 |
| nc · Dễ · trọn | +5 | +5 (kết cục +5) · Tổng 45 |
| cnv · Vừa · dở dang | −30 | Kiếp dở dang: why · mất Phúc duyên kiếp này (25), trừ thêm 30 · Tổng 10 · kiếp sau không được đổi thân phận |
| cnv · Khó · dở dang | −30 | same row, lost (38) · Tổng 10; tally t unchanged (no milestone) |
48 = 38 + 10: milestone flat (not ×1.5), paid once, ONE Tổng = the balance after everything (law 3/4). −30 unchanged (KIEP.pen 30). 0 loose `pdend` lines on all 6; no pageerror.

## Tests (09dba448)
- rebirth-n22 Fold + iPad **18/18 PASS** · save-death-rebirth Fold + iPad **6/6 PASS** · coop-rebirth-end (local Worker) **33/33 PASS**.
- quickcheck 09dba448 vs LIVE 48a27e70: play part **QUICKCHECK PASS** (open 2780 ms · old save from LIVE loads + plays a buổi · perf median new/live render 257/273, tab 478/448, buổi 2032/1883, tasks>200 41/29 = box load). CORE GATES: only G4 96-noise-hygiene = TEXT-HYGIENE `leak «why» j52.js:55` (known LIVE fault) + NOISE-DAY advisory 0 days measured.

## UI-tour pages (touched rebirth frames, Fold 755x1000 + iPad 1180x820 side by side, real art; scratch only, not committed/uploaded)
- end card trọn + milestone (Cháu gái Thái hậu · Khó): Danh hiệu … Độ khó · Phúc duyên · Mốc luân hồi · Truy phong · Bảng vàng + «Xem Bảng vàng»; no scroller; «Chuyển kiếp» 44 px both; picture strip; no stage board inside; figure / info columns = the end-card kit layout.
- end card dở dang (Cung nữ · Khó): one red «Kiếp dở dang» row in place of Phúc duyên; no scroller; 44 px.
- «Chuyển kiếp» real tap → klife loading gate (LIVE guard, unchanged) → identity card, NO roulette both devices.
- Tiền truyện (seen origin) = 1 panel (state read; the shot was covered by the Thái hậu «Mâm thưởng» chest that opens after accept — LIVE behaviour); «Đã gặp» page proven by rebirth-n22 F. No new act buttons → act-art / 2-column / 3:4 card rules n/a for the rebirth part.
