# B-PLAYSTOP-PUNISH — play-stopper hunt in the punishment area (LIVE 3211955a)
PRIORITY #1 CHECK ('playstop' / 'punish'): brief b-flight-seats.md §C (0 OD / 0 ledger hits for a punish play-stopper seat); reused harness: dev/test/robot-rt.js (real taps) + lib/roulette.js + lib/qdrain pattern; existing punish tests punish-live-vs.js, leave-palace-tsrobot.js (read, not duplicated).
Seat: session_01N1tNP4rVLdsuNd9Cqs8QMV · START_CTX ~3 % (estimate, 1M window) → roll ≈28 %, ceiling 60 %. Branch review/b-ps-punish (from LIVE 3211955a, test harness only so far, not pushed).

## Method
1. REAL-TAP LIFE: robot-rt.js with a new test-only hook RT_TEST_PUN=<buổi>:<file.js> (stamped in harness.testHooks; «WAIT» = retry next buổi). The hook calls the game's own cold()/punish()/demote()/hhAct(); the robot then plays on with real taps.
2. FAST PROBE (scratch, not a gate): forced state (cold, phế/chung thân, cấm túc at home and away, giáng, Hoàng hậu khất bổng + tịch thu + xét xử, bị tố fall(), low Sức in lãnh cung, winter death road) then 100–250 buổi with JS clicks on Fold 755×1000 / iPad 1180×820; logs page errors, stalls, exit time.

## Results (20:10Z, report 1)
| scenario | device | buổi | result |
|---|---|---|---|
| lãnh cung, REAL TAPS (life cold-fold-21, seed 21) | Fold | 250+ (running) | entered b3 («Lãnh cung» → Bước vào), lived inside, «Rời lãnh cung» → Tạ ơn at b64; 0 stuck, 0 page errors in the area |
| lãnh cung (cold) | Fold s1 / iPad s9 | 75 / 150 | left at b72; 0 errors |
| phế · chung thân (cold x=phe) | iPad s3 | 150 | stays inside (by design: only minh oan / Xuất gia); 0 errors |
| cấm túc 1 tháng | Fold s2 | 151 | lifted at b24; 0 errors |
| cấm túc while away from home | Fold s8 | 150 | lifted at b12; home walk allowed; 0 errors |
| giáng phẩm | Fold s4 | 87 | 0 errors |
| Hoàng hậu khất bổng + tịch thu + xét xử | iPad s5 | 78 | 0 errors |
| bị tố (fall) | Fold s6 | 151 | 0 errors |
| lãnh cung + Sức 8 | iPad s7 | 250 | survived, left at b132; 0 errors |
PUNISHMENT PLAY-STOPPERS FOUND: 0 so far.

## Seen, NOT this seat (evidence passed on)
- Hidden queue: a card in Q with nothing on screen («Kính sự phòng», «Tin trong cung buổi này», «Chuyện trong cung»), in every scenario incl. non-punish ones → MAIN PLAYSTOP-DAYQ family (probe in bot mode; not a real-tap proof).
- robot cold-fold-21 y2: «item pick grid: kipgo stays off-screen after 8 real scrolls» = known flight list item (gift picker kipgo).
- robot cold-fold-21 y2 t15: two-tap plaque «Trò chuyện với cung nữ · Tốn 1 khắc» «Chọn» real tap, lift stays (no shot) → FOR KK78 (kit plaque).
- Parking lot (not a stopper): «Lãnh cung chung thân» notice names «Đường ra: tìm chứng cứ minh oan», but that option only exists when S.framedBy is set; a phế with no accuser has only Xuất gia.

## Next
winter death road (warning «Sắp kiệt sức» before «Chết rét» in lãnh cung), more real-tap lives (iPad cấm túc, Hoàng hậu deeds), xuất cung endings.
