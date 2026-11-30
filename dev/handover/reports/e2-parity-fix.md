# E2-PARITY-FIX — law-1 side patch on LE-1 bundle 2 (Foreman E2 c4) — worker report
Seat: E2-PREG-TAPS session_01DgYSWpGM4pcfs1xT8mGBrL (opus), side patch. Branch review/e2-parity-fix = review/le1-bundle-2 34120ace + 9281bfb7.
PRIORITY #1 CHECK: law 1 OD:L33/L1534 + law 4 one core | bundle review/le1-bundle-2 34120ace (LE-1 full role-parity list 30/11 21:19Z) | cause (A) e-n3-thai bfccc456 jgthai NPC provider `if(!v.hidden)`; (B) e2-conc-up4 7e8775aa BAL.harem.cap 20→8 + j27 roomFor, jagmaid srvRise wrapper refuses her rise at the cap | claims none.

## Fix
- (A) dev/build/jgthai.js NPC consort provider «gthai»: `!v.hidden` gate dropped → a hidden-pregnant NPC gets cx3:gt2 «Canh giữ long thai» / cx3:gt3 «Xin che chở long thai», as her gtActs (same p3O / p3Run, same BAL).
- (A2) dev/tools/role-parity-scan.js KEYLAB: her tier labels «Cầu tự · nhẹ» / «Cầu con · nặng» (e-n3-thai cauActs renamed «Cầu tự ở Phụng Tiên điện») → the NPC `pray` key (TW pray; Cầu con = pray + cx2:fert, both held by the NPC). Scan map only — the NPC already has both ways.
- (B) dev/build/jagmaid.js amRise: `if(!roomFor("consort")) return amFav(m,o,via)` — the NPC maid obeys the SAME consort cap as her srvRise (jagmaid srvRise wrapper: no seat → stays a maid, favoured, line «hậu cung không còn chỗ phong»). Every game caller already checked roomFor; the gate inside amRise makes it one core. Cap number untouched (MAIN 218 open call).
- (B2) TEST world only: role-parity-scan.js promotion probe and role-parity.test.js riseCore block raise BAL.harem.cap to liveRivals+2 around each rise and restore it (`capUp()`); no game seat is invented.

## Role-parity leg (my seeded full scan, fresh = not in role-parity-open.json; dev/index.html built from each tree)
| Rows | Before 34120ace | After 9281bfb7 |
|---|---|---|
| cx3:gt2 / cx3:gt3 P-ONLY (t1–t7, hh) | 16 | 0 |
| label «Cầu tự · nhẹ» / «Cầu con · nặng» P-ONLY (t1–t7, hh) | 16 | 0 |
| «up» (risen maid) fresh rows | 369 | 9 (see below) |
| promo: player srvRise → Đáp ứng | FAIL (refused at cap) | ok, onlyRisen 0 / onlyBorn 0 |
| promo: NPC amRise | ok | ok |
| rows newly opened by the fix | — | 0 |
| page errors | 0 | 0 |
Other fresh rows (same before and after, not touched): staff rows «Thêm người hầu», «Nội vụ phủ: thêm người hầu», «Răn dạy», «Trả về Nội vụ phủ», «Xin ghi công», «Điều đi việc ngoài» P-ONLY, cx3:hire N-ONLY, hh:reward P-ONLY, maid harm:accuse, hh:judge, hh «Thăng phẩm», «Định tội theo chứng cứ», know:hear — LE-1's LIVE comparison lists only hh «Thăng phẩm» / hh know:hear among these as NEW vs LIVE (staff-cap era, «may be world draw»); not pregnancy/promotion, left to LE-1 / Foreman.

## role-parity.test.js on 9281bfb7 (Fold 755x1000 seeded)
- PASS: riseCore same Sủng / Danh / Bạc / old-master (was FAIL ×2: her rise refused at the cap), player srvRise → Đáp ứng with EXACTLY the born act set (was FAIL), NPC amRise → Đáp ứng, families, page errors 0.
- Still FAIL (not this patch, same before): «no NEW gap» = the staff-era rows above (+ their «up» mirrors up:cx3:staffUp, up:hh:reward) and «NPC promoted maid onlyRisen ["drop"]» / up:N-ONLY:drop (present before the fix too). Note printed: open-list rows now closed → trim role-parity-open.json: up:P-ONLY:cx3:hire, maid:N-ONLY:maid:accuse (LE-1 / lander trims; I did not edit the baseline).
- The 9 remaining fresh «up» rows = mirrors of the staff rows each t-rank already shows + drop → the ~215 «up» cap rows are 0.
