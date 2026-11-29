# KK89b report (kit lane, for MAIN CHÍNH 205 → 206) — WHEEL CAP on the audit places

START_CTX ~4 % (get_session read 0; own estimate). Finished under the +25 % line; no successor needed.

PRIORITY #1 CHECK: OD 29/11 ~20:12Z (handover OWNER_DECISIONS, row after L2832: «Theo cái ý của bạn đi, cứ 7 món người gì đó thì ok») + L2823 + L2634 | main dev/build/jkring.js (wiring A goTo/wants, C stageRing/dfOpen), dev/build/jkring-item.js (1 gift, 4 toilette, 5/6 kitShop, 11 titles, 13 hoa điền, 14 face), BAL.kring (jbal2.js) | review/* review/kk-tutrang-grid (row 1, RV PASS) + review/kk-hc-list2 (KK85: rows 13–17 = lists, wirings B · E · F · G removed) — both inside review/lc45-unitUI4c | claims HC-RING session_018GAZkCugaQNHkwMKQHgfth (Hậu cung ring per group — told to reuse kitWheelFits, msg 29/11).
KIT CHECK: reuses kitRing (vòng người / vòng nhóm groupsOf, mode "group"), kitRingItem, the old kip grid (jgpick), kitShop list, toilette inline strip (KIT §70.6), dhPick panel — no new part, no CSS.

## Branch
review/kk-wheel7, based on **review/lc45-unitUI4c 6e726096** (= LIVE f7dca011 + the LC45 UI bundle that already holds Part 1 tutrang-grid and KK85's hc-list2). Basing on bare f7dca011 would have re-done / conflicted with both (they touch the same wiring lines). index.html + sw.js rebuilt.

## The rule (one table, one check) — r2: owner CANON OVERWRITE 29/11 ~20:13Z (cap per device) + MAIN rec row 11
- `BAL.kring.maxWheel = {kv1:7, kv2:12}` (Fold / portrait 7, iPad landscape 12) + `BAL.kring.minWheel = 3` (jbal2.js, inside the one ring table). `window.kitWheelMax()` = this device's cap; `window.kitWheelFits(n)` = 1 ≤ n ≤ cap (jkring.js) — every ring caller asks it. Below, «7» = the cap (12 on iPad).
- Stage-figure tap with fewer than minWheel (1–2) people of rank → no ring, her plain card (old figure view) — audit row 11, MAIN rec 29/11.
- People: `kitRing.open({acts})` with > maxWheel people returns null (caller keeps its list); a crowd ring (no acts) → `kitRing.plan(people)`: ≤ 7 → vòng người; more → VÒNG NHÓM (mode "group", «Từng người» tab hidden, setMode("person") refused, a real group > 7 split into slots of ≤ 7); more groups than 7 → no ring (place stage / old figure view).
- Items: gift / dâng / cài đồ ring lists ONLY pieces with no hold-back; 1–7 → ring, else the old kip grid (whole chest, locked with why). kitShop: a shop with «Bán» or > 7 wares → old kit shop list. Toilette «Rương trang phục» + «Danh hiệu» → no ring ever (grow with play; adapters removed). Hoa điền + Dung mạo keep the ring only when ≤ 7.

## The 12 audit places — before / after
| # | Place | Before (LIVE) | After |
|---|---|---|---|
| 1 | Tư trang | grid (KK89, in LC45) | unchanged |
| 2 | Tặng / Dâng / Cài đồ | ring of the WHOLE chest | ring of giftable only, ≤ 7; else old kip grid |
| 3 | Rương trang phục | ring | grid + inline strip (no ring) |
| 4 | Shop buy | ring | buy-only ≤ 7 → ring; NVP (Mua + Bán, 12) → kit shop list |
| 5 | Shop sell | ring | kit shop list |
| 6 | Danh hiệu | ring | its own list panel (no ring) |
| 10 | Crowded place visit | vòng người any size | ≤ 7 vòng người; > 7 vòng nhóm |
| 11 | Stage figure tap | vòng người any size | same as 10 |
| 12 | Person-picker frames | ring any size | ≤ 7 ring; > 7 the frame's face-card list |
| 13 | Face strips / pager | list (KK85, in LC45) | unchanged |
| 14 | Việc nhờ q72 | list (pager, KK85) | unchanged |
| 15 | Ân oán slot | list (KK85-2) | unchanged |
| 17 | Phe phái | list (KK85-2) | unchanged |
Kept (rule-gated): 7 hoa điền (3 owned → ring), 8 Dung mạo (**84 faces on the new-game card → grid by the rule**, not a ring — the audit guessed «few»), 9 kit sample (≤ 7 items, label «(mẫu)»). Row 16 (Chí tôn / Cung nhân buttons) = KK85-2 made it a list; not touched.
Row 11 «1–2 people → no ring» = done in r2 (BAL.kring.minWheel 3, MAIN rec).

## Tests (all outside-git shots in /home/user/wt/kk89b-shots)
- NEW dev/test/kk89b-wheel7.js — **PASS** Fold 755x1000 (cap 7) + iPad 1180x820 (cap 12) in r2 (crowd 17–18 after a 10-consort intake → vòng nhóm 5 slots ≤ 4 each; spy picker 18 → list; stage tap with 2 people → no ring). r1 details: maxWheel 7; crowd 6 → vòng người; crowd 10 → vòng nhóm (5–6 slots, ≤ 3 each, «Từng người» hidden, setMode refused); real stage-figure tap in that crowd → vòng nhóm; spy picker 9 → face-card list / 3 → ring; gift 39 giftable → kip grid / 3 → ring of 3, 0 locked; NVP → shop list; toilette tile tap → no ring; titles adapters gone; 0 page errors.
- dev/test/kit-ring-oldleft.js (updated: gift rows rule-based via kitRingItem.lastN, shop / titles / toilette = grid, face rule-based; a first-time Thú nuôi notice no longer hides the gift row) — **old left = 0** on both devices.
- dev/test/kk89-tutrang-grid.js PASS · dev/test/bag-inline-pickers.js **PASS** (toil rows fail on LIVE — fixed by row 3).
- dev/test/kit-ring-wire.js: runs clean (0 errs); its A row (spy, 9 people) now = list by the rule; reports only.
- RETIRED dev/test/kit-wear-row.js (it drove kriToilOpen, the toilette ring removed by row 3).
- Stills looked at: P2 vòng nhóm (Fold + iPad), gift kip grid, NVP shop list, spy picker list. Note: the spy frame on Fold shows its lead picture + her card first; the face cards sit below (scroll) — the frame's own LIVE layout, unchanged.

## Handover
Nothing open. Worktree /home/user/wt/kk89b can be deleted after review.
