E2-HOME-GUEST-6 = session_01DgYSWpFLoc3xg88EN26hxp, depth 2, START_CTX ~3 % (get_session read 0; own estimate). Worker of FOREMAN E2 (opened by root-c1 session_01DgYSWnTfenCcHiR8z79tmA; now reporting to root-c3 session_01DgYSWq9a4apsz6dDYPQtUw).
# E2-HOME-GUEST-6 — RV-E2-57 follow-ups O1 + O3 (+ C2 gate-case race)

PRIORITY #1 CHECK: OD home-guest (OD 30/11 ~18:30Z visitors + tiếp/không tiếp + guest leaves + witness) | main jsangnay.js «Sáng nay» (K-SANG-NAY, LIVE since ceb21a16), LIVE 269f21d2 → now 4cece446 | review/* review/e2-home-guest-rv5-e2 6fd75dda (RV-E2-57 PASS, base) | claims none on O1/O3.
KIT CHECK: reuses the Q event card + kit act cards / kit hand + ✓ (kpk-gob), jagent agSeekCard «Có người tìm đến» / «Người bên cạnh» (LIVE), kitPanel «Sáng nay» (K-SANG-NAY: sections / own button «Đã rõ» / «Nhận tất cả» / ✕), log line. No new CSS / frame / chip / button. One new player line (VANPHONG, cổ trang, no %): «X toan quay lại <việc> ngươi, nhưng buổi này nàng đã không được tiếp, đành thôi.»

Branch **review/e2-home-guest-6 fe988063** = 6fd75dda + d4e44554 (code + tests + site rebuilt) + 2c45f6b2 / 5dfb2123 / fe988063 (tests only). Lands after e2-home-guest-rv5-e2 (FF from 6fd75dda).

## BEFORE → AFTER
| item | before (6fd75dda) | after (this branch) |
|---|---|---|
| O1 guest received (hg «Vừa»), then her deed card same buổi | deed card withdrawn (hgReg «second»), the deed LANDS at its end without any card (F1 landed 1, card drawn false) | the deed card is her NEXT card (≤1 OPEN card per visitor: shown only after the answered one): «Không tiếp» → deed never lands; «Tiếp chuyện» → lands through her tap, once |
| O1 guest turned away («Nhẹ · Cáo bệnh»), then her deed | no card, deed LANDS (F2 landed 1) | gone for the buổi (law 6b): no card, deed dropped, one log line «… toan quay lại …, đành thôi.» |
| O1 hg card still OPEN, then her deed | withdrawn; deed not landed only because the gate happened to rewrite her row (not dropped) | withdrawn AND dropped (agShClear rows, AG.stat.drop) — never lands unseen |
| O1 law 1 NPC host | each deed decided by agShNpc; a host who turned the comer away could be asked again by the same comer's next deed | a host who turned a comer away this buổi turns her later deed away too (S.ag.hgDec, per buổi); another comer decided on his own; the Hoàng hậu / an order is never turned away (hgMustOf) |
| O3 hg card hosted under «Sáng nay» — seen | only Q[0] (the panel) marked seen → hosted card «unseen» → her own later card SWAPPED it while the panel showed its options (base S1 seen 0, S4 swapped) | hgDedupe marks the panel AND its hosted card seen (S1 seen 1, S4 not swapped) |
| O3 option set | panel kept the array copied at build; hgDedupe rebuilt C.opts → panel face ≠ tap (base S2/S3 FAIL: tea taken away, panel still «Mời trà») | panel opts / ev / btn / hosted section are GETTERS on the hosted card (jsangnay snHost): one option set (S2), face = chest now (S3 «Vừa · Tiếp chuyện») — whole group: jev3 / jeitem / jselxsc / jtoilr rebuilding m.opts are covered too |
| O3 hosted card withdrawn while the panel is up | panel still painted the hg options + section (base S6 FAIL) → a tap ran an option of a withdrawn card | panel redrawn: no section, no options, its own button («Nhận tất cả» / «Đã rõ» / ✕) (S6) |
| C2 gate case | NPC planner rewrote the visitor's khắc-1 row → random 41/42 | case pins her row (window.__agOff for the case + her pends cleared) → 42/42 ×3 |

