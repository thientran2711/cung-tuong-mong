# e2-n22-endcard-2-rv-e2 — RV-E2-72 review of review/e2-n22-endcard-2 29409707 (N22 unit (1) A end card, fix round of RV-E2-67 FAIL) for FOREMAN E2
START_CTX ~3 % · depth 5 · reviewer RV-E2-72 (never the author) · model opus · BIG review
PRIORITY #1 CHECK: OD N22 end-card rulings (owner 21:00Z/21:05Z/21:20Z, briefs/e2-n22.md verbatim; MAIN 220 00:35Z: per-ending paintings stay on INTERMEDIATE cards, LIFE END card = one picture per direction) | main LIVE 7b45d484 at start → ba9c62c8 now (no end-card code; j63 only) | review/* e2-n22-endcard-2 29409707 (author) + e2-n22-endcard-rv-e2 a5a72089 (RV-E2-67 FAIL) + siblings e2-n22-closures 91ba2a4a / e2-n22-theo-ht 78ad3fc0 | claims E2-N22-ENDCARD-2 DONE/ARCHIVED; this seat RV-E2-72.
KIT CHECK: reuses kitRows (kcls rows), h4.kpst, kitTitlePlate (K-GE-3), kitEndScreen bg slot, .kend-after block — no new kit part, no private CSS (dev/kit/KIT_CHECKLIST.md). KIT-STD-SCAN (REPORT_ONLY, Fold + iPad): PASS, every rule 0, page errors 0.

## VERDICT: PASS review/e2-n22-endcard-2-rv-e2 9c715554 (descendant of LIVE ba9c62c8) — ★ LAND READY
Branch = LIVE 7b45d484 + 29409707 (built-only conflict, rebuilt) 2961ad9c → reviewer small fixes 88714a04 → merge LIVE ba9c62c8 (built-only, rebuilt) 9c715554.

## RV-E2-67 items 1–6
| # | item | result |
|---|---|---|
| 1 | 13 j99succ heads | PASS. HEAD_DIR lists all 13 + succDir guard (unlisted SUCC_END head → quyen). Checked HT_RE does not catch «Nữ đế thoái vị» (its fate = head + niên hiệu; «Thái thượng hoàng» is only in the body t, which endDirOf does not read). Author's calls JUDGED: thoái vị → giu ACCEPTED (power given up, lives on in the palace by the lotus lake; not rời cung, not nắm quyền); bị ép trả rèm → tu + «giam» opening ACCEPTED (guarded for life in Từ Ninh cung, same family as giam lỏng; the tu «lãnh cung» lines would be wrong). Nit (not changed): thoái vị's giu opening «người mới vào cung gọi ngươi là bậc tiền bối» is weak for a Thái thượng hoàng — a «thoai» opening pool would read better. |
| 2 | home endings alive + HOME epilogue | PASS. kcEndDo infers alive from the fate (only the drowning «Chết đuối khi bỏ trốn» dies), kc2End passes true; OPEN_H/KIDS_H/LEG_H have no palace word; Bỏ trốn cùng người thương → theo. Real-tap probe «Vợ quan thanh liêm» (home, Fold + iPad): theo picture, «Về sau · Theo người», no palace word. |
| 3 | alive Lãnh cung never «Mệnh tận» | PASS (heading «Về sau · Hồn lạc lãnh cung», row «Kết cục»). Picture = tu (mourning ev-tang-le) on an alive fail ending — per owner 21:20Z «death/fail keep one picture of their own»; FOR FOREMAN C: end-dir-tu should read as death AND fail. |
| 4 | coverage rebuilt from the code | PASS. My own grep of every over()/kcEndDo()/kc2End() call site in dev/build/j*.js: 25 literal palace heads + jroute ternary (Cao chạy xa bay / Trốn khỏi cung) + jkc kcMarry ×4 + kcEnd tu + KCRARE ×6 + Bỏ trốn + Nữ phu tử + kc2End ×4; variable heads = j99succ e.h (13), j97 d.exit (rare), jge Đại kết cục (grand). Every one is in the scan's EXPECT — same set as the author. Scan on my merge (and on the final sha): grand 176 · rare 103 · closures 49 · home 22 · deaths 5 — all 2 titles / epilogue / 3–4 sentences / direction picture, SCAN PASS, page errors 0 (matches the author). |
| 5 | kesT rare branch | PASS — live: jend.js (assembled at 480, after j32 at 51) wraps over() and sets S.kesT = KIT_END.next BEFORE calling j32 over(); scan row «rare exit · neutral head» proves it. |
| 6 | UI-tour pages | Not uploadable from account E (no Cloudflare key; author got HTTP 400). Recorded, not worked around. Per FOREMAN E2 / MAIN 220 00:35Z: MAIN / C-LOOK-1 shoots the tour from sha 9c715554. Not a fail item. |

