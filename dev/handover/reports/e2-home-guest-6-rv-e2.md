RV-E2-71 = session_01DgYSWpK1JqhMhZ4Hkhhi7E, depth 5, START_CTX ~3 % (get_session read 0; own estimate). Reviewer of FOREMAN E2 root-c4 session_01DgYSWoUPbT9fr2QrN1W6Fi. Not the author.
# REVIEW RV-E2-71 — review/e2-home-guest-6 fe988063 (author E2-HOME-GUEST-6 session_01DgYSWpFLoc3xg88EN26hxp)

PRIORITY #1 CHECK: OD home-guest rulings (FOREMAN E2 17:55Z O1 «a guest's deed never lands on her without a choice … ≤1 card per visitor per buổi; both sides»; 23:00Z / 23:52Z Fold «Vừa→Nặng» = kit, no private fix) | main none for this unit (jhguest not LIVE; LIVE now 48a27e70) | review/* review/e2-home-guest-6 fe988063 (FF from rv5 6fd75dda) | claims E2-HOME-GUEST-6 RV READY; K-LOST-TAP-REAIM filed in FOREMAN_B_STATUS 23:52Z and ACCEPTED by FOREMAN B ROOT 5 (00:50Z, queued after r7).
KIT CHECK: reuses kitPanel «Sáng nay» (K-SANG-NAY: sections, own button / kit ✕), the Q event card + kit hand + ✓ (kpk-gob), jagent agSeekCard «Người bên cạnh» (LIVE), log line. dev/kit/KIT_CHECKLIST.md lines touched: none new. kit-std-scan (quickcheck hook 96, Fold + iPad): **total 0 (baseline 28)** on 62035b00 and 0ecb637c. No CSS / frame / chip / button in the diff (jhguest.js + jsangnay.js logic only).
Size: BIG (rules / time / save state). Rv branch: **review/e2-home-guest-6-rv-e2 0ecb637c** = fe988063 + LIVE 7b45d484 (merge 62035b00) + LIVE 48a27e70 (merge 0ecb637c); both merges built-only conflicts (index.html / sw.js), no overlap with jhguest / jsangnay; site rebuilt. Descendant of origin/main 48a27e70 (FF-able). No fix of mine in game code.

## VERDICT: PASS 261cd6d3 ★ LAND READY (= 0ecb637c + LIVE fd1d6205, built-only merge; r6 26/26 + gate 42/42 re-run on it)

## 1. O1 — the guest's deed never lands without her choice (jhguest hgReg r6 15, hgDeedOf / hgDeedOff, agShNpc wrap)
Code read: a deed card (tagged `__hgDeed` at agScene birth) is re-claimed only when her visit card of the buổi is ANSWERED and she was received; turned away (st «out») → hgDeedOff(tell) drops the pend + clears her later rows (as agShDecl) + one log line; visit card still OPEN → deed dropped silently (she already stands at the door on that card). The pre-r6 hole («second» → withdrawn but the deed still landed) is closed for deed cards; the agShOn-off path (deed landed at birth) now logs the withdrawn card's result (law 3 after).
| check | result |
|---|---|
| dev/test/home-guest-r6.js (F1/F1b/F2/F3 ×3 visitors + N law 1), Fold + iPad, 0ecb637c | **PASS 26/26** |
| same, 62035b00, 6 full runs (3 with pictures loading) | 5 PASS; **1 run FAIL 1** (Fold F1 n=0, pictures on, heavy parallel load: deed card not on screen at the check, test then advanced the clock with used=2/3 → deed landed) |
| instrumented F1 repro (state dump on miss), Fold, pictures on, 6 runs × 8 visitors incl. 3 in parallel | **48/48 ok, not reproduced** |
Judged: not a code fault proven; the miss needs the TEST's forced clock advance while a card waits unanswered (in play the clock cannot move while her card is up). Non-blocking; noted for the robot keeper.
Count per visitor per buổi: agPlan writes z.did[v.id]=key (one deed per consort per buổi), so the author's option (a) gives at most **visit card → then one deed card**, never two OPEN at once. FOR FOREMAN E2: this reads the ruling's «≤1 card per visitor per buổi» as «≤1 open card»; option (a) «show the deed card» cannot be literally ≤1 per buổi after an answered visit card. The author's reason for not folding (the deed is planned after the visit card was answered, so its Mất could not be named before the tap — law 3) holds. Accepted as (a); say if you meant the literal reading (then: drop the deed after an answered visit card instead).
Law 1 (NPC mirror): agShNpc wrap — a host who declined comer X this buổi declines X's later deed (Hoàng hậu / an order never: hgMustOf); another comer decided on its own. Test N PASS Fold + iPad. State S.ag.hgDec keyed by buổi (saved, lazy).
My independent probe (dev/test/home-guest-rv57-probe.js, painted-card counter): natural Fold 11 / iPad 22 and busy Fold 101 / iPad 404, 200 steps each: **doubles 0, unannounced 0, gave-up-unseen 0, page errors 0**.

