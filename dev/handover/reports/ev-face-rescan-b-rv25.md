# RV-D-25 — review/ev-face-rescan-b f7a401f2 (EV-FACE-RESCAN-2) — FAIL 2

PRIORITY #1 CHECK: OD law 3 + OD L2677–2690 (Tốn exact, Được / Mất marks), laws 1 / 4 / 6 / 9 / 11 / 12 | main: LIVE moved to **269f21d2** (MAIN 220 LE-2, 16:35Z), unit is off 705128c6 (ancestor of 269f21d2) | review/ev-face-rescan-rv23 be480ae9 (READY TO PUSH, same j72 / scan files) | reports: ev-face-num.md §EV-FACE-RESCAN-2 / -3, ev-face-rescan-rv23.md | claims: FOREMAN_D_STATUS SSK 16:29Z row; EV-FACE-RESCAN-3 owns jrcv / jsgame «Giao cho người làm» (not this review).
KIT CHECK: reuses kitParse labels «kèm» / «kèm ngay» (j63), kitHint face rows (Được / Mất), the kit card (kitHand). No kit code in the diff (jk* / j19 / j63 untouched); no custom chip / row / frame / CSS. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: see Gates.

## Unit shape
- 1 commit on 705128c6; 12 files +94 / −25; **0 file deletions**; no kit code.
- Merge onto current LIVE 269f21d2: **clean**. Merge with be480ae9 (rv23): 1 conflict, dev/test/ev-face-num-scan.js default FACE_FAIL, as predicted → keep both: `"ton-nonum,raw-out,ton-paid,missing,sign,acc-hidden,mat-risk"`. Probe merge = local branch only (not pushed).
- The «DOM pass» is a **data** pass: jagknow wraps showModal and, before the base draw, rewrites Q[0].opts x / j67 / tr (string only, idempotent) — the kit then draws the card as usual. No DOM text is appended, so no kit row / frame can break (law 9 holds). Looked at the drawn cards: Fold 755x1000 + iPad 1180x820, kit card, rows Tốn / Được / Mất intact.

## Gates (offline build CTM_IMG_BASE="", CDN 403 → pictures stubbed; index.html / sw.js / assets.json NOT committed)
| gate | LIVE 705128c6 | branch f7a401f2 alone | merged 269f21d2 + branch + be480ae9 |
|---|---|---|---|
| rel-tok-dry.js (9 kinds × 8 taps) | **FAIL 7** (reproduced) | PASS | — |
| ev-face-num-scan 16 units, EXTRA=1 FACE=1, fold,ipadAir, default FACE_FAIL (+mat-risk) | (worker: mat-risk 21/21) | **FAILED 1**: iPad `missing mat` j72:tin_doi «Nhận lời» (see N3) | **ALL PASS 22** (Fold 59 taps, iPad 117) |
| my mutation: merged build with the risk piece switched off (`0&&segs.splice`), FACE_FAIL=mat-risk | — | — | **FAILED 2**: mat-risk Fold 25, iPad 50 (iPad count includes Fold rows, RV-D-23 N1) → gate bites |
| double piece (count «bẩm lại với chủ» per drawn face, merged scan) | — | — | 0 doubles; 25 Fold / 50 iPad faces carry the piece, 13 units; no piece on a face without a Tai mắt promise |
| one-core-guard (merged) | — | — | PASS (fails 0, inline 2606 ≤ 3592, balKeys 943) |
| oldsave-r1 (LIVE 705128c6 build save → merged, 755x1000 / 1180x820 / 1366x1024) | — | — | RESULT 16 / 16 |
| kit-std-scan REPORT_ONLY Fold + iPad | 0 (PASS) | — | 0 (PASS) — ≤ LIVE |
| perf of the pass | — | — | tmRiskOpts on a 3-option card: **0.009 ms** per showModal (2000 runs); nothing measurable |
| quickcheck | cannot run offline (CDN 403) → lander |

