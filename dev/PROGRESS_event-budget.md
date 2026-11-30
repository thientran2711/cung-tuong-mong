# PROGRESS event-budget (worker EVENT-BUDGET → EVENT-BUDGET-2 session_018GAZk9G5J6yrTo3sFVpDUo, MAIN CHÍNH 210; reviewer RV-213)
HANDOVER LINE (EVENT-BUDGET-2): START_CTX ~3 % (get_session reads 0; own estimate) → roll at ~28 %, ceiling 60 %.
HANDOVER LINE: START_CTX ~4.5 % (get_session reads 0; own estimate) → roll at ~30 %, ceiling 60 %. Branch review/event-budget (base LIVE main 98d3566b).
Brief: dev/handover/briefs/event-budget.md (handover branch). Owner row OD 30/11 ~01:28Z (verbatim in the brief).

PRIORITY #1 CHECK ('contestWeek'): OD 1 | main 2 | review/* 0 · ('daily cap'): OD 1 | claims 1 | main 3 | review/* 0 → D2 «daily event pacing» = BAL.evc (dev/build/jbalsp.js) + gate dev/build/jevc.js (LIVE since 26/11, review/stat-pace d04561e8). Extend THAT cap; no second budget helper. Also existing: j68 evGate (E68S.day=2 optional cards / day), jspread (buổi spread).

## STEP 1 — MEASURE (BEFORE, LIVE 98d3566b)
Tool: dev/measure/evbudget-measure.js (robot inpage6+inbal, same bots as spread_hist.js; 72 game days = 2 in-game years per life; 1 game day = 1 tuần = the D2 unit)
+ dev/measure/evbudget-table.js. Popup = card that CAME to her (made while the world moved on); her own act results are not counted. Lives that died in selection (0 days) are skipped.

| | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| lives × days | 6 lives, 361 days | 6 lives, 366 days |
| popups / day mean · p95 · max | 5.01 · 9 · 14 | 4.67 · 9 · 14 |
| days with ≥5 popups | 197/361 (55 %) | 184/366 (50 %) |
| contests / day mean · p95 · max | 0.38 · 2 · 3 | 0.34 · 2 · 4 |
| days with ≥2 contest cards | 21 | 19 |
| contest cards per 7 days mean · p95 · max | 2.70 · 7 · 7 | 2.48 · 6 · 7 |
| pageErr | 0 | 0 |

By source (cards per day, Fold / iPad) — only «D2» rows are under the D2 cap; everything else BYPASSES it:
| source | Fold | iPad | under D2? |
|---|---|---|---|
| D2 counted (opt 0.46, visit 0.21, ky 0.05, harm 0.03) | 0.75 | 0.68 | yes |
| news cards «Tin trong cung buổi này / tổng kết tháng / Tin sắc phong…» | 1.07 | 0.97 | NO |
| must cards (pregnancy, edicts, story beats, tagged must) | 0.44 | 0.40 | NO |
| notices (Thỉnh bình an mạch, Thái y bắt mạch…) | 0.32 | 0.24 | NO |
| contest invitations j71i / j71x («Lời mời», must:1) | 0.28 | 0.25 | NO (must) |
| contest / festival day cards j71 fDay7 (kind fest = never refused, q.fest 2) | 0.10 | 0.10 | NO (fest) |
| other choice cards: Bổng lộc tháng (monthly stipend), Lễ tấn phong, festival «Chuyện bên lề», Việc của kẻ hầu, Khảo hạch tấn phong, Tỉnh thân, accw, ilconf, Tiếng thơm/xấu, Danh hiệu, Sứ đoàn, disasters… | 1.42 | 1.33 | NO |
| info cards with no choice (Áo trái mùa, Lời nhận xét, Đồ thất lạc, Xét phẩm cuối tháng, Thu săn, Yến đầy tháng, Cung Chính ti xét xử…) | 0.57 | 0.67 | NO |
| agent «Ngươi bắt gặp» (exempt on purpose, her own move) | 0.05 | 0.04 | exempt |

