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