## Real taps (law 3 / law 6 — prove the master really reacts) — j7 vulan «Mượn lễ dò hỏi cung nhân», approach forced to fail and the servant forced to tell (agTry/agSoft off, BAL tm.tell 100), real mouse tap on `#modal button[data-m]`
| device / build | face (drawn) | real change at the tap | log after the tap |
|---|---|---|---|
| Fold, branch | Được «Tâm cơ +, Tai mắt +» · Mất «ai không nhận có thể bẩm lại với chủ, thiện cảm −» | master (Hoàng hậu) thiện cảm **−6**, oán **+8** | «… nàng không nhận và còn bẩm lại với chủ (X → ngươi: thiện cảm -6). Hoàng hậu → ta: thiện cảm -5 → -11.» — **no oán** |
| Fold, branch (2nd life) | same | thiện cảm −6, oán **+4** | «… (thiện cảm -6). Vì sao: … tính Điềm tĩnh, Rộng lượng → oán ta +4. …» |
| iPad, merged | Được «Tai mắt +» · Mất «ai không nhận có thể bẩm lại với chủ, thiện cảm −−» | thiện cảm −6, oán **+8** | «… (Cao Phù Dung → ngươi: thiện cảm -6). Hoàng hậu → ta: thiện cảm -5 → -11.» — **no oán** |
| Fold, LIVE (3 lives) | Được «Tâm cơ +, Tai mắt +», no Mất | thiện cảm −6, oán +6 / +9 / +9 | «… còn bẩm lại với chủ. … Vì sao: … → oán ta +n.» |
The thiện cảm number on the face is the real one (−BAL.ag.know.tm.oan = −6; band wording per device). The oán is not on the face at all.

