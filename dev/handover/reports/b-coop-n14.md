# B-COOP-N14 — co-op part H: BAL.coop.keepGap + old guest guards

PRIORITY #1 CHECK: OD L2048 (ROOT-74 ~08:00Z: guard 3 own hand b; OPEN 20–30 % share) + OD 30/11 ~06:00Z L2913 (owner verbatim «Ok, câu 5 theo khuyến nghị 20-30% đi») + OD L1489 (thin-guest A→H) | main: the ONE own-hand normalization = dev/build/jmgid.js mgIdOff / mgIdShift with BAL.orig.id.gap (jbal2.js:1652, «OPEN, owner answer pending: default 0») — this IS the 20–30 % slot; old guards = jcoopworld.js:30 (stateOn switch), :402, :509, jcoopthine.js:20, jcoopthinf.js:16, jcoopthing.js:25 | review/coop-thin-g-relive-r3 f691e2e2 (base, W8 r5) | claims: CLAIMS «N14 co-op part H» = this seat (Foreman B); MAIN 221 02/12 05:45Z W8 + N14 stay with B.
Worker session_01N1tNP5r7oS5CmFc8YDQZxd B-COOP-N14-1 (opus), depth 3 (limit 8); coordinator Foreman B session_01N1tNP67UXbkeUFBekZPF13. START_CTX ≈ 3 % of 1M → roll at 43 %, ceiling 60 %.
Branch **review/coop-n14-keepgap**: built on f691e2e2 (W8 r5) → restacked on rv13 82e15084 → rv13b 3dfba227 (c8ccb44a) → since W8 is not on LIVE and N14 touches no coop file, restacked ALONE on LIVE: e070cba6 (a72eaaf78) → **6c72039e = c348f7fee** (head; code commit 14c805edc + site rebuild).

## (1) BAL.coop.keepGap — one number, one path (law 4 / 14)
- dev/build/jbal.js (after BAL.orig.doan): `BAL.coop={…,keepGap:.25,keepBand:[.2,.3]}` + owner verbatim. jbal2.js:162 `BAL.coop=Object.assign({},BAL.coop||{},{cyWaitMs})` keeps it (jbal.js loads first).
- dev/build/jbal2.js BAL.orig.id: key `gap:0` DELETED, its comment rewritten in place (canon overwrite: no second share key).
- dev/build/jmgid.js: `keepGap()` = BAL.coop.keepGap clamped into keepBand; mgIdOff = tgt[class] − b + keepGap·(b − prior); mgIdShift (her skip / odds roll) the same share. Exposed as `mgIdKeep`.
- Study bậc (mgTier board ease) + identity (tgt) still drive progression: unchanged code, proven in coop-keepgap row 5.

