# e2-epilogue-fix-rv-e2 — RV-E2-81 (sonnet, SMALL) review of review/e2-epilogue-fix eab6f8fd

PRIORITY #1 CHECK: OD no ruling on epilogue text | main dev/build/jleave.js lpvEpiFor / LPV_MID (LIVE bd4e5a98) | review/* only e2-epilogue-fix touches jleave | claims E2-EPILOGUE-FIX (author, archived).

VERDICT: **PASS e28260e1** `review/e2-epilogue-fix-rv-e2` (author branch + my fix, merged on LIVE bd4e5a98, descends from LIVE; index.html/sw.js rebuilt). Not looked at on a device (see 5).

## 1. Own whole-family scan (law 11) — author's scan missed 2 contradictions, FIXED here
Drew every married head (Được ban hôn / Xuất giá / Vào vương phủ / Thành thân / Cao chạy xa bay / Được Vương gia che chở) with the partner's nết unknown (the path the author added, `LPV_MID_WED`):
- `tron` (flee/elope: «đổi tên… dọn đi», «nơi không ai biết mặt») drew «Phủ ấy nề nếp nghiêm cẩn; ngươi học cách làm dâu…», «họ hàng gọi một tiếng phu nhân», «nhà chồng» = contradiction (no house, no relatives).
- `thiep` (after «sau chính thất và các trắc thất / vương phi nhận trà») drew «làm chủ một gian nhà», «họ hàng gọi phu nhân» = contradiction in rank.
Fix (small, same picker): `LPV_MID_WED` is now per kind {hon (author's 4 lines), thiep (4 new), tron (4 new)}; call site `LPV_MID_WED[k]`. Scan `dev/test/e2-epilogue-scan.js` gained rules for tron/thiep. Result N=40: 1848 passages, **0 contradictions** (my new rules on). leave-palace.test 135/135.
Pre-existing, not touched (note only): class lines like «không nạp thêm ai / {m} nạp thêm thiếp» can follow a thiếp opening; «người ấy / người lạ» stands in for an unnamed groom.
Other heads (inside-palace/death/xuất gia/nữ phu tử/hòa thân) are covered by the author's scan rows and stay 0.

## 2. Law 1
`lpvEpiFor` has ONE caller (j32 over()); no NPC epilogue/news uses it → nothing to share.
## 3. VANPHONG
New lines read cổ trang, no %, no numbers, no new BAL; uses ngươi/chàng/chính thất/trắc thất/hậu viện like the existing pools.
## 4. Old save
`S.lvEp` returned as drawn (`if(S.lvEp&&S.lvEp.f===fate)return S.lvEp`), unchanged; no saved field added.
## 5. Quickcheck / shots
- `quickcheck.sh e28260e1`: core gates all PASS except G4 95-next-dead FAIL «FIX-6 FAIL 2». A/B of that gate alone vs LIVE index.html: LIVE run1 PASS, mine PASS; LIVE run2 **FAIL 2**, mine PASS → flaky on LIVE too, not caused by this branch (next-dead has nothing to do with jleave; same as RV-E2-78 note).
- `quickcheck.js` (open · old save · perf, interleaved A/B vs LIVE): **PASS** — render 244/243 ms, tab 345/312, buổi 1695/2809, tasks>200ms 26/25, old save ok, 0 errors.
- End-card shots Fold 755x1000 + iPad 1180x820: NOT obtained. This sandbox has no CDN, so the end screen stays on its «Luân hồi» art-wait cover (shots taken, looked: cover only). DOM check at both sizes: modal `kes kes-t-leave`, `.kend-after` present with married lines, no horizontal overflow, 0 page errors. **NEEDS MAIN/C-LOOK-1 to shoot a married end (Được ban hôn) Fold + iPad** (text only changed; no layout/kit change).
