# e2-n22-closures — N22 (2) B gentle closures as real roads + WIDEN gap scan (worker E2-N22-CLOSURES, session_01DgYSWntV9rLmZ2e883LosP)
START_CTX ~3 % · depth 3 · model opus · parent FOREMAN E2 session_01DgYSWmRAJq5PysHVQ2MewD · branch review/e2-n22-closures (from origin/main 3edaeb16)

PRIORITY #1 CHECK ('biệt cung|lãnh cung|ban hoa|tuyển tú|trùng sinh|closure'): OD 100 | ledger 4 | claims 8 | main 15 | review/* 0 | archive 348 — read: OD L2469–2482 + N22 rows 01/12 (brief e2-n22.md verbatim), reports/trungsinh.md §2–3, main jge.js/jgecat.js/jgedata*.js/jbalge.js, dev/test/ge_guard/{cat,check,gen_js}.py, jselx.js/jselxday.js (ban hoa), j14.js (lãnh cung), jroute.js (lối riêng hl/ad/tc), j3.js emperorDies + jmort mortFate + jnotefix empDieSeq (reign change), j42.js (servant road), j97.js. No other seat or branch on closures (claims: E-N22-TRUNGSINH research only). REUSE: the live grand-endings engine (BAL.ge exit rule) + jroute card/PEND pattern + j32 over(…, alive) + jselx epilogue table + jmort fate; no side system.
KIT CHECK: reuses the dialog option rows (PEND mkP/pushDil → kit option rows with the «thành / hỏng» x line, rtOpt/rtX), act cards (rtCard = kit act card, Cần/Tốn/Được/Mất), the ONE end screen (j32 over → jend kitEndScreen; render owned by E2-N22-ENDCARD). No new UI part.

## 1 · Gap scan — what «a death-free ending» means here, measured (script: /home/user/wt/n22c-gap.js, reads the LIVE GE_CAT + GE_DATA + BAL.ge)
- Grand endings (44 roads × 4 = 176): every SUCCESS is alive (text scan for chết/qua đời/tuẫn/băng hà/hồn… on all 176 t/a texts: the hits are always ANOTHER person dying, never her). A FAILED Hồi kết nhánh never kills her either (its fail outcome = loss, the life goes on). So **0 / 44 roads lack a death-free ending in the catalogue**; check.py already forces ≥1 rời cung / theo người per road.
- GENTLE alive closure = an ending that CLOSES the life alive (BAL.ge.exitFork rời cung / theo người, or exitSum) on Ngã rẽ 1 giữ phận / rời cung / theo người, Ngã rẽ 2 ân or buông (not uy), needing no one-per-world seat.
- The real walls are NOT inside the catalogue: they are the life STATES where the only ways out are death or a blind roll (trungsinh.md §2: «failed tuyển tú is a wall, Lãnh cung only as slow death»).

