# RV-D-38 — review of review/d-n6-rows 26cc1066 — PASS a8da9797
Reviewer RV-D-38 session_01964izDDuATZvYjyQ4ZomYR (child of FOREMAN D ROOT 4 session_01964izDrsu9WmLayLnnJavr), 02/12 ~02:10Z.
PRIORITY #1 CHECK: brief line reused (OD 0 | main jht.js HTL hon/qt, KIT §37 | review/* 0 (BAL.pane.catMin absent on LIVE ba9c62c8) | claims D-N6-ROWS). Worker report: reports/d-n6-rows.md (has the PRIORITY #1 line + KIT CHECK line).
KIT CHECK: reuses kitTabRowHTML (`.pctabs.kcattabs`), kitSubTabs (`.ktsub`), kitInvGrid (`.kinvtabs`), k3CatTabs, kgSub `.ksub`, pager separators (`.psep`), pcard, kitEmpty, kitSkillCard, kitModal, kitSecHead link `.lnk.ladi`. kit-std-scan REPORT_ONLY Fold + iPad: X01–X23 all 0 on the branch = all 0 on LIVE (KIT-STD-SCAN PASS both).
Laws read: 18 laws + START_CORE + START_WORKER + START_REVIEWER, brief D-N6-ROWS (MAIN 220 rulings), KIT.md §28.13b / §31.11 / §37.

## Result branch
review/d-n6-rows-rv38 **a8da9797a6ceeec558a6180883fc28806fed299f** = LIVE ba9c62c8 + merge of 26cc1066 (clean, auto-merge KIT.md only). FF of LIVE, 12 files +181/−38, 0 file deletions. No built files committed (offline build, LD rebuilds index.html / sw.js / assets.json).

## Independent checks (brief items)
1. **Row 4 Hôn sự (law 2)** — PASS. HTK = kid·kvo·kin·hon (5 → 4). honTab = honList (children) + qtList (Công tử (kén rể) / Quý nữ (kén dâu) under kit pager separators) in one strip; honCard (Bàn hôn sự / letters / nhờ con) and qtCard («Dò hỏi gia thế», «Hỏi được cho») unchanged = every act kept. Old key qt: render / renderPanel0 / htTabHTML map qt→hon, remembered `hclh-kg-ht`="qt" rewritten to hon (kgLast hook). Kid tab empty card «Ngươi chưa có con» untouched. Seen: iPad tour shot Hôn sự (Công chúa · Hoàng tử · Công tử (kén rể) strip, 1/22) + my own Fold shot (strip through Quý nữ (kén dâu), 18 entries, a Người lạ match card).
2. **Hide-at-0 tabs ONCE in the kit (law 9/11)** — PASS. jk3 `kitTab0` / `kitTabShown` / `kitTabCur`; `kitTabRowHTML` filters; `kitSubTabs` (jtabs) filters the list before choosing cur (ktSubGet falls back to a shown tab); `kitInvGrid` (jinv) uses kitTabCur → «Tất cả». First tab and `keep:true` (jwkr recipe kinds) never hidden; "a/b" counts never 0. Result rows untouched (L2608). My law-11 run of dev/test/d-n6-tabscan.js: LIVE 57 rows, 12 with a 0-count tab (Tư trang 6 kinds, Đã qua ×6, Việc nhờ Nợ ân 0 · Trong cung 0 ×5) + 2 filter tabs under catMin → branch Fold 50 / iPad 50 rows, 0 and 0. Rows gone = exactly kid>qt and the 0-tab views (q72 debt/news, story past).
3. **6b Tác phẩm in one place** — PASS. Tài nghệ sub-tab «Tác phẩm» gone (3 sub-tabs); each art's frame (ktTnPop) adds its works card «Tác phẩm · <art>» (seen iPad: Cầm frame shows the works card: quality ladder, Khúc đàn tự phổ); head link «Tác phẩm ›» (`.lnk.ladi`, same part as «ⓘ Bảng tài nghệ», shown once she owns a work) opens Tư trang › Túi đồ › Tác phẩm (test + iPad tour shot).
4. **BAL.pane.catMin (law 4)** — PASS. jbal2 `BAL.pane.catMin=2`; k3CatTabs reads it (the only act-category filter builder; the `||1` fallback is only for a missing BAL). one-core-guard PASS (fails 0). Tư trang item kinds are NOT put under catMin — correct: MAIN 220 rows 5+6 rule that a Tư trang tab shows from its first entry, and 6b's jump needs «Tác phẩm 1».
- **Law 9 — kit diff is LOGIC ONLY**: no CSS, no new class, no new look; helpers live in the kit files (jk3 / jtabs / jinv). KIT.md §28.13b, §31.11, §37, §6.3c updated in place. KIT REQUEST K-TAB-HIDE0 + K-CATMIN filed (keeper B).