## FAIL items
1. **Law 3 (before AND after) + law 6: the risk piece names only half of the master's real reaction.** A told refusal runs jagknow `spyLearn(o,p)` = `affAdd(o,p,-tm.oan)` **and** `oanAdd(o,p,tm.learn.oan)` (BAL.ag.know.tm.learn.oan = 8; real +4…+9 by the master's nết / pace). The face piece is «ai không nhận có thể bẩm lại với chủ, chủ ấy thiện cảm -6» — no «oán» mark in Mất. After the tap, `tmToldTxt` names only «thiện cảm -6»; the oán shows only when the jwhyn «Vì sao» tail happens to print it (2 of my 4 branch tells had **no** oán line: Δoán +8, Fold + iPad).
   - Repro: probe above (scratch /home/user/wt/rv25-out/probe.js), any build of the branch, Fold or iPad.
   - Fix (D data, same one place): `tmRiskX` → «…, chủ ấy thiện cảm −6, oán ngươi +» (mark from BAL tm.learn.oan through the oán preview, as kaWord's `spSee("oan",n)`); `tmRefuse` records the oán delta too (oan(o,p) before / after) and `tmToldTxt` prints «thiện cảm -6, oán +n»; extend the scan's mat-risk check to require «oán» in the same row.
2. **Law 11 (whole family): the same «a refused servant tells her master» reaction on other faces still has no stat marks.** Same `spyLearn` path, same BAL numbers, but their faces say only words:
   - jagacts3 «Cài tai mắt» (Bại: «… người ấy có thể mách chủ, kẻ đi đưa lời sợ liên lụy») → tmNo → tmRefuse → spyLearn.
   - jsgame «Mua chuộc» line (Bại: «… nàng có thể mách chủ …») → j29 bribeServ → spyLearn (j29 L27).
   - The worker scoped the family by the text «Tai mắt: ngỏ lời»; the fault family is «the master's real reaction to a refused Tai mắt approach is not on the face». Fix: the same BAL piece (tmRiskX, after FAIL 1) on these Bại blocks; scan list by `grep -n "mách chủ\|spyLearn(" dev/build/*.js`; add them to the forced gate (act-audit / face scan).

## Checked and OK
- **Law 4 / one core**: cmMul is ONE mood step, read by jcmood apply and by spSee("th") / hhSee. Old and new apply are the same arithmetic (same ×tables, same Drop bookkeeping on falls). Every spSee th/hh caller whose real path is not apply: jky relTo uses `ap(F,{th})` = apply for her (j8 L24); j68 relDo / j72 q72Rel return the same dry run; jgift is the worker's own open note (hhSet path, not apply → not touched by cmMul, so no new mismatch).
- rel-tok-dry: token = real change in all 72 taps (branch); LIVE FAIL 7 reproduced (asked n printed while the cap / mood / n/2 change it).
- j70thr «Dò la»: Thành now names «Tâm cơ +» (BAL.eff.j8.spyTam), Bại names the dry-run thiện cảm fall; scan missing 0 (both devices).
- j7 condemnedmaid «Quỳ xin tha»: Danh BAL.eff.j7.danhKneel on face and in apply (typed 2 gone).
- Wording: cổ trang, no %, odds words from the card's ladder (VANPHONG).
- Pass hits only the right cards: regex needs «Tai mắt: ngỏ lời \d»; label search places «kèm:» inside thành / được, «kèm ngay:» otherwise; idempotent (TM_RISK_RE); 0 doubles in the drawn faces. No card in the source puts the promise inside a bại block (checked every statTxt("mat") user).

## Notes (not blockers)
- N1: j68:gossipTea was in the 16-unit list but the scan never drew it (`err: no button data-m`, worker's run and mine), so «missing 0 / mat-risk 0» is vacuous for it. I ran the pass on its real x string: piece placed right («thành: Tai mắt … · kèm: ai không nhận … · hỏng: …»), idempotent. A drawn-face check is still owed.
- N2: the pass runs on Q[0] at jagknow's wrapper entry; inner showModal wrappers that run after it (j68 evGate, j74 park, j61, base ev3Fold) can change Q[0] before the draw. No miss seen (every drawn Tai mắt face in 13 units had the piece), but calling tmRiskOpts inside base showModal right after ev3Fold (or in the kit face build) would remove the order dependence.
- N3: **land with be480ae9.** Branch alone (off 705128c6) FAILS the scan on iPad: T7 tin_doi «Nhận lời» face shows no Tai mắt promise (LIVE lacks RV-D-23's accX on the face), so no risk piece either while the tap gives Tai mắt +1 and can trigger the tell (seen in the scan log: «Thượng Quan Mi Trang → ngươi: thiện cảm -6»). Merged with be480ae9 it passes.
- N4: rel-tok-dry kind «q72 phi tần thất thế −5» is 0 in all 8 taps (the consort's daily cap was already used by the kind before it), so that kind proves nothing; give it its own day / a different consort.
- N5: the kit drops «chủ ấy» from the Mất piece («…với chủ, thiện cảm −»): whose thiện cảm is not named on the face (K-NAMED-REL-MARK, keeper B, already filed).
- N6: the face's fixed «−6» can be 0 at the master's daily cap (joanpace opOwn); «có thể» covers it.
- Scratch only (/home/user/wt/rv25-out, deleted with the worktrees); nothing in git or on the CDN.

## Verdict
**FAIL 2 review/ev-face-rescan-b f7a401f2.** The relation-token dry run, j70thr, condemnedmaid and the risk-piece mechanism are right and gated (rel-tok-dry LIVE FAIL 7 → PASS; mat-risk gate bites my mutation; merged scan ALL PASS 22; one-core, oldsave 16/16). It fails on (1) the master's real oán rise missing from the face and the after-tap line, and (2) the same tell reaction unmarked on «Cài tai mắt» / «Mua chuộc». Re-review: the probe tap (oán on face + log) + the mat-risk gate with «oán» + the two extra faces; land together with be480ae9 (FACE_FAIL keep both).

---
# RV-D-25 r2 — DELTA review/ev-face-rescan-b 20feca88 (EV-FACE-B-FIX; one chain: f7a401f2 + rv23 be480ae9 merge a48a072e + e80ecd9d + 20feca88) — FAIL 2
PRIORITY #1 CHECK: OD law 3 / 6 / 11, OD L2677–2690 | main LIVE 269f21d2 (branch merges onto it **clean**, `merge-tree`) | review/ev-face-rescan-b 20feca88 + §EV-FACE-B-FIX in reports/ev-face-num.md | claims: FOREMAN_D_STATUS (EV-FACE-B-FIX).
KIT CHECK: no kit code (jk* / j19 / j63 untouched); the pieces are option text read by kitParse / kitHint; kit-std-scan REPORT_ONLY Fold + iPad **0 (PASS)** = LIVE 0.

## r1 items
| r1 item | now | evidence |
|---|---|---|
| FAIL 1 master's oán missing (face + after-line) | **FIXED** | spyLearn records the real thiện cảm + oán (SPY_LAST); tellMarks = one face piece «chủ ấy thiện cảm −6, oán ngươi +4 đến +11» (pvOan, the master's nết range). My real taps (vulan «Mượn lễ», tell forced): **Fold** face Mất «… thiện cảm −, oán +» → tap −6 / +8, −6 / +6, −6 / +8, log «(X → ngươi: thiện cảm -6, oán +8)» each time; **iPad** face «… thiện cảm −−, oán ++» → tap −6 / +6, log names both. Looked at both shots: kit card intact. |
| FAIL 2 same tell unmarked on Cài tai mắt / Mua chuộc | **FIXED** (+ j15 / j10 Mua chuộc, j7 Thử lòng trước, j70 «Mua cung nữ», Dọa tố tmRefuse road) | tell-face.js R1–R4, R6 runtime + source check of 12 face / after sites |
| N1 gossipTea never drawn | fixed | scan now draws 16 Fold cards (gossipTea included) |

## Gates (offline build CTM_IMG_BASE="", pictures stubbed)
- tell-face.js: branch PASS 8 of 10 runs (see FAIL 2); **LIVE 269f21d2 (committed index.html) FAIL 22**; **my mutation** (tellMarks without the oán push, mut.html) **FAIL 10** — gate bites.
- ev-face-num-scan 16 units EXTRA=1 FACE=1 fold,ipadAir, default FACE_FAIL `…,sign,acc-hidden,mat-risk` (mat-risk now also needs «oán»): **ALL PASS 22** (Fold 63 taps / 16 cards, iPad 125 / 32).
- one-core-guard PASS (fails 0, inline 2620 ≤ 3592) · oldsave-r1 (LIVE save → branch) **16 / 16** · kit-std 0 · 0 file deletions (vs 705128c6: 20 files +224 / −42) · 0 page errors.

## FAIL items
1. **Law 6 / law 3: the j15 «Dọa tố đối thực» face still promises a tell that never happens on the default road.** The fixer is right that, with the servants' own choice on (p3CnvOn), nobody tells the master about HER (jagacts3 threatServ → cnvBlackOpts «Nghe lời» / «Mặc kệ»), so doaTellX gives "" — and it IS on by default (my page: p3On true, stf2On true, p3CnvOn(servant) true, doaTellX ""). But j15 builds the face as `hỏng: ${s.name} không chịu, có thể bẩm lại với chủ${doaTellX(s)}`: the words «có thể bẩm lại với chủ» stay, unmarked, on every default game. j10's list does it right (the clause only when doaTellX is non-empty). Fix: the same guard in j15, and on the «black» road name what really can follow («Mặc kệ»: nàng không nói / hỏng: chủ nàng biết chuyện đối thực của nàng — the servant's loss, not hers). tell-face R3 checks this site by source only — add a runtime R3a (black road) face check.
2. **The new forced gate is flaky: tell-face R4 «Mua chuộc» fails 2 runs of 10** (my runs: «real oán +9 inside the face's oán +8…+8», «real oán +7 inside +6…+6»; every other road PASS every run). The face number (pvOan preview of the master's +8) is 1 below the real rise on this road some of the time; on the stf2 road the tap runs cnvBribeAff, evA (chứng cứ) and affAdd(−rel) before oanAdd, so a wrapper on oanAdd (nết / feeling step) sees a different state than the preview did. The drawn face shows only marks («oán +»), so the player sees the same band, but a forced gate that fails 20 % will stop every lander. Fix: preview the oán at the state the tap reaches it (a dry run of the whole tell, as affPreviewRun / PVQUY-POST), or make R4 compare in the band the face shows (OD L2677 marks); prove 10 clean runs.

## Notes
- N1: R5 j7 «Thử lòng trước» is source-checked only (no runtime road in tell-face output).
- N2: the worker's «LIVE FAIL 34» was on another base; on LIVE 269f21d2 it is 22 — still bites.
- Scratch only (/home/user/wt/rv25b-out), deleted; nothing in git / CDN.

## Verdict r2
**FAIL 2 review/ev-face-rescan-b 20feca88.** r1 FAIL 1 and 2 are fixed and proven by real taps (face = tap = log on Fold + iPad) and by gates that bite LIVE and my mutation. Left: (1) j15 Dọa tố words on the default road (law 6), (2) tell-face R4 flake. Re-review = j15 face on a default game + tell-face 10× clean.

---
# RV-D-25 r3 RV-D-31 — DELTA review/ev-face-rescan-b 1cb0b0a4 (EV-FACE-B-FIX-2) — PASS 8454390e
PRIORITY #1 CHECK: OD law 1 / 3 / 4 / 6 / 7 / 11, OD L2383 + L2395 (no-prewarn scope = only the re-ask prompt; option-card Được / Mất rows STAY) | main LIVE 66db13f1 (1cb0b0a4 merges **clean**; not an ancestor → merged on rv31) | review/ev-face-rescan-b 1cb0b0a4, review/ld1-bundle-9 4af48caa (holds rv23 be480ae9), §EV-FACE-B-FIX-2 in reports/ev-face-num.md, r1 + r2 above | claims: CLAIMS row EV-FACE-B-FIX-2, FOREMAN_D_STATUS 18:06Z (RV-D-31 opened).
KIT CHECK: reuses kitParse / kaRows rows (Tốn / Thành / Kèm / Bại), oddsChip (word()), the j84 VP.fix word layer, jtin bondBars wording («Thiện cảm với <chủ>»); no kit part added or changed (jk* / j19 / j63 / jkpcard untouched). dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **branch KIT-STD-SCAN PASS = LIVE 66db13f1 PASS**.

## r2 items
| r2 item | now | evidence |
|---|---|---|
| FAIL 1 j15 «Dọa tố đối thực» tell words on the default road (law 6) | **FIXED** (+ my wording fix below) | ONE face jagknow doaBlack / doaOdds / doaFailX, read by both printers (j15 person card → its moved plaque, j10 Cung nhân list); `grep "bẩm lại với chủ"` = jagknow only (the tmRefuse road, p3Cnv off). Road check: doaBlack = the jagacts3 threatServ wrapper's own condition (p3CnvOn && owner && lover), cnvBlackOpts(s,S,owner) = the wrapper's call (a = her). Odds = stf2Share(«obey») over stf2W = the weights stf2Pick uses; mindShare = slip share + weight^temp (BAL.mind). R3a: face 43 vs 1500 real picks 41. j42 «Mặc kệ» missed after-line names the real change. |
| FAIL 2 tell-face R4 flake (oán face +1) | **FIXED** | root cause confirmed in code: oanAdd = j28 persF (unrounded) → opUp (band + daily cap) → spG pace → round once (j9 c()); new pvOan = n × nết range → opUpSee (own) → spSee → round once — same order. tell-face **10 / 10 Fold + 10 / 10 iPad PASS** (1cb0b0a4 + LIVE merge) and **5 / 5 + 5 / 5** on my final 8454390e. |
| r2 N1 R5 j7 source-only | fixed | R5 runtime in every run above. |

## Found in r3 → fixed by me on review/ev-face-rescan-b-rv31 (law 3 / 6, the same new face pieces)
1. **The new «Mặc kệ» piece named the wrong person's number.** doaFailX printed «X Chủ tin −10» and j42 «(X Chủ tin −10)». Outside maid mode j84 rewrites «Chủ tin» → **«Ta tin cậy»** — drawn face «Tiểu Đào Ta tin cậy −−−», log «(Bán Hạ Ta tin cậy -10)». On another house's servant card «Ta tin cậy 51» is **s.tin** (jtin tinOf), which the tap does NOT move; the tap moves **s.loyal** (j42 stfAp «tin» → jagstaff asAp → loyal), drawn on the card as «Thiện cảm 75» / jtin «Thiện cảm với <chủ>». Seen by DOM read of the drawn plaque source on Fold + iPad. Fix: both strings say «X thiện cảm với <chủ> −n» (jtin's word for another master's servant). Family scan: every other «Chủ tin» in dev/build is maid-player text (srvMode, not rewritten) — only these two were NPC-servant text.
2. **Chủ tin 0 → face «−10», real 0** (`…||-X.caught.tin`). Now the piece = the real clamped drop, none at 0.
3. **Gate gaps** (my own mutations): (A) doaOdds black road → old tmOdds: **FAIL 1** (R3a share) — bites. (B) opUpSee without the daily cap / band (`return s`): **PASS** — R7 runs on a fresh day only. Added **R8** (every master × oán used today {0, D/2, D−9, D−6, D−3, D−1.5, D−0.5, D} × 3 carries, D = BAL.oanPace.day): branch 240 tells 0 off (incl. cap used up → no oán piece = real 0); mutation B **FAIL 115 off**; LIVE FAIL. R3a now checks the DRAWN words (VP.fix) + a low-loyal probe (loyal 0 / 4, Tân Giả khố roll held so the servant stays home): **1cb0b0a4 FAIL 5** (Ta tin cậy on j15 + j10 + after-line, loyal 0 −10), 8454390e PASS.

## Gates (offline build CTM_IMG_BASE="", CDN aborted; index.html / sw.js / assets.json NOT committed)
- tell-face (R1–R8): **8454390e 5 / 5 Fold + 5 / 5 iPad PASS**; 1cb0b0a4+LIVE 10 / 10 + 10 / 10 PASS (R8 included); **LIVE 66db13f1 FAIL 29–34**; mutation A FAIL 1, B FAIL 1 (115 off), 1cb0b0a4 under the new R3a FAIL 5.
- ev-face-num-scan 16 units (fixer's DLGS_ONLY list, EXTRA=1 FACE=1, fold,ipadAir, default FACE_FAIL): **ALL PASS 22** (Fold 50 taps / 16 cards, iPad 97 / 32).
- one-core-guard **PASS** (fails 0, inline 2606 ≤ 3592) · oldsave-r1 (LIVE 66db13f1 save → branch, 755x1000 / 1180x820 / 1366x1024) **16 / 16** · 0 page errors · **0 file deletions** (origin/main..8454390e: 23 files +309 / −49).

## Real taps (rv26 preload-skip recipe: hasTouch, serviceWorkers block, http aborted, file:// page, overlays removed, another house's servant staged alone at home, `popIdx=0`)
- Person card opens; tabs «Giao thiệp 2/2 · Hại người 3/3 · Trừng phạt 1/1». Touch tap on «Hại người»: the tab turns on but **no plaque hangs** (`.pcg.on` height 0, only the hidden `.kpc-src`; the Giao thiệp plaques DO hang). Same as the fixer saw, LIVE the same → kit (jkpcard) side, not this unit — **a finger tap on «Dọa tố đối thực» is not possible offline; said plainly.**
- Instead: read the DRAWN kit rows of the «Dọa tố đối thực» plaque from that source and fired its real button (element click → the real j10 / jagacts3 handler), Fold + iPad. Rows (8454390e): «Tốn 2 khắc · Thành X sợ · thành tai mắt của ta · Kèm X oán ta · Bại X mặc kệ lời dọa (giữ kín được: Khó lường) · lộ thì ta mách Hoàng hậu <chủ> chuyện đối thực của X: X thiện cảm với <chủ> −−− · bị đày xuống Tân Giả khố: Hiểm», odds chip = doaOdds word. Outcomes seen: Fold «Mặc kệ» kept (log «… mặc kệ lời dọa của ngươi; không ai nói ra»); iPad «Nghe lời» (KẾT QUẢ Được Tai mắt +1, Vì sao oán ta +16 — looked at the shot); iPad earlier run «Mặc kệ» missed: loyal −10, master knowDT, her thiện cảm / oán 0. Runtime R3a covers the same handler with forced roads. Scratch only (.tmp in my worktree), deleted; nothing in git / CDN.

## Laws touched
law 1: NPC Dọa tố (cx3:threat) runs the same threatServ / black road ✓ · law 3: face = tap on every road (now incl. the right stat) ✓ · law 4: every number BAL (cnv.black, oanPace, mind.slip/temp) ✓ · law 6: no tell promised on the default road; servant / master real ✓ · law 7: odds words via word() (7 bands BAL.odds.cut) ✓ · law 9: kit only ✓ · law 11: both printers + whole pvOan family; «Chủ tin» family scanned ✓.

## Notes (not blockers)
- N1 «Seen» jsvt Đức −2 bất kính: **not this unit's family** (this unit = the servant's own answer / her master's tell on Mua chuộc · Dọa tố · Cài tai mắt roads). It is the near-master etiquette layer jsvt svtEtq (master stands there, not greeted this buổi → master's oán + thiện cảm by BAL.svt.greet; I did not find a Đức move in jsvt — the fixer's «Đức −2» should be re-located by the unit), applied to EVERY covert act. Its jsvt comment reads OD L2383 as «no warning before», but OD L2395 narrowed that rule to the re-ask prompt only (option-card Được / Mất rows STAY) → law 3 applies → **log as a follow-up unit (EV-FACE-C kind): conditional «bất kính» piece on every covert act's face when the master is near.**
- N2 Kèm «X oán ta» carries no size (real oán +16 seen) — pre-existing (LIVE same), kit marks question; for the same follow-up.
- N3 «Hại người» plaques never hang offline (jkpcard, LIVE same) → FOREMAN B if the pane is meant to hang offline.
- N4 pvOan non-own callers still skip the incident fold / daily cap; pvOanSet rounds per chunk (fixer's own «seen») — follow-up, not on these faces.

## Restack (ld1-bundle-9)
rv31 and bundle-9 4af48caa both hold rv23 **be480ae9 as the same commit** (the -b chain MERGED it at a48a072e, no cherry-pick) → if bundle-9 lands first, rv23 is NOT doubled; `merge-tree` rv31 × bundle-9 = **clean**. The lander only needs a fresh merge of rv31 onto the new LIVE (no FF then) + rebuild index.html / sw.js; no restack of the -b chain.

## Verdict r3
**PASS 8454390e** (review/ev-face-rescan-b-rv31 = 1cb0b0a4 + clean merge of LIVE 66db13f1 + my reviewer fix; LIVE 66db13f1 is its ancestor → fast-forward; lander rebuilds index.html / sw.js / assets.json). r1 + r2 items all closed; the r3 finding (wrong stat named) fixed and gated.

## EV-FACE-BE-MERGE (worker session_01964izBmNSxPZWZtWS2L3sy, for Foreman D, 01/12)
PRIORITY #1 CHECK: OD/ledger — merge-only task, no new feature | main 66db13f1 = merge base of both sides | review/* — review/ev-face-rescan-b-rv31 8454390e (RV-D-31 PASS), review/ld1-bundle-11 b9999702 (-d+-e bccd3ecd, RV-D-28 PASS, + d-play-b) | claims — FOREMAN_D_STATUS 18:31Z names this session; no other worker on it.
KIT CHECK: no UI part added or changed (merge only); kit-std-scan Fold + iPad PASS = LIVE.

**Branch review/ev-face-rescan-b-rv31e 5579c62e** = review/ld1-bundle-11 b9999702 + merge of review/ev-face-rescan-b-rv31 8454390e. One commit (the merge). Both parents are ancestors → bundle-12 can fast-forward to it.

### The one conflict: dev/build/j70.js, PEND.j70start own-plot route `card()` — the `ch70("Bày mưu: …")` line, its `k:` (Mất) list
Both sides are pure insertions into the same base line, at different points (checked by script: base + insert A + insert B = merged line, nothing else changed).
- BASE (66db13f1): `k:(AO[1]?[R70(\`ra tay mà hỏng: ${AO[1]}\`)]:[]).concat([R70(\`dấu vết: …\`),R70(\`${v.name} có thể phát hiện: …\`)]).concat(pw?[R70(\`Bạc -${r.bac} chỉ khi …\`)]:[])});`
- OURS (-d/-e via bundle-11): inserts at the FRONT of `k:` the strike price piece — `k:(()=>{/* EV-FACE-RESCAN-4 … */const P=actBac(M.k,S,v);return P>0?[R70(nb?\`Sức -${twinSuc(P,null,x.i)} khi ra tay…\`:\`Bạc -${P} khi ra tay…\`)]:[]})().concat(AO[1]?…`
- THEIRS (-b-rv31): appends at the END of `k:` the tsv refusal tell — `….concat(pw?[…]:[]).concat(r.acc==="tsv"&&typeof tellMarks==="function"?[R70(\`người ấy có thể không nhận mà kể với chủ: ${tellMarks(v,null,BAL.eff.j70.evNewPlot70)}\`)]:[])/* EV-FACE-B-FIX … */});`
- AFTER (merged): `k:(()=>{/* EV-FACE-RESCAN-4 … */const P=actBac(M.k,S,v);return P>0?[R70(nb?\`Sức -… khi ra tay…\`:\`Bạc -${P} khi ra tay…\`)]:[]})().concat(AO[1]?[R70(\`ra tay mà hỏng: …\`)]:[]).concat([R70(\`dấu vết: …\`),R70(\`… có thể phát hiện: …\`)]).concat(pw?[R70(\`Bạc -${r.bac} chỉ khi …\`)]:[]).concat(r.acc==="tsv"&&typeof tellMarks==="function"?[R70(\`người ấy có thể không nhận mà kể với chủ: ${tellMarks(v,null,BAL.eff.j70.evNewPlot70)}\`)]:[])/* EV-FACE-B-FIX … */});`
Card Mất order: «Bạc/Sức -P khi ra tay» → «ra tay mà hỏng» → «dấu vết» → «có thể phát hiện» → «Bạc -n chỉ khi …» → (tsv road) «người ấy có thể không nhận mà kể với chủ: …». The `c:` (Tốn) part was identical on both sides. -e's NPC twin strike code (nbSet70 before okAct70, nbOf70, twinSuc, Bạc never moves) is outside the hunk and untouched: token counts in j70 nbSet70 4 / nbOf70 8 / twinSuc 8 / okAct70 6 = bundle-11; tellMarks 2 = -b-rv31.

### Gates on 5579c62e (offline build CTM_IMG_BASE="", index.html / sw.js / assets.json NOT committed)
| gate | result |
|---|---|
| tell-face (R1–R8) Fold 755x1000 / iPad 1180x820 (VP=ipad) | PASS / PASS, 0 page errors |
| ev-face-num-scan, RV-D-31's 16 units, EXTRA=1 FACE=1, fold,ipadAir, default FACE_FAIL | ALL PASS 22 |
| scheme-bac-face Fold / iPad (scratch copy with 1180x820 viewport, not committed) | PASS 409 rows 0 wrong 96 taps / PASS 409 rows 0 wrong 96 taps |
| d-play-b-gate DEV=fold / DEV=ipadAir | PASS / PASS |
| one-core-guard | PASS (fails 0, inline 2606 ≤ 3592) |
| oldsave-r1 (LIVE 66db13f1 offline build → .tmp/old.html → merge) | 16 / 16 |
| kit-std-scan REPORT_ONLY Fold + iPad | PASS, 0 page errors (LIVE 66db13f1 same run: PASS; the INFO «result scene not reached» hits one device on each build, scan noise) |
| deletions | 0 vs ld1-bundle-11, 0 vs ev-face-rescan-b-rv31; diff vs bundle-11 = 22 files +297 / −48 (= -b-rv31's own change) |

Ready for the delta review → LD-1 bundle-12.

## RV-D-34 (merge-only delta review of EV-FACE-BE-MERGE, reviewer session_01964izFa4vd59UHwVSsupyX, for Foreman D, 01/12)
PRIORITY #1 CHECK: OD/ledger — merge-only review, no new feature | main origin/main 4af48caa (ancestor of 5579c62e) | review/* — review/ev-face-rescan-b-rv31e 5579c62e = review/ld1-bundle-11 b9999702 (RV-D-28 PASS) + review/ev-face-rescan-b-rv31 8454390e (RV-D-31 PASS) | claims — FOREMAN_D_STATUS 18:45Z names this session for RV-D-34; no other reviewer on it.
KIT CHECK: reuses the kit act-card face (kitHand resting + enlarged card, Tốn / Được / Mất rows); no UI part added or changed (merge only); kit-std-scan REPORT_ONLY Fold + iPad = PASS, same as LIVE 66db13f1 in the same run.

**Verdict: PASS 5579c62e**

| check | result |
|---|---|
| (1) both parents ancestors | b9999702 ✓, 8454390e ✓; origin/main 4af48caa also an ancestor → FF-able |
| (2) merge vs each parent | `git merge-tree --write-tree b9999702 8454390e` (git's own auto-merge) vs 5579c62e: only dev/build/j70.js differs, 1 hunk = the conflict lines. So vs bundle-11 the merge = -b-rv31's own change (22 files +297/−48) + that hunk; vs -b-rv31 = bundle-11's own change + that hunk. Nothing else touched. |
| hunk = two pure insertions | script on the `ch70("Bày mưu: …")` line: base 66db13f1 → bundle-11 = one insert at col 366 (479 chars, actBac «Bạc/Sức -P khi ra tay» IIFE at the front of k:); base → -b-rv31 = one insert at col 655 (229 chars, tsv `tellMarks` concat at the end); base + both inserts == merged line: **True** |
| (3) card on a real build, Fold 755x1000 + iPad 1180x820 (offline build, rv26 preload-skip recipe: hasTouch, SW blocked, http aborted, #kload/#klife/.kroul removed, Q.push(start70)+showModal, touchscreen tap on the route card) | data: every tsv route card on M has both pieces, price first, tell last (Fold 26/26, iPad 22/22 non-twin with a price; the 3 without = «frame», actBac 0 = correct by -e's `P>0`); twins print Sức. Enlarged card Mất row: Fold «Bạc −, … nàng ta nắm chứng cứ về ta +, Chứng cứ −, thiện cảm −, oán +»; iPad «Bạc −−, dấu vết …, … có thể phát hiện …, Bạc −−−, Chứng cứ −, thiện cảm −−, oán ++» → -e price piece first, -b tell piece last, kit order. Same check on the parents: bundle-11 has 0 tell pieces, -b-rv31 has 0 «khi ra tay» pieces (as expected). 0 page errors. Shots looked at (scratch only, deleted). |
| tell-face R1–R8 Fold / iPad (VP=ipad) | PASS / PASS, 0 page errors |
| ev-face-num-scan 16 units (EXTRA=1 FACE=1, fold,ipadAir, default FACE_FAIL) | ALL PASS 22 |
| scheme-bac-face Fold / iPad (scratch copy, viewport 1180x820, not committed) | PASS 409 rows 0 wrong 96 taps / PASS 458 rows 0 wrong 96 taps |
| d-play-b-gate DEV=fold / DEV=ipadAir | PASS / PASS |
| one-core-guard | PASS (fails 0, inline 2606 ≤ 3592) |
| oldsave-r1 (LIVE 66db13f1 offline build → .tmp/old.html) | 16 / 16 |
| kit-std-scan REPORT_ONLY Fold + iPad | PASS, 0 page errors (LIVE same: PASS; INFO «result scene not reached» iPad = scan noise, fixer saw it too) |
| deletions | 0 vs bundle-11, 0 vs -b-rv31 |

Laws touched: 3 (both Mất pieces present and real: strike price = actBac, tell = tellMarks with real numbers on data), 4 (one-core PASS), 7 (signs/words only, no %), 9 (kit card only), 12 (Fold + iPad). None broken.
Note (not a blocker, not from this merge): on Fold the enlarged face compacts long Mất lists to signs, so some text rows (e.g. «dấu vết») can drop to sign form; same kit behaviour on both parents.