## O1 — choice and why (FOREMAN ruling: option (a) or (b))
Picked **(a) the deed card still shows, after the visit card** (jhguest header 15, hgReg). Why: the deed is planned LIVE by jagent (agPlan, khắc by khắc) AFTER the visit card was answered, so the answered card's Mất line could never have named it before the tap — folding (b) would add a result she was never shown (law 3 «before»). (a) keeps law 2 (the deed card is its own ONE flat set Tiếp chuyện / Không tiếp — no tier inside a tier), law 3 (Tốn/Được on its face, result named), law 6a (her defence «Không tiếp» can stop it), and the chokepoint still holds **≤1 OPEN visit card per visitor at a time** (re-claim only when the earlier card is answered; while it is open the deed does not happen). Declined = gone for the buổi (law 6b) for her and for NPC hosts (law 1).
Code: jhguest hgReg (+ hgDeedOf / hgDeedOff), agScene wrap tags `__hgDeed` at birth, agShNpc wrap (NPC host memory). `agShOn` off path (deed landed at agScene, no-option card): a withdrawn copy still logs its result line.

## O3 — proof with snOn ON (dev/test/home-guest-r6-sn.js, real taps: «Sang buổi» #next, the dawn «Tiếp theo», option + ✓)
| check | base 6fd75dda Fold | this branch Fold | this branch iPad |
|---|---|---|---|
| S1 hosted hg card SEEN | FAIL seen 0 | ok | ok |
| S2 panel opts === hosted opts | FAIL | ok | ok |
| S3 tea gone → face «Tiếp chuyện» | FAIL (still «Mời trà») | ok | ok |
| S4 her own card does not swap it | FAIL (swapped) | ok | ok |
| S5 real tap «Vừa» + ✓ plays the hg card | FAIL (ran «Nặng» of the withdrawn copy) | ok with a 500 ms human pause («Vừa · Tiếp chuyện» ran, GO 1); tap at once → «Nặng» = KIT §56.20 (note) | ok («Vừa · Tiếp chuyện», log «…không còn trà…») |
| S6 withdrawn → panel without it | FAIL (hg options still painted) | ok («Nhận tất cả» / ✕) | ok |
**Note S5 Fold — cause = KIT part jksize §56.20 «ksz-lost-tap» (pre-existing on base 6fd75dda, not this diff; FOREMAN E2 c4 ruling 23:50Z: no private fix, KIT REQUEST filed by FOREMAN E2 with FOREMAN B).**
Trace (Fold, real Playwright tap, DBG=1): `pointerdown 1 krv · pointerup 1 krv · click 2 «opt … kodw» · chooseM(2) · GO 2 «Nặng»` — the finger went down and up on «Vừa» (elementFromPoint → data-m 1), the CLICK was re-aimed to «Nặng». jksize.js 684–687: within kszGrace3 = 300 ms after a late re-fit (kszKeep3 / kszStaleMark3 keeps the OLD viewport rects of every option), a pointerdown inside an old rect whose node is not under the finger swallows the native click and clicks the OLD card. On the Fold panel the option rows had moved (re-fit + list scroll «Kéo xuống»): Nặng's old rect covered Vừa's new place.
Human-pause check: same run with 500 ms between the list settling and the tap (stale rects 681 ms old > grace) → `pointerdown 1 · click 1 · chooseM(1) · GO 1 «Vừa · Tiếp chuyện»`, S5 ok. The test now pauses 500 ms by default (TAPWAIT=0 reproduces the re-aim).
**KIT REQUEST (jksize §56.20 «ksz-lost-tap»):** the remap must NOT re-aim a tap whose point lies inside a LIVE option's CURRENT rect (she tapped a visible card); drop the stale rects on any scroll of the option list / dialog body; scan every tier fan / option list that uses it (kit hand, «Sáng nay» rows, every kpanel with options) Fold 755x1000 + iPad 1180x820, real taps on every tier button. Reproduce: `TAPWAIT=0 DBG=1 node dev/test/home-guest-r6-sn.js index.html fold`.
Shots (scratch /home/user/wt/hg6-out, looked at, not committed): fold-panel / ipad-panel — «Sáng nay» with «CÓ KHÁCH TỚI THĂM» section + Nhẹ / Vừa (Tốn 1 gói Trà Long Tỉnh) / Nặng, nothing cut; fold-withdrawn / ipad-withdrawn — panel without the section, own button «Nhận tất cả» / ✕; fold-deed-card / ipad-deed-card — «Người bên cạnh» deed card shown AFTER her answered hg card (Tiếp chuyện 1 khắc / Không tiếp). Pre-existing (RV-E2-57 noted): iPad «Không tiếp» Được breaks inside «khắ|c» (LIVE agShOpts in the 2-card kit face). UI-tour (MAIN 220): the two frames touched = deed card + «Sáng nay» panel → the 6 shots above (Fold + iPad); cap.js sections were not extended (read-only tour tool, no section for these states).

