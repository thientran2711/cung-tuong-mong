# REPORT — B FIXER SAVE-FAIL-WARN (session_01N1tNP6Pj5FGKjGNBJE8zTs, depth 1)
PRIORITY #1 CHECK ('không lưu được|khong luu duoc|saveFail|QuotaExceeded|saveblocked'): OD 0 | ledger 0 | claims 8 | main 10 — j6.js:112–116 saveBlocked() (robot10 E-FIX-3) + its callers jcloud writeSlot, jcoopworld snapSave, jcoopthine guest copy, j16 x-write line; dev/test/r10e-saveblocked.js + r10e-savewrite-scan.py | review/* 0. REUSED: saveBlocked(), CTM_WAIT.saveBlocked words, kitNotice (hold / again / sticky options), kitNoticeDrop, the r10e scan + test.
KIT CHECK: reuses kitNotice (§42.2 chip + Tin báo box, §42.2a hold), kitNoticeDrop. No new part, no CSS, no new word.

## Why E saw nothing (2)
1. **Told ONCE.** saveBlocked() called kitNotice with the same id + same line on every refused write; kitNotice drops a repeat of the same line (`again` false → no chip). So the player got ONE 5 s chip at the first refused write and then silence for every later one (E-S5: x540 refused writes).
2. **The one chip was easily lost**: the step that runs the save also posts its own notices (e.g. «Trong cung có hội…»); the newest notice takes the chip, so the save chip could last well under 5 s, or wait behind a card and then be replaced.
3. **3 save writers were silent** (swallowed the error, never called saveBlocked): j1 store.set of the cross-life stores (cung-luanhoi / cung-kiep / ctm-nextlife), j52 pdSet (phúc duyên), jcoopthin host per-room store ctm-thin-d (her cards / patches; a host reload resyncs from it). The r10e scan missed them (and missed every slotPut writer: it only looked at localStorage.setItem / LS.set).
4. Wording CTM_WAIT.saveBlocked exists and prints; not the cause.
5. (E's page was pre-rv26: the cause — the 5 M unpacked save — is gone on LIVE; this branch makes a future failure visible.)

## Fix (3) — LAW 11 table (every save writer)
| writer | calls saveBlocked? LIVE → fix | notice seen? LIVE → fix (Fold 755x1000 + iPad 1180x820) | fix |
|---|---|---|---|
| j6 save (every autosave: jqsave / jspread / jdayq / jnotice / jcloud / jslots / jtsb wrappers all end here) | yes → yes | first write only (≤5 s) → SEEN, HELD under the top bar until writes work; told again each new buổi | saveBlocked: kitNotice hold:true + again at a new buổi |
| jqSaveNow (life start) | via save → same | not seen after the first → SEEN | (same) |
| j1 store.set cung-luanhoi / cung-kiep / ctm-nextlife | NO → yes | never → SEEN | catch → saveBlocked for those 3 keys |
| j52 pdSet ctm-phucduyen | NO → yes | never → SEEN | catch → saveBlocked |
| jcoopthin D.save ctm-thin-d (co-op host resync store) | NO → yes | never → (static) | inner try → saveBlocked |
| jcloud writeSlot | yes → yes | (module-private; static) | — |
| jcoopworld snapSave SNK | yes → yes | (static) | + saveOk on success |
| jcoopthine guest copy ELS | yes → yes | (static) | — |
| j16 Thiết lập › Nạp sổ › Ghi vào ô | own red line → same | SEEN (real taps, both devices) → SEEN | — |
| recovery: a write works again | — | LIVE keeps «Không ghi được sổ» forever, also inside the sổ → fix drops it + writes once more without it | saveOk() |
Same buổi, more refused writes: one line in Tin báo, no chip per write.

## Wording (proposal, NOT changed — VANPHONG is hers)
Live line: «Không ghi được sổ (chỗ cất trong máy bị chặn hoặc đã đầy).» It says what happened, not what to do. There is no in-game «delete a slot» action, so «xin dọn bớt ô lưu» would point at nothing. Proposal (same style): «Không ghi được sổ: chỗ cất trong máy đã đầy hoặc bị chặn. Xin vào Thiết lập › Chép sổ giữ lại bản chép.» — for MAIN to put to her if wanted; one edit of CTM_WAIT.saveBlocked in dev/site/kwait.js.

## Test (4) dev/test/save-fail-warn.js
LIVE 5fb13d60: 17 FAIL (static scan 3 silent; repeat / new buổi / jqSaveNow / 4 cross-life writers / recovery, both devices). Fix: ALL OK (2 runs). MUTATE=1 (saveBlocked back to the LIVE one-shot form): 16 FAIL.
r10e-saveblocked.js hardened: it restored writes before its on-screen check; with saveOk a working write now drops the notice, so the restore moved after the check (2/2 ALL OK).

## Gates (branch review/save-fail-warn 371c5d7f4c34812a2d523c0b92507f0e5b0d0a1b, base LIVE 5fb13d60, one browser at a time)
| gate | result |
|---|---|
| save-fail-warn.js (Fold + iPad) | fix ALL OK ×2 · LIVE 17 FAIL · MUTATE 16 FAIL |
| r10e-saveblocked.js | ALL OK ×2 (hardened, see above) |
| r10e-savewrite-scan.py | 8 writers / 0 silent (LIVE 3 silent) |
| SUL save-unseen-lists.js | PASS 32/32 |
| save-rewind.js | PASS 4/4 |
| oldsave-r1.js (LIVE build save → new) | 16/16 |
| notice: notice-scan.py · notice-late-save.js · kit-notice-hold.js | PASS · PASS fold+iPad · PASS |
| quickcheck ALONE | run 4 **PASS** (render 293/282, tab 492/540, buổi 1660/2596, tasks>200 30/32). Runs 1+3: perf longTaskMaxMs 5045 / 6505 over the ceiling; run 2: q-softlock 4 FAIL on iPad + perf. Checked: q-softlock alone on this build PASS ×2; a probe (saveBlocked throws a page error on first call, not committed) over a perf run showed saveBlocked NEVER runs in the perf lives (no code of this branch runs on a working save except an early-return saveOk), that run PASSED; and in run 4 LIVE itself had a 6595 ms task → the worst task depends on the random life (tú nữ selection cards), not on this branch. |

Files: dev/build/j6.js, j1.js, j52.js, jcoopthin.js, jcoopworld.js; dev/test/save-fail-warn.js (new), r10e-saveblocked.js, r10e-savewrite-scan.py; built index.html / sw.js / assets.json. Tier: save (small, 5 source lines + tests).
Shots: none kept (looked at the Thiết lập › Nạp sổ red line on Fold; chip positions in the test output: Fold [165,160,425×22], iPad [377,45,425×22]).

## REVIEW — B BIG RV save-fail-warn (session_01N1tNP6WtgdQU1y5GyDeSjU, depth 2, fresh opus) · 11/28/2026
PRIORITY #1 CHECK ('save-fail-warn|saveBlocked|kitNotice hold'): OD 0 | ledger 0 | claims 8 | main 10 (j6 saveBlocked robot10 E-FIX-3, r10e test + scan) | review/* 1 (this branch) | archive 0 → reused saveBlocked / kitNotice §42.2a / r10e scan.
KIT CHECK: reuses kitNotice (§42.2 chip + «!» box + Tin báo panel), §42.2a `hold` (KK44, signed, existing), kitNoticeDrop. No new part, no CSS, no new word → LAW 9 OK (no K-request needed).
VERDICT on 371c5d7f: FAIL as pushed (2 faults below) → fixed by the reviewer on **review/save-fail-warn-r2 = 909096b2553bb95592225d45ac045c8736c86c42** (merges of LIVE 18003079, f7ea14b7, 22afefb4).

### Faults found (r1)
1. **A refused cross-life write was dropped within 300 ms (LAW 11, the order's core).** r1 `saveOk()` cleared the notice on ANY working write. Probe: only `ctm-phucduyen` / `cung-kiep` refused (size-dependent quota: small store refused, slot works) → kitNotice called 5×, notice in the list right after each refusal, gone 300 ms later (18 working slot autosaves in 3 s), chip never seen. The test passed only because it refused EVERY write. Same ping-pong for a co-op host (thin store refused, 1 s week-copy snapSave works → chip every step = notice storm).
   Fix r2 (j6): the failure is kept PER WRITER with the buổi it failed in (`SB_SRC` Map); a working write clears its own writer; a working SLOT write also lets go writers refused in an EARLIER buổi (never held for ever); the notice goes when none is left. Every writer passes its own name (`saveBlocked(k)` / `saveOk(k)`: slot, j1 store keys, PD_KEY, thin, coop, guest, ledgers).
2. **11 more silent save writers (LAW 11 family incomplete).** Cross-life stores carried to later lives / shown in Sổ luân hồi swallowed a refused write: store.set cung-colms (Bộ sưu tập), ctm-ge + ctm-gech (Thiên mệnh titles), ctm-kct (kit costume titles), and direct setItem ctm-rare97 (kết hiếm), ctm-arcs, ctm-routes (lối riêng), ctm-emproad, ctm-kyngo (kỳ ngộ), ctm-succ-book, ctm-nr ×2. All told now; r10e scan extended: **16 writers / 0 silent** (LIVE f7ea14b7: 16 / 11 silent).
Not changed: slotEnc/slotDec, save() write count (saveOk is an early return when nothing failed; only a recovery adds the one write without the notice, as r1).

### LAW table (touched laws)
| law | result |
|---|---|
| 7 wording | CTM_WAIT.saveBlocked «Không ghi được sổ (chỗ cất trong máy bị chặn hoặc đã đầy).» unchanged: cổ trang, no %, no English. Fixer's proposal → FOR MAIN (not applied). |
| 9 kit first | §42.2a hold = existing signed part (KK44); no new part |
| 11 whole group | 16/16 writers told (static) + live rows j6 save, jqSaveNow, store.set luanhoi/nextlife/kiep/colms/ge, pdSet, r97Meet, Ghi vào ô; partial-quota row; recovery row |
| 12 two devices | Fold 755x1000@2 + iPad 1180x820@2 shots (chip + Tin báo panel), looked 3×: chip under the top bar, inside the viewport, over no head/figure/number, words whole; hidden under the Tin báo panel (no notice over a dialog). (iPad right page blank in the harness shot = the test loads a fixture with Q=[]; no UI code in this branch.) |
| 4 / 1–3 / 5 / 6 | not touched |

### Gates on 909096b2 (merge of LIVE 22afefb4; one browser at a time)
| gate | result |
|---|---|
| save-fail-warn.js (Fold + iPad, 32 rows) | ALL OK |
| MUTATE=2 (r1 saveOk) | FAIL 2 (row 5b, both devices) ✔ |
| MUTATE=1 (LIVE one-shot saveBlocked) | FAIL 26 ✔ |
| same test on LIVE f7ea14b7 | FAIL 27 ✔ |
| r10e-saveblocked.js | ALL OK |
| r10e-savewrite-scan.py | 16 / 0 silent (LIVE 16 / 11) |
| SUL save-unseen-lists.js | PASS 32/32 |
| save-rewind.js | PASS 4/4 |
| oldsave-r1.js (LIVE build save → new) | 16/16 |
| notice-scan.py · notice-late-save.js · kit-notice-hold.js | PASS · PASS fold+iPad · PASS |
| coop-e2e SWAP0 | r2: 128/143 and 129/153; control LIVE 22afefb4 same hour: 133/152 — the same stall (week-1/2 buổi x:3 «Chờ hảo hữu…», buổi timeouts) on both = pre-existing / slow box, not this branch (no save notice fired in any run; saveOk is an early return when nothing failed). Earlier LIVE f7ea14b7 run 142/143. |
| quickcheck ALONE (909096b2 vs live aecbc267) | QUICKCHECK PASS 563 s · open 1851 ms · old save ok · render 328/279, tab 640/585, buổi 1954/1663, tasks>200 43/48 (new/live, median of 3; run noise — the 78f63fc7 run was 229/273, 407/487, 1205/1436) · core gates + time-spill PASS |

FOR MAIN (wording, hers to rule; do not apply without her): live «Không ghi được sổ (chỗ cất trong máy bị chặn hoặc đã đầy).» says what happened, not what to do; the order's «xin dọn bớt ô lưu» points at nothing (no delete-slot action in game). Fixer's proposal: «Không ghi được sổ: chỗ cất trong máy đã đầy hoặc bị chặn. Xin vào Thiết lập › Chép sổ giữ lại bản chép.» (one edit of CTM_WAIT.saveBlocked, dev/site/kwait.js).
Shots: scratch only (fold-chip, fold-panel, ipad-chip, ipad-panel), deleted with the verdict; none in git.

### Merge onto the newest LIVE 42b55b80
merge-tree: only index.html + sw.js conflict (built-only) = OK; no new save writer in the delta (scan on the merge 16 / 0 silent).
⚠ **LIVE fault found (not this branch; FOR MAIN / kit keeper, BLOCKING for LAW 11 on Fold):** on the merge, save-fail-warn FAILs 9 rows, all **Fold** («notice SEEN»: chip in the DOM, `visibility:hidden`, slot "", parked at 100,100); iPad all OK. Probe with a plain `kitNotice({hold:true})` (no r2 code) on **pure LIVE**: 22afefb4 Fold → visible, slot "under" (165,160); 42b55b80 Fold → hidden. First-parent bisect (41 landings) → **first bad cc86c635** «rules-r1: merge D review/rank-pace-rv2 …»: the stage chip «Kỳ thăng: n tháng · …» (kitPromoChip, jrail.js:112-117, now fed by kitPromoHook) sits at the stage top edge = the band under the top bar where §42.2a puts a HELD chip on Fold, and chipPlace (jnotice.js:143-164) finds no other spot → no chip, only the «!» box. Family: EVERY held notice on the Fold home screen (save warning, «Đã quá giờ» red state, …) is invisible on LIVE since cc86c635. Fix belongs to the kit lane (chipPlace §42.2a held order: allow slot (a)/(a2) in the bar, or treat the promo chip as movable; or retire the stage chip per the MAIN rec in HANDOVER_SESSION9 L422 when the HUD slot lands). Not fixed here (LAW 9: signed kit part, not this lane).
Landing r2 makes nothing worse (LIVE is silent on these writes; with r2 the box carries the warning on Fold until the kit fix, and the chip shows on iPad). After the kit fix, rerun dev/test/save-fail-warn.js on the merge: must be ALL OK on Fold.

VERDICT: **PASS** on review/save-fail-warn-r2 909096b2553bb95592225d45ac045c8736c86c42 → LAND READY (BIG save; ALONE or in the save bundle with save-pid-cards-rv6), with the kit fault above filed FOR MAIN.
