# D-CHAIN STACK — restack onto LIVE (order MAIN 226, 05/12 ~10:56Z)

PRIORITY #1 CHECK:
- ('d-chain|chain stack'): OD 0 | ledger 0 | claims 8 | main 2 | review/* 3 | archive 91
- ('MULTI-STEP|multi-step chain'): OD 5 | ledger 0 | claims 8 | main 15 | review/* 0 | archive 2
- ('evid-door|d-focus-gm|ev-talk-2'): OD 0 | ledger 0 | claims 8 | main 8 | review/* 8 | archive 3

Source: FOREMAN_B_STATUS 04/12 20:00Z item (2): «d-chain stack HELD … restack on LIVE, re-review, land as one stack; check law 2 NO MULTI-STEP CHAINS».

## HANDOVER 1 (D-RESULT-MEASURE-4 seat, 05/12 ~11:10Z)
Not started beyond the survey: a trial merge only, aborted, nothing pushed. I stopped because the job will not fit under my rollover limit (context 36 % → ~38 %, roll at 45 %).

### What the stack is (all fetched and checked)
- It is ONE lineage: review/d-evid-door **97ec6aeb** ⊂ **4a3dc3f2** (RV-E2-26 merge of main d127a760 + lc51-b 45bbdf7c) ⊂ review/d-chain-r2 **5c501874** ⊂ review/d-focus-gm-b **eb3531d6**.
- review/ev-talk-2 **b1fa99df** is separate (base b8f2bd02, 29 commits; it carries kit-talk-log-z 394dd92e).
- So the restack is: new branch from LIVE d0edf060 (proposed name review/d-chain-stack), then merge origin/review/d-focus-gm-b, then merge origin/review/ev-talk-2.

### Size
- The d-focus-gm-b base is 541d6edc, which is **1135 commits** behind LIVE d0edf060. Its diff vs base: 97 files, +2915 / −383 in dev/build, dev/test and dev/kit.
- ev-talk-2: base b8f2bd02 is 1146 behind; 37 files, +1007 / −185.
- Trial merge of d-focus-gm-b onto d0edf060: **40 conflicted files**. Hunk count per file:
  - index.html: 44 → take LIVE, rebuild once with the CDN.
  - jkpick: 4.
  - KIT.md, jbal2: 3 each.
  - jts, jone, jk2b, jfocus, jdf, jaudit, j78, j70: 2 each.
  - 1 each: role-parity-exempt.json, CHANGE.txt, KIT_REQUESTS.md, jtsb, jtruth, jselxsc, jrcv, jrash, jne, jkstage, jkring-item, jkpcard, jkhand, jdfv, jcover, jbaleff, j92, j9, j7, j63, j40, j30, j25, j24, j2, j17, j15, assemble.py.
- ev-talk-2 was not trial-merged yet.

### Rules for the successor (from MAIN 226's order, verbatim points)
- Law 2, NO MULTI-STEP CHAINS (owner 30/11 ~08:05Z): «one goal = one button (+ at most one level of Nhẹ/Vừa/Nặng) and one tap gives the whole result from a pool of real outcomes — never separate sub-steps (e.g. Vu oan: no plant → letter → bribe → search → question chain); audit the whole game for such chains and fold them.»
  - The stack's Vu oan / Minh oan / evidence doors (jtruth, jdf, jfocus, j70/j78) must be checked against this. Fold any sub-step chain.
  - LIVE already has «MULTI-STEP» fold comments in j2, j42, j95s, jev3, jgift, jky, jpoison, jptime, jsangnay, jselxday, jtq14, jts, jveil (+ KIT.md, KIT_REQUESTS.md). Reuse that pattern; do not rebuild it.
- Law 3: the result lines print the measured change. `python3 dev/test/result-measure-scan.py` must stay at FAIL 0 (R5 SIGNRES / GSIGN, R6 SIXONLY, R7 SAMEEXPR). The stack's own new result lines must use spGot / affGot / SPMK.
- Any frame / picture / size hunk needs «SIZE OK <sha>» signed by E2-KIT-1 (write a FOR FOREMAN E2 line in MAIN_STATUS). The 3 KIT.md hunks and jkpick / jkpcard / jkstage / jkhand are the likely ones.
- Gates on SITE-BUILT roots:
  - result-measure probe seeds 1-3 × 120;
  - A/B LIVE vs stack: expected to DIFFER, because the stack changes logic; report what moved;
  - face-pace-3/4/5, tell-face, relshow-rt (its ghen→oán miss is a flake that was there before: 1/6 on LIVE);
  - the stack's own tests (d-chain-plot-scan, d-tier-range, dlgs-play …);
  - Fold 755x1000 + iPad 1180x820 0 page errors;
  - quickcheck.sh run ALONE (its perf ceilings fail on LIVE too: day life 78 > 72, maxTask 5810 > 5000).
- Then «RV READY <sha>» in MAIN_STATUS + send_message MAIN 226.

### Tool notes
- The raw `<wt>/dev/index.html` has no charset: probe and A/B hang on it. Use `git show <sha>:index.html` into a folder, or the built repo root.
- At most 2 A/B processes in parallel (OOM). Use background jobs with timeout 7200000, not setsid.
