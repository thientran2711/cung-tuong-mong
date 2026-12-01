# e2-n22-endcard-rv-e2 — RV-E2-67 review of review/e2-n22-endcard d7ae07d6 (N22 unit (1) A end card) for FOREMAN E2
START_CTX ~10 % · reviewer RV-E2-67 (never the author) · model opus · BIG review
PRIORITY #1 CHECK: OD MAIN 220 21:00Z/21:05Z/21:15Z/21:20Z N22 orders (dev/handover/briefs/e2-n22.md, verbatim) | main LIVE 4cece446: j32 over()/END_ART regex, jend KIT_END, jleave lpvEpiFor, jge GE_ART, j99succ 13 heads, jcardv2 «Cải trang theo quân» (landed after the author's base 3edaeb16) | review/* e2-n22-endcard d7ae07d6 (author), e2-n22-closures / e2-n22-rebirth (other units, not reviewed) | claims E2-N22-ENDCARD (author).
KIT CHECK: reuses kitRows (kcls rows), h4.kpst, kitTitlePlate (K-GE-3 plate in a kit row), kitEndScreen bg slot (KIT_END.bg wrapper), .kend-after block — no new kit part, no private frame (checklist dev/kit/KIT_CHECKLIST.md).
Merge: review/e2-n22-endcard-rv-e2 a5a72089 = LIVE 4cece446 + d7ae07d6 (conflict assemble.py: kept LIVE list + 'jendcard.js' after 'jend.js'; index.html / sw.js rebuilt). Conflict markers: none.

## VERDICT: FAIL (numbered list for the author below)

## What PASSES
- Law 4: ONE table BAL.endc (dir → art/bg/next, fork, rare, tier, legacy, none, yrs); old END_ART regex removed from j32; no other typed picture/title table (git grep END_ART: comment only). Nit: endEpiFor fallbacks `S.age||20` / `:60` copy jleave's pattern.
- Law 9: titles = kit plates in one kit row «Danh hiệu» inside «Một kiếp nhìn lại»; epilogue in the existing .kend-after block; no private CSS. KIT-STD-SCAN (REPORT_ONLY, Fold + iPad): PASS, all rules 0, page errors 0 (a first run printed FAIL 1, rerun PASS = flake).
- Author coverage scan rerun on the merge: 176/103/29/5 all PASS, page errors 0.
- Law 12 real taps (node dev/test/n22-endcard-shots.js): 102/102 PASS on Fold 755x1000 + iPad 1180x820; I LOOKED at ge-quyen (Fold), theo-ht (iPad), geR-stay (Fold): cards fit, plates readable, no stage board inside the frame, picture = direction.
- Old save (n22-endcard-oldsave.js vs LIVE index.html): OLDSAVE PASS (dead-life card reloads; in-play save ends on the new card; 0 page errors).
- F's rebirth seat: the life end card still carries m.kend (kend:1 in j32 over()) — OK.

## FAIL — fix list (law 11 whole family + law 6/7 wording)
1. j99succ closures not mapped (law 11): only 6 of the 13 j99succ heads are in HEAD_DIR. On the merge «Nhị thánh lâm triều» and «Thiên cổ nhất đế» (both ALIVE, rare, she rules) fall to dir **roi**: rời cung picture + «Ngươi rời bức tường son… láng giềng tốt bụng là người thân duy nhất» — wrong for an empress. Add every j99succ head (Nữ đế, Thái hậu chấp chính, Nhị thánh lâm triều, Thiên cổ nhất đế → quyen; Mưu nghịch bất thành = death) to HEAD_DIR (or read the direction from the j99succ table), never by fall-through.
2. Home-life endings (jkc / jkc2, she never entered the palace) get PALACE epilogues (law 6 real world, wrong text). Probe with S.kc={inPal:false}: «Ở lại quê nhà», «Nữ phu tử» (when not via LPV_KC), «Làm người ở nhà lý trưởng», «Công chúa ở lại cố quốc» → OPEN.giu «Ngươi ở lại cung…» / «người mới vào cung gọi ngươi là bậc tiền bối» / «trẻ mồ côi trong cung», LEG.none «…cánh hoa rơi trong vườn cung»; «Bỏ trốn» (kc, title «Bỏ gấm theo tình», not in LPV_KC) → dir roi + «Ngoài cung, ngày dài hơn…» although she was never inside, and an elopement is theo người. Needs a home pool (open / kids / legacy lines without cung) when S.kc && !S.kc.inPal, and «Bỏ trốn» → theo. Also check «Làm thiếp nhà phú hộ» etc. when jleave's lpvKc gate (lv && trv) is not met.
3. Alive «Lãnh cung» closure (owner N22: lãnh cung for life = an ALIVE closure) prints the heading «Về sau · Mệnh tận» — «Mệnh tận» is the death word (j32 uses it only when she died). Use an alive heading for dir tu when live (e.g. the closure's own name or «Lãnh cung»), keep the tu picture.
4. «Cải trang theo quân» (jcardv2, LIVE after the author's base) is not in the scan's closure list; it maps to roi on the merge (OK), but the scan must cover it. Law 11: the scan's CLOS list is hand-typed and misses 9 j99succ heads + jkc/jkc2 heads + this one → build the list from the code (every over() / kcEndDo / kc2End / j99succ head), run it with S.kc set for home heads, and give before → after.
5. Nit (no fail by itself): endDirOf's `S.kesT==="rare"` branch is dead — the jend over() wrapper sets S.kesT AFTER the inner over() ran; nc_vuong only lands on roi through the jleave kind. Read KIT_END.next / the r97 exit instead, or drop the branch.
6. UI-tour pages (MAIN 220 22:05Z rule): not uploaded by author (no Cloudflare key); I did not upload either — attach them with the fix round (shots regenerate with node dev/test/n22-endcard-shots.js <out>).

## Open question for MAIN (not a fail)
- The Hồi kết nhánh result card (geR) and rare result card keep their per-ending painted GE_ART / ST_RD97ART scene where one exists (bg = direction picture). Owner 21:20Z wants one picture per direction; the life end card does that. Keeping approved per-ending paintings on the intermediate result card looks right (law 16: no undo of approved art without asking) — MAIN to confirm.

## Quickcheck on the merge a5a72089 (bash dev/tools/quickcheck.sh, 2306 s, loaded box)
- Play part: QUICKCHECK PASS · open 2249 ms · old save ok · perf interleaved median new/live: render 222/216, tab 325/325, buổi 1368/1267 ms, tasks>200 20/19 (within noise).
- CORE GATES FAIL on the same classes the author listed as known flakes: 90-button-crawl killed at its 600 s cap (rc 143), LOOK-FAMILY FAIL 1, FIX-6 FAIL 2, NOISE-DAY 0 days measured, TEXT-HYGIENE FAIL 1 (second pass PASS). None touches the end card. The per-gate A/B vs LIVE 4cece446 is NOT run this round (verdict already FAIL on 1–4); the fix round's reviewer runs it.
Shots: scratch only (/home/user/wt/rv67-s/sh), none in git, no CDN folder made.
