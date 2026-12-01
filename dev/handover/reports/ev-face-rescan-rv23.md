# RV-D-23 — review/ev-face-rescan 2e5931c1 (EV-FACE-RESCAN) — FAIL 1

PRIORITY #1 CHECK: OD law 3 + law 1 + law 4 + law 9 + law 11, OD L2677–2690 | main 705128c6 (LIVE; unit = FF of it, `merge-base --is-ancestor` OK) | review/ev-face-rescan 2e5931c1 (report: reports/ev-face-num.md §EV-FACE-RESCAN; prior RV-D-19 ev-face-num-b-rv19.md) | claims: FOREMAN_D_STATUS 15:26Z SSK row only.
KIT CHECK: reuses kitParse labels «được ngay» / «kèm ngay» (j63 block a), kitHint + jopic kitOptFinal face rows (kr-thanh / Kèm / Bại), dev/kit/KIT_CHECKLIST.md. No new chip / row / frame / CSS in the diff. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **LIVE 0 = branch 0** findings (KIT-STD-SCAN PASS both).

## Unit shape
- 4 commits on LIVE 705128c6. vs LIVE: j72.js +5/−1 (q72o accX), ev-face-num-scan.js +5/−1 (gate acc-hidden), KIT_REQUESTS.md +2. **0 file deletions**. Nothing else is touched.

## Gates (offline build CTM_IMG_BASE="", pictures stubbed because of the CDN 403; index.html / sw.js NOT committed)
| gate | LIVE 705128c6 | branch 2e5931c1 |
|---|---|---|
| forced gate `FACE=1 FACE_FAIL=acc-hidden DLGS_ONLY=<8 T7 trade ids>` fold,ipadAir | **FAIL** Fold 8/8 (iPad 16 = Fold rows + iPad rows, see N1) | **ALL PASS 10** |
| my mutation (built branch index.html with the `kèm ngay` debt piece removed) Fold | — | **FAIL 7** (all with a debt; ak_bien has none and rightly passes) |
| full FACE scan of the 8 units, default FACE_FAIL (ton-nonum, raw-out, ton-paid, missing, sign, acc-hidden), Bạc 20, Fold + iPad | missing 2 (mat: rsv_tin, tin_doi) | **ALL PASS 20**, missing 0 |
| one-core-guard | — | PASS (fails 0, balKeys 932) |
| kit-std-scan REPORT_ONLY Fold + iPad | 0 | 0 (≤ LIVE) |
| oldsave-r1 (LIVE build save → branch, 755x1000 / 1180x820 / 1366x1024) | — | **RESULT 16/16** |
| quickcheck `CTM_LIVE_REF=705128c6` | — | **cannot run offline**: assets.py → ctm-img workers.dev 403 (proxy). Goes to the **lander**. |

## Family (law 11) — every template with T.acc = 8, all covered
grep `acc:` in j72 T7: rsv_tin, off_bac, ak_bien, th_tram, tin_doi, vay_bac, maid_vay, ns_doi = the worker's 8. No other `T.acc` user. All 8 cast + built on both devices.

## Real taps (law 3 after / law 4) — empty quest list, Bạc 20, Fold + iPad (my probe, `opts[0].go()` with state before/after + log)
| unit | «Nhận lời» face (x) said at once | real Δ at the tap | BAL source |
|---|---|---|---|
| off_bac | Bạc +50 · nợ ông một ân | bac +50 | eff.j72.bacAcc 50 |
| vay_bac | Bạc +60 · nợ nàng một ân | bac +60 | bacAcc_2 60 |
| maid_vay | Bạc +30 · nợ nàng một ân | bac +30 | bacAcc_3 30 |
| ak_bien | Tài +3 | tai +3 | taiAcc 3 |
| th_tram | Danh +2 · nợ Thái hậu một ân | danh +2 | danhAcc 2 |
| tin_doi / rsv_tin | Tai mắt: ngỏ lời 1 người · nợ nàng một ân | mat +1 (eyes +3) when the servant accepts; **0 when she refuses** (Fold run 1 rsv_tin, log «… nàng không nhận») = the worker's known OPEN «mách chủ» item | matAcc / matAcc_2 1 |
| ns_doi | Cầm luyện thêm +1 · nợ nhạc sư một ân | addArt("cam",1) (practice point, crsPush) | typed 1 (pre-existing) |
Every face number is printed from the same T.accX that the tap's log prints (one source, law 4 holds for the unit). Wording is cổ trang, no %. The odds word comes from the card's own ladder.

## FAIL items
1. **Law 3: «được ngay» is drawn as «Thành» on every ODDS card, so a sure, immediate gain reads as a success-only result.** The x string is right («được ngay: Bạc +50 · kèm ngay: … · thành: …»), but the hint-drawn face (kitHint → jopic kitOptFinal) has no either-way block: kitHint puts an `l:"ngay"` item into `(od?win:sure)` (jk2b L398), so on a card with odds it lands in the green Thành row next to the later success pieces.
   - Repro (branch build, my probe shots, scratch only): **Fold 755x1000 off_bac** («Vững»): Thành «Bạc ++, thiện cảm +++, Hàn lâm học sĩ … nợ ta một ân», Kèm «ta nợ ông một ân», Bại «…». **iPad 1180x820 th_tram** («Vững»): Thành «Danh ++, Thái hậu: thiện cảm ++, Thái hậu nợ ta một ân». The tap gives Bạc +50 / Danh +2 AT ONCE, whatever the later result. Same on ak_bien, ns_doi, and tin_doi / rsv_tin when the odds are not «Rất vững».
   - The «kèm ngay» debt is fine: it shows in the Kèm row on odds cards.
   - This is a kit gap (kitParse already has the «Được ngay» row, block a; kitHint does not), so per LUẬT KIT TRƯỚC the worker must NOT draw around it. **Fix (no code):** (a) file a KIT REQUEST (new K-HINT-NGAY, or item (e) of K-HINT-WINLOSS): «a `được ngay:` piece on a hint-drawn odds card stands in its own either-way row (Được ngay / or Được above Thành·Bại, like kitParse block a), never inside Thành»; (b) in the report, move the j72 T7 row from **CLOSED** to «data done (x right, tap = face numbers); face label waits K-HINT-NGAY». (c) Correct the report's «before» column: on LIVE the card BODY already printed it (T.tr «Nhận lời: ngay Bạc +50, ngươi nợ ông một ân», all 8 templates). What was missing was the CHOICE face, not «only the log after the tap».

