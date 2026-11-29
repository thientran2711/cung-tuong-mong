# LR-RULES-7 report — TT (B-ROW12 r5 tuẫn táng) stacked on HEIR

depth 1 (lineage limit 8) · START_CTX ~3% of 1M window (get_session read 0; own estimate)

## Result
READY TO PUSH **fa41179e** on `review/lr7-tuantang` (base HEIR `review/lr4-heir` 593f041c, now LIVE). Reviewer RV-198: PASS on fa41179e.
- 61670b04 = merge of RV-198 LAND `review/row12-leave-r5-rv198` ce54b929 into HEIR 593f041c; fa41179e = build-line commit.
- Supersedes `review/lr4-tuantang` e27a6a22 (void).

## Finding during the gate (fixed upstream)
HEIR b2c9ae1f (and 78120540) was built in a sparse worktree without `audio/`; `build_site.sh` SHELLF = `ls … audio/*.json` silently dropped `audio/MANIFEST.json` + `audio/VOICES.json` from sw.js PRE (LIVE f27e47fe has them). Flagged to LR-RULES-4 → HEIR rebuilt as 593f041c. TT rebuilt in a full checkout; PRE keeps both files. Suggest (parking lot): build_site.sh should fail when `audio/` is absent instead of dropping the files.

## Conflicts resolved
index.html, sw.js (built only) → full rebuild via dev/site/build_site.sh. dev/site/CHANGE.txt (auto-merged to HEIR line) → set to the tuẫn táng line.

## Gates on fa41179e
| gate | result |
|---|---|
| ancestors: LIVE f27e47fe, HEIR 593f041c, ce54b929 | all ancestors (FF on HEIR) |
| 0 LIVE lines lost | source tree == `git merge-tree` (HEIR, ce54b929) except CHANGE.txt + built files; every deletion vs LIVE comes from one side's reviewed change; src byte-identical to e27a6a22 |
| MODGATE (assemble.py quoted *.js ⊇ LIVE) | 523 LIVE modules all present, + jaccw.js |
| accw.test.js index.html | 85/85 |
| tuantang-warn.js | 47/47 (×4 sequential); one 46/47 under 4-way parallel load ("mirror A: her son heir → her foe takes roads", tries 1) — load flake to watch |
| accw-scan | PASS |
| one-core-guard | PASS (fails 0) |
| fresh build == committed index.html | yes (only CTM_BI differs) |
| quickcheck vs 593f041c | core gates PASS (1678 s, box load ~6.5) · time-spill guard PASS · QUICKCHECK PASS 590 s · open 2272 ms · old save ok · perf new/live render 307/303, tab 579/654, buổi 2258/1849, tasks>200ms 24/40 |
Note: my first quickcheck call hit my own 1700 s timeout right after core gates; steps 1c + 2 were then run directly with the same commands as quickcheck.sh.

# Unit 2 — RE-WARN (play-stopper, rules) on LIVE db076d7d

READY TO PUSH **f2e4d645** on `review/lr7-rewarn` (FF on LIVE db076d7d), sent to MAIN 200 at 11:30Z. RV-198: PASS (LAND f2e4d645).
- 3723bf37 = merge of `review/re-warn` 7b460688 into LIVE db076d7d; f2e4d645 = build-line commit. First stack a23bda98 (on 9ecf9ab0) void after LIVE moved.
- Conflicts: index.html + sw.js only (built) → full-checkout rebuild (audio/*.json present). CHANGE.txt → re-warn line.

| gate | result |
|---|---|
| source vs git merge-tree(LIVE, 7b460688) | identical except built files |
| 0 LIVE lines lost | 14 deletions, all re-warn's own jreignend.js / CHANGE.txt edits |
| MODGATE | 0 missing, 0 added |
| SWGATE | sw.js == LIVE except V (c2fb3158afd0); PRE keeps audio/MANIFEST.json + VOICES.json; node --check ok |
| reignend.js | PASS |
| reignend-warn.js | PASS ×2 on f2e4d645 (3/5 on void a23bda98: 'out' row run 0 life ends in Lãnh cung before any reign end — test flake, RV-198 follow-up) |
| quickcheck vs db076d7d | CORE GATES PASS 1713 s · time-spill PASS · QUICKCHECK PASS 611 s · open 2536 ms · old save ok · perf new/live render 325/274, tab 525/671, buổi 2155/2424, tasks>200ms 51/50, longTaskMaxMs 4322/2898 |
Note: to meet the deadline the browser step (quickcheck.js) + time-spill guard ran in a second worktree at the same sha, in parallel with core gates — the high longTaskMaxMs was measured under that load.

## Unit 2 update — LIVE moved to c2f32fbf (F-CHONSO) at 11:30Z
f2e4d645 could not FF. Per MAIN 200: merged LIVE c2f32fbf into it → d8f94eb1f7, build line → **bfcf262a70** (FF on c2f32fbf); READY TO PUSH sent 11:36Z.
Conflicts: index.html, sw.js (full rebuild, audio/ present) + dev/site/CHANGE.txt (kept re-warn line). j74.js/chonso-stale.js == LIVE; jreignend.js/reignend-warn.js == f2e4d645. 0 LIVE lines lost, MODGATE 0 missing, SWGATE ok (V 4f1e4bf79347). reignend-warn PASS (Fold), chonso-stale 28/28 (Fold + iPad). Quickcheck not rerun (MAIN 200: disjoint modules).
