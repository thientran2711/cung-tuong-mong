# B-COOP-THING — review/coop-thin-g-land ec88b0e2: SUPERSEDED or MISSING on LIVE (+ Part H plan)

PRIORITY #1 CHECK ('coop-thin-g|presence-reload|fix-3-r5|coop-week-wait|stepQ|THINMAX|coopGuest|houseWire'): OD 1 (L1489 thin-guest order A→H, VERBATIM below) | ledger 0 | claims CLAIMS:413 (thin-g-land PASS LAND READY, never landed) | main 6 (only test-bot clear() lines cite coop-thin-g-f1; LIVE 30dda528 co-op housing) | review/* 8 (coop-thin-g, -f1, -f2, -land ec88b0e2, -r1..r4) + the 3 land links | archive 0 → reused; nothing rebuilt.
Worker session_01N1tNP3j5pTD3xiRZGHah8g B-COOP-THING (opus), depth 2 (limit 8); coordinator Foreman B ROOT 4 child 1 session_01N1tNP2EjEdha3k5SnpevPV. START_CTX ≈ 3 % of 1M → rollover ≈ 43 %, ceiling 60 %.
LIVE at check time = **14ff770d** (LC44 coop rebirth-resync PUSHED by MAIN 212 ~03:49Z → the LC44 item is LIVE, nothing to do for it).

OD L1489 (VERBATIM): "Ok, bắt đầu làm theo cái thứ tự mà bạn chia ra để chuyển dần qua số 2 á." → GO for the co-op thin-guest migration in the audit order (reports/coop-thin-guest-audit.md §3): A foundations → B life/rebirth on host → C world read-only on guest → D remote dialogs → E buổi + night on host (after night-final + coop-contest-fix are on main) → F her acts as intents (F1–F6) → G week end on host → H reconnect cleanup. Each part ships alone behind room flag C.thin, deletes the guest's old computation for good, both seats tested, tripwire count reported. Also confirmed to owner: SOLO play is untouched (thin guest applies only inside a co-op room).

## STEP 1 — method
Per link L = (previous land → this land) I took every added source line (`git diff -U0`, > 8 chars, generated index.html / sw.js / assets.json left out) and looked for it on LIVE 14ff770d in the same file (line-exact scan). Then every behaviour was checked by hand on LIVE (file:line) — LIVE may hold the same behaviour written differently.

| link | head | added lines found on LIVE | files absent on LIVE |
|---|---|---|---|
| (1) coop-presence-reload | 8d5fa1fd | 0 / 274 | presence.test.mjs, coop-presence-reload.js |
| (2) fix-3-r5 | 83702d7b | 8 / 212 (jpal only) | coop-house-unit.js |
| (3) coop-week-wait | 04a45597 | 2 / 898 | ranges.gen.js, gen_coop_ranges.js, jbalpr.js, range.test.mjs, coop-week-wait.js, coop-cal-rebirth.js, coop-qkind-scan.js, km-red-end.js, coop-range-identity/-scan.js |
| (4) coop-thin-g-r4 (= F5 + hostnull + F6a + F6b + G, stacked) | ec88b0e2 | 7 / 2344 | jcoopthing.js, jcoopthinf6b.js, coop-thin-g.js, -f5/-f6/-f6b/-hostnull/-uiscan/-g-perf/-g-reg.sh, coop-mgout-scan, coop-npw-coop, coop-rdiff-scan.py |

