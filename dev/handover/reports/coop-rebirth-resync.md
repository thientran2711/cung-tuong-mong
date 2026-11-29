# COOP-REBIRTH-RESYNC + co-op «Ban hoa» b1 every kiếp — B FIXER session_01N1tNP4AAwyivs8RtLx14fV (Foreman B ROOT 3)
PRIORITY #1 CHECK ('seatresync|coop-rebirth|rebirth-resync'): OD 0 | ledger 0 | claims 8 | main 5 (jcoopworld.js seatresync) | review/* 3 (coop-rebirth-stuck r6/r7 = Foreman D's host «Sẵn sàng» heal, other family) | archive 0. ('ban hoa'): OD 19 | ledger 0 | claims 8 | main 15 | review/* 0. Same-family check: COOP-QCARD r2 9f0bd3ed (held result card under a kit scene, z order) and coop-dayq-noclock c32160d8 (kmFree hold on the «Phối đồ» board) are OTHER families (no overlap with seat copies / begin / sendMe). RV-163J flake verdict on «same world» = consistent with (B) below.
KIT CHECK: no UI touched (no new or changed part; no player-visible word added).
Branch review/coop-rebirth-resync on LIVE bd47c753.

## (A) Fault 2 — co-op «Ban hoa» b1 every kiếp: REAL GAME FAULT (not harness, not a fixed seed)
Evidence 19dd13c0 (room RCT6): guest k1 played a real life to «Ban hoa» at Điện tuyển. k2…k6 were 3 taps each: title «Chơi một mình» → «Chọn sổ» «Trở lại phòng» → «Thái hậu» card → Ban hoa again, ident «Nhan Kiều Ân» every time. So no new life was ever rolled: the ENDED life came back alive just before its end and replayed it.
Root: a life that ends in a co-op room (any over(): death, ban hoa, xuất cung) left (1) this device's rolling seat snapshot and (2) the server's seat copy at the last alive moment (CW.snap returns null once S.dead), and (3) the room's P[seat] alive (the room learns of the end only from her NEXT life's sendMe). begin() on a rejoin (reload, «Trở lại phòng», room link, another device) saw P[seat] alive → fromCanon + snapLoad → CW.restore of the pre-end copy («restored 0.0 u1»). Same for the host seat (law 1) and from another device (server copy). Also: a death could be undone by a reload.
The j52 fixed thân phận is NOT the cause (nlNew runs on accept, also on the thin guest's accept); a new kiếp does roll fresh once it is actually reached.
Fix (dev/build/jcoopworld.js): endMark() on every over() (and on any render that finds S.dead) writes an END MARK {ended:1, room, seat, life} over the local seat snapshot and pushes it as the server seat copy; begin() treats P[seat] whose life carries the mark as ended → newLife (Luân hồi), the same road as a room that already says dead. Two law-11 neighbours found by the new test on that road and fixed: (i) a fresh page had CW.life 0 → the reborn life became life 1 again (an older life number, LIVE had it on the P.dead road too) → begin sets CW.life from P[seat].life first; (ii) the reborn guest on a fresh page never ran syncRoom → no «where» of the buổi → «Đợi hảo hữu» for ever → sendMe takes the room snapshot's where, and the host re-sends where when the friend's new life arrives.

## (B) Fault 1 — «week after rebirth advances» stall + «same world on both seats»
LIVE bd47c753, my box, one browser test at a time, local Worker (wrangler dev --local :8799), COOP_LIFETR=1:
| run | result | «week after rebirth advances» | other FAILs |
|---|---|---|---|
| LIVE-1 | 140/143 | PASS | same world after week 3, after rejoin; R10RV after rejoin |
| LIVE-2 | 139/143 | PASS | same world after week 1, 2, 3, after rejoin |
The stall did not reproduce in 2 LIVE runs (RV-163K: LIVE 1/2 bad). «err seatresync undefined» is NOT an error: it is the Worker's normal answer to a seat DELTA based on a stale version (index.js seatd → client sends the full copy; jcoopworld seatresync handler); it shows in good runs too.
«same world» root (WDIFF-SEAT dump added to the test): at every failing compare BOTH seats were already in buổi 1 of the new week (trace «bend n.0 → onBuoi n.1», wxDay.at/sk 4 = host khắc 4): the post-merge check chain outlived the room clock (BAL.coopTm 5 min on this box), the HOST's time-up stepped both seats (forceBend). The paths that then differ are host in-buổi NPC numbers (staff suc / bac / loyal / tin / af / mp, danh, spc.rel, doctor, ky.cd, chatM, pmW, wxDay.at/sk) and one guest post-merge night card (gUc fractions from her thị tẩm cards closed after the merge). By design a number with a numeric base waits for the merge (jcoophl header, merge.js m3 «added twice» guard) — not a lost resync.
LAW 11 table (every per-seat / world field named by MAIN 179 + every path in the dumps):
| field | where written | reaches the other seat | verdict |
|---|---|---|---|
| S.emp.met.* | host + guest acts | merge (numbers) | KEEP — not seen in my dumps; in-week by design |
| S.wxDay.at / sk | host wxkSync (host's own khắc marks inside the world day) | merge; guest keeps S.wxkG | KEEP (host-personal marks; d/s/u/lv equal) |
| staff loyal / tin / af / suc / bac / mp | host buổi NPC turn, guest acts | merge | KEEP (in-buổi numbers) |
| danh, spc.rel, doctor, ky.cd, chatM, pmW | host buổi turn | merge | KEEP |
| emoH / mk (feelings) | each seat (jmoodknow) | merge; test prints as «other family» | KEEP (already info-only) |
| gUc | ghenUp on the seat whose card closed | merge | KEEP |
| P[seat] life / end (rebirth) | sendMe only | — | FIXED (end mark, life counts on) |
| seat copy after an end | none | — | FIXED (end mark local + server) |
| where after a fresh-page rebirth | syncRoom only | — | FIXED (room snapshot + host re-send) |
Test fix (dev/test/coop-e2e.js, test only): room clock long in this test (COOP_CLOCK=1 keeps it; the clock has coop-timer.js / coop-rejoin-stats.js), each seat's world copied AT the merge (COOP «week»), a NUMBER one seat moved after its own merge copy is printed as info, everything else still gated; WDIFF-SEAT dump on a fail.

## Tests
- NEW dev/test/coop-rebirth-end.js (Fold 755x1000 host + iPad 1180x820 guest, local Worker): G1 guest ban hoa same device, H1 host death same device, G2 guest death from ANOTHER device, then one week for both. LIVE FAIL 6/29 (all three «restored» the ended life) · fix PASS 29/29 · MUTATE (endMarked removed from begin) FAIL 7/29.

### The trace «err seatresync undefined» explained (Foreman B 21:29Z)
- Printer: jcoopworld.js:485 `COOP.on("error",m=>{T("err "+m.code+" "+m.msg)…` — the generic error logger prints `m.msg`.
- Sender: coop/worker/src/index.js `seatd` branch (~:204/:207): `{t:"error", code:"seatresync", sv:cur}` — it carries `sv`, never `msg` → «undefined». It is sent when her seat DELTA is based on a version that is not exactly the stored one (normal after a reconnect, a week change or a rebirth: the server's seat copy was dropped by `me` / `week`, or a seatok was lost).
- Client answer: jcoopworld.js:1201 `seatresync` handler: seatBase/seatBusy/seatPend/seatLast reset, `T("seatresync "+sv)`, snapSoon() → next push is the FULL copy. It touches ONLY the seat-copy state (never pend / sent / bend / nrdy / ngoW / Q). In my runs it appears in passing runs too (e.g. coop-rebirth-end G1 host trace «err seatresync undefined · seatresync 7» and the week went on).
- So it is a real, harmless game path, not the cause of «B pend:true / B never sends ended». With pend true, sendEnd is gated in tryEnd only by Q.length / S.mg / S.dead / frozen() / resWait() and in sendEnd by cyHold / cyHer(); none is read or written by the seat-copy code.

### (C) Real-play hang 3T7K wk70 (Foreman F 21:15Z via Foreman B 21:41Z) — ROOT + FIX
Symptom: host ended (server ended.a true, #coopfz «Đợi hảo hữu xong tuần»); guest at tối, #next «Chờ hảo hữu…» DISABLED, server ended.b false. F's probe (flight2-coop1j.d/cw.js) read `CW` (not a page global; the object is window.COOPW) and the profiles live on F's box, so no replay here; root read from the code against the screen:
- «Chờ hảo hữu…» at tối with pend false and sent ≠ week = lockNext's nReady() (her «rd» is out, CW.nrdy = week).
- Host commits on her rd (nfr) → his night → his end → nOtherEnded() → guest nCheck sets ngoW = week; her night then waited on needWhere() (whereKey ≠ week.3).
- After his night the host's next sendWhere is buổi 0 of the SAME room week, which also becomes the room snapshot's `where`: a guest who missed the tối «where» (rejoin / reload / a life begun at tối on a fresh page — this room had many rebirths + 4 reopenings) can never get it → her night never runs → her end never goes out → both seats stuck for ever. The «Nghỉ ngơi with no khắc cost» side finding is the same state (her khắc are spent, the buổi never steps).
Fix (law 11, every tối gate that waited on the «where»): whereWait() = needWhere() && !(at night && the friend's end is out) used in nCheck (night run), the tối press (wantB / nightReady), wantB go, CW.nightEnd and lockNext's lock. Day buổi steps keep needWhere (the host is still in that buổi there).
Test: coop-rebirth-end.js N1 (guest ready at tối, her tối «where» dropped, host ends first → the week must merge).

## Results so far (fix = review/coop-rebirth-resync; local Worker wrangler dev --local :8799; one browser test at a time)
- coop-rebirth-end.js r2 (31 checks, + N1): LIVE 8330e8b8 FAIL 7 (G1 life not new, H1 ×3 restored, G2 ×2 restored, N1 guest stuck at tối «Chờ hảo hữu…», wk 'missed', ended {a:true,b:false} = the 3T7K hang) · fix 30/31: N1 was a TEST fault (the loop never read the guest's night cards; her night DID run, pend true, Q full) → test fixed in 9c… «N1: the guest's night cards are read too». Earlier r1 (29 checks): LIVE FAIL 6 · fix 29/29 · MUTATE (endMarked removed) FAIL 7.
- coop-e2e on the fix (base 8330e8b8): s1-1 143/143 · s0-2 142/143 (one guest post-merge face id S.fidUsed.52 from her deferred thị tẩm card → same-world filter refined, commit «a value equal at the merge that only the guest moved…») · s0-1 browser crash «Target page … closed» in week 2 then hang to timeout (infra, re-run queued as s0-4). s1-2 / s0-3 / s1-3 were running at rollover.

## HANDOVER (27/11 ~23:59Z, ctx 39 % ≥ START_CTX 4 % + 25 %) — for the successor B fixer
Branch review/coop-rebirth-resync 07c5d9c5 (pushed) = my commits + merge LIVE 5fb13d60 (NOT yet assembled / gated on 5fb13d60).
Commits: 6bfa86ed (end mark, life counts on, fresh-page where, coop-e2e clock + merge copy, new coop-rebirth-end.js) · e2e stall dump widened · whereWait tối family + N1 · N1 test fix · same-world filter refine · merge 8330e8b8 · merge 5fb13d60.
TODO:
1. Sparse worktree from origin/review/coop-rebirth-resync; `python3 dev/build/assemble.py`; `cd coop/worker && npm install && npx wrangler dev --local --port 8799` (background).
2. coop-rebirth-end.js on the fix (expect 31/31) + MUTATE N1: in dev/index.html replace `function whereWait(){return needWhere()&&!(nAtNight()&&nOtherEnded())}` by `function whereWait(){return needWhere()}` → expect N1 FAIL; re-assemble after.
3. coop-e2e SWAP0 + SWAP1 ×3 green on the fix (`COOP_LIFETR=1 [COOP_SWAP=1] node dev/test/coop-e2e.js <out> http://127.0.0.1:8799`, ~25 min each). A FAIL «same world» now prints «WDIFF-SEAT» per seat: if a path differs AT the merge (not moved after it) that is real — root it.
4. Foreman B ask: ≥6 LIVE samples of «week after rebirth advances» (LIVE worktree, same test copy from the branch). 2/2 + my rebirth-end runs so far never stalled after the rebirth itself; RV-163K's «B pend:true» matches the 3T7K shape once a guest misses the tối where (now fixed) — if a LIVE stall shows, the widened dump (Q0 / modal / cyHold / rpend / frozen / selx / life trace) names the gate.
5. Gates ALONE: coop-qcard.js, dayq-hold-coop.js, oldsave-r1 (dev/test/oldroom-r1.js / oldsave test per brief), quickcheck (one process).
6. Then «SẴN SÀNG KIỂM review/coop-rebirth-resync <full sha> (BIG co-op)» at END of FOREMAN_B_STATUS.md + send_message Foreman B child 1 session_01N1tNP4nhQ82RVmZCb5akZg.
Notes: «err seatresync undefined» = harmless (see above). F's probe cw.js reads `CW` (undefined global) — use window.COOPW in any replay. Disk: delete worktrees when done.

## r2 (B FIXER COOP-REBIRTH-RESYNC r2, session_01N1tNP2Y1YMPHDUwpnNDb8J, 28/11 ~00:00–09:55Z)
PRIORITY #1 CHECK ('coop-rebirth-resync|whereWait|endMark|heartbeat|kg82skip'): OD 1 | ledger 0 | claims 8 | main 4 | review/* 1 (this branch) | archive 0.
Branch review/coop-rebirth-resync **752a40b8** (pushed) = r1 work + merges LIVE 5fb13d60 → f7ea14b7 → 22afefb4 → a96564ad (merge-tree clean each time; assembled clean) + 4 r2 commits:
- 34d6c2af test: coop-e2e «same world after rejoin» — the guest's fresh page has no merge copy; her restored world stands in for it (host-only in-buổi NUMBER moves, e.g. R#10.spc.rel:me = statpace carry, law-11 table KEEP, stay info as after week n).
- 78652f5e + 11446a4b FIX (real, found by coop-e2e SWAP1 on LIVE f7ea14b7 week 1: guest pend:true sent -1, Q 0, no modal, not frozen, > 90 s = RV-163K «B pend:true» shape): seat steps were retried only by events (render / closeModal / status / ack); a gate that cleared with no event left the seat waiting for ever → jcoopworld: one 2.5 s heartbeat `soonEnd()` while CW.pend / pendBuoi / wantB (NOT the night flags: nCheck would re-enter an open night choice every beat); tryEnd traces «endHold <gate>» once per change. Test coop-rebirth-end **N2**: no-heartbeat FAIL / fix PASS (MUTATE run 32/33 with N2 the only FAIL; fix run N2 PASS).
- coop-rebirth-end H1 test fix: a host reborn as a palace servant sits in her mistress's staff (placeFriend friendSrv), the «sees the new life» check now looks there too.
- 11446a4b test: dev/test/lib/coop-clear.js — the steal game has no «Thôi, không chơi» any more (owner 26/11 ~22:43Z, jsmg quick:false) → bot gives up with the kg82 ✕ (SWAP1 sat on the steal rules screen at 1:3, both seats «Chờ hảo hữu…»: harness only).
GATES done: coop-rebirth-end 31/31 on 07c5d9c5 (+ MUTATE N1 27/31 FAIL as expected); coop-e2e on 34d6c2af: SWAP0 143/143 ×2, SWAP1 143/143 ×1; on 65df9553: SWAP0 143/143 ×1, SWAP1 140/143 (→ the heartbeat fault above). On 752a40b8 SWAP1 run 1 was at 135 checks / 0 FAIL when I rolled (result lost with my container).
coop1i (WORKLIST row 19) verdict: same screen pair as N1 (guest «Hết buổi · Chờ hảo hữu…», host «Đợi hảo hữu xong tuần», survives rejoin) = tối whereWait root, closed by N1; matched by shape (coop1i evidence holds no COOPW trace).

## HANDOVER (28/11 ~09:55Z, ctx ~25 % of 1M, START_CTX 6 % → roll line 31 %) — for the successor (opened by Foreman B)
NEW ORDER (Foreman B 09:42Z, from MAIN 189, verbatim in FOREMAN_B_STATUS / MAIN_STATUS 09:12Z): ★ PLAY-STOPPER room e E8EH (review/flight2-coop d41e7776, dev/handover/robot/flight2-coop1j.md §«COOP HANG REAL — room e», CDN img/_review/coop1j-e/{HANG-host,HANG-guest,P-guest-rest-nomove}.png): host ended week 306; guest (seat b) Phế phi · LÃNH CUNG, tuần 2 buổi 3 «Hết buổi», #next «Chờ hảo hữu…» DISABLED, server ended {a:true,b:false}; «Nghỉ ngơi» / «Che chở» resolve but the clock stops at used 3 («còn 1» for ever); only «Rời cung» left. + (4) in that state the last khắc is never spent = free rest / thiện cảm farm; (5) co-op reload → save rewind (host lost 6 buổi). Fix the WHOLE family: every guest place/state at the host's week end (lãnh cung, xuất cung, sick, away, dialog open). Merge LIVE c03d6ee7 (has coop-qcard-r3). ONE SSK for all.
Leads (not proven): lãnh cung week path = jkc.js:314–318 (endTurn → COOPW.weekEnd when isKc(); COOPW.altTurn = kcEndTurn). Guest #next lock = jcoopworld lockNext:356 (`waiting()||frozen()||pend||!base||bend||eR (CW.eWait: jcoopthine:84 + jcoopthinf:93 F.pend)||nReady()||whereWait()||pendBuoi||gap`) → first dump which term is true on a lãnh cung guest after the host's end (the endHold trace + a lock-reason trace would name it). The «còn 1» clock stop suggests her last khắc is capped by the room clock / host hour (thin E/F) once the host has ended — same idea as whereWait: when nOtherEnded() her own tối must be able to finish. Repro: coop-rebirth-end style pair (local Worker), put the guest in lãnh cung (find how tests do it: git grep -n "kc\|lanhcung" dev/test | grep -i coop), host ends first → guest must end (no-fix FAIL / fix PASS / MUTATE FAIL).
Then: coop-e2e SWAP0 + SWAP1 ×3 (each ~10–70 min; run each in its OWN background call — the tool kills a call at 2 h; never two browsers), coop-rebirth-end, ≥6 LIVE samples (LIVE worktree + this branch's coop-e2e.js + lib/coop-clear.js), coop-qcard (now on LIVE c03d6ee7), dayq-hold-coop, oldsave-r1, quickcheck ALONE → SSK to Foreman B session_01N1tNP4FQic23a4wJXFSmP4.
Notes: dev/index.html is gitignored (built by assemble.py); local Worker `cd coop/worker && npm install && npx wrangler dev --local --port 8799`; coop-e2e «buổi lengths» median ~360 s on some runs = room clock 5 min + pause, not a game stall (timeouts 0).

## r3 (B FIXER COOP-REBIRTH-RESYNC r3, session_01N1tNP2oQWGfQiP1xarkywv, depth 3, START_CTX ~3 %, 28/11 09:45Z–)
PRIORITY #1 CHECK ('coop hang room e|coop1j|whereWait|COOP HANG 772bee4f|lockNext|nfFin|dateFix'): OD row 19 | main LIVE c03d6ee7 | review/* this branch + review/flight2-coop d41e7776 (evidence) | claims B-COOP-REBIRTH-RESYNC r3 = me. KIT CHECK: no UI part touched; one existing player word reused («hết khắc buổi này», j15 whyTime), no new word.
Branch review/coop-rebirth-resync **c48d44c7** (pushed) = 752a40b8 + merge LIVE c03d6ee7 (257bebf3, clean) + the r3 fix. Test file updated after it (harness only, see «Open»).

### ROOM E ROOT (from the room-e checkpoints on review/flight2-coop: dev/handover/robot/flight2-coop1j.d/room-e/{guest,host}-final.ckpt.json, seat copy «ctm-coop-wk» decoded with j6 slotDec)
- Guest seat copy: room week 306, buổi 3, nrdy 306, sent 305, pend false, whereKey 306:3 (she HAD the where → not r1's whereWait), S.turn 105 tuần 2 → **jnf day 317**, S.nfC 317, **S.nfW 317 (waiting for the host's word of day 317)**, nfFin 311.
- Host seat copy (new life k4 after the in-room «Chuyển kiếp»): sent 306, S.turn 105 tuần 0 → **day 315**, nfFin/nfLast 314 (he ended day 314).
- So ONE room week held TWO seat calendars (jnf/jnight/night gate read the day as S.turn*3+S.tuan). jnf guest endTurn (`else if(S.nfFin!==d){S.nfW=d;ask();hold();…}`) waits for the host's word of HER day; the host's reply(d) answers only today or a past day (again(d<day())) → day 317 > his 315 → no answer, ever. Her night never ran → no end → server ended {a:true,b:false} for ever.
- «còn 1» (item 4) = the same state: jnf hold() puts used 4 back to 3 (so j6 does not turn the day while the night waits) → every act («Nghỉ ngơi», «Che chở») ran again for free at «còn 1», the clock never moved (and each auto-turn went back into the same wait).
- Repro on LIVE c03d6ee7 (new test case D1: guest's calendar one tuần off the room's, both ready at tối, host ends) = **FAIL: the week never merges in 150 s** (guest nf x «wait», «Chờ hảo hữu…»). Plain lãnh cung (L1) and host-reborn-at-tối (K1) do NOT hang by themselves: the calendar is the trigger, lãnh cung was the bystander.
- Where the drift came from in room e is not proven (candidates: a life built on CW.dying = the world at a death inside her own night / month tick — host-k3 «Phát điên trong lãnh cung» is a month-tick death; a restored seat copy / rewind). The fix closes it at the two places it matters, whatever the source.

### FIX (c48d44c7)
1. jcoopworld **dateFix** (ONE ROOM CALENDAR): before her night (nightReady, nCheck's night run) her year/month/tuần/turn = the merged world's date CW.base.W.S (never while her night / end runs or is out, never in selection days / thin E); attach (a new life put into the room) takes the merged week's date, not CW.dying's.
2. jnf **frEnded → finOut**: a guest waiting for the host's night word stops waiting once his WEEK END is out (his end is his last word; who held tonight comes with the merged week, B2 S.tn). LAW 1: the host's wait for her choice ends (Thôi) once her week end is out (step).
3. jnf **nfDayHeld** (item 4): while the night holds her spent day (S.nfC = today, waiting for the word / a held choice, no card open) can() is false and whyTime says «hết khắc buổi này» → no free last khắc.

### LAW 11 table (every guest place/state at the host's week end; + LAW 1 host side) — dev/test/coop-hang-e.js cases
| case | state of the late seat | how | LIVE c03d6ee7 | fix |
|---|---|---|---|---|
| D1 | guest, calendar off by 1 tuần (room e) | ready, host ends | FAIL (never merges) | PASS (merge + one calendar) |
| D2 | host, calendar off (law 1) | guest ends first | PASS (host waits ≤ waitMs 90 s) | PASS |
| M1 | guest lãnh cung, host's night words all lost | ready, host ends | (run pending) | PASS merge; «ended first ≤60 s» strict check FAIL = host's designed ≤90 s wait for her choice → check widened to 150 s |
| L1 | guest lãnh cung | ready, host ends | – | PASS |
| K1 | guest lãnh cung, host dies + reborn in room at tối | host ends | – | PASS |
| F1 | guest lãnh cung, host's own night played early (S.nfN, no fin) | ready, host ends | – | PASS (host's again() fallback) |
| L3/L4/L5/S1/W1/R1/H1/H2/HK/K2/F2/FH | clock run out / rejoin (5) / dialog open / sick / away / plain rejoin / host lãnh cung / host clock / host reborn | | full run in progress at handover (old harness hit «Việc khó xử» kopt cards: fixed in the test after) | |

### Item (5) co-op reload «SAVE REWIND» — analysis, not fixed yet
- Guest b1227→b1223: harness clock 9.104.0.0 → 9.103.2.0 = her LOCAL next day (after her own night, before the merge) went back to the room's week start on reload; host b8→b2: clock 9.105.1.0 → 9.105.0.0 = same shape (the host's local post-end day). A seat's local day after her night is not real until the merge (fromCanon on onWeek replaces it), so the reload restores the room week — the harness reads it as a rewind. Open question for the successor: does the replayed night after such a reload give anything twice before the merge overwrites it (law 6c)? Cases L4/R1 («(5) the reload keeps her tối») gate the at-tối reload.

### Gates / results so far
- coop-hang-e (fix c48d44c7 + test fixes): D1 PASS, D2 PASS, M1/F1 PASS (merge), K1/L1 PASS (earlier runs). LIVE: D1 FAIL.
- NOT done yet: MUTATE (dateFix → return false; frEnded → return false: expect D1 / M1 FAIL), full coop-hang-e SWAP0 + SWAP1, coop-rebirth-end, coop-e2e SWAP0/1 ×3 (+ MAIN 189 09:46Z: make coop-e2e green on LIVE as proof; r2's SWAP1 135/0 on 752a40b8 — result lost, re-run), coop-qcard, dayq-hold-coop, oldsave-r1, quickcheck ALONE.

## HANDOVER (28/11 ~11:15Z, ctx ≈ START_CTX 3 % + 25 % → roll) — for the successor B fixer (opened by Foreman B)
Branch review/coop-rebirth-resync **d1ae72a3** (pushed) = c48d44c7 fix + test harness fix. A full coop-hang-e run on the fix (all 18 cases) was started at ~11:10Z in my container (result dies with it): re-run it.
TODO, in order (ONE browser test process at a time; local Worker `cd coop/worker && npm install && npx wrangler dev --local --port 8799`; `python3 dev/build/assemble.py` after every build change; LIVE worktree for CTM_ROOT):
1. `node dev/test/coop-hang-e.js <out> http://127.0.0.1:8799` on the fix (SWAP0) and `COOP_SWAP=1` (SWAP1); LIVE = `CTM_ROOT=<LIVE worktree> …` (expect D1 FAIL, M1 FAIL). `CASES=D1,M1` picks cases. Any «both at tối» FAIL with a card in the dump (btn list) = harness (a card the bot does not close): extend clear(), not the game.
2. MUTATE: dev/build/jcoopworld.js dateFix → first line `return false` → D1 FAIL «friend ended first» (host waits); dev/build/jnf.js frEnded → `return false` → M1 FAIL (week never merges). Re-assemble after each.
3. Item (5) (see §r3 analysis): decide with L4 / R1 whether a reload at tối / after her night gives anything twice before the merge; if a real double → fix (law 6c) + test.
4. r2 gates still owed: coop-rebirth-end.js, coop-e2e SWAP0 + SWAP1 ×3 (each in its OWN background call, ~25–70 min; never two browsers) + MAIN 189 09:46Z «make coop-e2e green on LIVE as proof» (LIVE worktree + this branch's coop-e2e.js + lib/coop-clear.js), coop-qcard.js, dayq-hold-coop.js, oldsave-r1, quickcheck ALONE.
5. SSK «SẴN SÀNG KIỂM review/coop-rebirth-resync <full sha> (BIG co-op)» at END of FOREMAN_B_STATUS.md + send_message Foreman B session_01N1tNP4FQic23a4wJXFSmP4 (BIG rv → LC35 ALONE).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## r4 (B FIXER COOP-REBIRTH-RESYNC r4, session_01N1tNP4FALSWeNShvYrJzZK, START_CTX ~5 %, 28/11 ~11:45Z–)
PRIORITY #1 CHECK ('dateFix|selxClkTo|selxRm.clk|snapNow|ban hoa b1|giftrl'): OD 24/11 ~05:40Z + ~06:15Z (ban hoa = life ends; 12 tú nữ, top 4 kept) + OD L1641 (one shared selection clock) | main LIVE 8a30664e (jselxday selxRoomIn/selxClkSync, jcoopworld snapNow) | review/* this branch + review/flight2-coop d41e7776 (evidence; no «room f» section on the pushed head) | claims B-COOP-REBIRTH-RESYNC r4 = me. KIT CHECK: no UI part, no player word.
Branch review/coop-rebirth-resync: 1501069b merge LIVE 8a30664e (r3's aecbc267 merge was not on the remote; one conflict in coop-e2e.js = main's extra «evR» skip folded into this branch's __wFlat) · 6f3d92d8 item (5) fix · 8b75bb10 K2 fix + test fixes.

### Item (5) co-op reload rewind / double-give — VERDICT + FIX
- After her week end is out: begin() sees ended[seat] → CW.sent = week, fromCanon (room week start shown, no snapLoad), she cannot play; the server holds her full end state (sub-seat, a second «end» REPLACES it, never adds) → nothing given twice. The «rewind» r3 saw = this display until the merge (not a loss).
- REAL hole (law 6c): a piece moved between the seats (Tặng quà / any act with items, res relay) was in the giver's seat copy only after the 1 s snapshot delay (render → snapSoon); a reload inside that second restored the piece in the giver's chest while the friend already held it = given twice; the receiver acked before her copy held it (a reload lost it). FIX jcoopworld: CW.snapNow() after sendRes when items left / an invite ran, and in onRes after resApply, before the ack.
- Test coop-hang-e G1 (host gives) / G2 (guest gives): the giver reloads the moment the piece leaves → one piece moved; after the merge the piece exists ONCE. Fix 8b75bb10: PASS both.

### NEW ROOT found by coop-hang-e K2 (law 11, room-e family): the selection clock vs dateFix
- K2 = guest (lãnh cung) ready at tối, host dies and is reborn in the room as a tú nữ. Dump: host cohort S.selxRm c0 [1,1] → clk [2,1] (+BAL.selx.days, OD L1641 ONE SHARED CLOCK), host day 5, guest day 8, merged base day 4: r3's dateFix put the HOST back to the merged date while the guest's selxClkSync kept the cohort clock → two calendars → each night waits for the other's word (host «Chờ hảo hữu…», friend-ended-first >150 s; run 1 after the merge: host day 15 / guest day 17).
- FIX (8b75bb10) dateFix: a closed cohort clock (S.selxRm.in && clk) ahead of the merged date IS the room date until the merge; older cohorts (clk ≤ base) are ignored. K2 FAIL ×2 before (calendar 15/17; friend-ended + merge) → PASS after.

### Room f (Foreman F 10:20Z via B 11:50Z) — answer
- k1 «Bị ban hoa, xuất cung» at Điện tuyển buổi 0–1 = the owner's selection rule, not a fault: 12 tú nữ, top 4 kept, the rest ban hoa = life ends (OD 24/11 ~05:40Z/~06:15Z; jselx selxBanHoa → over("Ban hoa")); robot «Cúi đầu chờ xét» lives are kept only ~.30–.45 (reports/selx-fair.md, selection-scene.md «about 3 in 5 day lives end in ban hoa»). k2/k3 in a row with the same thân phận = the fault-2 replay (end mark, coop-rebirth-end G1), fixed on this branch, not LIVE. No new root. The room f section is not on review/flight2-coop's pushed head (d41e7776), so checked by rule + code, not replayed.

### Test-harness fixes (coop-hang-e, test only)
- L4 / L5 / R1 «friend ended first» FAIL = harness: the host's tối waits for the guest's ready by design (nReady; only the room clock overrides = L3) → rejoin / dlg / giftrl cases make the late seat ready first. L4 «(5) keeps her tối» accepts her pending end (her night ran after the reload, end waiting for her cards). Dump adds S.selxRm + merged date.

### r4 results (one browser at a time, local Worker :8799)
- coop-hang-e SWAP0 on d1ae72a3+LIVE (1501069b, r3 code): 105/109 — K2 calendar 15/17 (→ root above), L4/L5/R1 harness (late seat not ready).
- CASES=K2,K1,L4,R1,G1,G2 on 8b75bb10: **56/56**.
- Full SWAP0 on 8b75bb10: 52/67 — from K2 on, the host sat under the #dawn new-day scene (jne kitNewDay, «Chạm để bỏ qua») over a «Việc khó xử» card; the bot never tapped it → harness fix (clear taps #dawn / its «Tiếp theo»).
- Full SWAP0 with the dawn tap: **108/116** — (a) R1/H1/H2/HK: the host stuck on a «Việc khó xử» card with 4 kopav options (top element = kring-band: a kitRing «vòng người» is open over the place) — NOT rooted yet (harness or a dead card under the ring: check with a real tap / screenshot); (b) G1 (host gives under thin D, reloads at once): the piece was LOST (host 1→0, guest 0, also after the merge) — the host's res under thin D rides D.later data (jcoopthin D.kind), not the durable resOut queue; my giver snapNow saved his loss before that data was out → 505849c6 drops the giver snapNow on host+dOn (pre-r4 behaviour there). Open: is D.later data durable across a host reload at all (a reload > 1 s after the give would lose it too)? G2 (guest gives) PASS ×3.

## HANDOVER (28/11 ~14:30Z, ctx 25 % ≈ START_CTX 5 % + 20 %, stopping before the 30 % line) — for the successor B fixer (opened by Foreman B child 4 session_01N1tNP3U9epqGYbD1TnrXJy)
Branch review/coop-rebirth-resync **505849c6** (pushed) = d1ae72a3 + merge LIVE 8a30664e + item (5) fix + K2 selection-clock dateFix + test fixes.
TODO in order (ONE browser test at a time; `cd coop/worker && npm install && npx wrangler dev --local --port 8799`; `python3 dev/build/assemble.py` after every build change — dev/index.html is gitignored):
1. G1 thin-D host gift + reload: `HE_DBG=1 CASES=G1 node dev/test/coop-hang-e.js <out> http://127.0.0.1:8799` ×3 on 505849c6. If the piece is lost/doubled: root the D.later durability (jcoopthin D.kind / D.later queue vs a host reload) and fix (law 6c) — the receiver must get it exactly once.
2. Root (a): the host stuck on «Việc khó xử» under kring-band (R1/H1/H2/HK in he-s0c). Screenshot both devices at that point; a real player tap test. Harness (close the ring with its ✕ / kitRing.close) or game (dead card under the ring = a play-stopper, fix the family).
3. Full coop-hang-e SWAP0 + COOP_SWAP=1 green; LIVE (CTM_ROOT=<LIVE worktree>) D1 + K2 FAIL as proof; MUTATE: dateFix `return false` → D1 FAIL; the r4 selxRm.clk branch removed → K2 FAIL; jnf frEnded `return false` → M1 FAIL.
4. coop-rebirth-end, coop-e2e SWAP0/1 ×3 (+ MAIN 189 09:46Z: green on LIVE as proof with this branch's coop-e2e.js + lib/coop-clear.js), coop-qcard, dayq-hold-coop, oldsave-r1, quickcheck ALONE.
5. SSK «SẴN SÀNG KIỂM review/coop-rebirth-resync <full sha> (BIG co-op)» at END of FOREMAN_B_STATUS.md + send_message Foreman B child 4 session_01N1tNP3U9epqGYbD1TnrXJy; include the room f answer (§r4).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## r5 (B FIXER COOP-REBIRTH-RESYNC r5, session_01N1tNP4oKMF6wSsRrcwUM5v, START_CTX ~5 %, 28/11 ~14:30Z–)
PRIORITY #1 CHECK ('coop-rebirth-resync|kitRing modal|giftin|D.kind'): OD 1 | ledger 0 | claims 8 | main 0 | review/* 1 (this branch) | archive 0. KIT CHECK: no UI part, no player word (test harness + one comment only).
Branch review/coop-rebirth-resync **9c723336** (pushed) = 505849c6 + merge LIVE 42b55b80 (clean) + test-harness commits (no game-logic change this round; jcoopworld.js only a comment).

### (a) host stuck on «Việc khó xử» under kring-band (R1/H1/H2/HK) — ROOT = HARNESS
- jkring modalRing (KIT §104, LIVE since 3e443c60 27/11): a card whose choices are ≥ 2 people (kopav «Việc khó xử», offer / spy / hire …) is HELD hidden (#modal.kring-held) and played on the vòng người: tap the bright front person → «Chọn» plaque → the card's own button. A playable road (kit-ring-wire.js covers it), not a dead card. No co-op bot knew the ring.
- Fix (test only, the ONE shared step): dev/test/lib/coop-clear.js step 0b — ring of a card open → kitRing.focus() → click the «Chọn» plaque (.kpk .kpk-b; locked → back + turnBy(1)); counter window.__kringN. Every co-op bot that calls coop-clear first() gets it (coop-hang-e, coop-e2e, …) — likely part of «coop-e2e red on LIVE» (MAIN 189); not yet proven there.
- Result: full coop-hang-e SWAP0 he-s0b on 9c7…(-2 commits): R1/H1/H2/HK all PASS; 114/119 — the only FAILs are G2 (below).

### (b) G1/G2 gift + reload — r4's «LOST piece» = HARNESS; a NEW real lead (servant giver)
- coop-hang-e runs WITHOUT thin D (TH.dOn() false: thin is opt-in, ?thin= / localStorage ctm-thin, server level = min(want, caps)); r4's theory (host res rides D.later) does not apply. HE_THIN=<lvl> env added as a probe: with HE_THIN=4 the whole test is broken (warm-up does not merge, jagday page errors, a gift to the thin guest never arrives even without a reload) = thin-D family, out of this branch's scope, NOT fixed (thin is not on for players). A durable D.kind (D.KP) hardening was written and REVERTED (not provable here).
- r4 s0c «lost» root: clear() rotates a card's options (window.__clrN) → the receiver's «Quà tặng» card (j8 PEND.giftin) got «Trả lại quà» → co-op friend → ilGone «kho» (Nội vụ phủ keeps it: exists, law 6c OK). Test fix: the receiver taps that card's own «Nhận».
- Other harness fixes: wait ≤ 90 s for her entry (COOPW.friend()); a SERVANT friend (placeFriend → friendSrv: she is in a consort's staff, not rivals → no runAct gift target) = SKIP; a same-house start (j9 sameHouse refuses «Người cùng cung…») = SKIP; HE_DBG gift dump (both seats' logs, Q, rq, item-ledger rows of the piece).
- **OPEN, REAL (law 6c), not rooted**: COOP_SWAP=1 CASES=G1,G2 run he-s1g2: HOST is a SERVANT (S.srv true) and gives the friend (a consort) a Trâm ngọc bích: giver log «Ngươi tặng Trâm ngọc bích cho Hảo hữu…», his ledger [tramngoc me → coop:902 «sang hảo hữu»] (jil ilSent via the jil.js:262 runAct wrapper = the piece is in her ENTRY on his side), his resOut queue (COOPW.rq) EMPTY, his card «Hảo hữu nhận lời» still open; the friend: no «Quà tặng» card, no ledger row, inv 0 — also after the merge (piece GONE). Non-servant gifts PASS (he-s1g G1/G2 after the «Nhận» fix: the piece waited in her «Quà tặng» card = exists). Lead: on a servant giver the jcoopworld runAct wrapper (~:566, `add=(t.inv||[]).filter(e=>!inv0.includes(e))` → items → sendRes → resOut) probably does not see the piece (another wrapper — jsvt / jerr errand ~index.html:99863 «not together → errand» / jcoopthinf giveTo — moves it outside the diffed call, or the res left without items and was acked). Check: HE_DBG=1 COOP_SWAP=1 CASES=G1,G2 until a servant-host start (or set S.srv on the host in a probe), dump the res message the guest receives (COOP.on('res') trace) and which runAct/giveTo wrapper ran. Fix = the piece reaches her exactly once whatever the giver's role (law 1 both seats, law 6c), test = coop-hang-e G1/G2 with a servant giver (LIVE FAIL / fix PASS / MUTATE FAIL).

### r5 results (one browser at a time, local Worker :8799)
- CASES=G1 ×3 on 505849c6+LIVE: 15/18 (same-house start) · 18/18 · 18/18.
- full SWAP0 he-s0 (ring step): 110 ok, 0 FAIL, then G1 crashed (friend null = servant friend) → fixed in the harness.
- full SWAP0 he-s0b: **114/119** — R1/H1/H2/HK PASS; G1 SKIP (servant friend); G2 FAIL ×5 = the guest in lãnh cung since M1 gives → her «Quà tặng» card not tapped (harness, fixed after) + the week after it did not merge (late seat not ready: re-check after the servant fix).
- full SWAP1 he-s1: **128/132** — only G1/G2 (gift card not tapped; fixed after).
- COOP_SWAP=1 CASES=G1,G2 he-s1g2 (last): G1 FAIL = the servant-giver lead above; G2 SKIP (servant friend).

## HANDOVER (28/11 ~16:45Z, ctx ~25 % ≈ START_CTX 5 % + 20 %, before the 30 % line) — for the successor B fixer (opened by Foreman B child 4 session_01N1tNP3U9epqGYbD1TnrXJy)
Branch review/coop-rebirth-resync **9c723336** (pushed). LIVE moved to e1130869 (Foreman B 16:16Z) → merge origin/main first.
TODO in order (ONE browser test at a time; `cd coop/worker && npm install && npx wrangler dev --local --port 8799` (background); `python3 dev/build/assemble.py` after every build change; LIVE worktree for CTM_ROOT):
1. Root + fix the servant-giver lost gift (§r5 (b) OPEN) + test (servant giver forced in coop-hang-e or a new small coop test). LIVE FAIL / fix PASS / MUTATE FAIL.
2. Full coop-hang-e SWAP0 + COOP_SWAP=1 green; LIVE (CTM_ROOT=<LIVE worktree>) D1 + K2 FAIL as proof; MUTATE: dateFix `return false` → D1 FAIL; the r4 selxRm.clk branch removed → K2 FAIL; jnf frEnded `return false` → M1 FAIL.
3. coop-rebirth-end, coop-e2e SWAP0/1 ×3 (+ MAIN 189 09:46Z: green on LIVE as proof with this branch's coop-e2e.js + lib/coop-clear.js — the new ring step 0b may be the missing piece), coop-qcard, dayq-hold-coop, oldsave-r1, quickcheck ALONE.
4. SSK «SẴN SÀNG KIỂM review/coop-rebirth-resync <full sha> (BIG co-op)» at END of FOREMAN_B_STATUS.md + send_message Foreman B child 4 session_01N1tNP3U9epqGYbD1TnrXJy; include the room f answer (§r4) and the thin-D note (§r5 b: opt-in family, not fixed here).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## r6 (B FIXER COOP-REBIRTH-RESYNC r6, session_01N1tNP5xWmkovHpQb6ZsWyE, depth 5, START_CTX ~5 %, 28/11 ~16:56Z–)
PRIORITY #1 CHECK ('coop-rebirth-resync|giftin|friendSrv|byKey'): OD 1 | ledger 0 | claims 9 | main 0 (PEND.giftin j8:621 resolves by byKey → RV, rivals only) | review/* 1 (this branch) | archive 0. KIT CHECK: no UI part, no player word (the «Quà tặng» card is the existing j8 card, its face = existing pServ).
Merged LIVE e1130869 → 06f1c98a → c2ac3711 (one test-lib conflict in dev/test/lib/coop-clear.js: main's KK76 steal-game rules ✕ kept + this branch's stealMgBusy fallback).

### (a) OPEN REAL from r5 — servant-giver lost gift: ROOT + FIX (law 6c, law 1)
- Root (RECEIVER side, not the giver): a SERVANT friend stands in her world in a consort's staff (jcoopworld placeFriend → buildFriendSrv: sid = seat id, no id, no rank), not in rivals. The gift res arrives fine (res k gift, items [tramngoc], acked → giver rq empty), resApply pushes her «Quà tặng» card mkP("giftin",{f:fp()}); j8 PEND.giftin resolves the giver by byKey → RV (rivals only) → null → the card is null → nothing shown, nothing kept = the piece left the giver («sang hảo hữu») and exists nowhere. Same for food (jpoison redirects giftin → PEND.pgin, same byKey) and the thin path (jcoopthin.js:402).
- r4/r5 probe note: forcing only the GIVER into a servant (srvInit) does NOT reproduce (her side still sees a consort); the receiver must see a servant giver, as in a real servant start.
- Fix (dev/build/jcoopworld.js): friendAny() = the friend wherever she stands (rivals, a consort's staff, my staff); giftFrom() wraps PEND.giftin AND PEND.pgin OUTERMOST (setTimeout 0, after every file and every other wrapper: j83, jpoison, jrcp) — when the giver key is the friend's seat and RV finds nobody, the card is built for a consort view of her seat (id = seat id, the key every co-op row already uses) with her servant face (pServ). «Nhận» keeps it; «Trả lại quà» → Nội vụ phủ kho (f.coop, unchanged); the Thái y check unchanged. Both seats (law 1): host-servant → guest and guest-servant → host.
- Family scan (law 11): dev/measure/coop-srvfriend-scan.py [root] — every co-op receiver card that names the giver by seat key and resolves her by byKey(p.f): LIVE 3 rows (giftin ×2 pushers, pgin redirect) NOT covered → fix 0 not covered.
- Test: coop-hang-e G1S (host servant gives) / G2S (guest servant gives): the giver becomes a cung nữ (j42 srvInit), the receiver sees him as a servant (her entry of him moved into a consort's staff via COOPW.X.buildFriendSrv), gift + giver reload at once. LIVE e1130869 and 7bf48fc5: G1S FAIL (friend 0→0, «(5) ONE piece moved» FAIL) · fix G1S PASS, G2S PASS · MUTATE (giftFrom not installed) G1S FAIL ×2 checks. The hand-made servant world is not played on to the week end (said in the log).
- Out of scope, noted: a consort cannot target a SERVANT friend with runAct gifts (friend() null; servant staff acts «Biếu quà» carry bạc only) — a law-1 question for the design, not a lost piece.

### (b) «coop-e2e red on LIVE» (MAIN 189) — the ring step 0b is NOT the piece; two other bot gaps are (test only, the ONE shared bot dev/test/lib/coop-clear.js)
- Ring step 0b (jkring modalRing): coop-e2e prints its taps per seat → 0 in every run (s0-1, s1-1, s0-2, s1-2, s0-3, s1-3, LIVE+branch ×2). Not the cause.
- Step 4c (NEW): a card shown as kit PLAQUES on the focus scene (jkpick kitPick .kpk-b → ✓ «Chọn» .kpk-gob; through __koptGo when lib/kopts is on the page). coop-e2e s0-3 (c2ac3711 code, old bot): a SERVANT guest's cnvScold «… quở mắng» stood as 3 plaques («Cúi đầu nhận lỗi / Khóc lóc xin tha / Cãi lại»), the bot knew only «Tiếp ▸» / m<k> → stuck at buổi 1:1, 134/157. Same shape: coop-rebirth-end r1 (guest Q4 «Việc khó xử», 29/33) → with 4c/4d 33/33.
- Step 4d (NEW): a mini-game intro on the focus scene (.kfoc-skip «Bỏ qua — kết quả thường» beside «Sẵn sàng — bắt đầu chơi») → the player's plain-result road. LIVE run (COOP_NORING, a servant host): stuck there with Q empty, end held → 134/157.
- Both gaps only bite when a seat is a cung nữ (servant cards) — that is why LIVE coop-e2e is red only on some starts. LIVE with LIVE's own bot (e2e-live-pure): 143/143 on a non-servant start.
- dayq-hold-coop.js crashed at its first card on LIVE and here («__koptGo is not defined»: its clear() uses the ONE choice reader lib/kopts.js, never installed) → installs lib/kopts now.
- oldsave-r1 needs .tmp/old.html = the LIVE build (copied from the LIVE worktree; not in git).

### r6 results (local Worker :8799, ONE browser at a time; code = branch + LIVE e1130869 → 06f1c98a → c2ac3711 → 7bf48fc5 merged during the batch)
| gate | result |
|---|---|
| coop-hang-e SWAP0 full (incl. G1S/G2S) | **136/136** |
| coop-hang-e SWAP1 full | **136/136** |
| coop-hang-e on LIVE (CTM_ROOT=LIVE): D1, K2, M1, G1S | **FAIL ×5 = proof** (D1/M1 week not merged, K2 not at tối, G1S piece lost ×2) |
| MUTATE dateFix `return false` → D1 | FAIL ✔ |
| MUTATE frEnded `return false` → M1 | FAIL ✔ (run 2; run 1 lost its warm-up to 6 guest ban hoa lives in a row = selection rule) |
| MUTATE selxRm.clk branch removed → K2 | **PASS ×3** (SWAP0 ×2, SWAP1) — on the current code K2 no longer reaches that branch; the branch is not proven by any test now (kept: harmless, r4 proved it on 8a30664e). Reviewer may rule. |
| MUTATE giftFrom off → G1S | FAIL ✔ |
| G1S / G2S on the final merge (7bf48fc5) + save cases G1,G2,G1S,K1,R1 | 12/12 · 25/25 |
| coop-rebirth-end | r1 29/33 (guest stuck on a plaque card = bot gap 4c) → r2 with 4c/4d **33/33** |
| coop-e2e SWAP0 | s0-1 143/143 · s0-2 143/143 · s0-3 134/157 (plaque gap, old bot) · s0-4 **143/143** |
| coop-e2e SWAP1 | s1-1 143/143 · s1-2 143/143 · s1-3 timeout silent in week 2 (old bot) · s1-4 silent in week 2 (killed at 60 min, no dump) · **s1-5 with a watchdog was queued — NOT DONE** |
| coop-e2e on LIVE 7bf48fc5 | LIVE's own bot 143/143 · branch bot 142/143 (1 = 2 text fields org/imp of a newly hired servant after rejoin, coop-host-lag family, LIVE code) · branch bot SWAP1 **143/143** · COOP_NORING 134/157 (= the 4d gap, not the ring) |
| coop-qcard | PASS 16/16 |
| dayq-hold-coop | crashed on LIVE + here (no lib/kopts) → fixed; then 10/14 (set-up guard «reborn under the driver's set-up» = no lives() call) → fixed 206bcd1c; **re-run NOT DONE** (dayq0c/1c + LIVE) |
| oldsave-r1 | needs .tmp/old.html (LIVE build) — copied; **re-run NOT DONE** |
| quickcheck | **NOT DONE** (needs the final LIVE merge first + dev/site/build_site.sh built files) |
| scan dev/measure/coop-srvfriend-scan.py | LIVE 3 uncovered → branch 0 |
Pre-existing, not this branch: jagacts.js:40 `v.inv.some` on undefined (an NPC consort without inv; a bare guard would hide where the inventory went — owner of jagacts to root).
A-COOP «guest rebirth → first Điện tuyển Ban hoa, no warning» (XHBV): NOT MINE (a fresh debut was played; part A covers only the replay of an ENDED life, same name).

## HANDOVER (29/11 ~05:58Z, ctx 36 % ≥ START_CTX ~5 % + 25 %) — for the successor B fixer (opened by Foreman B child 7 session_01N1tNP2hq8r2CjfgdDTBETk)
Branch review/coop-rebirth-resync **206bcd1c** (pushed) = r5 9c723336 + merges LIVE e1130869/06f1c98a/c2ac3711/7bf48fc5 + servant-gift fix (jcoopworld giftFrom/friendAny) + tests (coop-hang-e G1S/G2S, coop-srvfriend-scan.py) + shared-bot fixes (coop-clear 4c plaques / 4d mini-game intro / COOP_NORING switch; coop-e2e ring/plaque counts + 5-min watchdog; dayq-hold-coop kopts + lives(); coop-rebirth-end stuck dump). LIVE is now 6e12f22e or newer → merge first.
TODO in order (ONE browser test at a time; `cd coop/worker && npm install && setsid nohup npx wrangler dev --local --port 8799 &` — a plain background call is killed at 30 min and breaks the running test; `python3 dev/build/assemble.py` after every build change; long chains: setsid nohup a runner script, watch a summary file):
1. Merge newest LIVE; assemble; LIVE worktree for CTM_ROOT; `mkdir -p .tmp && cp <LIVE wt>/dev/index.html .tmp/old.html`.
2. coop-e2e COOP_SWAP=1 ×2 (the watchdog prints both screens if a seat goes silent — s1-3/s1-4 stalled silently in week 2; root it if it repeats: game or bot), dayq-hold-coop.js <workerURL> 0 and 1 (+ once on LIVE with this branch's test files), oldsave-r1.js, coop-hang-e CASES=G1S,G2S,G1,G2 once on the final merge, then `bash dev/tools/quickcheck.sh` ALONE (it needs the sha's own build: dev/site/build_site.sh, commit index.html/sw.js).
3. SSK «SẴN SÀNG KIỂM review/coop-rebirth-resync <full sha> (BIG co-op)» at END of FOREMAN_B_STATUS.md + send_message Foreman B; the line names: servant-gift fix (law 6c/1), test-only coop-clear 4c/4d (helps every co-op seat), ring step 0b NOT the coop-e2e red, K2 mutation not provable on the current code, room f answer (§r4), thin-D note (§r5 b), jagacts.js:40 pre-existing, A-COOP XHBV = NOT MINE.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## r7 (29/11 06:00–09:15Z, B FIXER r7 session_01N1tNP6SMadqBBjwF1SrqxZ, START_CTX ~1 %, depth 8) — SSK
Branch review/coop-rebirth-resync **4b6a8989521074d303ef7001d563945b69cdf5a1** = r6 206bcd1c + ONE LIVE merge c73c7c5d (bbc8c6f6) + bot fix 33be0e0f (test only) + rebuild 4b6a8989. No LIVE chasing after that (LIVE moved to f27e47fe meanwhile; lander re-merges).
- LIVE merge c73c7c5d: one conflict, test lib dev/test/lib/coop-clear.js only (LIVE renamed TAP→TAP0 + wrapped it with lib/dlgs-off step 0 + kg82act «Bỏ qua/Đã hiểu»; branch had 4c plaques / 4d mini-game intro / __kpkN / COOP_NORING / stealMgBusy ✕) → kept BOTH. Game delta vs c73c7c5d = jcoopworld.js + jnf.js only (co-op paths).
- ROOT of the coop-e2e COOP_SWAP=1 silent stalls (r6 s1-3/s1-4; r7 s1-a/s1-b both stalled in week 2→3, watchdog fired): **test bot, not the game**. lib/coop-clear MAKING() counted body.kscn-on as «she is still making her life» → lifeWait (6 min) inside every press try (80) waited on a seat with NOTHING to tap. Probe: the class was leaked — `#modal` className «modal kstg» AND hidden, no .kscn layer, kitScene.cur null (KSCN-LEAK lines: 3–8 per seat per week, first at day 0). Fix 33be0e0f: kscn-on counts only with a real .kscn layer or a visible #modal.kstg; a leak is counted (window.__kscnLeak, KSCN-LEAK line per week) and never waited on; watchdog prints room state before the screen (was cut at 4000 chars).
- GAME FOLLOW-UP (cosmetic, NOT fixed here, not a play-stopper): jkstage.js:107-112 kstgOn() adds `kstg` + body.kscn-on with no `M.hidden` guard, so a late re-fit (figure load / resize) on an already closed #modal re-leaks the class; effect = the mood seal .kemo-big stays hidden (jkitsel.js:49) until the next showModal clears it. One-line guard `if(M&&M.hidden)return false` → a kit/stage unit after the flight.
Gates (local Worker 127.0.0.1:8799, one browser test at a time):
| gate | result |
|---|---|
| coop-e2e COOP_SWAP=1 s1-a / s1-b (old bot) | silent stall week 3 (73 ok, 0 FAIL, killed) = the bot root above |
| coop-e2e COOP_SWAP=1 s1-c / s1-d (bot fix) | **143/143 ×2**, ~4 min each |
| dayq-hold-coop swap 0 / 1 (branch) | 14/14 · 14/14 |
| dayq-hold-coop swap 0 / 1 on LIVE c73c7c5d (branch test files) | 14/14 · 14/14 |
| oldsave-r1 (old.html = LIVE c73c7c5d) | 16/16 |
| coop-hang-e CASES=G1S,G2S,G1,G2 (branch, final merge) | 12/12 PASS |
| coop-hang-e G1S,G2S on LIVE c73c7c5d | FAIL 3 (G1S friend holds no piece; giver 2→0 friend 1→1 = the servant-gift bug) + warm-up week not merged — A/B proves the fix |
| quickcheck ALONE run 1 (4b6a8989) | FAIL G4 95-next-dead (fold B real «Sang buổi», realtap DEAD BUTTON cover div#kxcatch) |
| next-dead.js alone branch ×3 / LIVE ×3 | PASS 3/3 · PASS 3/3 → load flake of the core-gate batch (same as the road-dialogue note) |
| quickcheck ALONE run 2 (4b6a8989) | **CORE GATES PASS (1548 s) + QUICKCHECK PASS** (open 2157 ms, old save ok, perf new/live render 258/271, tab 526/559, buổi 1215/1471) |

## REVIEW (FRESH BIG RV B-COOP-REBIRTH-RESYNC, session_01N1tNP3mEZdrWtP65C1eXvb, START_CTX ~5 %, 29/11 08:50–10:40Z) — INTERIM, NO VERDICT YET (rolled over at 26 % ctx)
PRIORITY #1 CHECK ('coop-rebirth-resync|giftFrom|friendAny|giftin'): OD 1 | ledger 0 | claims 8 | main 0 (PEND.giftin j8:643 byKey → RV rivals only) | review/* 1 (this branch) | archive 0. KIT CHECK: no UI part touched (the «Quà tặng» card = existing j8 card; one player word «hết khắc buổi này» = the existing j15 whyTime word).
Reviewed head 4b6a8989 (base LIVE c73c7c5d). Merge with newest LIVE fa41179e = **review/coop-rebirth-resync-rv a0844fec** (e292ba58 merge: built-only conflicts index.html/sw.js; cf3ecd75 rebuilt; a0844fec test-only: 2 new reviewer tests + RV_DUMP in coop-rebirth-end). LIVE c73c7c5d→fa41179e touches no co-op file of this branch (j8/j3 changes do not touch PEND.giftin / mkP / deserQ).
1. ROOT (read the full game diff jcoopworld.js + jnf.js): CONFIRMED root, not symptom. Receiver side: a servant friend stands in a consort's staff (placeFriend → buildFriendSrv, no id) → PEND.giftin/pgin byKey→RV null → mkP null → pushDil(null) drops the card while the giver's piece already left = gone. giftFrom wraps both cards OUTERMOST (after j83/jpoison/jrcp), finds her with friendAny (rivals / a consort's staff / my staff). LAW 1: both seats (host-servant → guest, guest-servant → host) proven below. LAW 6c: given / kept («Nhận» → rương) / returned («Trả lại quà» → Nội vụ phủ kho, f.coop) all traceable. Other r1–r5 game parts (endMark/endMarked, dateFix, whereWait, heartbeat soonEnd, nfDayHeld/frEnded/finOut, snapNow after gift) read: symmetric, guarded to CW.on (solo untouched).
2. coop-hang-e CASES=G1S,G2S,G1,G2 (Fold host 755x1000 + iPad guest 1180x820, real clicks): branch 4b6a8989 **22/22** (this start the guest was a REAL cung nữ: G2 = real servant giver → host, 1→0 / 1→2) · LIVE c73c7c5d **30/32 FAIL** (G1S: friend holds no piece, giver 2→1 friend 1→1) · MUTATE (giftFrom install line disabled) **10/12 FAIL** (G1S giver 1→0 friend 0→0) ✔.
3. LAW 11 scan, runtime (new dev/test/coop-giftkind-scan.js; 6 giver places × item plain tramngoc / food yensao→pgin × 2 seats, card built?):
| giver stands in receiver world | LIVE c73c7c5d lost | branch lost |
|---|---|---|
| consort (rivals) | 0/4 | 0/4 |
| consort higher rank | 0/4 | 0/4 |
| consort in lãnh cung (out) | 0/4 | 0/4 |
| servant in a consort's staff | **4/4** | 0/4 |
| servant in MY staff (maid) | **4/4** | 0/4 |
| nowhere (not placed) | 4/4 | 4/4 (see follow-up F2) |
Static scan dev/measure/coop-srvfriend-scan.py: LIVE 3 uncovered → branch 0.
3b. NEW same-family case (law 6c, reload): dev/test/coop-gift-reload.js — giver made a cung nữ for real (srvInit + one merged week + receiver reload: the game itself places her in a staff), gift sent, receiver leaves the «Quà tặng» card UNANSWERED and reloads: on the merge **16/16** (card rebuilt by deserQ→giftFrom, «Nhận» → ONE piece moved); consort giver (RV_PLAIN=1) **15/15**. Note for bots: the card is a kstg stage, its options need lift + «Chọn» (lib/kopts __koptGo) — a plain click only lifts it.
4. Test-only bot fixes: harness, not hiding a game fault — coop-clear 4c/4d (plaques / mini-game intro: a player taps them; LIVE game unchanged), dayq-hold-coop kopts + lives(), MAKING() leak. The leaked body.kscn-on IS visible to a real player: jkstage.js:112 kstgOn() adds `kstg` + body.kscn-on with no M.hidden guard → CSS `body.kscn-on .kemo-big{visibility:hidden}` (jkitsel.js:49) hides the room's lean-in mood seal (jemoseal span.kemo-big) on the main screen until the next showModal. → GAME TICKET F1 (below), kit/stage owner; the bot fix only stops waiting on it and COUNTS it (window.__kscnLeak + KSCN-LEAK line), so it hides nothing.
5. Gates on the merge a0844fec-1 (cf3ecd75 build; local Worker :8799, one browser test at a time):
| gate | result |
|---|---|
| coop-e2e SWAP0 ×2 | 143/143 · 143/143 |
| coop-e2e SWAP1 | 143/143 · 142/143 (1 = `S.fidUsed.49` host undefined / guest consort:c18 after week 1 = coop-host-lag face family in jcoophl.js, LIVE code, not touched here; r6 saw the same family on LIVE) → **3rd SWAP1 run queued, NOT DONE** |
| coop-rebirth-end | **30/33 — OPEN**: both seats pend with cards left in Q (host q0 «Hoàng thượng», guest «Việc khó xử»), no week end. Fixer had 33/33 on 4b6a8989 before the fa41179e merge. Re-run with RV_DUMP=1 on the merge AND on 4b6a8989 queued, NOT DONE → bot gap for a new LIVE card or a game hold: must be rooted before PASS |
| dayq-hold-coop swap 0 | **FAIL 2/13 — OPEN** (host A3×S4 «activity not open at 400 / held card not shown», then week not merged). Fixer 14/14 on 4b6a8989 + LIVE c73c7c5d. A/B on LIVE fa41179e with these test files + a 2nd merge run queued, NOT DONE |
| dayq-hold-coop swap 1, oldsave-r1 (old = LIVE fa41179e), coop-qcard, coop-hang-e G* on merge, coop-gift-reload both givers, LIVE A/B (coop-e2e SWAP1 / hang-e G1S / gift-reload on fa41179e with branch test files), quickcheck ALONE | **NOT DONE** |
6. VANPHONG: one new player word «hết khắc buổi này» (jnf whyTime wrapper) = the existing j15 whyTime text; no %, cổ trang ✔.
FOLLOW-UPS (not this branch's regressions):
- F1 GAME TICKET (FOR MAIN 200, kit/stage owner, cosmetic, player-visible): jkstage.js:112 kstgOn() needs `if(M&&M.hidden)return false` before adding kstg/kscn-on (late re-fit on a closed #modal leaks kscn-on → mood seal hidden on the main screen).
- F2 law 6c hardening (co-op owner): a gift whose giver is in NO place of the receiver's world (not placed / friendHome / mistress not in rivals) still gets a null card → piece gone. Not shown reachable in play; suggest: null card ⇒ ilGone(S,e,"kho") (Nội vụ phủ kho, as «Trả lại quà») + a log line.
- F3 law 1 design gap (pre-existing, design / parking lot): a consort seat cannot give an ITEM to a SERVANT friend (runAct friend() null; servant staff «Biếu quà» = bạc only) — servant→consort works, the reverse has no road.
- jagacts.js:40 `v.inv.some` pre-existing (fixer note) — not this branch.

## HANDOVER (29/11 ~10:40Z, ctx 26 % ≥ START_CTX 5 % + ~21 %, stopping before 30 %) — for the successor REVIEWER (opened by Foreman B)
Branch to review further: **review/coop-rebirth-resync-rv a0844fec** (= 4b6a8989 + LIVE fa41179e merge + rebuild + reviewer tests). Items 1, 2, 3, 3b, 4, 6 DONE above — do not redo. TODO in order (ONE browser test at a time; worker: `cd coop/worker && npm install && setsid nohup npx wrangler dev --local --port 8799 &`; `python3 dev/build/assemble.py` after checkout; LIVE wt at newest main for A/B):
a. ROOT coop-rebirth-end 30/33 on the merge: `RV_DUMP=1 node dev/test/coop-rebirth-end.js <out> http://127.0.0.1:8799` on a0844fec AND on 4b6a8989 (RVDUMP lines = Q cards + visible buttons + shots rv-stuck-*). Bot gap (new LIVE card shape) → fix the ONE shared bot lib/coop-clear; game hold → FAIL item for the fixer.
b. dayq-hold-coop 0 on the merge again + on LIVE fa41179e with this branch's dev/test/{dayq-hold-coop.js,lib/coop-clear.js,lib/kopts.js} (A/B); then swap 1.
c. coop-e2e COOP_SWAP=1 once more (need 143/143 ×2; the fidUsed miss = LIVE family, say so if it repeats on LIVE too).
d. oldsave-r1 (`mkdir -p .tmp && cp <LIVE wt>/dev/index.html .tmp/old.html`), coop-qcard, coop-hang-e CASES=G1S,G2S,G1,G2, coop-gift-reload.js (and RV_GIVER=b), LIVE A/B coop-hang-e G1S on newest LIVE.
e. Merge newest LIVE again if it moved; `bash dev/tools/quickcheck.sh` ALONE.
f. Verdict here «## REVIEW» (final). PASS → «★ FOR MAIN 200: LAND READY review/coop-rebirth-resync-rv <full sha> (BIG co-op; lands AFTER the flight; base <LIVE sha>)» at END of FOREMAN_B_STATUS.md + MAIN_STATUS.md + send_message Foreman B session_01N1tNP5UqdeFK3tqRWrG332; carry F1 (game ticket) + F2/F3 follow-ups in the line.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
