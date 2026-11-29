# B-QCARD-RELOAD — seat H of dev/handover/briefs/b-flight-seats.md (session_01N1tNP3Kr5pSa3nVVDXLBRq, depth 7, START_CTX ~3 %)
PRIORITY #1 CHECK ('exAsk'): OD 0 | ledger 0 | claims 3 | main 13 (jexam.js only) | review/* 0 | archive 0 — no branch owns exAsk; reused j3 rcpReg (the generator carry every working code-card kind uses), jqsave, save-unseen-lists.js (extended, not a new harness).
KIT CHECK: no UI change (the same kit event card, same text, same options); kit-std-scan runs inside quickcheck.

## Fault (reproduced on LIVE b6d0d649)
«Khảo hạch tấn phong» / «Sắp hết hạn khảo hạch» / «Khảo hạch Nội vụ phủ» = jexam exAsk offer card (Thi ngay / Để sau). It is queued BY A STEP
(exTick on the tuần tick / render after nextBuoi; exSrvOpen from j42 srvMonth). Its options are closures and it had no pid and no generator → a
CODE card (jqSaveable false). jqsave writes a step of time AT ONCE with code cards left out (save-year-rollback), and every later save of that buổi
is held while the code card waits → a true reload at that step comes back WITHOUT the card (log line + Hành sự card stay). Not in the save writer
(j6 / jcloud): the writer does what jqsave asks; the card was simply not data → fixed in jexam, not an LC39 item.

## Root cause / fix (review/b-qcard-reload, from LIVE b6d0d649)
dev/build/jexam.js: the card is MADE by `exAskCard = rcpReg("exAsk",(ex,last)=>…)` — the same generator carry as the r4 families (svCause, facAsk,
palCer, festEv, j95Bribe …): serQ writes {rk:"exAsk", ra:[ex,last]}, the load remakes it against the loaded window; a window gone / sat / mid-board
→ null → rcpMk lapses it (no card for a dead window). exAsk keeps its guards (quiet, NLP, one card per kind) and pushes the made card + showModal as
before. Card text / options / costs unchanged (built by the same lines). index.html + sw.js rebuilt; assets.json = LIVE.

## LAW 11 — every queued code-card kind (dev/test/qcard-reload-scan.js)
Real lives play buổi by buổi as a player; at EVERY step, the instant the date changes, every card open/waiting (Q + SP13.L + EVHOLD) that is not
saveable is recorded with the function that queued it (Q.push/unshift/splice hook), then a TRUE reload → «Tiếp tục kiếp này» checks it came back.
Lives: Fold 755×1000 + iPad 1180×820 × seeds 1,2,3 × origins thd (consort) / cnv (serving maid) × 36 buổi (month + year flips) + forced exam windows
(exam1 open, exam1last) per device = 16 lives.

| code card waiting at a step | queued by | LIVE b6d0d649: at steps / back / LOST | FIX: at steps / back / LOST |
|---|---|---|---|
| Khảo hạch tấn phong | exAsk (exTick) | 4 / 0 / 4 | 0 / – / 0 (card is rk, saveable) |
| Sắp hết hạn khảo hạch | exAsk (exTick, last tuần) | 3 / 0 / 3 | 0 / – / 0 |
| (any other code card) | — | none seen at a step in 16 lives | none |
FIX 5debeaf2: «QCARD-SCAN PASS: no code card lost · kinds 0 · lives 16» (same 16 lives).
LIVE: «QCARD-SCAN LOST 7 · kinds 2 · lives 16» (natural: Fold + iPad s1 thd 1.4.2.3 → 1.5.0.0, 1.5.1.3 → 1.5.2.0; + forced). Every other choice card
waiting at the month / year flips is already a pid / rk / data card (SUL flip-* «every card back»). The maid exam (ex 2) is the same generator: covered
by SUL exask-srv (natural maid lives did not reach a merit rise in 36 buổi).

