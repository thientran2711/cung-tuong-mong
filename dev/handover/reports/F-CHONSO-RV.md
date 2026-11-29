# F-CHONSO-RV — empty «Chọn sổ» with dead ✕ over a live life (BIG reviewer, save/slots) — 29/11
PRIORITY #1 CHECK: OD 5 (Chọn sổ / KIT SLOT ROW) | main dev/build/j74.js (HM/SM title pages, dropAll, showModal wrapper, tgFix), j3.js:31 isMenuCard (saves), jdayq.js:136-161 park/unpark, j9.js:234 / j76.js:104 / jdoor.js:100 queue holds | review/* none on this | claims none.
KIT CHECK: reuses the existing kit dialog (kitModal / kit ✕ kitCloseSync / #mr «‹ Lui»); no new UI part, no CSS (logic only).
START_CTX ~12 % (estimate). Base LIVE fa41179e. Branch review/f-chonso-rv.

## Verdict: REAL — PLAYSTOP class (dead ✕, no way out), fixed for the whole title-page family. Save data: SAFE.

## What happens (root)
Title pages (home menu, Chọn sổ, Sổ luân hồi, Thiết lập) are cards in Q tracked ONLY by the identity of j74's HM / SM. When the title closes, j74 drops HM/SM from Q
(showModal wrapper + T-hidden observer) and parks the live parts (#slots, #pdwrap, .optwrap…) back into #title .tbox.
Two holes:
1. ORPHAN: any code that holds the queue aside and puts it back AFTER the title closed (jdayq park → setTimeout unpark, j9/j76/jdoor/selx holds) re-inserts the
   old page card after HM/SM were cleared. It is then drawn on the game: header «Chọn sổ» + sub «Sổ mây ở trên, rồi ba sổ chơi một mình. Phúc duyên ở dưới.»,
   EMPTY body (its parts were parked), it blocks ☰ and «Sang buổi» (Q.length).
2. DEAD ✕: on a title page the ✕ is the hidden «‹ Lui» (data-tgo) in #mr (kitModalCloser: kptitle → #mr only). j74's data-tgo handler only acts when #modal
   has class kptitle. When the page stays on screen after the class was taken off (dropAll / wrapper strip the classes while a gate leaves the old DOM up),
   ✕ → «‹ Lui» → j74 returns (no kptitle), j6 ignores it → nothing, ever. The robot log says exactly this: «close button has no effect: .dlg «Chọn sổ» «Lui»».
The exact first tap of s23d is not in the robot trace (only last ~400 steps kept); both holes are reproduced on LIVE with real hit-tested taps (below).

## Fix (j74 only, law 11 family = every title page + Sổ mây pages)
- every j74 page card is marked (m.__kpt); kpPurge removes ALL marked cards from Q (not only the current HM/SM) in dropAll, in the showModal wrapper whenever
  #title is hidden, and in the T-hidden observer; jcloud Sổ mây pages (cls kcloud) are purged too once #title is hidden.
- kpStale(): #title hidden + a title page still on #modal (.kpmenu / .kpt-mount / .kcl-body) or queued → park parts, purge, hide, repaint the game's own queue.
  Runs from the #modal observer and from any data-tgo tap with #title hidden (so ✕ is never dead).
- Co-op lobby (jcooplobby, cls kcoop) NOT touched: it has legit title-hidden transitions (jcoopworld 901/1487, hostPick). Scanned: its ✕/back uses its own data-coop handlers, not data-tgo.
- Normal flows unchanged (control rows below). FEATURE FREEZE: fix lands ALONE.

## Tests (dev/test/chonso-stale.js, real touchscreen taps, hit-tested, Fold 755x1000 + iPad 1180x820)
| check | LIVE fa41179e (MUTATE) | fixed |
|---|---|---|
| control: ☰ › Tiếp tục → Chọn sổ (sổ rows) → ✕ home → ✕ back to life | ok | ok |
| home / Chọn sổ / Sổ luân hồi / Thiết lập held aside over title close | FAIL ×4 per device (page drawn on the game, left in Q) | ok |
| stale Chọn sổ (class lost, shown again, #title hidden) taken down | FAIL | ok |
| its ✕, 3 real taps | FAIL (dead — the s23d symptom) | n/a (gone) |
| game card after, closes; «Sang buổi» live | ok | ok |
| save while Chọn sổ up: no title page in P (isMenuCard) | ok | ok |
| «Tiếp tục kiếp này» (j6 data-load, old-save path) loads same life, no page left | ok | ok |
| page errors | 0 | 0 |
Totals: LIVE 26/38 (12 FAIL), fixed 28/28 on both devices.
Regression: dev/test/chonso-cloud.js is flaky on LIVE itself (TimeoutError at its toSlots helper / 0–8 ok on two LIVE runs); fixed build got 25 ok + 1 FAIL «B: its own Sổ 2 kept» once, then the same LIVE-side timeouts — not attributable; flagged for the cloud-test owner.
Shots (scratch only, not in git): held-fold/held-ipad.png (game clean after held page), after-load-fold/ipad.png (load lands on the save's own card «Thân phận kiếp này»). Looked at.

## Save risk
None found: title pages are never serialised (j3 serM isMenuCard, jqsave, jcoopthin, jcloud norm/clean); a save made with Chọn sổ up has 0 kptitle cards; load path unchanged.
The orphan only blocked play (☰ / Sang buổi / dead ✕) until reload — now removed.

## Laws touched
9 kit-only (no new part) ✓ · 11 whole family (4 title pages + Sổ mây) ✓ · 12 two devices ✓ · 13 prio-1 line ✓ · 18 freeze: play-stopper fix, lands alone ✓.
