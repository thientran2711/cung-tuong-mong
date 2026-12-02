# F-G4-HYG-2 report (worker, depth 5)
PRIORITY #1 CHECK: claims F-G4-HYG-2 (F c4) | main/review/*: no attribute-value scan in dev/test/text-hygiene.js (grep) | base review/f-g4-hyg-rv 1be40571.

RV READY review/f-g4-hyg-2 846473aa (on f-g4-hyg-rv 1be40571; only dev/test/text-hygiene.js, dev/test/text-hygiene-mutation.js, index.html build label).

Gap closed in text-hygiene.js --static:
1. Player-visible attribute values inside COMPLETE tags (title, aria-label, alt, placeholder, data-why, data-tip) are scanned with the same rules (dup/bracket/leak/pct); before, the tag strip dropped them.
2. A raw «${X}» in a plain (non-template) string stays visible to the bracket rule (before, the {X}→§ slot replace turned it into «$§»).
Mutation proof: node dev/test/text-hygiene-mutation.js → 6 planted leaks FAIL (title undefined, alt doubled, aria-label %, data-why undefined, nested-fragment data-why, plain «${name}»), 2 clean controls PASS → MUTATION PASS.
Real sources (law 11): static faults 283 before = 283 after, new 0; no real attribute / raw-placeholder leak exists in dev/build/j*.js, so no game text changed.
Not in the list: `data-*` other than data-why/data-tip, tag attributes whose value contains «>» (tag regex stops there) — none found.
quickcheck (bash dev/tools/quickcheck.sh): QUICKCHECK PASS 475 s · open 2953 ms · old save ok · render 327/313, tab 469/494, buổi 2467/2038, tasks>200ms 29/44 · CORE GATES PASS (hooks 18). Note: several hooks printed «Terminated» in the log (their own time cap), gates still PASS.
