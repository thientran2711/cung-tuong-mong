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
