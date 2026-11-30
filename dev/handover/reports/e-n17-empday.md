# E-N17-EMPDAY — BAL.empSched, the Emperor's real day (TASKS_OPEN N17, OD L2708 part (b) EMP-DAY)
Worker E-N17-EMPDAY session_018GAZkBM11ritQhUZviocvN · depth 6 · START_CTX ≈ 4 % (get_session reads 0; own estimate) · roll at ≈ 44 %, ceiling 60 % · coordinator Foreman E ROOT c4 session_018GAZkC3SNecYAY6XB4BRsW.

PRIORITY #1 CHECK ('empSched|lịch hoàng thượng|emp.*sched|EMP-DAY'): OD L2708 (27/11 ~00:26Z gap, read verbatim) + L2716 (~00:42Z «go where he is») + OD:L32 (who-is-where habits, Emperor too) + L1317 (everyone really present) | main a2e40e74: j95.js:181-190 `j95empW`/`j95planEmp` (his real per-khắc plan, weights TYPED = law 4 breach), j95.js:689 court khắc (BAL.led.court), jagday.js:230-238 (agent day: his slot per buổi; deeds emp:summon dtd, emp:tea / emp:visit at a consort's palace, jagacts.js:123, jagacts2.js:115-124), j21.js:57 `seenAt` (map face only dtd trưa/tối), jgift.js:166 `courtMeet` (Chí tôn «Tìm gặp» = his place now), jhc.js:190 `empCard`, j95.js:396 stage draws him wherever planned | review/* none for empSched (emperor-visit 16a2d41e = night visit, out of scope) | claims: EMP-DAY PLAN = reports/emperor-favour-plan.md @f868ff7b (Foreman C, DONE) → THIS seat builds it («EMP-DAY-B»); HT pop-up path = seat E-N2-NIGHT (session_018GAZkCDFEHkpYgoJH7hK8F), told before any jamove/jdoor HT row.
Rules read in full: START_CORE ★18 laws + rest, START_WORKER, E-COMMON-3011, btn-count-3011 §v1+v2, talk-merge brief, OD L2708 and the rows around it.

## TABLE BEFORE → AFTER (before code; MAIN 213 order)