## 2. O3 — «Sáng nay» hosts the live option set (jsangnay snHost / snHostSec getters; hgDedupe seen of the hosted card)
dev/test/home-guest-r6-sn.js real taps (#next, dawn, option + ✓), 62035b00: **Fold S1–S6 ok, iPad S1–S6 ok** (S1 seen 1 · S2 panel opts === hosted opts · S3 tea gone → face «Vừa · Tiếp chuyện» · S4 her own card does not swap it · S5 real tap «Vừa» + ✓ runs Vừa, st in, log names it · S6 withdrawn → no section, no options).
S6 detail checked (instrumented): after the withdraw the panel's own button exists (`#mclose`) but the kit folds a lone close into the kit ✕ (`data-kxw`, `kit-x` visible) — standard kit behaviour, not a private part; panel closes, no dead end. A synthetic hosted→withdrawn replay also renders «Nhận tất cả». OK.

## 3. Fold «Vừa→Nặng» (K-LOST-TAP-REAIM) — no private fix, trace verified
- Diff touches only jhguest.js / jsangnay.js (+ tests); **jksize.js untouched** (no private patch, law 9).
- 500 ms human pause (test default), Fold: `stale 764 ms / 1214 ms · pointerdown 1 · click 1 · chooseM(1) · GO 1 «Vừa · Tiếp chuyện»` (2 runs).
- TAPWAIT=0, Fold: `stale 159 ms (< kszGrace3 300) · pointerdown 1 · pointerup 1 · click 2 «opt … kodw» · chooseM(2) · GO 2 «Nặng · …»` — the kit §56.20 re-aim reproduced exactly as the author traced.
- KIT REQUEST filed (FOREMAN_B_STATUS 23:52Z) and accepted by FOREMAN B ROOT 5 (00:50Z). Not a FAIL of this unit.

## 4. C2 gate race
dev/test/home-guest-r5-gate.js both devices: **42/42 ×3 on 62035b00, 42/42 on 0ecb637c**.

## 5. Other tests (merged build)
home-guest.js robot **PASS 80 ok** (62035b00) / **81 ok** (0ecb637c) — double 0, unannounced 0; ht-seeks.js **58/58 PASS**.

## 6. Laws
1 two-way: NPC host mirror (above). 2: deed card = LIVE flat set Tiếp chuyện / Không tiếp; hg card Nhẹ · Vừa · Nặng unchanged; no nested tier. 3: before — panel face = the hosted card's live face (S2/S3); after — deed landed / dropped named; new line «X toan quay lại <việc> ngươi, nhưng buổi này nàng đã không được tiếp, đành thôi.» says what happened. 4: no number added. 6: deed dropped = she goes home (rows cleared), deed through her tap lands once. 7: cổ trang, no %. 9: kit only (scan 0). 11: getters cover every card that rebuilds m.opts (jev3 / jeitem / jselxsc / jtoilr) when hosted. 12: shots below.
Pre-existing, not this unit: iPad «Không tiếp» Được breaks inside «khắ|c» (LIVE agShOpts text in the 2-card kit face, noted by RV-E2-57); «Không tiếp» face has no Mất row (LIVE card).

## 7. QUICKCHECK — per-gate A/B vs LIVE
| gate | rv 62035b00 (vs LIVE 7b45d484) | LIVE 7b45d484 | rv 0ecb637c (vs LIVE 48a27e70) | alone A/B |
|---|---|---|---|---|
| 90 button-crawl | killed 600 s (rc 143) | PASS 589 s | killed 600 s | **PASS rv 617 s / PASS LIVE**, 0 faults each (budget flake) |
| 92b look-family | FAIL 2 | PASS | FAIL 2 | **rv FAIL 1 / 0-miss · LIVE FAIL 2 / 2** («Tâm trạng · Ngươi» ✕, both builds) → LIVE's |
| 95 next-dead | FIX-6 FAIL 2 | FIX-6 FAIL 2 (identical) | PASS | LIVE's |
| 96 noise-hygiene | TEXT-HYGIENE FAIL 1 + NOISE-DAY 0 days | same | same | LIVE's |
| all other hooks (kit-std-scan 0, dialog-fixed, coop one-world, q-softlock, dead-card, webkit, odds-cap …) | PASS | PASS | PASS | – |
Perf + old save: open ok, **old save from LIVE loads and plays a buổi** (every run). Medians new/live: qc 62035b00 render 189/197, tab 359/355, buổi 2668/1614 (ran beside my tests); **interleaved 5+5 alone: render 209/232, tab 305/343, buổi 1413/1737, tasks>200 21/21, worst 3434/2757 → PASS**; qc 0ecb637c: 236/232, 364/301, 1604/1653, 21/23 → PASS.

## 8. Shots (scratch /home/user/wt/rv71-out, looked at, not committed; deleted with this verdict)
fold-panel / ipad-panel: «Sáng nay» + «CÓ KHÁCH TỚI THĂM» + Nhẹ / Vừa (Tốn 1 gói trà) / Nặng, «Kéo xuống», nothing cut. fold-withdrawn / ipad-withdrawn: panel without the section, kit ✕. fold-deed-card / ipad-deed-card: «Người bên cạnh» after her answered visit card, Tiếp chuyện (1 khắc) / Không tiếp.
UI-TOUR (MAIN 220): ui-tour-states (review/ui-tour-states-0112) has no section for these two states and account E has **no Cloudflare key** → pages NOT uploaded (not worked around). Per MAIN 220 00:35Z (c): **sha 0ecb637c for MAIN / C-LOOK-1 to shoot**.

## 9. Notes for the lander
- Lands after nothing else of this unit (rv5 6fd75dda content is inside). rt-serve-build.sh: absent on this branch; nothing patched.
- Robot keeper: r6 F1 can miss once under heavy load because the test advances the clock with the deed card not yet drawn (§1).
