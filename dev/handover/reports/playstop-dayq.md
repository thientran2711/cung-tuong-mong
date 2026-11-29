# PLAYSTOP-DAYQ — hidden-queue «Sang ngày mới» softlock (the people-ring family)

Worker PLAYSTOP-DAYQ session_018GAZkBA9R93L2vgkoC1Fn9 (child of MAIN 190; now reports to MAIN 191 session_018GAZkBQYb6NHjKfDrE1TPD).
Branch **review/playstop-dayq** on LIVE **51a310e2** (restacked from b9ec6aa2; built files rebuilt, assets.json = LIVE). START_CTX ~4 %.

PRIORITY #1 CHECK: MAIN_STATUS FLIGHT PLAN 18:10Z + 15:21Z ruling (gate (c) focused ring = person view) + robot digest E §3 / bug families |
origin/main jdayq.js (gates a/b/c, nets dqWake / dqBring / dqNextHeal), jdfv.js:81 encounter wrapper, jkring.js (adapter, dfOpen wrap) |
review/*: dayq-noturn (r3 LIVE: night-gate recipe key, fixed NO-TURN), dayq-one-rule / dayq-qsoftlock / fix-evening-softlock (old, superseded by
LIVE), **dayq-ring 096d9ede (old-account DAYQ-RING, gate (c)) — REUSED: merged here as-is** | claims: none other on jdayq.
KIT CHECK: no UI part added or restyled; reuses kitRing (§104), the jdfv encounter view, the existing «Chờ tin» cue (CTM_WAIT.dqHeld).

## Evidence (honest)
- Every robot jsonl row in git with «tapped 3× … does not turn» ran on builds BEFORE dayq-noturn r3 (5fb13d60+, 8a171afc+, 166bd0a3): E-S2 random1-h /
  random2-h / lazy3-h, E-S8 random4. Their dumps (`noturn-N-dump.json`) are not in git. The traces show the ring right before the dead taps
  (random2-h noturn-2: «1 Cung nhân» → `.kscn «Lui»` → «Sang ngày mới» ×2; Q = 1 «Có người đến»).
- Reproduced on LIVE 06f1c98a AND b9ec6aa2 with real taps (dev/test/playstop-dayq.js R2): ring open over Ngự hoa viên, a visitor card arrives →
  its jdfv encounter view `.kfoc` (z 46) opens UNDER the ring (`.kscn` z 57); `DF.encM === Q[0]` tells every net «it is playing»
  (dqQHidden false, dqWake needs a free screen, dqBring only paints a hidden #modal) → «Sang buổi» tapped 3×, nothing on top, the buổi never turns.

## ROOT (one rule)
«When the day cannot advance, the card that blocks it is ON TOP» was checked by jdayq only for the layers it knew; the people RING (a kit
scene over the place stage) was unknown to it, and an encounter was counted «playing» by bookkeeping (`DF.encM`) instead of by the on-screen rule
that every other gate already uses (dqShown r3/r4, coop-rebirth F1).

## Fix (dev/build/jdayq.js only, on top of DAYQ-RING)
1. gate (c) = DAYQ-RING (dqRingEl: focused ring = person view; ring taps are hers; ringMine; jkring heldBy keeps her plaques) — merged unchanged.
   + a visitor about the person the ring holds is not held: jdfv plays it IN the ring (dqRingOwn).
   + ONE tap on «Sang ngày mới» / «Chờ tin» while a card waits behind the focused ring steps the ring back and shows the card (dqBring).
2. A card that would open its encounter view under the ring steps the ring back first (outermost showModal: dqUnderRing → dqRingBack).
3. On-screen rule for the encounter: `dqEncGhost()` = Q[0]'s encounter view is gone / hidden / under the ring → not playing: dqPlaying /
   dqQHidden see it as hidden; dqPaintQ / showModal / dqBring take it back unchosen (dqUnseat, as dqPull) and paint it; dqWake has a ghost net
   (BAL.dayq.wake ms). A visitor parked by a tab keeps fix-6 (A) (dqRoomWait cue «Về phòng»).
Paint / navigation only: no S key, no random draw, no number, no player-visible word. Solo (dqUi) for 2/3; bots: ring off.

## Family scan (LUẬT SỬA CẢ NHÓM)
`node dev/tools/dayq-layer-scan.js` — every fixed covering layer (z ≥ 46, taps not passing through) in dev/build CSS vs what jdayq knows.

| | before (LIVE) | after (this branch) |
|---|---|---|
| covering layers found | 15 | 15 |
| KNOWN to jdayq / REVIEWED (own way out) / UNKNOWN full-screen | 4 / 8 / 0 (the scan cannot see `.kscn` — its CSS is a template) | 4 / 8 / 0 |
| ring rule (focused ring = view; nothing painted under the ring; unseen encounter taken back) | **MISSING** (exit 1) | **PRESENT** (exit 0) |

## E-FS2 evidence (FOREMAN_E 19:50Z + 19:55Z, iPad seed 20704, build accaaef0, «Đông sở — Ngày thứ ba»)
- Dump: Q = ["Đông sở"], `modalHidden: false` — the blocking card IS the Đông sở selection panel, ON SCREEN (not a hidden queue). The robot clock
  (robot-rt clockKey = year.turn.tuần.buổi) does not see selection-day time (S.selx2.kh / its own buổi: the panel says «Buổi trưa» while S.buoi = 0),
  so «150 taps never move the clock» is most likely the harness reading the wrong clock; «Tin sắc phong» after the unstick = the normal end of the
  selection days. Not proven by a real-tap selection-day run here (a synthetic panel could not be built; noted for the reviewer / E).
- REAL dead card fixed (law 3): «Nghỉ một lát» on a selection day at full Sức was live and did nothing → `jselxday.js` dims it with its reason
  (kitOffIf: «Sức đã đầy · khi Sức hao bớt»). `dev/test/selx-rest-full.js`: LIVE FAIL (live at full) / fix PASS (dimmed at full, live below).

## Tests
| test | LIVE | fix | note |
|---|---|---|---|
| `playstop-dayq.js` R1–R4 Fold 755x1000 + iPad 1180x820 (real taps) | **FAIL 3** (R2 Fold+iPad: visitor .kfoc under the ring, «Sang buổi» ×3 dead; R4 iPad) | **ALL PASS 8/8** (fix3 = fix on b9ec6aa2) | LIVE = b9ec6aa2; 06f1c98a also FAIL R2 |
| same, **KMUT=1** (rule off in page) | – | **FAIL 2** (R2 Fold+iPad) | MUTATE fails without the fix |
| `dayq-ring.js` (DAYQ-RING gate c) | – | PASS 11 Fold (rerun; 1st run R2 = known reaction-pop timing flake, ring-only build same PASS 11) + iPad all PASS | |
| `selx-rest-full.js` | FAIL | PASS | |
| `dayq-layer-scan.js` | ring rule MISSING (exit 1) | PRESENT (exit 0) | |
| test-side notes | the jevc daily big-event cap defers a test visitor to a later day BY DESIGN (EVCW, not lost) — lifted in the test setup; arrival cards the tapper cannot answer («Kỳ ngộ» two-tap) cleared in setup only | | |

### Final build (review/playstop-dayq on LIVE 51a310e2, rebuilt)
| test | result |
|---|---|
| playstop-dayq.js R1–R4 Fold + iPad | **ALL PASS 8/8** |
| q-softlock.js | Q-SOFTLOCK PASS (Fold + iPad, 0 page errors) |
| next-dead.js | FIX-6 PASS (Fold + iPad) |
| dayq-hold.js | PASS 50 cases |
| dayq-order.js | PASS |
Not run here: quickcheck alone (slow suite) and dayq-noturn.js (night gate untouched) — for the reviewer if wanted.

## PLAYSTOP-DAYQ r2 (MAIN 194 order 29/11 00:24Z) — ROLLOVER HANDOVER (ctx 53 %, ceiling 60 %)
Order: hidden-queue softlock still fires on review/lr4-unitG 35bc7b3d (= LIVE + PLAYSTOP-DAYQ): d-ps-oan-sweep «empnight #0 → Sang buổi disabled,
nothing on screen (Q 2–4)»; D c2 «Áo trái mùa» (d-ps-maid) + «Hàng chợ đen → Mua» (Q=1). Test D-PS-heir 4c2f221e (jnolock kitQClean) on G; else fix the
family at the root (a queued card never shown → shown or dropped with a Sổ ghi line; «Sang buổi» never dead); scan + before/after; RV READY → RV-198,
LAND → LR-RULES-6 session_018GAZkBTUD4mB46jGBQUftS. Lands as play-stopper after the freeze.
Branch **review/playstop-dayq2** on 35bc7b3d (test files only so far).
Done so far:
1. «Áo trái mùa» REPRODUCED on G (`GAME=<G index.html> PSDBG=1 node dev/test/d-ps-maid.js 1 fold 6`, test copied from review/d-ps-maid + GAME env +
   PSDBG trace). Trace at the stuck moment: Q = [Áo trái mùa], #modal hidden, **dqActEl = `.kmov.kcf.km-full.kcf-act.kcf-dim`** = the night
   «Lật thẻ bài» flip scene (jflip kitCardFlip) ON SCREEN with «Chạm để bỏ qua» (screenshot looked at: the flip deck fills the screen). Gate (c)
   holds the card behind a real scene she can tap → **not a hidden queue; harness gap**: d-ps-maid counts only #modal / .krbox as «a dialog», never a
   .kmov scene. A player taps the scene → final → its kit button → the card shows. NOT yet proven end-to-end (successor: in the hidden branch, tap the
   .kmov scene + its button, then check the card shows and the buổi turns).
2. empnight REPRODUCED on G 1/2 runs (iPad, `DPSDBG=1 node dev/test/d-ps-oan-sweep.js <G> ids=empnight`): «Sang buổi disabled with nothing on
   screen (Q 3 «Việc khó xử»)». The sweep's check is `!modal && next disabled` — it also ignores .kmov scenes (empnight = night card → likely the same
   flip / night scene). NEXT STEP: add the same PSDBG trace (copy the block from d-ps-maid.js) at that check; if dqActEl is a .kmov/kcf on screen →
   harness gap (report to D + MAIN, no game fix); if dqActEl is null and the card is held by an inner gate → real; then the root fix = a jdayq net:
   a card hidden with a FREE screen for N × BAL.dayq.wake is painted through the base painter or dropped with a Sổ ghi line (law 11 «never lost»: prefer
   moving it to the Sổ ghi + log).
3. D-PS-heir kitQClean (null card net) NOT yet tested on G; it targets null entries (jdc dcGateK null) — a different member; both traces above show a
   valid object Q[0], so heir alone will not change them.
4. «Hàng chợ đen → Mua» (Nội vụ phủ điều người, Q=1): not run yet (D caveat: forced servant count > rank cap) — same harness, check for .kmov first.

## PLAYSTOP-DAYQ-2 (successor session_018GAZk8fPinTF4SnQKEu7TR; MAIN 194 → 195) — VERDICT: HARNESS GAP, no game change
PRIORITY #1 CHECK: OD flight plan 28/11 | main LIVE b6d0d649 jdayq gate (c) dqActEl / dqDawn, jk4 kitCatchOn (KIT 32.10), j29 svMarketCard, jflip cfDemo |
review/playstop-dayq2 bd3a470a (predecessor traces) on unit G 35bc7b3d | claims: this session only.
KIT CHECK: no UI part touched (tests only); reuses realtap.js.

Proven end-to-end with REAL taps (Fold 755x1000 + iPad 1180x820): in every reported case the queued card is HELD BY DESIGN behind a layer that is
ON SCREEN and tappable; a person plays that layer and the card shows, «Sang buổi» comes back live and the buổi turns. `dqActEl` was never null
with nothing paintable in any run.
| report | what is on top (trace) | person's way out | proof |
|---|---|---|---|
| d-ps-maid «Áo trái mùa» (Q 1) | night «Lật thẻ bài» flip scene `.kmov.kcf` (dqActEl) | tap the scene → «Ta biết rồi» / «Chuẩn bị thị tẩm» | playstop-q2 A + d-ps-maid «card ON SCREEN» lines |
| d-ps-oan-sweep empnight #0 (Q 2–3 «Việc khó xử») | dawn «Tuần lục» book `#dawn.kbkdawn` (dqDawn true, shot looked at) | ✕ of the book | sweep empnight 5/5 runs × 2 devices clean |
| «Hàng chợ đen → Mua» (Q 1) | the act result card #rtoast over the kit tap catcher #kxcatch (first tap only closes it, KIT 32.10) | one tap outside the card | playstop-q2 B: Mua → piece in her chest → 1 tap → «Sang buổi» turns |
| d-ps-maid «Kính sự phòng báo tin» buttons covered by `.kcf-cards` | the same flip scene over the dialog | play the scene first | d-ps-maid rerun |

Harness fixes (tests only): d-ps-maid — before calling «hidden queue» it plays the on-screen layer (dqActEl / dqDawn host: its kit button, ✕ or a tap
on the scene) and reports it; a dialog covered by a `.kmov` scene plays the scene first; the catcher tap aims at a point that IS #kxcatch; settle
before «Sang buổi»; richer «no Sang buổi» line. d-ps-oan-sweep — waiting for the swept card and the final «disabled with nothing on screen» check
first close what is on top (drain: book ✕ / result «Tiếp» / scene), so only a truly empty screen is a stopper. New `dev/test/playstop-q2.js`.
Side finding (not this order, for D / MAIN): d-ps-oan-sweep C1 «covKill on her at Sức 3 → Sắp kiệt sức first» FAILS every run (dead, no card).

### PLAYSTOP-DAYQ-2 final runs (build = branch index.html = unit G 35bc7b3d; tests only changed)
| test | result |
|---|---|
| playstop-q2.js Fold + iPad (real taps) | **ALL PASS** (A held behind flip scene → played → card shows → answered → «Sang buổi» live; B «Mua» → piece in chest → result card closes with 1 tap → buổi turns 0→1; 0 page errors) |
| d-ps-oan-sweep ids=empnight Fold + iPad | 5/5 runs clean (before the harness fix: 1–2/3 runs «disabled with nothing on screen» = the dawn book on top) |
| d-ps-oan-sweep ALL cards, iPad | **0 hidden-queue / 0 NEXT DISABLED / 0 STUCK**; only FAIL = C1 (below) |
| d-ps-maid 3 seeds × 6 buổi, Fold + iPad | **0 hidden-queue, 0 covered-dialog, 0 stuck-catcher**; every held card shown after its layer (flip scene, dawn book, #ov ✕, new-day scene). Left: 5 «covered-button» in the robot's stage phase (a reward scene #kmrew / new-day beat .kne on top while it taps a servant plaque; one «!» chip over an option that is already off) = robot taps under a scene, not this family |
| C1 covKill at Sức 3 | FAIL on branch AND on LIVE b6d0d649 → existing bug, out of this order; handed to MAIN |

### PLAYSTOP-DAYQ-2 r2 (MAIN 195 01:17Z) — oan C1 + empnight on the landing unit review/lr6-oan 3034a2a0 (G2 d0478677)
- C1 «covKill at Sức 3» = COVERED by the D-PS-oan fix (jcover covKill + kietSave guard, review/d-ps-oan-rv 29b8b570): PASS Fold + iPad on
  d-ps-oan-rv and on lr6-oan («Sắp kiệt sức» card, alive at Sức 1); FAIL on LIVE b6d0d649 / unit G (no fix there).
- empnight on lr6-oan: «card never came on screen, Chờ tin dead» 6/6 with the old sweep. Trace: showModal holds the card under jdlgs
  (`DLGS.playing` true) — a side-line DIALOGUE scene (.kscn, KIT §95, emperor + her, line box «Chạm để tiếp ▸», shot looked at) is ON SCREEN;
  jdayq's dqActEl does not list it but jdlgs holds the card itself, and the scene is tappable → HARNESS GAP again. The sweep now taps the
  dialogue box through (dlgScene) → empnight ALL PASS Fold + iPad on lr6-oan (78 line taps); d-ps-maid gets the same layer.
