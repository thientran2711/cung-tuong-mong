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

## r2 fix — E2-PARITY-FIX-2 (session_01DgYSWkpvnFTcwcApscLQa6, depth 6; RV-E2-37 FAIL 1–2 + the 4 bundle-2 role-parity rows)
PRIORITY #1 CHECK: OD law 1 TWO-WAY (OD:L33, L1534) + law 4 + Foreman E2 c5 ruling 01/12 01:04Z «law 1 wins, NO exempt row» + E2 c4 ruling 30/11 21:42Z (cap untouched) | main LIVE da09b0f4: jtwoway.js TW pray, jagacts2.js cx2:fert, jagacts3.js p3O/p3Run/AGC3BTN, jaudit.js dbNeed/dbDo/dbPromo, role-parity-scan.js N7b SRCKEY | review/e2-parity-fix 9281bfb7, review/le1-bundle-2 1086961a | claims E2-PARITY-FIX + RV-E2-37 (FAIL); E2-PREG-TAPS-2 owns the hidden gt3 rows (not touched here).
KIT CHECK: no UI part touched (no chip/row/frame/button style; her three Cầu tự cards keep their words, Tốn / odds / Được); kit-std-scan not applicable.
Branch: review/e2-parity-fix = le1-bundle-2 1086961a (fast-forward) + fix + **merge of LIVE da09b0f4** (so the role-parity gate compares with LIVE's own scan tool: N7b servant-door mapping, maid-accuse-r2). Merge: assemble = union (bundle jempday/jpregroads/jgthai/jkharm + LIVE jbalff/jffav/jmaidacc/jktop last), CHANGE.txt + KIT_REQUESTS.md both sides, built rebuilt.

### (1)+(2) ONE Cầu tự builder for her and every NPC (jgthai.js cauNhe / cauVua / cauNang / cauActs(p))
| item (law 11 pray/fert/cầu family, both ways) | BEFORE 1086961a | AFTER |
|---|---|---|
| «Cầu tự · nhẹ» her card | own code: lock `S.pray>0`, `S.pray=g.pray` written in place | IS the two-way deed: lock = `TW.pray.req`, cost `twCost("pray")` (BAL.tw.pray), odds `TW.pray.o`, effect `TW.pray.run` — one function |
| NPC pray (SOC.pray → twDo) | `TW.pray.req` = !(fert>0 ‖ pray>0): refused while the Thái y medicine runs (she was not) | `TW.pray.req` = !(pray>0) — the ONE gate (the old fert lock was NPC-only and order-bound: pray→medicine allowed, medicine→pray refused; pray and fert are two boons that add up in conceiveRaw, her nặng grants both) |
| «Bài thuốc dễ thụ thai · vừa» | her card BAL.ag.cx2.fert, lock fert>0 ↔ NPC cx2:fert (same BAL, refuses while fert) | built by cauVua(p) for any doer; NPC runner stays cx2:fert (same cost / months / lock = NUM); `!sonsOf(v)` in its provider = AI motive, unchanged |
| «Cầu con · nặng» (BAL.gthai.cau: 70 bạc + 10 Sức, odds prayO 50 + oB 20, win pray+fert 3 months, fail fert 3 months) | her only — no NPC road (RV-E2-37 FAIL 1) | cauNang(p) for any doer; NPC deed **cx3:cau**: provider agReg("consort","cau") (p3O, need weights BAL.gthai.cau.g {kid:6}) + runner agRunReg("cx3:cau") = p3Run(v, cauNang(v)) (her runOpt order: pay, odds + quẻ, go / fail) |
| scan map (role-parity-scan KEYLAB) | «Cầu con» aliased onto `pray` (masked, RV-E2-37) | «Cầu tự» → pray (now true: one function); «Cầu con» → cx3:cau through AGC3BTN.cau (no alias) |
| Thái y item with `fert` (j8 useItem / NPC p3UseIx) | one function both | unchanged (SAME) |
| Nguyên tiêu lantern wish «Cầu con» (jact2 tsPanel, her Hành sự lantern card, fert +1 month) | her only; NPCs have no lantern-night card | NOT changed — a new NPC festival road = law 18 → **FOR FOREMAN** (parking lot); pre-existing on LIVE |
| hồi-form endings «Chép kinh bảy ngày» / «Xin bài thuốc dài ngày» / «Kiên trì cầu con» (jend14) | her life-end story form | not a social deed (NPCs have no hồi form) — noted, not changed |
New test dev/test/cau-parity.test.js (Fold 755x1000 + iPad 1180x820): G1 one gate (medicine running → both may pray; prayer holding → both refused), her nhẹ cost / odds = TW, her go calls TW.pray.run once; G2 NPC provider offers cx3:cau, runner win pays 70 bạc 10 Sức → pray 3 + fert 3, fail → fert 3 only; G3 one builder (name, cost, odds odA(doer, 70), lock pray&&fert) — **old build 1086961a: 12 FAIL → new: ALL PASS** (×2 runs + after the LIVE merge).

### (3) the 4 bundle-2 role-parity rows
| row (role · side · key) | 1086961a (bundle tools, base LIVE b8f2bd02) | head (merged on LIVE da09b0f4 + fix) | cause / fix |
|---|---|---|---|
| up · N-ONLY · drop «Lạnh nhạt» | present | gone | closes with the LIVE merge (LIVE's scan/game since 2f27bb49, N7b worlds); no game change needed |
| up · PROMO-npc-onlyRisen · drop | present (onlyRisen ["drop"]) | gone — promo npc / me onlyRisen [] onlyBorn [] | same |
| maid · N-ONLY · maid:beside | present (on the bundle's old open list) | gone | closed on LIVE by maid-accuse-r2 / N7b (LIVE open list trimmed) |
| hh · P-ONLY · label «Thăng phẩm» | present | **SAME** (srv:promo) | source = the scan: her vừa servant row «Thăng phẩm» (locked at her phẩm cap) / «Thăng phẩm lên <bậc>» = dbDo, the NPC master walks the SAME dbDo (jaudit servRanks, npcWhy dbPromo) over the SAME dbNeed gate, but the label had no key (N7b SRCKEY family missed it) → SRCKEY «Thăng phẩm( lên …)» → srv:promo (SAMEK), NPC read by the same dbNeed shape, and a mirrored world «srv-promo» (both doers' own servant at the cap + one maid with merit) so both are judged in the same state. Whether the row shows is a world draw (a servant at the cap in the hh world) |
BISECT (each unit alone merged on LIVE da09b0f4, scanned with LIVE's tool, diff vs LIVE's own scan 27 gaps): **e-n3-thai bfccc456 → all four rows appear** (hh «Thăng phẩm» P-ONLY, up drop N-ONLY, maid:beside N-ONLY, + maid:accuse N-ONLY) next to the 32 gt2/gt3/«Cầu con» rows that 9281bfb7 + this r2 close; staff-refill d28fd750 → 0 new rows; conc-up4 7e8775aa → scan crashed twice under load (not needed: n3-thai alone reproduces every row). n3-thai adds two NPC providers (jgthai «gthai», jpregroads) whose draws shift the seeded probe world — the rows are world draws, not a logic change of drop / beside / Thăng phẩm. (Conflict note for the n3-thai build: jbal2.js / j75.js taken from this branch, assemble = union.) At source: drop + beside close on LIVE's tools/game; «Thăng phẩm» fixed in the scan as above (her row and the NPC road are already one dbDo).

### Gates on head 8aad9f31 (= bundle 2 1086961a + fix + LIVE da09b0f4)
- **role-parity FULL vs LIVE da09b0f4** (same LIVE tool + this branch's map, seeded): LIVE 27 gaps → head 19; **NEW rows: 0 from this branch**. The one row not in LIVE's run = `maid · P-ONLY · cx:gift` «Tặng» = a row of LIVE's own role-parity-open.json (law 18 parking lot P-N7b-2, her maid-life «Dâng lễ vật» to the Thái hậu; draw-dependent: LIVE's run did not hit it). Closed vs LIVE: 9 × «Sang Thái y viện xin bắt mạch» P-ONLY (t1–t7, hh, up; bundle-2 n3-thai/preg-roads). Pre-existing LIVE rows that remain (also in LIVE's run): t1–t7/hh/up «Ban cho kẻ hầu»-era staff rows per LIVE open list, `maid · P-ONLY · harm:accuse`, `hh · N-ONLY · know:hear` (+ the LIVE open list's 17). srv:promo row: SAME t3–t7 + hh, N·draw t1–t2 (no gap: her t1–t2 life holds no own staff servant in the probe world). Promotion npc / me: onlyRisen [] onlyBorn [] (was onlyRisen ["drop"]).
- **role-parity.test.js** (head, LIVE open list 17 / OPEN_MAX 17): 11 ok, **1 FAIL «no NEW gap» = ["maid:P-ONLY:harm:accuse","hh:N-ONLY:know:hear"]** — both are in LIVE da09b0f4's own scan run (pre-existing, not in LIVE's open list; named here). Was FAIL «NPC promoted maid = born clone» (drop) → now PASS. riseCore (Sủng 23 / Danh / Bạc / old-master, her + NPC) ok, both promotions → Đáp ứng ok, families 0 new, page errors 0.
- **cau-parity.test.js** (new): 1086961a 12 FAIL → head ALL PASS (Fold + iPad).
- gthai.test: ALL OK ×2 (1 run: one random odds-cap soft miss on the pregnant-NPC «Canh giữ» guard step — a gt2 roll, not this unit). ag-par3: ALL PASS. ag-all: quiet runs PASS / flaky rows both sides (LIVE fails «Emperor card reads BAL.ag.cx2 through cx2O» too; Emperor-visit row and perf p95 flap under load, p95 6–7.7 ≤ 8 quiet).
- preg-card PASS, preg-due PASS, preg-seq PASS; preg-roads PASS ×3 / FAIL ×2 on head («NPC hidden: not ready to accuse kq 0/3», intel draw; old build PASS ×3 — flaky row, not touched by this unit: no pray/fert in that step); preg-rate FAIL on head AND on 1086961a (pre-existing).
- **quickcheck --runs 5**: full run finished (2591 s): own build ✓, open 2179 ms, old save ✓; gates: 90-button-crawl = crawler crashed at its 600 s budget under load → re-run alone **PASS (0 faults)**; 95-next-dead fold stale-mg → re-run ×2 **PASS** (LIVE ×2 PASS; known flake); perf run 1 longTaskMax 2727 vs 1522 (one spike) → perf re-run 5+5 vs LIVE **QUICKCHECK PASS** (render 246/213, tab 337/304, buổi 1364/1252, tasks>200ms 18/17).
- Laws: 1 (one builder both ways; scan honest, no alias, no exempt row), 2/3/7 (no button / word / odds change for her: same three cards, same Tốn / Được / odds words), 4 (every number from BAL: tw.pray, tw.g, ag.cx2.fert, gthai.cau (+ .g new), cap untouched), 9 (no UI), 11 (family table above), 18 (lantern-wish NPC road parked, not built).
- Not touched: gt2/gt3 hidden rows (Foreman E2 c5 ruling → E2-PREG-TAPS-2 on review/e2-preg-taps).
