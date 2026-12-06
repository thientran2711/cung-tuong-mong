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

## E2-DCHAIN-1 (session_01DgYSWnoAB8VQFjLXcc95fD, depth 3, START_CTX ~5 %, opus) — UNIT 1 / UNIT 2
PRIORITY #1 CHECK: OD 'MULTI-STEP|multi-step chain' 5 (law 2 owner 30/11 ~08:05Z) + OD 30/11 ~08:05Z (1) «door Chứng cứ (Giao dịch L2 Mua/Bán/Đổi · Uy hiếp · Tố giác) APPROVED, depth ≤2» | main LIVE d0edf060: MULTI-STEP folds in j2 j42 j95s jev3 jgift jky jpoison jptime jsangnay jselxday jtq14 jts jveil (reused: jts F-LAW2-GIFT / F-LAW2-CHAIN kept over the stack's own fold) | review/* d-focus-gm-b eb3531d6 ⊃ d-chain-r2 5c501874 ⊃ 4a3dc3f2 ⊃ d-evid-door 97ec6aeb; lc51-b b559d43b (B-RV-7 PASS); ev-talk-2 b1fa99df; kit-flip-move-r4 c2b6dcfa / r11 d972805e | claims none (MAIN seat D-RESULT-MEASURE-4 stopped at survey).
KIT CHECK: reuses kitFaceOf / kitPlaqueOf (one reader), kitLineRange (§28.6r), kaRows (j63), kitNotice (§42.2), affTxt / spGot (measured result); no new kit part made here.

### Dependency findings (proof = GitHub compare API, ahead_by / merge_base)
| unit | own commits vs LIVE d0edf060 | carries (not on LIVE) | notes |
|---|---|---|---|
| ev-talk-2 b1fa99df | 29, base b8f2bd02 | B-KIT-FLIP kit-hand-flip d9052ccc, kit-talk-log r2, kit-talk-api r2, kit-talk-at ad8ae6d4, kit-talk-log-z 394dd92e | LIVE: kitTalk 0, jktalk.js absent, kitHandFresh 0 |
| lc51-b b559d43b (B-RV-7 PASS) | 95, base da09b0f4 | the SAME flip + talk kit (d9052ccc / ad8ae6d4 / 394dd92e are ancestors) + KK93 act card, kk-wheel7, D-ACCUSE-TIER, ACCUSE-PLAQUE, scroll-keep2, LC51-B | TASKS_OPEN: «lc51-b is the single gate for N5, W9, d-chain-r2, d-focus-gm-b»; B lane voided 05/12 03:15Z, no B→MAIN handover |
| d-focus-gm-b eb3531d6 | 119, base 541d6edc | older lc51-b 45bbdf7c (via 4a3dc3f2) + K-HINT-ROAD copy (LIVE has a newer K-HINT-ROAD) | the stack's own diff = d-back, evid-trade, d-evid-door, d-chain 1-5, d-focus-gm 1-6 |
| kit-flip-move-r4 c2b6dcfa | 34, base ceb21a16 | — | C-LOOK-1 01/12 15:30Z «LOOK OK» for MAIN 219's MOVE (a)[1][2]; NOT in lc51-b; latest card r11 d972805e has one-core G1 FAIL (jktalk KIT_TALK) |

UNIT 1 (ev-talk-2 alone) = BLOCKED as briefed: landing it lands B's old flip/talk kit. Because lc51-b b559d43b already holds that kit, UNIT 2 lands it too; ev-talk-2's own caller diff (jdlgs + dlgs-play + ev-talk-adapter) can then ride on top as a small step (asked FOREMAN E2 which flip version: (A) merge kit-flip-move-r4 c2b6dcfa + fix jktalk KIT_TALK → BAL, (B) E2-KIT-1 delivers the kit restack, (C) land the MOVE-ruled 30/11 look — not advised).