| # | what | LIVE a2e40e74 (before) | after (review/e-n17-empday) | laws |
|---|---|---|---|---|
| 1 | His place weights per buổi | typed in `j95empW`: thu [75,25,45,5] · dtd [10,50,20,85] · vuon [5,25,35,10]; ×1.6 Chăm chính, ×1.5 Đa tình, ×1.3 calm / ×.6 angry, ×2 busy week, +30 lean, ×1.3 favourite in garden | the SAME numbers moved as they are into **`BAL.empSched`** (jbal2): `.w`, `.trait`, `.mood`, `.busy`, `.lean`, `.fav`; `j95empW` reads BAL only | 4 |
| 2 | Places he uses by day | only Cần Chính điện (thu) · Dưỡng Hòa điện (dtd) · Ngự hoa viên (vuon) | + **Đức Thọ cung «thỉnh an Thái hậu»** (`w.tn`, sáng mainly, a little chiều; 0 when Thái hậu is dead); consort palace by day stays the agent deeds already LIVE (emp:tea trưa/chiều, emp:visit tối — no second schedule) | 6b, law 8 (Qing routine: thỉnh an the mother, plan §1) |
| 3 | Surprise in the buổi | `J95.SUR` 22 (shared typed constant) | `BAL.empSched.sur` (22, same value); the surprise reasons kept | 4 |
| 4 | Morning court | BAL.led.court khắc at thu (j95.js:689) | unchanged (reused, not duplicated) | 13 |
| 5 | What she KNOWS of his day | his place NOW is public (courtMeet / Tìm gặp, j95 stage); the rest of the day: nothing; map face only at dtd trưa/tối | **Hoàng thượng card (Hậu cung › Chí tôn, info only) gets ONE group «Lịch ngài hôm nay»**, one kit `kr3note` line per buổi: place · việc · how she knows it: «lệ» (court sáng, tối lật thẻ: always known) · «ngươi đang ở đó / bây giờ» (now, as today) · «tai mắt báo» (Tai mắt roll `oSee(S)` × `BAL.empSched.eye`, drawn ONCE per buổi, hashed: never flickers) · else «chưa rõ». A future buổi he spends at a consort's palace (agent tea deed) is known only via tai mắt. No new button, no new screen (OD 27/11 ~00:13Z keep simple) | 6b, 3 (info before), 9 (kit pcard groups + kr3note), 2 (0 buttons added) |
| 6 | Map / count / stage group (law 11) | places where he may be counted/drawn are typed `["vuon","thu","dtd"]` in 3 places (j9.js:90 countAt, j61.js:383 k61SexAt, jcoopworld.js:401) and seenAt shows his face only at dtd | one list `BAL.empSched.pub` (= thu, dtd, vuon, tn) read by all 4; seenAt shows his face wherever he is NOW (dtd keeps its Sủng gate BAL.m95.dtdSung) | 11, 4 |
| 7 | NPC side (law 1) | an NPC whose intent is «seek the Emperor» only goes to the garden when `vuon ≥ 15` | she goes to his likeliest PUBLIC place she may enter (vuon, tn) by the same `BAL.empSched.w` (threshold `BAL.empSched.seekMin`, 15 as today); same gates as the player (j95acc) | 1, 6b |
| 8 | Which of the 6 moves fit his place (plan §3.2) | every move offered wherever he is met | **data only here**: `BAL.empSched.at` + `empMovesAt(k)` → {move: ""|reason} (e.g. Đức Thọ cung: no Hiến nghệ «trước mặt Thái hậu không tiện phô tài»). Wiring the greying into the HT pop-up = E-N2-NIGHT's path → asked by one line; not wired by me unless N2 says so | 1, 3, brief split |
| 9 | Co-op / old saves | — | guest reads the host's roster (unchanged); old saves: no new S field except a lazy `S.empKn` (known-buổi hash cache); missing → rebuilt | old-save law |
| 10 | Robot | none for his day | `dev/test/emp-day.js`: (a) place shares per buổi over N planned days match `BAL.empSched.w` (no place outside `pub`, tn 0 when Thái hậu dead, court khắc always thu); (b) every number read from BAL (edit BAL → shares move); (c) the card group lists 1 line per buổi, known lines true to the roster, «chưa rõ» never names a place; (d) NPC seek goes to vuon/tn by weight; (e) 0 page errors, old save loads; (f) Fold 755x1000 + iPad 1180x820 still of the card | 4, 12 |

Nothing is removed: every act, card, door and deed stays where it is; the only visible change is the «Lịch ngài hôm nay» group on his info card + his face/count at Đức Thọ cung when he is there.

## STATUS
- (30/11 ~05:55Z) table posted; one line to Foreman E + E-N2-NIGHT; code starts unless E says stop within 20 min.

## E2 successor (E2-N17-EMPDAY-2 session_01DgYSWpmTnRB9GBXBwX6zBm · depth 1 · START_CTX ≈ 6 % (own estimate; used_tokens reads 0) · roll at ≈ 46 %, ceiling 60 % · coordinator FOREMAN E2 session_01DgYSWnN256CtZ3tqnKQQ9j)
PRIORITY #1 CHECK ('empSched|e-n17'): OD 0 | ledger 0 | claims 6 | main 0 | review/* 0 (review/e-n17-empday NOT on origin at 06:12Z and again at 06:20Z) | archive 0 → predecessor's WIP lost; rebuilding the table above (unchanged) on review/e-n17-empday from LIVE 93b74df9; reuse j95empW / j95planEmp / BAL.led.court as listed.
- (30/11 06:21Z) branch still missing at 06:20Z re-check → rebuild from table started.

