# F-KHOST harness record (29/11)
PRIORITY #1 CHECK: OD flight plan 28/11 18:10Z | main robot-rt.js:272 boot wait | review/flight2-harness-kithand 5cb9c726, review/flight2-s22 a133f6717 | claims s22 #2 analysis only.

Usage: `node dev/test/robot-rt.js "<url>/?khost=1" <out> dev=cover khost=1 [life=.. seed=..]`
- khost=1 wraps the Page with dev/test/lib/rt-khost.js (host mode: game in iframe #krotf, rotated 90 deg, scaled __krot s~0.55).
- dev=cover = viewport 452x1158 (Fold cover); without khost=1 everything is the old direct mode (adapter not loaded).
- Root cause of the freeze: boot waitForFunction(start/over) ran on the host page (the game lives in the frame); plus design-space taps had no mapping to page space.
- Also: pre-goto evaluate() calls fall back to the blank page; goto keeps khost=1 (pinned/re-served builds); rotate tip tapped once at boot; mouse.wheel deltas rotated; CDP touch/mouse points mapped (mini-game drags).
- The CDN loader card seen by s22 is the game's own boot card inside the frame; with a fresh profile it lasts ~25 s here (the fixed wait handles longer: frame wait up to 600 s, boot wait forever).

Proof (main build 810f9d070eba, s de0361d7):
- host-mode Fold-cover life khost-cover-1: 32 buoi with real taps (touchscreen.tap mapped through the rotation), hand taps 42/42 chosen, mini-game board played with CDP drags; bugs: 1 harness area-tap guard block (existing guard), 1 game two-tap noLift (known TWOTAP family), 1 kipgo off-screen (known HARNESS NOTE). dead 0, stuck 0. Results: flight2-khost-cover-1.md.
- direct-mode smoke (dev=fold, no khost flag): boots, 35 area taps, 0 bugs in the first ~3 min (unchanged path).
- mutant check (kitHandLift body replaced by `return;`, host mode): «two-tap hand ... nothing lifted» caught repeatedly (3 hand dialogs in the first minutes).