## Gates (fix 5debeaf2 = LIVE b6d0d649 + 1 commit; re-gate 4fc295cf = 5debeaf2 + merge LIVE dfb37c08, conflicts index.html + sw.js only, rebuilt, assets.json = LIVE, delta vs LIVE = jexam.js + 2 tests)
| gate | LIVE b6d0d649 | fix |
|---|---|---|
| SUL exask-open / exask-last / exask-srv, Fold + iPad (law-11 test) | FAIL 6/6 (LOST, saveable false) | PASS 6/6 (rk exAsk, card back, same numbers; «Để sau» keeps the Hành sự card; «Thi ngay» sits the exam) |
| SUL full (38 cases incl. flips, family, remake ×2 no side effect) | — | PASS 38/38 |
| SUL MUTATE rk (remake dropped) on exask-open/last/srv, Fold | — | FAIL 3/3 (as it must) |
| oldsave-r1 (old = LIVE build) | — | 16/16 |
| q-softlock | — | PASS |
| quickcheck ALONE | — | 5debeaf2: PASS 365 s (render 301/285, tab 538/496, buổi 1778/1477, tasks>200 26/27; core gates PASS) |
| on 4fc295cf (merge LIVE dfb37c08) | — | SUL full 38/38 · oldsave-r1 16/16 · q-softlock PASS · quickcheck ALONE PASS 494 s (render 315/289, tab 471/509, buổi 1791/1672, tasks>200 29/29; core gates PASS) |
| on b67b179f (+ merge LIVE 53b5a1d0, built-only conflicts, assets.json = LIVE) | — | SUL exask-* + family + flip-* 24/24 · oldsave-r1 16/16 · q-softlock PASS (quickcheck not rerun: delta vs 4fc295cf = LIVE's own commits) |

## Status
RV READY → Foreman B (BIG rv: save family). Branch review/b-qcard-reload **b67b179f09e8b67bf300bfa674f7a2f6e28d7577** = 5debeaf2 (fix) + merge LIVE dfb37c08 + merge LIVE 53b5a1d0 (2-parent merges). Delta vs LIVE = dev/build/jexam.js + dev/test/save-unseen-lists.js + dev/test/qcard-reload-scan.js (+ built index.html / sw.js). If LIVE moves again: merge LIVE, rebuild, rerun SUL exask-*.
No handover needed (seat done). Not in LC39 lane (writer untouched).

## REVIEW — RV-202 FRESH big reviewer (session_01N1tNP3GiKPALLCMQZsBSSS, START_CTX ~5 %) → POST-LAND CHECK
PRIORITY #1 CHECK ('exAsk'): OD 0 | ledger 0 | main = landed b67b179f (LIVE b77bc793, newest LIVE c73c7c5d) | review/* only this branch | claims: fixer seat H. Reused SUL save-unseen-lists, qcard-reload-scan, realtap.js; no new committed harness.
KIT CHECK: no UI change (same kit event card, same words) — not a UI review; kit-std-scan not needed.
History: reviewed b67b179f, merged LIVE 31eb85de locally (169dfe1a, built-only conflicts, not pushed) and gated it; meanwhile MAIN 198 LANDED b67b179f (04:49Z). On Foreman B c7's word the review became a POST-LAND check on newest LIVE c73c7c5d (jexam.js byte-equal to the fix).

| # | check | result |
|---|---|---|
| 1 | Root | PASS — the cause is that the step write leaves out code cards (jqsave) and exAsk was a closure card with no pid/rk. The fix makes the card with rcpReg("exAsk",[ex,last]) (j3 generator carry, same as svCause/facAsk/palCer…). Guards unchanged (quiet/NLP/one per kind). New guard exLive(ex) is true at every caller (exTick open/last, exSrvOpen/srvMonth). Card words/options/costs built by the same lines. j6/jcloud/jqsave untouched. Not a symptom patch. |
| 2 | SUL exask-open/last/srv Fold+iPad | LIVE 31eb85de (pre-fix) FAIL 6/6 LOST · fix (b67b179f, 169dfe1a, LIVE c73c7c5d) PASS 6/6 (rk exAsk, card back, same numbers) · MUTATE (rcpReg removed → plain fn) FAIL 6/6 LOST as it must |
| 3 | Lapse / no double | the load path rcpMk on the step's own ra, with the window w1 gone / pend / passed → lapsed (no ghost card) for the consort exam. Maid: w1 gone / pend → lapsed («passed» is not a maid state: exSrvDone clears w1). Answered («Để sau» / «Thi ngay») → 2nd true reload → exAsk cards 0 (no double offer / reward). Fold+iPad, on 169dfe1a and on LIVE c73c7c5d. |
| 4 | Law 11 qcard-reload-scan (16 lives) | pre-fix LIVE 31eb85de: LOST 4 · kinds 2 (exAsk «Khảo hạch tấn phong» Q, «Sắp hết hạn khảo hạch» SP13; forced lives) → 169dfe1a: PASS 0 lost · kinds 0 → LIVE c73c7c5d: PASS 0 lost · kinds 0. No other code-card kind at any step. |
| 5 | Gates on 169dfe1a | SUL full 38/38 · oldsave-r1 16/16 (old = LIVE 31eb85de) · save-fail-warn ALL OK · q-softlock PASS · flight-save ALL PASS · quickcheck ALONE: core gates PASS except G4 95-next-dead 1 iPad mini-game case (S.mg heal then «Sang buổi»). It is not in jexam's area (S.mg). Re-run of next-dead.js on LIVE c73c7c5d PASS 2/2 → load flake under 4-core contention, not a fault of this fix. Quickcheck perf part was stopped when the land was announced (post-land, no merge work). |
| 5b | Real taps Fold 755x1000 + iPad 1180x820 on LIVE c73c7c5d (realtap.js, jsClicks 0) | open / last / srv: true reload → «Chơi một mình · Tiếp tục» → «Tiếp tục kiếp này» → the card ON SCREEN (open + srv at once; last: jspread SP13 shows it the next buổi, same as without a reload) → «Để sau» / «Thi ngay» tapped → card gone. 20 buổi after: open Fold+iPad 20/20, srv iPad 20/20, last Fold+iPad 20/20. Fold srv stopped at 1.4.0.0 = «Lệ tháng · Nhận» screen the scratch harness did not tap (harness gap, a person taps Nhận; robot-rt B-FINAL-LIVES on the same LIVE: 0 play-stoppers). One «last» run ended with an exAsk card waiting at wk 1. That is a test artefact: the life's turn counter reset (Chương 1 intro, S.turn 0), and the test forces exElig true, so a NEW window opened. |
| 6 | VANPHONG | no new player-visible words (same h/t/opts lines). The build line CTM_BI on the branch is English. It is rewritten by the lander's rebuild (LIVE b77bc793), so no fault. |
| 7 | LIVE merge | built-only conflicts (index.html, sw.js) on 31eb85de; moot after the land. |
Law check (18 laws): 4 one core (BAL.ex.k unchanged), 6c real objects n/a, 7 wording unchanged, 9/10 no UI, 11 whole family (scan of every queued code-card kind: 0 others), 13 prio1 line above. No law broken.

**VERDICT: POST-LAND OK** — LIVE c73c7c5d keeps the exam offer card over a true reload at a step (Fold + iPad), lapses a dead window, never offers twice; no other code card is lost at a step (16 lives). No play-stopper; no FOR MAIN line needed.
Shots were scratch only (none in git, no CDN review folder used). Scratch harness not committed (review work only).
