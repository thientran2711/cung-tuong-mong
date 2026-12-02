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