## Siblings (closures, theo-ht) — either order
theo-ht 78ad3fc0 already contains closures 91ba2a4a. Scratch merges onto my rv branch: +closures → index.html/sw.js only (built); +theo-ht → assemble.py (list conflict: keep ours + 'jght.js' after 'jnotefix.js') + built files. On rv+theo-ht build: scan PASS (closure giu 7→8: «Một đời nơi lãnh cung» found from the code) and a direct probe of their real heads: «Một đời nơi lãnh cung» → giu, «Theo Hoàng thượng · Song phi tiêu dao» → ht, «Xin dời ra biệt cung» (quốc tang / dưỡng thai) → giu, «Ban hoa» → roi; 2 plates, epilogue, no «Mệnh tận», 0 page errors. Nothing breaks in either order.

## Reviewer small fixes (88714a04, law 6 / law 11 family of #2)
1. Guarded Thái hậu (HEAD_OPEN giam: giam lỏng, bị ép trả rèm): the kids line came from KIDS.ytu «{k} bị cấm gặp ngươi…» — the eldest child may be the very Emperor who shut her in. New pool KIDS.ygiam («{k} ít khi đến thỉnh an; mỗi lần đến chỉ đứng ngoài rèm nói vài câu lễ nghi rồi lui.» / «Ngày mừng thọ, con cháu đến lạy trước điện; cấm quân đứng chật hai bên thềm.»).
2. Home legacy TITLE «Phú giáp lục cung» (palace word on a life that never entered; the author's check covered the epilogue body only): BAL.endc.legacy row gets an optional 6th field = home title → «Phú giáp một vùng»; legacyOf picks it when S.kc && !S.kc.inPal. Seen on the real card (Fold + iPad). Other legacy titles checked: none name the palace.
Scan + shots re-run after the fixes: PASS.

## Laws
4 one table BAL.endc (dir/fork/rare/tier/legacy/none/yrs), old END_ART regex gone — PASS · 6 real people (fixes above; see pre-existing note) · 7 no %, cổ trang — PASS · 9 kit only, KIT-STD PASS · 11 whole family: code-built scan — PASS · 12 real taps Fold 755x1000 + iPad 1180x820 on the final sha: author's n22-endcard-shots 172/172 + my probe 102/102 (theo người «Được ban hôn», home «Vợ quan thanh liêm», Bị ép trả rèm, Thái hậu bị giam lỏng, Nữ đế thoái vị). Directions covered by real taps: quyen (ge-quyen, Nhị thánh), giu (Thái phi, quê nhà, thoái vị), roi (Xuất cung), theo (ban hôn, home), ht (theo-ht), tu (Lãnh cung alive, death after ge, giam). LOOKED myself: Fold nhi-thanh + home-theo, iPad home-que + lanh-cung + theo-banhon + home-theo: card fits with no scroll, plates readable, picture = direction.
Old save (n22-endcard-oldsave vs LIVE 7b45d484 index.html): OLDSAVE PASS.

## Quickcheck — PER-GATE A/B (new = rv merge 2961ad9c, LIVE = 7b45d484; my later commits are words + a LIVE j63 merge)
Play part new: QUICKCHECK PASS · open 1868 ms · old save ok · perf median new/live render 223/238, tab 349/322, buổi 1290/1611 ms, tasks>200 19/25.
| gate | new | LIVE 7b45d484 |
|---|---|---|
| 90-button-crawl | killed at 600 s rc 143 | killed at 600 s rc 143 |
| 92b look-family | FAIL 2 | FAIL 1 (known flake family) |
| 95 next-dead FIX-6 | FAIL 4 | FAIL 4 |
| 96 noise-hygiene | TEXT-HYGIENE FAIL 1 → PASS 2nd pass; NOISE-DAY 0 days | same |
| every other gate | PASS | PASS |
No gate fails on new that passes on LIVE → known flakes only.

## Pre-existing (NOT this branch; FOR FOREMAN E2 / jleave owner, law 6)
jleave lpvEpiFor «Được ban hôn» (LIVE, unchanged here) can contradict itself: «Ta bước qua cổng phủ người ấy… Ta không lấy ai; cửa nhà quạnh quẽ mà yên.» and «Kiệu hoa đưa ta về phủ người ấy… Mấy năm sau, bà mối đến; ta lấy một người thợ hiền lành» — married by edict, then «never married» / remarried. Worth a jleave fix seat.
Shots: scratch only (/home/user/wt/rv72-s), none in git, no CDN folder made.
