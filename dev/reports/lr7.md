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
