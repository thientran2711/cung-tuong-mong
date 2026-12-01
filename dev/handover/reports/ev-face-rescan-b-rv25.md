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
