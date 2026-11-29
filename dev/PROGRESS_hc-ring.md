# PROGRESS — HC-RING (review/hc-ring, base LIVE f7dca011)
Owner design 29/11 ~20:05Z (OWNER_DECISIONS 2831/2832): Hậu cung tab = Dư đồ-style big stage + vòng người per group; tabs on top; tap person → LEFT info panel, RIGHT acts.
## Done
- `dev/build/jhcring.js` (assembled after jkpp.js): Hậu cung group tabs (court · rv · men · staff, visible ones via kgKeys("hc")) open kitRing PICKER mode on the place painting; ring tabs = the 4 group tabs; people = the group's own pager list (window.__kringPG, jkring wiring B).
- Focus RIGHT board: person here now (curPeople, law 6b) → the Dư đồ act board (dfData groups Giao thiệp · Mưu kế · Hại người · Trừng phạt), run by dfRun; else → «Tìm gặp» / «Ghé cung» from kppSrc/kppBtn (ACT-MOVE sources; place · odds word · khắc), clicked in a hidden .pc host so the existing capture handlers run.
- ✕ on the ring = the old info card view of that tab (until K-RING-INFO); leaving the Hậu cung tabs closes the ring and resets.
- BAL.kring.hcMax (jbal2) = 0 (every group a ring); >0 → bigger groups keep the strip + card (KK89 answer = one number).
## Blocked
- Part 3 LEFT info panel → KIT REQUEST K-RING-INFO (dev/kit/KIT_REQUESTS.md). Also K-RING-DF (ring's own DF flow for a present person).
## Test
- probe: /home/user/wt/hc-ring-tools/hc.js (kit-ring-boot fixture: 6 consorts in Ngự hoa viên) — Fold 755x1000 + iPad 1180x820: ring opens on Phi tần, absent → Tìm gặp/Ghé cung, present → 4 act tabs, Chí tôn / Cung nhân tabs switch, ✕ → card, Hành sự closes; page errors 0.
## Round 2 (MAIN 205/206 orders, owner 20:08Z / 20:12Z / 20:13Z / 20:15Z)
- Reach table for sếp: dev/handover/reports/hc-ring-reach.md (GẦN / GẦN·CUNG / XA / QUA NGƯỜI) — BUILD of BAL.reach waits for sếp's OK.
- Per-tab backdrop slot HC_BG (court · rv · men · staff); placeholder = phi-tan-cung (her palace hall); Foreman C paints img/hc-bg-<key>.webp.
- Ring cap = KK89b's shared kitWheelFits / BAL.kring.maxWheel {kv1 7, kv2 12} (my hcMax removed); over the cap = vòng nhóm of even rank-ordered groups (plate «Hoàng hậu – Tần»), «Xem từng người» → that group's ring, ✕ → groups. Tested with maxWheel injected (KK89b not landed): Fold Phi tần 10 → 2×5, Cung nhân 27 → 4 groups; iPad Phi tần 10 = one ring, Cung nhân 27 → 3 groups; errors 0.
## Round 3 (MAIN 206: reach table approved; KK91 K-RING-INFO f8d610c2 merged; LIVE b27055c1 merged)
- BAL.reach {gan, cung, xa, qua, e} in jbaldf = the ONE reach table; BAL.df.person / palace / either / personE are read-only views of it (jamove amIds unchanged in shape); NPC face-to-face set (jagharm HA_TOG) reads BAL.reach.gan (law 1).
- Ring board when she is NOT with the person: «Đi gặp» (Tìm gặp · Ghé cung) + the 4 Dư đồ tabs Giao thiệp · Mưu kế · Hại người · Trừng phạt: XA / QUA acts live (doorFireAct = the act's own flow incl. its game / tier frame; Quyền HH = empAct), GẦN → tap = Tìm gặp, CUNG → tap = Ghé cung.
- LEFT info pane (kit §104.6): name (or «Chưa rõ tên»), rank, Thiện/Oán both ways (feel), Sủng for Hoàng thượng, Ghen, Tính nết, Nơi ở. Tabs carry bg = HC_BG slot.
- Tests updated to the canon overwrite: act-move-reach.js (classes from BAL.reach) PASS; tyrob-reach.js (palace leg retired, tyrob = GẦN) PASS 6; kit-ring-info.js PASS; kit-ring-band.js PASS.
- NOT merged: review/kk-wheel7 (sits on unlanded LC45 unit); jhcring uses kitWheelFits when present, else BAL.kring.maxWheel, else no cap.
## Round 4 — RV-208 FAIL fixes (branch review/hc-ring-r2, from RV-208 base review/hc-ring-rv208 7b234c78)
- (4) merged KK93 review/kit-act-card 5a18e1a4 (conflict in jkring modalRing resolved: KK93's ringBgM/ringPic/ringLine/ringWord kept + kk-wheel7 WHEEL CAP line kept). one-core-guard STILL FAILS 3 (jfocus.js line ~304 kit-page sample text «1 khắc»×2, «2 khắc», «Danh -2») — the lines are IN 5a18e1a4 itself (KK93's kit sample), not HC-RING code → KK93 to fix.
- (2) Chí tôn law 6b: court pager stand-ins {kind:"emp"}/{kind:"th"} → hcReal() adds hcRef = S.emp / S.thO; hcV() used by kind / here / route / acts / info. Plate stays the stage plate «Hoàng thượng» (kitNameTag(S.emp) draws an EMPTY plate — kit gap, so ref is not used); pane = real Sủng; board = real kppSrc «Tìm gặp» (odds word, khắc). Fold + iPad errors 0 (/home/user/wt/hc-ring-shots/v5).
- (5) crowd ring race: kitRing.open is async; a Hậu cung ring that resolves after she left the tab stayed over Hành sự and blocked the goTo crowd tick (kitRing.cur set). Fix: on resolve, a ring that is not current / tab changed / !hcCan() is closed at once. kk89b-wheel7.js on iPad: before 3 fails in 9 runs, after 1 fail in 6 (plan(>cap) = "person", i.e. the seeded crowd shrank inside the test's 600 ms wait); build WITHOUT jhcring 10/10 PASS → one more jhcring interaction remains (not found: S.visit / S.visit.people are not reassigned in the failing window per a setter probe that did not reproduce). Fold 3/3 PASS. NEXT for the successor: instrument splice/push on S.visit.people + render() calls in that 600 ms window (tools/w7dbg.js), suspects: the jhcring render wrapper → hcAfter, the #modal MutationObserver, the RV-208 pager record hook.
- (3) Fold group-slot overflow → kit keeper KK93b (MAIN 207).
HANDOVER (context rollover): branch review/hc-ring-r2; worktree /home/user/wt/hc-ring; probes /home/user/wt/hc-ring-tools/*.js (court, reach, xa, grp, w7dbg); stills /home/user/wt/hc-ring-shots/v2–v5.
