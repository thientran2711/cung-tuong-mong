# D-N6-ROWS — N6 rows 4–7 (MAIN 220 rulings) — RV READY review/d-n6-rows 26cc1066
Worker D-N6-ROWS session_01964izEv5v8j9uLbTJUAiLj · Foreman D ROOT 4 session_01964izDrsu9WmLayLnnJavr · base LIVE origin/main 7b45d484.
PRIORITY #1 CHECK: brief line reused ('kén rể · kén dâu|pane\.catMin|hide at 0|N6 rows 4') — OD 0 | ledger 0 | claims E2-EXCESS rows 4–7 (archived, waiting MAIN = this unit) | main jht.js HTL tabs hon + qt, KIT.md §37 | review/* 0 (BAL.pane.catMin absent) | reused: reports/e2-excess.md §HANDOVER analysis + tabs.js idea; existing kit parts kitTabRowHTML / kitSubTabs / kitInvGrid / k3CatTabs / pager sep / kitSecHead link `.lnk.ladi`.
KIT CHECK: reuses `.ksub` sub-tabs (kgSub), `kitTabRowHTML` rows (`.pctabs.kcattabs`), `kitInvGrid`, `kitSubTabs`, `k3CatTabs`, `pager` separators (`.psep`), `pcard`, `kitEmpty`, `kitSkillCard`, `kitModal`, `kitSecHead` link (`.lnk.ladi`, same as «ⓘ Bảng tài nghệ»). No new look, no CSS. Laws read (18). Laws touched: 2, 3, 4, 9, 10, 11, 12, 14.

## What changed (source: jht.js, jk3.js, jtabs.js, jinv.js, jwkr.js, jbal2.js, jamove.js; no index.html committed — LD rebuilds)
| row | before (LIVE 7b45d484) | after (branch) |
|---|---|---|
| 4 Hoàng tự | 5 sub-tabs: Con · Kế vị · Trong cung · Hôn sự · Quý tộc kén rể · kén dâu | 4: Con · Kế vị · Trong cung · **Hôn sự** = her/palace children (Công chúa · Hoàng tử) then «Công tử (kén rể)» · «Quý nữ (kén dâu)» in the SAME pager strip (kit separators). Every card + act kept (Bàn hôn sự / thư / nhờ con; Dò hỏi gia thế; «Hỏi được cho»). Empty «Ngươi chưa có con» stays. Old key `qt` (tab, `hclh-kg-ht`, `[data-tab="qt"]`) → Hôn sự. |
| 5 Mệnh truyện | Chương này · Sắc phong · **Đã qua 0** · Triều cục · Tâm nguyện | «Đã qua» drawn from its first entry |
| 6 Tư trang | Tất cả · Trang sức · Y phục · **Vải vóc 0 · Thuốc men 0 · Hương liệu 0 · Lễ vật 0 · Thư từ 0 · Tác phẩm 0** · Dấu ấn · Tạp vật (fresh life) | 0-count kinds not drawn; each appears with its first item; «Tất cả» always |
| 6b Tác phẩm | Tư trang item tab AND Tài nghệ › Tác phẩm sub-tab | ONE place = Tư trang tab. Tài nghệ: 3 sub-tabs; each art's frame (tap the art cell) now carries its works card (what it makes, quality ladder, «Tự học, làm tác phẩm» once mastered — nothing lost); sub-tab head link «Tác phẩm ›» (once she owns a work) opens Tư trang › Túi đồ › Tác phẩm |
| 7 Hành sự | a tab per kind: e.g. Tất cả · Giao thiệp 2 · Nghỉ ngơi 3 · Học tập 1 · Hầu hạ 1 · Lễ nghi 3 · Y dược 2 · Chăm con 1 · Mưu kế 3 · Buôn bán 1 (10) | only kinds with ≥ `BAL.pane.catMin` (2, jbal2, law 4): Tất cả · Giao thiệp · Nghỉ ngơi · Lễ nghi · Y dược · Mưu kế (6); 1-card kinds stay under «Tất cả» (all 17 cards visible) |

Hide-at-0 rule lives ONCE in the kit tab-row builder (jk3 `kitTab0` in `kitTabRowHTML`; `kitTabShown` / `kitTabCur` for callers that own `cur`): a tab whose count is exactly 0 ("0", 0, "0/0") is not drawn; never the first tab; `keep:true` opt-out (jwkr recipe kinds: their count is OPENED recipes, locked ones still show). «2/5» (doable/total) is never 0. Result rows untouched (OD L2608).

