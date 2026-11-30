# night-tray — the lật-thẻ tray and its notice never disagree (review/night-tray)

PRIORITY #1 CHECK ('lật thẻ'): OD 4 | ledger 0 | claims 0 | main 15 | review/* 0 | archive 0 (dev/tools/prio1.sh). Reused: jledger (10-night ledger),
jcycle (cyTray / cycleDaysOf by day), jflip (kitCardFlip scene + resHTML), j75 (nightWhy rows), j93 (fallback tablet). Nothing new was built beside them.
KIT CHECK: reuses kitCardFlip (KIT §67) .kmcap / .kmres / kitSceneEnd button; text-only change, no new part. `REPORT_ONLY=1 node dev/test/kit-std-scan.js`:
17 findings (X06 12, X08 5) on this branch AND the same 17 on origin/main c019fcef (court tab / person sheet, nothing on the flip): none added.

## Owner report (29/11 ~19:17Z, iPad)
Tray showed only Phi Lư Phù Dung + Tần Độc Cô Lạc Y (her card absent; she had just reported kỳ nguyệt sự), the notice below said «Thẻ bài của ta
được lật. Hoàng thượng chọn ta hầu đêm nay» + «Chuẩn bị thị tẩm».

## Cause (reproduced, real days, nextBuoi to the commit)
The 10-night ledger plays ONE tối for the tuần = her FIRST drawn day. The ledger correctly never draws her on her cycle days (law 6 holds: A = 0 below),
so in her cycle tuần the Emperor turns her card for a day OUTSIDE her cycle (e.g. cycle 23–29, played day 21). But j75 built the tray rows
(`whyRows()`) BEFORE the ledger roll; at that moment jcycle has no played day (cyLdDay null) and bars her for the WHOLE cycle tuần → weight 0 → jflip
deckOf greyed and lifted her card out. The result line then said her card was turned «đêm nay». Same fault for every NPC in her cycle tuần.

## Fix
1. j75 flip wrapper: while the ledger runs and is rolled, read the rows again AFTER the roll (cyTray = the played day). The tray = the played night:
   the turned card is always on it; a woman whose cycle covers that day is off it; one whose cycle is on other days of the tuần is on it.
2. jledger `window.ldNightName()` = the played night ("mồng 5" / "ngày 21", jcycle dName words); "" when no ledger (live one-night flip).
3. Whole family (law 11) — every lật-thẻ tray / notice / night-pick text names that night instead of a bare «đêm nay / tối nay» while the ledger runs:
   - jflip scene caption: «Kính sự phòng dâng thẻ bài đêm ngày 21» → «Hoàng thượng lật thẻ bài đêm ngày 21»
   - jflip resHTML (all 5 lines: hers pending / sealed, another's, nobody, custom / stolen) and cfSeal
   - j93 kitFlipTablet + kitFlipNote (fallback)
   - j8 PEND.ksp «Đêm ngày 21, Hoàng thượng lật thẻ bài của ngươi.»
   Already naming the day, unchanged: jledger extra nights «Kính sự phòng ghi: ngày {d}, ngươi được lật thẻ thêm một đêm», jcycle «Kỳ nguyệt sự đã đến (ngày a–b) …».
   Left as is (they speak of the played tối itself, the night the evening's khắc act on): Tranh sủng / Chặn ngự giá card texts (j2, j75, jamove, j79).
   Co-op guest: S.ledger is the host's days, so ldNightName reads the same played day.

## Scan — dev/test/night-tray-scan.js (seeded Math.random, 6 lives × 18 real days, her cycle tuần every month, report «báo đúng»)
Both runs: 108 real days, 0 deaths, 0 page errors. BEFORE = origin/main c019fcef build, AFTER = this branch (re-checked on LIVE b27055c1 rebase: 12/12 flips, all PASS).
| check | before (91 flips; her card turned 74, 24 in her kỳ tuần) | after (90 flips; turned 76, 21 in her kỳ tuần) |
|---|---|---|
| A she is drawn on her own kỳ day, any night (law 6) | 0 | 0 |
| B1 the turned card is not on the tray | 27 | 0 |
| B2 a kỳ-day card is on the tray | 0 | 0 |
| B3 off-kỳ night of a kỳ tuần: card wrongly off the tray (her + NPCs) | 167 | 0 |
| C her card turned but not on the tray (the owner's case) | 24 | 0 |
| D the notice does not name the night / says «đêm nay» | 91 | 0 |
(D before: main has no cfResHTML export, so every flip counts; its text was always «đêm nay».)
A = 0 on both: the kỳ blocking logic was already right (owner 19:22Z); the fault was display only, as she said.

## Owner 19:25Z design (week strip in the result frame) — STOPPED per law 9
No kit part exists → KIT REQUEST K-NIGHT-STRIP in dev/kit/KIT_REQUESTS.md (10 boxes = the tuần's 10 nights, MAIN 205 ruling); kit keeper KK92 builds it,
then the host wiring (jflip resHTML / cfSeal, j93 tablet) is a follow-up on this branch or a successor.

## Stills (Fold 755x1000 + iPad 1180x820, looked at): her cycle tuần (13–17), played night 11 / 18, her card ON the tray and turned, caption
«Hoàng thượng lật thẻ bài đêm ngày 11», notice «Thẻ bài của ta được lật. / Hoàng thượng chọn ta hầu đêm ngày 11.» — no overflow, kit button.
Script: dev/test/night-tray-shot.js (shots kept outside git).

## Notes
- Root index.html / sw.js not committed (coordinator rebuilds on merge). Test URL: built root `index.html?khost=0` (dev/index.html has no charset meta).
- Old saves: no new save field.
