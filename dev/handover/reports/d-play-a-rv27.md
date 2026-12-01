# RV-D-27 — review of review/d-play-a 62df2fe7 (D-PLAY-A: C-PLAY-1 B32 · B66 · B5 · B36) — 01/12/2026

PRIORITY #1 CHECK: OD L221 (side chances = Rất thấp…Rất cao; Liều…ladder only for the act's own odds) + L228 (Có thai/Lật thẻ on Rất thấp…Rất cao), L2221–L2228 (7-word act ladder) — no later OD line overwrites L221 (grep side chance / chanceW / khả năng to OD end L2966) | ledger row 12 «Side-chance ladder … LIVE (sub-odds)» | VANPHONG (main) rows «Bậc may rủi (CHỈ cơ may … của chính việc làm)» = 7 words, «Khả năng của một điều kèm theo» = Rất thấp…Rất cao (`chanceW`/`chanceLvl`), «Ô Có thai (năm)» = side ladder (owner OD:L221) | main: jkiep.js:38, j52.js:55, j42.js:505–515 srvRows, jts.js:18 tsSrvRows, jagwhyg2a.js:25 srvWed | review/*: none other on B32/B66 | claims: D-PLAY-A seat only.
KIT CHECK: reuses the kit option frame + its CẦN row via `data-why` → guessWhy (KIT.md l.342 «a reason the code KNOWS goes in `data-why`»; already used in 5 modules), kit table rows kitRows + kitNeed (KIT §51); no new part, no CSS. dev/kit/KIT_CHECKLIST.md read. kit-std-scan REPORT_ONLY Fold + iPad: LIVE 0 · branch 0 (X01–X23 all 0).

## VERDICT: **PASS c5609371** (review/d-play-a-rv27 = 62df2fe7 merged onto current LIVE 66db13f1; no conflicts; fast-forward of origin/main)

## Laws checked
| Law | Result |
|---|---|
| 3 gain-and-loss / clear result | B32: refusal now in CẦN (✗ red kit chip), ĐƯỢC = «thân phận mới (cũng định sẵn)», TỐN = «Phúc duyên 100» (locked + poor). B66: the Công lao line names the real blockers (Chủ tin 25/35; đỗ khảo hạch Nội vụ phủ) = the same rows as the stage «Xét phẩm thiếu 2». Ban gả = monthly chance, no promise. |
| 4 one core | Line reads tsSrvRows (the ONE gate list) + srvMpNeed / kitNeed(S.tin, BAL.srvx.tinUp); Ban gả text matches the real rule (j42 srvMonth: !lau, rk≥BAL.srvRk.dai, age≥BAL.ageMin, danh≥BAL.danhG.srvWed, npcWhy srvWed weight = tin × wed → «càng tin ngươi càng dễ» is true). Age gate never blocks a cung nữ (start age = BAL.ageMin+R(3), j42:105) so not naming it is correct. «đủ cả: cuối tháng lên» = srvMonth promotes monthly (j42:307); with the exam on that branch is unreachable (khảo hạch row is always a false row). one-core-guard PASS (inlineNow 2607 ≤ 3592, 0 fails) on branch and on the merge. |
| 7 / 16 / 17 odds words | B5 / B36 «Rất thấp / Thấp / khả năng vừa / rất cao» = the owner's side-chance ladder — VERIFIED against OD L221 + L228 verbatim, ledger row 12, VANPHONG rows above; not overwritten later. No change was right (law 16 never undo a ruled rule; law 17 not re-asked). The «one scale?» question correctly goes to MAIN only as an FYI, not to the owner as a re-ask. |
| 9 kit first | data-why → kit CẦN row (registered KIT.md l.342); kit table rows; no private CSS/markup; B36 bracket fault = kit reader (j19 / jk2b) → filed as KIT REQUEST K-RANGE-NOTE-KEM (OPEN), no kit code touched. Correct. |
| 11 whole family | dev/test/refusal-gain-scan.js (all AA.surfaces × 6 states + deck doors + identity card + cung nữ deck). My runs: LIVE Fold 16 518 buttons → **1 hit** (Thân phận · lock); branch Fold 17 665 → **0**, iPad 17 151 → **0**; 0 page errors. B66 family: Ban gả row fixed too; consort side already lists conditions (j6 kitReqRows). |
| 12 two devices | Gate + walks on Fold 755x1000 and iPad 1180x820, hasTouch. |
| 2 / 6 / 18 | not touched (no new button, no new feature). |

## Gates (my runs)
- `node dev/test/d-play-a.js`: LIVE 269f21d2 build → **EXIT 1, 22 FAIL**; branch → **ALL OK**; merge c5609371 → **ALL OK**.
- My own mutation (both at once): j42 srvUpTxt `L.slice(1)` → `L.slice(3)` (drops Chủ tin from the line) + jkiep lock without `data-why` → **6 FAIL** (B32 lock CẦN ×2, B66 Chủ tin named ×4). Reverted.
- refusal-gain-scan: above (LIVE 1 → 0).
- one-core-guard: PASS. oldsave-r1 (LIVE build saves → branch, 755 / 1180 / 1366): **16 / 16**, 0 page errors, no overflow.
- kit-std-scan REPORT_ONLY Fold + iPad: LIVE PASS (all 0) · branch PASS (all 0) → ≤ LIVE.
- 0 deletions: 4 «−» lines = the 4 edited lines (jkiep 1, j52 1, j42 2); no file / feature removed.

## Real touch walks (file:// build, http aborted, preload-skip CSS from the RV-26 recipe; shots in scratch, looked at, not in git)
- B32: title «Chơi một mình» → «Bắt đầu kiếp mới» (touch), Phúc duyên 999 + kpLock. iPad: card shows «Đổi thân phận (−100 Phúc duyên) · CẦN ✗ kiếp trước dở dang: kiếp này không được đổi thân phận · TỐN Phúc duyên 100 · ĐƯỢC thân phận mới (cũng định sẵn)»; a touch on the button hits the button itself, card stays, Phúc duyên 999 → 999. LIVE: «CẦN ✗ chưa đủ điều kiện · ĐƯỢC Kiếp trước dở dang…» (the bug).
- B66: cung nữ life, công lao 8/8, Chủ tin 25, touch on tab «Mệnh truyện» (Fold + iPad): «Công lao 8/8 · đủ công lao; lên Cung nữ nhị đẳng còn cần: Chủ tin 25/35; đỗ khảo hạch Nội vụ phủ (mở khi đủ các điều trên)»; no overflow; 0 page errors. LIVE: «8/8 · đủ thì lên Cung nữ nhị đẳng».

## Not this unit (FYI to Foreman D, pre-existing, same on LIVE)
- Fold 755x1000 with the CDN stubbed: the identity card «Thân phận kiếp này» info panel (.kpmain stats list) lies over the two option buttons and the deck «Vào cung ngay / Ở nhà chờ tuyển tú» shows behind it; a touch at the «Đổi thân phận» centre lands on .kpmain. LIVE 269f21d2 shows the same; may be a no-picture artifact — worth one check on a box with the CDN.
- Early in the walk the day-title toast #kdaytc («Ngày 1») sits over the card and swallows a tap at that point (same on LIVE).