## The 2 new KIT REQUESTS — real kit faults, not D data in disguise
- **K-HINT-WINLOSS: real.** (a) Code: kitHint only adds `win` losses to `bad` when `M.pre`, so on a rolled odds card a loss written under «thành:» is dropped. (b) kitHintSign default sign 1 for 0. (c) no KIT_HINT_MAG group for art names. (d) another person's stat read as hers. All four are in jk2b kitHint, and the data strings are right. Note: (c) means ns_doi's «Cầm luyện thêm +1» is dropped from the face today. The gate reads x, so it does not see that (N1).
- **K-TON-REL-2: real.** I reproduced it on LIVE 705128c6 (Fold): rd:rc-ch-o07#open «Nhận lỗi, xin một dịp khác» → finding `missing th −3` (face Tốn Danh only); rd:rc-ch-o13#open «Nhờ … trả, ngươi ở trong cung» → `missing th −3`. The data names the price (BAL c th); the kit Tốn pass drops it when a stat sits in the same row.

## Notes (not blockers)
- N1 gate: acc-hidden checks the option's x STRING, not the drawn face. That is why item 1 and K-HINT-WINLOSS (c) pass it. And ROWS is not reset per device, so the iPad count includes the Fold rows (LIVE iPad 16 = 8 + 8): an iPad fail is not independent. Suggest a DOM read of the button rows (as FACE does) once K-HINT-NGAY lands.
- N2: «Nhận lời» when q.a is full (Q72CFG.max) logs «đang bận…» and gives nothing, while the face now promises «được ngay …». Offers are gated by q72CanOffer, so this needs a queued 2nd/3rd offer; rare. Pre-existing go() behaviour. For D: either grey «Nhận lời» with the reason (kitOff) or keep the card until a slot frees.
- N3: sure cards (vay_bac, maid_vay: no odds word) show the later quest results as certain «Được / Mất», with the debt inside Mất. This is pre-existing kitHint sure-card behaviour; for keeper B alongside K-HINT-WINLOSS.
- N4: law 4, pre-existing D data: vay_bac title «Vay {A} 60 bạc» and tr «trả 66 bạc» are typed numbers (should print bacAcc_2 / its repay rule); ns_doi «+1» and addArt("cam",1) are typed too.
- N5: the Tai mắt refusal risk (rsv_tin / tin_doi) is the worker's own OPEN «mách chủ» family; reproduced (mat 0 + «nàng không nhận»).
- Looked at (scratch, deleted): Fold + iPad face of all 8 cards, pictures stubbed. Nothing in git or on the CDN.

## Verdict
**FAIL 1 review/ev-face-rescan 2e5931c1.** The code and data are right (8/8 taps = face numbers, gate bites LIVE and my mutation, one-core, oldsave, kit-std ≤ LIVE). It fails on item 1 only, which needs one KIT_REQUESTS line plus the report status fix. After that, re-review is a doc check; no re-run of the gates is needed.

## RV-D-23 r2 — reviewer fix + Lesson 5 ruling (FOREMAN D c5 order 15:40Z) — PASS review/ev-face-rescan-rv23 be480ae9
- Reviewer fix (doc only, no code): **K-HINT-NGAY** filed in dev/kit/KIT_REQUESTS.md on review/ev-face-rescan-rv23 **be480ae9** (one commit on 2e5931c1, FF of LIVE 705128c6, 0 deletions; vs LIVE j72 +5/−1, scan +5/−1, KIT_REQUESTS +3). reports/ev-face-num.md (handover): j72 row CLOSED → «DATA DONE, face label waits K-HINT-NGAY»; «before» corrected (the card body T.tr already printed the at-once gain on LIVE; the CHOICE face lacked it).
- **Lesson 5 (never land worse than LIVE waiting on kit): NOT worse → PASS.**
  - LIVE choice face: the gain was absent and the debt was absent. She read the option as giving only the later Thành pieces, and «Nhận lời» looked free of any bond.
  - Branch choice face: every piece the tap gives is now named with its mark. The debt (a real loss: a later refusal costs double) is newly visible in the Kèm row, correctly labelled. Only the gain's condition label is off (in Thành, not either-way).
  - The card body directly above the choices still says «Nhận lời: ngay …» (the exact number, unchanged from LIVE), so the «at once» fact is on screen at the same moment. Nothing that was right on LIVE became wrong; the face moved from hiding a gain and a loss to naming both.
  - A D-side fallback (keep the gain out of the hint) would hide a real gain again (law 3) for no gain in accuracy, so none is ordered.
- **Verdict r2: PASS review/ev-face-rescan-rv23 be480ae9** (FF of LIVE 705128c6). Lander: quickcheck (offline 403 here). K-HINT-NGAY / K-HINT-WINLOSS / K-TON-REL-2 → keeper B; N1–N5 stand as notes.
