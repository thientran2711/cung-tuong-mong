# E2-EV-TIER7 — law 2 content family: event cards with 4–7 buttons → ≤3 Nhẹ·Vừa·Nặng

worker of FOREMAN E2 c2 session_01DgYSWkxEpTVy9PNXxGbd75 · session_01DgYSWma84mkNRwuwydMu3H · depth 3 · START_CTX ~3 % (estimate)
PRIORITY #1 CHECK: OD law 2 (START_CORE ★2, 27/11 ~00:46Z, 30/11 ~01:34Z/01:41Z, NO MULTI-STEP 30/11 ~08:05Z) + L2897 (outcome variants kept, game auto-picks best for her, NPC best for them) | main 6d7126ea: jstory.js twin6/twinsLast/twinNpc (BAL.twin.on, «…, không dùng bạc»), j70.js PEND.j70start, jstory opts67 ALT67 alts + pledge67 | review/*: E-TIER-B14 (already in LIVE: composed stances = 3 NHẸ·VỪA·NẶNG, not redone) | claims: MAIN 216 12:40Z order → E2.
KIT CHECK: no kit part added or changed (data / engine only; the kit option rows show fewer rows).

## BEFORE (scan on LIVE 6d7126ea; scratch scripts scan1.js static seeds + p2.js/p4.js in-page ARC67/RDC)
ROOT CAUSE: every composed family already has ≤3 stances (E-TIER-B14). The 4th–7th buttons are the bạc TWIN «…, không dùng bạc» (jstory twin6 → twinsLast puts a 2nd button for EVERY bạc way after the 3 tiers) = 2 buttons in ONE tier (breaks law 2 «never 2–3 buttons inside one tier»). Main roads also add hand alternates ALT67 + the «nhận lời, lo liệu» pledge button; 98 hồi have 4–6 real ways.

| family | cards | ≤3 btn | >3 btn | how the >3 is made | samples |
|---|---|---|---|---|---|
| j68c comps (j68sd) | 460 | 170 | 290 (4: 246 · 5: 44) | 3 stances + 1–2 bạc twins | j68c-day-001 (3+1), j68c-serv-034 |
| j7c (j7sd) | 81 | 0 | 81 (4: 51 · 5: 30) | 3 stances + 1–2 twins | j7-021 (3+1), j7-061 |
| j71c fest comps (j71sd) | 80 | 30 | 50 (4: 42 · 5: 8) | 3 + twins | fc-newyear-c02 |
| jworldc (jwsd) | 91 | 44 | 47 (4: 42 · 5: 5) | 3 + twins | wc-away-001 |
| j70 «Bày mưu» card (PEND.j70start, every OWN70 act × target) | 1 builder | – | all with a bạc route: 4–7 | 3 ladder routes + ≤3 twins + «Thôi» | j70c-* (7) |
| rd main-road hồi (ARC67 + composed RDC parts) | 4896 beats | 2484 | 2412 (4: 1986 · 5: 384 · 6: 38 · 7: 2 · 8: 2) | raw ways + ALT67 hand alts / twins (+ pledge when poor); 98 hồi have 4–6 RAW ways | rd:ch_co#6, rd:thd_tro#5, tt_mat_11#t1 (5 raw), bd_san_10#x1 (5 raw), RDC 627 parts 3 ways + 0–3 twins |
| j72 / nr / ky | – | all | 0 | (ev-speech-r2: fit) | – |

