# F-KITHAND-SPLIT — hand cards «lift never comes»: harness vs real (29/11 ~02:05Z)
Worker session_01UV1SzhGz4roPUJcMdYo5nx (brief briefs/F-KITHAND-SPLIT.md 07eb44c). Foreman F ROOT 8 child 6 session_01UV1SzkGCkvEATWNdhrfrrJ.

PRIORITY #1 CHECK: OD none for this | main jkhand.js (kitHand gate L188–198), robot-rt.js two-tap block (FIXER #21/#22/#24 noLift), jselxsc.js L176–180 («Ra Dư đồ» capture listener), j95s.js L260 («Chọn người theo hầu» toggle) | review/* review/robot-realtap-live e15c9faf (F5/N8, not the seat harness; main robot-rt is newer) | claims none; prior art FOREMAN_F_STATUS 27/11 19:35Z F4 (one-tap TOGGLE false noLift, fixed 01b30018).
KIT CHECK: harness only, no kit part touched (reuses kitHand §101 as is).

## VERDICT: HARNESS (not a real game bug) — no real tap that does nothing was found
- Ran robot-rt (real taps, realtap.js) on LIVE b6d0d649 = build 7a717178dfed (the build of the s2p sighting), 17 lives incl. the sighting seed 2026112600, tú nữ selection days (Tây/Đông sở «Trò chuyện với Tú nữ …», «Làm quen», «Ta đáp thẳng…», «Ra Dư đồ») and later palace lives (up to b102), bots rand/bold/cautious/sens/quiet, plus 2 lives forced onto «Ra Dư đồ|Trò chuyện với» (pick=).
- Result, real hand-card taps: **Fold 296 · iPad 229 = 525; noLift 0** (lifted → ✓ chosen 521; acted on one tap 19; tapped part not the one lifted 1).
- jkhand.js / jselxsc.js / j95s.js / robot-rt.js / realtap.js are unchanged b6d0d649 → current main dfb37c08, so the result holds on today's main.

| case | n | what a real tap does | class |
|---|---|---|---|
| normal hand card (all event / selection frames) | 505 | lifts at once, ✓ chooses | OK |
| «Ra Dư đồ» (selection free card, days 1–2) | 19/19 | opens the map at ONCE, no lift: jselxsc.js L179 capture click listener on `#modal button[data-m]` runs before jkhand's gate (jselxsc is earlier in assemble order) and stopImmediatePropagation's it | one-tap act (frame changes) — harness counts oneTap; NOT dead |
| «Chọn người theo hầu» (j95s entpick) | — | one-tap toggle by design (F4, 27/11) | one-tap act |
| «Trò chuyện với Tú nữ Trưởng Tôn Như Sươn…» r15 Fold | 1 | the lift went to the neighbour card «Nghỉ một lát» (tap during the deal-in / fan overlap) | harness point / timing, not dead |
- Sightings s2p ×3, s24a, s16f, c4 were not reproduced. Most likely cause (cannot be proven from the seat bugs, which had no tap log): on a loaded seat VM the touch tap gesture reaches the page late, so the 2.1 s lift window closes first; «Ra Dư đồ» (s16f) is a one-tap card whose frame change was not seen.

## HARNESS PATCH (give to the seats): review/flight2-harness-kithand 5cb9c726 (from main b6d0d649; only dev/test/robot-rt.js)
1. A hand «nothing lifted» verdict looks once more 2 s later; a late lift of the tapped card = `harness.twoTap.lateLift` + `harness.lateLiftLog` (tap log), never a game bug.
2. Every noLift bug now carries `khd`: last 25 pointerdown / pointerup / click (target, detail, isTrusted, elementFromPoint, card busy/klift/disabled/khand) + every hand LIFT / DROP / list rebuild. On by default (RT_NOKHDIAG=1 turns it off). Next sighting = proof: no click reached the card → harness/runtime; click reached a resting card with nothing lifted → game (look at busy/khand flags).
- Self-test: mutant (kitHandLift = no-op, RT_PIN=0 copy) → «nothing lifted» bugs still raised (Vào cung ngay / Ở nhà chờ tuyển tú) with khd attached; plain lives above ran with the patch's diag on.
- Seats: update dev/test/robot-rt.js from 5cb9c726 at the next life start (running lives keep their pin). Land: SMALL harness-only change; merges clean on main dfb37c08 (robot-rt.js untouched there).

## FOR MAIN (kit rule, not a play-stopper, NOT fixed here — law 9/16)
«Ra Dư đồ» on the selection free card skips KIT §101.10 (tap = enlarge, ✓ = choose): one tap opens the map. Owner rule says every hand card is two-tap; either the jselxsc listener should let the gate lift first (act only on detail 0 or on ✓), or «Ra Dư đồ» should not be a hand card. Needs the kit keeper's / foreman's call.

## HANDOVER
Done. Worktrees /home/user/wt/kithand-split (branch review/flight2-harness-kithand) and /home/user/wt/khs-ho; run outputs /home/user/wt/khs-out (not in git).
