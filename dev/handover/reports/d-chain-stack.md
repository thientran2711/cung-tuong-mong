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