Why 2–3 contests in one day / in a row: (1) Hội Phượng runs 3 tuần in a row (FEST.phoenix t:[0,1,2]) — a contest card each tuần; (2) on the same day fPlan7 pushes the NEXT festival's invitation and fxInvite7 the feast sign-up (both must:1, never gated); (3) a festival day card is kind fest (never refused, q.fest 2). Worst days: d12/d13 and d48/d49 of a life (month 5–6: Đoan ngọ + Hội Phượng). j34 Tranh ghế (1 round/tuần + «giữa các vòng» card, c.len 1 for seats below Hoàng hậu) can add a 3rd run of consecutive contest days (did not fire in these 12 robot lives).

Bypass list (every source not under the D2 cap): news cards; must-tagged cards; notices; j71i/j71x invitations; j71 festival/contest day (fest); j34 Tranh ghế cards (no evcKind); monthly stipend; Lễ tấn phong; festival side stories; servant cards (Việc của kẻ hầu, Kẻ hầu xin…); ranking/title cards; world disaster cards; info cards.

## PLAN (step 2–3, after MAIN 210 OK on the table)
- Extend BAL.evc (one cap): add kind «ct» (contest: j71i/j71x invitation, j71 contest day card, j34 Tranh ghế round/between) with BAL.evc.q.ct = 1 per day and BAL.evc.ctGap = min tuần between two contest days; a colliding contest card WAITS (never dropped, it is a must card) for the next free day; Hội Phượng's 3 tuần and Tranh ghế rounds spaced by ctGap.
- Bring the bypassing choice / notice / news kinds under the same daily total (BAL.evc.cap) as kind «day» (new BAL keys only).
- Step 3: cards with no clear Được/Mất (info-only) → one Sổ ghi summary line instead of a frame.

