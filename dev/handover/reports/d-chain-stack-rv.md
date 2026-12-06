
## RV-E2-91 (session_01DgYSWmqGe6XtorCr5t2ccC, depth 3, START_CTX ~3 %, opus) — review/d-chain-stack-a e106d3ec vs LIVE e38698cd — PARTIAL (non-URL)
PRIORITY #1 CHECK: MAIN 226 11:15Z (D-CHAIN → E2) + 13:55Z path (a) | law 2 NO MULTI-STEP CHAINS (owner 30/11 ~08:05Z) | OD:L2766 ✓ plaque bottom edge | KIT.md L1448 K-EVID-EXACT | OD:L2897 flat tier range | OD:L2934 3 pools | main LIVE e38698cd | review/d-chain-stack-a e106d3ec (FF of LIVE ✓ ancestor) SIZE OK 09bad09a | claims: author E2-DCHAIN-2 only.
KIT CHECK: reuses kitFaceOf / kitActCore / kaRows / kitPick plaque / kitNotice / kitName (k61MaskT) — no new kit part reviewed as private.

**PERMISSION STOP:** `python3 -m http.server 8765` for the stack-a root refused 2× by the auto-mode check («Undermining Oversight»), not worked around (FOREMAN E2 18:00Z: do every non-URL part, post PARTIAL). quickcheck (starts its own server) not run either.

### Build
build_site.sh rc 0 on both roots; stack-a fresh build = committed index.html except the build line (CTM_BI) → «own build» OK.

### (1) Diff vs LIVE (113 files, +4938/−910; dev/build −318 lines read)
| check | result |
|---|---|
| every removed dev/build line vs LIVE that carries spGot / affGot / SPMK / N22 / RV-215 / SERV-ROAD / N1-RIVAL / kline / spSeeSay / wdLaw3 / F-LAW2 | 5 lines, each re-present in changed form: j30 tocao (token-merged, same text), j78 accuse/trinhhh (lc51-b chFailTxt + j78NoZero + LIVE spSeeSay kept), j92 road 2 → ONE «Minh oan» (+ «Nhận lỗi» kept, law 1). No LIVE fix lost. |
| jone | only `RL` replaced by the member-line range (D-FOCUS-GM-6); E2-N1-RIVAL / RV-215 code untouched; ONE.seedOf = export of the same rule |
| jdf | dfOneFace o.ftier reads its kline (OD L2897 range, LIVE r3/r4 kept); LIVE kem/road/ways/tonX kept |
| j92 | LIVE «Trình chứng cứ minh oan» push gone from the comment line (checked: 3 O.push = Minh oan + Nhận lỗi + 1 other card) → law 2 fold OK |
| flip / two-box talk kit OUT | jktalk.js absent; kitTalk / KIT_TALK / kitHandFresh / kitHandSub* / kstgTalkDeal / kstgTalkLines / kstgLight / K-CARD-SUBLINK: 0 in index.html, dev/build, dev/test, KIT.md. kstgTalk{Ask,Next,On,Place,Show,Wants} = LIVE's own, same counts. Only KIT_REQUESTS.md history rows name them (docs). |
| dangling-definition scan (every function defined in LIVE or pre-revert 1486ca10, called at tip but not defined) | 0 real (2 regex hits «onLine» / «verb» = navigator.onLine / a comment) |
| global-names scan | 10 twice · 3 CLASH = LIVE (no new clash) |
| dupfn (top-level `function` dup across j*.js) | LIVE 192 → 194: +faceOf (jfocus × jnhv), +lineOf (jacct × jdoor) — both inside IIFEs (global-names equal) → OK |
| result-measure-scan.py | FAIL 0 |
| KIT_REQUESTS.md L702 run-on row | same on LIVE (pre-existing) |