## PLAN (one rule, whole family — law 11)
1. FOLD THE TWIN INTO ITS WAY (engine, jstory twin6 / opts67 alts / j70start): ONE button per way. The bạc way and its no-bạc twin (or hand alternate ALT67) are the SAME tier's two real cost variants; the card shows the one she can pay NOW — Bạc if she has it, else the twin «…, không dùng bạc» with its Sức (exactly what twinNpc already does for every NPC, law 1). Face = that variant's Tốn/Được/Mất (law 3, nothing hidden); the button never reads «thiếu bạc» dead. Pledge «nhận lời, lo liệu» stays only where the hồi has room (<3 buttons).
2. CONTENT: the 98 hồi with 4–6 raw ways → merge to ≤3 by cost+result (look-alikes of the same result kind merge; the merged way's outcome kept as a variant — L2897).
3. j70 «Thôi»: cut where the kit choice frame has its own ✕ (law 3: no-effect button), else kept — checked at runtime.

## FOREMAN E2 RULING (c2, 30/11 ~14:50Z) — twin fold STOPPED
Law 2 end «the player picks by what she can pay / is willing to lose; a bạc road always has another road of matching tier» → her twin stays a real choice. The twin fold (06e792c6) was REVERTED (1e55a11b). Twins stay a 2nd button «…, không dùng bạc» until the kit plaque can switch Bạc ↔ Sức on ONE button:
**KIT REQUEST pay-with switch on kitPick plaque (bạc twin, law 2)** — filed at END of dev/handover/FOREMAN_B_STATUS.md (ec9d8a95, keeper B-KIT-ROWS-5). When KIT READY: the fold is one small change (jstory twin6 / opts67 alt67 / j70start / jky give the plaque option.tw instead of a 2nd option); the reverted commit 06e792c6 + its test rewrite (bac-twin-scan rich/poor) is the starting point. NPC twinNpc auto-pick unchanged (law 1).

## WHAT SHIPS (review/e2-ev-tier7 from LIVE 6d7126ea)
1. **rd hồi law-2 guard** (dev/build/jstory.js `mg67`, wraps opts67 before the twins): a hồi that shows MORE than 3 of its own ways (79 hand-written road hồi have 4–6 distinct ways: cnv 26 · pt 21 · ch 9 · bd 6 · thd 5 · dtq 3 · tt 2 · td 2 · ke14 2 · cn 1 · nc 1 · tm96c 1) shows 3 buttons. The most alike ways join (same ending +3, same stance flag +2, shared Được / Tốn kinds +1 each; ties: nearer in the hồi), until 3 are left. Each joined group = ONE button = the variant best for her when the hồi is first shown (every Tốn payable → a road to a «win» ending → best odds → lighter Tốn → a random one of equals), kept on the thread `A.mg[beat]` = {sig, k, g} so the face, the tap (res67 re-reads opts67) and a reload read the same way; the other variants stay real (another life / another moment). Indices = the shown list (stable, checked). BAL.mg67.max = 3 (law 4). No data file edited, no way deleted (L2897).
2. **j70 «Bày mưu» card** (dev/build/j70.js PEND.j70start): «<act> ngay» + 3 ladder routes = 4 non-twin buttons → «ngay» (NHẸ: no prep, most easily caught) · VỪA = the ladder's two lighter routes as ONE button (the one she can pay, else the lighter; the other stays a route of the method) · NẶNG route. «Thôi» is already the kit ✕ (KIT 32.10 kitCancelIx), not a button.
3. j68c / j7c / j71c / jworldc / ky: NO non-twin excess (3 stances each since E-TIER-B14) → unchanged.

## AFTER (build e5d8e332; scratch p9.js / bac-twin-scan / j70-tier / shots.js)
| family | BEFORE >3 (own ways) | AFTER >3 (own ways) | with twins (waits kit) |
|---|---|---|---|
| j68c 460 | 0 (3 stances) | 0 | 290 cards 4–5 «twin, waits kit» |
| j7c 81 | 0 | 0 | 81 «twin, waits kit» |
| j71c 80 | 0 | 0 | 50 «twin, waits kit» |
| jworldc 91 | 0 | 0 | 47 «twin, waits kit» |
| j70 Bày mưu (11 acts) | all: ngay + 3 routes = 4 | 0 (≤3: j70-tier C) | + ≤2 twins «waits kit» |
| rd hồi 4896 (test life) | 79 hồi 4–6 distinct (static); 19 visible in the scan life | 0 (own ways: 3 → 4436, 2 → 458, 1 → 2) | 4 → 1937 · 5 → 357 · 6 → 27 «twin, waits kit» |
| ky | 0 | 0 | twins «waits kit» |
Merge check: 19 merged groups in the scan life; 3 groups hide a variant with a different ending when the «win» variant's Tốn is not payable then (ch_co_6#x1, ch_co_8#x1, ch_benh_7#x1) — the win way shows whenever she can pay it. Rebuild of every hồi twice = same buttons (0 unstable).

## SHOTS (scratch, not committed; Fold 755x1000 + iPad 1180x820 @2, Bạc 0, taken on the twin-fold build before the revert: rows = the same kit plaques)
j68c-day-001 · j7-021 · fc-newyear-c02 · j70 Bày mưu · rd tt_co_11#x1 (merged hồi): 3 kit option plaques each, inside the box, ✕ on the Bày mưu frame; nothing cut. Fold j68c-day-001 cast failed once (random roster; iPad shot fine).
FINDING (pre-existing, not changed): j70 «Hạ độc ngay» costs Bạc 20 (ACT cost) with no twin and shows while she has 0 Bạc; its Tốn (Đức 10 + Bạc 20) is above the VỪA route's «không» — law 2 «cost rises by tier» on the ngay button → FOR FOREMAN E2.

## TESTS (branch vs LIVE 6d7126ea, same box)
| test | branch | LIVE |
|---|---|---|
| bac-twin-scan / MUT=twinoff | ALL PASS / 6 FAIL (mutant must fail) | – |
| j7c-play · j68c-play · j71c-play · wc-play | ALL PASS ×4 | – |
| j70-tier / MUT=all | ALL PASS (130 routes, 11 acts) / FAIL (mutant) | – |
| rdc-play | ALL PASS (59) | – |
| road-end | 51/51 | 51/51 |
| road-saves | 5/7 | 5/7 (same 2 random-road FAILs) |
| tier-b13-b3 · hadoc-loop · story-deadline · chap-label | PASS | – |
| ag-paywin | 3 FAIL | 3 FAIL (same) |
| tier-b13-oldsave / tier-b14-oldsave (old = LIVE) | 2 / 91 FAIL | 2 / 91 FAIL (same: the tests expect a pre-B13/B14 old build) |
| rdc-oldsave (old = LIVE) | 1–2 FAIL (random slot) | 1–2 FAIL (random slot) |
| kyngo-oldsave | ALL PASS (12 saves) | – |
| act-audit dau,cao Fold 755x1000@2 | done errs=0 · blind-before 0 · plaques 0 · KOPTS reads 1305 | done errs=0 · blind-before 0 · plaques 0 · KOPTS reads 2084 (fewer reads = fewer buttons per card) |
| quickcheck HEAD e5d8e332 (run 3, full; runs 1–2 cut by my 25-min cap) | FAIL: core gate LOOK-FAMILY 1 (iPad «Tâm trạng · Ngươi» covered by a «Tiền truyện» scene) + perf buổi 3450/1796 (median of 3; new runs 3450,1516,4743) · old save ok · other core gates PASS | – |
| look-family-scan ×3 each (pre-existing flake check) | PASS, FAIL 1, PASS (fail = «Tiền truyện» scene over the «Tâm trạng» panel) | FAIL 1, PASS, FAIL 2 (same «Tâm trạng · Ngươi» fail) ⇒ pre-existing, not this change |
| quickcheck.js perf --runs 7 (new/live medians) | render 276/266 · tab 596/551 · buổi 1818/1834 (buổi gate clears) · tasks>200ms 39/34 · old save ok | FAIL longTaskMaxMs 3433 vs 2071 (limit 3314): per run new 3704,1876,3639,3233,3306,3559,2084 · live 6524,2010,1588,2117,3064,2132,1846; in run 3 this gate PASSED (new 3905,1749,3286 vs live 2899,3110,…). 19 selection rerolls (random lives) ⇒ reviewer please re-run; mg67 does work only on the 19 hồi with >3 ways (cached per beat) |