## STEP 2–3 — CODE (WIP, not RV READY)
Corrected BEFORE contest rule (= the game's own evcIsCt, table re-run on the same data): contests/day max 3 / 3 · days with ≥2 contest cards 27 / 28 · contest cards per 7 days mean 3.1 / 3.0, max 9 / 9 (Fold / iPad).
Code (one cap, no second helper):
- dev/build/jbalsp.js: BAL.evc gets ct {gap:3}, q.ct 1, day (title regex of the bypassing optional families), sog 1, keep (titles held but never let go), pri + ct/day.
- dev/build/jevc.js, section «EVENT-BUDGET» at the end: evcIsCt / evcCtKey; evcKind → ct / day; evcSeen marks z.ct + S.evcCtD; world stamp (nextBuoi: cards added while the world moves; her own act cards stamped 0 first); paint: (3) Sổ ghi line for a plain world card (no choice, no Được/Mất row, no onClose / must / kit / nl / co-op) and (1) a second different contest on a day waits in EVCW (k ct, never let go); evcRelease replaced (ct first on a day with no contest; keep titles never dropped); plan gate: fPlan7 → fvPick(noC) when the next tuần is within ct.gap of the last / planned contest day (S.evcCtD / S.evcCtP); fDay7 watch-only contest card tagged ctk; Tranh ghế round inside the gap waits a tuần (c.t0++, every candidate alike).
- BUG FIXED on the way: a blanket «every world choice card = day» held the night card «Kính sự phòng» → the day never ended (robot stall). `day` = evOptional cards + BAL.evc.day titles only.
Tests: dev/test/stat-pace.js dev/index.html = PASS (D2 cap unchanged). dev/test/event-budget.js = 15 ok / 5 FAIL. The 5 FAILs are the paint-time checks (contest hold, Sổ ghi line). In this test page, after the life start, showModal never reaches the jevc paint gate (evcPaint 0 calls in 10 showModal calls). This is NOT jverdict (RF depth 0, held false) and NOT jspread (SP13 nb/vo 0). The same checks PASS when run in the SAME evaluate as start() (debug script, all 3 viewports). So it is a test-harness timing issue that is still open: find the outer showModal gate after start (trace with a stack in j3 showModal), then fix the test setup. The robot after-run (real flow) is the real evidence.
After-measure: running at handover (scratchpad after-fold.json / after-ipad.json, same command as BEFORE with GAME=index.html of this branch); successor re-runs if lost:
  GAME=$PWD/index.html VP=755x1000 CAP=1700 node dev/measure/evbudget-measure.js 8 <out>/after-fold.json 72 ; VP=1180x820 SH=4 … after-ipad.json ; node dev/measure/evbudget-table.js <before/after jsons>

## HANDOVER (EVENT-BUDGET → successor; coordinator MAIN 210 opens it)
ctx at handover ~29 % (START ~4.5 % + 25 %). Branch review/event-budget. TODO in order:
1. Re-run the AFTER measure (Fold + iPad) and table it next to BEFORE. Goals: contests/day max 1, no 2 contest days < BAL.evc.ct.gap apart, popups/day down, no stalled lives (the measure records `stuck` per life), pageErr 0.
2. Fix the 5 paint checks in dev/test/event-budget.js (harness timing, see above).
3. Check the Sổ ghi routing family on Fold + iPad screenshots: which world info cards now become log lines (Áo trái mùa, Lời nhận xét, Đồ thất lạc, news digest «Tin trong cung buổi này», notices without onClose). Keep a frame for any card with a Được/Mất row (evcHasGL).
4. Run the quick gates (dev/tools/coregates.sh, quickcheck) and an old-save load.
5. RV READY review/event-budget <sha> → RV-213 session_018GAZkD2XanhxKiKTtMeVtn + MAIN 210, with PRIORITY #1 CHECK line, before/after table, Fold + iPad. No UI part changed (no KIT CHECK needed; the Sổ ghi line uses log()).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## NEW SCOPE for the successor (MAIN 210 orders 30/11 01:56Z–02:03Z; owner OD last rows ~02:05Z «Bỏ bớt các cuộc thi đi. Gì mà quá trời» + ~02:10Z — read them VERBATIM in OD, law 15)
(a) start daily total q.total 3 (BAL); contests q.ct 1/day; never 2 contest cards same day incl. invitation + feast sign-up.
(b) a delayed card never loses its deadline / window: dated must cards (stipend, tấn phong, invitations) keep priority, never dropped; law 6 traceable.
(c) NPCs same calendar (law 1).
(d) after-table same robot Fold+iPad + time-to-Hoàng-hậu ±10 % check + contests/year before→after (target ≤ ~6 incl. Tranh ghế).
(1) contests ONLY at 4 festivals: newyear, phoenix (ONE tuần, not three), thattich, trungthu → list in BAL.evc.ctFest (agreed key with FEST-FAVOR; it reads the complement). Other festivals keep their feast card — FEST-FAVOR (session_018GAZkAURymaqBNsshBxfeE, review/fest-favor, new file jffav.js wrapping fPlan7/fDay7) replaces it with the favour night; leave that hook clean, do not delete their feast card.
(2) ONE card per contest: invitation + feast sign-up merged (Tham dự / Không tham dự with Tốn/Được/Mất).
(3) Tranh ghế stays; its «giữa các vòng» card merged into the round card.
(4) ctGap ≥ 2 tuần (BAL.evc.ct.gap, now 3).
(5) family scan: no road / notice still names a removed contest.
My jevc wrappers already touch fPlan7 / fvPick / fDay7 / contestWeek (ae97fd7c): ping FEST-FAVOR on every push touching these.

## EVENT-BUDGET-2 — NEW SCOPE CODE (0f3ff02e +)
PRIORITY #1 CHECK ('ctFest'): OD 2 (30/11 ~02:05Z, ~02:10Z) | main 0 | review/* fest-favor (plan only, ac86b339: reads the complement of EB's key) | claims FEST-FAVOR session_018GAZkAURymaqBNsshBxfeE.
- BAL (dev/build/jbalsp.js): BAL.evc.ctFest=["newyear","phoenix","thattich","trungthu"], BAL.evc.ctOne=["phoenix"]; ct.gap kept 3 (fits: Hội Phượng m6t0 → Thất tịch m7t0 = 3 tuần → Trung thu m8t1 = 4 → Tết m1t0 = 14).
- jevc «EVENT-BUDGET» (rewritten tail): fvPick forces noC on every non-ctFest festival (their festival card stays; FEST-FAVOR turns it into the favour night through window.evcCtFestOn); Hội Phượng = ONE tuần (FEST.phoenix.t trimmed on every festToday / festAt7 read — the map-hotspots json writes it back later); Tết / Thất tịch: the j3 feast (FX7 Yến tiệc đầu xuân / Thi tài ngày Thất tịch) IS the contest: j71 makes no plan, no 2nd invitation, no day card (window.evcCtFx); a watch-only contest day card (not signed up, no choice) → one Sổ ghi line; S.evcCtD = {w,k} (last contest PLAY day + its key; invitations do not move it); evcCtNear(d,key) = within ct.gap of another contest's day OR of a calendar contest day (ctFest first tuần) → a Tranh ghế round waits a tuần (every contest alike, she in it or not — law 1; its own rounds never block it); Tranh ghế «giữa các vòng» = second step of the round card (evcCont, placed right after the round card, title «Vòng n: … · rồi», one contest key). The paint gate is a named function evcGate (showModal calls it).
- Old plan gate (fPlan7 noC by S.evcCtP) removed: the calendar does it.
- Tests: dev/test/event-budget.js PASS (38 checks: kinds, gate hold + never dropped, Sổ ghi routing, calendar, Tết/Thất tịch single card, gap, between merge) — harness fix = drive evcGate directly (the paint checks no longer depend on the life-start toast holds of the test page). dev/test/stat-pace.js PASS.
- Measure: evbudget-measure.js records rank-reached days (L.rk) + evcCont; evbudget-table.js prints contests/year + rank days, skips evcCont.
- 672f1f71: a contest festival holds its ONE contest every year (fvPick C-only, least seen) → festival contests/year exactly 4 (2 j71 + 2 feasts).

### AFTER TABLE (robot evbudget-measure, 6 lives × 72 days asked; lives that died in selection skipped; BEFORE = LIVE b0bf5c91 build, AFTER = 0f3ff02e build)
| | Fold BEFORE | Fold AFTER | iPad BEFORE | iPad AFTER |
|---|---|---|---|---|
| lives · days | 5 · 290 | 5 · 292 | 4 · 223 | 2 · 145 (small) |
| popups/day mean · p95 · max | 5.85 · 10 · 15 | 4.30 · 8 · 9 | 4.11 · 9 · 15 | 2.39 · 7 · 9 |
| days with 5+ popups | 196/290 | 131/292 | 92/223 | 35/145 |
| contest cards/day max · days with ≥2 | 2 · 5 | 1 · 0 | 3 · 5 | 1 · 0 |
| contest cards per 7 days mean · max | 2.33 · 5 | 0.65 · 2 | 1.45 · 7 | 0.50 · 3 |
| contest invitations/year | 11.5 | 3.2 | 6.5 | 1.7 |
| rank reached, mean game day (r4 · r5 · r6) | 39 · 63 · 69 | 33 · 52 · 68.8 | 42 · 48 · 54 (n=1) | 54 · 72 (n=1) |
| pageErr · stuck lives | 0 · 0 | 0 · 0 | 0 · 0 | 0 · 0 |
Festival contests per year (in-page, fvPick ×200 per festival, scratch ctyear.js): BEFORE 10.1 j71 + 2 feasts = ~12.1 · AFTER (672f1f71) 2 j71 (Hội Phượng, Trung thu) + 2 feasts (Tết, Thất tịch) = 4.0; + Tranh ghế runs (no robot life opened one in 2 years either side). Target ≤ ~6 incl. Tranh ghế: met.
Time-to-Hoàng-hậu: no robot life reaches r7 in 72 days (either build); proxy r6 day 69 → 68.8 (−0.3 %), r4/r5 earlier, not later → within ±10 %. A longer run (≥5 years) would give r7 itself.
Sổ ghi routing (iPad 1180x820 DOM + still in scratch): Áo trái mùa / Đồ thất lạc / a watch-only contest day → 3 Sổ ghi lines, no frames; cards with a Được/Mất row, must cards, her own act cards stay frames (unit test).

## HANDOVER (EVENT-BUDGET-2 → successor; MAIN 210 opens it). ctx at handover ~30 % (START ~3 % + 25 %). Branch review/event-budget @ HEAD.
NOT RV READY yet. TODO in order:
1. quickcheck: `CTM_LIVE_REF=<live main> bash dev/tools/quickcheck.sh HEAD` timed out twice at 590 s on this box (first time with 4 robots running) → run it with run_in_background (no timeout cap), restore index.html after a killed run (`git checkout index.html`). Includes coregates (one-core-guard: new BAL keys ctFest/ctOne are arrays, no typed numbers) + old-save load.
2. Scope (a) «daily total 3»: news (0.64/day), must (0.51), notice (0.31) still bypass the cap (see by-source rows). Decide with MAIN 210: news digest → Sổ ghi line when it has no choice (like sog), notices without Được/Mất → Sổ ghi; must cards never held.
3. iPad AFTER had only 2 live lives: re-run `GAME=$PWD/index.html VP=1180x820 SH=4 CAP=3600 node dev/measure/evbudget-measure.js 8 <out> 72` (index.html copied to a side name if you rebuild meanwhile) + table.
4. Clean Fold + iPad stills of Sổ ghi (the life-start chest overlay covered the iPad still; Fold still caught the loading screen — wait for the board, tap the chest).
5. RV READY → RV-213 session_018GAZkD2XanhxKiKTtMeVtn + MAIN 210 (PRIORITY #1 CHECK line above, this table). FEST-FAVOR (session_018GAZkAURymaqBNsshBxfeE) was told the interface (evcCtFestOn / evcCtFx / BAL.evc.ctFest / ctOne); ping them with the sha.
Decision to show MAIN: Tranh ghế «giữa các vòng» is merged as the SECOND STEP of the round card (same frame, same title «Vòng n: … · rồi», counted once) — its 3 tiers (Luyện tập / Vận động / Ra tay) are a different matter from the round pick, so they are not put on the same button row (law 2: one matter = one flat set).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
- NOTE for successor (EVENT-CULL session_018GAZkCEXN7tUFJDCSwYT2K, split agreed by MAIN 210): EVENT-CULL removes the no-effect one-button cards, toilette praise/scold cards and the whole jdc dress code («Áo trái mùa» card is GONE on review/event-cull: the Sổ ghi unit test uses it only as a sample title — keep or rename after their merge). EVENT-BUDGET keeps pacing / caps + the news / notice summary cards (TODO 2). Their robot: entpick «Chọn người theo hầu» ~0.9/day = pacing, ours. Audit: dev/reports/event-cull.md on review/event-cull. MAIN is now MAIN CHÍNH 211 session_018GAZk8sS21dc37jhkCbogL.

## EVENT-BUDGET-3 (MAIN CHÍNH 211, session_018GAZkABv3f2MsMANQdyiRg) — START_CTX ~5 % (1M window)
PRIORITY #1 CHECK ('sogNews' / news digest → Sổ ghi): OD MAIN 211 ruling 30/11 (news + no-choice notices without Được/Mất → Sổ ghi line) | main 0 | review/* event-cull (cuts one-button no-change cards at their SOURCE; touches jbal2 / jdc*; no Sổ ghi routing of news/notice) | claims EVENT-CULL-2 session_018GAZk9bSNSShZmbm3x7nrV — file split sent 30/11 ~03:35Z (mine: jevc EVENT-BUDGET tail, BAL.evc keys in jbalsp, event-budget test, evbudget measure; theirs: card sources, jbal2, jdc*).
Code (34fe1736, e16f4338):
- BAL.evc.sogNews 1 (jbalsp). jevc evcSogNN / evcRowGL / evcSogLine, run first in evcGate: a world card of kind news («Tin trong cung buổi này») or notice («Thỉnh bình an mạch», «Thái y bắt mạch» …) with no choice, no onClose, not must / forced / kit / nl, and no Được / Mất row → ONE Sổ ghi line, whole text (≤1200 chars, numbers kept word for word, law 3). Được / Mất row = label «Được» / «Mất» (not «Được mùa»), an effect chip (class ef) or a RED line (class r: poison found, evidence against her, «Hơi yếu»); a notice also keeps its frame for a stat sign (+N / −N). Green colour words (class g «Khỏe mạnh») are not a gain row. The owner's monthly summary kit panel («Tin trong cung · tổng kết tháng», OD 26/11) keeps its frame (kit chips = rows). A card whose title already has its short line that day (jthaiy logs «Thỉnh bình an mạch: …») gets that line REPLACED by the full one (one line, not two).
- Found on the way + fixed for the whole Sổ ghi group: j1 logChoice folds every log line written since her tap into her choice line, so a world line written while her choice resolved would read as part of her choice. Every EVENT-BUDGET Sổ ghi line (news/notice, sog, watch-only contest) carries data-evs; jevc wraps logChoice so those lines stay their own line.
- Tests: dev/test/event-budget.js 47 PASS (+9: news line with numbers kept, physician line replaced not doubled, red-line news / +N notice / Được notice / choice news / must news / kit summary stay frames, BAL key, logChoice not folding). stat-pace PASS.
- Measure: evbudget-measure.js rows 16–20 (world stamp, kit, onClose, evcHasGL, PROBE=1 body text) — used to see which news / notices still reached a frame.
AFTER-2 robot (e16f4338 rules; robots ran on the 34fe1736 build — the logChoice guard changes no popup count), 9 lives asked × 72 days, lives that died in selection skipped:
| | Fold BEFORE (LIVE) | Fold AFTER-1 (0f3ff02e) | Fold AFTER-2 | iPad BEFORE | iPad AFTER-1 | iPad AFTER-2 |
|---|---|---|---|---|---|---|
| lives · days | 5 · 290 | 5 · 292 | 3 · 147 | 4 · 223 | 2 · 145 | 4 · 221 |
| popups/day mean · p95 · max | 5.85 · 10 · 15 | 4.30 · 8 · 9 | 2.59 · 7 · 8 | 4.11 · 9 · 15 | 2.39 · 7 · 9 | 2.70 · 7 · 9 |
| news cards /day | 1.07 | 0.64 | 0.26 | 0.97 | – | 0.30 |
| no-choice notices /day | 0.32 | 0.31 | 0.12 | 0.24 | – | 0.09 |
| contest cards/day max · days ≥2 | 2 · 5 | 1 · 0 | 1 · 0 | 3 · 5 | 1 · 0 | 1 · 0 |
| contests per 7 days mean · max | 2.33 · 5 | 0.65 · 2 | 0.40 · 2 | 1.45 · 7 | 0.50 · 3 | 0.60 · 2 |
| pageErr · stuck lives | 0 · 0 | 0 · 0 | 0 · 0 | 0 · 0 | 0 · 0 | 0 · 0 |
News / notices still shown as frames = the ones with a red line, a Được row or a +N of hers (by rule), the kit monthly summary, and her own-act results.
MAIN 212 adds (30/11 ~03:41Z, from FEST-FAVOR robot):
- (2) contest cards on favour days: the feast sign-up j71x came on «đầu tháng» = Lạp bát (Tết) and Hội Phượng day (Thất tịch). jevc wraps j71 fxInvite7: it comes on the first tuần of that month with no festival (evcInvT: tháng chạp tuần 1, tháng sáu tuần 1); once a year (j.fxi), deadline kept. j71i invitations (tuần before Hội Phượng / Trung thu) checked: never on a festival day. (63e38f77)
- (1) «6/10 favour cards never answered»: traced (ffav-robot + where-tracker on a fest-favor merge): NOT jevc — every missing card sat in jspread's spread list SP13.L (moved to a later buổi, not bound to its day). jevc wraps sp13Movable: the festival's own card of the day (rk ffav, or title «<fShort7(today)> · …») is never moved (jspread's own header rule: festival-day flows never moved). Merged-build robot (6 lives, 82 favour days): cards shown 76 (was 49/70), resolved 82/82, double nights 0, contest cards on favour days 0, pageErr 0. Their «unresolvedFest» still reads 4: those days are resolved (no card left anywhere) but the card was not caught by their shown hook — FEST-FAVOR to check their metric.
Tests: event-budget.js 51 PASS.

## HANDOVER (EVENT-BUDGET-3 → successor; seat cut by MAIN 213 30/11 ~05:45Z). START_CTX ~5 %, ctx at stop ~25 %. Branch review/event-budget @ HEAD (78891a3c + this note).
DONE (all pushed): MAIN 211 ruling (news digests + no-choice notices → Sổ ghi, logChoice guard), MAIN 212 adds (feast sign-up off festival days; favour card never moved by jspread), robot AFTER-2 table Fold + iPad (above), unit test 51 PASS, stat-pace PASS. QUICKCHECK PASS on e16f4338 (core gates PASS, old save ok, perf ≈ live: render 268/256 ms, tab 501/547, buổi 1828/1763).
LEFT, in order:
1. Re-run quickcheck ALONE on the final sha (the 78891a3c run was killed at the seat cut; LIVE main moved to 14ff770d — merge/rebase main first if MAIN asks): `CTM_LIVE_REF=origin/main bash dev/tools/quickcheck.sh HEAD` with run_in_background (≈36 min); after a killed run `git checkout index.html sw.js`.
2. Stills Fold 755x1000 + iPad 1180x820 of the Sổ ghi lines: NOT done. The log panel is not reachable by tab="log"/renderPanel (panel forced to «act»; Sổ ghi sits under Mệnh truyện sub-keys jhc mt:["story","nho","quest","req","log"]): find the sub-tab button there. Script draft: /home/user/wt/eb3-out/stills.js (scratch, may be gone) — bot (dev/measure inpage6 + inbal) plays until S.logs has 3 data-evs lines incl. «Tin trong cung buổi này»; hide #kroul/#curtain/.kscn; tap «Vào cung ngay».
3. FEST-FAVOR session was inactive: tell its successor (via MAIN) the interface adds window.evcInvT / evcFestCard and their «unresolvedFest» metric gap (4 resolved days not caught by their shown hook).
4. RV READY review/event-budget <sha> → RV-213 session_018GAZkD2XanhxKiKTtMeVtn + MAIN 213 session_018GAZkBHJ2r1AynxPsFpVSm with the PRIORITY #1 CHECK line (EVENT-BUDGET-3 section), AFTER-2 table, favour-robot numbers, quickcheck line; then a line at the END of dev/handover/MAIN_STATUS.md (pull --rebase, commit only that line). No colour/dress modifier anywhere (OD L2900).
ROLLOVER (MAIN 212 30/11 ~03:34Z, owner OD last row): roll at START_CTX % + 40 % of the window, ceiling 60 %; copy the lines of dev/handover/TAKEOVER_MAIN_212.md L3–6 verbatim in any takeover.