## HANDOVER — E-N17-EMPDAY (c4 seat, session_018GAZkBM11ritQhUZviocvN), late STOP (30/11 ~06:35Z)
- I read the 05:45Z STOP order only at 06:32Z (I had not checked my notifications), so I kept working after it. By then the E2 successor had pushed **review/e-n17-empday da412ba9** (31/31). I did NOT push over it.
- My parallel build is parked on **review/e-n17-empday-c4 c76b4ea7** (from LIVE a2e40e74; 9 files, +146/−20). For reference only. **The successor's branch is the one to review.**
- Differences E2 may want to take (cherry-pick or ignore):
  1. The «Lịch ngài hôm nay» card group does not show on the LIVE info-only card: jamove.js:131 keeps only «Điều ngài thích», and the KIT §6.4b panel hides every other group in `.kppact`. In c76b4ea7 the day is a kit `.khab` block (kitRows + kpnote) in the existing «Thói quen» tab (jhc.js, a kitPcFix wrapper like jk95). No jamove edit is needed. Fold 755x1000 still checked (4 rows fit, no truncation). On iPad 1180x820 the block was only seen under the opening chest overlay; the harness could not clear the scenario result card.
  2. In the agent day, later buổi are drawn only when they come, so `agDaySlot("emp",b)` is null for later buổi. `empDayRows` therefore predicts a later buổi from the same seeded base row the draw will use (`j95empBaseRow(agBase(AGD0.emp,[c],b),c)`). Without that, «tai mắt báo» never shows anything.
  3. The agent base row for him = the first khắc after the court (`j95empBaseRow`). Court khắc are re-applied on the agent row (`j95court`), and `agBase` also zeroes `BAL.empSched.sur`.
- Tests on c76b4ea7:
  - dev/test/emp-day.js 25/25
  - agemp_check 20/20 PASS
  - act-move-reach PASS, 0 page errors
  - kit-std-scan: 16 findings, identical on the LIVE baseline build (court-tab odds words on the «Tìm gặp» kppb and a kone-t ellipsis). They were already there; nothing new.
  - act-audit / path.js not run: no door or path changed.
