# B-NEWLIFE-1 (worker of Foreman B session_01N1tNP67UXbkeUFBekZPF13)
PRIORITY #1 CHECK: FOREMAN_B_STATUS 07:27Z family ticket (105 tests with own new-life pass copies) + b-rv-13.md REVIEW 1 FAIL | review/test-newlife-pass c492ae23 (b-ring-2-newlife.md) | review/kit-frame-ratio-2 11ac69b5 (superseded) | claims: Foreman B c2 -> this seat. START_CTX ~4% (est.), depth n/a (worker).

## JOB 1 — review/test-newlife-pass r2 = db05d4d5 (test-only: dev/test/lib/roulette.js, tut-replay.js, ton-exact-scan.js)
Fix of B-RV-13 REVIEW 1 (false idle):
- force-end ONLY the playable opening (selxDaysOn() true, mode 'end'); a life not in its opening is left as is (no Q.length=0, no #modal hide, no layer removal, no render).
- returns {taps, opening, idle, stuck, title}; stuck:true + title (Q titles, #modal title, visible scene buttons) and idle:false when the loop hit `max` or a card is up while the opening is NOT on. Nothing is hidden or dequeued when stuck.
- 2 more real faults found while proving it: (a) the loop broke on a momentary empty state and the day-one card arrived a beat later -> «empty» must now hold over a 700 ms settle (2 checks); (b) the opening's own choice card has no pri/✕ button, the loop spun to `max` (150 x 700 ms = minutes) -> after 3 no-hit rounds while selxDaysOn() the loop ends (that card is what the force-end ends); not on => stuck.
- new export assertIdle(res,who): exit 1 with the title. tut-replay + ton-exact call it. Nit: tut-replay double wait removed (kept 1500).
Proof (served from LIVE 0f13127a, http.server :8801):
| check | result |
|---|---|
| probe (a) «Probe kẹt», one button «Chờ đã», no ✕, max 4 | {taps:0, idle:false, stuck:true, title:"Probe kẹt"} (was idle:true) |
| probe (b) boot without hasTouch, max 150 | {taps:150, idle:false, stuck:true, title lists «Thân phận kiếp này» …} (was idle:true) |
| tut-replay Fold 755x1000@2 N=5 | ok 5/5 bad [] errs [] rc 0 |
| tut-replay iPad 1180x820@2 N=5 | ok 5/5 bad [] errs [] rc 0 |
| ton-exact N=8 Fold / iPad | PAY 0 · FREE 0 · NOTE 0 · errs [] rc 0 both |
| A/B: c492ae23 helper | reviewer-measured false idle on both probes; LIVE helper (1dfa1331) tut-replay 0/N |
Intermediate runs on db05d4d5's parents (strict stuck without the settle/no-hit fixes) failed tut-replay + ton-exact with stuck «Ngày thứ nhất — Nhập cung» — that is why (a)/(b) were added; not weakened, the assertion is stricter than before.

## JOB 2 — waits for B-RV-13 PASS of r2 (table of the 105 files first)

## JOB 1 verdict
B-RV-13 PASS → LAND READY review/test-newlife-pass-rv13 afd0e999 (Foreman B).

## JOB 2 — scan table, part 1 (LIVE 0f13127a, http.server; Fold 755x1000@2 / iPad 1180x820@2; 420 s cap per run)
Static family split of the 104 listed files (own «Nhận thân phận» copy): 66 boot through the co-op lobby (need the local wrangler worker; own harness, NOT yet run), 25 own-start with NO opening handling, 6 own-start opening-aware, 7 no start (static / not a boot).
Runtime part 1 = 16 non-coop own-start tests (runs in scratch, never in git). «reaches checks» = its real assertions ran:
| file | Fold | iPad | verdict |
|---|---|---|---|
| tutorial.js | NO («tour did not start», Q = «Ngày thứ nhất — Nhập cung») | NO | FALSE FAIL, never reaches checks |
| word-clear-wit.js | NO (19/24, «door card open, title «Thân phận kiếp này»» = own pass left the identity card) | NO | never reaches checks |
| temper-perception.js | NO (gate cases «i:-1, tapped:false», FAIL 2) | NO | never reaches checks |
| modal-open-buoi.js | NO (DIAG b0 Q:[selxD] forever, runs to the cap) | NO | never reaches checks |
| kc-roads/direct.js | YES (it reads the «Ngày thứ nhất — Nhập cung» card itself), rc 1 | YES rc 1 | opening-aware by design; rc 1 to be judged by its owner |
| sangbuoi-held.js | YES but FALSE PASS risk: «card … stayed up through 25 taps — closed in page» (own pass force-closes cards) A/B PASS; hit the 420 s cap | same | own pass hides stuck cards = the law-11 blind spot |
| dayq-noturn.js | YES (flips measured), cap 420 s | YES | ok, long |
| playstop-dayq.js | YES, 1 FAIL (R?) | YES, ALL PASS | reaches |
| chest-tap.js | YES PASS | YES, CHEST FAIL (hurry tap 1 miss «none») | reaches; iPad FAIL is its own subject, not the pass |
| kit-hint-kem.js | YES FAIL (card-prose LEAK in «nhưng») | YES FAIL | reaches; real finding for its owner |
| flip-newlife.js, look-dedupe.js, tmk-warn-witcard.js, kit-hint-all.js, emoseal-nonplay-scan.js | YES PASS | YES PASS | ok |
| word-clear-sgres.js | not run (driver passed a URL; it needs a file path) | — | rerun with a path |
Not yet run: ~9 more own-start tests (button-crawl, life-preload, ob-*, outside/route, kc-roads/route, save-*, robot-rt, m-fix-1, idcard-bar-overlap …) and the 66 co-op ones. Note: lib/boot-life.js bootLife (B-KIT-PK job 5) is a SECOND shared new-life boot already used by kit-hint-all — the migration must fold both into the one helper (or state why not).
Result so far: 4/16 never reach their checks (3 of them FALSE FAIL, 1 stuck forever), 1 hides stuck cards (false PASS risk).

## JOB 3 — ksz-late-tap.js re-aim (review/test-ksz-late-tap-reaim 787be39f, on afd0e999, test-only)
Cause chain: (1) the tap-target list knew only .opts>button / #mb rows / #mclose; v3 frames close with their ✕ (.kit-x, #mclose «Đã hiểu» is hidden) → «none» on 10 kinds; (2) the event-card gate (jevcards evcPaint) shelved every probe card after the first of a kind (Q emptied) → probe cards now carry must:1; (3) a choice/night card is a v3 HAND: first tap SELECTS the card (big preview + ✓), the ✓ confirms → «hit» now = the card under the finger is the selected one (its name in the big preview), plus the old signals; nothing weakened (a mis-aimed tap selects another card or none = lost).
| build | tried | lost | rows |
|---|---|---|---|
| before (c492ae23 test on LIVE 0f13127a) | 14 (of 144) | 14 | every row «none» |
| LIVE 0f13127a, new test | 144 | 1 (choice/3opt iPad 1180x820 5/6) | reaches all 24 rows |
| review/kit-lost-tap-reaim d41c5b0b, new test | 144 | 0 | all 24 rows 6/6 |
So the re-aimed test now shows the d41c5b0b fix is real (LIVE loses 1 tap on the iPad hand, the fix 0).

## JOB 2 — batch 1 = review/test-newlife-batch1 (on afd0e999, test-only): the 4 never-reach-checks tests on the shared pass
A/B on LIVE 0f13127a (Fold 755x1000 / iPad 1180x820), before = own copy, after = lib/roulette passNewLifePopups + assertIdle:
| file | before | after |
|---|---|---|
| word-clear-wit.js | 19/24 FAIL both (identity card left over the pop-up) | 35/35 PASS both (its context had no hasTouch: taps did not land → now touch like a player) |
| modal-open-buoi.js | stuck forever on opening card selxD, cap | Fold ALL PASS (95 s); iPad reaches checks, FAIL 1 (orphan-NLP life) + slow (463 s): finding for its owner, not the pass |
| tutorial.js | «tour did not start» (Q = «Ngày thứ nhất — Nhập cung») | REACHES the tour scan (steps 1…12 measured, both devices); then crashes at tutorial.js:32 (`card` null → `.x`) on a step with no card: a separate test-vs-LIVE tour fault, not fixed here |
| temper-perception.js | gate cases ok false (i:-1) FAIL 2 | UNCHANGED FAIL 2 both: shared pass is called after its real-tap start, still i:-1 → its failure is not the opening card; needs its owner / a look at why no option is found. NOT claimed fixed |
Boot helpers: lib/boot-life.js bootLife/__lifeStart (sync start, no popups) vs passNewLifePopups (the player's popup path) are two different needs; law 11 end state = ONE module entry `newLife(page,{via:'player'|'sync'})` delegating to both — NOT yet written (next).
Still to scan: ~9 own-start tests; 66 coop-lobby tests (check wrangler here via reports/b-coop-thing.md, else «scan blocked: wrangler»).

## HANDOVER (B-NEWLIFE-1 ~context near the roll line)
Done: JOB 1 (PASS, afd0e999), JOB 3 (787be39f → B-RV-13), JOB 2 batch 1 (review/test-newlife-batch1, RV READY below), scan part 1. Next worker: (1) review of batch 1; (2) temper-perception root cause; (3) newLife entry unifying boot-life + passNewLifePopups; (4) scan the remaining ~9 own-start + wrangler check for 66 coop; (5) batches 2+ on top of afd0e999, A/B LIVE each, never weaken. Scratch drivers were in /home/user/wt/out (not in git): drive.sh runs `name|cmd` lines against LIVE on :8801 for Fold+iPad.
