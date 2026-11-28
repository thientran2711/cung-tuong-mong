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


## Report 2 (21:55Z, LIVE 51a310e2 → c2ac3711; Foreman B child 6 = session_01N1tNP3KWVWxkbubdLFW6hs)
REAL-TAP lives on LIVE 51a310e2: winter-fold-43 (Fold, seed 43, hook cold + Sức 24 + autumn → winter inside): «Lãnh cung» notice (Bước vào) → inside ~146 buổi through winter, Sức recovered (rest) → «Rời lãnh cung» (Đại xá Vạn thọ) → Tạ ơn → plays on to buổi 300; 0 stuck, 0 page errors, notices fit Fold (looked: m-new-3-40.png, m-new-146-107.png). confhh-ipad-52 (iPad, origin hoa, hooks cấm túc b3 → HH khất bổng/tịch thu/xét xử b40 → giáng b80 → lãnh cung b120): running.
Probe: winter death road (lãnh cung, Sức 22, tháng 10) Fold s31 / iPad s32 150 buổi each: she does not die (rest heals), 0 errors; Sức 12 at home Fold s33: 0 errors.
Repro of the robot «two-tap plaque Chọn no-op» in lãnh cung («Đưa cơm áo», person view of a Phế phi, Fold, real touchscreen taps): plaque tap → lifted with ✓ → ✓ tap → «LUẬT CHƠI · KÉO / Sẵn sàng» opens = WORKS. The robot line is a harness timing miss (✓ appears after the card grows), not a game fault; KK79 told (same family as the «Trò chuyện với cung nữ» line).

### Death-road family scan (law 11; script /home/user/wt/psp-out/scan/death-scan.py + dev/test/kiet-scan.py on LIVE c2ac3711)
HER death calls die()/kcDie(): 44 sites.
| class | n | warned by | play-stopper? |
|---|---|---|---|
| Sức-0 deaths (kiet-scan) | 15 + 1 | «Sắp kiệt sức» card (jsign Q3, kietDue/kietSave) on 15; jcover covKill = D's fix review/d-ps-oan 51f9f3da (not duplicated) | no (after D lands) |
| NPC Sức-0 (j8 dieIf) | 1 | NPC only | n/a |
| option outcomes she picks (j4 «Theo cha mưu đại sự» «hỏng: … ngươi cũng chết», jpoison pgin eat/test card, jroute escape/fake-death, deathSentence after a chosen crime road) | ~17 | the option's own Mất line / j79 risk «chết: …» | no |
| tử tội while pregnant (jpun punDefer → after birth) | 1 | «Hoãn hình phạt» notice names the tier + «sau khi sinh» | no |
| tuẫn táng (j3:241) | 1 | TUANTANG-WARN (jttw) — PARTIAL (corrected 22:00Z): no card while spared chance ≥ warnO 83 (probe Đức 200 → 95, no card, forced fail → lụa trắng) and none when the risk first appears in the death month (emperorDies inside monthTick before ttwMonth) | YES, gap → B-ROW12 r5 FIXER 42andPHC owns the fix (evidence sent) |
| illness nguy kịch (j13:21, jmort:154) | 2 | stage lines «trở nguy kịch», illness-cure landed (rv195) | no (illness seat) |
| childbirth (j8:476, jmort:195/197) | 3 | pregnancy risk (illness/birth seat) | not this seat |
| servant roads j42 / jmline (9) | 9 | servant area = B-PLAYSTOP-ROLES | not this seat |
| kỳ tuyển jkc/jkc2 (7) | 7 | tú nữ area = ROLES | not this seat |
NEW punishment-area death without warning: 0.

PUNISHMENT PLAY-STOPPERS FOUND (cumulative): 0. No code fix → nothing for SSK yet.

## Report 3 + HANDOVER (22:25Z, ROLLOVER: ctx 33 % ≥ START ~3 % + 25 %)
REAL-TAP iPad life confhh-ipad-52 (LIVE 51a310e2, origin hoa, seed 52): cấm túc b3 → HH khất bổng b40 (tịch thu: she had no jewel → no-op, judge: no case → no-op) → giáng Quý nhân b80 → lãnh cung b120 (Bước vào) → «Rời lãnh cung» b218 (Tạ ơn) → plays on to b223+; 0 stuck, 0 dead buttons, 0 page errors.
False alarms closed (NOT game faults, robot harness): (a) «two-tap plaque «Đưa cơm áo» Chọn no-op» Fold+iPad: real touchscreen / mouse repro → ✓ → «LUẬT CHƠI · KÉO» → Bỏ qua → Bạc −20, Đức +4, 1 khắc = works (dev/test/pshunt/comao.js). (b) robot end.png of «Bị ban hoa, xuất cung» shows no end screen: the robot shoots at once after over(); repro (pshunt/banhoa.js) shows «Duyên cung lỡ hẹn» end card + «Chuyển kiếp» on Fold and iPad after 0.5 s. → harness note for the robot owner: end.png should wait for the end card; plaque ✓ timing.
CUMULATIVE: 0 play-stoppers of the punishment area on LIVE 3211955a / 51a310e2 / c2ac3711. 1 real gap found in the death family = tuẫn táng j3:241 (jttw warnO 83 + same-month order) → owned by B-ROW12 r5 FIXER 42andPHC (evidence sent; I changed nothing).
Branch review/b-ps-punish d926ef6a = LIVE c2ac3711 + test-only: robot-rt RT_TEST_PUN hook + dev/test/pshunt/ scratch probes (paths inside point to /home/user/wt/psp; not gates). No game code → nothing to SSK.

### HANDOVER for the successor (opened by the COORDINATOR)
- Not yet covered: (1) natural punishment (no hooks) in a long bold-persona real-tap life (robot-rt bot=bold, origin=hoa avoids the frequent tú nữ «Ban hoa» end at b1); (2) Hoàng hậu «tịch thu» with a real jewel in her inventory (hook hh.js gave none); (3) phạt bổng/cutpay month-end effect on Bạc shown to her; (4) NPC Hoàng hậu deeds in co-op (not touched).
- Method: robot-rt.js with RT_TEST_PUN=<b>:<hook.js>,…, a copied image profile (cp an old profile-*, delete Default/Local Storage + Session Storage, RT_PROFILE_WIPE=0) saves the 1.2 GB first-run download; ≤2 browsers.
- Probe caveats: with images aborted the jdayq queue holds cards (use window.__bot=1); in bot mode answer «Kính sự phòng» (pid nfch) like lib/qdrain.
