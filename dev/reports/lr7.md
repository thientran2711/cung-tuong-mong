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

# HANDOVER (LR-RULES-7 rolls over at ~60 % context, 30/11 ~00:05Z) — successor: read this block first
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 25 % of the window, and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 25 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).

## Open job (the only one)
- UNIT lr11 = review/lr11-rules 418617fb0b0 = lr10 (night-tray-rv207b e9ccf7eb + srv-count2 5b6eb2fa + bac-ton-rv207 a5aedf6a, on lr9 4507e4afbe which is LIVE history) + ev-decline-rv209 37f59264 (carries notice-order-rv209 9c348a27) + LIVE fe939d92 merged. CHANGE line = MAIN 208-confirmed lr11 line (in the file).
- NOT pushable: LIVE moved to 9b51ff5e (B road, 23:52Z). TODO: (1) merge origin/main 9b51ff5e into 418617fb0b0 (expect built-only + CHANGE + maybe assemble.py module line → use the resolver /tmp/lr7log/asm.py logic: ours list + LIVE's additions at LIVE's position, keep LIVE's "last" modules last; KIT.md end-appends = keep both); rebuild with `bash dev/site/build_site.sh` in a FULL checkout (audio/*.json must exist, else sw.js PRE drops them), commit, rebuild again for the build line, commit. (2) Gates: FF on LIVE; every line added by each side present (diff-grep); 0 LIVE lines lost; MODGATE (assemble.py quoted *.js ⊇ LIVE); SWGATE (sw.js == LIVE except V, audio/MANIFEST.json + audio/VOICES.json in PRE). (3) Ask RV-210 session_018GAZkC7eNSuuUYUVkCNtjS to confirm the jkring.js resolution: LIVE KK85/UI4i removed faction ring wiring G; bac-ton's ringTon() lived inside it → took LIVE's file (jkring.js == LIVE); confirm the restored Phe phái act cards show Tốn. (4) Quickcheck alone (box idle; parallel tests cause look-dedupe flakes): `bash dev/tools/quickcheck.sh HEAD` (~40 min). (5) Write «READY TO PUSH <sha>» in MAIN_STATUS and send to MAIN 209 when it ACKs (MAIN 208 session_018GAZk9q5AvMoeadXqGHBxW stopping).
- Known PRE-EXISTING fails (same on LIVE; not blockers): quickcheck core gate G4 look-dedupe FAIL 3 (LC47 repro on bare LIVE, parked for MAIN 209); ledger case 4 seed flake; preg-rate «peak notice not logged»; cycle.js 3 logic fails (run with BIGPAGE_MIN=1e9); scroll-keep-scan «act div.pctabs MOVED»; kit-ring-wire flaky (LIVE 1/4 pass); kit-ton-row 2–8/14 varies; night-tray-scan B3 = test-world (RV-209: scan doesn't `return` on !ldOn()).
- Last quickcheck (79522ab8, same source minus fe939d92): browser PASS, open 2693 ms, old save ok, perf new/live render 256/278 tab 534/609 buổi 1309/1859 tasks>200ms 28/39; core gates only look-dedupe.
- role-parity.test.js was cut (not rerun) — run it on the final sha.
- Worktrees: /home/user/wt/lr7t (review/lr11-rules checked out), /home/user/wt/lr9, /home/user/wt/lr7, /home/user/wt/lrL (LIVE b27055c1 detached). Fetch with `flock /home/user/wt/fetch.lock git fetch --depth=100 origin '+refs/heads/X:refs/remotes/origin/X'`. Never push main.

## Done this session (all LIVE now)
TT tuẫn táng fa41179e · RE-WARN bfcf262a · lr9 rules 4507e4af (conc-up2b + gift-real + kyn-tier + fac-gain + srv-count). Lesson: sparse worktrees without audio/ silently drop audio json from sw.js PRE — always build in a full checkout.
