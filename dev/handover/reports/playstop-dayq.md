# PLAYSTOP-DAYQ — hidden-queue «Sang ngày mới» softlock (the people-ring family)

Worker PLAYSTOP-DAYQ session_018GAZkBA9R93L2vgkoC1Fn9 (child of MAIN 190; now reports to MAIN 191 session_018GAZkBQYb6NHjKfDrE1TPD).
Branch **review/playstop-dayq** on LIVE b9ec6aa2 (= LR-RULES-3 unit D on LC38 3211955a). START_CTX ~4 %.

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

## Tests
(filled below)
