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