## Law 11 scan — every tab row (`node dev/test/d-n6-tabscan.js <url> [WxH]`, fresh life, every bottom tab × sub-tab × inner row)
| | LIVE | branch Fold | branch iPad |
|---|---|---|---|
| tab rows seen | 57 | 50 | 50 |
| rows with a 0-count tab | 12 (Tư trang 6 kinds; Đã qua ×6 views; Việc nhờ «Nợ ân 0 · Trong cung 0» ×5 views) | 0 | 0 |
| act filter tabs under catMin | Chăm con 1, Buôn bán 1 (this life; Học tập 1 / Hầu hạ 1 on others) | 0 | 0 |
Changed rows (LIVE → branch): Tài nghệ ktsub (− Tác phẩm) · Tư trang kinvtabs (− 0 kinds) · Hoàng tự ksub (− Quý tộc) · Việc nhờ ktsub «Đang làm 0/2 · Tìm việc · Nợ ân 0 · Trong cung 0» → «Đang làm 0/2 · Tìm việc» · Mệnh truyện (− Đã qua 0) · Hành sự kcattabs (− 1-card kinds). Other kitTabRowHTML rows checked: gift recipients (already skip empty groups), shop kinds / jdh / jge / jnsieve person row / coop tabs (no 0 counts), jwkr (keep:true).

## Gates
- `node dev/test/d-n6-rows.js <url>` (Fold 755x1000 + iPad 1180x820): **PASS 40/40**. Mutation proof: LIVE build → FAIL 28/40 (every row's checks); `MUT=hide0` (kitTab0 off) → FAIL R5 + R6 ×2; `MUT=catmin` (BAL.pane.catMin=1) → FAIL R7.
- oldsave-r1 (LIVE save → branch): **RESULT 16/16**. one-core-guard: **PASS** (fails 0). kit-std-scan REPORT_ONLY Fold + iPad: X01–X23 all 0 = LIVE (KIT-STD-SCAN PASS both).
- maid-8tabs: FAIL 16/69 — IDENTICAL fail set on LIVE 7b45d484 (pre-existing, not this unit; diff of FAIL lines empty).
- panel-scroll-scan: dropped its `qt` / `qt-empty` cases (the key is gone; `tab="qt"` now opens hon).
- UI-tour (review/ui-tour-states-0112 cap.js, sections tabs,hon) Fold 48 + iPad 51 shots, 0 page errors; looked at Hôn sự (merged strip «Công chúa · Hoàng tử · Công tử (kén rể) … 1/22», Fold + iPad), Tài nghệ (3 sub-tabs + «Tác phẩm ›» link), Tư trang item rows. Shots in scratch /home/user/wt/n6-shots (offline build: no CDN pictures, D boxes 403) — not uploaded.

## Kit
KIT REQUEST **K-TAB-HIDE0 + K-CATMIN** filed in dev/kit/KIT_REQUESTS.md (on the branch): logic built in the kit helpers (no new look), **keeper OK requested from Foreman B**. KIT.md §28.13b, §31.11, §37 updated in place (canon overwrite).

## Words (VANPHONG)
New player text: «Tác phẩm ›» (link), Hôn sự head sentence «Dưới con là các mối chưa hứa hôn: công tử cho công chúa, quý nữ cho hoàng tử; chưa quen thì là Người lạ, dò hỏi gia thế để biết.», empty-card hint «… các mối hiện ở đây, dưới con.», match note «chọn con … ở đầu dải này, chạm Bàn hôn sự». No %, no numbers typed.

FOR FOREMAN D: RV READY review/d-n6-rows 26cc1066

## FOLLOW-UP review/d-n6-nits 978b997e (RV-D-38 nits, from a8da9797; doc / test / dead-key only)
| nit | fix |
|---|---|
| 1 jkpp `KPP.on` "qt"; KIT §6.3d «kin / kvo / qt» | key dropped (comment says the qt list lives in hon); KIT text → «kin / kvo / hon» |
| 2 tests driving tab qt (empty-shots, hoang-tu, kit-pop-scroll, kit-wear-plaque, kk85-strip-scan) | qt case removed / replaced by hon; hoang-tu's ask check taps a match inside Hôn sự |
| 3 kit sample page | jkitpage sample «§28.13b · §31.11»: kitTabRowHTML with Lễ vật 0 / Thư từ 0 (not drawn, kitTabCur → shown tab) + a filter row from a 2/3/1 card set (1-card kind has no tab); renders «Tất cả 5 · Trang sức 3 · Tác phẩm 2» / «Tất cả 6/6 · Giao thiệp 2/2 · Nghỉ ngơi 3/3», 0 page errors |
| 4 note «ở đầu dải này» with no child | not in the follow-up order (wording, law 2 merge accepted) — untouched |
| 5 jbal2 comment example | names the per-life kinds (Học tập · Hầu hạ · Chăm con · Buôn bán), says it varies |
Gates (offline build, base LIVE ba9c62c8 via a8da9797): d-n6-rows Fold + iPad **PASS 40/40** · oldsave-r1 **16/16** · one-core-guard **PASS** · edited tests `node --check` OK. No behaviour change.
FOR FOREMAN D: RV READY review/d-n6-nits 978b997e
