# e2-n22-endcard-2 — N22 unit (1) A end card, FIX ROUND for RV-E2-67 FAIL (worker E2-N22-ENDCARD-2, for FOREMAN E2 session_01DgYSWoUPbT9fr2QrN1W6Fi)
START_CTX ~4 % · depth 5 · model opus · branch review/e2-n22-endcard-2 (from review/e2-n22-endcard-rv-e2 a5a72089 = LIVE 4cece446 + d7ae07d6)
PRIORITY #1 CHECK: OD N22 end-card rulings (owner 21:00Z/21:05Z/21:20Z; briefs/e2-n22.md verbatim) | main LIVE 4cece446 (BAL.endc not live; main moved on to 918e1419 meanwhile — LB-1 restacks, no end-card code) | review/* e2-n22-endcard d7ae07d6 (author) + e2-n22-endcard-rv-e2 a5a72089 (RV-E2-67 FAIL merge) + e2-n22-closures 26cfa45f (sibling seat: new heads «Một đời nơi lãnh cung», biệt cung — pre-mapped here, see §5) + ui-tour-states-0112 13fa75e1 (compose tool reused) | claims E2-N22-ENDCARD DONE/ARCHIVED; this seat E2-N22-ENDCARD-2.
KIT CHECK: reuses kitRows (kcls rows), h4.kpst, kitTitlePlate (K-GE-3 plate in a kit row), kitEndScreen bg slot, the .kend-after block — no new kit part, no private CSS (dev/kit/KIT_CHECKLIST.md). Only words + one BAL table changed.

