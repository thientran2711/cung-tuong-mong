# e2-epilogue-fix — «Được ban hôn» epilogue contradicts the end (owner-bug, LAW 11 family)

PRIORITY #1 CHECK: OD «ban hôn» 1 hit (no ruling on epilogue text) | main j42.js:653, jend.js:35, jroute.js:15/189, j52.js:17; writer = `dev/build/jleave.js` `lpvEpiFor` | review/* none on jleave (n22-endcard-3 / n22-theo-ht-2 do not touch jleave) | claims none.

## Cause (one picker)
`lpvEpiFor` took the MIDDLE line of «Về sau» from `LPV_MID[cls]`, and fell back to `LPV_MID.none` (her SINGLE road: «Ngươi không lấy ai», «bà mối… lấy một người thợ», «cô giáo trong cung ra») whenever no partner/nết was found. So a married end (hon / thiep / tron: Được ban hôn, Xuất giá, Thành thân, Vào vương phủ, Vương gia che chở, Vợ Trạng nguyên…) could read «Kiệu hoa đưa ngươi về phủ… Ngươi không lấy ai». Same writer for her and for NPC-flavoured ends (one `lpvEpiFor`, law 1).

## Fix (picker only, no text hacks, no new numbers)
1. Married kinds (`LPV_WED` = hon/thiep/tron) never draw `LPV_MID.none`; partner with known nết → his class line; unknown nết/no partner → new `LPV_MID_WED` (4 lines true for any marriage).
2. `LPV_MID.none` stays for the single roads only (que/dan/duoi/other/tron1).
3. hòa thân / nữ phu tử always read their own Trả-thẻ-bài pools (`KCK`), never the single road.
4. A partner is taken only for a married kind (a plain «rời cung» carries no husband → no «nạp thêm thiếp» line).
Numbers: none touched (all from BAL.leave as before).

## Scan — `dev/test/e2-epilogue-scan.js` (every end head × kind × partner state × class, N draws each)
Rules per end: married ↔ single-road lines; nun/teacher ↔ marriage; queen/hòa thân ↔ single-road; single ↔ his lines; inside-palace/death heads ↔ any «Về sau»; any ↔ «con cháu» with no child / unfilled `{…}`.
BEFORE (N=20, 972 passages): 151 hits, 37 distinct. AFTER (N=60, 2772 passages): **0**.

| End head / kind | flagged line (before) | after |
|---|---|---|
| Được ban hôn (unnamed man) | «Ngươi không lấy ai; cửa nhà quạnh quẽ» · «bà mối… lấy một người thợ» · «cô giáo trong cung ra» | LPV_MID_WED |
| Xuất giá / Thành thân (unnamed) | same 3 | LPV_MID_WED |
| Vào vương phủ / Được Vương gia che chở (thiếp) | same 3 | LPV_MID_WED |
| kc Vợ Trạng nguyên | «không lấy ai» · «bà mối» | LPV_MID_WED |
| hoa (hòa thân) off the kc road | «không lấy ai» · «bà mối» · «cô giáo» | own pool (LPV_MID_K_KC) |
| day (nữ phu tử) off the kc road | «bà mối» | own pool |
| other + a man named in text | «nạp thêm thiếp» (husband lines for an unmarried leave) | single road, no partner |

## Tests
- `node dev/test/e2-epilogue-scan.js` → 0 contradictions (exit 0).
- `node dev/test/leave-palace.test.js` → 135/135 ok.
- n22-endcard-scan: lives only on `review/e2-n22-endcard-3-rv-e2` (not on main); that branch does not touch jleave.js → no collision, based on origin/main 0f13127a.
- Old save: no saved field added/changed; an existing `S.lvEp` is returned as drawn (unchanged), new draws only.
- Built files rebuilt (index.html, sw.js) via dev/site/build_site.sh. E has no Cloudflare key → MAIN / C-LOOK-1 shoots.

~100% xong (code+scan+test) / ~0% looked-at-on-device.
