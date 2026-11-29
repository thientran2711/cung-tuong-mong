# DAYQ-RING — jdayq gate (c): a FOCUSED people ring is an open person view

Worker DAYQ-RING session_01Rc5AsM8NeTJDB9ctx8L6fC (rules lane, depth 3; coordinator MAIN 189 session_01Rc5AsKLcnai97YwjFT5YMc).
Branch **review/dayq-ring** on LIVE 42b55b80 (origin/main). Ruling: MAIN_STATUS 28/11 15:21Z «a FOCUSED people ring (kitRing.cur) counts as an open
person view (KIT §104 «ONE figure view»)», on owner rule 24/11 ~22:02Z (jdayq gate (c) «nothing starts inside an activity»).

PRIORITY #1 CHECK: OD/MAIN_STATUS 15:21Z ruling + kk74.md §34 (root jkring.js:355 dfOpen wrap) | main: jdayq.js dqActEl (no ring branch), jkring.js:355 |
review/*: kk75-qsoftlock (q-softlock.js only: FRESH __kringOff=1 — compatible, it turns the ring wrapper off), dayq-one-rule (old, no ring), no branch
reads kitRing.cur in jdayq | claims: none (KK75 owns the q-softlock test fix, not this gate).
KIT CHECK: reuses kitRing (§104) layer + plaques (kitPick §98), jdayq gate (c) machinery (dqActEl / dqInside / DQ.mine); no UI part added or restyled.

## What changed (3 build files + 1 test)
- `dev/build/jdayq.js`
  - `dqRingEl()`: kitRing.cur with `sel >= 0` (person OR group focus), not a card-face ring (`o.modal`, the ring IS that card), layer on screen → the
    activity root. `dqActEl()` returns it after the jdfv checks. A ring that only turns (nobody focused) = the place stage → holds nothing (R0).
  - The focused ring owns its controls: `dqTapIn` / `dqActTap` count a tap inside the focused ring layer (plaques, «Chọn», say box) as her act tap
    (DIALOG-ORDER park + mine-front, same as .kfoc/#popw). The ring's tap band `.kring-band` is excluded (it forwards the tap to what lies under:
    «Sang buổi», tabs) — also in `dqInside`.
  - Ring mineLook: her act in the ring runs through the ring's own steps (plaque lift → «Chọn» → in-ring speech; the game's reaction pop, e.g. jtoil
    toilFlush «Phi tần khen giản dị», came ~1.2 s after «Chọn» on iPad). A card queued within **BAL.dayq.ringMine** ms of her last tap in the focused
    ring is hers: `dqInside(ring)` true → painted over the ring and marked `DQ.mine` (a re-show keeps it). A card that was already waiting before her
    tap stays held (existing «old» rule).
- `dev/build/jbal2.js`: `BAL.dayq.ringMine: 3000` (+ its line in the BAL.dayq comment; ONE CORE).
- `dev/build/jkring.js`: `heldBy(R)` — when a game card waits behind THIS focused ring, `again()` (after an act) and `F.setGroups` (jdfv's plaque
  refresh) give her plaques back instead of waiting for `Q` to empty → never a big figure with no plaques; ✕ leaves the focus and the card shows.
- `dev/test/dayq-ring.js` (new): real touch taps, Fold 755x1000 + iPad 1180x820, real life at Ngự hoa viên (kit-ring-boot.js):
  D1 jdfv view (DF.F + .kfoc, `__kringOff`) holds a game card, ✕ shows it · R0 turning ring shows it at once · R1 FOCUSED ring holds it (0.4/1.6 s),
  plaques stay, ✕ (real tap) → shown unchanged · R2 her own plaque act: nothing she caused left hidden · R3 card-face ring (o.modal) is not a view ·
  0 page errors. **KMUT=1** (`window.dqRingEl=()=>null` = LIVE's gate) → R1 FAIL ×4 (2 per device).

## Results
(see «Test table» below)

## FIX-6 (next-dead) on unit B bbecc248 — investigation
**Not the same root; nothing to fix here.** Unit B (review/lr2-unitB bbecc248) changes jseason / jallot / jstip / j20 / jinv only — no jdayq, jkring, jdfv —
and next-dead part B has no visit, no ring and no person view (stale S.mg → the lesson screen comes back → close it → «Sang buổi»), so no view can be
counted open/closed wrongly there. Runs on this box (part A skipped: no NEXT_SAVE, as at the lander): **unit B 6/6 FIX-6 PASS** (3 runs × Fold + iPad),
**LIVE 42b55b80 5/5 PASS** (Fold ×3, iPad ×2), and **this branch: quickcheck g4-95-next-dead FIX-6 PASS**. Verdict: the lander's «fold B real then Sang buổi
turns» FAIL 1 is a busy-box flake (same window as the q-softlock / charge-trinh busy-box flakes in MAIN_STATUS 14:40Z). If it comes back: read the
«after closing the game» line of that run (a result card of the closed lesson still up, or a buổi-turn notice of allot-season, would block the tap).

## Test table
| run (this branch 2533e644 unless said) | result |
|---|---|
| `node dev/test/dayq-ring.js <url>/index.html` Fold + iPad | **PASS 22** (D1, R0, R1 ×4, R2, R3, 0 errors per device) |
| same, **KMUT=1** | **FAIL 4** = R1 hold + R1 ✕ on both devices (LIVE gate paints the card over the focused ring) |
| dev/test/dayq-hold.js | FAIL 2 = **N2×next-tap both devices — the same on LIVE 42b55b80** (LIVE: FAIL 3 = N2 ×2 + A4×S1 iPad flake). Not branch-born; N2 has no view/ring (a card queued with nothing painting it + «Sang buổi»). Ticket for the dayq owner. |
| dev/test/dayq-order.js | PASS |
| dev/test/dayq-noturn.js (night gate, untouched) | Fold N1 PASS (all 8 tabs), N2 PASS; N3 + iPad cut by my 1700 s harness timeout (slow suite) |
| next-dead FIX-6 | LIVE 5/5, unit B 6/6, this branch PASS (quickcheck) |
| **quickcheck ALONE** (vs live 06f1c98a — LIVE moved during the run) | **QUICKCHECK PASS** · core gates PASS · g4 hooks all PASS incl. **Q-SOFTLOCK PASS**, FIX-6 PASS, button-crawl PASS, dead-card PASS, dialog-fixed PASS, kit-std-scan 6 (baseline 28) · old save ok · perf new/live: render 323/337, tab 746/628, buổi 3440/2008 ms (median of 3; the ring branch adds one getter per gate look — reviewer may re-measure buổi on a quiet box) |
| merge onto new LIVE 06f1c98a (`git merge-tree`) | sources auto-merge (jbal2.js: LIVE added BAL.mcw lines elsewhere); only built index.html / sw.js conflict → rebuild |

## Notes for the reviewer
- A tap that only LIFTS a plaque also counts as «her tap in the ring» (ringMine window starts); a game card arriving in those 3 s paints over the ring (LIVE behaviour). Chosen over an «act running» flag because jdfv calls `F.setGroups → personPick` synchronously inside the act (the flag cleared before the reaction pop came — first try, R2 FAIL on iPad).
- Group focus (Vòng nhóm, `sel >= 0`, no `who`) counts as a view too (same KIT §104 focus).
- Rings opened by panels (gift ring, face strips, rel ring) count when focused; their pick closes the ring first (`close(true)` then the caller), so her chosen dialog is never held.
- KK75 item 0 (review/kk75-qsoftlock: q-softlock FRESH `__kringOff=1`) is compatible: with the wrapper off the ring never opens there.

## Handover (if rolled)
Not rolled (past the START+25 % mark in r2 because no coordinator was up to open a successor: MAIN 189 stopped, MAIN 190 not announced; well under the 60 % ceiling). Everything is on review/dayq-ring; worktree /home/user/wt/dayq-ring kept for a possible r3.

## r2 — RV-193 FAIL 1 (F1) fixed
RV-193 (dev/handover/reports/rv-193.md, handover branch): 2/16 Fold runs, after «Trò chuyện» in the FOCUSED ring, cards hidden ≥ 4–5 s with NO plaques and
NO speech (run A: her own reaction «Phi tần khen giản dị» later than ringMine; run B: khắc cards «Nam nhân nơi cấm địa» / «Ngươi bắt gặp»).
Root: (1) r1 tied «hers» to a fixed 3 s after her last tap — the reaction pop (jtoil toilFlush, re-armed by jtoilr) and the khắc cards of the khắc her
act spent can come later; (2) the plaques came back only through `again()` (ONE look at 700 ms, returns for good when the speech is up) or jdfv's
`F.setGroups` — when both were missed the focus stood bare.
Fix (jkring `actWatch`, run by the ring's own 250 ms `watch` tick; jdayq `dqRingMine`; BAL.dayq.ringBack):
- (a) **plaques ALWAYS come back**: a focused person with no plaques, no speech, not busy, nothing on screen (Q empty, or only cards held behind THIS
  ring) for BAL.dayq.ringBack (1200 ms) → `personPick` (o.acts rings: their own pick; a person with no acts left: nothing, as before).
- (b) **her act owns its cards, tied to the act**: `R.actOn` from her pick (runAct, an in-ring choice) and kept while the ring is busy (speech up,
  plaques gone, busy); it ends only after the ring has been idle (plaques back, no speech) for BAL.dayq.ringMine. `dqRingMine()` = tap window OR
  `R.actOn` → such a card paints over the ring and is DQ.mine. A game card posted while she only stands there (no act running) still waits (R1, R4b).
- test: R2 = «Trò chuyện» when offered, 2 rounds (fresh ring + fresh khắc each), 16 samples/8 s: FAIL on a card hidden ≥ 3 samples, on «hidden card +
  no plaques + no speech» ≥ 3 samples, or a bare focus at the end. A card PLAYING as the in-view speech (DF.encM === Q[0], jdfv encounter route — the
  centre card is hidden on purpose) counts as shown (as dayq-hold `__T.card`). New R4: plaques removed with nothing on screen → back within ringBack;
  same with a game card held behind the focus → plaques back, the card still waits. Fixture: `#kpop` info tip left by a test tap on a locked option is
  closed in clean().
- Also r2: the plaque watchdog does not ask WHICH gate keeps a queued card hidden — no card on screen + no plaques + no speech + not busy → plaques back
  (a game card held behind the focus keeps waiting; she can act on or ✕).
- Merged LIVE 51a310e2 (LR-RULES-3 unit E) into the branch: built-only conflicts, rebuilt (a06ee2c8 = merge + r2 + harness commits).

### r2 test table (branch a06ee2c8 = LIVE 51a310e2 + r2, quiet box, one suite at a time)
| run | result |
|---|---|
| dayq-ring Fold + iPad ×10 | **9/9 valid runs PASS 28** (D1, R0, R1×4, R2.1/R2.2 «Trò chuyện» or the first act, R3, R4×2, 0 errors per device); 1 run died in kit-ring-boot (harness, no result line — RV-193 saw the same) |
| same before the final watchdog change (a 2nd ×10 on 5522133d/old test) | 8/8 valid PASS + 2 harness timeouts (reopen waitForFunction → fixed by re-open retry) |
| KMUT=1 | **FAIL 6** = R1 hold + R1 ✕ + R4b (held card) on both devices |
| dayq-hold (`http://127.0.0.1:8793 index.html`) | FAIL 2 = N2×next-tap both devices — **pre-existing on LIVE** (r1 table: LIVE FAIL 3) |
| dayq-order (`<base> index.html <out>`) | PASS |
| quickcheck ALONE #1 on a06ee2c8 | CORE GATES FAIL only on G4 95-next-dead: «fold B real then Sang buổi turns» FAIL 1 (the same line unit B bbecc248 had at the lander); every other hook PASS |
| next-dead Fold ×3 LIVE 51a310e2 vs ×3 branch (alternating) | **LIVE 3/3 PASS · branch 3/3 PASS** → intermittent, pre-existing family since unit B (part B has no ring / person view: stale S.mg → lesson → close → «Sang buổi»); NOT this unit's root — ticket for the rules lane (look at what comes up on the single «Sang» tap of part B: part B, unlike part A, does not retry after closing a card) |
| quickcheck ALONE #2 | **QUICKCHECK PASS · 590 s · open 2354 ms · old save ok · perf (median of 3, new/live): render 357/303 ms, tab 644/600 ms, buổi 2333/1833 ms, tasks>200ms 62/49** · core gates PASS · G4 95-next-dead FIX-6 PASS (vs live 7bf48fc5 — LIVE moved during the run; the branch is on 51a310e2, sources merge clean) |

## RV-198 VERDICT (29/11 ~01:00Z, rules lane, MAIN 194) — review/dayq-ring r2 4f18ae40 → **FAIL (hold; not for the flight build)**
PRIORITY #1 CHECK: MAIN 189 DAYQ-RING ruling 15:21Z; RV-193 F1 | review/playstop-dayq-rv198 b3330d33 (unit H, built on DAYQ-RING 096d9ede) | claims: DAYQ-RING r2.
1. NOT a duplicate of PLAYSTOP-DAYQ, but the SAME functions: both branch from 096d9ede; r2 adds the act-owner rule (jkring actWatch, R.actOn/actT, dqRingMine reads them, BAL.dayq.ringBack) and «plaques always come back»; playstop adds the ring-back / unseat nets. r2 as-is conflicts with unit H in jdayq / jkring / jbal2 and would drop playstop's rules.
2. RV restack (union, nothing dropped): **review/dayq-ring-r2-rv198 3f88fbb4** = playstop b3330d33 + r2 (jdayq: playstop block + r2 dqRingMine; jkring: r2 actWatch + playstop heldBy/again/setGroups; BAL.dayq adds ringBack:1200). Syntax ok, one-core-guard PASS.
3. Gates on 3f88fbb4: dayq-ring.js Fold+iPad PASS 28/28. **playstop-dayq.js iPad R2 FAIL 2 of 8** («after «Người bên cạnh …»: queue ["Người bên cạnh"] hidden (nothing on top) for 4200 ms»; 1 more run = harness «ring did not open») vs **playstop alone b3330d33: iPad R2 PASS 9/9** (3 full runs + 6 R2-only). Fold R1–R4 and iPad R1/R3/R4 PASS.
   Likely cause (not proven): after her pick inside the ring's encounter, r2's actWatch gives her plaques back while the follow-up card is held behind the focused ring (gate c), and R.actOn expires after ringMine — so the card she caused can wait hidden instead of being hers on top.
FOR the DAYQ-RING worker: rebase onto unit H (or start from review/dayq-ring-r2-rv198), make playstop-dayq.js iPad R2 pass ×8 (CASES=R2 VP=1180x820) along with dayq-ring.js, then RV READY. Land only AFTER unit H.