## STEP 1 — behaviour table (SUPERSEDED = on LIVE in another form · MISSING = not on LIVE)
| part | behaviour | LIVE 14ff770d | verdict |
|---|---|---|---|
| 1 presence | Worker stamps every seat view `ps` (monotone clock) | coop/worker/src/index.js: no `ps` | MISSING |
| 1 | `who` (ask the room's view) / `here` (re-announce after room reply) | no who/here in index.js / jcoop.js | MISSING |
| 1 | newest socket wins: a buried/replaced socket closing late never marks the seat absent | index.js:97-100 bury() marks `gone`, but late close still counts | MISSING (part) |
| 1 | buried socket that writes hears `error gone` + closed (today dropped SILENTLY) | index.js:161 `if(!seat‖at.gone) return` | MISSING |
| 1 | client keeps newest view, `who` every 5 s while friend away / 30 s else, rejoin on gone / own-seat-away / closed-unseen socket | jcoop.js: none | MISSING (P89H «đang vắng» deadlock cure) |
| 2 fix-3-r5 | friend's whole house (resHall/palLone/palWait) rides her blob | jcoopworld.js:48 LOOK has them (LIVE 30dda528) | SUPERSEDED |
| 2 | no seat's palFix / j95cCap re-houses the friend entry | jpal.js:38-86 `!v.coop` guards; j95c.js:71 | SUPERSEDED |
| 2 | her house rides the live `pos` relay (houseWire = house her own seat honours, houseIn, houseSettle → palFix now) | no houseWire/houseIn in dev/build | MISSING |
| 2 | NPC face-to-face harm finds the friend where she IS (jagent agAt → whereOf for p.coop; jagday agAt skips her) | jagent agAt: no coop branch | MISSING |
| 2 | ONE HOUSE list shared jcoopworld ↔ jcoophl | jcoophl keeps its own list | MISSING (small) |
| 3 week-wait | ONE carry rule stepQ: committed night / room buổi step / clock end carry a telling-only panel, a real choice holds (F P89H / E 6ZG9) | jcoopworld.js:1003-1015 nCheck still holds on bare `Q.length` | MISSING |
| 3 | robot-coop-fix-4: host's own commit = his go (`ngo self`) | not in nCheck | MISSING |
| 3 | jdayq dqHoldC() gating at the 2 act-hold sites | no dqHoldC | MISSING |
| 3 | fix-6: Worker merge.js value RANGES (ranges.gen.js from BAL via gen_coop_ranges.js, jbalpr.js) | merge.js no ranges | MISSING |
| 3 | coop-night-live (night gate), fix-5 (km-red-end), jcooptimer/j1/j8/j93 edits | absent | MISSING |
| 3 | LIVE overlap noted: 78652f5e «one heartbeat retries every pending seat step» + 11446a4b (heartbeat not on night flags) | jcoopworld heartbeat | different family (retry of a lost step), does NOT cure the Q.length hold |
| 4 thin F5 | mini-games as score intent (KG82/TOIL per context) | jcoopthinf.js w/o F5 block | MISSING |
| 4 hostnull / F6a / F6b | host-null guards, the rest-of-tripwire intents (jcoopthinf6b.js) | file absent | MISSING |
| 4 G | her week end + month on the host (jcoopthing.js, CW.gWk/gNight/gEmp, coopGuest() in 29 seat guards, Worker host-only tick at 13, guest `end` refused) | THINMAX = 9 (index.js:15), no coopGuest() | MISSING |
| 4 | test bots: coop-clear.js TAP rows (Luân hồi «Bỏ qua», jfocus «Tiếp ▸», #ov mini game) | dev/test/lib/coop-clear.js:3-14 | SUPERSEDED (test only) |
| LC44 | coop rebirth-resync 14ff770d | = LIVE HEAD | LIVE |

**Verdict: NOT superseded.** Only fix-3-r5's blob/palFix housing half and test-bot clear() rows are on LIVE. Everything else of the 4-land stack is MISSING, incl. the two owner-deadlock cures (presence + week-wait) and all of thin F5..G.

## STEP 2 — plan (branch review/coop-thin-g-relive-r1 on LIVE 14ff770d)
ONE re-merge of ec88b0e2 onto LIVE (the 3-way merge carries only the missing lines; superseded halves resolve to LIVE's form): fix-3-r5 housing = LIVE 30dda528 rule (LOOK + `!v.coop` guards) kept, branch's houseWire relay + agAt-whereOf added on top; nCheck = ONE gate (LIVE flight-coop-sync + rebirth-resync whereWait/dateFix + week-wait stepQ + part-G guest/gNight lines); index/sw rebuilt; Worker THINMAX 13 + presence + ranges (deploy at land). Gates: Worker npm test, coop-e2e SWAP0/1 (THIN 13), coop-week-wait, coop-presence-reload, coop-night, coop-thin-g g4/g4s, LIVE's coop-rebirth-end / coop-hang-e / gift-reload (LC44's) on the merge, quickcheck ALONE, Fold 755x1000 + iPad 1180x820 2-seat run.

## PART H — plan (NOT built: not small; depends on G being LIVE)
Audit §3 row H: «Reconnect = full snapshot + cleanup» — reconnect/rejoin from any device = full host snapshot; DELETE wkIn / re-end / re-bend, Worker seat/seatd storage, CW.snap/restore; twin rule keeps only the socket part; PROTOCOL.md rewritten. Risk: a delta on a stale snapshot (version check guards). Tests: COOP_RECONNECT, sleep/wake, rejoin from another device, reload mid-dialog, host drop + return, coop-twin. Leftovers G handed to H (coop-thin-g.md «FOR H»): device-ledger replay on her phone (G.dev keys ctm-e68h, ctm-phucduyen), Tranh ghế Vòng 1 mini game = score intent on her phone (today dice), ONE contest board (G21), «live» cards → real pids (G.liveK), world-window tick effects on her entry as deltas. Size M (1 worker + BIG co-op reviewer), only after the relive land + Worker THINMAX 13 deploy are LIVE and steady. → STOP for MAIN 212.

## STEP 2 — BUILT (not RV READY): review/coop-thin-g-relive-r1 d77bb63a (= LIVE 14ff770d + 2 commits; 0 deleted files)
Method: ec88b0e2 vs base 5e013076 applied with `git apply -3` (a plain `git merge` saw TWO merge bases 5e013076 + 43cf5434 and gave ~200 false conflict files). 30 hunks / 20 files, each ONE rule:
| file | resolution |
|---|---|
| jcoopworld nCheck | LIVE flight-coop-sync + rebirth-resync comment/whereWait + part-G `gG` guest line + `gW&&host&&CW.gNight` + week-wait `stepQ("night",…)` with LIVE `dateFix("run")` inside + fix-4 trace |
| jcoopworld onBuoi | week-wait stepQ("buoi") + LIVE SELSCENE-15 showModal on hold |
| jcoopworld nightEnd / tryEnd / G_NOADD / snapSave | token 3-way (both kept); snapSave = LIVE slotPut/saveBlocked + `if(!gG())seatPush` |
| jpal | LIVE pcSort seat-stable rule = SAME rule as fix-3-r5 byP (friend never moved, host's player keeps) → LIVE kept (superseded) |
| j95c | LIVE (same `!y.coop`) |
| jdayq | token 3-way: dqHoldC at dqPull + act-hold sites (week-wait) on LIVE SANGBUOI r4 |
| j1 / j8 | LIVE stat-pace spG kept + BAL.personRange (jbalpr) clamp |
| j23 / j83 / jrcp / j92 / jveil / jkc2 | branch named ends (artLessonGain, wkLessonEnd, wdGroomEnd, vlCraftEnd/Game, kc2SelGame/End) carrying LIVE BAL keys (artLes.k, lesG/crsAfterW, kStepW, btn.groom.k, btn.veilCraft.k — VL.craftK dropped, ONE key) + LIVE SELSCENE-13 inChoice |
| j34 | LIVE rcpReg generators = ONE card source (branch PEND.ctMid/ctR1/ctR2 dropped; the G «live» path carries them); her-context Vòng 1 = dice guard moved into j34R1Card |
| jts / jcoopthinf6b / coop-thin-f6b | LIVE removed Hội phối đồ (owner 28/11) → F6b section 11 + test case H dropped; Hoa đăng split (tsDenEnd) + invAdd |
| jtoil | toilFinShow carries LIVE dem + dung rows |
| jrcv / jdis / jworld / jbal2 / assemble | branch coopAccepted + LIVE rcvLine; wwc pid on LIVE worldCardK; mgSc; + jbalpr.js |
| tests | LIVE __koptsOn + branch visible #mr filter; coop-clear 5b/5c/6 + mg(); kopts install ×9, lifeWait before press ×8 (LIVE families), G6 stat-pace check |
| tools | coop-range-scan exempt site j67:1594→1596 (same code); ranges.gen.js regenerated |

### Gates (local wrangler dev :8787 of this branch, THINMAX 13; Fold host + iPad guest)
| gate | result |
|---|---|
| coop/worker npm test (merge vault seat stale thin range presence) | ALL OK |
| coop-range-scan / coop-range-identity | PASS / PASS |
| undef-scan | = LIVE (only known `mkPart`) |
| one-core-guard | PASS (0 fails) |
| coop-house-unit / coop-keymove-unit | 52/52 / 11/12 (= LIVE 11/12, same row) |
| coop-thin-g g4 (WEEKS=4) | run 1 24/25 (G1 week 2 transient `inv` 22 vs 21, weeks 3–4 equal) · run 2 **24/24** |
| coop-thin-g g4s | **24/24** |
| coop-presence-reload | **35/35** |
| coop-e2e COOP_B_BANHOA=1 COOP_B_ORIGIN=tt | 120/121 (1 = «after rejoin same world» R#12.evc.902 — LC44's known LIVE row) |
| **coop-week-wait** | **27/34 FAIL A1 / A2 / C** — old ec88b0e2 build + its Worker :8788: **34/34** → caused by the merge with newer LIVE |
| not run yet | coop-night THIN 13, coop-e2e SWAP0/1 plain, coop-cal-rebirth, dayq-hold-coop, coop-hang-e / rebirth-end / gift-reload (LC44's), quickcheck ALONE, real 2-seat Fold+iPad video |

### OPEN — week-wait A1 (the owner's P89H deadlock family: must be closed before RV)
Host dump at «host night ran, his week end is out»: pend true, Q=6 [«Phụ tuyến · Tân quân lập uy · Chương 1 · Hồi 1/2», «Tin trong cung · tổng kết tháng», «Kính sự phòng ghi sổ», «Sứ đoàn vào triều» ×2, «Hỏa hoạn lớn»], **#modal hidden**, qA (reshowQ armed) true, tr «endHold Q10 … Q6» then stuck. Suspects (LIVE parts newer than ec88b0e2): (1) jdlgs side-line scene hides #modal while DLGS.playing (the «Phụ tuyến» card is first in Q); (2) jdayq dqHoldC / DQ hide; (3) LIVE reshowQ / qBlocked. Probe ready: add to coop-week-wait.js line 39 D() `dl:{p:DLGS.playing,c:!!DLGS.cur}` + `dq:{h:dqHoldC(),ro:dqRoomOwes(),qh:dqQHidden(),st:DQ.stat}` and run `ONLY=A1 node dev/test/coop-week-wait.js http://127.0.0.1:8787` (one ONLY run closed its page once — rerun). Fix in the game if a held panel stays hidden (law 3/11), not by the bot.

### Q5 (owner 30/11 ~06:00Z, OD L2913 / L2048 «câu 5 theo khuyến nghị 20-30%»)
Not this stack: mini-game hand-b normalization (jmgcal mgCalShare, BAL.ag.mg2.hand) — keep 25 % (band 20–30 %, a BAL key) of the gap between a player's own b and the median. In a level-13 room her games play on HER phone (F5), so her b stays hers. Told Foreman B: needs a jmgcal seat.

## ROLLOVER HANDOVER (30/11 ~06:55Z; ctx ≈ 40 % est. ≥ START 3 % + 40 % soon) — the COORDINATOR opens the successor
Successor: worktree from `review/coop-thin-g-relive-r1` (fetch it + origin/main, --depth=30), `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`, `python3 dev/build/assemble.py`. 1) close week-wait A1/A2/C (above) → rerun week-wait SWAP 0/1 34/34; 2) run the «not run yet» gates (one browser test at a time; under load the coop tests flake — rerun ALONE); 3) re-merge newest LIVE if it moved (use `git apply -3` from base 5e013076 only for the first land; now plain `git merge origin/main` works: single base 14ff770d); 4) RV READY line «FOR MAIN 214» + send Foreman B. Worker deploy at land: THINMAX 13 + presence + ranges (coop-worker.yml runs on a push touching coop/worker/**). Part H stays unbuilt until this land + deploy are LIVE.

## SEAT 2 — B-COOP-THING-2 session_01N1tNP4W8VVpjhYCKCw7PhR (opus, depth 2, START_CTX ≈ 3 %) — 30/11 ~07:00Z–11:45Z
PRIORITY #1 CHECK ('coop-thin-g|qWait|__fcW|__dfWait|stepQ'): continuation of this report (reused, nothing rebuilt); LIVE merged twice.
Branch **review/coop-thin-g-relive-r1 d1eca1df** (pushed) = d77bb63a + merge LIVE 93b74df9 (3e4f7d7f) + merge LIVE fc86f259 (83a8083b) + 3 seat-2 commits.

### ROOT of week-wait A1 (game, law 11 whole family)
Host stuck with Q «Có người đến» + 2, #modal hidden for ever. Proved with a per-wrapper showModal trace (instrumented build): the jgreet visitor
face-preload wrapper returned at `m.__fcW===1`. The wait lived ON the card (jgreet `__fcW`, jdfv `__dfWait` = 1) and its only end was a timer bound
to that one object → any copy (save + reload, co-op seat queue / snapshot) kept 1 with no timer = hidden for ever (solo too: save during the ≤ 4 s wait).
FIX c1cd08a9: j3 `qWait(m,k[,v])` WeakMap = the ONE store of a card's show-wait (live object only); jgreet «fc», jdfv «df», jdayq dqQHidden read it;
old-save data flags are ignored. Family scan: `grep -nE "(m|Q\[0\])\.__\w+===?1\)return"` → only these 2 flags / 3 sites (jpres __seal = post-show decor).
New test **dev/test/qwait-copy.js**: old code 5/7 (copy + old-save card hidden), new **7/7**.

### A2 (game): stepQ ONE hold rule paints the holding card — a9f2e283
Her night held by «Phòng bị» with #modal hidden: only onBuoi (SELSCENE-15) showed a holding card, nCheck's night hold did not; render-armed reshowQ
waits for a render a quiet seat never makes. `qHoldShow()` inside stepQ for every hold (buổi + night); SELSCENE-15's inline copy removed (one rule).

### Bots (test only, each a player tap)
coop-clear row 7: selection-days Dư đồ opened by a random «Ra Dư đồ» → its «‹ Dư đồ» back (was: warm-up stuck, card hidden under the map by design).
coop-week-wait: room date = CW.base.W.S (coop-cal-rebirth rule; COOP.state.week is a step count) · LIVE KK56 notice close = frame ✕ (was «Để sau») ·
host night-card read bound 120→300 · kit book (.kbk-bar) closed with «Lui» in clr and the A2 loop · failure PROBE dumps. title-sys / dialog-order-scan / dlgs-play read qWait.

### Gates on head 83a8083b..d1eca1df (local wrangler :8787, THINMAX 13; Fold host + iPad guest)
| gate | result |
|---|---|
| coop/worker npm test | ALL OK |
| coop-range-scan / identity | PASS / PASS |
| one-core-guard | PASS |
| undef-scan | 1 = LIVE's own `BLG` (j20/jecon unchanged from LIVE; typeof-guarded) |
| coop-house-unit / keymove | 52/52 / 11/12 (= LIVE) |
| qwait-copy | 7/7 |
| **coop-week-wait SWAP0 / SWAP1** | **34/34 / 34/34** (SWAP1 also 34/34 ×3 before the 2nd LIVE merge) |
| coop-thin-g g4s | 24/24 |
| coop-presence-reload | 35/35 (one earlier run 34/35 R2 «room advances one buổi after host reload», rerun PASS) |
| coop-e2e COOP_B_BANHOA=1 COOP_B_ORIGIN=tt | 143/143 |
| **coop-thin-g g4 (swap 0)** | **OPEN — 2 runs timed out (40 min) in G1 week 1** |

### OPEN for seat 3 — g4 G1 week 1 stall (DBG dump: `DBG=1 WEEKS=4 node dev/test/coop-thin-g.js http://127.0.0.1:8787 13 0`, log lines «DBG»)
At G1 week 1 start the host is in the selection days («Đông sở», kscn-focus), trace «dying date 3 -> room 0»; one step later the GUEST is
`S.dead:true, Q:[], #modal hidden, no scene, «Sẵn sàng» enabled, trace endmark 1`, week 0, host waits with «Sẵn sàng». lib/coop-clear MAKING()
counts S.dead as «making her life» → press() lifeWait waits 6 min per press → stall. Decide: (a) GAME — a dead seat must SEE her ending
(part G: her over() is flagged S.coopOver and played on onWeek, but no week can come while she is dead and unpressed → her «Kiếp này» card never
shows = blank screen, law 3) → show her ending at once on her phone (or let the host step the week for a dead seat); (b) if the design says she
presses «Sẵn sàng» first, MAKING must not count a G-flagged death (S.coopOver) as making. Look at jcoopthing.js (G over path: jcoopworld over wrapper
`CW.gWk&&CW.ctx` sets S.dead+S.coopOver) and why she died at week 0 (selection-days loss on the host in her context?). g4s (swap 1) does not hit it.
Then: rerun g4 ×2, rebuild root index/sw on the final head (build line), RV READY → B-RV-1 session_01N1tNP5YhJqHAUx9f2v4sK5 + «RV READY … FOR B-RV-1 / MAIN <n>» at END of MAIN_STATUS.
Part H stays unbuilt. Setup: worktree from review/coop-thin-g-relive-r1, `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`, `python3 dev/build/assemble.py`; one browser test at a time.
ROLLOVER (seat 2 ctx near START + 40 %): the COORDINATOR opens seat 3.

## SEAT 3 — B-COOP-THING-3 session_01N1tNP6WFVTWX9x8yhdz2iU (opus, depth 3, START_CTX ≈ 3 %) — 30/11 ~12:05Z–
PRIORITY #1 CHECK ('coop-thin-g|coopOver|gWk|over wrapper|selxBanHoa'): continuation of this report (seat 2 OPEN item); main 0 (no ending-in-her-context rule on LIVE) | review/* only this branch | claims B-COOP-THING-3 → reused, nothing rebuilt.
Branch **review/coop-thin-g-relive-r1 cbf1891e** = d1eca1df + merge LIVE 1a63f5e8 (7d0d1de4) + ONE END RULE (e76813e8) + merge LIVE 016a8c7c (7ee15b5c) + selection-card order (cbf1891e).

### ROOT of g4 G1 week 1 stall (GAME, not harness)
Trace (`over ctx b gWk 0 … Ngươi về lại phủ Tể tướng`): her tuyển tú «Ban hoa» (jselx selxBanHoa → over) ran ON THE HOST in her context (CW.ctx = b, a buổi / selection step) but OUTSIDE her week end. The jcoopworld over wrapper flagged only when CW.gWk, so the real over() played on the host: her «Kiếp này» card + lifeSave / Sổ luân hồi on HIS device, and her phone got only `S.dead` through the store → blank screen, no Luân hồi, «Sẵn sàng» dead, bot lifeWait 6 min/press, room stalled. Random (ban hoa odds) → some g4 runs hit it, g4s did not.
### FIX e76813e8 (law 3 + 11, whole family)
- jcoopworld over wrapper: ANY ending of her person the host reaches in her context (`CW.on&&CW.ctx`) is only FLAGGED on her store (S.dead + S.coopOver + S.coopWhy). over() is the ONE ending door (77 over + 41 die call sites in 28 / 19 files; no other `S.dead=true` writer in dev/build) → the whole ending family is covered.
- her phone: ONE `gEnd()` (render hook + onWeek) plays a flagged ending once per room|life from whichever sync brought S.dead (week, part-D patch, result ops, world view): flags cleared, over() / die() runs on HER phone (card, Sổ luân hồi on her device, «Chuyển kiếp» → part B Luân hồi). onWeek's old inline G-only branch replaced by gEnd(force) (keeps the «Bị hại trong cung» fallback for an unflagged room death).
- new test row **G10** in coop-thin-g (default on, NOG10 skips): forced «Ban hoa» on the host in her context → host queue + his person untouched, store flagged; her phone shows «Duyên cung lỡ hẹn» → Chuyển kiếp → new life (trace `end play`).
| before | after |
|---|---|
| ending in her week end: flagged (gWk) | same |
| ending in her context elsewhere (buổi step, tuyển tú day, intent): played on HOST device, her seat dead + blank | flagged; plays on HER phone |
| S.dead arriving by patch mid-week: never played (onWeek needed !wasDead) | gEnd plays it at the next render |
DBG extras kept in coop-thin-g (DBG=1 only): flagged-ending trace lines, friend entry, dead-seat dump.


### 2nd ROOT found on LIVE 016a8c7c runs (GAME, law 3): her tuyển tú day card behind world cards — cbf1891e
g4 G6 failed 3/6 runs: her Q = [«Lễ Phật đản», «Ngự giá tuần du», «Thái hậu» (Điện tuyển, pid selxD)] with the selection scene (.kscn-focus «Hoàng thượng») up:
the scene holds every non-scene card hidden (jdayq gate c), and her scene card came as a part-D card PUSHED to the end (gSync) → blank screen, days stuck.
Solo puts that card at the HEAD (jselxday:348 Q.unshift). Fix: jcoopthin gSync unshifts a part-D card with pid selxD / kc2Sel (ONE ORDER with solo).
Bots (test only): G6 plays the scene's own head card first (shared clear, one step), reads her store after; qwait-copy case 3 keeps her card when no face wait starts.

### Gates
| gate (local wrangler :8787, THINMAX 13; Fold host + iPad guest) | result on cbf1891e (unless noted) |
|---|---|
| coop/worker npm test | ALL OK (7ee15b5c; Worker unchanged since) |
| coop-range-scan / identity | PASS / PASS |
| one-core-guard | PASS (0 fails) |
| undef-scan | only LIVE's own `BLG` (as seat 2) |
| coop-house-unit / keymove | 52/52 / 11/12 (= LIVE) |
| coop-thin-g g4 (swap 0, WEEKS=4, + G10) | **27/27** (e76813e8: 26/26 ×3; G6 5/5 in WEEKS=0 runs after cbf1891e) |
| coop-thin-g g4s (swap 1) | **26/26** |
| coop-week-wait SWAP0 | **34/34** |
| coop-week-wait SWAP1 | run 1 22/34 (host stuck on a «Lễ Phật đản» world card shown as kit plaques: bot tapped «✓ Chọn» .kpk-gob 2300× without closing it — see OPEN) · run 2 **33/34** (C «room then steps a week» 300 s bound, the same row passed on rerun in SWAP0 and in every run on 7ee15b5c) |
| coop-presence-reload | 34/35 (R2, seat 2's known flake) → rerun **35/35** |
| qwait-copy | **7/7** ×3 |
| coop-e2e COOP_B_BANHOA=1 COOP_B_ORIGIN=tt | **143/143** (2 of 5 runs 142/143: «after rejoin same world» R#n.evc/ewc.902 `{}` vs undefined = LC44's known LIVE row) |
| quickcheck --runs 5 (self, vs LIVE 016a8c7c) | perf PASS (render 262/274 ms, tab 538/537, buổi 2054/4013, tasks>200ms 42/39) · core gate G4 95-next-dead FIX-6 FAIL 2 inside QC → next-dead alone **8/8 PASS** · rerun: perf PASS (render 285/292, tab 600/548, buổi 1983/2555) · next-dead FIX-6 FAIL 4 → **QUICKCHECK FAIL (core gate)** |

### OPEN (for the reviewer / next seat)
1. week-wait SWAP1 run 1: a «Lễ Phật đản» world card on the HOST (his own local card) drawn as kit plaques on .kfoc; the shared bot step 4c clicks the
   ✓ «Chọn» chip (.kpk-gob) again and again, the card never resolves (kpkN 2339). Seen once in 2 runs (the Phật đản window is date-random). Not looked
   into further (context). Check: is the chip enabled for an option she cannot pay (bạc) = a dead button (law 3), or does the bot need to lift a plaque first.
2. coop-e2e «after rejoin same world» evc/ewc `{}` vs missing on her pid 902 — LC44 LIVE row, flaky (2/5).
3. **BLOCKER for RV: quickcheck core gate G4 95-next-dead (dev/test/next-dead.js, SOLO) flakes on the BRANCH, not on LIVE.** Failing rows: «B stale S.mg
   with no mini-game on screen → healed within 2000+ ms» + «then Sang buổi turns» (fold and/or ipad: mg stays true, next disabled). Tally (alone, root
   index.html of each sha served like QC): LIVE 016a8c7c **5/5 PASS** · d1eca1df (seat 2, before seat 3) 1 FAIL / 3 · 7d0d1de4 PASS 1/1 · e76813e8 1 FAIL / 3 ·
   7ee15b5c FAIL 1/1 · cbf1891e PASS 3/3 alone, FAIL in both QC runs. → pre-existing in the thin-g stack (not the seat-3 end / order fixes, which are
   CW.on-only). Suspect: the branch's jdayq edits (week-wait dqHoldC at dqPull / act-hold sites, qWait in dqQHidden) delaying the jdayq stale-S.mg wake
   (BAL.dayq.wake). Next seat: `git diff origin/main -- dev/build/jdayq.js`, run `node dev/test/next-dead.js index.html` ×5 per change.
Part H stays unbuilt. Worker deploy at land: THINMAX 13 + presence + ranges (coop/worker/**).

## ROLLOVER HANDOVER (seat 3, 30/11 ~19:30Z; ctx ≈ 38 % ≥ START 3 % + 35 %, the next fix is a fresh dig) — the COORDINATOR opens seat 4
Branch review/coop-thin-g-relive-r1 **cbf1891e** (pushed). NOT RV READY: OPEN 3 (next-dead flake, branch-only) must be cured first, then quickcheck
`bash dev/tools/quickcheck.sh <sha> --runs 5` (self; B-QC queue is hours), rerun coop-week-wait SWAP1 ×2 (OPEN 1 Lễ Phật plaques), then RV READY → B-RV-4
session_01N1tNP4PjXEUK2NXEYSTqpz + FOREMAN B session_01N1tNP4xbhZ7FChxNy4RCDN. Setup as seat 2 (worktree, `cd coop/worker && npm install && npx wrangler dev --local
--port 8787 --ip 127.0.0.1`, `bash dev/site/build_site.sh`); one browser test at a time (coop tests flake under load); a gate chain script =
run each gate with `timeout 3600` and grep ^ok/^FAIL. Merge newest LIVE first (plain `git merge origin/main`; assemble.py conflict = LIVE list + 'jbalpr.js' after 'jbal.js').

## SEAT 4 — B-COOP-THING-4 session_01N1tNP3XfUeBRa4xgs9Ntx1 (opus, depth 4, START_CTX ≈ 3 %) — 30/11 ~20:27Z–
PRIORITY #1 CHECK: W8 coop thin-g in B's OWNER SPLIT row | main LIVE 265b8b62 | review/*: review/coop-thin-g-relive-r1 (this branch) | claims: B-COOP-THING seat → reused, nothing rebuilt.
Branch **review/coop-thin-g-relive-r1 ede1a484** = cbf1891e + merge LIVE 265b8b62 (523fd61e) + rebuild (5c883e4d) + selxKept (ede1a484).

### Merge LIVE 265b8b62 (523fd61e)
Conflicts: assemble.py = LIVE list (+ jsrvsp, jnseq) + 'jbalpr.js' after 'jbal.js'; j10 capTrim/srvRehome (LIVE staff-cap-2) guest test → `coopGuest()` (thin seats beyond b, same family seat 1 moved); index/sw rebuilt.

### OPEN 3 (seat 3) — quickcheck core gate 95-next-dead: NOT reproduced, not a branch defect found
- jdayq branch diff is solo-neutral: every changed gate is `dqHoldC = dqUiC && !dqRoomOwes` (dqRoomOwes false outside a room) and `qWait(Q[0],"df")` (same flag, WeakMap store).
- next-dead alone on cbf1891e: 4/4 PASS; under 3 busy CPU loops via python http.server (QC's serving): 4/4 PASS; inside QC on 5c883e4d: PASS (g4-95 FIX-6 PASS).
- the same kind of flake WAS caught in its sibling gate 92b-look-family (QC FAIL 1 on 5c883e4d, fold «Tâm trạng · Ngươi» ✕ «gone»): alternating runs branch 1/6 FAIL, **LIVE 265b8b62 1/6 FAIL**, same row; dump at the fail: Q=[the panel], act null, a late `#klife.kload` (life-load scene) over the modal → harness race on the FIRST panel after a fresh life (the scan's `clear()` removes #klife only before opening). = LIVE-shared harness flake, not this branch. next-dead's B rows use the same fresh-life setup → same family most likely (seat 3's d1eca1df/e76813e8 fails).
  FOR the gate owner (not this branch): look-family-scan / next-dead should wait for `#klife` gone (or treat it as a late card) before the first panel.

### OPEN 1 (seat 3) — week-wait SWAP1 «Lễ Phật đản» plaque loop: not seen again
SWAP1 ×2 on 5c883e4d: **34/34, 34/34**. Code read: plaques' ✓ hides for `a.off`; kitOffBac marks a bạc-short road off at draw, chooseM (j3:145) refuses a bạc-short road silently — a road made short AFTER the draw (purse changed, no repaint) would be the same dead button; no repro, left as a note.

### New find (g4s run 3): selxCarry TypeError on the host in her context (law 3/11) — ede1a484
`thin do pick TypeError: Cannot read properties of null (reading 'id') at selxCarry ← selxEdict ← selxNight`: her store on the host held a NULL in S.selx2.keptV → the edict threw. Fix: ONE reader `selxKept(Z)` (null / non-object slots dropped) for all 6 keptV readers (selxBy, selxAll, edict rows, selxPhanCung, selxCarry, selxNpcOut room). OPEN: why a kept girl became null in her store (part-D patch / ref rebuild of rivals inside S.selx2) — next seat / H.

### Gates on 5c883e4d (merge) / ede1a484 (selxKept) — local wrangler :8787, THINMAX 13
| gate | result |
|---|---|
| coop/worker npm test | ALL OK |
| one-core-guard | PASS |
| coop-thin-g g4 (swap 0, WEEKS=4) | 5c883e4d **27/27** · ede1a484 25/26 (**G3**) |
| coop-thin-g g4s (swap 1) | 5c883e4d 24/26 (G3, G6 bot «tapped:false») · 26/26 · 25/26 (selxCarry page error → fixed ede1a484) · ede1a484 25/26 (**G3**) |
| coop-week-wait SWAP0 / SWAP1 | 34/34 / **34/34 ×2** |
| coop-presence-reload | 35/35 |
| qwait-copy | 7/7 |
| coop-e2e BANHOA tt | 141/143 (after week 3 same world R#2 staff svtK / emoH; host #next heal «Chờ hảo hữu…») → rerun **143/143** |
| selx-days | ALL PASS |
| quickcheck --runs 5 (5c883e4d vs LIVE 265b8b62) | next-dead **PASS**; 92b-look-family FAIL 1 (LIVE-shared #klife race, above); perf medians new/live render 341/360, tab 703/706, buổi 2403/2493, tasks>200 61/46, two runs over the day ceiling 72 (74, 89; LIVE's own runs 85/42/51/50/38) |

## ROLLOVER HANDOVER (seat 4, 30/11 ~23:55Z; ctx ≈ 45 % ≥ START 3 % + 40 %) — the COORDINATOR opens seat 5
Branch review/coop-thin-g-relive-r1 **ede1a484** (pushed). **NOT RV READY**: G3 «the host's own person unchanged by her week end» now FAILS 2/2 on ede1a484
(g4 + g4s; it passed 27/27 on 5c883e4d's first g4 run and on cbf1891e → the leak is data-dependent, seen since the LIVE 265b8b62 merge).
G3 detail (`dev/test/g4dbg.js` = coop-thin-g with per-field diffs, untracked): the HOST's own person after her week end: `__mkAt 112 → 128` on him AND on his
staff 0/1, his `mk` marks (w:suc / w:maid / w:wx, k1 128) gone, `mood.v −1 → 0`, `mood.log` entries gone = jmoodknow mkSync ran on the host's
person/staff at HER clock (k 128). Lead: mkAll() (jmoodknow:83) = [S]+rivals (+staff, kids); mkTick / the khắc step sweep (jmoodknow:85, :267) in her
context or a sweep right after it reaches his objects (shared refs via persTake/persPut/swapView/standIn in TH.withSeat, jcoopthin:147). Check which
caller (trace mkSync with p === TH.outerS or his staff) — then either skip the host's person in mkAll while CW.ctx, or put his __mkAt/mk/mood back
in withSeat's finally (law 11: the whole feeling group EMO_G jcoopone:68). Compare: does LIVE 265b8b62 add a new mkTick caller in the week end
(git log 016a8c7c..265b8b62 -S mkTick)? Then rerun g4 / g4s ×2, quickcheck, RV READY → B-RV-6 session_01N1tNP3AZjJUHB6kV96mPg1.
Keeper now B-KIT-ROWS-7 session_01N1tNP56CMdfxQt6jYNShaC (no kit file touched by seat 4). Foreman B = session_01N1tNP59eyLmTgm94oBmZFs.
Setup: worktree + `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`; `bash dev/site/build_site.sh`; one browser test at a time.

## SEAT 5 — B-COOP-THING-5 session_01N1tNP4DBGNM4iKmN5snkeC (opus, depth 5, START_CTX ≈ 3 %) — 30/11 ~23:45Z–
PRIORITY #1 CHECK: FOREMAN_B_STATUS + CLAIMS (B-COOP-THING seat row) | main LIVE 541d6edc → 2f27bb49 (merged) → now 482f9c25 | review/*: review/coop-thin-g-relive-r1 (this branch) | reused, nothing rebuilt.
Branch **review/coop-thin-g-relive-r1**: 49c54448 (G3 fix) · 1ca74b4d (merge LIVE 2f27bb49) · ebbd1de8 (qwait-copy harness) · + presence harness (WIP).

### OPEN G3 (seat 4) — ROOT CAUSE = the probe's own world clock, NOT a leak of her week end (49c54448)
- `S.tuan` is a WORLD key (W_KEYS). The probe sets `S.tuan=2` on the host (so her week end is her month end), which moves the HOST's own khắc clock (mkNow 112 → 128).
  The old G3 baseline was taken BEFORE that; any later sync of HIS person at his own clock (his repaint after her run / his mkTick, timing-dependent) ended his
  causes due by 128 → `__mkAt 112→128, mk w:suc/w:maid/w:wx gone, mood.v −1→0, mood.log []` = the seat-4 FAIL, random.
- Proof: trap on every `__mkAt` write of his person/staff + a mkSync wrapper inside her context: 0 writes there in 5 runs (passes); T0 = host tuan 1 / mkNow 112 → after probe tuan 2 / 128.
  Old probe + `G3FORCE=1` (one host-context mkSync right after her run) reproduces the EXACT seat-4 diff; new probe + G3FORCE: g4 27/27, g4s 26/26 (G3 rows ok).
- Fix (test, coop-thin-g.js): his person is synced at the probe's world time (his context) before the baseline. LAW 11 family row added: all 9 per-person syncs
  (mkSync emoSync dhSync deedSync rcpLvSync rpSync shelfSetSync tmSync vlSync) wrapped; FAIL on any call on the host's person / maid / staff / kids while her
  context is open → 0 hits (her own calls: mkSync 613–861, emoSync 350–432, deedSync 106–133, vlSync 14–19, rcpLvSync 13–18, tmSync 20).
| family member | before | after |
|---|---|---|
| G3 host person (mk / mood / __mkAt) | FAIL 2/2 (seat 4), random | PASS g4 28/28, g4s 27/27 |
| per-person syncs on the host's objects inside her context (9 fns) | not checked | 0 hits (new row) |

### Merge LIVE 2f27bb49 (1ca74b4d)
assemble = LIVE list (+ jmaidacc, jktop) + 'jbalpr.js' after 'jbal.js'. jtoil: LIVE toilCard Tốn line + branch toilGo; LIVE lxResRows (reads HER chest) built in
toilFinish (her context) and passed as plain rows `v.lx` to toilFinShow (her phone) — item-spend-scan UNSHOWN 0. CHANGE.txt = LIVE. index/sw rebuilt.

### Gates on 1ca74b4d/ebbd1de8 (local wrangler :8787, THINMAX 13)
| gate | result |
|---|---|
| coop/worker npm test | ALL OK |
| one-core-guard | PASS |
| coop-thin-g g4 / g4s | **28/28 / 27/27** (earlier g4s run 26/27: G1 week 3 `inv` 34 vs 33 transient — the known seat-1 row, not G3) |
| coop-week-wait SWAP0 / SWAP1 | 34/34 / 32/34 (A1, C) → rerun **34/34** |
| qwait-copy | after merge 2 FAIL in 3/5 → harness fix ebbd1de8 → **5/5 7/7** (first visitor tried was BESIDE her: jplrule plArrFix «Người bên cạnh», no face wait, then gated every later visitor; + wait #klife out) |
| coop-e2e BANHOA tt | **143/143** |
| coop-presence-reload | pre-merge 49c54448 35/35; merged: R1/R2 «room advances one buổi» FAIL ~3 of 5 — IN PROGRESS (see below) |

### IN PROGRESS — presence R1/R2 after LIVE 2f27bb49
(a) the Tuần lục book (#dawn.kbkdawn) opens over the room after a reload; this bot never closed it (coop-e2e / week-wait do) → added the same close to CLEAR1 (uncommitted).
(b) still R1/R2 ~2 of 3: host Q ["Có người bán tin"] (or «Kính sự phòng» / a VIỆC scene under the book), #modal hidden, #next disabled, endHold → card held never shown.
Probe run (dev/test/prd.js, untracked) dumps dqUiC / dqRoomOwes / dqHoldC / qWait / DQ at 60 s of a stuck advance.

## ROLLOVER HANDOVER (seat 5 → seat 6) — 12/01/2026
Branch review/coop-thin-g-relive-r1 @ ba9008b4 (pushed). Reviewer now B-RV-8 session_01N1tNP3fNqDhWu1Raxf9grt (Foreman B c4). Context ceiling reached.
DONE
- G3 FIXED (49c54448): the probe's S.tuan=2 (W_KEY) moved the host mkNow 112→128 → a later host-ctx mkSync expired his causes. Baseline taken after the clock move + law-11 family row (no call of the 9 per-person syncs on the host set inside her ctx). G3FORCE=1 repro: old probe FAIL, new 27/27.
- qwait harness (ebbd1de8): skip visitors already beside her; wait the new life out → 5/5 at 7/7.
- LIVE merges: 2f27bb49 (1ca74b4d) and 0a9925ca (3dd89cce). 0a9925ca conflicts: assemble = LIVE list + jbalpr.js after jbal.js; j1 apply = ONE CORE prCl clamp + EV-POP-CLAMP real-delta pops; j3 showModal = QWAIT block + ev3Fold(m). index.html/sw.js rebuilt.
- presence bot (ba9008b4): CLEAR1 closes the Tuần lục book (.kbk-x «Đóng»/«Lui») and picks plaque options via lib/kopts.
GATES on 1ca74b4d/ebbd1de8: g4 27/27, g4s 27/27, SWAP0/SWAP1 34/34, qwait 5/5, e2e/npm/one-core green. NOT yet rerun on 3dd89cce/ba9008b4: g4, g4s, SWAP0/1, qwait, e2e, npm, one-core, quickcheck x5.
OPEN (blocks RV READY): coop-presence-reload R1/R2 «room advances one buổi after» flake after the LIVE merge — pre-merge 49c54448 35/35; LIVE 0a9925ca alone (branch test copied) R1/R2 3/3 (R7/R8 fail there = branch-only coop fixes); merged 3dd89cce + bot fixes: 1/3 PASS, 2 FAIL at R2 host reload.
 Fail traces (host A, f=true): (a) "restore: date ahead","room 0.3 sent -1","onBuoi 0.1/0.2/0.3 … Q0","nready 0" — host at key 0:3, nf.tonight 9, Q [], holds all false, both seats «Chờ hảo hữu…»; (b) "night 0","cyTimeout 0","cyFree 0","night 0","pull…" — week 1 key 1:0 with #dawn.kbkdawn still open on A.
 Next: rerun with a dump (ROWS=R2) and find why the host night is not ready after "restore: date ahead" (suspects: reload restore vs LIVE EV-CHOICE3 ev3Fold / EV-POP-CLAMP, or the book reopening after the bot closes it in (b)); fix the family; rerun all gates + quickcheck x5; send RV READY (PRIORITY #1 CHECK first) to B-RV-8 + Foreman B. Do not reopen 95-next-dead.
Local setup: wrangler dev --local --port 8787 --ip 127.0.0.1 from coop/worker; node dev/test/coop-presence-reload.js http://127.0.0.1:8787 (coop-serve reads dev/index.html → run dev/build/assemble.py first).

## SEAT 6 (B-COOP-THING-6, session_01N1tNP4uAapzXdYm6Rr5wMs, depth 5) — 12/01/2026
PRIORITY #1 CHECK: origin/main = 269f21d2 (fetched under flock); OWNER_DECISIONS OD L1641 ONE SHARED CLOCK; seat-5 handover above; reused jselxday selxRm.clk / dateFix r4 cohort block (no new clock invented).
Branch review/coop-thin-g-relive-r1 @ 7a2f2800 (RV READY to B-RV-9; d1337e78 = + LIVE 66db13f1 built-only, gates running) (pushed). History: ba9008b4 → f17e8ff1 (fix) → d6231081 (LIVE 9cc0b52a) → b9a16c47 (LIVE f6fbea44) → 0e2b311f (LIVE 59bfd421) → f751016f (LIVE cda4109c) → 930e74e6 (LIVE ceb21a16) → 90ddb5c2 (LIVE 705128c6 + test dump) → aaf7cb5d (assets.json = LIVE) → 7a2f2800 (LIVE 269f21d2) → d1337e78 (LIVE 66db13f1).

ROOT CAUSE (presence R2 «room advances one buổi», 2 of 3): a closed tú nữ cohort (jselxday selxRoomIn → S.selxRm.clk) moves the room clock to turn 1 while the merged week (CW.base.W.S, read by roomDate) still says turn 0. Only dateFix knew the cohort clock (r4 inline block). Three other readers used the merged date alone: CW.restore («date ahead» check), the dying-copy date check, the new life's calendar. Probe (PRE-R2 dump): both seats [1,3,1,0], roomDate turn 0 → the host's seat copy was refused on reload («restore: date ahead»), his reload rebuilt day 0 while the guest held night d:3 open → both «Chờ hảo hữu…» for ever.
FIX (f17e8ff1, jcoopworld.js): ONE ROOM CLOCK — roomClock(s) = roomDate() lifted to a closed cohort's clk when that is ahead (absolute turn·n+tuần; turn is the monotone month counter, no month wrap). dateFix, dying copy, CW.restore, new-life calendar all read roomClock.
FAMILY (LAW 11) — dev/test/room-clock-scan.js (static + vm unit):
| row | before (ba9008b4) | after |
| stray room-date readers in jcoopworld (roomDate() outside roomClock / CLKK loop over CW.base.W.S / cohort .clk read) | 4 (L287, L1098, L1333, L1712) | 0 |
| scan checks | 6/6 FAIL (no roomClock) | 13/13 PASS |
| coop-presence-reload R1/R2 | FAIL 2 of 3 | PASS 3/3; full 35/35 every run since (6 runs) |
MERGES: jrcv rcvAsk = branch co-op yes road + LIVE NOTICE-FIX-W row 7 guard; j3 = branch QWAIT + LIVE OPT_WEAK; jbancung palFix = LIVE bcTenFix/palCer + hostOK `COOPW.seat==="a" && !coopGuest()` (LIVE seat guard AND branch thin-G guard); assemble = LIVE list + jbalpr.js after jbal.js (+ branch extras). assets.json kept = LIVE's (a local rebuild hashed stale local selx-* images; caught and reverted in aaf7cb5d).
BENCH (Foreman c5 order; interleaved 7+7, CPU ×4, f751016f): (A) branch vs same build with roomClock reverted: render 307/309 ms, tab 565/532, buổi 2617/2376 — equal (roomClock only runs with CW.on); (B) branch vs LIVE cda4109c: QUICKCHECK PASS, render 309/300, buổi 2403/2344. B-QC-2's +14 % render on 0e2b311f = noise.
QUICKCHECK ×5: B-QC-2 0e2b311f vs 59bfd421 PASS; B-QC-3 930e74e6 vs ceb21a16 PASS (render 309/308, buổi 2339/2986, tasks>200 69/46 per-run noise, no ceiling trip). 930e74e6→7a2f2800 = LIVE merges + test-only dump.
GATES:
| head | scan | onecore | npm | presence | g4 | g4s | SWAP0 | SWAP1 | qwait | e2e |
| f751016f | 13/13 | PASS | OK | 35/35 | 26/27 (G3 emoSeen, not repeated) | 27/27 | warm-up stall (Đông sở) | 34/34 | 7/7 | 143/143 |
| 930e74e6 | 13/13 | PASS | OK | 35/35 | 27/27 + timeout run | 28/28 | 34/34 ×2 | 33/34 (C week) | 7/7 | 143/143 |
| 90ddb5c2 | — | — | — | — | — | — | 34/34 ×3 | 34/34 ×3 | — | — |
| aaf7cb5d | 13/13 | PASS | OK | 35/35 | 27/27 | 27/27 | 34/34 | 34/34 | 7/7 | 143/143 |
| 7a2f2800 | 13/13 | PASS | OK | 35/35 | 27/27 | 27/27 | 34/34 | 34/34 | 7/7 | 143/143 |
OBSERVED, NOT FIXED (reviewer note): an intermittent «room does not step a week» stall in the branch's own thin-G tests (≈4 of ~25 runs: e2e host at the «Đông sở» selxD card on 0e2b311f; SWAP0 warm-up same card on f751016f; SWAP1 C week on 930e74e6; one g4 week-3 hang on 930e74e6). Not reproduced in the 6 later SWAP runs or on aaf7cb5d. Not in roomClock's path at the warm-up (the cohort is still open, roomClock = roomDate). LIVE cannot be a baseline (coop-thin-g / coop-week-wait are branch-only tests). coop-week-wait C now dumps both seats on a FAIL (check unchanged) for the next catch.

## ROLLOVER HANDOVER (seat 6 → seat 7) — 12/01/2026 ~20:05Z
PRIORITY #1 CHECK: origin/main = e3831aa9 (Foreman B c6 says merge THAT, after the root cause). Branch review/coop-thin-g-relive-r1 @ 48dc9188 (pushed) = d1337e78 (LIVE 66db13f1) + test-only dumps in dev/test/coop-week-wait.js. Foreman B = c6 session_01N1tNP5Utc2aqoXs6YzmfES. Reviewer B-RV-9 session_01N1tNP5ZmHyApzA9Y3vaRYq. QC: B-QC-3 session_01N1tNP6siKzpsPzoAuSfpzB / B-QC-2 session_01N1tNP3Akt2AHg7RWJR2h8J. Context ceiling.
DONE (seat 6): ONE ROOM CLOCK (roomClock) — presence R2 fixed (see SEAT 6 section above); all gates green on 7a2f2800/aaf7cb5d; QC PASS; LIVE merged to 66db13f1.
OPEN 1 (B-RV-9 REVIEW 4 FAIL item 1, Foreman: invisible-but-blocking layer = GAME fault, fix the family = every overlay/modal that can hold the room step): thin-G week-step stall ~1/10 runs (4 parallel coop-week-wait raise it). Shapes caught:
 (a) warm-up: guest #modal shown (hidden=false) with Q ["Dưỡng Tú viện"] (selx day-1 rooms card, button «Cất đồ, ra Tiền sảnh») but modal innerText "" ⇒ modal invisible (visibility hidden by some rule: candidates body.kbh-fgain (jkrev 86), #modal.kri-hide (jkring-item 233), body.kring-on #modal.kring-held (jkring 66), body.kbh-inkov (j93 566)); both seats my 12 (cohort clock turn 4), roomN 0; guest trace "date life turn 4>0".
 (b) A1: guest DLGS {playing:true,cur:set} (jdlgs dlgsPlay), Q ["Nhật thực, sao chổi"] hidden (dqQHidden true), #modal hidden — dlgsPlay's F4 watchdog only ends when the scene layer is DISCONNECTED; a layer still connected but hidden (or never shown) never ends ⇒ suspect same ONE-OVERLAY hide rule family.
 (c) A2 «host presses Sẵn sàng» (no dump); B-RV-9: G1 stall her Q ["Sứ đoàn vào triều"], #next disabled, host pend, thq [[id,null,"Sứ đoàn vào triều",false]] (card held, neither shown nor carried).
 Older: host Q ["Đông sở","Hảo hữu vào cung"] modal open (selx free card), SWAP1 C week, g4 week-3 hang.
 The dump in coop-week-wait now records scr {top, topUp, body classes, visible layers, DLGS.cur, visible buttons} + md {cls, vis, body, top} — a hunt (/tmp hunt4, 4 parallel × up to 5) was running; rerun: for k in a b c d; do node dev/test/coop-week-wait.js http://127.0.0.1:8787 > s0_$k.log & done.
 Next: read body classes on a caught stall → find the hide rule that hides a blocking layer → family fix (a hidden layer never holds the room step / any hide rule restores or the watchdog ends it), family scan + before/after table, then thin-g ×10 (swap0+swap1) 0 stalls.
OPEN 2 (REVIEW 4 item 2): G3 «host's own person unchanged by her week end» FAIL 2/8 on B-RV-9 box: emoSeen s1/s20 7→8 and where[902] "tn"→"r3". Seat-6 reading: emoSeen[k]=wk() is written by emoSee() on every render (jemo 153) and rtSkipBook (jroute 229); the probe's S.tuan=2 bumps wk 7→8, baseline taken before any render ⇒ likely baseline timing, BUT prove it: write trap on his S.emoSeen / where inside her context (COOPW.ctx) in coop-thin-g G3 probe, add the row, fix the family.
Then: merge LIVE e3831aa9 (built-only so far: assemble = LIVE list + jbalpr after jbal; assets.json = LIVE's — never commit a locally rebuilt assets.json), rerun all gates (/tmp/claude-0/sp/gates.sh pattern: scan, one-core-guard, worker npm, presence, coop-thin-g WEEKS=4 13 0/1, coop-week-wait ±COOP_SWAP, qwait-copy, coop-e2e COOP_B_BANHOA=1 COOP_B_ORIGIN=tt), RV READY to B-RV-9 with the 10-run table. Do not reopen 95-next-dead. BANHOA S.fidUsed split is on LIVE too (not ours).
Local: cd coop/worker && npx wrangler dev --local --port 8787 --ip 127.0.0.1; python3 dev/build/assemble.py before tests (coop-serve reads dev/index.html).

## SEAT 7 (B-COOP-THING-7, session_01N1tNP31n8gpiijsCJtRArv, depth 7, START_CTX ~2 %) — 12/01/2026
PRIORITY #1 CHECK: seat-6 handover + B-RV-9 REVIEW 4 (5716cce6) | origin/main LIVE e3831aa9 | reused review/coop-thin-g-relive-r1 48dc9188 → **review/coop-thin-g-relive-r2 @ b97c1b3e** (pushed) | claims: B-COOP-THING seat row. KIT CHECK: reuses kitScene (KIT §93) — behaviour fix inside the kit part, no new frame/chip/row; kit-std-scan Fold+iPad X01–X12 = 0.
Commits: dee17cca (KSCN-OWNER fix + scan + bot 0c + diagnostics + G3 trap) · 9d2c9c63 (merge LIVE e3831aa9; index.html/sw.js rebuilt; assets.json = LIVE, no source conflict) · b97c1b3e (G3 probe baseline).

### ITEM 1 — thin-G week-step stall: ROOT CAUSE + FAMILY FIX (KSCN-OWNER)
Hunt: 3–7 parallel coop-week-wait / coop-thin-g with a scene-owner trace (dev/test/lib/scn-trace.js, diagnostics only: who opened/closed each kitScene layer + SELX_SC + every .kmend and what covers it).
ROOT: ONE kit scene layer (jkitsel kitScene). kitScene.open() closes the open scene to take its place but NEVER told that scene's owner; and a scene's own Sc.close() closed WHATEVER scene was open (kitScene.close acts on kitScene.cur). So when a card's side-line dialogue scene (jdlgs, opened from showModal / reshowQ), the gift ring (kriGiftOpen) or any other scene took the layer:
 - jselxsc (selection days): its build waited for ever on a dialogue of a removed layer → SELX_SC stuck, #modal kept inline visibility:hidden → the «Dưỡng Tú viện» / «Điện tuyển» card held the room step, invisible (seat-6 shape a; my catch s0_d host Q «Điện tuyển», #modal vis hidden);
 - jsrvsp (servant rise): same (SRVSP.on stuck, #modal inline hidden);
 - jkring (vòng người): CUR + body.kring-on kept → its #modal.kring-held card invisible for good;
 - jkring-item (vòng bảo vật): cur kept, #modal.kri-hide kept;
 - jdlgs: ended only by its F4 polling watchdog; and the selection scene's Sc.close() closed the dialogue scene that replaced it.
FIX (kit, law 9 + 11): kitScene.open tells the replaced owner (o.onGone, next tick); S0.close closes ITS layer only (kscn-on kept if another scene / a kstg stage is up). All 5 owners pass onGone: jselxsc → selxScStop (+ selxScene returns false when gone, so the result roll-call does not force her own shot over the other scene; the podium + card follow), jsrvsp → ends both waits (SRVSP.gw), jkring → close(true), jkring-item → close(true) WITHOUT answering the card (KRI_DLG cleared: onClose only drops kri-hide), jdlgs → stop + fin at once (watchdog kept as backstop).
FAMILY SCAN dev/test/scene-owner-scan.js (static + page, Fold): owners with onGone, kit tell + own-close, hider inventory (8 rules that hide the whole #modal, each with its release), U1–U7 replace tests.
| row | before (48dc9188) | after (b97c1b3e) |
|---|---|---|
| kitScene owners passing onGone | 0/5 | 5/5 |
| kit tells the replaced owner / close() own layer only | FAIL / FAIL | PASS / PASS |
| U1 owner told on replace · U2 replaced close() leaves the new scene | FAIL · FAIL (closed the new scene) | PASS · PASS |
| U3 selection scene replaced → ends, #modal not hidden | FAIL (SELX_SC for ever, visibility hidden) | PASS |
| U4 vòng bảo vật replaced → cur null, kring-on + kri-hide off | FAIL | PASS |
| U5 vòng người replaced → cur null, kring-on off | FAIL | PASS |
| U6 side-line scene replaced → ends at once, card follows | FAIL (still playing) | PASS |
| U7 servant scene replaced → SRVSP.on 0, #modal visible | FAIL | PASS |
| hider inventory (selx inline, srvsp inline, kri-hide, kring-held, DLGS, kbh-fgain, kbh-inkov, klifewait) | 3/8 released | 8/8 |
| total | FAIL 10 | SCENE-OWNER PASS |
Other shapes caught, PLAYER-VISIBLE (bot gaps, not game faults): (i) gift ring «Quà mừng · Tặng cho …» ON SCREEN (kri ring z57 over #modal.kri-hide, ✕ and «Tặng» visible, top element the ring tile) — no bot knew kitRingItem → lib/coop-clear step 0c taps its ✕ (as a player who gives nothing; ✕ = the card's own ✕). (ii) #dawn new-day «Tiếp theo» over a dialogue scene (bot already handles; under 7× load only). Seat-6 shape c («Sứ đoàn vào triều» held in thq) not reproduced in 10 thin-g runs here.

### ITEM 2 — G3 host person emoSeen / where: PROBE, not a leak (proved)
Write trap in coop-thin-g G3 (setter + Proxy on the host's S.emoSeen and S.where: key, old, new, COOPW.ctx, stack) + row «no write while her context is open». 7 runs: **0 writes with her context open**. The only writer: render → emoSee (jemo: S.emoSeen[k]=wk() on every render of HIS screen) with COOPW.ctx undefined — his own repaint after her run (withSeat close → D.afterRun / rpAsk). The probe's S.tuan=2 (W_KEY) moves wk 7→8 when he stood at tuan 1 → his repaint re-stamps 7→8 = REVIEW 4 «emoSeen s1/s20 7→8» (random = whichever tuan he stood at). G3REPAINT=1 forces that repaint: trap sees it, ctx undefined. where[902] = HIS view of where SHE stands (jcoopworld keepFriendPos / friendPl, her relayed place) — it follows her walk, not his person.
FIX (test, coop-thin-g): baseline after his own emoSee at the probe's world time (as seat 5 did for mkSync); where['902'] (her pid) left out of «his person»; every other key checked; compare key-order-free (my trap re-adds its keys — one false FAIL came from that, fixed). Rows: G3 per-person sync 0 hits · G3 write trap 0 · G3 host person unchanged · G3 device storage.

### GATES on b97c1b3e (= 9d2c9c63 + test-only G3), local wrangler :8787, 3 parallel
| gate | result |
|---|---|
| scene-owner-scan (new) | PASS (before FAIL 10) |
| room-clock-scan | 13/13 |
| one-core-guard | PASS |
| coop/worker npm test | ALL OK |
| kit-std-scan REPORT_ONLY (Fold 755x1000 + iPad 1180x820) | X01–X12 all 0 |
| coop-thin-g WEEKS=4 13 swap0 ×5 + swap1 ×5 | **10/10 at 28/28, 0 stalls** |
| coop-week-wait SWAP0 ×2 / SWAP1 ×2 | 34/34 ×4 |
| coop-presence-reload ×2 | 35/35 ×2 |
| qwait-copy | 7/7 |
| coop-e2e COOP_B_BANHOA=1 COOP_B_ORIGIN=tt ×4 | 143/143 ×3; 1 run 142/144 (first run, 3 jobs parallel): «buổi 2:3 advanced for both» + its follow-on «week 3 fold advanced» — host night 2:3 nf done/fin, guest sent week 2, both «Chờ hảo hữu…»; screen dump: modal null, scene null, no overlay (NOT the hidden-layer family; night-fight hand-off). Baseline 48dc9188 1 run 143/143. Not reproduced in 3 reruns. |
NOTE: coop-e2e BANHOA canonical-W split = LIVE family (per brief), not touched. Fold + iPad = every coop test runs Fold host + iPad guest (swap1 = iPad hosts).
OPEN for reviewer: the one e2e night stall above (1/4 at load) — dump kept at /tmp (session), shape recorded here.

### SEAT 7 cont. — B-RV-10 REVIEW 3 FAIL (1) → RANK-FILL (r3)
B-RV-10 REVIEW 3 (b97c1b3e): REVIEW 4 items PASS (thin-g ×10 0 G1 stalls, G3 trap 0, host person 10/10); FAIL 1 = tg6 swap 1: her phone right after G10 Chuyển kiếp drew HUD + kit frame with S.rank undefined → rkName / kszRankName TypeError ×5. KEEPER OK B-KIT-ROWS-14 22:23Z (kitScene change).
r2 @ 42ab4b48 (LIVE 98fc3b0d) gates: thin-g ×10 28/28 (0 stalls, 0 page errors), week-wait 34×4, presence 35×2, e2e 143, npm / one-core / room-clock / scene-owner / kit-std green; qwait 5/7 once at load → 7/7 alone.
Hunt (lib/rku-trace.js: polls S.rank + wraps rkName / kszRankName / renderHUD throws): 0 natural hits in ~25 thin-g runs → fixed by family (Foreman c7 order).
FIX **review/coop-thin-g-relive-r3** (67257bc3 + merge LIVE 4cece446 002b3043 + 67980878 scan): source = jcoopworld fromCanon0 (the ONE place her S is built from the room) fills a missing rank (blob P.rank, else origin start rank; CW.rankFill + trace «rank fill»); net = render / renderHUD / kitFrameLive3 call CW.rankSure (co-op, outside her ctx). 43 RANKS[S.rank|rkOf(S)|r] readers covered by source + net. dev/test/rank-fill-scan.js: before 48dc9188 FAIL 5 (renderHUD TypeError reproduced), after PASS. coop-thin-g G10 rows: «no page error from her ending through 10 s of her new life», «her person keeps a rank through the rebirth (fill count)».
LIVE 4cece446 merge: assemble.py conflict = LIVE list (+ jbalcd jcard jbalcv jcardv jbalcv2 jcardv2) + jbalpr.js after jbal.js. Landing note (keeper): jkitsel textual conflict with kit-flip-move-r5 d811a406 (kitScene.fig vs open — keep both) + assemble union.

## ROLLOVER HANDOVER (seat 7 → seat 8) — 12/01/2026 ~23:40Z (only if seat 7 does not send RV READY itself)
State: r3 @ 67980878 pushed; full gates running from /tmp/claude-0/gates3.sh (scene, rankfill, room-clock, one-core, npm, kit-std, presence ×2, week-wait ×4, qwait, e2e, thin-g swap0×5 + swap1×5) → logs /tmp/claude-0/G3 (container-local).
Next: if gates green (thin-g ×10 0 page errors, G10 rows ok) → RV READY to B-RV-10 session_01N1tNP6x9TtBYkp3XidvtBq + line to Foreman B c7 session_01N1tNP6w1kfPcbGWw55UAXL. Also owed for B-RV-10: scene-owner-scan page part alone, e2e (watch the one 142/144 night nf hand-off seen once on r2 at load). If flip-move r5 lands first: rebase/merge LIVE, keep both jkitsel changes.
Local: cd coop/worker && npx wrangler dev --local --port 8787 --ip 127.0.0.1; python3 dev/build/assemble.py; bash dev/site/build_site.sh after a LIVE merge (assets.json = LIVE).

### SEAT 7 — r3 gate state + ROLLOVER HANDOVER (seat 7 → seat 8) — 12/01/2026 ~23:50Z (context roll point reached)
Branch **review/coop-thin-g-relive-r3 @ 6fa84e31** (pushed): 67257bc3 RANK-FILL · 002b3043 merge LIVE 4cece446 · 67980878 rank-fill-scan · 6fa84e31 keeper-15 conditions (net wraps once: `__rkNet`, `__orig`; KIT.md note under kitFrameLive3 PHASE 2 · LIVE). KEEPER OK: keeper 14 (kitScene onGone, 22:23Z) + keeper 15 B-KIT-ROWS-15 session_01N1tNP2NeUcq22Y56Y3gpK1 (RANK-FILL, 23:16Z, conditions met in 6fa84e31; owed: prove net no-op outside co-op = kit-std-scan Fold+iPad solo same counts as LIVE → LIVE 4cece446 = X01–X13 all 0; r3 67980878 kitstd = all 0 → paste both).
GATES on 67980878 (/tmp/claude-0/G3, container-local):
| gate | result |
|---|---|
| scene-owner-scan (alone, first) | PASS |
| rank-fill-scan | PASS (before 48dc9188 FAIL 5) |
| room-clock / one-core / npm / kit-std | 13 · PASS · ALL OK · all 0 |
| e2e BANHOA tt | 143/143 |
| presence | 35/35 (2nd running) |
| week-wait | SWAP0 34 ×2, SWAP1 34 + 33/34 (A1 «guest presses Sẵn sàng at the last buổi» — not yet looked at) |
| qwait | 5/7 (rows 2: copy wait) — same load flake as r2 (r2 alone rerun 7/7); rerun alone |
| thin-g ×10 (swap0×5, swap1×5) | all 28 base rows ok ×10 (0 G1 stalls), **«G10 no page error … 10 s of her new life» ok ×10**; NEW row «G10 her person keeps a rank» **FAIL ×10** — see below |
FINDING (new, from the rku-trace): her S.rank is a number every time (fill count 0 = the source fill never needed in 10 runs), but rkName THROWS (caught upstream, so no page error) for ANOTHER person v during the opening days after her rebirth: stack rkName ← knownList (jhc:48 `rkName(v)`) ← KNOWN ← pcfTaste ← pcfInfo ← pcard; TypeError RANKS[undefined].n ⇒ a person card (pcard) is drawn for a person with no rank who is not caught by the «Tú nữ» guards (jselxsc rkName wrapper: p.tuNu && T(); jnseq nsPre: p.tuNu && nsTu() or Z.keptV). Effect: that card's info part silently fails (law 6b real person / law 3 clear result). Same family as REVIEW 3 (rank reader on a rankless person).
NEXT (seat 8): (1) add the person to the rku-trace throw snapshot (arguments[0]: id, name, tuNu, rank, r0, coop, which list) and catch it in 1 thin-g run; (2) fix the family at the source: every person a card can show during the opening days gets «Tú nữ» (tuNu flag on that list) or rkName/kszRankName/rkOfFace treat a rankless non-S person as «Tú nữ» only while selx days are on (nsPre extension) — no silent catch; (3) narrow the G10 row to: S.rank missing (poll) + any rkName/kszRankName throw (keep — it now proves the fix), rerun thin-g ×10 0 FAIL; (4) look at week-wait SWAP1 A1 (1 of 4) + rerun qwait alone; (5) restack on LIVE 918e1419 (Foreman B ROOT 5 order) — assemble.py = LIVE list + jbalpr.js after jbal.js; keep both jkitsel changes if kit-flip-move-r5 landed; bash dev/site/build_site.sh; assets.json = LIVE; (6) RV READY to B-RV-10 session_01N1tNP6x9TtBYkp3XidvtBq + line to Foreman B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh.
Local: cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1; python3 dev/build/assemble.py; gate list = seat-7 gates table; diagnostics libs: dev/test/lib/scn-trace.js (week-wait), lib/rku-trace.js (thin-g).

### SEAT 8 — r4 RANKLESS + restack on LIVE ba9c62c8 — 12/02/2026 ~03:55Z
depth 1, START_CTX ~3% (get_session used_tokens 0 at start → own estimate)
PRIORITY #1 CHECK: OD 01/12 coop relive / REVIEW 3+4 | main LIVE ba9c62c8 (rkName j8:13 = RANKS[rkOf(p)].n, unchanged since LIVE 918e1419 → pre-existing LIVE family) | review/coop-thin-g-relive-r3 (continued, no new branch) | claims B-COOP-THING-8 (this seat)
KIT CHECK: reuses kitTitle (KIT 48.2 non-consort tag rule, j79) — no new part; kit-std-scan Fold+iPad = LIVE counts.
Branch **review/coop-thin-g-relive-r3 @ 3aae3041** (pushed): f8296e5a RANKLESS · fe61c577 merge LIVE 918e1419 (built-only) · 3aae3041 merge LIVE ba9c62c8 (jcoopthinf cardLater conflict: kept r3's title/hint from the host answer + LIVE F-PNUM `rkVal` bar reader; built files rebuilt; assets.json = LIVE).
WHO (rku-trace extended with `who`: id/name/flags/every list holding her): NOT her, NOT a tú nữ. The rankless person is every NON-consort person a card shows: her maid (S.maid), S.staff, S.court.tq/ksp/ty/ped (Tổng quản, Kính sự phòng, Thái y, Tiểu Tùng Tử), visitors. Seen on the HOST at life 0 «Nhập cung» too → not co-op, not the rebirth window: LIVE solo family. Stack rkName ← knownList (jhc) ← KNOWN ← pcfTaste (try/catch = the silent catch) ← pcfInfo ← pcard: the «Đã biết» part of every servant / court card silently vanished (laws 3, 6b).
FIX (source, whole family, law 11): j8 `rkName(p)` — a person with no consort rank (`rkOf` not 0..6 and not ≥7) is named by her real post word `kitTitle(p)` (KIT 48.2: «Tổng quản thái giám», «Thái giám», «Thái y», «Cung nữ tam đẳng»…), "" when none; re-entry guard; never RANKS[undefined]. No «Tú nữ» stamping (they are not tú nữ; the jselxsc / jnseq «Tú nữ» wrappers stay as they are for her and the kept tú nữ).
FAMILY SCAN dev/test/rankless-scan.js (solo Fold page: every named object reachable from S + rivals through rkName / kszRankName / kitTitleOf / KNOWN, at start and after 2 weeks):
| | people | rankless | throws |
|---|---|---|---|
| before (j8 = LIVE) | 35 | 25 | rkName 25 (start) + 25 (week 2) — RANKLESS FAIL 2 |
| after | 40 / 37 | 30 / 27 | 0 — RANKLESS PASS |
Other RANKS[x.rank] readers checked by grep: they take rivals / consorts only (j15 rival card, j2 rp, j27 tuyển tú, j61 consort branch, j63 kaWho guards `RANKS[v.rank]&&`) → not the family.
GATES on **3aae3041** (logs /home/user/wt/g8/G, container-local; previous sha fe61c577 in /home/user/wt/g8/G-fe61c577):
| gate | result |
|---|---|
| scene-owner-scan (first) | PASS |
| rank-fill-scan | PASS |
| rankless-scan (new) | PASS (before FAIL 2 / 25 throws) |
| room-clock / one-core / npm | 13 · PASS · ALL OK |
| kit-std-scan Fold+iPad REPORT_ONLY | r4 PASS (0) = LIVE ba9c62c8 PASS (0) ← keeper-15 owed proof: net no-op solo. (On fe61c577 vs LIVE 918e1419: both FAIL 1, the same X08 court «Trong cung: Chương 1…» ellipsis = LIVE.) |
| presence | 35/35 · R2 «host reload: room advances one buổi after» FAIL 1 run (2 rows, 1335 s slow run) · alone ×2 35/35 → 3 of 4 runs green; FAIL text kept in presence2.log |
| week-wait | SWAP0 34 ×2, SWAP1 34 ×2 (on 3aae3041). On fe61c577 SWAP1 run 2 = 32/34 (A1) — see below |
| qwait (alone, sequential) | 7/7 |
| e2e BANHOA tt | 143/143 |
| thin-g ×10 (swap0×5 + swap1×5) | all 30/30 ×10, «G10 no page error» ok ×10, **«G10 her person keeps a rank» ok ×10** (was FAIL ×10), RKU throws 0. On fe61c577: 1 run G0b FAIL (host took no Danh in 10 s, phone right) → swap1 alone ×2 ok; 0 on 3aae3041. |
WEEK-WAIT SWAP1 A1 (step 4; 1 of 4 at seat 7, 1 of 4 on fe61c577, 0 of 2 on 3aae3041): failing row is «A1: both at buổi 3, nothing queued» then «guest presses Sẵn sàng». Shape: iPad HOST at the last buổi with Q=1 «Kẻ hầu» (a jdfv NPC encounter in the jfocus scene: body kpk-open kdlg-on, top DIV.kfoc-veil, #modal hidden, kfocN/kpkN 0 = coop-clear tapped nothing), guest #next already «Chờ hảo hữu…». The room still steps (every later A1/A2/C row ok, no page error) → not a hold; the harness clear (coop-clear 4/4c) does not pick that board. Not fixed (test harness, not this branch's family); FAIL text kept in G-fe61c577/ww1b.log.
NEXT: RV READY to B-RV-11 session_01N1tNP5p9Evyvqrm1WWy26Q (reviewer changed from B-RV-10 per Foreman B ROOT 5); keeper now B-KIT-ROWS-18 session_01N1tNP3eSGnsWNeZzeHmCQw (kit-std proof above).
<<<<<<< HEAD

### SEAT 8 — r5 (B-RV-11 REVIEW 9 FAIL 1 + Foreman B law-11 order) — 12/02/2026 ~08:50Z
PRIORITY #1 CHECK: REVIEW 9 (reports/b-rv-11.md e39c13e80) + Foreman B 05:19Z / 05:49Z law-11 orders | main LIVE 5dd8f836 (contains fd1d6205): promoReqP j8 RANKS[rkOf(p)+1], ~226 raw RANKS[ lines | review/coop-thin-g-relive-r3 (continued) | claims B-COOP-THING-8.
Branch **review/coop-thin-g-relive-r3 @ f691e2e2** (pushed; on LIVE 5dd8f836): d2d9dbbb RANK-AT-STORE · c6a6d43d merge LIVE 5dd8f836 (assemble = LIVE list incl. jkactcol + jbalpr.js after jbal.js) · 3bd… RANK-READ helpers · f691e2e2 entry guards + rebuild.
ROOT (REVIEW 9): her new life's blob at «Chuyển kiếp» can reach the HOST store without a rank; the host then runs her per-tick work (F6 exTick → exElig → exBase → promoReqP) on it. FIX at source: jcoopthin `rankIn` — TH.seatOf fills the stored person's rank (room P.rank → origin rank → 0 = the phone's RANK_FILL rule) the moment it is stored; withSeat fills again at context entry (belt, room rank first). Proof: new thin-g G10 host row; in one run the store really came rankless (store fill 1 at storing).
FAMILY (law 11, one helper set in j8): rkRow(r) = RANKS row or null · rkWordN(r) = rank word, "" for no rank · rkWordP(p) = rank word or the person's post word (kitTitle) · rkHas(p) = has a consort rank. Readers moved onto them: rkName, promoReqP (no rank → no promotion road), rp, sungFloor, accRkName, kmRankName, exRk, kitWhyRank, kpmResLine, prRankName, spyWho, pbSungCut; entry guards (no rank → safe return): exGraceUp, exDirectUp, promoFullSeat, bcAsk.
SCAN dev/test/rank-reader-scan.js (discovers every global rank reader from source, ≤ 9 args: RANKS[ / rkRow / rkWord* / rkOf()±n / SEATCAP / RIMG / RCOL; control call on a ranked consort excludes non-rank throws):
| case | LIVE 5dd8f836 (same scan) | r5 f691e2e2 |
|---|---|---|
| A her person, rank taken off, her build path refills | FAIL 11 (rp, rankBoard, demoteReview, accRkName, spyWho, chapRankOpen, exBase, promoFullSeat, pbSungCut, pbDlRows, tsPromoPanel) | 0 |
| B rankless court man / maid | FAIL 11 (rp, accRkName, bcAsk, spyWho, exBase, exDirectUp, promoFullSeat, exGraceUp, pbSungCut, pbDlRows, kpmResLine) | 0 |
| C reader taking a rank number, given undefined / NaN | FAIL 5 (sungFloor, kmRankName, exRk, prRankName, kitWhyRank) | 0 (11 readers) |
| D every consort in rivals has a rank, start + 4 weeks | ok | ok |
Readers found 91 (LIVE) / 94 (r5). The remaining raw RANKS[v.rank] reads sit inside list renderers / ticks over rivals: case D + the thin-g G10 row (both seats' consort lists) prove no list entry is rankless (friend stand-in rank = s.rank||0, jcoopworld buildFriend).
OWED UI tour (dev/test/rankless-card-tour.js, shots /home/user/wt/g8/G/tour, container-local): servant / court card (Tống ma ma, Giáo tập ma ma) Fold + iPad looks the SAME before/after — tag «Giáo tập ma ma» comes from kitTitle both times; «Đã biết» is not shown for id-less people by design (pcfIntel e.id==null), and KNOWN caught the old throw → []. So the fix is internal (no hidden throw), no visible change.
GATES on f691e2e2 (logs /home/user/wt/g8/G; FAIL texts kept):
| gate | result |
|---|---|
| scene-owner / rank-fill / rankless / rank-reader (new) | PASS ×4 |
| room-clock / one-core / npm | 13 · PASS · ALL OK |
| kit-std Fold+iPad | r5 PASS 0 · LIVE FAIL 1 (X08 court «Trong cung: Chương 1…» ellipsis — the random-start line seen on both sides before) |
| presence | 35/35 ×2 |
| week-wait | SWAP0: run a FAIL 3 (timeout; host on a «Việc khó xử» card drawn as the vòng người kring-live, coop-clear 0b loops back/turn — ring harness family, r5 does not touch rings) · runs b, c, d 34/34 → 3 of 4 · SWAP1 34/34 ×2 |
| qwait | batch 5/7 (row 2 copy wait — the known load flake) · alone 7/7 |
| e2e BANHOA tt | 143/143 |
| thin-g ×10 | 9 × 31/31–32/32 + 1 × 30/31 (tg0_4: G2 `inv` host 23 vs solo 22, all other keys equal; G2 ok 66× earlier this seat) → swap0 alone ×2 31/31. «G10 keeps a rank» ok ×10, NEW «G10 host store rank + per-tick readers + both consort lists» ok ×10, 0 page errors ×10 |
NEXT: RV READY → B-RV-12 session_01N1tNP3abbk2Wxoa1jjT1q7. N14 (co-op part H: BAL.coop.keepGap .25 + retire the old guest-state guards) is next on this seat per MAIN 221; ctx at report ~36 % (roll line 43 %) → recommend a fresh seat for N14. PRIORITY #1 pointers gathered: OD L2048 + OD 30/11 ~06:00Z «câu 5 theo khuyến nghị 20-30%», FOREMAN_B_STATUS ORDER MAIN 213 06:00Z, CLAIMS 30/11 03:55Z (B-COOP-THING part H, OD L1489), old guards = main comments «deleted when level >= 3/5 is the default, part H» (all.js ~40180, ~40420, ~70797).
=======
>>>>>>> 62fcb600 (FOREMAN B c1: status line)