| # | Road / state | Death-free endings BEFORE | Gentle alive closure BEFORE | AFTER (this unit) |
|---|---|---|---|---|
| 1 | 43 grand roads (all but pt_su) | 4/4 alive | ≥1 (list in §1a) | unchanged |
| 2 | **pt_su** «Khiển Đường sứ» | 4/4 alive | **NONE** (only closure = «Hồi thư bằng máu», rời cung · uy) | ending 1 «Sứ giả hai trời» (giữ phận · ân) closes the life alive (new BAL.ge.exitEnd) |
| 3 | **bd_hen** · **pt_tang** · **ch_benh** | 4/4 alive | 1, but a lost chapter turns it fail-only (fo) → none left | + one giữ phận · ân ending each closes alive: bd_hen 3 «Nghĩa huynh đường xa», pt_tang 1 «Người dựng giới đàn», ch_benh 1 «Thần y hậu cung» (BAL.ge.exitEnd) |
| 4 | **bd_soi** | 4/4 alive | 1 («Lập em làm vua», fo on chapter 11 lose) | no ân/buông giữ-phận ending left to open (others are uy or need the TM seat) → covered by the life-state closures below (rows 6–8) + generic «Một đời an nhiên»; flagged, no catalogue rewrite (owner L1623: 4 fixed endings per road) |
| 5 | **Failed tuyển tú** (jselx selxBanHoa, both roads) | 1 forced: «Ban hoa» (alive, no choice) | none chosen — one card, life over | flat set (law 2): Nhẹ «Về quê» = today's Ban hoa epilogue (alive closure) · Vừa «Xin ở lại làm cung nữ» = the life goes on as a cung nữ (j42 servant road, srvInit) |
| 6 | **Lãnh cung** (S.out, every rank) | Phát điên (random, alive) · Xin phế làm thứ dân (odds) · Trốn khỏi lãnh cung (odds, can die) · Chết rét/đói (death) | none sure — every way out is a roll or a death | + Nhẹ «Sống nốt đời nơi lãnh cung» (after BAL months inside, sure, alive closure «Một đời thanh đạm nơi lãnh cung»); set = Nhẹ Sống nốt · Vừa Xin phế làm thứ dân (existing) · Nặng Trốn khỏi lãnh cung (existing) |
| 7 | **Reign change** (Quốc tang card, jnotefix empDieSeq → emperorDies) | Thái phi / theo con ra phủ / về quê / ni cô (alive) · **Tuẫn táng** (death, roll) | none chosen — one button «Theo lục cung để tang» then fate rolls | flat set: Nhẹ «Xin dời ra biệt cung» (sure, alive closure; pregnant → «Dưỡng thai nơi biệt cung») · Vừa «Theo lục cung để tang» (today's road, fate rolls). Shown only when she is not the heir's mother / not Hoàng hậu (her fate is not already sure) |
| 8 | Servant road (cnv / isSrv) | Ma ma đến già · Xuất cung tuổi 25/30 · Được ban gả · Thành thân (alive) | yes | unchanged |
| 9 | Rare endings j97 (47) | 46 continue the life, 1 closes alive (Nữ vương Cao Ly) | n/a | unchanged |

§1a gentle closure per road (before): tt_co 3 · tt_oan 4 · tt_tranh 3 · tt_mat 4 · dtq_bien 4 · dtq_vu 3 · dtq_binh 3,4 · dtq_huynh 1,4 · muoi_tuoc 1,4 · muoi_lau 3 · muoi_doi 1 · muoi_no 3,4 · cn_chu 3 · cn_tinh 1,4 · cn_ban 3 · cn_than 3 · nc_gian 3,4 · nc_su 2,4 · nc_tuc 4 · nc_vuong 4 · bd_san 4 · bd_soi 2(fo) · bd_tuyet 1 · bd_hen 1(fo) · pt_hai 4 · **pt_su —** · pt_tang 4(fo) · pt_dang 4 · td_an 4 · td_ke 4 · td_song 3 · td_tha 3,4 · ch_co 4 · ch_benh 4(fo) · ch_ho 3 · ch_bi 3 · thd_tho 3 · thd_sach 3,4 · thd_tro 3 · thd_hoc 3 · cnv_chu 3 · cnv_ban 1,4 · cnv_mat 3 · cnv_ma 3.

## 2 · Law check of the new choices
- law 2: each matter = ONE flat set of 2–3 buttons, Nhẹ first; the bạc road (ban hoa ends the life / chết rét / tuẫn táng roll) always has an equal road beside it.
- law 3: every button shows Tốn / Được / Mất before (kit x line) and names the result after (the end card title = the closure name; the cung nữ road names her new mistress).
- law 4: new numbers = BAL keys (BAL.ge.exitEnd list; BAL.route.lcLife months; BAL.n22.* for the cung-nữ Danh loss) — text prints the constant.
- law 6b: the mistress she serves after ban hoa is a real living consort (srvInit picks one); law 1: an NPC tú nữ who is not kept goes home as today (selxNpcOut); the NPC lãnh cung rule already has its own roll — mirror: an NPC in lãnh cung past BAL.route.lcLife may also settle for life (stays as a real person in the record).
- law 7: odds in words; the sure roads print no odds word.

## 3 · Tests planned
gap scan before → after (this table re-run), robot lives reaching each new closure (counts), ge-guard / check.py, old save load, quickcheck, real taps Fold 755x1000 + iPad 1180x820.
