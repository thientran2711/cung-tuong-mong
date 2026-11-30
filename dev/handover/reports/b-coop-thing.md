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