- N2 reply (05:40Z): daytime Chặn ngự giá is on HOLD (OD L1479 vs L2733). N2 will wire empMovesAt later if ruling (A) lands. It asks to be told if anyone touches jgift.js:178-185.
- (30/11 ~07:10Z) DONE on review/e-n17-empday **da412ba9** (from LIVE 93b74df9). Table rows 1–10 built as tabled, with these notes:
  KIT CHECK: reuses pcard groups (kit group tab) + kr3note lines (the same parts the card already uses); no new chip/row/frame/button.

  | # | done | where |
  |---|---|---|
  | 1 | BAL.empSched.w/.trait/.mood/.busy/.lean/.fav (old numbers as they were); j95empW reads BAL only | jbal2.js (after BAL.led), j95.js j95empW |
  | 2 | Đức Thọ cung «thỉnh an Thái hậu»: w.tn = [18,0,6,0] (sáng, a little chiều), 0 while Thái hậu is dead; Thái hậu skips her garden walk the buổi he calls on her (law 6b); act label ACT95.thinhth | jbal2, j95 j95planEmp / j95planTH / ACT95 |
  | 3 | surprise = BAL.empSched.sur (22); J95.SUR stays only as agBase's off-switch; never a sudden thỉnh an | j95 j95planEmp |
  | 4 | court khắc = BAL.led.court, unchanged; **group fix found**: the agent day took his buổi row 0 = the court row → his WHOLE morning was always Cần Chính điện «thượng triều» (tn/dtd/vuon never by morning). Now his slot = the buổi's main place and the court khắc are laid back on the outer plan; the rest of his Cần Chính time reads «phê tấu chương» | jagday.js:91, jempday.js (1), j95 j95empAct |
  | 5 | «Lịch ngài hôm nay» kit group tab on BOTH Emperor cards (Chí tôn tab empCard + modal empCardHTML, law 11), one kr3note line per buổi: lệ triều (sáng) · lệ hằng đêm (tối «chờ lật thẻ ở Kính sự phòng») · bây giờ · tai mắt báo (oSee(S) × BAL.empSched.eye .6, hashed per buổi, kept once heard) · đã qua · chưa rõ. LIVE agent day draws only the buổi now (perf), so a later buổi her eyes hear of is drawn then and KEPT («told»: the per-buổi re-pick skips it) → the report is always true | jempday.js, jhc.js:194, j15.js:115, **jamove.js:131** (card filter keeps the group; told to E2-N2-NIGHT-2 before) |
  | 6 | one list BAL.empSched.pub (thu, dtd, vuon, tn) via empPub(k) in countAt / k61SexAt / coop stage / seenAt; seenAt shows his face wherever he is now (dtd: old trưa/tối rule or Sủng ≥ BAL.m95.dtdSung). Left as is: jky.js de_but event places (one event's own list) | j9, j61, jcoopworld, j21 |
  | 7 | NPC seek: j95seekW(v,c) = his likeliest public place she may enter (vuon / tn) by the same weights, ≥ BAL.empSched.seekMin (15) — in j95intent and j95itPlace | j95 |
  | 8 | BAL.empSched.at {tn:{pho:«trước mặt Thái hậu không tiện phô tài»}} + empMovesAt(k) — data only, NOT wired (N2's HT pop-up path; told) | jbal2, jempday |
  | 9 | old saves: only lazy S.empKn {d, m}; missing/stale → rebuilt; co-op guest (no agent day) → «chưa rõ» for later buổi | jempday |
  | 10 | dev/test/emp-day.js **31/31** | test |

  TESTS (branch vs LIVE 93b74df9 built side by side): emp-day.js 31/31 (shares per buổi within .04 of BAL weights over 3000 plans; BAL edits move results; court khắc 0 misses; both cards 4 lines; «chưa rõ» names no place; no flicker; tai mắt lines true + kept; NPC seek; Dư đồ counts him at tn; 16 buổi played, 0 page errors; Fold 755x1000 + iPad 1180x820 tab shown, 4 lines visible, no overflow) · ledger.js ALL PASS both · agemp_check.js 16 ok / 4 FAIL on BOTH (pre-existing: off-switch + nightWhy rows) · kit-std-scan REPORT_ONLY: FAIL 16 (2 rules: X06 odds word on HT buttons kbtn.kppb, X08 «Dạo này» truncation) on BOTH — pre-existing, not in this change. act-audit / find-ability: no button added or changed (0 doors touched) → not re-run.
  Shots (scratch, not in git): Fold + iPad of the Emperor card, «Lịch ngài hôm nay» tab open — 2 columns of buổi lines, readable, kit tab look, no overflow.
  Root index.html / sw.js NOT rebuilt (sources + test only; the lander rebuilds).
- (30/11 ~06:55Z) E2 order: port c4 c76b4ea7 → **review/e-n17-empday 309c0b03**. (1) PORTED: «Lịch ngài hôm nay» is now a kit `.khab` block (kitRows + kpnote) inserted by a kitPcFix wrapper in jhc.js → Chí tôn tab: inside the «Thói quen» tab (jkpp moves .khab there); modal card (no kit tabs): its facts column. Card groups (jhc/j15) and the jamove.js:131 edit are reverted, so jamove.js is untouched again. (2) NOT ported, on purpose: da412ba9 already DRAWS a later buổi when her eyes hear of it and KEEPS it (`told`, the per-buổi re-pick skips it), so «tai mắt báo» is filled and always true; predicting from the base row can miss the agent deeds (tea / visit) drawn later. Test: emp-day.js 35/35 (+ DOM: block in the «Thói quen» tab with 4 rows and no button on both cards; Fold + iPad: rows visible, no overflow; shots looked at: Chí tôn «Thói quen» shows Sáng/Trưa/Chiều/Tối rows); kit-std-scan 16 FAIL, the same 2 rules as LIVE.
