# D-PS-gift — flight play-stopper hunt, area «gift» (gift RULE flows)

Seat: session_01964izG7fhu2EhY1mGVtKAn (opus) for FOREMAN D c1 session_01964izEjgq1QpDxptm42Ftm. Brief: dev/handover/briefs/d-playstop-hunt.md.
START_CTX ~5 % (estimate, 1M window) → roll at ~30 %, ceiling 60 %. Finished well under the roll line.

PRIORITY #1 CHECK: OD flight plan 28/11 18:10Z/18:25Z/18:27Z | main LIVE b9ec6aa2 (newest, LR-RULES-3 unit D) | review/* reused: dev/test/dlg-dead-scan.js (harness, real-tap rules), realtap.js, d19-gift.js, gift-return-scan.js, gift-dead-scan.js; K-EF-REL already OPEN in dev/kit/KIT_REQUESTS.md (24/11) + old review/kit-ef-unit* (landed 21/11) | claims D-PS-gift row (CLAIMS.md L857); not touched: PLAYSTOP-DAYQ (hidden queue), HAU-CUNG2 (picker UI / kipgo / ring), F-FIRSTCARD-CHK.
KIT CHECK: no UI change made (tests only); reuses kit parts as they are.

## Verdict
**No play-stopper found in the gift rule flows on LIVE b9ec6aa2** (Fold 755x1000 + iPad 1180x820, touch, real taps). No game code changed → nothing to review/land.
The «Biếu quà làm lành overflow flaky» ticket is **confirmed and root-caused**: it is the open kit item **K-EF-REL** (not a play-stopper: the gain number of a card is cut on Fold; the card still works). Kit part → KIT REQUEST for KK78 (law 9), below.

Branch: **review/d-ps-gift 1e68da79** (tests only, no PR): `dev/test/gift-flow-ps.js`, `dev/test/kef1-name-unit-scan.js`.

## What was covered (gift-flow-ps.js: every option of the first card chosen by REAL taps — rt.choose lift → ✓, ✕ for «Thôi» — then every follow-up card / result / ring / motion stage followed to the end; save + reload of the open card)
| screen (producer) | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| NPC→her gift «Quà tặng» item (PEND.giftin: Nhận / Trả lại / Xét nghiệm) | ok | ok |
| same, giver of HIGHER rank (Trả lại hh road) | ok | ok |
| same, TAINTED item (Xét nghiệm finds it) | ok | ok |
| same, handmade work (j83 e.wk) | ok | ok |
| same, food (jpoison pgin) | ok | ok |
| same, giver died / left before she answers | ok | ok |
| giftin through her servant (jptime delay) | SKIP (delayed by design; lands later) | SKIP |
| «Biếu quà làm lành» 3 roads (PEND.tsgift: Lễ bạc / Tác phẩm / Đồ / Thôi) | ok | ok |
| same with an EMPTY chest (piece roads locked with reason) | ok | ok |
| same with NO bạc and no piece | ok | ok |
| piece picker straight (tsgiftpick it / wk / old save no kind) | ok | ok |
| «Làm lành» (PEND.tsmend) | ok | ok |
| «Thư nhà» event (j7 letterhome) | ok | ok |
| «Thư nhà» cha đòi tâu xin (j4 tt1) | ok | ok |
| «Thư nhà» item read from the chest (useItem thunha) | ok | ok |
| letter from lãnh cung (j3 coldletter) | ok | ok |
| «Biếu quà nhà ngoại» (j55 tdAct gift) | ok | ok |
| poisoned gift aimed at her (j7 poisongift → «Bị giáng» stage «Đã hiểu») | ok | ok |
| **total** | **20/20 ok** (1 SKIP) | **20/20 ok** (1 SKIP) |
Save round trip of every open card: ok (the pending card comes back after deser, no crash). Page errors: 0.
Existing gates on LIVE: gift-return-scan **PASS**; d19-gift FAIL 3 = test set-up only (grudge ≥ 30 set-up blocked by stat pace — known, fixed in the dropped d-family-gift branch) + the K-EF-REL overflow check below.
Not mine (owner seats): item PICKERS «Tặng quà» / «Dâng quà» ring + grid (HAU-CUNG2, dlg-dead-scan ring_* / grid_*) — a manual re-check here: ring ✕ «Lui» closes cleanly, result «ta không được gì, cũng không mất gì», chest unchanged.

## K-EF-REL — the «Biếu quà làm lành» overflow ticket: ROOT CAUSE (kit, law 9 → KK78)
- Seen: Fold, «Biếu quà làm lành» card, Được row «Thường tại Phùng Dung Âm bớt g…» runs ~5 px past the card edge (the number is hidden). iPad «flaky» = it depends on name length (random names).
- Cause: `kaRowH` (j63.js:116) tags an item `.kef1` (= ONE nowrap unit, K-EF-UNIT) when `kaUnit()` says it is a short stat unit. The test runs on the BARE name («Phùng Dung Âm bớt ghen 8», 24 letters → unit). Afterwards `kitRankNamePaint` (jaudit.js:373) paints the rank title in front («**Thường tại** Phùng Dung Âm bớt ghen 8», 35 letters) — the nowrap unit is now far longer than the unit limit and overflows the card.
- Family size (dev/test/kef1-name-unit-scan.js, y05 save): **63 of 71** «<person> <stat> N» units become too long after the paint (bớt ghen / bớt oán / thiện cảm ± / thù / ghen ±; producers j7 intrigue, jts gifts, j70, j97, jcmaid, jexam … — same list as K-EF-REL).
- Suggested kit fix (one place, KK78 decides): when `kitRankNamePaint` paints a name inside a `.kef1`, drop `.kef1` from that unit (a name + stat is not a short stat unit), or let `kaUnit0` reject items that start with a living person's name. Gate: `node dev/test/kef1-name-unit-scan.js <root> <save>` → PASS (0), plus d19-gift «no overflow» on Fold.

## Notes for other seats (not gift, seen while walking real buổi; NOT confirmed as stoppers)
- The `--buoi N` walk of gift-flow-ps (real «Sang buổi/Sang ngày mới» taps after each flow) is EXPERIMENTAL: its follower mis-read several day-change stages (night flip «Chuẩn bị thị tẩm» under #kveil «Đang bày cảnh…» for ~3 s while CDN pictures fail, dawn «Bình minh…» «Tiếp theo», the Tuần lục book, the Phối đồ mini-game). Every «HIDDEN QUEUE» it printed that I checked by eye was one of those stages, not a softlock. No finding handed to PLAYSTOP-DAYQ from it.
- Harness facts worth reusing: optional event cards (j68 evGate OPTPID / EVI) are held / dropped by design at a show — a test that opens one must set `window.__e68off=1`; the kit result card without a button never holds (no «Tiếp ▸»); `#kxcatch` eats the first tap after an info card (by design).

## Handover (if a successor is needed)
Nothing open in the gift area. Re-run on a new LIVE: `node dev/test/gift-flow-ps.js --save <y05.json> --dev fold,ipad --out <dir>` (y05 = dev/handover/fixtures/save-growth/y05-ncBtuc-035.json on this branch).