## The six items — what changed
| # | RV-E2-67 item | fix (files) |
|---|---|---|
| 1 | 6 of 13 j99succ heads in HEAD_DIR; Nhị thánh / Thiên cổ nhất đế fell to «rời cung» | jendcard HEAD_DIR lists ALL 13 SUCC_END heads; `succDir()` guard: any SUCC_END head not listed → quyen, never a fall-through. Nữ đế / Thái hậu chấp chính / Nhị thánh lâm triều / Thiên cổ nhất đế → quyen; Nữ đế thoái vị roi → **giu** (she becomes Thái thượng hoàng and lives on by the lotus lake in the palace; the roi text «rời bức tường son… láng giềng» was wrong for her too); Bị ép trả rèm giu → **tu** (guarded for life, same family as Thái hậu bị giam lỏng); both guarded heads get their own opening pool «giam» (Từ Ninh cung under guard — the tu pool says «lãnh cung», wrong for them); Mưu nghịch bất thành / Nữ đế bị phế = death → tu. |
| 2 | home-life endings get palace text; «Bỏ trốn» → roi | PROBE FOUND IT WIDER: on the merge EVERY home ending outside jleave's Trả thẻ bài gate (kc2End ×4, kcMarry ×4, kcEnd ×7 incl. the 6 ✦ rare, Nữ phu tử) was read as a DEATH — over() takes «alive» from the fate words, and «Ở lại quê nhà» / «Gả xa» / «Vương phi»… have none → «Mệnh tận» row + mourning picture, no epilogue. Fix at the source: jkc `kcEndDo` passes alive (false only when the fate says she died: the drowning «Chết đuối khi bỏ trốn»), jkc2 `kc2End` passes true. jendcard: home epilogue pool OPEN_H / KIDS_H / LEG_H (no cung · lục cung · Hoàng thượng · tường son · phi tần), per-head openings (Bỏ trốn cùng người thương «tron», làm thiếp «thiep», nhà lý trưởng «o», công chúa ở lại cố quốc «co»; jleave LPV_OPEN_KC reused for Xuất gia / Nữ phu tử / Hòa thân, law 13); home «rời» heading = «Rời quê» (BAL.endc.dir.roi.nh). Directions: Bỏ trốn → theo (only reachable as the drowning today → death → tu), kcR1/R2/R3/R5 → theo, kcR4 Nữ tướng Nhạn Môn → roi, kcR6 Nữ thương Giang Nam → quyen — in BAL.endc.rare (one table, read via S.r97); plain home heads in HEAD_DIR. |
| 3 | alive Lãnh cung prints «Về sau · Mệnh tận» | an ALIVE tu ending's heading = its own poetic name (endName, e.g. «Về sau · Hồn lạc lãnh cung», «Cửa son khép chặt»), fallback BAL.endc.dir.tu.live «Lãnh cung»; tu picture kept. «Mệnh tận» now only on a death card. |
| 4 | scan's closure list hand-typed; misses 9 j99succ + home heads + «Cải trang theo quân» | n22-endcard-scan builds the list FROM THE CODE: every literal head of over() / kcEndDo() / kc2End() in dev/build/*.js (50 call sites, incl. jcardv2 «Cải trang theo quân»), kcMarry h="…", kcEnd's table (KCRARE + tu), every SUCC_END head (read in the page). Each runs through its REAL caller (kcEndDo / kc2End / kcEnd / succEnd) with the home road's S.kc set (inPal 0; kcMarry/Nữ phu tử also with the Trả thẻ bài gate on). EXPECT = the spec direction per head; a code head with no EXPECT row = MISS. New checks: an alive card never says «Mệnh tận», a death card does; a home epilogue body has no palace word. |
| 5 | `S.kesT==="rare"` branch said dead | It is LIVE: jend's over() wrapper sits OUTSIDE j32 over() (jend.js loads after j32), so S.kesT = KIT_END.next ("rare") is set before j32 runs. Probe on the merge: rare exit tt_co with a head no table knows → dir quyen via that branch. Kept, comment fixed, and a scan row «rare exit · neutral head (tt_co)» proves it every run. |
| 6 | UI-tour pages not uploaded | Regenerated (real taps, 9 cards × Fold 755x1000 + iPad 1180x820) and composed with dev/test/ui-tour-states/compose.{py,js} (review/ui-tour-states-0112) → 9-page PDF, Fold left / iPad right. **CDN upload BLOCKED**: `python3 dev/site/cdn_sync.py img/_review/e2-n22-endcard-2/…` → HTTP 400 «Missing X-Auth-Key, X-Auth-Email or Authorization headers» (account E has no Cloudflare key). Not worked around. Files kept in scratch: /home/user/wt/n22ec2-s/e2-n22-endcard-2-uitour.pdf + ut/{fold,ipad}/*.jpg; another account rebuilds them with `node dev/test/n22-endcard-shots.js <out>` + compose (recipe §4). |

Extra — SIBLING N22 UNITS (FOREMAN E2 order 00:15Z: map them here so they land right whichever merges first; their heads are not on this base, so they are scan SPEC rows):
- review/e2-n22-closures 91ba2a4a (reports/e2-n22-closures.md §5, MAIN rec): «Một đời nơi lãnh cung» → **giu** (HEAD_DIR, before the lãnh cung → tu rule); «Xin dời ra biệt cung» (fate «Dời ra biệt cung sau quốc tang» / «Dưỡng thai nơi biệt cung») → **giu** (HEAD_DIR + a fate rule `biệt cung → giu`); «Ban hoa» → roi (already); exitEnd soft closes «Đại kết cục · …» → their GE_CAT fork 0 = giu (read by geHit, nothing to add).
- review/e2-n22-theo-ht 78ad3fc0 (reports/e2-n22-theo-ht.md §1 row 6): head «Theo Hoàng thượng · <title>», fate «Cùng Thái thượng hoàng du ngoạn: <title>» → **ht** by the existing HT_RE (scan spec row proves it).
MY CALLS for the reviewer to judge (FOREMAN E2 asked they be named): Nữ đế thoái vị → giu (not roi/quyen: power given up, stays in the palace); Bị ép trả rèm → tu (guarded for life, like giam lỏng) with the «giam» opening; kcR4 Nữ tướng Nhạn Môn → roi; kcR6 Nữ thương Giang Nam → quyen; Làm người ở nhà lý trưởng / Công chúa ở lại cố quốc → giu.

## Before → after (node dev/test/n22-endcard-scan.js; BEFORE = the RV-E2-67 merge a5a72089 build, same new scan)
| family | endings | 2 titles | epilogue | 3–4 sentences | right direction picture |
|---|---|---|---|---|---|
| grand | 176 | 176 → 176 | 176 → 176 | 176 → 176 | 176 → 176 |
| rare | 103 | 103 → 103 | 103 → 103 | 103 → 103 | 103 → 103 |
| palace closures (code + succEnd + spec rows incl. sibling heads) | 49 | 49 → 49 | 49 → 49 | 49 → 49 | 41 → 49 |
| home closures (jkc / jkc2, real callers) | 22 | 22 → 22 | 13 → 22 | 13 → 22 | 7 → 22 |
| plain deaths | 5 | 5 → 5 | – | – | 5 → 5 |
| «Mệnh tận» on an ALIVE card | 19 → 0 | | | | |
| palace word in a home epilogue | 7 → 0 | | | | |
Scan verdict: BEFORE `N22 ENDCARD SCAN FAIL · 27 misses` → AFTER `N22 ENDCARD SCAN PASS`, page errors 0.

Direction changes (head: before → after): Nữ đế roi→quyen · Nhị thánh lâm triều roi→quyen · Thiên cổ nhất đế roi→quyen · Nữ đế thoái vị roi→giu · Bị ép trả rèm giu→tu · Ở lại quê nhà / Làm người ở nhà lý trưởng / Công chúa ở lại cố quốc / Nữ phu tử tu→giu · Làm thiếp nhà phú hộ / Chính thất hầu phủ / Gả xa / Làm thiếp nhà quyền quý / Vợ quan thanh liêm / kcR1 / kcR2 / kcR3 / kcR5 tu→theo · kcR4 tu→roi · kcR6 tu→quyen · Xin dời ra biệt cung (sibling) roi→giu · Một đời nơi lãnh cung (sibling) tu→giu. (Thái hậu chấp chính was already quyen through kesLife «throne»; now explicit.)

## Tests
- n22-endcard-scan: PASS (table above).
- n22-endcard-shots (REAL TAPS Fold 755x1000 + iPad 1180x820, 9 cards: + Nhị thánh lâm triều, Ở lại quê nhà (home), Lãnh cung alive; new checks «no Mệnh tận on an alive card», «no palace word in a home epilogue»): **172/172 PASS**. LOOKED at Fold home-que + nhi-thanh, iPad lanh-cung: cards fit with no scroll, plates readable, heading «Về sau · Giữ phận / Nắm quyền / Hồn lạc lãnh cung», «Kết cục» row (no «Mệnh tận»).
- n22-endcard-oldsave vs LIVE 4cece446 index.html: OLDSAVE PASS (dead-life card reloads; in-play save ends on the new card; 0 page errors).
- KIT-STD-SCAN / quickcheck: see §3.

## 3. Quickcheck + kit scan
- quickcheck (bash dev/tools/quickcheck.sh on 4fb95af2, CTM_LIVE_REF=4cece446, 2263 s): play part **QUICKCHECK PASS** · open 2282 ms · old save ok · perf median new/live render 235/210, tab 336/322, buổi 1742/1285 ms, tasks>200 21/19 (box loaded; same order as RV-E2-67's run). CORE GATES FAIL only on the known flakes named in the brief: 90-button-crawl killed at 600 s (rc 143), 92b LOOK-FAMILY FAIL 2, 95 FIX-6 FAIL 4, 96 NOISE-DAY 0 days (advisory) + TEXT-HYGIENE FAIL 1 then PASS on its 2nd pass — not chased.
- The final sha 29409707 = 4fb95af2 + 2 HEAD_DIR rows + scan spec rows (sibling keys) + rebuilt site; scan re-run on it: PASS. Shots (172/172) and quickcheck were run on 4fb95af2.
- KIT-STD-SCAN (REPORT_ONLY=1 node dev/test/kit-std-scan.js dev/index.html, Fold + iPad) on the final build: **PASS**, every rule 0, page errors 0.

## 4. UI-tour recipe (for the account with the Cloudflare key)
`node dev/test/n22-endcard-shots.js OUT` → convert OUT/{755x1000,1180x820}-*.png to OUTT/{fold,ipad}/<k>.jpg + manifest.json ([{id:k,sec:'endcard',group,title}]) → `python3 dev/test/ui-tour-states/compose.py OUTT 70 0.9 && node dev/test/ui-tour-states/compose.js OUTT e2-n22-endcard-2-uitour.pdf` (tools on review/ui-tour-states-0112) → `python3 dev/site/cdn_sync.py img/_review/e2-n22-endcard-2`.

## 5. Notes for the reviewer / MAIN
- Home lives show the CURRENT direction placeholder pictures (giu = ev-le-xuan, a palace court; theo = bridal procession). Per the owner's one-picture-per-direction ruling they take their direction's picture; Foreman C's symbolic end-dir-* files (END-DIR-ART) should be palace-neutral symbols so they also fit a life that never entered — FOR FOREMAN C, not changed here (law 16).
- jleave's Trả thẻ bài «Về sau» heading «Làm vợ ngoài cung» (LIVE jleave kind name) is kept: she did go to Điện tuyển; the scan checks the epilogue BODY for palace words.
- The DISK HAZARD line of the brief (dev/tools/rt-serve-build.sh --deepen=300): that file does not exist on this base; nothing to change.
- Open question of RV-E2-67 (per-ending painted art on the intermediate geR / rare result cards) untouched — MAIN's call.

RV READY review/e2-n22-endcard-2 29409707.