## Gates (offline build `CTM_IMG_BASE=""`, D box CDN 403)
| gate | branch a8da9797 | LIVE ba9c62c8 |
|---|---|---|
| d-n6-rows.js Fold 755x1000 + iPad 1180x820 | **PASS 40/40**, 0 page errors | FAIL (12/40 pass) |
| my mutation A: kitTabCur → `return cur` | FAIL R6 ×2 («Lễ vật 0» drawn, remembered Lễ vật stays) | — |
| my mutation B: HT_OLD = {} | FAIL R4 old tab="qt" | — |
| oldsave-r1 (LIVE save → branch, 3 sizes) | RESULT 16/16 | — |
| one-core-guard | PASS (inline 2607 ≤ 3592) | — |
| kit-std-scan REPORT_ONLY Fold + iPad | X01–X23 all 0, PASS | all 0, PASS |
| coregates.sh G1–G3, G5 | PASS | PASS |
| coregates G4 hooks | FAIL: 70-manifest-guard (CDN URLError on this box), 80-dialog-fixed #80, 94-q-softlock (8), 96-noise-hygiene (NOISE-DAY 0 days / TEXT-HYGIENE 1) | **IDENTICAL fail set** (diff of FAIL lines empty) — pre-existing, not this unit |
UI tour (review/ui-tour-states-0112 cap.js, sections tabs,hon): Fold 47 + iPad 51 shots, 0 page errors; looked at Hôn sự, Tài nghệ (+ art frame), Hành sự filter row, Tư trang, Mệnh truyện. Real 3:4 cards / act buttons / one figure ratio unchanged by this unit (no layout code touched); pictures blank only because the CDN is unreachable. Shots in scratch only (not in git, no CDN review folder).

## Nits (non-blocking, for the worker / B keeper)
1. jkpp.js `KPP.on` still lists "qt" (dead key; jamove's AM_PTABS was cleaned) and KIT.md §6.3d still says «strip top 229 px in kin / kvo / qt» — tidy to hon (law 14).
2. Tests still drive tab "qt" (empty-shots, hoang-tu, hoangtu-tuchat, kit-pop-scroll, kit-wear-plaque, kk85-strip-scan) — they keep working through the qt→hon map, but duplicate the hon case.
3. Kit sample page (jkitpage.js) has no hide-at-0 / catMin sample — B to add with the keeper OK (OD L1096).
4. Hôn sự with no child of age but matches: the old empty card is replaced by the match strip; the known-match note «chọn con … ở đầu dải này» then points at no child. Words fine (VANPHONG), logic acceptable under the law 2 merge.
5. jbal2 comment names «Y dược 1» as a fresh-life example; the scan shows «Chăm con 1 · Buôn bán 1». Comment only.

VERDICT: **PASS a8da9797** (review/d-n6-rows-rv38, FF of LIVE ba9c62c8, 0 deletions). Kit diff logic-only; keeper OK for K-TAB-HIDE0 + K-CATMIN still with Foreman B.