## TESTS (this branch, build d4e44554 = r6.html)
- dev/test/home-guest-r5-gate.js (C2 pinned): **r6 42/42 ×3 PASS**; base 6fd75dda with the pinned test: **42/42 ×3 PASS** (deterministic on both builds)
- dev/test/home-guest-r6.js (new, O1 F1/F1b/F2/F3 ×3 visitors + N law 1, real taps + ✓): **r6 PASS Fold + iPad (26/26)**; base: **FAIL 26** (F1 deed card never drawn and the deed lands; F2 deed lands after «Cáo bệnh»)
- dev/test/home-guest-r6-sn.js (new, O3, table above)
- dev/test/home-guest.js robot: **PASS 80 ok** (natural 200 steps both devices: double 0, unannounced 0, 0 page errors)
- dev/test/ht-seeks.js: **58/58 PASS**
- QUICKCHECK (fe988063 vs LIVE): **RUNNING at RV READY** (FOREMAN E2 c4: send RV READY now); a first run was stopped when the Fold tap item came in. The result line is appended below under «QUICKCHECK RESULT» when it ends; old-save load is part of it. No game-code change since d4e44554 (later commits: tests only).

## Files
dev/build/jhguest.js (header 15–16, hgShown, hgReg O1, hgDeedOf / hgDeedOff, hgDedupe seen of the hosted card, agScene tag, agShNpc wrap), dev/build/jsangnay.js (snLive / snHost / snHostSec getters, window.snHosted), dev/test/home-guest-r5-gate.js (C2 pin), dev/test/home-guest-r6.js + home-guest-r6-sn.js (new), index.html / sw.js / assets.json rebuilt. rt-serve-build.sh: no deepen left (nothing patched).

## RV READY
review/e2-home-guest-6 **fe988063** (FF from 6fd75dda). Open item outside this unit: KIT REQUEST jksize §56.20 (above), filed by FOREMAN E2.

## QUICKCHECK RESULT (fe988063 vs origin/main 66db13f1 as fetched here, 2254 s)
perf + old save **PASS**: open 2365 ms · old save from LIVE loads and plays a buổi · median of 3 new/live: render 242/230 ms, tab 314/326 ms, buổi 1317/1527 ms, tasks>200 ms 19/20, worst task 1568/2664 ms.
CORE GATES: FAIL on 4 hooks, none traced to this diff:
- 90-button-crawl: 1 dead button on the pre-palace selection screen (selx «Dưỡng Tú viện · Cất đồ, ra Tiền sảnh»): jhguest / jsangnay do nothing there (hgOn needs her palace roster; snOn only inside endTurn); a stand-alone A/B re-run could not be done from file:// (crawler needs the hook's http server) — for the reviewer / lander: re-run the hook alone A/B.
- 92b-look-family FAIL 1 = the known LIVE flake (FOREMAN list, RV-E2-49 / -57).
- 94-q-softlock FAIL (2) under gate load → re-run ALONE: **r6 PASS · base 6fd75dda PASS** (Fold + iPad, real taps).
- 95-next-dead FIX-6 FAIL 4 = LIVE's (RV-E2-57 A/B: identical on LIVE 705128c6).
All other hooks PASS (kit-std-scan, noise-hygiene, dialog-fixed, coop one-world, dead-card …).
