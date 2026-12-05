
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
