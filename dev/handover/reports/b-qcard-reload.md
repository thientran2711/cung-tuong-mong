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