| reader (law 11 family scan: every own-hand normalization) | before | after |
|---|---|---|
| jmgid mgIdOff → mgIdRes (kg82Play / kg82Lesson / jmgx mgPlayRes / mgPlayLearn / jsgame finish / jpetcare) | tgt − b + 0·(b−7.5) | tgt − b + .25·(b−7.5) |
| jmgid mgIdShift on her → jmgt mgSkipRaw, mgIdSh → mgNpcRaw(S) (jexam exRaw, jpma both sides, j71 odds) | shift + 0 | shift + .25·(b−7.5) |
| mgIdShift on an NPC (mgNpcRaw p≠S) | class shift (NPC keeps her own bell hand) | unchanged (law 1: same identity shift; NPCs have no learnt b, their hand IS their skill) |
| any other «normalize by own hand» path | scan: none (grep mgIdB/mgIdOff/mgIdShift/mgIdRes/orig.id.prior/normaliz over dev/build, rank/, coop/worker) | none |
Co-op: S.mgB is personal (not a W_KEY), the game plays on her own phone, mgIdRes runs with S = her (cal-p2c row 9) → every seat by its OWN b, 2/5/10 players alike.
NOTE for MAIN (law 16, flag only): the slot is the general one, so the share also applies in SOLO (one path, law 1; the owner's «dù mà tôi có chơi 2 người, 5 người, 10 người» rule is the same for 1). Size: b 9.5 → result +0.5, b 5 → −0.6 vs before; b 7.5 unchanged.

## (2) Old guest-state guards «deleted when level ≥ 3/5/6/13 is the default, part H» — NONE deleted (proof)
The room level = min(want, cap a, cap b) (coop/worker/src/index.js:315-317). `want()` (jcoopthin.js:29, same on LIVE origin/main 0f13127a) reads only `?thin=` or localStorage `ctm-thin`, else **0**; no game code sets `ctm-thin` (git grep dev/build on branch + LIVE: only the comment and want()); only dev/test bots set it. dev/test/coop-arrive-see.js:50 «level 0 = the LIVE default». ⇒ level ≥ 3 is NOT the default anywhere → by the order («only where level ≥ 3/5 really is the default now») every guard stays:
| guard | file:line | kept because |
|---|---|---|
| stateOn switch (thinW / oldRan) | jcoopworld.js:30-41 | default level 0 → old guards run in every real room |
| HOST_ONLY copy in toCanon | jcoopworld.js:156 | same |
| emoHost | jcoopworld.js:163 | same |
| guestNet | jcoopworld.js:342 | same |
| netWrap | jcoopworld.js:359 | same |
| jcoopask temp ids | jcoopask.js:24 | same |
| needWhere / where / ctm-nr (L5) | jcoopworld.js:402 | level 5 not default |
| pos place relay (L5) | jcoopworld.js:509 | same |
| part E retired paths (bend/buoi/pendBuoi…) | jcoopthine.js:20 | same |
| part F runAct old frame (L6) | jcoopthinf.js:16 | level 6 not default |
| part G local week end (L13) | jcoopthing.js:25 | level 13 not default |
Deleting them first needs a MAIN/owner step: make `want()` default to 13 (+ Worker deploy THINMAX 13 + presence + ranges, the FOR MAIN deploy of the thin-g stack). Then a follow-up seat deletes the rows above.

## (3) Law 1 / 4 / 11
Law 1: one formula for every player seat and her skip/odds; NPC side = same identity shift on her own bell hand (coop-keepgap row 6). Law 4: one number BAL.coop.keepGap, no second key. Law 11: family table in (1) — one path.

## (4) Tests
### dev/test/coop-keepgap.js (new) — ALL PASS (7) ×2
| players | skill x → hand b → mean result (last 200 of 400 plays, class «thường», tgt 7.5) → kept share of (b − 7.5) |
|---|---|
| 2 | 9 → 9.00 → 7.86 → .24 · 6 → 5.98 → 7.14 → .24 |
| 5 | 5 → 5.04 → 6.88 → .25 · 6.13 → 6.17 → 7.17 → .25 · 7.25 → median · 8.38 → 8.33 → 7.73 → .28 · 9.5 → 9.45 → 7.97 → .24 |
| 10 | 5 → .26 · 5.5 → .25 · 6 → .26 · 6.5 → .28 · 7 / 7.5 / 8 → median · 8.5 → .26 · 9 → .24 · 9.5 → .24 (results 6.84 … 7.95) |
| before (gap 0) | every player → 7.5 (share 0: real skill gave no edge) · 100 % would be result = b (spread 4.5) |
Weak not crushed: result spread = .24 × skill spread (10 players 1.11 for 4.5), weakest 6.84 ≥ 7.5 − .75. Spam: 200 more plays of one kind → 8.03 → 8.00 (flat), edge cap .25 × 2.5 = .625. Progression: bậc board d −2 lifts 7.47 → 8.97 (board ease 1.4); identity sở trường 9.10 / thường 7.47 / sở đoản 5.97. Law 1: her skip share b 9 → +.375, b 6 → −.375; NPC shift = class shift only (ve 0, co +1.5).

### dev/test/cal-p2c.js (updated, canon overwrite of its gap-0 rows) — ALL PASS (12)
Rows 1 / 4 / 5-long / 7 / 9 now expect + keepGap·(b − 7.5).

## GATES
| gate | f691e2e2+N14 (11e788da) | 3dfba227+N14 (c8ccb44a) | LIVE 6c72039e+N14 (c348f7fee) |
|---|---|---|---|
| cal-p2c / coop-keepgap | 12/12 · 7/7 | 12/12 · 7/7 | 12/12 · 7/7 |
| one-core-guard / room-clock | PASS · 13 | PASS · 13 | PASS · n/a (W8 test) |
| coop/worker npm | ALL OK | – | – |
| thin-g swap0+swap1 | **10/10** (31/31) | 6/6 (31/31, 32/32) | n/a (W8 test) |
| week-wait SWAP0 / SWAP1 | 34/34 · 33/34 then 34/34 alone | **31/34 ×3, 29/34** · 29/34 (see OPEN W8×N14) | n/a (W8 test) |
| presence / qwait | 35/35 · 7/7 | 35/35 · 5/7 then 7/7 alone | n/a |
| coop-e2e BANHOA tt | 143/143 (2nd run; 1st hit my 30-min cap at 73/0) | 143/143 | 143/143 on e070cba6 · 143+1 FAIL on 6c72039e (iPad «#next enabled», kcwait) → RERUN |
| kit-std Fold+iPad | PASS | PASS | PASS |
| quickcheck | core PASS · old save ok · perf FAIL «day life longTasks200 > 72» = SAME on bare f691e2e2 (82 vs N14 67) → inherited | – | core PASS (18 hooks) · old save ok · perf FAIL run under thin-g load (void) → interleaved A/B same idle box, LIVE 6c72039e vs N14 c348f7fee (median of 3 each): render 381/377 ms, tab 641/672, buổi 3181/2657, longTasks200 **94/94**, longTaskMax 6293/5764 → no delta (the day-life ceiling 72 fails on LIVE itself) |
Bare W8 3dfba227 (own worker, clean): week-wait SWAP0 34/34, SWAP1 34/34.

## OPEN W8 × N14 (for the coop seat; Foreman B c3 ruling: separate branch, root-cause as a game stall)
On 3dfba227 + N14 only (bare W8 0/3 fails): week-wait A2/A1 FAIL every run. Shape: setup «both at buổi 3» fails = the HOST stays at buổi 2 («Sẵn sàng» shown, tr «pull f=true»); his screen top = #kxcatch over a faded result toast (#rtoast.karesult op 0, pe none: «Từ chối … Hoàng hậu … thiện cảm −4»); then his night never runs. Before it: a tuyển tú contest (selxContestRun → selxScResult «call» scene → kitScene close). Why N14 matters: contest draws read mgNpcRaw / her skip (mgIdShift) → keepGap moves her draw → the bot reaches another branch. Next: is #kxcatch left on screen after its card faded (kitCatchOn/Off, jk catcher «lives only while ITS card is on screen») — a dead first tap on «Sẵn sàng» = law 3 stall LIVE could reach too; or the harness not closing a faded karesult. Logs: /home/user/wt/base-g/n14r-ww0-*.log, /home/user/wt/n14r-g/ww0.log (container-local).

## (5) Side job (Foreman B c3 ~14:10Z): harness fix review/test-coop-making-ring a35453c9f (test-only, LIVE 6c72039e) → RV READY B-RV-16
lib/coop-clear.js SCN + MAKING skip ONLY the Hậu cung tab picker (.kscn.kring that is kitRing.cur.L with kitRing.cur.hc); card rings (0b), every other .kscn and #modal.kstg still count; picker not counted as a kscn leak. Proof dev/test/coop-making-ring.js (lb1-43 66064adc build, Fold + iPad): OLD lib making/scn true under the picker, NEW false, control true → 9/9. Union 9f0dce30 (B-UNION-1 folded it): thin-g swap1 weeks 1–2 PASS (stall gone). Pure W8 3dfba227 + lib: swap0 31/31, swap1 30/31 (G3 hrec = known probe family).
| test wait reading «.kscn on screen» | before | after |
|---|---|---|
| lib SCN (bot's own step waits) | waits under the picker | skips picker only |
| lib MAKING (lifeWait 6 min) | «making» under the picker | skips picker only; kstg still counts |
| lib TAP l.68 (.kscn with .kdv-box) / roulette / qcard / scn-trace / thin-g G6 (30-try) | clicker / test / trace / bounded | unchanged |
Also adopted rv13b 3dfba227's j23 hunk as coop code owner (W8 gain path + BAL.odb.j23 rolls 30/50, same numbers).

## HANDOVER (seat 1 → seat 2), 12/02/2026 ~14:40Z; ctx ≈ 39 % (START 3 % + 40 % = 43 %)
State: N14 = review/coop-n14-keepgap **c348f7fee** (LIVE 6c72039e + code 14c805edc). HELD by Foreman B c3 (no RV/LAND) until the W8×N14 stall is fixed, because W8 lands first in the B bundle.
JOB #1 (successor): root-cause + fix the tuyển tú / result-toast stall seen ONLY on W8 3dfba227 + N14 (worktree = 3dfba227 + cherry-pick 14c805edc; bare W8 passes):
- Repro: own W8 worker (`cd coop/worker && npx wrangler dev --local --port 8788 --ip 127.0.0.1`), `python3 dev/build/assemble.py && bash dev/site/build_site.sh`, `node dev/test/coop-week-wait.js http://127.0.0.1:8788` (SWAP0, Fold hosts; rooms random: TKYW / KC53 / GY3S / YVSR). FAILs 4/4 runs (31/34 ×3, 29/34); SWAP1 29/34 (A1 same shape).
- Shape: A2 setup «both at buổi 3 (last 3), nothing queued» fails — HOST stays at buổi 2 (D(A) w 4 my 7–10 b 2; one run w 2 b 1), «Sẵn sàng» on #next, tr ends «pull f=true»; host Q empty, #modal hidden; top of screen = #kxcatch; #rtoast «karesult sure» visible but opacity 0 / pointer-events none (z 58; a faded result: «Từ chối … Hoàng hậu: thiện cảm −4», «Hỏi nhẹ người đó là ai …», «Hỏi lai lịch vòng …»); then his night never runs → «host night ran» + «room steps» FAIL.
- Before it in the scene log: selxContestRun → selxScResult(«call») → kitScene close/open (tuyển tú contest result). Contest draws read mgNpcRaw / her skip (mgIdShift) → N14's keepGap moves her draw → the bot reaches that branch.
- Leads: (a) #kxcatch (kitCatchOn/kitCatchOff, all.js ~51636–51652) left live after its card faded → first tap on «Sẵn sàng» eaten = dead button (law 3) — LIVE could reach it on the same branch; (b) the faded karesult with `on` never cleared (rtoast hold); (c) host pendBuoi / pull wait after the «call» scene. Whole family per Foreman: every catch/toast overlay that can stack on a result toast.
- Done = 3dfba227+N14 week-wait SWAP0 ×4 0 FAIL (+ SWAP1), then N14 restack on LIVE → RV READY B-RV-15 session_01N1tNP5oUJ7ubwXR8Uwikic.
Logs (container-local): /home/user/wt/base-g/n14r-ww0-{1,2}.log, /home/user/wt/n14r-g/{ww0,ww1,ab-ww0-n14r}.log.
Other open: N14 e2e iPad «#next enabled» (kcwait) 1 FAIL on 6c72039e (143/143 on e070cba6) → rerun; perf A/B done (94/94, no delta).

## SEAT 2 — B-COOP-N14-2 session_01N1tNP2q7SCfp4rnEB2YByA (opus), depth 5 (limit 8); START_CTX ≈ 5 % of 1M → roll at 45 %, ceiling 60 %
PRIORITY #1 CHECK ('kxcatch karesult'): OD 0 | ledger 0 | claims = this seat (CLAIMS 02/12 14:52Z) | main 0 | review/* 0 | prior work = review/coop-n14-keepgap c348f7fee + seat 1 handover above. Coop-one-world ticket: f-perf-cold.md «F-RV14 focused look r6» (flake, carries) + coop-one-world-flake 22/11 (agAll, OWN empty-map leaf) — reused the same compare rule.
KIT CHECK: reuses no UI part — no game / kit code changed (test-only fixes); kit-std-scan run as gate.
LAWS TOUCHED: 6 (real stall?) → answered NO game stall; 11 whole family (scan below); 12 two devices (week-wait = Fold host + iPad guest; kit-std Fold+iPad); 13; 4 (no number added).

### JOB #1 — W8×N14 week-wait «both at buổi 3» stall: ROOT CAUSE = HARNESS (no game stall)
Repro (own W8 worker :8788, 3dfba227 + cherry-pick 14c805edc): 3/6 FAIL (r1 34/34, r2 31/34, r3 28/34, d4 26/34, d5 34/34, d6 33/34).
Instrumented toBuoi (per-iteration dump of both seats, dev/test/coop-week-wait-dbg.js, not committed): at a buổi step ONE seat got a Phụ tuyến dialogue + its card
(body kscn-on kbh-modal, #modal open); the room stepped the OTHER seat (by design, case C «no split»: a seat steps once she has read her card). toBuoi pressed
only when a.b===c.b and cleared nobody otherwise → the lagging card sat unread 14 × 20 s, both seats «Đợi hảo hữu». The final clr() loop then read the card →
that seat caught up to buổi 1 → «both at buổi 3» FAIL → A1/A2 night rows FAIL after it. Seat 1's «#kxcatch over a faded karesult» = that post-loop screen.
#kxcatch is NOT stale: 124 samples (both seats, every iteration) → 0 with the catcher shown while the result card is off / faded (KIT 32.10 catcher only
lives with #rtoast.on; jverdict faded() is solo-only but never needed here). N14's role: keepGap shifts the seeded draws → a card lands on the step.
Fix (test only, dev/test/coop-week-wait.js): (1) toBuoi on seat lag clears ONLY the seat behind (never presses: that could end her next buổi too) until she
catches up; (2) A1/A2 «room steps one week» waits for BOTH seats (fx4, 2 runs on one box: the guest saw the step, the host's copy was still in «pull»; same
20/30 s bound, still FAILs if the host never steps).
Law 11 family scan (every co-op bot loop that steps two seats to a buổi): `grep "a.b===c.b" / "bend)await press" dev/test/*.js` → the press-only-when-equal
loop exists ONLY in coop-week-wait toBuoi; cn-force / coop-ledger / coop-night / coop-cal-rebirth only CHECK a.b===c.b (assertions, no loop).
| harness step | before | after |
|---|---|---|
| toBuoi, both seats on one buổi | press both, wait | same |
| toBuoi, one seat behind (her card of the old buổi open) | nothing (14 × 20 s idle) → FAIL | clear that seat like a player until she catches up |
| A2 «room steps one week» | until(B) only | until(B) && until(A) |
| A1 «room steps one week» | until(B) only | until(B) && until(A) |
Branch **review/coop-week-wait-seatlag 2aa088cf** (= W8 3dfba227 + this test file only). Proof on 3dfba227+14c805edc, own worker: SWAP0 ×4 **34/34** (fx5–fx8),
SWAP1 **34/34**. B-RV-16 ★ PASS (REVIEW 13) → LAND READY review/coop-week-wait-seatlag-rv16 2aa088cf.
LIVE + N14 week-wait row: n/a (coop-week-wait.js is a W8 test, not on LIVE).
Seen once, OPEN (not reproduced in 8 later runs): d6 case C «room then steps a week» — host Q «Việc chủ sai» (modal kstg) under a .kfoc plaque scene; lib/coop-clear
4c tapped plaques 1753× (kopts reader). Candidate harness loop; recheck if it recurs.

### TICKET (MAIN 221 via Foreman B c4) — quickcheck 50-coop-one-world flake «merge differs from the host», S.court.tq: HARNESS (probe compare), not a world divergence
Repro under load (old probe, seed 3): 3/20 FAIL. Dump: `.S.court.tq.af` base {8:14, 901:-4} (host view; the SAME "me" entry reads 902 on the guest view in this
one-page probe), the host's Tổng quản DIED that week (jmort kill → a new officer, af = {}), guest unchanged → merge3 kept the guest's relabelled 902 copy → merged
{902:-4} vs host {} = ONE empty-map leaf '{}' while every PID leaf (.901/.902) is skipped. In a real room both seats map "me" to the same pids: base {8, 901, 902},
host {} → every key eq(b, base) → a → {} = host (correct). Same family as the 22/11 OWN empty-map fix.
Fix (probe only, dev/test/coop-one-world.js flat()): a map whose only keys are PID keys is the '{}' leaf; + a self-check row (pid-only map = empty, an NPC key still counts).
Proof under load: gate (2 seeds) ×5 **5/5 PASS** (week-wait running); seed 3 ×12 with an af dump: **12/12 PASS**, the Tổng quản-replaced case hit 6×.
Note (replayability only, not a game bug): with SEED 3 the tq death varies run to run → some path still shifts the seeded stream by wall clock under load.

### JOB #2 — N14 restacked on LIVE
Force-push of review/coop-n14-keepgap refused by the session's permission guard → new branches (no history rewrite):
- review/coop-n14-keepgap-r2 **94707d07** = LIVE b59d1b4b + code c19cb113 + rebuild 60981c5f + probe 94707d07.
- review/coop-n14-keepgap-r3 **1cac33f3** = LIVE 0f137ad5 + code c84a08e3 + probe fb44cfc0 + rebuild 1cac33f3 (LIVE b59d1b4b→0f137ad5 touched no dev/build file).
- review/coop-n14-keepgap-r4 **ea0e858f** = LIVE 90fafe4f + code 8a05e181 + probe 9fb1a1ec + rebuild ea0e858f (LIVE moved jbal2/jbalge; clean cherry-pick; no other reader of orig.id.gap) — **CURRENT, RV READY**.
| gate | r2 (b59d1b4b) | r4 (90fafe4f) = RV sha |
|---|---|---|
| cal-p2c / coop-keepgap | 12/12 · 7/7 | 12/12 · 7/7 |
| one-core-guard | PASS | PASS |
| coop-one-world gate (2 seeds) | 5/5 under load | PASS |
| kit-std-scan Fold+iPad (gate mode) | PASS, 23 rules 0 | PASS, 23 rules 0 |
| coop-e2e (COOP_B_BANHOA=1 COOP_B_ORIGIN=tt, local LIVE worker) | 143/143, 0 FAIL (incl. «#next left disabled … comes back», seat 1's iPad kcwait row) | **143/143, 0 FAIL** |
| quickcheck core gates | PASS (18 hooks) | qc-4: G4 70-manifest-guard (CDN `IncompleteRead`, network), 90-button-crawl (hit the hook watchdog), 92b-look-family 1 (fold «Tâm trạng · Ngươi» under a «Tiền truyện» card) → isolated A/B, same box, interleaved ×2: manifest-guard 4/4 PASS · look-family 4/4 PASS · button-crawl N14 1 PASS 1 FAIL, LIVE 1 PASS 1 FAIL — the SAME dead button on both: fold selx `#modal.klifewait` «Cất đồ, ra Tiền sảnh» (Dưỡng Tú viện) → inherited LIVE flake, flag for MAIN |
| quickcheck old save / open | ok · 3067 ms | ok · 2846 / 2535 / 2571 ms |
| perf --runs 3, new/live interleaved | FAIL day ceiling 72: LIVE 66/88/79 (median 79) fails it too; N14 median 63 → accepted | 3 runs: (a) longTaskMax 5088 + tab 625/459 · (b) longTaskMax 5079 vs LIVE 5349 (LIVE > 5000 too), tab 538/525 · (c) day ceiling: LIVE median 82 > 72 too, N14 74; longTaskMax LIVE 5134 > 5000 too; tab 546/610 → every ceiling N14 fails, LIVE fails in the same run; the tab delta of (a) is not repeated (b, c) = noise → accepted |
N14 code touches only jbal/jbal2/jmgid (one formula) — no render/tab path.

### HANDOVER / state (seat 2, ~18:55Z, ctx ≈ 33 %)
DONE: JOB #1 (harness root cause + fix, landed via B-RV-16 PASS review/coop-week-wait-seatlag-rv16 2aa088cf); ticket 50-coop-one-world (probe fix on N14); JOB #2 N14 r4 ea0e858f gates above → RV READY B-RV-15.
OPEN: (1) d6 case C plaque loop (seen once); (2) button-crawl dead «Cất đồ, ra Tiền sảnh» on LIVE (flake, both builds); (3) coop-one-world seed 3 not replayable under load (tq death varies) — some path still uses the wall clock; (4) old branch review/coop-n14-keepgap c348f7fee is stale (force-push refused) — delete after land.

### SEAT 2 → SEAT 3 HANDOVER (02/12 ~20:10Z; ctx 40 % of 1M, roll line 45 %)
N14: CURRENT = **review/coop-n14-keepgap-r5 6daf32a0** (LIVE 3046dde8; code + probe fix clean; jbal2 moved on LIVE, no overlap). Light gates green (cal-p2c 12/12,
coop-keepgap 7/7, one-core PASS, one-world PASS); sha sent to RV-15. kit-std + e2e on r5 were started at ~20:05Z (logs /home/user/wt/kitstd-r5.log,
/home/user/wt/e2e-r5.log, local worker :8790 from /home/user/wt/r5) — rows follow in my last message or the successor reruns them. r4 ea0e858f gate text above
stands for the same N14 diff. Stale branches for LB-1/MAIN to delete after land (NO deletes by workers): review/coop-n14-keepgap (c348f7fee), -r2 94707d07,
-r3 1cac33f3, -r4 ea0e858f.

TICKET B-SEED3-TQ-DRIFT (Foreman B c6 order 19:42Z + 19:48Z, verbatim intent: «fix the GAME: f88Draw (jf88) must not consume the world's seeded stream
conditionally on asset arrival — draw always (same count whether FIGS loaded or not) or use its own face-only stream keyed by person id; keep BAL/one-core intact.
Prove: seed 3 ×5 under 3-core burn + ×5 idle = identical draw sequence, and coop-one-world seeds 3+7 ×5 PASS; probe wait may stay as extra. Check the whole
family: any other draw gated on fetch/asset/timer (grep the RNG callers). Branch review/coop-seed3-drift → RV READY RV-15.»)
Branch **review/coop-seed3-drift a9559f2e** (WIP, on r4): coop-one-world waits for FIGS + figxLoad.ok + networkidle; NEW tool dev/test/coop-one-world-tr.js =
the probe + a draw-by-draw caller trace of the seeded stream (`R <caller chain>`) and clock reads (`P`/`D`), written to env TRF. Diff tool (container-local,
recreate): python that lists the first draw index whose caller differs between two TRF files and the 8 lines before it.
Findings so far:
1. Source A (PROVED): j88.js figPick wrapper → f88Draw draws Math.random only when `typeof FIGS!=="undefined"&&FIGS.length` (figure lists fetched after boot,
   j39); and draws 0/1/2 times by data. Idle-without-FIGS vs with-FIGS traces are identical until draw 1679, then f88Draw vs not. j52.js already has the
   family rule «face pickers use their own stream while a life is being rolled» (NLR.face wraps drawF / figPick / faceFor) — but ONLY inside nlRun, and j88's
   (and j96's tm96) figPick wrappers are installed LATER = outermost, so f88Draw runs on the world stream even then.
   Proposed game fix (not written yet): one late module (after every figPick/drawF/faceFor wrapper, e.g. a new jfacerng.js at the END of assemble.py's list)
   that wraps the OUTERMOST drawF / figPick / faceFor / f88Draw so Math.random = NLR.face inside nlRun, else a person-keyed stream
   nlRng(hash(id||sid||name + '|' + figUsed().length)) → no face pick ever consumes the world stream, whatever has loaded. No BAL number involved.
2. Source B (OPEN, not found yet): with the probe wait, 5/5 burn runs still differ from idle — first diff at draw 1693 (2 runs): idle `conceiveCh` vs burn
   `pick<deal @1336` (j-act deck), right after the same drawLot ×N + a `k61Table` Date.now read (k61Table caches the name-mask regex for 1500 ms of WALL CLOCK —
   check whether a stale/fresh table changes what follows). 1 run: diff at 2459 = f88Draw count again (FIGS arrived mid-boot?). Next: look at what branches
   between drawLot and conceiveCh/deal (start() → first week) on page state set by boot timers (title screen, settings, kitRenderSoon, idle callbacks);
   clock reads seen in the trace: knStaffOpts/agLand/agDecide/agSlice/agLzRun (perf stats wrappers; agSlice/agLzRun honour __agAll), k61Table (1500 ms cache),
   ser / skSnap / panelScrollKeep / accrSync / kitStatFx / ksfxDrop (UI) — check each for a branch on elapsed time.
3. Proof plan unchanged (Foreman's): seed 3 ×5 burn + ×5 idle identical R sequence (cmp of `grep ^R`), one-world seeds 3+7 ×5 PASS; burn = `node -e 'for(;;){}'`
   ×3 (script /home/user/wt/burn.js; kill with pkill -f burn.js).
r5 6daf32a0 gate rows (~21:00Z): kit-std-scan Fold+iPad PASS, 23 rules 0 · coop-e2e run 1 = 143 ok + 1 FAIL «ipad #next enabled» (bkey 6-2; the same row seat 1 saw once
on 6c72039e) · e2e RERUN = 140 ok + **3 FAIL**: «after week 3: the same world on both seats» (n 28: R#1.staff.#s2.spyFor A=4 B=null, svtK …), «R10RV after rejoin:
maid names + Hoàng hậu với X same on both seats» (onlyA 4:Thúy Lũ:-9 / onlyB 4:Thúy Lũ:0), «host: a free moment to check the #next heal» (Chờ hảo hữu…).
→ r5 is NOT RV-clean until an A/B: SEAT 3 FIRST runs coop-e2e (COOP_B_BANHOA=1 COOP_B_ORIGIN=tt, local worker from each tree) on LIVE 3046dde8 vs r5 ×2
interleaved. N14 touches only jbal/jbal2/jmgid (own-hand offset) + tests — a staff.spyFor world split is unlikely to come from it, but unproven. Logs:
/home/user/wt/e2e-r5.log, /home/user/wt/e2e-r5b.log (container-local).

## SEAT 3 — B-COOP-N14-3 = session_01N1tNP3FtwuFAK4Rjxnxv1H (opus); START_CTX ≈ 5 % of 1M (get_session reads 0; estimate) → roll at 45 %, ceiling 60 %; depth 7 (limit 8)
PRIORITY #1 CHECK ('figPick f88Draw rnd67 agLzRun k61Table'): OD 0 | ledger 0 | main 0 new | review/* review/coop-seed3-drift a9559f2e (seat 2 WIP, reused: probe wait + tracer) | claims = this seat (Foreman B c6 → c7 session_01N1tNP2L8uvGXQ9qNqjQPxz).
KIT CHECK: reuses no UI part — no render / kit code changed (game RNG plumbing + tests).
LAWS TOUCHED: 1 (both seats roll one life from one seed), 4 (no BAL key added/changed; one-core-guard PASS), 6 (one world for both players), 11 (whole-family scan below), 12 (e2e = Fold host + iPad guest), 13.

### JOB 1 — N14 r5 6daf32a0: coop-e2e A/B vs LIVE 3046dde8, INTERLEAVED (COOP_B_BANHOA=1 COOP_B_ORIGIN=tt; local wrangler dev workers :8799 LIVE tree / :8798 r5 tree, coop/worker identical)
| run (order) | LIVE 3046dde8 | r5 6daf32a0 | seed3-drift-r2 409dcdea (= r5 + fix) |
|---|---|---|---|
| 1 | 143/143 | 142/143 FAIL «after rejoin: the same world on both seats» R#1.spc.rel:me A=0 B=-0.003 | — |
| 2 | 143/143 | 143/143 | — |
| 3 | 143/143 | 143/143 | 142/143 FAIL «after week 3: the same world on both seats» R#8.emoH.* (feeling causes order) |
| 4 | 142/143 FAIL «week after rebirth advances» (A «Chờ hảo hữu…», sent 3) | 143/143 | 143/143 |
Seat 2's three r5 FAILs (R#1.staff.#s2.spyFor, R10RV maid names, #next heal) did NOT recur in 4 r5 runs; every red row is a different record each run.
VERDICT: PRE-EXISTING LIVE flake family, not N14. «same world on both seats (coop-host-lag family)» + «week after rebirth advances» are documented LIVE-own flaky
rows (reports/rv-163k.md L36/L46 «LIVE-own flaky fail», coop-qcard.md L42 PRE-EXISTING, night-ledger.md, charge-trinh-punish-review.md, robot10-E-fixer.md), and LIVE
failed one row of that family in this same interleaved run (run 4). N14's diff touches only jbal/jbal2/jmgid (own-hand offset) + tests — no co-op sync / merge path.
→ r5 6daf32a0 RV READY to RV-15 (gates of r4/r5 rows above stand: cal-p2c 12/12, coop-keepgap 7/7, one-core PASS, one-world PASS, kit-std Fold+iPad PASS 23 rules 0).

### JOB 2 — B-SEED3-TQ-DRIFT: fixed in the GAME → **review/coop-seed3-drift-r2 409dcdea** (code 1b6bf7c1 + rebuild 409dcdea, on r5 6daf32a0)
(new branch: review/coop-seed3-drift a9559f2e sits on r4; restacked on r5 so N14 lands first, then this; old one = stale)
Root causes found with the draw tracer (dev/test/coop-one-world-tr.js: every seeded draw `R <callers>`, clock reads `P`/`D`, now also every log line `L` and env NOFIGS):
- A (asset arrival): face pickers drew the world stream only once their list had come, and a data-dependent number of times. FIX: dev/build/jfacerng.js (new, loaded
  LAST in assemble.py, after jcoophl/jnolock) runs every OUTERMOST face picker on a face stream — inside nlRun NLR.face (j52's), else nlRng(hash(life seed S.ctxSeed |
  picker | person id/sid/name | faces taken)); ctxSeed is never drawn there (before it exists: hash of her name/pid/origin), so faces stay replayable too.
  Also render-time figPick (figFor) no longer draws the world stream (render timing = wall clock).
- B (CPU): jagday agLzRun cut its staff batch on wall clock even under window.__agAll (its contract: all at once) → repaint + agTickX fell at CPU-dependent
  points. FIX: no time break under __agAll (one batch). Real play keeps the frame budget (perf law).
- C (found here; the «idle conceiveCh vs burn pick<deal» seat 2 saw): j67 rnd67 (her story road → BAL.orig.art start arts → artActs → deal pick) draws crypto, also
  inside a seeded rolled life → the same seed gave a different road / arts / deck (a real co-op risk: jcoopthinb core() rebuilds a life from K.seed). FIX: j52 nlRun
  adds NLR.story (seeded), rnd67 uses it inside a rolled life; outside, crypto as before (story variety by design). The probe seeds crypto.getRandomValues from SEED
  (a story roll outside a life is not a world-stream draw).
- k61Table 1500 ms Date.now cache: NOT a stream source — it draws nothing; a rebuild only (re)issues j61 keys, world people are keyed from stable identity
  (flight-sid-rebirth b), «x<n>» only for her own people. Left unchanged (a state-keyed cache would let a new stranger's name reach the screen unmasked); PROOF:
  under the 3-core burn its cache hits/misses differ while the R sequence is identical 10/10 (below).
Law 11 whole-family scan — `node dev/test/face-rng-scan.js` (new): every function that draws AND reads a late list (FIGS/FIGIX/FIGXR/KCHY/FAV/figxReady/figxLoad):
| caller | gate | before | after |
|---|---|---|---|
| j88 f88Draw (via figPick) | FIGS | world stream, 0/1/2 draws | face stream (FRNG wrap) |
| j88 f88Carry / f88FreeMaid | FIGS | world stream | face stream |
| j39 figPick (+ j96 tm96, jselxday girls, jcoophl, j52 wraps under it) | FIGIX | world stream (j52 only inside nlRun, under later wraps) | face stream, outermost |
| j17 drawF / j25+j35 faceFor | FAV (Image onload) | world stream | face stream |
| jfigx figThPick | FIGS | world stream | face stream |
| jkc3 kc3Fid | FIGIX | world stream | face stream |
| jstaff giveFace (closure) | FIGS | world stream | face stream (frngCall in place) |
| jht qnFid (closure) | FIGIX/KCIX | world stream | face stream (frngCall in place) |
| j66 __nlInner her pid | f88Keys (FIGIX) | world stream | face stream |
| j39/j88 figFor (render) | FIGS | world stream via figPick | face stream via figPick |
| jagday agLzRun | wall clock (3 ms) under __agAll | batch split by CPU | one batch |
| jagent agSlice | wall clock | honours Q.all already | unchanged |
| j67 rnd67 (road, chapters, f14Shift) | crypto (unseeded) | in nlRun too | NLR.story inside nlRun |
| j61 k61Table | 1500 ms Date.now | no draw (keys only, her own) | unchanged (proved) |
| jmem chooseM CTX 6 s | wall clock | no draw; her click's memory window (never in a world roll) | unchanged, flagged |
Scan result: PASS face-rng-scan: 6 asset-gated drawing functions, all on the face stream (+ j88 / j66 inline ones above, wrapped).
PROOF on 409dcdea (seed 3, coop-one-world-tr.js, `cmp` of `grep ^R`):
| run | idle ×5 | burn ×5 (3 × `node -e 'for(;;){}'`, 4 cores) |
|---|---|---|
| R draws | 34778 ×5, PASS ×5 | 34778 ×5, PASS ×5 |
| R sequence == idle-1 | 5/5 | 5/5 |
Before (r4 tree, same harness): 2 runs → 35201 vs 34574, first diff at draw 2610; fix A → 9460; + deterministic face base → 21565; + rnd67/crypto → identical.
NOFIGS (all figure lists emptied) vs loaded: identical R sequence, 34778 = 34778 (world draws do not depend on asset arrival).
coop-one-world gate seeds 3 + 7 ×5: **10/10 PASS**. one-core-guard: PASS (fails 0). coop-e2e = LIVE: table above (2 runs: 143/143 once, 1 FAIL of the LIVE-own
same-world family once — LIVE failed the same family's rebirth row once in the same interleaved round).
→ RV READY review/coop-seed3-drift-r2 409dcdea to RV-15.

### Stale branches for LB-1 / MAIN after land (no deletes by workers)
review/coop-n14-keepgap (c348f7fee), review/coop-n14-keepgap-r2 (94707d07), -r3 (1cac33f3), -r4 (ea0e858f); review/coop-seed3-drift (a9559f2e, replaced by -r2).

### SEAT 3 state (ctx ≈ 22 %): DONE both jobs; waiting RV-15 verdicts. Container-local: worktrees /home/user/wt/{live,r5,drift,drift2}, traces /home/user/wt/proof, workers :8798/:8799.

### SEAT 3 — TICKET emoH «same world» split (Foreman B c8, from RV-15 REVIEW 7) → **review/coop-e2e-feelgroup b690c2a8** (on stack 409dcdea; test only)
PRIORITY #1 CHECK ('emoH same world FEEL'): OD 0 | ledger 0 | main a2299a71 coop-e2e.js FEEL rule (mk/emo only) | review/* none | reports: coop-host-lag.md L54
(the hhBind emoH fault, fixed), coop-rebirth-resync.md L27 «emoH / mk … test prints as other family; KEEP (already info-only)» — but FEEL = /\.(mk\.\d+|emo)(\.|$)/
never matched emoH / mck: the documented intent was never in the regex. KIT CHECK: no UI. LAWS: 1, 6, 11, 13.
ROOT (not an unseeded draw): every split = the HOST's own act on an NPC AFTER the week merge (stack-3 «Tiếp rồi đem chuyện đi kể», stack-5 / drift2-3 / stack-8
«Tiếp đón nồng hậu» + «được ngươi đối đãi tử tế» gift). An NPC's feeling group (jcoopone EMO_G: emo / mk / emoH / mck) is HOST-ONLY and travels only in the
week merge (jcoopone (2)), never relayed live. The host's new emoH causes are strings → the gate's moved() rule (excuses only NUMBERS the host moved after the
merge) gated them. B's list = A's shifted by the new entries; at the next check they are equal (drift2-3: «after rejoin» no split) → carried, not lost.
Same visit also leaves jshelf p.shn={} (shelfLook makes the map, then drops the key) → an empty-container leaf vs absent.
FIX (test, strict — same rule as the numbers, no blanket excuse): moved() also passes a path of the feeling group (FEELG /\.(emo|emoH|mck|mk)(\.|$)/) or an
empty-container leaf ('{}' / '[]') when it was EQUAL on both seats at the merge AND only the host moved it; new info line «feeling group … carried by the next
merge». Not a self-heal: a guest-side or merge-time one-seat write (the hhBind kind) still gates (equal-at-merge fails), and a lost cause would gate at the next check.
| coop-e2e A/B ×10 interleaved, same build 409dcdea (COOP_B_BANHOA=1 COOP_B_ORIGIN=tt, local worker) | stack test | fix test b690c2a8 |
|---|---|---|
| clean 143/143 | 5/10 | 8/10 |
| emoH split | **3/10** (runs 3, 5, 8) | **0/10** |
| hang «week 1 advanced» (host modal «Kẻ hầu xin đi» never pressed; iPad kdlg/kpk open) | 1/10 (run 2) | 1/10 (run 1) |
| other same-world rows | 1/10 R#1.spc.rel:me A=0 B=-0.005 | 1/10 R#1/R#2 opg.901.*, gLw, gUc (both seats moved) |
Honest note: the host's post-merge act came up in 1 of the 10 fix runs only (chance); direct proof the rule fires = fix run fg-3: 53 feeling paths of the
host's in-week gift excused (mk strings kd/k included), only R#8.shn={} left → empty-container rule added.
Law 11 family (host-only groups that ride the merge, per jcoopone EMO_G + jcoopworld HOST_ONLY): emo / mk / emoH / mck → now classified; __mkAt/__mkL →
DERIVED already; HOST_ONLY S keys tn / thIll / cm / men / menG2 / wxDay / nmReg / nmOrd / selxRm → NOT changed (S.wxDay.sk host-mark splits are logged
PRE-EXISTING in coop-qcard.md L42; flag for a follow-up with evidence). OPEN, not this ticket: (a) the «week 1 advanced» hang (both builds, 1/10 each);
(b) opg / gLw / gUc split (both seats moved numbers); (c) spc.rel float -0.005.
→ RV READY review/coop-e2e-feelgroup b690c2a8 (lands on top of the stack).

## SEAT 4 — B-COOP-N14-4 = session_01N1tNP6GZigW5cCVZ42LkDP (opus), depth 1; START_CTX ≈ 3 % of 1M → roll at 43 %, ceiling 60 %
PRIORITY #1 CHECK ('coop-hang|jmort|gLw|gUc|opg|merge3 NOADD'): OD 1 | ledger 0 | claims 8 (this seat) | main 15 (jmort:73, merge.js, jcoophl NOADD) | review/* review/coop-hang-probe b12956e5 (reused: probe), review/coop-seed3-drift-r2 409dcdea (reused: its probe's crypto seeding + FIGS wait) | reports f-onecore-5.md L47–50 (F-RV20 root), seat 2/3 above.
KIT CHECK: reuses no UI part — logic only (co-op merge + host op apply + relay list) + tests; no size / layout hunk → no SIZE OK needed.
NOTE: «SEAT 3 → SEAT 4 HANDOVER» c29915de was never pushed (not on the handover branch); worked from FOREMAN_B_STATUS L2263 + seat-3 OPEN list.
LAWS TOUCHED: 4 (no BAL key), 6 (one world), 11 (whole family, tables below), 13.

### JOB 3 (MAIN 224) — jmort:73 court official reused → **review/coop-court-gen 9c0e92a7** (on LIVE 8424b65f; code ae94fe64 + rebuild)
Root (F-RV20 confirmed by a real-life test): jmort kill reuses S.court[k] for the successor (af = {}, .gen + 1). A guest's row / number on the dead man
(af[902], a delta she moved this week) was merged ONTO the successor on BOTH co-op roads: (1) the week merge, server merge3 (guest-added key / numeric add);
(2) the host applying her live op, jcoopthinc m3 (TH.C.m3). FIX (one rule, both roads): the host's person whose .gen moved since base (and the guest's did
not) stands whole. Family scan (law 11): `grep '\.gen=' dev/build` → jmort:73 is the ONLY in-place person reuse with a generation; S.maid / staff are NEW
objects (new sid → id-array merge), rivals keep their object and die (alive=false) — no other member.
Co-op Worker CHANGED (coop/worker/src/merge.js): lands → coop-worker.yml auto-deploys on main (its merge.test.mjs runs first).
| test | LIVE 8424b65f | fix 9c0e92a7 |
|---|---|---|
| dev/test/coop-court-gen.js (new; real life, game's own mortKill, both roads + Thái y control) | **FAIL 5/7** (week merge: successor af {902:-8}, kh 7 vs host {} 5; live op apply: same) | **PASS 7/7** |
| coop/worker/test/merge.test.mjs (+ court case) | FAIL (AssertionError) | merge ok |
| coop-one-world, crypto + FIGS seeded probe (409dcdea's seeding, NOT its PID-map leaf rule), seeds 1–10, interleaved | 10/10 PASS | 10/10 PASS |
Honest note: with crypto seeded no seed 1–10 reaches the year-end Tổng quản death (F-RV20's 4/17 were crypto-unseeded runs); the drift's game-path proof is the
targeted coop-court-gen test (FAILS on LIVE). The probe's own crypto seeding + PID-map rule already ride the coop stack 409dcdea (lb1-83) — not redone here.

### JOB 2 (seat-3 OPEN b) — opg / gLw / gUc «both seats moved» → **review/coop-pace-noadd 0e38121d** (stacked on coop-court-gen)
Root: the jealousy / dislike / oán PACE keeps day STAMPS and fraction CARRIES on the NPC (j1 ghenUp v.gUc, pgUp v.pUc; joanpace v.gLw, v.pLw, x.agw{who:day};
j28 v.gcc, v.pcc, p.occ{who}; joanpace h.agc{who}). merge3 treated them as AMOUNTS: both seats moved in one week → A + (B − base): proved
`merge3({gLw:10,gUc:.2},{14,.5},{13,.7})` = **gLw 17** (a day neither seat saw) and **gUc 1.0** (a carry ≥ 1 = one extra point on the next rise). opg/opa/opz
(arrays) were already host-wins. FIX: these 9 keys join NOADD in merge.js AND the same list in jcoophl (relay: the host's value goes live, as the other
state numbers); the per-person maps agw / agc / occ pass the rule to their entries (NOADDM). An amount (suc) still adds; a value only the guest moved still lands.
| test | LIVE | fix |
|---|---|---|
| merge.test.mjs pace case | FAIL «gLw» | merge ok (+ vault ok, seat ALL OK) |
| coop-e2e A/B (local worker per tree) | running | running |
Deeper (NOT done, needs a ruling — co-op canonical change): ghen is a per-viewer row (VIEW/ROWS rel/oan/ghen/ev), but its pace side-state and HER jealousy
v.pg (+ pUc/pLw/pcc) are single world scalars, so both seats still write them (the gate can still show «both moved» between merges). Full fix = add them
to the per-viewer rows (jcoopthin ROWS, jcoophl VIEW, jcoopworld canon, NET_OWN, e2e __wFlat) — FOR FOREMAN B.

### JOB 2 add-on — RV-19 ticket «guest act on the successor same week dropped» → review/coop-pace-noadd **6d278d71**
"gen" joins NOADD (merge.js + jcoophl relay: the guest sees the successor's generation live); guest gen = host gen ≠ base → the man is merged from a fresh base
{gen}: her act on HIM lands, the old man's rows never return, the host's numbers win a clash. merge.test (new case) ok, coop-court-gen 7/7.
JOB 2 coop-e2e A/B (local workers: LIVE tree :8799, pace tree :8798; COOP_B_BANHOA=1 COOP_B_ORIGIN=tt):
| build | clean 143/143 | other rows (all LIVE-own families) |
|---|---|---|
| LIVE 8424b65f, 19 runs (L1–L20 less L12 harness-exit) | 12 | emoH/dlog/ky.got same-world 2 (feelgroup b690c2a8 not on LIVE), «#next enabled» 1, «#next heal» 1, fidUsed maid faces 1, tl2 same-world 1, week-1 hang (variant A) 1 |
| pace 0e38121d/6d278d71, 7 finished (P1–P7) | 4 | «#next enabled» ×2 in one run (= LIVE L10 row), week-1 hang variant B 1 (P4, below), P3 rc 2 = died early while its worker hot-reloaded my 6d278d71 edit (not counted) |
No new row family on pace; the opg/gLw/gUc «both moved» row did not show in 26 runs on either build (rare: seat 3 saw it 1/10).

### JOB 1 — co-op hang: TWO variants
**Variant A = GAME FAULT, FIXED → review/coop-queued-paint b02d31f8** (on LIVE 8424b65f; own unit; co-op Worker unchanged)
Repro LIVE L15: GUEST (iPad, cung nữ road) week 1 end held «endHold Q1», Q = [jsummon «Việc chủ sai»], #modal HIDDEN — no card on screen.
Root: jptime's nextBuoi / spend wrappers run ptTick AFTER the step painted; ptTick → ptOrdTick → jsummon smShow pushes the answer card into Q and NOBODY
paints it. Solo, jdayq's outer nextBuoi wrapper paints it (dqUi), but dqUi is OFF in a co-op room (and for bots: QC-2b's solo leftover «Việc chủ sai»
card on lb1-ccg r1 is the same fault) → the week end waits for an empty Q for ever = both seats stuck. Deterministic single-page repro (no room needed).
FIX: ptTick paints a card it queued while #modal is hidden (showModal; its gates — jdayq activity hold, jnf night choice, jdlgs scene — still decide when).
Family scan (law 11, inside the test): every step wrapper (nextBuoi / spend / endTurn) whose after-step body queues a card → j92 endTurn pushDil (paints
itself), jptime spend + nextBuoi (ptTick = the painted door) → 0 unpainted.
| dev/test/queued-paint.js (new; real cung nữ life, real errand + ptErrFrame, co-op switch on) | LIVE 8424b65f | fix b02d31f8 |
|---|---|---|
| errand card the after-step tick queued is ON SCREEN | **FAIL** (Q [Việc chủ sai], #modal hidden) | ok |
| a card already on screen stays top | **FAIL** (hidden) | ok |
| control (nothing due → nothing opens), family scan, page errors | ok | ok |
| total | **FAIL 4/6** | **PASS 6/6** |
coop-e2e on b02d31f8: running at handover (Q1… under /home/user/wt/hang, container-local).
**Variant B = OPEN (seat 3's original shape)** — P4 (pace tree, before b02d31f8; the shape seat 3 saw on LIVE): the GUEST's card «Thường tại … quở mắng»
(jnf Q cnvScold) IS on screen with 3 option cards, body «kscn-on kbh-modal kdlg-on», guest «endHold Q1»; the bot never pressed it; HANGPROBE: the element
ON TOP at the options is **#kxcatch** (jk4 KIT 32.10, the tap catcher of the result card #rtoast). Suspect: a catcher left over a dialog — if its __close is
null while it is shown, shut() returns early and it never hides = it eats EVERY tap (a real play-stopper). Unproven. Next: at the hang, dump #kxcatch
(hidden, z, __close, __card id / visibility), #rtoast classes, kdlg-on; then a real mouse click on an option.
Also seen: L12 = harness only (all 143 rows done, the process did not exit; the probe's clear() freed both seats).

### SEAT 4 → SEAT 5 HANDOVER (03/12 ~16:40Z; ctx ≈ 37 % of 1M, roll line 43 %)
Branches (all pushed): review/coop-court-gen 9c0e92a7 (RV-19 PASS; carry PASS lb1-ccg ef2c7576; QC-2b perf pending) → review/coop-pace-noadd 6d278d71
(stacked; RV READY sent to RV-19) · review/coop-queued-paint b02d31f8 (own unit, on LIVE; RV READY after its e2e).
OPEN for seat 5: (1) the e2e of b02d31f8 (/home/user/wt/hang/Q*/log.txt if the container lives; else re-run: `cd coop/worker && npx wrangler dev --local
--port 8799`, then `COOP_B_BANHOA=1 COOP_B_ORIGIN=tt node dev/test/coop-e2e.js <out> http://127.0.0.1:8799` ×5 vs LIVE) → RV READY coop-queued-paint;
(2) variant B #kxcatch (above); (3) deeper JOB 2 per-viewer pace rows (needs a Foreman ruling, see JOB 2).


### SEAT 5 (B-COOP-N14-5, session_01N1tNP4Kp7pkNbrfmwmUxDf, depth 2, START_CTX ~4 %) — 03/12 ~18:40Z
PRIORITY #1 CHECK: seat continues existing work — SEAT 4 → SEAT 5 handover above; FOREMAN_B_STATUS ~16:37Z; no other worker on co-op hang / coop-queued-paint.
- Restack: b02d31f8 → **review/coop-queued-paint-c1d** on LIVE c1d9d1bd (force-push to the old name refused by the auto-mode classifier; old branch untouched).
  a3596d6d = the restack; **f28287fc = HEAD** (new, below).
- e2e run 1 on a3596d6d found the SAME hang family through another door: HOST «cyFree 3 → endHold Q2 → endHold Q4», Q[0] «err:Việc chủ sai»,
  #modal hidden (a showModal gate held the card, the gate lifted, nobody repainted; ptTick door alone was not enough) → week 3 never folded (10 FAIL).
- Fix (law 11, whole family): jcoopworld **qPaint()** called from tryEnd whenever the co-op wait (week end / pendBuoi / wantB) holds on a non-empty Q:
  #modal hidden + no scene (kscn-on) + no dialog (kitDialogOpen(), not body.kdlg-on which lags a frame) → showModal() (its own gates still decide);
  one try per top card per **BAL.coopTm.qPaintMs = 1000** (law 4); the existing 2.5 s held-end beat re-runs it when a gate lifts. window.coopQPaint for tests.
- dev/test/queued-paint.js **9/9** (new rows: a scene keeps the card waiting; the held end paints a card nobody painted; static: tryEnd goes through qPaint).
  LIVE c1d9d1bd FAIL (4/6 + coopQPaint missing).
- coop-e2e (local wrangler :8799, COOP_B_BANHOA=1 COOP_B_ORIGIN=tt, logs /home/user/wt/hang5/*, container-local):
  | tree | runs | result |
  | a3596d6d (ptTick door only) | 1 | 125 ok / 10 FAIL — the host hang above |
  | **f28287fc** | 5 | 143/0, 143/0, 143/0, 143/0, 143/1 («ipad #next enabled» = known LIVE L10 row) — no hang |
  | LIVE c1d9d1bd | 4 | 142/2 (world diff after week 3 + «ipad #next enabled»), 143/0, 143/0, 143/0 |
- Variant B (#kxcatch over card options): WIP probe **review/coop-kxcatch-b** (dev/test/kxcatch-dead.js, seeded fuzz of result card / hold / tap /
  dialog open-close, invariant «catcher shown ⇒ its card seen + close set; never over open dialog options»). Found only the kmUp fade-in transient
  (catcher over a card at opacity 0 for < 700 ms, normal). No stuck catcher reproduced; dialog coverage still thin (onDlg 1). OPEN.
- **Variant B = NOT REPRODUCED** (time-box 45 min, Foreman B 18:11Z). Probe review/coop-kxcatch-b d6918093 `node dev/test/kxcatch-dead.js [runs] [steps]`
  (KXDBG=1 = per-step trace): boots a life, closes scenes (.kscn tap) + hides #kmrew, then a seeded mix of resultShow (real RKEY change) / held card
  (RF.held + kres-hold/front) / pointerup on #kxcatch / Q.push+showModal({t,h,opts}) / Q.shift+showModal / waits 0 ms · 1 frame · 120 · 450 ms;
  check after 2 frames, a candidate re-checked after 700 ms (kmUp fade-in starts at opacity 0). Runs 30×30, 40×40, 20×30: PASS, 0 stuck.
  Dialog coverage stays thin (a held card defers the next card by design: RF.wantModal) — honest limit of the probe.
  Code read (jk4 KIT 32.10): every path that hides the catcher also nulls __close together (kitCatchOff, the card-gone MutationObserver, shut's 400 ms
  timer), and both kitCatchOn callers pass a close → no path leaves a SHOWN catcher with __close null. Worst real case = ONE swallowed tap
  (shut closes the card), not a dead screen. So P4's «#kxcatch on top of the options, bot never pressed» is most likely the bot (lib/coop-clear
  step 0 taps only a HELD card's «Tiếp ▸»; a plain result card over a dialog with its catcher is not tapped) — unproven; if it recurs, dump at the
  hang: #kxcatch hidden/z/__close/__card, #rtoast classes + opacity, body kdlg-on, then a real mouse click on an option.
- Seat 5 now IDLE, on call for B-RV-20 fixes on coop-queued-paint-c1d.

### SEAT 5 — TICKET T5 «after rejoin: the same world» (03/12 ~22:30Z)
PRIORITY #1 CHECK: T5 from b-rv-20.md REVIEW 2 | main a98f9b96 | review/* cqp-a98 (READY), coop-emo-seat (landed, emo group host-only), lb1-ccg (S.court gen, other family) | claims this seat.
- LIVE a98f9b96, deployed Worker, 5 runs (3 plain + 2 COOP_EMOTRACE): 143/0, 142/1, 142/1, 142/1, 143/0 — the FAIL rows are «after week 2/3: the same
  world», always the HOST ahead: R#n.emoH two causes from a host visitor-card act («Tiếp đón nồng hậu» / «Tiếp rồi đem chuyện đi kể…»), base = merged C.
  → LIVE FAULT (one-world family). The «after rejoin» row itself: 0/5 on LIVE.
- Root cause (hlog in wdiff.txt): jcoophl relays host world writes only on a trigger list (faces, net, house, ask, week); a host act / NPC tick
  with no trigger stayed on the host until the next merge.
- Fix branch **review/coop-rejoin-world-a98** (stacked on cqp-a98 6af3f027; shares the BAL.coopTm line):
  r2 3afb6e99 = host render books one check (soon "step", never pushes a pending timer back) + host check BEAT BAL.coopTm.hlBeatMs 2500
  (check sends only what changed, ~10 ms); r3 **669d07f0** = lazy servant origin/look (j29 servMeta) + lazy clan (j10 clanOf) from a fixed
  hash of the person (wdHash), not pick() — r2 runs showed the GUEST ahead after rejoin (R#1.staff.#s22.org/.imp, a card now painted on the guest
  read the servant first). Scan: the other `x.f=x.f||pick(` lazies (j53 ktInit kid, jcmaid maid) are her own people, not world.
- e2e (deployed Worker; logs /home/user/wt/t5/*, container-local):
  | tree | runs | «same world» FAIL rows | other |
  | LIVE a98f9b96 | 5 | 3 (host ahead, emoH) | — |
  | r1 (render only, on a98) | 5 | 1 (host ahead) | 1 host hang = queued-paint (a98 has no cqp), 1 «buổi 0:3» |
  | r2 3afb6e99 | 6 | 3 «after rejoin» (guest ahead: staff org/imp ×1, S.fidUsed maid faces ×1, spc.rel:me ×1) | — |
  | **r3 669d07f0** | 6 | **1** (R#3.spc.rel:me number −0.233/−0.323) | 1 guest stall on the «Chương 2 khép lại» stage card (kstg, ✕ only; bot does not close it = harness), 1 CORS image console error (infra) |
- coop-emo-seat 25/25 (r1). queued-paint.js 9/9 (r3).
- OPEN / follow-ups: (a) spc.rel:me number drift (1/6 r3, 1/6 r2) — a viewer-relative number; family not traced yet; (b) S.fidUsed maid face
  reserve lost at rejoin (1/6 r2, existing rsvSend path); (c) coop-clear bot vs the kstg chapter-end stage card (seen r3 guest + seat-5 fix1 host).