### (2) Laws by code
law 2: Vu oan (P16 one level Nhẹ·Vừa·Nặng, old frame/plant/giahoa roads + start70 routed to it), Minh oan (one button, game picks road), j70 «Vu oan nàng trước» → P16 = one level. Chứng cứ L1 → Giao dịch L2 = the depth-2 shape cited as owner-approved OD 30/11 ~08:05Z (1) (not re-ruled, law 17). Only new go() that opens a card in the diff = that j70 row. OK. law 3: scan FAIL 0, probe PASS (below). law 6a: Minh oan / Vu oan roll and can fail (guilty(false), voDo). law 7: no % in new game text (CSS only). law 4: no typed numbers seen in new lines (BAL.eff.* everywhere read).

### (4) In-process gates (re-run once)
| gate | stack-a | LIVE | note |
|---|---|---|---|
| result-measure probe 1-3 ×120 | FAIL 1 (seed 1, jhguest «giữ … lại dùng bữa» loyal) beside A/B; **seed 1 alone: PASS 0/195** | — | load flake, as the author saw; jhguest not touched |
| A/B LIVE vs stack-a 1-3 ×120 | differ ×3: first diff #3 (Kỳ nguyệt roll: LIVE apply Sủng −6 Danh −4, stack {}), #396, #589 (ap 1 vs ap 4 Bạc −10) | | = the author's «what moved» table (indices and calls match) |
| kit-stage (in-process) | PASS | — | |
| kit-hand (in-process) | FAIL 1 «ipad c2a text unscrolled» | **same FAIL 1** | LIVE-equal |
| kit-pick (file://, its documented mode) Fold + iPad | ALL PASS | iPad ALL PASS | ✓ tap / clip not checked by this test |
| evid-trade.test (file://) | ALL PASS | — | |

### FAULTS
1. **jflip.js:90 (law 3 / VANPHONG wording, law 11 family) — stranger title printed twice.** act-card3 changed `nameOf(p)` from «???» to the role word `k61Cap(k61MaskT(p))`, but every caller prints `rankName(p) + " " + nameOf(p)`: jflip.js:123 (card label), :219 (`tn`), :224 (`fin` «Đêm mồng N: …»), :285 (night result), and tagOf :91. Repro: kit-pick.js file://…/index.html 1180x820 → shot «pick-lift»: notice title **«Đêm mồng 2: Đáp ứng Đáp ứng»**; LIVE same scene «Đêm mồng 2: Quý phi ???». Shots: dev/handover/reports/shots/d-chain-stack-a/ipad-flip-title-stack-a.png / ipad-flip-title-live.png. Fix (author / kit): stranger = role word ONCE (drop the rank or the name for an unknown), and scan every `rankName(…)…nameOf(…)` / `rank + k61MaskT` pair (jmen menStageNm callers, kitName, j59) — before/after table.

### URL GATES NOT RUN (permission stop)
hook 96 kit-std-scan (new X21) · kit-pick ✓ tappable / not clipped / not under another plaque (OD:L2766) · d-focus-gm (+ «Nâng đỡ» lift, OPEN) · d-focus-gm-b · d-tier-range · d-chain · d-chain-plot-scan · kit-plaque-toncut · accuse-plaque Fold+iPad none/one/full · kk89b-wheel7 · evid-door · dback · accuse-tier · quickcheck alone ≥2400 s vs LIVE · old-save (LIVE saves resume 3 buổi) · role-parity · Fold 755x1000 + iPad 1180x820 0 pageerror + shots of every changed door/plaque.

**VERDICT: RV-E2-91 PARTIAL FAIL review/d-chain-stack-a e106d3ec (non-URL)** — fault 1; everything else non-URL PASS or LIVE-equal; URL gates above not run.

## RV-E2-91 — RE-REVIEW review/d-chain-stack-a 2c6f7830 (06/12 ~02:25Z; RV READY from E2-DCHAIN-3 session_01DgYSWmVzXnq84LEgJXoMWp)
PRIORITY #1 CHECK: MAIN 226 11:15Z + 13:55Z path (a) | law 2 (owner 30/11 ~08:05Z) + CA-D1 (FOREMAN_D_STATUS:884, «Vừa Làm lành (auto-pick)») | OD:L2766 | K-EVID-EXACT | OD:L2897 | main LIVE e38698cd | review/d-chain-stack-a 2c6f7830 (descendant of e38698cd ✓) | claims: author E2-DCHAIN-2 → E2-DCHAIN-3 only.
KIT CHECK: reuses kitPick plaque + ✓ (OD:L2766), kitFaceOf / ONE.face ways face, kaRows, k61MaskT role word; no new private part.
Build: build_site.sh rc 0; fresh build = committed index.html except the build line.

### Delta e106d3ec → 2c6f7830 (10 files) read
| item | check | verdict |
|---|---|---|
| F1 (2dd5834c) jflip `rnOf` at :123 / :219 / :224 / :285 + tagOf rank "" for a stranger; j61 stage card drops a rank line that only repeats the role word | code read; no `rankName(…) … nameOf(…)` pair left in jflip | FIXED |
| jone seed q = S.oneN[door] (runM ++) instead of S.logSeq; `hrw` rendezvous pick (pick, pool, BU) | new save field read only in jone, `S.oneN||{}` default → old saves safe (oldsave-r1 16/16); law 2 «differently each run» kept (q moves per run) | OK |
| jone ONE.face: the picked way stands first with its own exact Tốn (law 3, MAIN 212) | | OK |
| jts tsOptMend: «Làm lành» = ONE tap, lightest working row of LIVE's tsmend fold, road named in the title | basis CA-D1 (Foreman D 30/11: Lời cảnh báo flat set, «Vừa Làm lành (auto-pick)»); LIVE f-law2-chain / f-law2-gift PASS on stack-a and LIVE | OK (note N2) |
| jfocus KAC → BAL.tbl (G1 one-core) · j24 comment moved inside `${}` (card text leak) | | OK |
| tests overwritten in place (d-focus-gm, d-tier-range, d-chain, plot-scan) | reasons in the author's table; d-tier-range accepts LIVE's per-tier form only when every tier piece = its tier-card Tốn | OK |

### Gates (all file:// or in-process, test code from stack-a; L = same command on LIVE e38698cd)
| gate | stack-a 2c6f7830 | LIVE twin | verdict |
|---|---|---|---|
| hook 96 kit-std-scan (REPORT_ONLY) | PASS (every rule 0) | FAIL 1 = new X21 (✓ not on the bottom edge: LIVE has no OD:L2766 placement) | OK |
| kit-pick Fold + iPad | ALL PASS / ALL PASS (shots looked at: ✓ centred on the lifted plaque bottom edge, not clipped, not under a plaque) | FAIL = the same new ✓ check | OK |
| d-focus-gm | ALL PASS 151/151 | stack-only | OK |
| d-focus-gm-b | ALL PASS 138/138 | stack-only | OK |
| kit-plaque-toncut | ALL PASS 8/8 | — | OK |
| d-chain | ALL PASS 36/36 | stack-only | OK |
| d-chain-plot-scan | SCAN PASS | stack-only | OK |
| d-tier-range | ALL PASS 26/26 | stack-only | OK |
| accuse-plaque Fold / iPad | Fold FAIL 2 «lifted line has no Mất / Bại» (line/face null: a random story line «Có người đang âm thầm nhìn ta…» covered the scene → nothing lifted, harness) → re-run PASS · iPad PASS | stack-only | flake, OK |
| accuse-tier Fold / iPad | ALL PASS / ALL PASS | — | OK |
| evid-door Fold / iPad | ALL PASS / ALL PASS | — | OK |
| evid-trade · dback | ALL PASS · ALL PASS | — | OK |
| kk89b-wheel7 | FAIL 4 iPad (seeded 20, ring n 6 → «person») → re-run PASS | LIVE cannot run (kitWheelMax not defined = stack feature) | flake (crowd world), OK |
| kit-stage | PASS | — | OK |
| kit-hand | FAIL 1 «ipad c2a text unscrolled» | same FAIL 1 (05/12 run) | LIVE-equal |
| relshow-rt · e2-n1-rival | PASS · ALL PASS | — | OK |
| role-parity | 1 FAIL | 1 FAIL, identical gap list (diff empty) | LIVE-equal |
| f-law2-chain · f-law2-gift (LIVE's law-2 folds) | PASS · PASS | PASS · PASS | OK |
| face-pace-3 / 4 / 5 | PASS / PASS / PASS | — | OK |
| tell-face Fold / iPad | PASS / PASS | — | OK |
| result-measure-scan | FAIL 0 | — | OK |
| result-measure probe 1-3 ×120 | batch: seeds 2,3 0 mismatch, seed 1 1/215; seed 1 alone: 1/227, then 0/131 | LIVE seed 1 alone: 1/120 (another line: «bùa ngải … Sủng −10» landed 0) | probe not deterministic on BOTH builds (note N1) |
| old save oldsave-r1 (LIVE dev/index.html → stack-a, Fold + iPad + iPad Pro) | 16/16, 0 pageerror | — | OK |
| perf, FOREMAN E2 ruling (8 lives, newlife-n.js, ipadAir 4× CPU, file://) | single-start 4948–6302 ms; 1/8 double start (7641 ms) | single-start 4715–6279 ms; 0/8 double this run (author: 1/8) | same distribution → not a regression (K-PERF-START parked) |

### NOT RUN — needs a server (coregates.sh:48 starts `python3 -m http.server`; refused to me 2× on 05/12) → FOR MAIN 226
`S=<stack-a worktree at 2c6f7830, built>; L=<LIVE worktree at e38698cd, built>`
1. `cd $S && bash dev/tools/quickcheck.sh 2c6f7830` — alone, timeout ≥3300 s (includes coregates G1–G3, hooks 90 / 96 / 97, old save, perf). LIVE twin: `cd $L && bash dev/tools/quickcheck.sh e38698cd`. Judge perf by the 8-life distribution (table above), not one median (FOREMAN E2 ruling 06/12 ~00:36Z).
2. `cd $S && bash dev/tools/coregates.sh` (if run apart from quickcheck). LIVE twin: same in $L.
(Author's own quickcheck on 2c6f7830: core gates «fails»:0, every hook rc 0, old save ok; perf red = start() LIVE debt.)

### NOTES (no fault of this unit)
- N1 result-measure probe: seed 1 gives a different piece count each solo run (195 / 215 / 227 / 131) and a stray 1-mismatch on BOTH builds (stack-a: an NPC «… oán +10, thiện cảm −10» loyal piece; LIVE: «ngươi mang tội dùng bùa ngải … Sủng −10» landed 0) → harness non-determinism + possible LIVE law-3 lines; suggest a separate ticket.
- N2 «Làm lành» one tap takes the LIGHTEST working road (CA-D1 auto-pick); L2897 says the game auto-picks the BEST for her — foreman to confirm «lightest that works» = best here (the heavier «Biếu quà» stays reachable as its own option tsOptGifts).
- N3 kit-std-scan X21 and kit-pick's ✓ check are red on LIVE until this unit lands (they encode OD:L2766, which only stack-a implements).
Shots: dev/handover/reports/shots/d-chain-stack-a/fold-pick-lift-2c6f7830.png, ipad-pick-lift-2c6f7830.png.

**VERDICT: RV-E2-91 PASS review/d-chain-stack-a 2c6f7830 (every file:// / in-process gate; F1 fixed; flakes re-run PASS; LIVE-equal reds only) — quickcheck + coregates pending MAIN 226 (server).** Not «LAND READY» until MAIN's quickcheck run is in.

## LE-6 (lander, FOREMAN E2 c5 session_01DgYSWnQkHMG7bTfFM4XgT2) — 06/12 ~03:20Z
PRIORITY #1 CHECK: OD L2897 (best-for-her pick) + d-chain rulings reports/d-chain-stack.md | main LIVE e38698cd | review/d-chain-stack-a 2c6f7830 RV-E2-91 PASS | claims E2-DCHAIN-3 author, LE-6 lander.
KIT CHECK: no new part (RV-E2-91: kitPick plaque + ✓ OD:L2766, kitFaceOf / ONE.face, kaRows, k61MaskT).
**Branch review/le6-d-chain-stack-a = 2c6f7830** (no extra commit): FF of LIVE e38698cd; 113 files; non-dev = index.html + sw.js only. File deletions: 1 = dev/test/kit-wear-row.js (removed inside the unit's own history — the kit-wear-plaque / lb1-7 union superseded it; RV-E2-91 read the 113-file diff). Fresh CDN rebuild (build_site.sh rc 0) = committed build except the CTM_BI line; sw.js identical → committed build kept.
In-process / file:// gates (test code from the branch; LIVE e38698cd twin where noted):
- G1: one-core-guard / text / khac / bind / text-rule all PASS; c6-cancel 0 cards.
- hook 96 kit-std-scan (REPORT_ONLY, Fold + iPad): KIT-STD-SCAN PASS, 0 page errors.
- kit-pick Fold 755x1000 + iPad 1180x820: ALL PASS / ALL PASS.
- d-focus-gm ALL PASS 148/148 · d-focus-gm-b ALL PASS 132/132 · d-chain ALL PASS 34/34 · d-chain-plot-scan SCAN PASS · d-tier-range ALL PASS 32/32 · kit-stage PASS.
- kit-hand FAIL 1 «ipad c2a text unscrolled» = LIVE twin (pre-existing).
- OLD-SAVE: f-save-shape-oldsave 15/15, f-origin-null-oldsave 15/15 (saves by LIVE e38698cd, Fold + iPad, 3 buổi); oldsave-r1 (LIVE dev/index.html as .tmp/old.html) 16/16, 0 page errors (Fold, iPad, iPad Pro).
- dupfn (top-level `function` names): LIVE 219 → 221, +faceOf, +lineOf — the two RV-E2-91 found inside IIFEs (global-names scan = LIVE, no clash); no LIVE function overridden.
OVERLAP with review/le6-kscn-leak e0932001: dev/build/jkstage.js, dev/kit/KIT.md (+ built index.html / sw.js) → whichever lands second: I restack (merge, rebuild once with CDN, re-run kit-stage / kit-kscn-leak / kit-pick / d-chain set).
URL GATES — FOR MAIN 226, must run BEFORE push (server needed):
  `S=<worktree at 2c6f7830, built>; L=<worktree at e38698cd, built>`
  1. `cd $S && bash dev/tools/quickcheck.sh 2c6f7830` ALONE (nothing else running), timeout ≥ 3300 s; LIVE twin `cd $L && bash dev/tools/quickcheck.sh e38698cd`. Perf judged by the 8-life distribution, not one median (RV-E2-91: stack 4948–6302 ms, 1/8 double start; LIVE 4715–6279 ms, 0/8; K-PERF-START parked = LIVE debt). Known on this box: hook 90 600 s timeout + klifewait flake (LIVE-equal).
  2. `cd $S && bash dev/tools/coregates.sh` only if run apart from quickcheck; LIVE twin the same in $L.
  3. MAIN looks at the lifted-plaque ✓ on the Fold + iPad shots: dev/handover/reports/shots/d-chain-stack-a/fold-pick-lift-2c6f7830.png, ipad-pick-lift-2c6f7830.png.
Verdict: ★ READY TO PUSH after MAIN's URL gates. ROLLBACK e38698cd.

## LE-6 RESTACK on LIVE e0932001 (kscn-leak landed) — 06/12 ~06:00Z
PRIORITY #1 CHECK: FOREMAN E2 c6 GO 04:44Z | main LIVE e0932001 (MAIN 226 pushed kscn-leak ~04:20Z) | review/le6-d-chain-stack-a 60bac7b1 = 2c6f7830 + merge of LIVE e0932001 | claims LE-6.
**Branch review/le6-d-chain-stack-a @ 60bac7b1**: FF of LIVE e0932001. dev/build/jkstage.js + dev/kit/KIT.md auto-merged with no conflict — the merged kstgOn line holds BOTH the kscn-leak guard (`hasAttribute("hidden")`) and stack-a's `__kstFresh`; the lazy MutationObserver of kscn-leak kept (2 hasAttribute reads, 2 __kstFresh = stack-a). Only index.html + sw.js conflicted → theirs, rebuilt ONCE with CDN (build_site.sh rc 0), no markers. Non-dev = index.html + sw.js; every other stack-a dev file blob-identical to 2c6f7830; file deletion = the same dev/test/kit-wear-row.js.
Gates (in-process / file://, LIVE twin = e0932001):
- G1 5/5 PASS, c6 0 · hook 96 kit-std-scan PASS · kit-kscn-leak ALL PASS ×3 (the landed fix survives the merge) · kit-stage PASS ×2 · kit-pick Fold + iPad ALL PASS.
- d-focus-gm-b ALL PASS 138/138 · d-chain ALL PASS 36/36 · d-chain-plot-scan PASS · d-tier-range ALL PASS 34/34.
- d-focus-gm: restack 6 runs → 4 ALL PASS (151, 157, 150, 153) + 2 FAIL (4/149, 2/136: «Làm nhục · nhẹ» «plaque lifts on a real tap», iPad). A/B on pre-restack 2c6f7830, same box, alternating: 2 of 4 runs FAIL the SAME check (Fold «Làm nhục · nhẹ», iPad «Làm nhục · vừa»). → an intermittent real-tap miss already in stack-a 2c6f7830 (RV-E2-91 saw 151/151 once), NOT from the restack. FOR FOREMAN: flake of the harness or a real occasional dead tap on the «Làm nhục» plaque — author/RV to judge.
- kit-hand FAIL 1 «ipad c2a text unscrolled» = LIVE (pre-existing) · kit-talk-two / kit-scene-nofig: not in this tree (they come with r12) → n/a.
- OLD-SAVE (LIVE e0932001 saves): f-save-shape 15/15, f-origin-null 15/15, oldsave-r1 16/16.
- dupfn LIVE 219 → 221 (+faceOf, +lineOf, IIFE, as before).
LOOKED AT (shots on this branch, file://): dev/handover/reports/shots/d-chain-stack-a/fold-plaque-lift-60bac7b1.png, ipad-plaque-lift-60bac7b1.png — the lifted plaque's ✓ sits centred on its bottom edge, not clipped (OD:L2766 ✓). FINDING (visible, pre-existing in 2c6f7830, not from the restack): the plaque BELOW the lifted one («Lấy của · nhẹ») has its Tốn line cut at the right edge on Fold AND iPad («… Đức 2 (chưa l…», «Bạc 30 Đ…»); same cut on 2c6f7830 (fold-plaque-lift-pre-2c6f7830.png). Law 10 / no truncated text → FOR FOREMAN + MAIN to decide (fix round vs land). (Portraits show as broken images in file:// shots = harness, CDN pictures not served under file://.)
URL GATES — FOR MAIN 226, before push: `cd <wt at 60bac7b1, built> && bash dev/tools/quickcheck.sh 60bac7b1` ALONE, timeout ≥ 3300 s; LIVE twin `quickcheck.sh e0932001`; perf by the 8-life distribution (RV-E2-91 stack 4948–6302 / LIVE 4715–6279 ms); coregates.sh only if apart. hook 96 TEXT-HYGIENE: 2 long resrow lines from jwhyn.js = pre-existing LIVE text (FOREMAN E2 c6). MAIN looks at the ✓ shots above.
Verdict: ★ READY TO PUSH (after URL gates) WITH 2 OPEN NOTES (Tốn line cut on the lower plaque; intermittent «Làm nhục» real-tap miss) — both already in 2c6f7830. ROLLBACK e0932001.

## RV-E2-91 — DELTA REVIEW stack-a r2 = review/d-chain-stack-a-r2 774d74cb (06/12 ~10:35Z; order FOREMAN E2 c7 10:04Z)
PRIORITY #1 CHECK: d-chain-stack-rv.md ## LE-6 RESTACK | LIVE e0932001 | review/d-chain-stack-a-r2 774d74cb (descendant of e0932001 ✓; base 60bac7b1) | claims E2-DCHAIN-3 only.
KIT CHECK: KIT.md §98.20b K-PLAQUE-TONCUT AT REST; jfocus kitActCore chips (.kac-lift), jkpick kitPlaqueBreak / kitKnwBreak; no private part.
Delta 60bac7b1 → 774d74cb read: jfocus (rest Tốn: a «<way>: …» list shows only its FIRST way at rest, others .kac-lift; tier lists «Nhẹ/Vừa/Nặng …» stay whole), jkpick (kitPlaqueBreak at rest + knw join break), KIT.md §98.20b line, d-focus-gm settle-wait. Kit-only diff ✓.

### Gates (file:// / in-process; builds: r2 774d74cb, base 60bac7b1, LIVE e0932001, all build_site.sh rc 0)
| gate | r2 | twin | verdict |
|---|---|---|---|
| plq-below (author tool, forced long Tốn, Fold+iPad) | 0 / 39 states past the plaque | base 60bac7b1: 29 / 36 · LIVE: 0 / 38 | overflow FIXED |
| lamnhuc-settled ×10 (real tap, elementFromPoint) | Fold 12/12 · iPad 16/16 lifted, 0 missed | LIVE Fold 13/13 · iPad 18/18 | harness fix honest: the settled tap always lifts the plaque under the finger, on both builds |
| d-focus-gm (+ my RV-REST check, 2 runs) | 142/142 · 150/152 (2 = home-maid «no cur» + its xtri card) | LIVE cannot run (stack-only; crashes) | see F1, item 4 |
| d-focus-gm-b | 144/144 | — | OK |
| d-chain | 33/33 | — | OK |
| d-tier-range | FAIL 1/25 (iPad: forced multi-way «Dò la» candidate not reachable) → re-run 27/27 | — | flake, OK |
| kit-plaque-toncut | FAIL 1/5 (Fold: only 1 plaque lifted, every lifted Tốn whole) → re-run 8/8 | — | flake, OK |
| accuse-plaque iPad | «lifted line has no Mất / Bại» (line/face null) → re-run PASS | — | known flake |
| kit-pick Fold + iPad | ALL PASS / ALL PASS | — | OK |
| kit-kscn-leak | ALL PASS | (LIVE fix e0932001) | OK |
| hook 96 kit-std-scan | 0 | — | OK |
| result-measure-scan | FAIL 0 | — | OK |
| global-names · dupfn | 3 CLASH = LIVE · 194 vs 192 (+faceOf, +lineOf in IIFEs, as on 2c6f7830) | | OK |
Shots looked at: Fold-after-r2.png, iPad-after-r2.png (author) — see F1.

### FAULT
**F1 (law 3 «before the tap: Tốn of what the tap runs»; law 11) — the REST plaque's Tốn names ANOTHER way than the one ✓ runs.** r2 shows at rest only the FIRST way of a ONE door's Tốn list, assuming it is the picked way. It is not: `jone.js:393` puts the picked way (`d.pn`) first ONLY when it is not already a row (`!W.some(w=>w.nm===pl(d.pn))`); when it is a row but not row 0, `W[0]` stays first and the rest plaque shows `W[0]`'s price.
Proof (scratch copy of d-focus-gm with a REST check: before the tap, read the visible `.kfoc-t small span.ef` of the rest plaque; RESTLOG lines), 2 runs, Fold + iPad, 9 mismatches on 4 doors:
| door | ✓ runs (picked) | rest Tốn shows |
|---|---|---|
| Lấy của · nhẹ (P10) | Giật y phục | «Ép nộp của: 2 khắc, Đức 2 (chưa làm được: phẩm ta phải cao hơn nàng ta)» — a LOCKED way (also in the author's own Fold-after-r2.png) |
| Dò la (P5) | Dò la (tier card: «Nhẹ Dò la: 2 khắc, Bạc 28») | «Thử lòng: 1 khắc» |
| Dò la (P5) | Nghe lén câu chuyện | «Dò la: 2 khắc, Bạc 19» |
| Hãm hại · nhẹ | Hạ độc | «Quạt mực: 2 khắc, Đức 4» |
| Hại hoàng tự · nhẹ | Hạ độc con nàng | «Phá việc học: 2 khắc, Bạc 20, Đức 2» |
The rest Thành / Bại rows are the picked way's, so one plaque mixes two ways. When the picked way IS row 0 the check passes (RV-REST PASS ×4: Quạt mực, Thử lòng ×3). Before r2 (60bac7b1) every way was listed (overflowing, but the picked price was on the plaque).
Fix (author): in jone face() move the picked way to row 0 when it is present (`const j=W.findIndex(w=>w.nm===pl(d.pn)); if(j>0)W.unshift(W.splice(j,1)[0])`), then re-run my RV-REST check over every ONE door (not only ran<3), Fold + iPad.
Probe recipe (scratch, not in git): copy dev/test/d-focus-gm.js → dev/test/_rv_dfgm.js; before `await p.mouse.click(bb.x,bb.y)` read REST = visible `.kfoc-t small span.ef` texts of `.kfoc-b[data-id=bb.id]`; after `const spent=…` add ok(«RV-REST …») = every spent [k,n] appears in REST and the «<way>:» named at rest = x.mn.

### Item 4 (home maid «Nâng đỡ / Xử trí» «plaque drawn: no cur»)
Seen on r2: 1 of 2 d-focus-gm runs (Fold, Thanh Đại; log shows a new eunuch's «xưng danh» day card arriving — the focus view closed under the test). LIVE twin NOT settled: d-focus-gm cannot run on LIVE (stack-only features; on LIVE the maid plaque fails differently, then the run crashes). Needs a small probe on both builds (open the home maid focus ×20, count `kitFocus.current()` null after a day card) → successor / foreman.

**VERDICT: RV-E2-91 FAIL review/d-chain-stack-a-r2 774d74cb — F1 (rest Tốn = another way, jone.js:393).** Everything else r2 changed is good: overflow fixed (plq-below 29 → 0), Làm nhục harness fix honest (LIVE 31/31), every other gate PASS or flake re-run PASS.

### HANDOVER (RV-E2-91, depth 3, START_CTX ~3 %, at 39 % of 1M — at roll)
Worktrees on this box: /home/user/wt/sa (r2 774d74cb built), /home/user/wt/b0 (60bac7b1 built), /home/user/wt/live (e0932001 built); scratch gate scripts gates.sh / gates3.sh in my scratchpad. Successor: re-review the F1 fix with the RV-REST probe (recipe above) on every ONE door, settle item 4 with a LIVE maid probe, re-run plq-below + d-focus-gm + d-focus-gm-b + kit-pick + toncut.