### UNIT 2 — review/d-chain-stack (from LIVE d0edf060)
Step 1 d2a22dda6 = merge lc51-b b559d43b (explicit base da09b0f4). Step 2 020a1bad1 = merge d-focus-gm-b eb3531d6 with a VIRTUAL base f4ec3387 (= 541d6edc + lc51-b 45bbdf7c, the stack's carried part), so lc51-b is not applied twice. Shallow repo: merges run with `git merge-recursive <base> -- HEAD <theirs>` + MERGE_HEAD (real two-parent merge commits, no deep fetch).
Conflicts: step 1 = 17 files / 22 hunks, step 2 = 26 files / 36 hunks. Disjoint edits of one long line were merged token by token (both sides kept; list in each merge commit). Hand-resolved hunks and why:
| file | resolution | why |
|---|---|---|
| j17 AOUT.accuse fail | lc51-b chFailTxt() else LIVE spPiece Danh | one failed-accusation cost (act-card3) + LIVE's measured face piece |
| j30 tocao fail | LIVE spGot write kept; typed Danh dropped from the line | lc51-b rv r4-6: jacct «Tố hụt» line names the measured change (no double) |
| j78 accuse / trình fail | lc51-b chFailTxt + j78NoZero with LIVE spSeeSay | both fixes kept |
| jdfv dfData | lc51-b fields (src/line/proof/tag) + LIVE road | K-PLAQUE-NOTE kept |
| jfocus btnHTML | lc51-b ONE RENDER (faceOf keeps kem / tonX / road) | LIVE's Kèm-in-aria is inside faceOf/faceHTML now |
| jkstage plaque acts | lc51-b kitPlaqueOf + LIVE kem/road/ways/tonX in it | one reader, no lost field |
| jkpick lift | lc51-b ONE VERTICAL RULE + LIVE K-LIFT-TOP liftFrame first | LIVE fix (tall face never above the frame) kept; SIZE OK asked |
| jkring-item | toilette + titles rings removed (lc51-b kk-wheel7) | owner OD 29/11 ~20:12Z wheel ≤7: growing sets = list |
| j2 chest | «Cài đồ vào rương» item chain → one-tap «Vu oan nàng» (door P16) | law 2 fold (stack) |
| j92 wdframe | ONE «Minh oan» (auto-picks road) + LIVE wdLaw3 Thành/Hỏng row + «Nhận lỗi, xin khoan hồng» KEPT | law 1: NPCs take the confess road (E2-J92-PARITY); law 2 keep every feature (different goal) |
| j70 plot card | LIVE (tier ladder, EV-FACE fixes) + stack c.kh / c.j70x / c.o1 | one khắc = what the tap takes (D-CHAIN-5) |
| jbal2 BAL.charge | stack 3-pool table (OD L2934) | it already holds LIVE's kq «Khi quân giấu thai»; chC() maps a charge to its pool (tier stays readable) |
| jdf in-person act | stack dfNoHint / dfTon + LIVE actCSee Đức + kem/road/ways/tonX | both |
| jone tier door | LIVE E2-N1-RIVAL code + stack D-FOCUS-GM-6 member-line range | both |
| jts Làm lành / Biếu quà | LIVE F-LAW2-GIFT / F-LAW2-CHAIN folds; stack helpers tsLvOf / tsBest / tsXKem / tsRoadN re-added for its «Nhờ bề trên» fold | brief: reuse LIVE's fold pattern |
| jk2b, KIT.md K-HINT-ROAD | LIVE (stack's older copy dropped, duplicate doc line removed) | LIVE's guard is wider |
| index.html / sw.js | LIVE, rebuilt once | built files |

### Law 2 audit (NO MULTI-STEP CHAINS) of the stack's doors
| door | shape on this branch | verdict |
|---|---|---|
| Vu oan (P16, j2 chest, start70 frame, NPC mind) | one button → ONE level Nhẹ · Vừa · Nặng, one tap = result from the pool (cài đồ / thư mạo bút tích / mua người khai) | OK (evid-door #1/#2/#4) |
| Minh oan (PEND.vuoan, PEND.wdframe) | ONE «Minh oan» (game takes the best real road: trình chứng cứ / Cung Chính ti tra xét); wdframe also «Nhận lỗi» (other goal) | OK |
| Chứng cứ (P11) | L1 Giao dịch · nhẹ / Uy hiếp · vừa / Tố giác · nặng; Giao dịch → L2 Mua / Bán / Đổi | OK — owner approved this exact shape (OD 30/11 ~08:05Z (1), depth ≤2); not changed (law 16/17) |
| Đòi lại chứng cứ (old P15) | folded into Chứng cứ (Mua lại → Mua, Đổi chác → Đổi); «Sai người lấy trộm / đốt» = one button in the holder's own section (other matter: proof ON her) | OK |
| Bày mưu (j70 plot) | no «Bày mưu» card; one tap runs the frozen pick (plot or the act) | OK (d-chain plot / plottap) |
| Lời cảnh báo (threat card) | LIVE jev3 flat set Giữ mình · Xin Thái hậu che chở · Ra đòn trước; no plot chain | OK (evid-door #2 updated) |
| Làm lành / Biếu quà làm lành / Nhờ bề trên | LIVE F-LAW2 folds: Làm lành = one button + one tier level; Biếu quà = one tap (tsGiftOne); Nhờ bề trên = one tap (stack) | OK (f-law2-chain PASS, f-law2-gift PASS) |
Static scan (option taps whose go() opens another card, files this branch touches): LIVE 5 → branch 4 (jts −1); the 4 left = j8 night2 (Nặng «Thì thầm» picker, OD 30/11 ~13:50Z ruling (B)), jrash vlget (veil source card), jts tsmend (LIVE's one-tier level) — all one level.

### State pushed: review/d-chain-stack 1486ca10 (WIP — NOT RV READY)
Commits on LIVE d0edf060: d2a22dda6 (lc51-b merge) → 020a1bad1 (d-focus-gm-b merge) → test alignment commit → 1486ca10 (law-3 + plaque Tốn). index.html / sw.js in git = still LIVE's (build_site.sh rc 0 with the CDN on this box every time; the ONE committed rebuild comes when the code is final).
Extra code fixes (beyond conflicts): result-measure-scan FAIL 6 → 0 (jne neMornNote measured Danh; jdback dbTrom spGot lòng; jcharge chFailTxt = before-tap face, named FACE/SAMEALLOW rows); jdf `tonOwn` + jfocus faceOf keep a host-measured Tốn (D-FOCUS-GM-3/6) over lc51-b's at-rest Tốn.
Test alignments (stack tests written before LIVE's later folds; each says why in the file): evid-door #1/#2, d-chain warn/mend/panel, d-chain-plot-scan (flat tier kline), f-law2-gift (D) picks a living rival.

### Gates on the branch build (raw)
| gate | branch | LIVE d0edf060 | note |
|---|---|---|---|
| result-measure-scan.py | FAIL 0 | FAIL 0 | after the 6 fixes |
| result-measure probe seeds 1,2,3 ×120 | PASS (rc 0) | — | |
| dupfn (lc21 dupfn.py, file level) | 155 | 154 | +faceOf jfocus×jnhv, note/route/who jacct/jaccp — all inside IIFEs |
| global-names scan (runtime globals) | 10 twice · 3 CLASH | 10 twice · 3 CLASH | same list → 0 new global clash |
| evid-door Fold / iPad | ALL PASS / ALL PASS (40) | — | |
| evid-trade, dback, accuse-tier | ALL PASS | — | |
| d-chain.js | FAIL 2/36 = the two real-tap «Lời cảnh báo» cases | same harness cannot reach the card on LIVE either (tsWarnCard + showModal → #modal stays hidden on LIVE too, probe warnshot.js) | harness, not game |
| f-law2-chain / f-law2-gift (LIVE tests) | PASS / PASS | PASS / PASS | |
| d-focus-gm-lines | LINES PASS | — | |
| kit-hint-road | PASS | — | |
| kit-pick / kit-hand | ALL PASS / PASS | — | |
| kit-r4 | FAIL 2 (K2 kNwMk «Danh nàng −− và +») | FAIL 2 same | pre-existing |
| **kit-plaque-toncut** | **FAIL 8/8 — every lifted plaque face Tốn CUT** (Fold + iPad) | ALL PASS 8/8 | KIT REGRESSION from the union lc51-b KK93 act card × LIVE K-PLAQUE-TONCUT |
| **accuse-plaque** | FAIL 1: «none» lifted face not whole (rows 762–809 under box 762) | test not on LIVE | same family (face height) |
| **d-tier-range** | FAIL 2/24 (run BEFORE the tonOwn fix; rerun needed) | — | |
| **d-focus-gm-b** | FAIL 2/136 (Fold «Dò la» lifted rows not drawn) | — | likely the face family above |
| **d-focus-gm** | FAIL 43/134 (lifted Được/Mất, ✓ member, home-maid tier doors) | — | likely the face family above; rerun after the kit fix |
| **kk89b-wheel7** | FAIL 4 (755x1000 crowd plan: n 7 = cap 7 → «person», test wants > cap) | test not on LIVE | lc51-b wheel test vs LIVE crowd size — check harness |
| d-chain-plot-scan | SCAN FAIL 32 before the kline fix; rerun needed | — | |
NOT RUN yet: A/B LIVE vs branch, face-pace-3/4/5, tell-face, relshow-rt, role-parity, old-save, quickcheck ×3, Fold/iPad shots of changed doors, ev-talk-2 caller step.

### OPEN — needs FOREMAN E2 / E2-KIT-1 (law 9: kit lane)
1. Flip version decision (asked 05/12 ~11:45Z): b559d43b brings the 30/11 flip + two-box talk kit (MAIN 219 LOOK MOVE); LOOK-OK fix = kit-flip-move-r4 c2b6dcfa (34 commits on ceb21a16); latest card r11 d972805e (one-core G1 FAIL jktalk KIT_TALK).
2. KIT REGRESSION on the branch: lifted plaque face Tốn CUT (kit-plaque-toncut 8/8 FAIL, LIVE PASS) + accuse-plaque face not whole (+ probably d-focus-gm / d-focus-gm-b). Files: jkpick.js (lift: lc51-b ONE VERTICAL RULE + LIVE liftFrame — removing liftFrame does NOT fix accuse-plaque), jfocus.js (faceHTML rows: LIVE Kèm / Ra một trong + lc51-b Chứng cứ row), j79 / KIT_PLAQUE sizes. Needs the kit keeper (E2-KIT-1) — then «SIZE OK <sha>».
3. Size / frame hunks for SIZE OK (vs LIVE): jkpick +127, jkhand +135, jkstage +72, jkring +33, jkring-item −75 (rings removed, kk-wheel7), jfocus +90, jktalk +190 (new), jkitsel +15, j79 +11, jk3 +5, jksize 2, jkpcard 4, jopic 2, j63 9, KIT.md.

### HANDOVER (E2-DCHAIN-1 → successor; written at ctx ~40 %, START_CTX ~5 %)
Worktrees on this box (may be gone): /home/user/wt/dch (branch), /home/user/wt/live (LIVE d0edf060 built root), /home/user/wt/dchv (virtual base, delete), tools /home/user/wt/dch-tools (tokmerge.py token 3-way, res.py hunk resolver, tdiff.py, batch1.sh gate batch, pw/probe.js + warnshot.js). Servers: python http.server 8765 (branch) / 8766 (LIVE).
Next steps: (a) get the E2 ruling on item 1 and the kit fix of item 2; (b) merge ev-talk-2's own caller diff (5a885e20 jdlgs + dlgs-play + ev-talk-adapter, f4614be9, 0fb997fc, 37519e27) on top — its kit part is already in via lc51-b; (c) rerun batch1.sh (`batch1.sh /home/user/wt/dch 8765 br2`), then the not-run gates above, A/B ≤2 processes, quickcheck ×3 ALONE vs LIVE (commit the build first: quickcheck needs the sha's own build); (d) commit ONE rebuild, push, «RV READY review/d-chain-stack <sha>» to FOREMAN E2; the reviewer must also cover lc51-b (its B-RV-7 PASS was on an old base) and the hand-resolved table above.

## E2-DCHAIN-2 (session_01DgYSWkZVao1CA54FmeEt1Z, depth 3, START_CTX ~5 %)


## E2-DCHAIN-2 (session_01DgYSWkZVao1CA54FmeEt1Z, depth 3, START_CTX ~5 %, opus) — card r12 merged
PRIORITY #1 CHECK: WIP review/d-chain-stack 1486ca10 | LIVE d0edf060 | card r12 review/e2-kit-card-r12 e2571c2e (SIZE OK e2571c2e, RV-E2-90 reviewing) | claims: E2-DCHAIN-1 rolled → me.
- review/d-chain-stack **b38e9a18** = 1486ca10 + merge r12 e2571c2e. Kit merge base = **c19d41e5** (LB1-7-UNION = latest lc51-b commit contained in r11/r12, found with the GitHub compare API) instead of LIVE: 28 git hunks (10 files) → 7 line hunks after a token 3-way (tool /home/user/wt/dch-tools/tokmerge.py, one token per line through git merge-file).
| file | resolution | lc51-b hunk overridden by r12? |
|---|---|---|
| jkpick liftFrame | r12 body: tk (✓ half) counted in the frame floor and the .kpk-tall room (B-KIT-ROWS-14 r5) | YES (liftFrame body) |
| jkpick makeWay call | lc51-b ONE VERTICAL RULE kept (B-RV-6 FAIL 1 fix), now `liftFrame(P,n,hh,kc,k,gh,tk)` | no (kept) |
| jkstage plaque acts | lc51-b `kitPlaqueOf(b,i)` (one reader, carries kem/road/ways/tonX) over r12's inline reader | no (kept) |
| jktalk, jkitsel (kitTalk.room / track), jkhand, jkring, kit-hand.js | clean on the kit base = r12's changes on lc51-b's copy | YES (r12 newer flip/talk) |
| KIT.md | K-Q-RAW-ZERO: stack text (superset); §98.20b: stack text + r12 K-LIFT-TOP r5 paragraph | union |
| CHANGE.txt | stack lines; flip line → r12's newer wording; + r12 «Nhận lời» line | union |
| assemble.py | token union: 555 files, every file of LIVE / stack / r12 present, no duplicate | — |
| index.html / sw.js | LIVE (one rebuild at the end) | — |
- Checks: node --check all jk*.js + kit-hand.js OK; assemble.py parses; build_site.sh rc 0 on the pre-merge tip.
- **BLOCKED (permission STOP)**: starting a local `python3 -m http.server` to serve the built roots was refused 3× by the session's permission check («Undermining Oversight»). Every URL gate needs it. Told FOREMAN E2 (options: allow it / another seat runs URL gates / in-process gates only). No gate has run on b38e9a18.
- Tip sent to E2-KIT-2 for K-DCHAIN-FIX.


### E2-DCHAIN-2 — PATH (a): review/d-chain-stack-a (MAIN 226 ruling 13:55Z: no uncleared flip / two-box talk look; FOREMAN E2: (a) = THE d-chain unit, b38e9a18 parked as (b))
PRIORITY #1 CHECK: MAIN 226 13:55Z ruling (END of MAIN_STATUS) | LIVE e38698cd | review/e2-kit-dchain-fix-a fe8d2575 (E2-KIT-3, SIZE OK) | OD L2766 (✓ on the plaque bottom edge = owner canon 30/11 ~13:15Z), OD L2897 (tier face = range), KIT.md L1448 K-EVID-EXACT.
Commits on review/d-chain-stack-a: d7071119 (1486ca10 minus B's flip + talk kit) → 92551b26 + fe8d2575 (E2-KIT-3: kitActCore locked-way note; jkpick makeWay + ✓ bottom edge restored; K-FACE-INSIDE) → cb1ad837 (d-focus-gm game fix) → 3e678b3f (test align, K-EVID-EXACT) → 09bad09a (merge LIVE e38698cd, built-only conflict, fresh build).

**Option (a) numbers.** The flip + talk set = lb1-6 b4fcf19a → lb1-7 aec08de2 (kit-hand-flip d9052ccc + talk-log-r2 + talk-api-r2 + talk-at) + talk-log-z 394dd92e = 22 files +551/−139. Reverse-applied (git merge-file base aec08de2 → b4fcf19a, then token 3-way): 15 files clean, 9 conflicted → 4 left → hand-resolved. GAME (non-kit) callers that needed a change: **0** (only ev-talk-2's jdlgs callers call kitTalk; they are not in this stack and ride the (b) unit). At the tip: kitTalk / ktalk / KIT_TALK / kitTalkHolds / kitDialogue.log / kitHandFresh / kitHandSubOf / kitHandSubs / kstgTalkDeal / kstgTalkLines / kstgLight = 0 refs, 0 defs; jktalk.js out of assemble; flip/talk tests deleted (kit-card-sublink, kit-hand-flip-video, kit-talk-api, kit-talk-ring) or back to pre-flip checks. Dropped with the flip commit: CHANGE lines «Lá bài lựa chọn nay lật…» and «Nói chuyện với một người … «Thử lòng» nay gọi là «Dò la»» (FOREMAN E2: correct).

**My fault + family scan (law 11).** The reverse-apply deleted `function makeWay` (and the OD:L2766 ✓-bottom-edge code) in jkpick.js but left 2 calls → ReferenceError on every lift; E2-KIT-3 restored it (fe8d2575). Scan of every JS file the reverse-apply touched — definitions removed 1486ca10 → d7071119 and whether still called:
| file | removed defs | still called at d7071119 | at tip 09bad09a |
|---|---|---|---|
| jkpick.js | makeWay, k0 (local) | **makeWay 2 calls → ReferenceError** | makeWay defined again (6 refs, 1 def) |
| jkhand.js | kitHandFresh, kitHandSubOf, kitHandSubs (flip-only), k (local) | 0 | 0 |
| jkstage.js | kstgLight, kstgTalkDeal, kstgTalkLines (talk-only) | 0 | 0 |
| jkitsel.js | kitDialogue.log (talk-only) | 0 | 0 |
| jkring.js, jkitpage.js | none | — | — |
LIVE kit functions missing at the tip (jkhand / jkitsel / jkpick / jkring / jkstage / jkitpage): none. NEW GATE so it cannot hide again: dangling-call scan (/home/user/wt/dch-tools/dangling.py <root> <LIVE root> <pre-revert root>: every function name defined in any of the roots and still called must be defined at the root) — d7071119 → «DANGLING CALLS: makeWay» (exit 1), 09bad09a → none (exit 0); it is in my gate batch.

**d-focus-gm (41/147 FAIL, E2-KIT-3 log on fe8d2575) — diagnosis + fix:**
| family | cause | fix |
|---|---|---|
| P6 / P8 / P10 flat tier buttons: lifted Được / Mất = «picked member's own pieces» | LIVE E2-N1-RIVAL r3/r4 (RV-E2-13/19, OD L2897) gives a FLAT tier button its tier RANGE (kline, «ra một trong: …»); the stack's D-FOCUS-GM dfOneFace painted one picked member (o.mx) over it = dropped a LIVE fix | GAME jdf dfOneFace: `o.ftier` reads its kline like a tier door. Test: expectation = fx(o.kline); ✓ = a variant of that tier's pool (ONE.pool); khắc / Bạc taken inside the printed range |
| P5 «Dò la»: picks / ✓ runs «another member» | test seeded turn:buổi:id:door: — LIVE seedOf = turn:buổi:who:door:tier:logSeq | jone exports ONE.seedOf (the same rule); the test uses it |
| tier doors (xtri, Dò la tier card): plaque Tốn ≠ range | LIVE door face (jone RV-215 SERV-ROAD / MAIN 212) lists each tier «Nhẹ <việc>: 1 khắc, Bạc 20 · …» | test accepts that form when every tier of the card = its own piece, amount for amount (else the old range rule) |
| «Dò la» Được/Mất «chứng cứ +1 nếu tìm ra» | LIVE kit K-EVID-EXACT (KIT.md L1448, FOREMAN D 01/12, OD L2677 marks for STATS only, law 6c) keeps a proof count exact | FOREMAN E2 ruling option A: test exempts a piece the kit's own kitEvN names (no second rule; kit untouched) |
| «Nâng đỡ» (home maid) plaque does not lift on a real tap | not diagnosed (needs a URL run with GMDBG) | **open → reviewer** |
Not re-run after the fix (URL gate; local server refused for E2-KIT-3 too) → reviewer.

**A/B «what moved» (result-measure-ab, LIVE vs stack-a, seeds 1-3 × 120; traced variant prints the call site at the first diff):** all 3 differ, as expected for a logic unit. Seed 3: save differs from round 1 only in `S.wsee` = the 3-pool charge fold (BAL.charge pools, OD L2934, jcharge chFold); first log diff #589 covNpcTurn charges another NPC's Bạc. Seed 1: same card «Kỳ nguyệt sự», same pick «Giữ thẻ bài trên khay», the roll flips (LIVE fail Sủng −6 Danh −4, stack success): the RNG draw count drifts before it (4740 vs 4704 in 6 rounds) in the face-forcing pass (changed AOUT / face texts draw their random variants) — not a rule change of that act. Seed 2: log equal to #396, then month order npcMerit7 vs servTraitMonth after the save drift.

**Gates on 09bad09a (fresh build, LIVE = e38698cd):**
| gate | stack-a | LIVE e38698cd | note |
|---|---|---|---|
| result-measure-scan.py | FAIL 0 | — | |
| dangling-call scan (new) | none | — | d7071119 caught makeWay |
| result-measure probe seeds 1-3 ×120 | PASS (alone) | — | one FAIL 1 seen on b38e9a18 beside 2 other processes, rerun 0 → load flake |
| face-pace-3 / 4 / 5 | PASS / PASS / PASS | — | face-pace-5 needs root «.» (raw dev root hangs, no charset) |
| tell-face Fold / iPad | PASS / PASS | — | |
| relshow-rt | PASS | — | |
| role-parity | 1 FAIL (10 gaps: 8× P-ONLY label «Mệnh truyện: Buổi thỉnh an đầu tiên», N-ONLY drop, N-ONLY maid:beside) | **same 1 FAIL, same 10 gaps** | LIVE's, jss.js not touched by the stack |
| dupfn | 163 | 162 | +faceOf jfocus×jnhv, note/route/who in jacct/jaccp — inside IIFEs |
| global-names scan | 10 twice · 3 CLASH | 10 twice · 3 CLASH | no new clash |
| quickcheck ×3 alone (timeout 1500 s each) | **FAIL** — all 3 runs hit the timeout before the last hooks (96-noise-hygiene / 97-kit-size-guard never finished). 96-kit-std-scan FAIL 2/2: **X21** ipad pick:lifted `button.kbtn.khok.kpk-gob` «plaque ✓ not in the TOP-RIGHT corner» (✓ sits BELOW the lifted plaque, shot out/ks-dcha/kit-std/ipad-pick-lift.png); X18 fold result `button.kit-x` 1/2 (flaky). 90-button-crawl FAIL 1/3 («vacuous home: 0 home taps», flaky). Other hooks rc 0 ×3. | hook 96-kit-std-scan alone on LIVE e38698cd: **PASS** (total 0); on stack-a: FAIL X21 1 > baseline 0 → **a stack-a regression, kit** | X21 = kitPick plaque layout (stack-a kpk CSS has a new grid plaque body vs LIVE: 151 vs 124 kpk rules). Law 9: not mine → E2-KIT seat. |
| SIZE OK | **SIZE OK 09bad09a** (E2-KIT-3, static diff read; fe8d2575 kit files unchanged since its SIZE OK fe8d2575) | | |
**URL gates → reviewer** (local http.server refused by the permission check for me and for E2-KIT-3; not worked around): d-focus-gm (+ «Nâng đỡ» lift), d-focus-gm-b (138/138 on fe8d2575 by E2-KIT-3), d-tier-range, d-chain, d-chain-plot-scan, kit-plaque-toncut (8/8 on 4100eb47 by E2-KIT-2), accuse-plaque Fold + iPad («none» iPad face fit: K-FACE-INSIDE in fe8d2575, not re-run), kk89b-wheel7, evid-door / evid-trade / dback / accuse-tier, kit-pick / kit-hand / kit-stage, Fold 755x1000 + iPad 1180x820 0 pageerror + shots of every changed door, old-save beyond quickcheck's.
ev-talk-2 callers: NOT in (a) (they call kitTalk, which (a) removes) → they ride the (b) unit with card r12 (FOREMAN E2 agreed).

**STATE (E2-DCHAIN-2, 05/12):** NOT RV READY yet — one kit fault left: X21 kitPick lifted-plaque ✓ placement on iPad (stack-a only; LIVE clean). Needs an E2-KIT fix, then quickcheck again (with a longer timeout, ≥2400 s). Every other in-process gate PASS or equal to LIVE.

**HANDOVER (E2-DCHAIN-2, depth 3, START_CTX ~5 %):** tip review/d-chain-stack-a 09bad09a (built). Tools in /home/user/wt/dch-tools (not in git). Next: after the E2-KIT X21 fix lands on stack-a → rebuild → hook 96-kit-std-scan + quickcheck alone → RV READY with «URL gates → reviewer».

**UPDATE (E2-DCHAIN-2, 05/12 ~17:55Z):** stack-a fast-forwarded to E2-KIT-3 X21 fix e106d3ec (kit-std-scan.js + KIT.md only, no build change). Hook 96-kit-std-scan alone on e106d3ec: PASS (total 0, baseline 28). **RV READY review/d-chain-stack-a e106d3ec · SIZE OK 09bad09a (same build)**. URL gates → reviewer: hook 96 on the new X21, kit-pick ✓ tap/clip, and the list above. quickcheck timeout ≥2400 s.

### E2-DCHAIN-2 — RV-E2-91 FAULT 1 fix (role word printed twice)

Cause: act-card3 (in the stack since the D-ACCUSE-TIER re-stack d14d65c5, not on LIVE) made a stranger's name the role word (`k61Cap(k61MaskT(p))`) instead of «???». The flip callers still printed `rankName(p)+" "+nameOf(p)`, so a stranger showed «Đáp ứng Đáp ứng».
Fix (OD 29/11 ~19:34Z «a stranger's plate = her role word alone»):
- jflip.js: new `rnOf(p)`. A stranger shows the role word ONCE; a known person shows rank + name. Used at all 4 places that printed rank + name: deck label :123, result tn :219, fin :224, night result :285. `tagOf` passes rank "" for a stranger, so the plate shows the role word once.
- j61.js:206 (stage person card, same family): the rank line `k61Desc` («một vị Tần») is dropped when it only repeats the role word on the name line. A description that adds something (emp «một nam nhân áo vàng», th, eunuch…) stays.

Family scan (rank word + mask role word in one line). Static grep over dev/build/j*.js: templates `${rank…} ${nameOf|k61MaskT|k61Mask|kitName|menStageNm|j59title(…)}` and kitNameRank(rank, masked) calls. Other rank+name pairs print the raw `p.name`; they are never the masked role word, so they are not this family.

| site | before | after |
|---|---|---|
| jflip :123 deck label (title/aria) | «Đáp ứng Đáp ứng» | «Đáp ứng» |
| jflip :219 result «Tối nay: / Hoàng thượng lật thẻ» | doubled | once |
| jflip :224 fin «Đêm …: X» | doubled | once |
| jflip :285 night result | doubled | once |
| jflip tagOf (card plate) | rank «Đáp ứng» + name «Đáp ứng» (kit dedup) | role word once |
| j61 :206 stage person card | name «Tần» + rank «Một vị Tần» | name «Tần» only |
| jmen menStageNm (stage token getter) | role word alone (no rank before it) | unchanged, OK |
| j59 j59tagHTML | stranger = role word alone (j59only) | unchanged, OK |
| j61 :210/:213/:409 (pager, token tag, kname) | role word alone | unchanged, OK |

Runtime probe (scratch, file://, iPad; cfResHTML for every live rival × 3 outcomes): e106d3ec build: 7/7 strangers doubled. Fixed build: 0/8 doubled, 0 «???», 0 pageerror.

Fix commit: review/d-chain-stack-a **2dd5834c** (jflip.js + j61.js + rebuilt index.html/sw.js).

URL gates over file:// (no server, no wrapper; test code from stack-a), on 2dd5834c, compared with the pre-fix build e106d3ec and LIVE e38698cd:

| gate | 2dd5834c | e106d3ec | LIVE | verdict |
|---|---|---|---|---|
| hook 96 kit-std-scan | PASS 0 | — | PASS | OK |
| kit-pick Fold+iPad | PASS | — | — | OK (RV-E2-91 repro) |
| d-focus-gm-b | PASS 144/144 | | | OK |
| kit-plaque-toncut | PASS 8/8 | | | OK |
| accuse-plaque Fold+iPad, kk89b-wheel7, evid-door Fold+iPad, evid-trade, dback, accuse-tier Fold+iPad, kit-stage | PASS | | | OK |
| kit-hand | FAIL 1 (ipad c2a text unscrolled) | PASS | FAIL 1 (same) | LIVE's (flaky) |
| d-tier-range | FAIL 2/27 (lifted «Dò la» Tốn shows the per-tier list, test wants the nhẹ range) | FAIL 2/25 (same) | FAIL 2/23 (Tốn empty) | stack: test vs per-tier Tốn form (jone RV-215) — OPEN |
| d-focus-gm | FAIL 7/148 (✓ runs another member than the face on «Hãm hại · nhẹ»; plaque khắc missing; P9 Được/Mất) | FAIL 10–11/144 | cannot run (no stack features) | stack, not from this fix — OPEN |
| d-chain | FAIL 2/35 (Lời cảnh báo → Làm lành not in ≤2 taps) | FAIL 2/35 (same) | cannot run | stack — OPEN |
| d-chain-plot-scan | FAIL 16 (poison/rumor door plaque Được/Mất ≠ real outcome 8/64 each) | FAIL 26 | cannot run | stack — OPEN |

### E2-DCHAIN-2 — RV-E2-91 queue (FOREMAN E2 05/12 ~18:56Z): stack-a 63271483

| item | root cause | fix | gate |
|---|---|---|---|
| (1) d-focus-gm «Hãm hại · nhẹ»: ✓ ran another way than the face | jone seedOf run part = S.logSeq — any logged deed between face paint and tap (walk, day card, re-open) moved the seed | run part = per-door run count S.oneN (runM ++); law 2 kept: the next run of the door draws another way | ✓ runs the face member: 0 fails in 4 runs |
| (1) same | pick = list[h % n] — any OTHER member opening / closing (khắc, place) jumped the index; a re-hung plaque showed one way, ✓ ran another | rendezvous pick hrw(seed:id) (pick, pool, pref; jone :341 BU family too) | same |
| (1) plaque Tốn hid the price the ✓ takes | ONE.face (ways face) listed the door card's rows; on a ONE door the picked way need not be one of them | the picked way stands first with its own exact Tốn (law 3, MAIN 212) | own khắc / Tốn holds every amount: 0 fails |
| (1) test | expectation computed before sibling taps; per-way «<way>: a, b» pieces; NBSP in names; random «xưng danh» card closed the home view | expectation read at lift with ONE.seedOf/ONE.pick; split pieces; normalise; her room all known | d-focus-gm 144/144, 153/154, 150/151 (left: «Làm nhục · nhẹ: plaque lifts» flake, also seen before the change) |
| (2) d-chain-plot-scan 16 | the 8/64 rows matched the real outcome exactly; failed on «chứng cứ +1 nếu tìm ra» (proof count, K-EVID-EXACT, FOREMAN option A) + a copied 5-part seed | test: kitEvN exemption + ONE.seedOf | SCAN PASS (0/64, 0/52) |
| (3) d-chain «Làm lành» 2 taps | warn card = the level; «Làm lành» opened PEND.tsmend (a 2nd level) | jts tsOptMend runs in ONE tap the lightest working row of LIVE's tsmend fold, road named in the title (warn card + Nguy hiểm chung panel) | 33/33 and 35/35; tap Fold + iPad 2 taps |
| (3) test (iPad) | an all-one-tap card plays as in-scene plaques; the test tapped the hidden #modal button | test taps the topmost target (plaque) | PASS Fold + iPad |
| (4) d-tier-range | test wanted the range form; LIVE's per-tier form is canon (ruling) | test overwritten in place: per-tier accepted when every tier piece = its tier-card Tốn, never empty | 24/24 (one later run: harness found no multi-way «Dò la» candidate in that world, 21/22) |
| (4) family: empty door Tốn | — | scan (scratch, 3 worlds, every rival + home, face + plaque) | stack-a 209 faces / 320 plaques: empty 0, empty tier piece 0 · LIVE 263 / 378: 0 |

Full regression on 63271483 (in-process + file://, no server): rms-scan FAIL 0 · dangling 0 · result-measure PASS (seeds 1-3 ×120) · face-pace-3/4/5 PASS · tell-face Fold+iPad PASS · relshow-rt PASS · role-parity 1 FAIL = the same 10 gaps as LIVE · hook96 kit-std-scan 0 · kit-pick PASS · d-focus-gm-b 132/132 · kit-plaque-toncut 8/8 · evid-door F+I · evid-trade · dback · accuse-tier F+I · kit-stage · e2-n1-rival ALL PASS · d-chain 33/33 · plot-scan PASS · oldsave-r1 (LIVE dev/index.html save → stack-a) 16/16.
Flaky on both builds (re-run old 2dd5834c vs new 63271483, 2× each): accuse-plaque «lifted line has no Mất / Bại» (old 1/2, new 1/2) · kk89b-wheel7 group mode depends on the world crowd (old FAIL 4 1/2, new FAIL 4 1/3, + one harness TimeoutError) · kit-hand iPad c2a = LIVE's.

Quickcheck on 2c6f7830 (alone, 3300 s): core gates PASS («fails»:0, G1 KAC moved into BAL.tbl), every hook rc 0 (button-crawl, noise-hygiene with the j24 comment leak fixed, kit-std-scan, kit-size-guard); old save ok. **perf FAIL**: longTaskMaxMs median 7065 (7065 / 7857 / 4712) vs LIVE 3539; other medians fine (render 256/298, tab 389/472, buổi 1622/2897, tasks>200ms 40/59).

### Perf: named cause (E2-DCHAIN-2, 06/12 ~00:30Z)
- quickcheck on the pre-queue sha 2dd5834c: longTaskMaxMs median 3285 (4525 / 3251 / 3285) vs LIVE 3737 — PASS. So the quickcheck medians moved between runs, not with a code path.
- Scratch replica of the quickcheck perf scenario (ipadAir, 4× CPU, NEWLIFE / SETTLE / BUOI read verbatim from dev/tools/quickcheck.js; scratch files perf-prof.js / newlife-n.js, not in git): the worst task is ALWAYS the NEWLIFE task = `start()`.
- 8 lives per build, longest NEWLIFE task (start() calls in that one task):

| build | lives with >1 start() | that task | single-start lives |
|---|---|---|---|
| 2dd5834c | 1/8 | 7140 ms (2) | 4098–5182 |
| 2c6f7830 | 1/8 | 10644 ms (3) | 3562–5682 |
| LIVE e38698cd | 1/8 | 7579 ms (2) | 3303–5232 |

- Cause = `start()` costs ~3.5–5.2 s at 4× CPU on EVERY build (LIVE too); quickcheck's NEWLIFE re-calls start() in the same task when the rolled life is a cung nữ (cnv) → 2–3 starts = 7–10 s. Which runs hit it is luck; today's changes do not shift it (same 1/8 rate, same single-start range).
- Inside start(), self time (CPU profile, 3 lives per build, both builds alike): getBoundingClientRect ~0.5 s, getClientRects ~0.3–0.4 s, (program) ~0.5 s, window.kitView (index.html:256) ~0.15 s, kitOdFit1 ~0.12–0.15 s, k3RW / k3Shell ~0.1 s, closest / querySelectorAll / focus ~0.1 s each, bgScan ~0.07–0.1 s — layout reads interleaved with writes (forced reflow) during the first render.
- FOREMAN E2 c4 ruling: fix it in the game (no touching quickcheck's scenario): make start() cheap enough that a double start stays < 5000 ms (single start ≤ ~2.4 s at 4×), law 11 scan of the layout-read-in-loop pattern; then perf ×3 median < 5000 and ≤ LIVE + 15 %.

### HANDOVER (E2-DCHAIN-2 → successor; depth 3, START_CTX ~5 %, rolled at ~42 %)
- Unit: review/d-chain-stack-a **2c6f7830** (pushed). Worktree /home/user/wt/dcha (built). LIVE e38698cd built at /home/user/wt/live; pre-queue build index at /home/user/wt/out/old2/index.html.
- Done: RV-E2-91 fault 1 (stranger role word once) + the 4 queue items + quickcheck G1 / text-leak fixes; full regression table above; oldsave-r1 16/16.
- OPEN (blocks RV READY): perf — start() layout reads (see above). Start from the CPU profile: run `node dev/handover/reports/d-chain-tools/perf-prof.js <abs path to built index.html> 3` FROM the stack-a worktree root (it reads ./dev/tools/quickcheck.js's own driver; newlife-n.js = the start()-count variant; door-ton-scan.js = the door Tốn family scan) and find the callers of getBoundingClientRect / getClientRects in kitView / kitOdFit1 / k3RW / k3Shell / bgScan during the first render; batch reads before writes or defer the fit pass past start (requestAnimationFrame) — kit parts → E2-KIT seat (law 9), game parts yourself.
- Then: rebuild, commit, quickcheck alone (timeout ≥3300 s) → perf median < 5000 and ≤ LIVE+15 %; RV READY to FOREMAN E2 with the command list (every gate in this report runs over file:// or in-process: none needs http.server; give MAIN 226 the same commands with LIVE twins = the same command on /home/user/wt/live/index.html), then tell RV-E2-91 (session_01DgYSWmqGe6XtorCr5t2ccC).
- Known flakes (both builds): accuse-plaque «lifted line has no Mất / Bại» 1/2; kk89b-wheel7 group mode needs a crowd world; d-focus-gm «Làm nhục · nhẹ: plaque lifts» ~1/150; d-tier-range needs a multi-way «Dò la» world; kit-hand iPad c2a = LIVE's.
- Tools (not in git): /home/user/wt/dch-tools (g-full.sh full regression, g-file.sh, dangling.py, tokmerge.py).

### E2-DCHAIN-3 (session_01DgYSWmVzXnq84LEgJXoMWp, depth 5, START_CTX ~4 %) — RV READY review/d-chain-stack-a 2c6f7830
PRIORITY #1 CHECK: FOREMAN_E_STATUS 05/12 20:58Z–06/12 00:36Z d-chain lines | main e38698cd (LIVE) | review/d-chain-stack-a 2c6f7830 | claims: E2-DCHAIN-2 (stopped, handed over).
FOREMAN E2 ruling 06/12 ~00:36Z (supersedes 23:45Z «fix even if older» for this unit): the quickcheck perf red is pre-existing LIVE debt (start() 3.5–5.2 s at 4× CPU on every build; NEWLIFE re-calls start() in the same task on a cung-nữ life); NOT fixed in this unit — the foreman opens a separate perf ticket (start() layout read/write thrash; kitView / kitOdFit1 / k3* → kit keeper).

**Perf attribution (reused from E2-DCHAIN-2, allowed by the ruling; scratch replica of quickcheck's perf scenario, ipadAir, 4× CPU, 8 lives per build, tool dev/handover/reports/d-chain-tools/newlife-n.js):**

| build | lives with >1 start() in the NEWLIFE task | that task | single-start lives | quickcheck longTaskMaxMs median |
|---|---|---|---|---|
| LIVE e38698cd | 1/8 | 7579 ms (2 starts) | 3303–5232 ms | 3539 / 3737 (two runs) |
| 2dd5834c (pre-queue) | 1/8 | 7140 ms (2) | 4098–5182 ms | 3285 (4525 / 3251 / 3285) PASS |
| 2c6f7830 (RV READY) | 1/8 | 10644 ms (3) | 3562–5682 ms | 7065 (7065 / 7857 / 4712) |

Reading: same double-start rate (1/8) and same single-start range on all three builds; the worst task is always NEWLIFE = start(); which quickcheck run hits a cung-nữ life is luck (2dd5834c passed, 2c6f7830 failed with the same start()). Not a stack-a regression.

**Gate commands (all file:// or in-process; no http.server). Setup:** `S=<stack-a worktree at 2c6f7830, built>; L=<LIVE worktree at e38698cd, built>; G=$S/index.html`. Run every test FROM $S (test code from stack-a). LIVE twin = the same command with `$L/index.html` (`file://$L/index.html`) in place of $G; stack-only tests (d-focus-gm*, d-chain*, d-tier-range) cannot run on LIVE (no stack features).
1. `cd $S && bash dev/tools/quickcheck.sh 2c6f7830` (alone, timeout ≥3300 s; perf = see table above) · `bash dev/tools/coregates.sh`
2. `REPORT_ONLY=1 node dev/test/kit-std-scan.js $G /tmp/ks` (hook 96; expect total 0)
3. `node dev/test/kit-pick.js file://$G /tmp/kp 755x1000,1180x820`
4. `node dev/test/d-focus-gm.js file://$G` · `node dev/test/d-focus-gm-b.js file://$G` · `node dev/test/kit-plaque-toncut.js file://$G`
5. `node dev/test/d-chain.js file://$G` · `node dev/test/d-chain-plot-scan.js file://$G` · `node dev/test/d-tier-range.js file://$G`
6. `node dev/test/accuse-plaque.js file://$G 755 1000` + `… 1180 820` · `node dev/test/accuse-tier.js file://$G 755 1000` + `… 1180 820` · `node dev/test/evid-door.js file://$G 755 1000` + `… 1180 820` · `node dev/test/evid-trade.test.js $G` · `node dev/test/dback.js file://$G`
7. `node dev/test/kk89b-wheel7.js file://$G /tmp/kk 755x1000,1180x820` · `node dev/test/kit-stage.js $G /tmp/kst` · `node dev/test/kit-hand.js $G /tmp/kh`
8. `node dev/test/result-measure.js $S 1,2,3 120` · `node dev/test/face-pace-3.js $S` (+ face-pace-4, face-pace-5) · `node dev/test/tell-face.js index.html` + `VP=ipad …` (its own in-process node server) · `node dev/test/relshow-rt.js $G` · `node dev/test/role-parity.test.js $G` · `node dev/test/e2-n1-rival.js $G`
9. Old save: `node dev/test/oldsave-r1.js /tmp/os` (LIVE save → stack-a).
Expected (E2-DCHAIN-2 regression on 63271483 + quickcheck on 2c6f7830; 2c6f7830 only adds the jfocus KAC → BAL.tbl move and the j24 comment-leak fix): all PASS; role-parity 1 FAIL = the same 10 gaps as LIVE; known flakes on both builds: accuse-plaque «lifted line has no Mất / Bại» ~1/2, kk89b-wheel7 group mode needs a crowd world, d-focus-gm «Làm nhục · nhẹ: plaque lifts» ~1/150, d-tier-range needs a multi-way «Dò la» world, kit-hand iPad c2a = LIVE's. Scratch-only scans (rms-scan, dangling.py, door-ton-scan.js) were worker-side, not gates.

### E2-DCHAIN-3 — FIX ROUND r2 (FOREMAN E2 c6 06/12 ~05:53Z, LE-6 notes 1 + 2) — RV READY review/d-chain-stack-a-r2 774d74cb
PRIORITY #1 CHECK: d-chain-stack-rv.md ## LE-6 RESTACK (review/le6-d-chain-stack-a 60bac7b1 = 2c6f7830 on LIVE e0932001) | main LIVE e0932001 | review/d-chain-stack-a-r2 (new, from 60bac7b1) | claims E2-DCHAIN-3.
KIT CHECK: reuses kitPick plaques (jkpick kitPlaqueBreak / .kpk-brk / fitNames box-spill grow / drop), jfocus subHTML kac rows (.kac-r1, .kac-main/.kac-full pattern), faceHTML .krv / kit .knw join (j19 kNwMk), kit odds range .kfoc-odr. No new part, no private CSS.
Commits: b13f594f (fix + harness) · 774d74cb (tier list kept whole, harness sway/toast, KIT.md). Files: dev/build/jkpick.js, dev/build/jfocus.js, dev/test/d-focus-gm.js, dev/kit/KIT.md, index.html + sw.js (build_site.sh rc 0).

**(1) Tốn line cut on the plaque below the lifted one = STACK-ONLY (not a kit family on LIVE).** LIVE twin e0932001 (same scan, every visible plaque, any text line past its own plaque box, real taps on 3 plaques per tab, every tab, Fold + iPad): 0/42 states, 0/24 with a forced long Tốn — LIVE has no `.kac-r1` nowrap rest row and no way-by-way Tốn. Cause on stack: act-card3's rest row `.kac-r1>span{nowrap}` + ONE doors list Tốn WAY BY WAY («Ép nộp của: 2 khắc, Đức 2 (chưa làm được: …) · Giật y phục: …») → one piece wider than the row. Fix in the kit parts (law 9/11):
- (a) jfocus subHTML: a way-by-way Tốn shows AT REST only its first way (= the way the ✓ runs, RV-E2-91 queue 1); the other ways are `.kac-lift` chips (hidden at rest like `.kac-main/.kac-full`, shown when lifted; the lifted face lists every way). A TIER list «Nhẹ …: · Vừa …:» stays whole (LIVE canon RV-215 / D-FOCUS-GM-4) and wraps.
- (b) jkpick: `fitNames` runs `kitPlaqueBreak` on every rest plaque (also inside its grow rebuild) and `drop()` re-runs it; `kitPlaqueBreak` measures a rest plaque against its row box; the `.kpk-brk` rule covers every plaque.
- (c) same family found by the scan, fixed: lifted odds RANGE «Mong manh đến Có cơ» ran 39–87 px past (`.kfoc-odr` now wraps between meters); a lifted face `.knw` join 18 px past on Fold («nàng ta bị quở: Đức −−» in a 90 px column, new `kitKnwBreak`).
Law-11 scan (dev/handover/reports/d-chain-tools/plq-below.js `<abs index.html> <N> <long 0|1>`):

| build | states | text past its plaque | forced long Tốn |
|---|---|---|---|
| LIVE e0932001 | 42 | 0 | 0/24 |
| 60bac7b1 (before) | 39 / 74 | 10 / 30 | 13/22 |
| r2 774d74cb | 74 / 77 | 0 / 0 | 0/40 |

Rest plaque heights back to the stack's normal (115–125 px; a long first-way note grows its band a little, never below the stage). Shots (file://): shots/d-chain-stack-a/{Fold,iPad}-before-60bac7b1.png (Tốn runs off the right edge) → {Fold,iPad}-after-r2.png (whole, wrapped; iPad shot also shows a closed plaque's kit «why» pop-up, normal).

**(2) «Làm nhục» «plaque lifts on a real tap» = HARNESS, on BOTH builds (not a dead tap).** Forced repro (d-chain-tools/lamnhuc.js, real page.mouse taps + elementFromPoint, ×20 worlds, Fold + iPad): LIVE 3/68 missed, stack 6/56 missed — every miss: the board's drop-in animation still running, the point landed on the NEIGHBOUR plaque («Nhờ giúp đỡ», which lifted = the plaque under the finger lifts). Settled taps (lamnhuc-settled.js): LIVE 58/58, stack 66/66. In d-focus-gm two more harness causes showed: the plaques' cord sway (kpk-sw, infinite) never «settles», and the previous ✓'s RESULT TOAST (.rtoast.karesult, same on LIVE) lies over the lower plaques on Fold (y≈816). d-focus-gm now: waits for finite animations only, taps the toast away first (as a player would), proves the point with elementFromPoint before the click.

Gates on r2 (file:// / in-process; LIVE twin = same command on e0932001):
- d-focus-gm last 4 runs ALL PASS 150/150 · 148/148 · 147/147 · 155/155 (earlier r2 runs before the toast step: 3 PASS + toast 4 + home-maid 3/3). d-focus-gm-b 132/132 · d-chain 33/33 · kit-pick Fold + iPad ALL PASS · kit-kscn-leak ALL PASS · kit-plaque-toncut 8/8 · hook 96 kit-std-scan PASS · d-tier-range 52/52 · d-chain-plot-scan PASS · kit-stage PASS · OLD SAVE (LIVE e0932001 saves): oldsave-r1, f-save-shape, f-origin-null rc 0.
- KNOWN, pre-existing (also on 60bac7b1, 1 of 3 runs): home maid «Nâng đỡ / Xử trí / Dò la tin tức»: «plaque drawn: no cur» — the maid's focus view is closed by a popped card (Q1) between plaques; not from this round → FOR FOREMAN (harness re-open or a game card closing the view).
URL GATES → MAIN 226: `bash dev/tools/quickcheck.sh 774d74cb` alone (≥3300 s), LIVE twin e0932001, perf by the 8-life distribution.

### E2-DCHAIN-3 — r3 (RV-E2-91 FAIL F1 on 774d74cb; FOREMAN E2 c7/c8) — review/d-chain-stack-a-r2 bf1a4542
PRIORITY #1 CHECK: d-chain-stack-rv.md § DELTA REVIEW r2 (ccd8e60b) | LIVE e0932001 | review/d-chain-stack-a-r2 | claims E2-DCHAIN-3.
- F1 fix (law 3): jone.js ONE.face — the picked way (d.pn) moves to row 0 also when the door card already lists it (`const j=W.findIndex(w=>w.nm===pl(d.pn));if(j>0)W.unshift(W.splice(j,1)[0])`). Law 11: ONE.face is the only ONE-door ways builder (grep d.pn / ways face: jone.js only); every plaque host reads it.
- Discriminating test (permanent, d-focus-gm): before the tap, the rest plaque's visible `.kac-r1` way Tốn («<way>: …», tier lists and tier/flat entries excluded) must name the way the ✓ runs (x.mn). On 774d74cb: FAIL 8/174 (Lấy của · nhẹ → «Ép nộp của» vs «Giật y phục»; Dò la → «Thử lòng»). On r3: 17–18 REST checks per run, 0 real mismatches (the 3 «Hại hoàng tự · nhẹ» hits were the check reading «Bại bị bắt:» from row 2 — check now reads .kac-r1 only).
- r3 gates (before the REST-check narrowing): d-focus-gm-b 138/138 · plaque-overflow scan 0/76 · kit-pick F+I · kit-plaque-toncut 8/8 · d-chain 36/36 · d-tier-range 34/34 · d-chain-plot-scan PASS · hook 96 kit-std-scan PASS. d-focus-gm ×2 with the narrowed check: see the RV READY message.
- Maid «plaque drawn: no cur» probe (d-chain-tools/maid-probe.js: open the home maid's focus 10× per device, every tab, 900 ms each): r3 0/20 closed, LIVE e0932001 0/20 closed → NOT reproducible in isolation on either build; it only appears late in a long d-focus-gm run (a day card / «xưng danh» queued by the many actions before). Same rate on 60bac7b1 (pre-r2). → FOREMAN: harness ticket (d-focus-gm re-open on a closed maid view), not a stack fault.
**HANDOVER (E2-DCHAIN-3 → successor; depth 5, START_CTX ~4 %, at ~44 %):** unit = review/d-chain-stack-a-r2 bf1a4542 (pushed, built). Worktrees: /home/user/wt/dcha (r3), /home/user/wt/live (LIVE e0932001), /home/user/wt/ho (handover sparse). Scratch tools copied to dev/handover/reports/d-chain-tools/ (plq-below.js overflow scan, lamnhuc*.js real-tap repro, maid-probe.js). Next: if the last 2 d-focus-gm runs are clean → RV READY bf1a4542 to FOREMAN E2 (a fresh reviewer re-reviews F1 with the REST check over every ONE door, F+I ×2); URL gates → MAIN 226 (quickcheck.sh bf1a4542 alone ≥3300 s, LIVE twin e0932001). Known flakes: d-focus-gm home-maid no-cur ~1/3 runs (both builds), kit-hand iPad c2a = LIVE.
