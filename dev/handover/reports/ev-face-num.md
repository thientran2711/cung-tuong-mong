# EV-FACE-NUM — law-3 choice-face family (report + HANDOVER) — review/ev-face-num 2c761e2a (from LIVE 482f9c25)

PRIORITY #1 CHECK: OD L2677–2678 (owner 26/11 ~21:55Z–22:02Z: Tốn exact; Được / Mất / Thành / Bại marks only, Bạc and Sức included; numbers only in the result card + Sổ ghi) | OD L477 (hints clearer with Tâm cơ / Tai mắt) | main: jk2b kitMk / markTxt / kitHint, dev/test/act-audit.js (tap + Δ compare), review/ev-choice3-r2 ev-choice3-scan.js (cast code reused) | review/ev-pop-clamp finding F | claims: this row only.
KIT CHECK: reuses the kit rows (kaRows .kr-ton/-thanh/-bai/-duoc/-mat/-kem), kitMk / BAL.mark.cut, kitHint; no new UI part.

## Premise corrected (foreman confirmed 04:04Z)
rd:thd_sach#7 «Nhờ người dò kẻ đốt»: Tốn Bạc 20, Bại «Bạc −» = canon (OD L2678). Real tap: failure takes Bạc 30 = Tốn 20 + 10, kitMk(−10) = «−» → face and tap agree. No numbers were added to outcome rows (laws 14/16).

## The canon-consistent family checked (scan dev/test/ev-face-num-scan.js, FACE=1)
Every choice of every DLGS_DATA card (j72 j68 j7 j70 nr rd, EXTRA units; cast code = ev-choice3-scan) is tapped twice (j1 roll() forced Thành, then Bại; a sure choice once), its kit rows read from the DOM (#modal button[data-m]), every stat's real Δ recorded. Checks: ton-nonum (Tốn piece without its number), raw-out (a digit on an outcome row), ton-paid (Tốn ≠ paid), missing (a stat moved, face silent), sign, band (mark ≠ kitMk of the real Δ — informational: clamps / clarity lv), phantom (mark, no move — informational: deferred quests).
act-audit.js rowsOf now also reads .kr-thanh / .kr-bai (additive) so its door / act-surface runs carry the same rows (run `node dev/test/act-audit.js <url> out.jsonl 755x1000@1 cao,hh`; post-processing not written yet — see handover).

## Results (Fold 755x1000, DLGS_STEP=25 sample, 108 units / 74 cards / 294 taps, after parser fixes)
| check | count | what it is |
|---|---|---|
| ton-nonum | 0 | — |
| raw-out | 0 digits; 1 number in WORDS | j7 fire «<HH> thiện cảm +bốn mươi» → KIT REQUEST K-NAMED-REL-MARK |
| ton-paid | 0 (8 before = scan bug: button order ≠ option order, fixed via data-m) | — |
| missing | ~25 cards | (a) **kit cut**: kitHintCut keeps 2 gain + 2 loss pieces; lv 0 keeps 1 failure piece (j7 guardrumour Bại «Sủng −», Danh −6 hidden; j7 fire Sủng hidden) → KIT REQUEST K-HINT-CUT; (b) data: an applied stat typed in code and not in the option's x (j7 fire Sủng +3 / rel 40 — FIXED here: BAL.eff.j7.fireSung / fireRel, x shows it); (c) NOT YET TRIAGED: rd:rc-*#open / rd:cnv_mat#7 / rd:bd_* Đức/Danh/Sủng −2..−4 and «Chủ tin» vs S.hh, j7:guardrumour «Tìm kẻ tung tin» hh −10, j7-045 / j7-070 |
| band | ~30 | mostly Sức +3 shown «+» (kitMk vs stat-pace / face built from fx) and clamps (Sủng 9 → 0) — informational |

Before / after (j7 fire «Lao vào cứu người», success): LIVE x = «… thiện cảm +40, Danh +6» and apply sung:3 typed (law 4, not on card); branch x = «… thiện cảm +40, Danh +6, Sủng +3» from BAL. The FACE still shows 2 pieces until K-HINT-CUT lands (kit keeper) — honest: the visible fix waits on the kit.

## Tests
one-core-guard PASS (fails 0). 0 file deletions. index.html NOT committed (offline box builds with an empty CDN base) → rebuild on merge.
NOT DONE (context rollover): full-family run (DLGS_STEP=1, ~2700 units ≈ 4 h), Fold/iPad real-tap shots ×3, oldsave, kit-std-scan, mutation proof.

## Findings / asks
- KIT REQUEST K-HINT-CUT and K-NAMED-REL-MARK filed in dev/kit/KIT_REQUESTS.md (branch) — FOR FOREMAN B keeper.

## HANDOVER (successor)
1. Worktree: `git worktree add /home/user/wt/ev-face-num review/ev-face-num` (sparse as START rules); build offline `CTM_IMG_BASE="" bash dev/site/build_site.sh` (do not commit the built index.html).
2. Run `STUB_CDN=1 FACE=1 FACE_SHOW=200 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold` (≈1 h), then ipadAir. Findings JSON: <out>/ev-face-num-fold.json.
3. Triage the «missing (c)» list: for each, read the option's data (x vs go/apply/fx) — a typed / unlisted applied stat = fix at source (BAL key + x), like j7 fire; a road-chapter END fx applied on the last hồi tap or a world tick = scan noise (add an exclusion).
4. Doors / act surfaces: post-process act-audit jsonl (card rows ton/thanh/bai/duoc/mat/kem vs d) with the same checks.
5. Deliver Fold 755x1000 + iPad 1180x820 shots of j7 fire / guardrumour faces, oldsave, kit-std ≤ LIVE, mutation (e.g. revert fireSung → scan lists it again).
ctx ~62 % (rolled).

---
# EV-FACE-NUM-2 (successor, session_01964izFWNvYxyMYGxtXyouA) — review/ev-face-num e369c40c (from LIVE 482f9c25, LIVE unchanged → no merge)
PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 | main 482f9c25 (j3 chooseM / showModal bạc gate, jgrey kitOff + kitWhySuc already in kit, jnolock DOM «Lui» net) | review/ev-face-num 2c761e2a | claims EV-FACE-NUM-2 row (this session).
KIT CHECK: reuses kitOff / kitWhySuc (jgrey), jnolock net, kaRows / markTxt (read only). No kit code edited (law 9); 2 new KIT REQUESTs filed.

## Done
1. **Foreman add-on RV-D-14 N2 (cost above what she holds)** — Bạc was already gated in the core (j3 showModal + chooseM); **Sức was not** (j67 rd:rc-nc-o14 «Tốn Sức 20» at Sức 14 took 14). Fix at source, ONE rule for every dialog option: j3 `optWeak(c)` (sure fx.suc above S.suc) → road greyed with the kit reason «thiếu 6 sức (cần 20, có 14)» (kitOff + kitWhySuc), chooseM and the co-op thin guard refuse it, it reopens when she has the Sức, an all-Sức-short card gets the jnolock «Lui» leave. Test `dev/test/suc-gate.js` PASS 7/7; MUTATION: on the build without the gate it FAILS 3 (greyed / refuse / Lui).
   NOT gated (decision for foreman): Tai mắt / Sủng / Danh / Đức costs at the floor (e.g. rd:td_an#7 «Tốn Tai mắt 1» at Tai mắt 0 takes 0) — standings / counts, gating them would grey many decline roads; no kit «thiếu tai mắt» reason exists.
2. **(c) triage, fixed at source**: j7 doctorblack «Diệt kẻ tống tiền» failure Danh −5 was typed (law 4) and not on the card → BAL.eff.j7.doctorDanh, Bại row «Danh −…» first (lv 0 keeps the first failure piece). jagacts3 «Cài tai mắt · nặng»: success-only price written «tốn 30 bạc» read as «Bạc +» on Thành → «Bạc −…»; failure Danh (X.l) now named on Bại.
3. **Scan noise, documented exclusions** (ev-face-num-scan.js): (a) the test state held Sủng 0 → «Tốn Sủng 4» took 0 = 37 false ton-paid + their phantom «missing» gains → standings raised to ≥30 before the tap; (b) Hoàng hậu / Thái hậu thiện cảm moved by a row naming the person = named (amount in words = K-NAMED-REL-MARK).
4. **Doors / act surfaces**: `dev/test/act-face-sum.py` post-processes act-audit jsonl (ton-nonum / raw-out / ton-paid / missing). Fold, scenarios cao,hh: 962 tapped runs · ton-nonum 0 · raw-out 10 · ton-paid 5 · missing 9 (before the jagacts3 fix).
   raw-out root cause = KIT: j1 sgStat writes «Sủng +2» (SG_NB marker) and markTxt needs a plain space → **KIT REQUEST K-MARK-NBSP**; grouped `button.card.kcard` (Dâng tài nghệ ▸ Múa trong yến tiệc) never goes through kaBody → «Tốn Sức -20», «Thành Sủng +8 · Danh +6» → **KIT REQUEST K-MARK-KCARD**. Both in dev/kit/KIT_REQUESTS.md (branch) — FOR FOREMAN B keeper.

## Numbers (Fold 755x1000, DLGS_STEP=6, 2c761e2a → e369c40c re-run of the 46 flagged cards)
| check | before (full STEP 6) | after (46 flagged cards) |
|---|---|---|
| ton-nonum | 0 | 0 |
| raw-out | 0 | 0 |
| ton-paid | 41 | 4 (all «Tốn Tai mắt 1» at Tai mắt 0 — floor, see 1) |
| missing | 71 | 18 |
| sign | 2 | 0 |
Remaining missing (OPEN, successor): K-HINT-CUT lv 0 (j7 guardrumour «Xin Hoàng thượng tra xét» Danh −6; «Tìm kẻ tung tin» hh −10); rd data: rd:ch_co#4 / rc-ch-o07 / rc-ch-o13 / rc-nc-o08 Thái hậu −3..−9 not on face, rd:dtq_ngua#4 Hoàng hậu −6, **rd:cnv_mat#6 «Giờ Tuất đến rừng mai» Sủng +10 (f:"meet" fx not on the face, only words «ngài thấy ngươi đến» — j67 road engine f→fx face)**, rd:tt_oan#6 Sức −3, rd:tm96a#arc Sức/Đức/Tài +2..3 (arc END fx — likely noise, check). act surfaces: «Thỉnh an Thái hậu / Hoàng hậu», «Xin rút thẻ bài» Bạc +15 hidden, «Hối lộ Kính sự phòng» / «Nhờ Thái hậu nói giúp» / «Phát bạc…» paid Tốn −15 net (same +15: source not found — a tick or a refund), «Bắt mạch» door Sức −5 with no row read. A greyed card shows «Được Danh 0» (stat-pace spSee at the rank ceiling prints 0 — a digit on Được).
The full iPad face scan was stopped (it ran on the pre-fix build); NOT re-run.

## Gates
one-core-guard PASS (fails 0) · oldsave-r1 (main build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16/16 · kit-std REPORT_ONLY (Fold + iPad) total 16 ≤ baseline 28 (X06 12, X08 4; X06 = court tab kbtn.kppb bare ladder words — files not touched here; LIVE run for comparison NOT done) · 0 file deletions · index.html NOT committed (offline build, empty CDN base) → rebuild on merge.
Shots (scratch, not in git, CDN not used): Fold 755x1000 + iPad 1180x820 of the Sức-short card (greyed «Tự đi dò la», «Ngồi chờ tin» open), looked at; HUD in the shot is stale (test sets Sức after the HUD draw). j7 fire / guardrumour face shots NOT taken (the small shot script did not cast EVI cards; the fire face waits on K-HINT-CUT anyway).

## HANDOVER (next)
1. rd engine face for `f:` effect kinds (cnv_mat#6 meet Sủng +10) and the Thái hậu / Hoàng hậu losses of the rd list above — read j67 f→fx; fix at the engine so every road option shows its f stat.
2. Find the Bạc +15 on 2-khắc acts (probe: S.bac setter stack during the act tap; scenario cao of act-audit).
3. After K-HINT-CUT / K-MARK-NBSP / K-MARK-KCARD land: re-run `STUB_CDN=1 FACE=1 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold` then ipadAir, and act-audit + act-face-sum.py.
ctx ~55 % (finish: push + report).

---
# EV-FACE-NUM-3 (successor, session_01964izDTS1JnRCWWWLz5Bed) — review/ev-face-num-b 88db360c (from e369c40c; review/ev-face-num untouched)
PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 (Tốn exact; Được/Mất marks; numbers only in result card + Sổ ghi) + law 4 | main 482f9c25 (LIVE since 63dbf936; not merged here) | review/ev-face-num e369c40c (RV-D-16) — reused j3 optWeak / kitOff / jnolock net, ev-face-num-scan.js, act-audit.js, act-face-sum.py, suc-gate.js shape | claims EV-FACE-NUM / -2 rows + this row.
KIT CHECK: reuses kitOff (+ data-kneed reason chip), kitWhySuc, jnolock «Lui» net, kitParse / kaRows marks (read only). No kit code edited (law 9); 1 new KIT REQUEST (K-TON-REL).

## OPEN list worked (whole family each)
| item | finding (root cause) | fix | before (e369c40c) | after (branch) |
|---|---|---|---|---|
| (a) rd:cnv_mat#6 «Giờ Tuất đến rừng mai» Sủng +10 | NOT a face fault: a maid's «Hoàng thượng để ý» (S.nt) IS her Sủng (jagmaid ONE FACT §3.4: S.nt is a getter alias of S.sung while she is a maid); the face says «Thành Hoàng thượng để ý +++» | scan reads «Hoàng thượng để ý» as Sủng when the alias is on (whole family: every maid road with w:{nt}) | missing 1 | 0 |
| (b) rd Thái hậu losses (ch_co#4, rc-ch-o07, rc-ch-o13, rc-nc-o08) | data is right: the option's BAL c holds th −3..−9 and dilLine prints «Tốn Thái hậu → ta: thiện cảm 7»; the KIT hide-out pass (jk2b kitHideOut, kit-ton-row-2) drops a liking price from Tốn and leaves «Tốn: không» | **KIT REQUEST K-TON-REL** (B keeper) — no data change | missing 4 | 4 (waits on kit) |
| (b) rd:dtq_ngua#4 Hoàng hậu −12/−4 | not reproduced in 3 re-runs (PROBE_K=hh shows no S.hh write in the tap); a world event in the same tap (the face-scan forces only the first roll) | none (noise) | missing 2 | not reproduced |
| (b′) road helper (RDHP «Nhờ …» options) | the helper's REFUSAL takes BAL.road.hp.noC (Sức −3) and SABOTAGE takes BAL.road.hp.sab.duc (Đức −3); the card showed only the willingness word | jroad PEND.j67 wrapper adds a «kèm» piece «bị từ chối thì Sức -3 · bị phá ngầm thì Đức -3» from BAL (fmt) to every tagged option (whole RDHP family, ~200 options) → face «Mất Sức −, Đức −» | rd:tt_oan#6 missing Sức −3 / Đức −3 | 0 |
| (c) hidden Bạc +15 on 2-khắc acts (Thỉnh an Thái hậu / Hoàng hậu, Hối lộ KSP «paid 15», Phát bạc «paid 20») | stack probe: the act's walk to the place (goTo → jtq14 note «go») finishes a CHAPTER QUEST «Việc ma ma dặn» → apply({bac: BAL.st14.q.bac}) = +15, its own log «Xong việc «…» … Bạc +15» + result row «Được Bạc +15» — the quest's reward, not the act's | act-audit counts it (q14.bac, from the jtq14 log line); act-face-sum takes it off the Bạc delta | missing 2 + ton-paid 2 | 0 (act-audit cao Fold: ton-paid 0 · missing 1) |
| (d) costs above held in Tai mắt / Sủng / Danh (FOREMAN D: gate them) — family = every stat the core clamps at 0 | j1 apply clamps sung/danh/duc/tamco/tai/sac at 0 and Tai mắt is a real list: «Tốn Danh 2» at Danh 0 took 0 | j3 optWeak now returns the first short stat of OPT_WEAK_K (suc, mat, sung, danh, duc, tamco, tai, sac; Sủng in its real sgReal size); greyed with kitOff + reason «thiếu n danh (cần n, có m)» (Sức keeps kit kitWhySuc); chooseM + co-op thin guard refuse; jnolock «Lui» on an all-short card. New test dev/test/stat-gate.js (8 stats × 6 checks) | stat-gate on e369c40c: FAIL 28 (MUTATION) | stat-gate PASS 49/49; suc-gate PASS 7/7 |
| (e) rd:tm96a#arc (Thanh mai trúc mã arcs tm96a/b/c) Sức/Đức/Tài +2..3 with «Được: không» | j96 PEND.j67 wrapper wiped every tm96 line to «tốn: …» only (old «choices show only their cost» line — overwritten by law 3 + OD L2678) | keep the j67 line (Tốn exact + Được/Mất marks); the arc's hidden heart / tình / suspicion numbers (adj96) stay off the card; rare choice keeps its own line | missing 4 | 0 |
| (e) j92 wdframe «Bị vu trộm đồ» (same «only their cost» family) | «Nhận lỗi, xin khoan hồng» takes Danh −5 sure, the two clearing roads take Danh −10 · Sủng −5 on failure — none on the face | lines name Thành «minh oan» / Bại «Danh −−− · Sủng −− · mang tội ăn trộm, bị phạt» / Kèm «trả lại đồ · Danh −−» from BAL.eff.j92 (fmt) | hidden | named |
| (e) remaining | «Bắt mạch» door Sức −5: act-audit reads no rows of that tiered door card (reader limit; the door rows belong to D-CHAIN door work) — OPEN. «Cài tai mắt · nặng» Hoàng hậu −9 on success: act-audit forces EVERY roll, a world roll moved it (tmTake touches no S.hh) — not reproduced in the face probe, OPEN/noise. raw-out «Sủng +2/+3/+4» on Giả bệnh / Múa / Giả mang thai = K-MARK-NBSP / K-MARK-KCARD (B). jkc (pre-palace) kcO events still show cost + hint words (KCH) — not scanned by the DLGS families, OPEN. | — | — | — |

## Full face scan (DLGS_STEP=6, branch 88db360c)
| run | taps | ton-nonum | raw-out | ton-paid | missing | sign |
|---|---|---|---|---|---|---|
| before: Fold full STEP 6 on 2c761e2a (EV-FACE-NUM-2 table) | — | 0 | 0 | 41 | 71 | 2 |
| before: Fold, e369c40c, the 46 flagged cards (EV-FACE-NUM-2) | — | 0 | 0 | 4 | 18 | 0 |
| branch Fold full STEP 6 (307 cards) | 1207 | 0 | 0 | 7 | 16 | 0 |
| branch iPad 1180x820 full STEP 6 (308 cards; first iPad full run) | 1207 | 0 | 0 | 6 | 20 | 0 |
| branch, the 21 flagged cards re-run after the scan skips roads greyed by the new cost gate (the 7/6 ton-paid were all refused taps on greyed roads: «Tốn Tai mắt 1» at Tai mắt 0, «Đức 6 … Tai mắt −») — Fold | 90 | 0 | 0 | **0** | 10 | 0 |
| same — iPad | 90 | 0 | 0 | **0** | 8 | 0 |

Remaining missing (all named, none data-typed): Thái hậu thiện cảm price dropped by the kit hide-out pass ×4 cards (ch_co#4, rc-ch-o07, rc-ch-o13, rc-nc-o08) → **K-TON-REL**; j7 guardrumour Danh −6 / Hoàng hậu −10 → K-HINT-CUT (open); rd options whose Thành is «Tai mắt: ngỏ lời n người» (bd_tuc#10, muoi_hoi#4, nc_tuc#7, ch_bi#10, td_ke#5) move Hoàng hậu thiện cảm in some runs only — the approached servant may refuse and report to a mistress (jagknow tmNo «bẩm lại với chủ»), a person reaction not on the face → OPEN (needs a «người ấy có thể mách chủ» piece from the Tai mắt engine, next worker); j72 tin_doi «Nhận lời» Tai mắt +1 → OPEN.
act-audit cao Fold (branch build before the F1 fold): 452 tapped runs · ton-nonum 0 · raw-out 6 (K-MARK-NBSP / K-MARK-KCARD) · **ton-paid 0** (was 5) · **missing 1** (was 9; left: «Bắt mạch» tier door, reader limit) — the Cài tai mắt Hoàng hậu −9 did not come back (noise of the force-every-roll audit).

## Gates
- one-core-guard PASS (fails 0) · oldsave-r1 (e369c40c build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16/16 · kit-std REPORT_ONLY Fold + iPad: branch 16 (X06 12, X08 4) = e369c40c 16; a 2nd branch run caught one X19 (a ksfl «Hoàng hậu → ta: thiện cảm +1» stat-fly over a random ring result on iPad, untouched code) → 17, flaky · 0 file deletions · index.html NOT committed (offline build, empty CDN base) → rebuild on merge.
- MUTATION: stat-gate.js on the e369c40c build FAILS 28 (only Sức gated there); the face scan on e369c40c for rd:cnv_mat#6 / tm96a#arc / tt_oan#6 → missing 5, branch → 0.
- Real taps / look (scratch, not in git, CDN stubbed → card pictures blank): Fold 755x1000 + iPad 1180x820 of rd:tm96a#arc (cards now «Được Sức + / Đức + / Tài +»), rd:tt_oan#6 («Nhờ cha lo» Mất «Sức −, Đức −»), and the same card at Danh 0 («Nhờ cha lo» Tốn Danh 2 greyed). Looked 3×. (Fold shot: the day banner «Ngày 1» sat over the card row for a moment; HUD on Fold stale — the test sets the stat after the HUD draw.)

## FOREMAN add-ons folded in (listed separately for the delta reviewer)
- **RV-D-16 F1** (reports/ev-face-num-rv16.md, jagacts3.js:27): «Cài tai mắt · nặng» Bại now «Danh ${balSg(X.l.danh)}, không mất bạc; …» → face «BẠI Danh −−» (kit lv-0 keeps the first failure piece) — commit 7b903f22. Same family scanned (grep of every thành/bại/hỏng/kèm clause opening with a no-loss phrase before a real loss): j10 «Cài người vào cung …» Bại «nàng nắm n chứng cứ, không mất bạc», jsrvroad bạc road Bại «<tên> thiện cảm -n, không mất bạc»; jffav «hỏng: không mất gì, được khen lễ độ» is a gain (kept).
- **LIVE 63dbf936** merged by reusing RV-D-16's merge review/ev-face-num-rv16 70fe0307 (KIT_REQUESTS union; my K-TON-REL row kept) — commit 88db360c; LIVE is an ancestor, 0 deletions vs e369c40c. Gates re-run on the merged build: stat-gate PASS, suc-gate PASS, one-core PASS, oldsave 16/16, kit-std 16.

## KIT REQUESTS (FOR FOREMAN B keeper)
K-TON-REL (new, dev/kit/KIT_REQUESTS.md); still open from before: K-HINT-CUT, K-NAMED-REL-MARK, K-MARK-NBSP, K-MARK-KCARD.

## HANDOVER (next)
1. After K-TON-REL / K-HINT-CUT / K-MARK-NBSP / K-MARK-KCARD land: re-run `STUB_CDN=1 FACE=1 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold` then ipadAir, and act-audit cao + act-face-sum.py.
2. OPEN: Bắt mạch door rows (act-audit reader), jkc kcO cost-only events, ev3 «>3 choices» FAIL lines in this scan come from EV-CHOICE3's bạc-twin fold (not this unit).
3. Tools: PROBE_K=<stat> (stack of every write of that stat during a face tap), PROBE=2 (option j67 / x / fx / dilLine), SHOT=1 SHOT_SET=k=v.
ctx ~58 % (finish: push + report)

# EV-FACE-NUM-4 (fixer, session_01964izDfw5qoSGYhs5SoUnX) — review/ev-face-num-b 6322ab56 (88db360c + RV-D-18 F1 fix + LIVE 0a9925ca merged)
PRIORITY #1 CHECK: OD law 3 + law 6 + law 11 | main 0a9925ca (LIVE, D bundle-5b) | review/ev-face-num-b 88db360c (RV-D-18 FAIL 1, reports/ev-face-num-b-rv18.md) | reused: jnolock «Lui» net (kitCancelIx / closeModal path), j3 optWeak gate, stat-gate.js / suc-gate.js shape, ilback-tap.js life setup, RV-D-18's ARC67 road-0 walk | claims EV-FACE-NUM-3 archived, this row.
KIT CHECK: no kit part added or changed; the «Lui» leave is the existing kit ✕ (KIT_CLOSE_W) + kitNotice «Lúc này không còn việc để chọn — Đóng thẻ này; khi đủ điều kiện, việc sẽ mở lại» (now true for story steps). kit-std REPORT_ONLY Fold + iPad: branch 16 (X06 12, X08 4) = LIVE 0a9925ca 16 (same rules).

## F1 fix (FOREMAN D decision: keep the gate, «Lui» hands a waiting card back)
- ONE rule at the ONE close path (dev/build/jnolock.js): `kitNlBack(m)` — when a card leaves Q with no road taken (closeModal: «Lui», ✕, Esc, tap-out; and the co-op host's `i:-1`, jcoopthin pick), its engine's hand-back `NL_BACK[pid](pp)` runs. A co-op guest's mirror card (m.thin) is skipped (the host hands back).
- j67 (`NL_BACK.j67`): clears `A.cur`, keeps `A.nb` = that beat (step / hist / Lợi thế unchanged). Covers the whole family that shares A.cur: main story, phụ tuyến (S.st.X), rd road chapters incl. the DLGS rd cards, j96 / j97 rare / jroad RDHP / jstory pledge wrappers. Then storyActs67 deals «Mệnh truyện» again (a servant: a67Month fires it), and the chapter deadline (a67Month, `!A.cur`) can close the chapter as before.
- jkc3 (`NL_BACK.kc3`, home chapters): frees A.cur (kc3Fire already re-picked; now explicit).
- Family scan (static, part S of the test): every PEND validator that refuses a card unless a marker equals a pp field = **j67, kc3** → both have a hand-back. Other card families (j68 / j7c / vase / tuyen / doors / dialogs) keep no waiting marker: «Lui» skips that one scene and the game moves on (RV-D-18 N2, unchanged; a door re-opens from Hành sự).
- Restack: merged LIVE 0a9925ca; the j3.js conflict resolved keeping both (optWeak helpers + LIVE's showModal head with `ev3Fold(m)`). **Fold check** (RV-D-18 handover 2): `ev3Can` (jev3) did not know the new cost gate, so a folded bạc-twin button could show a variant greyed by Danh while its twin was payable → `ev3Can` now treats `optWeak(c)` as not payable; the fold shows the payable twin (test part F).

## Test dev/test/nl-back.js (new) — before / after
| check | 88db360c (MUT=1) | branch 6322ab56 (LIVE merged) |
|---|---|---|
| S static: waiting families with a hand-back | (source of branch) | j67 + kc3, missing 0 |
| P pt_hai_10 s2 at Tâm cơ / Sủng / Danh 0, real mouse tap on «Lui» | A.cur s2 stays, no «Mệnh truyện», deadline never closes — **FAIL 4** | A.cur null, A.nb s2, «Mệnh truyện: Không có nhật ký» dealt again, the beat returns with 3 roads open once she holds enough, deadline closes the chapter «(bỏ dở)» — PASS |
| R robot, all 8 gated stats 0, every ARC67 arc (road-0 walk), each dead beat closed by a click on the drawn «Lui» | 1371 dead / 3239 beats, **frozen 1371** (rd openers 223 frozen) | 1376 dead / 3263 beats (740 arcs), **frozen 0** (rd 224 / 0) |
| F bạc-twin fold, bạc road greyed by Danh 0 | — | shows «…, không dùng bạc» |
(Dead counts are higher than RV-D-18's 492 because Sức is zeroed too; the walk is random per run. R err 3 = exceptions inside 3 road-0 option side effects of the walk, not in the close path; 0 page errors.)

## Gates (offline build, CTM_IMG_BASE="", CDN 403 → pictures stubbed)
- stat-gate PASS 49/49 · suc-gate PASS · one-core-guard PASS · oldsave-r1 (LIVE 0a9925ca → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16/16 · kit-std 16 = LIVE 16 · 0 file deletions vs LIVE and vs 88db360c · 0 page errors.
- Real taps + look 3×, Fold 755x1000 and iPad 1180x820 (scratch /home/user/wt/efn4-shots, not in git / CDN): (1) pt_hai_10 «Kiểm cống · Hồi 2» three roads greyed (Tốn Tâm cơ 1 / Sủng 2 / Danh 3), only ✕ + «Lúc này không còn việc để chọn»; (2) after ✕ the board is free (Hành sự list); (3) the same hồi back with its three roads open after the stats return. Card pictures blank (CDN stub).
- index.html / sw.js / assets.json NOT committed (offline build) → rebuild on landing. quickcheck not run (needs the CDN index, same as RV-D-18).
- Flake note: in one of 4 runs the first `vis()` wait did not get the card on screen on the 88db360c build (life-start overlay timing); re-run passed the draw.

## HANDOVER
Nothing open from F1. Still open from RV-D-18 notes: N1 (kitParse «Kèm» after first failure piece → KIT REQUEST B), N3 (K-NAMED-REL-MARK), N4 (K-MARK-NBSP / KCARD), N5 (Tai mắt door Bại summary, D-CHAIN), N6 (Sức cost to exactly 0 → BAL.nolock.keep.suc floor, FOREMAN D).
ctx ~45 %

# §EV-FACE-RESCAN (worker session_01964izFYySKRvKmfkKyARkU, FOREMAN D c5) — review/ev-face-rescan 2e5931c1 (FF of LIVE 705128c6)
PRIORITY #1 CHECK: OD law 3 + law 9 + law 11, OD L2677–2690 | main 2d997dfd (K-HINT-CUT LIVE) → 705128c6 (K-TON-REL LIVE, landed while I worked → K-TON-REL items re-run there) | review/ev-face-num-b 59bfd421 (LIVE), reports ev-face-num.md OPEN lists + ev-face-num-b-rv19.md | claims: this row only. KIT CHECK: reuses kitParse labels «được ngay» / «kèm ngay» (j63, block a) and the kitHint / kitOptFinal face (jopic); no new chip / row / frame. LUẬT KIT TRƯỚC: kit faults filed as KIT REQUESTS, not drawn.

## Runs (offline build CTM_IMG_BASE="", pictures stubbed — CDN 403; index.html / sw.js NOT committed)
| run | taps | ton-nonum | raw-out | ton-paid | missing | sign |
|---|---|---|---|---|---|---|
| before: EV-FACE-NUM-3 branch 88db360c, Fold full STEP 6 | 1207 | 0 | 0 | 7 | 16 | 0 |
| before: same, iPad | 1207 | 0 | 0 | 6 | 20 | 0 |
| LIVE 2d997dfd, Fold, EXTRA=1 STEP 6 (448 units, 308 cards) | 925 | 0 | 0 | 1 | 12 | 0 |
| LIVE 2d997dfd, iPad 1180x820, same | 925 | 0 | 0 | 1 | 12 | 0 |
| LIVE 705128c6 (K-TON-REL), the 6 waiting cards, Fold / iPad | 22 / 22 | 0 | 0 | 0 | 3 / 3 | 0 |
(`raw-out` 0 everywhere: j7 fire «thiện cảm +bốn mươi» is gone → K-NAMED-REL-MARK face no longer in words on this card.)

## OPEN items — before / after (whole family each)
| item | before | after (probe evidence) | verdict / owner |
|---|---|---|---|
| j7 guardrumour «Xin Hoàng thượng tra xét» Bại Danh −6 (K-HINT-CUT lv 0) | Bại «Sủng −» only | Bại «Sủng −−−, Danh −−−», tap Danh −6 Sủng −13 (Fold + iPad) | **CLOSED** (K-HINT-CUT LIVE) |
| j7 fire «Lao vào cứu người» Sủng (K-HINT-CUT 2-per-kind) | Thành 2 pieces, Sủng hidden | Thành «thiện cảm +++, Danh +++, Sủng ++», tap Danh +6 Sủng +4 hh +40 | **CLOSED** |
| j7 guardrumour «Tìm kẻ tung tin» schemer's thiện cảm −10 | face «Thành Chứng cứ +» | still «Chứng cứ +» (and «thiện cảm +» when the day's ghét cap makes the dry run 0); kitHint probe: «thành: Danh +4, Sủng -3» on an odds card → «Danh ++» only | **STILL OPEN → KIT REQUEST K-HINT-WINLOSS** (B): (a) Thành-clause loss dropped on odds cards, (b) zero piece read as «+», (c) art piece («Cầm +1») dropped, (d) «chàng tài cán +N» read as her Tài |
| j72 tin_doi «Nhận lời» Tai mắt +1 (+ whole T7 trade family with acc: tin_doi, rsv_tin, off_bac, ak_bien, th_tram, vay_bac, maid_vay, ns_doi) | the accept's own gain (T.acc / T.accX: Tai mắt approach, Bạc +50/+60, Tài +3, Danh +2, Cầm +1) and the debt «ngươi nợ … một ân» NOT on the choice face (the card BODY already printed it: T.tr «Nhận lời: ngay Bạc +50, ngươi nợ ông một ân» on all 8; corrected by RV-D-23) | **D data fix j72 q72o**: «Nhận lời» x = «được ngay: <T.accX gain> · kèm ngay: ngươi nợ … một ân · thành: … · hỏng: …» (same source text, no new number). Fold face: «Thành Tai mắt +, … ; Kèm ta nợ nàng ta một ân; Bại …» | **DATA DONE** (branch; forced gate below; real taps 8/8 = face numbers, RV-D-23) — **face label waits KIT REQUEST K-HINT-NGAY**: on odds cards kitHint draws the «được ngay» gain inside the green Thành row (reads success-only); the «kèm ngay» debt is right (Kèm) |
| rd Thái hậu price ×4 (ch_co#4, rc-nc-o08, rc-ch-o07, rc-ch-o13) — waited K-TON-REL | «Tốn: không» / «Tốn Danh n», tap S.th −3..−9 | LIVE 705128c6: ch_co#4 «Tốn Thái hậu → ta: thiện cảm 7» = tap; rc-nc-o08 «… 9» = tap; **rc-ch-o07 «Tốn Danh 2» / rc-ch-o13 «Tốn Danh 4» still drop th −3** (both devices) | 2 **CLOSED**; 2 **STILL OPEN → KIT REQUEST K-TON-REL-2** (mixed Tốn row) |
| rd «Tai mắt: ngỏ lời n người» → a refused servant «bẩm lại với chủ» (jagknow tmRefuse → spyLearn: master's thiện cảm −BAL.ag.know.tm.oan) | hidden | LIVE scan: bd_hen#6, ch_co#10, ch_bi#10, pt_su#6, td_tichbien#4 (Fold), bd_luuly#4, dtq_bien#6, td_ke#5, thd_tro#7 (iPad): face «Tai mắt +», tap hh −4..−12, log «nàng không nhận và còn bẩm lại với chủ» | **STILL OPEN → D data** (family = every option whose preview is j1 `statTxt("mat",v>0)`, ~15 callers: j7, j68e, j72, jffav, jdh, roads w:{mat}). Needs ONE convention for the risk piece («kèm ngay: người được ngỏ lời không nhận có thể mách chủ, chủ ấy thiện cảm −N» renders right in kitParse + kitHint — probed) placed by the formatters, not by statTxt (a « · kèm» inside a «thành:» list would re-label the pieces after it). Not done here: context. |
| rd:dtq_ngua#4 Hoàng hậu −6 (noise) | — | not in either LIVE run | **CLOSED** (not reproduced, as EV-FACE-NUM-3) |
| j72c-social-004 «Khéo từ chối» Tốn «Hoàng hậu với ngươi 3», tap S.hh 0 (NEW, both devices) | — | q72Tok prints the asked number; apply({hh}) goes through the daily ghét cap (joanpace opDn) → 0 that day | **NEW OPEN → D data**: q72Tok (j72 L59) should print the dry run (affPreview / affSg family) like j7 «Tìm kẻ tung tin» |
| j70:thr «Ra đòn trước» → «Dò la …» Tâm cơ +2 hidden (NEW, both devices) | — | face «Thành Dò la <tên>, Chứng cứ +», tap Tâm cơ +2 | **NEW OPEN → D data** (j70thr dò-la line lacks the spy act's own Tâm cơ gain) |
| «Bắt mạch» door / act-audit | — | act-audit cao Fold on the branch build was still running at report time (scratch aa/cao-fold.jsonl) | **OPEN** (successor: finish + act-face-sum.py) |

## Forced gate + mutation (law 11)
- dev/test/ev-face-num-scan.js new check **acc-hidden** (default in FACE_FAIL): a q72 card whose template has T.acc must name every T.accX piece on «Nhận lời».
- `FACE=1 FACE_FAIL=acc-hidden DLGS_ONLY=<the 8 T7 trade ids>`: **LIVE 2d997dfd build = mutation: FAIL 8/8 Fold, 8/8 iPad**; branch (on 2d997dfd) ALL PASS Fold + iPad; rebased branch 2e5931c1 (on 705128c6) **ALL PASS 10** (Fold + iPad).
- one-core-guard PASS (fails 0) · 0 file deletions · diff vs LIVE: j72.js +5/−1, ev-face-num-scan.js +5/−1, KIT_REQUESTS.md +2.
- Look (scratch only): Fold 755x1000 + iPad 1180x820 tin_doi card. Fold: «Nhận lời» Thành «Tai mắt +, thiện cảm ++, … nợ ta một ân, Thái hậu: thiện cảm ++», Kèm «ta nợ nàng ta một ân», Bại «thiện cảm −−». iPad: the hand card face shows «Tốn không» only (the kit's compact hand face, both cards — not this unit; the rows open on the «!»). Pictures blank (stub).
- NOT run: oldsave (no save-shape change), kit-std-scan (no UI part touched), quickcheck (CDN 403 offline).

## KIT REQUESTS (FOR FOREMAN B keeper) — filed in dev/kit/KIT_REQUESTS.md on review/ev-face-rescan
K-HINT-WINLOSS (new), K-TON-REL-2 (new). K-HINT-CUT: closed by LIVE for the guardrumour/fire cases.

## HANDOVER (next)
1. Finish act-audit cao Fold + iPad on review/ev-face-rescan (`node dev/test/act-audit.js <url> out.jsonl 755x1000@1 cao` then `python3 dev/test/act-face-sum.py out.jsonl`), Bắt mạch door.
2. D data OPEN: Tai mắt mách-chủ risk piece (family above), j72 q72Tok dry run, j70thr dò-la Tâm cơ.
3. After K-HINT-WINLOSS / K-TON-REL-2 land: re-run `EXTRA=1 FACE=1 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold,ipadAir`.

---
# §EV-FACE-RESCAN-2 (worker session_01964izCJZg2EXiggtprfykY, FOREMAN D c5) — review/ev-face-rescan-b f7a401f2 (off LIVE 705128c6)
PRIORITY #1 CHECK: OD law 3 (+ OD L2677–2690: Tốn exact, Được / Mất marks) + laws 1 / 4 / 9 / 11 | main 705128c6 (LIVE) | review/ev-face-rescan 2e5931c1 (RV-D-23, not touched; reused its OPEN list + ev-face-num-scan.js) | reused: jstatpace hhSee / spSee (PVQUY-POST-2 dry run), j9 affPreview, jagknow tmRefuse / spyLearn, j17 AOUT.spy + jaudit «spy» wording, act-audit.js / act-face-sum.py | claims: this row.
KIT CHECK: no kit part added or changed (jk*/j19/j63 untouched); the risk piece is plain option text read by the kit's own kitParse «kèm» / «kèm ngay» labels; K-HINT-WINLOSS / K-TON-REL-2 left to B. kit-std REPORT_ONLY Fold + iPad: branch 0 (all rules 0, PASS) vs LIVE 0 (PASS).
LUẬT KIT TRƯỚC: «[OD:L491] … No kit yet → worker stops, reports to the coordinator …» — no kit part was needed; nothing drawn.

## The four items — before / after (whole family each, law 11)
| item | root cause | fix (one place for the family) | before (LIVE 705128c6) | after (branch) |
|---|---|---|---|---|
| (1) Tai mắt «mách chủ» — every face promising «Tai mắt: ngỏ lời n người» (j1 statTxt("mat",v>0): rd roads w:{mat}, j7 vulan / condemnedmaid, j68e gossipTea, j72 T7 trades, jffav, jdh) | every Tai mắt gain runs jagknow tmTry per person; a refusal may be told to the servant's master (tmRefuse → spyLearn: master's thiện cảm −BAL.ag.know.tm.oan, odds tm.tell) — never on the face; the after-tap log said «còn bẩm lại với chủ» with no number | jagknow `tmRiskOpts` (one showModal pass, idempotent): adds «ai không nhận có thể bẩm lại với chủ, chủ ấy thiện cảm -6» (from BAL) at the END of the block that holds the promise — «kèm:» inside thành / được, «kèm ngay:» otherwise — so no other piece is re-labelled. `tmToldTxt`: every refusal log (tmTry, tmNo, j10 Dọa tố) names the master and the REAL change («(Hoàng hậu X → ngươi: thiện cảm -6)») | scan (16 units): **mat-risk FAIL 21 Fold / 21 iPad**; missing hh −6 / −12 on bd_hen#6, td_tichbien#4, condemnedmaid | mat-risk 0 · missing 0 (both devices). Real tap Fold: «Mượn lễ dò hỏi cung nhân» face Mất «ai không nhận có thể bẩm lại với chủ, thiện cảm −» → tap Hoàng hậu −6 |
| (2) q72Tok daily-cap dry run (j72c-social-004 «Khéo từ chối» Tốn «Hoàng hậu với ngươi 3», tap 0) — family = every relation token printed before a tap: j72 q72Tok (offers, list, Khéo từ chối, trả ân) + j68 relTok (every EV6 card's thiện cảm row) | the token printed the ASKED n; the real path is capped / scaled: Hoàng hậu = apply({hh}) → jcmood mood ×, stat pace, the Empress's affAdd chain with the daily ghét cap (joanpace opDn); Thái hậu = apply({th}) → mood ×, pace; a consort's / fallen consort's fall = relAdd → affAdd (daily cap); a man's cảm kích = af += n/2 | `q72See` / `relSee` = the dry run (hhSee / spSee / affPreview / clamp); q72Tok / relTok print it (0 ⇒ no token); q72Rel / relDo return it and every AFTER-tap line prints that real number (raw flag) — q72End, Khéo từ chối, trả ân, j72c twist. jcmood `cmMul` = ONE mood step read by apply AND by spSee / hhSee (the preview family of apply({th / hh}), e.g. j1 fmt) | new forced test **dev/test/rel-tok-dry.js** (9 kinds × 8 taps in one day): **LIVE FAIL 7** (Hoàng hậu −3 shows −3 seven times while the cap takes 0; +4 under mood; Thái hậu mood lv 3 −4 vs real −5; consort −6 / fallen −5 after the cap; man +6 vs real +3) | **rel-tok-dry PASS** (token = real change in all 72 taps). Face scan: «Khéo từ chối» shows no Hoàng hậu token on the capped day (tap 0) |
| (3) j70thr «Ra đòn trước» → Dò la: Tâm cơ +2 hidden | j8 ACT.spy success applies Tâm cơ +BAL.eff.j8.spyTam; the j70 line listed only chứng cứ; the miss said «mất thiện cảm» with no mark | j70 thrOpts70: Thành + «Tâm cơ +spyTam» (as j17 AOUT.spy / jaudit «spy»); Bại «<tên> thiện cảm <affSg dry run of BAL.eff.j8.f>». Family scan: the other «Dò la» faces (j17 AOUT, jaudit) already name Tâm cơ | scan: missing tamco +2 (Fold + iPad) | 0. Real tap Fold / iPad: face «Thành … Chứng cứ +, Tâm cơ +» · tap Tâm cơ +2, Bạc −33 = Tốn «Bạc 33» (iPad 30 = 30) |
| (+) j7 condemnedmaid «Quỳ xin tha» (found by the family scan) | win applied a typed `danh:2` that the face never named (law 3 + law 4) | BAL.eff.j7.danhKneel; face «thành: Đức +2, Danh +2, Tai mắt …» | missing danh +2 (Fold + iPad) | 0 |
| (4) act-audit «cao» pass (left by EV-FACE-RESCAN) | see table below | route (below) | — | — |

## Scans (offline build CTM_IMG_BASE="", pictures stubbed; index.html / sw.js / assets.json NOT committed)
`EXTRA=1 FACE=1 DLGS_ONLY=<16 units: rd bd_hen#6 ch_co#10 ch_bi#10 pt_su#6 td_tichbien#4 bd_luuly#4 dtq_bien#6 td_ke#5 thd_tro#7, j7 vulan condemnedmaid, j68 gossipTea, j72 rsv_tin tin_doi j72c-social-004, j70 thr> node dev/test/ev-face-num-scan.js <out> fold,ipadAir`
| build | Fold taps | Fold findings (FAIL kinds) | iPad findings (FAIL kinds) | result |
|---|---|---|---|---|
| LIVE 705128c6 | 59 | missing 6 | missing 4 (+6 Fold carried in the cumulative count = 10) | FAILED 2 |
| LIVE, FACE_FAIL=mat-risk (forced gate) | 58 | **mat-risk 21**, missing 10 | **mat-risk 21** | FAILED 2 (= mutation) |
| branch | 56 | 0 | 0 | ALL PASS 20 |
| branch, FACE_FAIL=mat-risk | 58 | 0 | 0 | ALL PASS 10 |
(phantom / band are info only: a Tai mắt approach that failed with no tell = «+» on the face, 0 in the tap; band = size word.)

## act-audit «cao» (branch build, `node dev/test/act-audit.js <url> out.jsonl <dev> cao` + `python3 dev/test/act-face-sum.py`)
| device | tapped runs | ton-nonum | raw-out | ton-paid | missing |
|---|---|---|---|---|---|
| before: EV-FACE-NUM-3 Fold (88db360c) | 452 | 0 | 6 | 0 | 1 |
| Fold 755x1000 (branch) | 686 | 0 | 6 | 0 | 16 |
| iPad 1180x820 (branch; first iPad cao run) | 334 | 0 | 6 | 0 | 2 (Bắt mạch door; «Cài tai mắt · nặng» Tai mắt worded) |
The extra runs reach the Dư đồ places (thu / dtd / dc) with a consort, where the new missing come from (each traced):
| finding | cause | route |
|---|---|---|
| Trò chuyện · nhẹ / Hòa giải (and every jrcv ask she makes) win → Danh −2, face «Bại: chỉ uổng công · không mất gì khác» | **jrcv receiver choice**: the NPC she asks may pick the 4th answer «sab» (rcvSabO: «… đem chuyện đi kể với Hoàng hậu») → rcvAp(asker,{danh:−BAL.rcv.help.danh}); the asker's card never names that risk (same kind as item 1: a person's reaction not on the face). Family = every RCVK ask (help, visit, mediate, blockf, xin đồ, son phấn …) | **D data, NEXT unit**: one asker-side piece from rcvSabO numbers («người được nhờ có thể đem chuyện đi kể: Danh −2») added by the RCVK wiring, + a forced check in act-audit / face scan. Not done here (context) |
| «Giao cho người làm» (jsgame delegate) lose → Đức −2, face Tốn «không tốn bạc» | the sent act's own ACT[k].c Đức cost (j9 A(..., c:{duc})) is paid on the send; the delegate face prints only bạc | **D data, NEXT unit** (jsgame sgDlg face: print ACT[k].c non-bạc costs in Tốn) |
| «Làm nhục · nhẹ» lose → Đức −4 | the face DOES show «nàng né được: Đức −−» but after «không mất gì khác» in the same Bại/Kèm block — the reader (and the player) read a contradiction | KIT (B): RV-D-18 N1 «kitParse Kèm after the first failure piece» — already filed; no new request |
| Cài tai mắt · nặng win → Hoàng hậu −9, Tai mắt +1 «missing» | −9 = the Tai mắt refusal tell (item 1 family; the forced-every-roll audit also forces the tell roll); «Tai mắt +1»: the face says «X làm tai mắt cho ngươi» in words (jagacts3) — reader limit | Hoàng hậu: covered by item 1's risk piece where the face holds «Tai mắt: ngỏ lời»; jagacts3 «nặng» Bại already says «người ấy có thể mách chủ» — its Thành wording is the act-face-sum reader's limit (no data change) |
| Bắt mạch door Sức −5 | act-audit reads no rows of that tiered door card (D-CHAIN door work) | OPEN as before (reader limit) |
| raw-out 6 (Giả bệnh / Múa / Giả mang thai «Sủng +n») | K-MARK-NBSP / K-MARK-KCARD | B (filed) |

## Gates
- one-core-guard PASS (fails 0; inline 2620 ≤ baseline 3592) — the typed `danh:2` of j7 condemnedmaid is now BAL.
- oldsave-r1 (LIVE 705128c6 build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16 / 16.
- kit-std-scan REPORT_ONLY Fold + iPad: branch 0 (all rules 0, PASS) · LIVE 0 (PASS).
- rel-tok-dry.js: LIVE FAIL 7 → branch PASS. ev-face-num-scan mat-risk: LIVE FAIL 21 / 21 → branch PASS. 0 page errors.
- 0 file deletions; diff vs LIVE: 12 files +94 / −25 (j10, j68, j7, j70, j72, j72c, jagknow, jbaleff, jcmood, jstatpace, ev-face-num-scan.js, new rel-tok-dry.js).
- Real mouse taps + look (scratch /home/user/wt/efr2-out/shots, not in git / CDN; pictures blank = CDN stub): Fold 755x1000 + iPad 1180x820 — j7 vulan «Mượn lễ dò hỏi cung nhân» (face Được «Tâm cơ +, Tai mắt +», Mất «ai không nhận có thể bẩm lại với chủ, thiện cảm −»; Fold tap: Tâm cơ +1, Hoàng hậu −6; iPad tap: Tâm cơ +1, the approach failed quietly), j70 thr «Ra đòn trước» (Tốn Bạc 33 / 30 = tap; Thành «Chứng cứ +, Tâm cơ +» = tap Tâm cơ +2). Looked 3×; note: the kit drops «chủ ấy» from the second piece (reads «…với chủ, thiện cảm −»), and on iPad the Bại row «thiện cảm −» of a named consort loses her name (K-NAMED-REL-MARK, B).
- MERGE NOTE for the lander: with review/ev-face-rescan 2e5931c1 one textual conflict in dev/test/ev-face-num-scan.js — the default FACE_FAIL list: keep both → `"ton-nonum,raw-out,ton-paid,missing,sign,acc-hidden,mat-risk"` (j72.js auto-merges).
- NOT run: quickcheck (CDN 403), full STEP-6 scan of all 448 units (16-unit family run instead).

## HANDOVER (next)
1. jrcv asker-side «sab» risk piece (Danh −BAL.rcv.help.danh) on every RCVK ask face + forced check (table above).
2. jsgame «Giao cho người làm»: Tốn must name the act's non-bạc cost (Đức).
3. After K-HINT-WINLOSS / K-TON-REL-2 / N1 land: `EXTRA=1 FACE=1 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold,ipadAir` (mat-risk is now in the default FAIL list) + act-audit cao + act-face-sum.
4. Noted, not changed (other unit): jgift «quý ngươi» preview runs hhSet without apply's mood step (cmMul) — same family as item 2 if jgift's real path is apply.

---
# §EV-FACE-RESCAN-3 — HANDOVER ONLY (worker session_01964izCJZg2EXiggtprfykY, FOREMAN D c5; not started: rollover — this session's context is past START+40 %)
Order (FOREMAN D 01/12 ~16:28Z): NEW branch review/ev-face-rescan-c off LIVE 705128c6 (do not touch -b, under RV-D-25). Same rules: law 11 whole family, law 4 BAL, forced gate LIVE FAIL → PASS + mutation, real taps Fold 755x1000 + iPad 1180x820 face = tap, no kit code.
## (a) jrcv asker-side «sab» risk
- Source: dev/build/jrcv.js:86 `rcvSabO(p,t,o)` — the receiver's 4th answer: `rcvAp(p,{danh:-BAL.rcv.help.danh})` (BAL.rcv.help.danh = 2, jbal2.js:2096) + Đức −BAL.road.hp.sab.duc on the receiver, oán +H.sab.oan; result line «<t> đem chuyện … đi kể với <rcvQn(tq)>».
- Family = every RCVK ask where SHE is the asker p (NPC picks via rcvPick): RCVK keys at jrcv.js 110 ally, 145 call (Trò chuyện / Ghé chơi visit), 153 mediate (Hòa giải), 165 blockf, 252 invite, + help (rcvHelpOpts L32), facInvite / facJoin / facFound (j10.js:174–223, jagacts3 213), illAlly (j83:259), witBribe (jcover:177), xin đồ cấm L185, son phấn L197 … — list them with `grep -n 'RCVK\.[a-zA-Z]*=' dev/build/jrcv.js` + `grep -n 'rcvAsk(' dev/build/*.js`.
- Evidence (act-audit cao Fold, branch -b build, scratch /home/user/wt/efr2-out/aa-cao-fold.jsonl): «Trò chuyện · nhẹ» / «Hòa giải» with Đậu Trầm Bích at thu / dtd / dc → Danh 60→58, card «Bại: chỉ uổng công · không mất gì khác» (the «sab» answer is a WIN-side event of her tap, not her Bại).
- Suggested fix (data only, small diff — lc51-b b559d43b rewrites jrcv kit parts → conflict risk, note it): ONE helper in jrcv, e.g. `rcvSabRisk(p,t)` = «người được nhờ có thể đem chuyện đi kể: Danh -BAL.rcv.help.danh» (BAL), appended as a «kèm ngay:» piece to the ASKER's act x wherever the act routes to rcvAsk (find where the asker's act line is built — j8 A("ally") xw uses rcvWord; the Dư đồ person acts come from jdf / jact surfaces) + fix the «không mất gì khác» claim. Forced check: extend act-face-sum.py or a small test that casts each RCVK ask with rcvPick forced to «sab» and requires the face to name Danh.
## (b) jsgame «Giao cho người làm»
- Evidence: act-audit cao Fold «Giao cho người làm» (Vững, Tốn «không tốn bạc») lose → Đức −2 not on the face (Bại names chứng cứ / thiện cảm / oán only).
- Source to read: dev/build/jsgame.js (L8, L259 delegate rules; sgDlg / sgSendRun), j9.js:109 ACTSEND, the act's ACT[k].c (e.g. j9 A("trip") c:{duc:-BAL.actDuc.trip}). Fix: the delegate face's Tốn prints every non-bạc ACT[k].c cost (from the getter, BAL), whole family = every scheme act offered through «Giao cho người làm».
## Tools ready (from §EV-FACE-RESCAN-2)
- offline build: `CTM_IMG_BASE="" bash dev/site/build_site.sh` (never commit index.html / sw.js / assets.json); act-audit: serve a hard-link copy (`cp -al`, replace index.html with a real copy) + `node dev/test/act-audit.js http://127.0.0.1:<port>/ out.jsonl 755x1000@1 cao` (Fold ~26 min, iPad ~10 min) → `python3 dev/test/act-face-sum.py out.jsonl --json x.json`.
- real-tap scratch script: /home/user/wt/efr2-out/realtap.js (DQ.user init script, clicks `#modal button[data-m]` until the card leaves; may be gone with the container).

---
# §EV-FACE-RESCAN-3 RESULT (worker session_01964izCoLYsA3b1t4K489UA, FOREMAN D c5) — review/ev-face-rescan-c dcd35b48 (off LIVE 269f21d2)
PRIORITY #1 CHECK: OD law 3 (+ OD L2677–2690 Tốn exact / Được–Mất marks) + laws 1 / 4 / 9 / 11 | main 269f21d2 (LIVE; was 705128c6 at the order) | review/ev-face-rescan-b f7a401f2 (RV-D-25, NOT touched; reused its tmRiskAdd «kèm ngay» shape) | reused: jrcv rcvSabO / rcvQ / balSg, jcover covOwnDuc / covTier / covB, act-audit LIB, probe pattern of rel-tok-dry.js | claims: this row.
KIT CHECK: no kit part added or changed (jk*/j19/j63 untouched); both pieces are plain option text read by the kit's own kitParse labels («kèm ngay:», «tốn:»). kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS (0 page errors).
LUẬT KIT TRƯỚC: «[OD:L491] … No kit yet → worker stops, reports to the coordinator …» — no kit part needed; nothing drawn.

## Items — before / after (whole family each, law 11)
| item | root cause | fix (one place for the family) | before (LIVE 269f21d2) | after (branch) |
|---|---|---|---|---|
| (a) jrcv asker «đem chuyện đi kể» | every RCVK ask she makes lets the NPC receiver pick slot 3 (rcvSabO) → her Danh −BAL.rcv.help.danh; no face named it (Bại read «không mất gì khác») | jrcv `rcvSabX / rcvSabAdd(x,t,who)`: ONE BAL piece «<tên> có thể đem chuyện đi kể: Danh -2» as «kèm ngay:» (rides either way), idempotent, none for the co-op friend inside an accepted offer. Wired on every her-asker face: j9 Nhờ giúp đỡ, j8 Kết giao (x getter), jshelf Ghé chơi, jtwoway Hòa giải, j10 Lập phe cùng / Mời / Xin vào phe, j14 Gửi thư xin vào phe, jecon Nhờ ơn người quen (x getter, «người quen»), j83 Xin đồ cấm của đồng minh, jration Mượn son phấn. After the tap: rcvSabO's line adds «ngươi mang tiếng: Danh <real change>» when she asked (help already said it). Not her asks (no piece): invite / witBribe (NPC → her), pmPlay / pmDuel (no slot 3). | rcv-sab-face (A): 15 taps (help / call / ally ×5 people; mediate reached on another seed) real Danh −2, face MISSING ×15 | face names «Danh -2» = tap −2, 15/15 |
| (b) «Giao cho người làm» Đức | NOT ACT[k].c (handover guess): the jcover deed hook (`deedAdd` wrapper) takes Đức cover.duc[tier] on every tap of a deed act (jtruth DEEDW) whose road has no own Đức — rumor / bribe / block / lygian −2, slowpoison −8; a sure cost no act face printed (also «Tự ra tay» and the plain act buttons) | jcover `covDucSee(k)` (same test as the hook) + `actCSee(k,c)` = c + that Đức (display only, a.c untouched); read by every ACT face printer: jsgame sgJob (both roads), j6 buttons, j15 rvGroups, j9 act rows, j25 optLine a.k | rcv-sab-face (B): 5 FAIL (rumor «không tốn bạc» / bribe / block «Bạc -n» / lygian, real Đức −2; slowpoison real −8) | Tốn «… Đức -2» / «Đức -8» = tap, 8/8 |

## Forced gate + mutation (law 11)
- new **dev/test/rcv-sab-face.js** (discovery: every topicOpts row + every ACT that routes to rcvAsk / helpAsk as asker, rcvPick forced to «sab»; every SG «Giao cho người làm» with all rolls lost; + source check of the rcvSabAdd sites): **LIVE 269f21d2 RESULT FAIL 29 → branch RESULT PASS**.
- mutation (branch, jshelf piece removed + actCSee forced 0): **RESULT FAIL 11** (Ghé chơi ×3, B ×5, source ×1 …) → restored, rebuilt.

## Gates
- one-core-guard PASS (fails 0; inline 2607 ≤ 3592). oldsave-r1 (LIVE 269f21d2 build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16 / 16. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS · LIVE PASS. 0 page errors. 0 file deletions; diff vs LIVE: 16 files +86 / −17 (15 dev/build + new test). index.html / sw.js / assets.json NOT committed (offline build, CDN stubbed).
- **NOT done: real mouse taps Fold / iPad.** With the CDN stubbed the «Sửa soạn nhập cung» preload card stays over the screen and the kit card is under it (script /home/user/wt/efr3/.tmp/realtap.js, scratch, not in git). The face = tap proof is the in-page forced test above (same option objects, same kit text). Reviewer / lander: please tap on a CDN-reachable box (Fold + iPad: a «Giao hảo» door → «Nhờ giúp đỡ» / «Kết giao»; «Trò chuyện» → «Ghé chơi»; a scheme act → «Giao cho người làm» of «Tung tin đồn»).
- CONFLICT NOTE: lc51-b b559d43b rewrites jrcv kit parts — my jrcv diff is one rcvSabO go() line + 7 new lines after it (no kit part); expect a small textual merge at rcvSabO only.

## Seen, not changed (other units)
- Bạc on scheme faces: the probe saw spy Tốn «Bạc -15» while the act took −30 / −33 (jecon raises actBac by rank / guards; the face prints the base c). Same law 3 kind; jecon / j6 printers — D data, NEXT unit (verify with act-audit, it may be my probe's forced rolls).
- «Hòa giải» is reached only when the target holds an oán (twFoeOf): LIVE seed showed it MISSING; branch seeds did not reach it (source check covers it).

## HANDOVER (next)
1. Real taps Fold 755x1000 + iPad 1180x820 on a CDN-reachable build (list above), looked 3×.
2. Bạc-on-face family (jecon actBac vs ACT.c) per the note above.
3. After K-HINT-WINLOSS / K-TON-REL-2 / N1 land: `EXTRA=1 FACE=1 DLGS_STEP=6 node dev/test/ev-face-num-scan.js <out> fold,ipadAir` + act-audit cao + act-face-sum.

---
# §EV-FACE-RESCAN-4 — HANDOVER ONLY (worker session_01964izCoLYsA3b1t4K489UA, FOREMAN D c5; not started: rollover — ctx past START+40 %)
Order (FOREMAN D 01/12 ~16:48Z): NEW branch review/ev-face-rescan-d off LIVE 269f21d2 (do not touch -c, under RV-D-26). Scheme Bạc on the face vs the real jecon price, whole family, Tốn exact = tap (law 3/4), forced gate LIVE FAIL → PASS + mutation, real taps Fold + iPad.
- Evidence (my probe, LIVE + branch -c, rolls forced): «Giao cho người làm» Dò la Tốn «Bạc -15» while the tap took −30 / −33; bribe / block / lygian / poison / musk / catswap / slowpoison faces print ACT.c bạc (fmt(a.c)), real takes looked ×2 — VERIFY first without forcing roll (my probe overrode window.roll for every roll, which may double-pay); the test rcv-sab-face.js (B) prints Tốn «Bạc -82» for bribe on one seed and «-52» on another = the face already reads a seed-dependent price somewhere → find who.
- Sources: jbal.js:483 note «jecon raises it by the target's rank / guards, and the lock words print that real price (actBac(k,a,t))»; grep `actBac(` in jecon.js / j6.js / j8.js; face printers = the same list as actCSee (jsgame sgJob both roads, j6 L26, j15 rvGroups, j9 L166, j25 optLine a.k) — a single `actCSee`-style display helper in jcover / jecon could swap c.bac for -actBac(k,S,v).
- Forced gate idea: extend dev/test/rcv-sab-face.js part (B) to also compare Bạc in Tốn vs real Bạc change (roll forced only for the act's own aRoll, or wrap ap/apply to count bạc only).
- Real taps: my /home/user/wt/efr3/.tmp/realtap.js was blocked by the «Sửa soạn nhập cung» preload card under the CDN stub; see dev/test/d-focus-gm-b.js / dev/test/lib/botlook for how they skip it.

---
# §EV-FACE-RESCAN-4 RESULT (worker session_01964izDdzFeJsSDB4QbpEuB, FOREMAN D c5) — review/ev-face-rescan-d b87bb1af (off LIVE 269f21d2)
PRIORITY #1 CHECK: OD law 3 (Tốn exact = tap) + law 4 (one core) + law 11 + law 2 (bạc twin) | main 269f21d2 (LIVE, unchanged) | review/*: reused jecon actBac / econSchemePrice / ECON_AT, j70 S.nb70 + nbRun70 (the ngay twin flow), act-audit LIB + HIDE (act-merge-j1-tap.js) for real taps; did NOT touch -b f7a401f2 / -c dcd35b48 / ld1-bundle-8 | claims: CLAIMS row.
KIT CHECK: no kit part added or changed (jk*/j19/j63 untouched); all text goes through existing option x / c6 «kèm» pieces read by the kit. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS.
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» — no kit part needed.

## Verdict on the «doubling» (verified WITHOUT forced rolls)
- «Giao cho người làm» does NOT double: every tap takes exactly actBac(k,S,v) (e.g. Dò la −23, Hạ độc −31). The FACE was wrong: it printed ACT[k].c.bac, whose getter reads ECON_AT = the pair of the LAST ok() call (an NPC turn / another card) or the base (Bạc 15) → under- or over-printed (LIVE seen 15 / 32 / 86 vs real 17–62). Same for «Tự ra tay» (sgJob), «<act> ngay» (j70start) and its tier.
- The real «×2» = «Bày mưu» routes: the route's own bạc is paid at the start (or on win), then exec70 runs the act (runAct) which pays the act's jecon price AGAIN at the strike — no face named that second price (route faces read «Tốn không» / «Bạc 40»). The «…, không dùng bạc» twin route also paid the act's Bạc at the strike (law 2 twin broken).

## Fix (one place, whole family)
| item | before (LIVE 269f21d2) | after (branch) |
|---|---|---|
| jecon `actCAt(k,a,t)` = ACT[k].c priced for ITS pair (same econSchemePrice the tap pays) | — | new helper |
| jsgame sgJob cost + line («Giao cho người làm», «Tự ra tay: …») | last-pair / base price | actCAt(k,S,v) = tap |
| j70 «<act> ngay» face (both lines) + its tier ngB + huydung button | last-pair price | actCAt / actBac |
| j70 route face | no act price | «Bạc -P khi ra tay» (first «kèm» piece; ECON_WIN acts «, chỉ khi mưu thành») — kit shows it on MẤT as «Bạc −−» (marks rule) |
| j70 «…, không dùng bạc» route strike | act Bạc taken | exec70 sets S.nb70 → nbRun70: Sức of the route's tier instead; face «Sức -s khi ra tay» |
| j6 rvButtons / j9 placeHarms | already right (ok(S,v) just before) | unchanged, covered by the gate |

## Gate + mutation
- new **dev/test/scheme-bac-face.js**: ECON_AT poisoned before every face; surfaces j6, j9, jsgame sgpick + sgJob, j70 ngay + routes; taps «Giao cho người làm» with the game's own rolls (taken ∈ {0, face}); her routes run to exec70 (taken = price now + its «chỉ khi …», twin: no act price). **LIVE FAIL 455 → branch PASS ×3** (409–458 face rows, 0 wrong).
- mutation (sgJob line back to fmt(a.c) + twin nb off): **FAIL 273** → restored PASS.
- Real touch taps (act-audit LIB harness, CDN stubbed, ✓ plays the lifted thẻ lụa; script scratch /home/user/wt/efr4-out/realtap.js): Fold 755x1000 + iPad 1180x820 — «Giao cho người làm» Dò la face Tốn Bạc 23 → taken 23 (lands with the errand, one beat later); «Hạ độc ngay» plaque Tốn Đức 10 · Bạc 30 = actBac 30; «Bày mưu: tẩm độc vào nến thơm…» lifted Mất «Bạc −−, …» → strike took 30 = actBac. Shots looked at (images blank = CDN stub). Twin route has no own button (ev3Fold folds it): covered in-page only.

## Gates
one-core-guard PASS (inline 2607 ≤ 3592) · oldsave-r1 LIVE→branch RESULT 16/16 · kit-std-scan REPORT_ONLY Fold+iPad branch PASS = LIVE PASS · 0 page errors · 0 deletions · diff vs LIVE 4 files +69/−7 (jecon, jsgame, j70, new test). index.html/sw.js/assets.json NOT committed.

## Open / for the foreman
1. Route strike price is a sure cost paid weeks later: it sits on MẤT as «Bạc −−» (kit marks), not as an exact number on Tốn (the tap itself takes nothing). If it must be exact on Tốn, it needs a kit «Tốn khi ra tay» piece → KIT REQUEST, not done here.
2. NPC twin routes (newPlot70 p.nb for an NPC): mindRun still pays / fails on the act price at the strike (two-way law 1) — next unit.
3. CONFLICT NOTE: EV-FACE-C-FIX (review/ev-face-rescan-c) edits j70 L322/L330 (fmt(c0) / fmt(A.c) Đức); my j70 L330 line also changes fmt(A.c) → fmt(actCAt(k,S,v)) (2 spots) — expect a small textual merge there; compose as actCSee(k, actCAt(k,S,v)).

---
# §EV-FACE-RESCAN-5 — HANDOVER ONLY (worker session_01964izDdzFeJsSDB4QbpEuB, FOREMAN D c5; not started: rollover — ctx past START+40 %)
Order (FOREMAN D 01/12 ~17:20Z): NEW branch review/ev-face-rescan-e STACKED on b87bb1af (review/ev-face-rescan-d, under RV-D-28 — do not edit -d). Item: NPC «…, không dùng bạc» twin route strike still pays / fails on the act price (law 1 two-way). Same gates: scheme-bac-face style forced gate LIVE FAIL → PASS + mutation, real taps Fold + iPad, one-core, oldsave, kit-std ≤ LIVE, 0 deletions.
- Source: j70.js newPlot70 L138: an NPC who cannot pay route bạc takes p.nb=1 and pays Sức (j70TwSuc). exec70 L213–216: a!==S → `mindRun(a,t,M.k,err)` → ACT f (jecon wrapper) charges econSchemePrice; ACT ok (jecon) needs a.bac ≥ price → okAct70 at the top of exec70 may «miss» the plot (p.end="miss") for a poor NPC. Her side (a===S) is fixed in -d by S.nb70 → nbRun70 (S only: nbLend70 / nbRun70 read S.nb70 and S.bac).
- Suggested fix: generalise the nb flow to the actor: e.g. a.__nb70={pr,t} read by nbLend70/nbRun70 (wrapped ok/f already test `a===S&&S.nb70`; extend to `a.__nb70`), set in exec70 for a!==S when p.nb (pr = actBac(M.k,a,t), t = tier70(route)), cleared in finally; okAct70 (L208) must see the lent price too. Sức for the NPC = twinSuc(paid, a.rank, t) (j70TwSuc shape). Keep one function (law 4).
- Gate idea: extend dev/test/scheme-bac-face.js: newPlot70(npc, v, m, rid, "band", {nb:1}) for an NPC with bac 0 and with bac 999; exec70 → NPC Bạc unchanged, Sức −twinSuc, p.end "done" (not "miss" for want of bạc). LIVE must FAIL.
- Real taps: recipe in /home/user/wt/efr4-out/realtap.js (scratch; may be gone): act-audit LIB + HIDE `.kmov,#kroulw,#kroul,.kbd-roulette,#kdaytc,#klife,#title,.kload{display:none!important}`, AA.reseed(1);AA.scen("cao");AA.restore(1); open a card (sgAsk / Q.push(start70(v,k));showModal()), set #modal.hidden=false, touch-tap the plaque (lifts), then tap `#modal .khconf:not([hidden]) .khok` (✓). A delegated act's bạc lands with its errand one render later. NPC strikes are not tappable: the visible proof is her «Tin tức»/log line + the NPC's numbers in the Phi tần card.
- KIT REQUEST filed: K-TON-LATER (dev/kit/KIT_REQUESTS.md) for open item (1).
# §EV-FACE-B-FIX (worker session_01964izDWRahQ4UdJTTWarmL, FOREMAN D c5) — review/ev-face-rescan-b 20feca88 (= f7a401f2 + be480ae9 merged + fix; off 705128c6, merges clean onto LIVE 269f21d2)
PRIORITY #1 CHECK: RV-D-25 FAIL 2 (reports/ev-face-rescan-b-rv25.md) | OD law 3 / 4 / 6 / 11 | LIVE 269f21d2 | review/ev-face-rescan-rv23 be480ae9 MERGED in (one chain, a48a072e) | reused: jagknow spyLearn / tmRefuse / tmRiskX, j9 affSg (thiện cảm dry run), jaudit pvOan / pvOanAny (the shared oán preview), jagstf2 stf2Bribe, j42 cnvBribeOpts, ev-face-num-scan mat-risk, rel-tok-dry probe pattern, act-move-video2 intro clean | claims: this row.
KIT CHECK: no kit part added or changed (jk* / j19 / j63 untouched); the piece is plain option text read by the kit's own labels (kitHand rows Kèm / Mất). dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS.
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» — no kit part needed; nothing drawn.

## FAIL items — before / after (whole family, law 11)
| item | fix (one place) | before (f7a401f2 / LIVE) | after (branch) |
|---|---|---|---|
| (1) oán missing from the Tai mắt risk piece + after-line | jagknow: `spyLearn` records `SPY_LAST` {master, real thiện cảm Δ, real oán Δ, ev}; ONE face helper `tellMarks(m,aff,ev)` = «<chủ> [nắm n chứng cứ về ngươi,] thiện cảm <affSg dry run>, oán ngươi <pvOan preview>» (BAL ag.know.tm.oan / learn.oan; zero thiện cảm at the daily cap → no piece); `tmRiskX` uses it; `tmRefuse` → TM_TOLD = SPY_LAST; `spyToldTxt` prints «(<chủ> → ngươi: [nắm chứng cứ +n,] thiện cảm -n, oán +n)» for tmTry / tmNo / j10 Dọa tố | face «…chủ ấy thiện cảm -6», log «thiện cảm -6» only | face «…chủ ấy thiện cảm -6, oán ngươi +4 đến +11»; log «(Thôi Sơ Ảnh → ngươi: thiện cảm -6, oán +6)» |
| (2) family «a refused servant tells her master» (every refusal road running spyLearn) | same helper on: **Cài tai mắt** (jagacts3 Bại), **Mua chuộc** (jsgame line, j15 card, j10 list → bribeServ: `bribeTellX` = stf2 road chứng cứ BAL.ag.ev.one + thiện cảm −BAL.ag.ev.rel, else j29 road; after-lines jagstf2 «Từ chối, bẩm chủ» + j29 name the real Δ, j42 go records the chứng cứ), **Dọa tố đối thực** (j15 / j10, `doaTellX`: only on the tmRefuse road), **j7 Thử lòng trước** (face had oán +8 typed, no thiện cảm → tellMarks; log + spyToldTxt), **j70 Bày mưu «Mua cung nữ …»** (acc tsv: face piece with chứng cứ BAL.eff.j70.evNewPlot70; «Mưu bị lộ» card prints the real chứng cứ / thiện cảm / oán) | words only («có thể mách chủ») or no piece | every face names thiện cảm + oán (+ chứng cứ); every after-line the real numbers |
| law 6 found on the way | LIVE Dọa tố: with the servants' own choice on (jagacts3 p3Cnv «black»: Nghe lời / Mặc kệ) NOBODY tells her master → `doaTellX` gives no tell piece there (never a reaction that does not happen) | — | R3a check below |
| gossipTea (N1) | the scan's cast lost the card to the game's pacing gate (j68 evGate first-buổi hold) → ev-face-num-scan draws it with `__e68off` only when the gate took it off (`__ftGate`) | scan «no button data-m» ×6 (vacuous) | drawn Fold + iPad: Kèm «ai không nhận có thể bẩm lại với chủ, thiện cảm −, oán +»; mat-risk 0 |

## Forced gates + mutation
- NEW **dev/test/tell-face.js** (6 roads, the tell forced through npcWhy «tmTell» / mindPick «tell» only; real code path; master's daily caps fresh per road): face names thiện cảm AND oán (+ chứng cứ), face thiện cảm = real, real oán inside the face's range, after-line = real numbers; + 12 source checks. **LIVE 269f21d2 FAIL 34 · f7a401f2+rv23 (a48a072e) FAIL 33 · branch PASS · mutation (oán piece off in tellMarks) FAIL 10.** Sample branch run: R4 Mua chuộc face «Trình Sơ Ảnh nắm 1 chứng cứ về ngươi, thiện cảm -5, oán ngươi +8» → real −5 / +8 / +1, log «(… nắm chứng cứ +1, thiện cảm -5, oán +8)»; R6 j70 −5 / +7 / +1 = face.
- **ev-face-num-scan** mat-risk now needs «oán» in the same row. 16 units, `EXTRA=1 FACE=1`, fold,ipadAir, default FACE_FAIL (…acc-hidden,mat-risk): a48a072e **FAILED 2 (mat-risk Fold 27 / iPad 53)** → branch **ALL PASS 22** → mutation **FAILED 2 (27 / 54)**.
- one-core-guard PASS (fails 0, inline 2620 ≤ 3592). oldsave-r1 (LIVE 269f21d2 build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16 / 16. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS. 0 page errors. 0 file deletions (vs 705128c6); fix diff f7a401f2..20feca88: 14 files +135 / −22 (incl. the rv23 merge). index.html / sw.js / assets.json NOT committed (offline build, CDN stubbed).

## Real touch taps (hasTouch, `locator.tap()` on the kit card then its ✓; CDN stubbed, new-life intro cleared as act-move-video2; scratch /home/user/wt/efbfix-out/realtap.js + shots, not in git / CDN) — looked at every shot
| device | card / tap | face (drawn) | real at the tap | after-line |
|---|---|---|---|---|
| Fold 755x1000 | gossipTea «Gợi chuyện để dò thêm» | Kèm «ai không nhận có thể bẩm lại với chủ, thiện cảm −, oán +» | Thôi Sơ Ảnh thiện cảm −6, oán +6 | «… (Thôi Sơ Ảnh → ngươi: thiện cảm -6, oán +6)» |
| Fold | Mua chuộc → «Giao cho người làm» | Kèm «… Hoàng hậu Thôi Sơ Ảnh nắm 1 chứng cứ về ta, thiện cảm −−, oán ta ++ …» | chứng cứ +1, thiện cảm −5, oán +7 | «… mách chủ (Thôi Sơ Ảnh → ngươi: nắm chứng cứ +1, thiện cảm -5, oán +7)» |
| iPad 1180x820 | gossipTea «Gợi chuyện để dò thêm» | (resting hand: Tốn only; enlarged = Fold rows) | Doãn Hân Duyệt −6 / +8 | «(… thiện cảm -6, oán +8)» |
| iPad | Mua chuộc → «Giao cho người làm» | resting card Kèm «… nắm 1 chứng cứ về ta, thiện cảm −−, oán ta ++ …» | +1 / −5 / +9 | «(… nắm chứng cứ +1, thiện cảm -5, oán +9)» |

## Seen, not changed (other units — FOREMAN D)
- **Dọa tố đối thực face vs the real road (law 3 / 6):** on LIVE the j15 face says «hỏng: X không chịu, có thể bẩm lại với chủ» with tmOdds+threat odds, but the real road is jagacts3 p3Cnv «black» (Nghe lời / Mặc kệ; Mặc kệ's miss = SHE reports the servant's affair to the master, servant Chủ tin −, maybe Tân Giả khố). Face words + odds should come from cnvBlackOpts — D data, next unit.
- tmFear «kẻ đi đưa lời sợ liên lụy»: real thiện cảm −4 of her sent servant is named after the tap, words only on the face (same law 3 kind, small).
- The kit drops «chủ ấy» in the generic piece (K-NAMED-REL-MARK, B, filed).
- Faces read the master's dry run on the day; the daily caps (joanpace) can make the tap 0 later the same day — «có thể» covers it.

---
# §EV-FACE-C-FIX RESULT (worker session_01964izGSYWFCuks8GjfW1UE, FOREMAN D c5) — review/ev-face-rescan-c c3bbfd36 (dcd35b48 + 2; off LIVE 269f21d2)
PRIORITY #1 CHECK: OD law 3 (Tốn exact; Được / Mất / Kèm marks, OD L2677–2690) + laws 4 / 9 / 11 / 12 | main 269f21d2 (LIVE) | review/ev-face-rescan-b 20feca88 (NOT touched) | reused: kit o.kem → «kèm ngay:» (K-KEM-EITHER, j25 optLine kx), jcover actCSee / covOwnDuc, BAL.charge.cover.ownDuc, rv26 real-tap recipe (help-housemate-video setup) | claims: CLAIMS row EV-FACE-C-FIX.
KIT CHECK: reuses kit o.kem / «kèm ngay:» (j63 kaRows Kèm row .kr-kem), plaque kitFaceOf (§98.20b), kitParse; no kit file touched (jk*/j19/j63/jfocus/jdoor untouched). kit-std-scan REPORT_ONLY Fold + iPad: branch KIT-STD-SCAN PASS = LIVE PASS, 0 page errors.
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» → the plaque has no Kèm place: KIT REQUEST K-PLAQUE-KEM filed (dev/kit/KIT_REQUESTS.md on the branch).

## Items — before / after (whole family each, law 11)
| item | root cause | fix | before | after |
|---|---|---|---|---|
| F1 sab piece row | rcvSabAdd glued «kèm ngay:» into the option's x; j25 optLine's unlabelled-x path folds every x piece into one «thành:» / Ghi chú line → the label is lost (card: Ghi chú / Thành; plaque: Được on Fold, Mất on iPad) | jrcv `rcvSabKem(t,who)` = the kit's own either-way input **o.kem** (optLine → «kèm ngay:» → Kèm row). Options: j9 Nhờ giúp đỡ, jshelf Ghé chơi, jtwoway Hòa giải (add(k,x,kem)), jration Mượn son phấn. ACT Kết giao (j8) / Nhờ ơn người quen (jecon): `get kem()` (x back to LIVE text); printers j6 rvButtons + j15 rvGroups add «kèm ngay: a.kem» (j15 never printed a.x for AOUT acts → Kết giao had NO piece there). Text faces read by kitParse (j10 faction buttons, j14 thư, j83 Xin đồ cấm) keep rcvSabAdd (already a Kèm row). | card row: Nhờ giúp đỡ «Ghi chú», Ghé chơi «Thành» (dcd35b48); LIVE: absent | card row **Kèm** (every family face, gate C); plaque (kit §98.20b has only Tốn·Được·Mất) = **Mất** «<tên> có thể đem chuyện đi kể: Danh −−» on Fold AND iPad (real taps) — never Được; tap = Danh −2, result card «Mất Danh −2» |
| F2 j70 printers | j70 twinNow70 c0 / «… ngay, không đợi thời cơ» (k row, x, sgLine) / plan card «Bày mưu: …» / huydung button printed fmt(A.c); jdf Dư đồ tile fmt(a.c) | all through actCSee (plan card: the Đức the act takes when it strikes via runAct, j70 L215) | «Tung tin đồn ngay» Tốn «không tốn bạc», tap Đức −2 | Tốn «Đức 2», tap Đức 60→58 (real tap iPad + Fold); every j70 card of every deed act = real (gate D) |
| F3 Tốn exact / double take | tyrob takes BAL.ty.act.duc in tyActDo AND the jcover hook (not ownDuc) → −6; laydo / laydol take LO.act.duc on every tap (ownDuc, so nothing printed); giahoa took a TYPED −4 only on a win, no face | design (jcover header + BAL comment: «only where the road has no Đức cost of its own … the hook never takes it twice») → the road's own Đức is the intended one: tyrob/tyrobl added to BAL.charge.cover.ownDuc (taken once, −4); act getter `ducSure` (BAL: LO.act.duc, BAL.ty.act.duc) read by jcover covSureSee → actCSee → Tốn; the same Đức removed from their AOUT THÀNH line (it is not win-only); giahoa: BAL.eff.j92.ducWdFrame (law 4) + THÀNH mark in AOUT.giahoa | tyrob face −2 / real −6; laydo / laydol face none / real −4; giahoa no mark | tyrob −4 = −4; laydo −4 = −4; laydol −4 = −4; giahoa THÀNH «Đức −4» = win-only −4 |

## Forced gate + mutation
- dev/test/rcv-sab-face.js + part **C** (ROW: the piece's kit row must be Kèm, plaque reader never Được; topic options ×4 kinds, ACT ally/blockf, j15 rvGroups) + part **D** (every DEEDW + ownDuc act: sure Đức measured with forced win = forced lose, vs the Đức in Tốn of the ACT face (actCSee) and of every j70 card — ngay, twin, every «Bày mưu» plan; win-only Đức checked as THÀNH mark). **LIVE 269f21d2: RESULT FAIL 78** (A 17, B 5, C 10, D 37, source 9) → **branch: RESULT PASS** (107 ok). **Mutation** (built page: covSureSee → 0, rcvSabKem → ""): **RESULT FAIL 27** (A 15, C 9, D 3) → restored.
- Not reached by the forced target search (no valid target in a fresh game): musk, catswap, kframe, steal, pushp, uyhiep, tat, phatquy, blockf, tyrobl, phonghoa, batnat, thaopet, petsteal, pgift — static: all have c.duc (own) or no own Đức inside the road (hook → actCSee) except **tat** (ownDuc, Đức BAL.slap.duc[tier] by the tier picked; its ACT face says «Đức ngươi giảm theo độ nặng», no number) → NEXT unit (tier faces of Tát).

## Real taps (law 12) — offline build, CDN stubbed (route abort + serviceWorkers block), #kload/#klife removed, overlays tapped away; only forcing = rcvPick «sab»
- Fold 755x1000@2 «Nhờ giúp đỡ» plaque: Tốn 1 khắc · Được (LIVE text) · **Mất «Quý phi … có thể đem chuyện đi kể: Danh −−»** → tap ✓ «Chọn» → Danh 60→58, KẾT QUẢ «Mất Danh −2». iPad 1180x820@2: same rows, same tap. Shots looked at (scratch only).
- j70 «Tung tin đồn ngay, không đợi thời cơ»: card Tốn «Đức 2» Fold + iPad → tap ✓ → Đức 60→58 (iPad run 1, Fold run 2). Fold run 1 (another seed) gave «ta không được gì, cũng không mất gì» (Đức 60, khắc spent): the act did not run at all in that seed (no deed) — not a face/tap mismatch of this unit, but reviewer please look.
- INFO iPad: the enlarged plaque card is narrow; with a long Được text its Mất row sits below the fold of the card's scroll box (kit layout; same on LIVE) — noted in K-PLAQUE-KEM.

## Gates
one-core-guard PASS (exit 0). oldsave-r1 (LIVE 269f21d2 build → branch, 755x1000 / 1180x820 / 1366x1024) RESULT 16 / 16. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS, 0 page errors. 0 file deletions; diff vs LIVE 24 files +146 / −35. index.html / sw.js / assets.json NOT committed.
## Lander note
merge-tree c3bbfd36 × review/ev-face-rescan-b 20feca88: **one conflict, dev/build/j70.js** — the «Bày mưu: …» plan-card line (-b and this unit both edit it). Resolve: keep -b's line and add this unit's `const dS=…` line before it + `c:Object.assign(<-b's c>, dS?{duc:dS}:{})`. Everything else auto-merges.
## Seen, not changed (other units)
- j92 wdFrame takes a TYPED Bạc −40 on top of ACT.giahoa c.bac (Bạc family → §EV-FACE-RESCAN-4 / -d).
- Tát (tat) tier faces: no Đức number (above).

---
# §EV-FACE-B-FIX-2 (worker session_01964izDzcjuFEkjs4wTC5uR, FOREMAN D) — review/ev-face-rescan-b 1cb0b0a4 (= 20feca88 + 1; merges clean onto LIVE 66db13f1)
PRIORITY #1 CHECK: RV-D-25 r2 FAIL 2 (reports/ev-face-rescan-b-rv25.md §r2) | OD laws 3 / 4 / 6 / 7 / 11 | LIVE 66db13f1 (269f21d2 is its ancestor) | reused: j42 cnvBlackOpts (the black road's own options + BAL.ag.par3.cnv.black), jagstf2 stf2Pick weights, jagwhy npwShare (slip share), jstatpace spSee / jaudit aaMulRange (the pace peek), joanpace opStep (cap rule, mirrored read-only as opDnSee does), jamove amOldBtns (the drawn face of the moved card), tell-face.js | claims: CLAIMS row EV-FACE-B-FIX-2.
KIT CHECK: no kit part added or changed (jk* / j19 / j63 / jkpcard untouched); the face is plain option text read by kitParse / kaRows (Tốn / Thành / Kèm / Bại rows, odds chip). dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: **branch KIT-STD-SCAN PASS = LIVE 66db13f1 PASS**, 0 page errors.
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» — no kit part needed; nothing drawn.

## FAIL items — before / after (whole family, law 11)
| item | root cause | fix (one place) | before (20feca88) | after (1cb0b0a4) |
|---|---|---|---|---|
| (1) Dọa tố đối thực face on the default road (law 6 / 3) | j15 printed «hỏng: X không chịu, có thể bẩm lại với chủ» unguarded; on a fresh game (p3On / stf2On / p3CnvOn true) the tap takes jagacts3's «black» road (cnvBlackOpts: Nghe lời / Mặc kệ) where nobody tells about HER; its odds word was tmOdds+threat, not the servant's real pick | ONE face in jagknow: `doaBlack(s)` (the road the tap takes), `doaOdds(s)` (black: `stf2Share(s,cnvBlackOpts(..),"obey")` = the true chance of the servant's own pick — jagstf2 `stf2W` now holds the pick's weights for both, jmind `mindShare` = slip share (npwShare) + weight^temp; else tmOdds + threat), `doaFailX(s)` (black: «X mặc kệ lời dọa (giữ kín được: <odds>), lộ thì ngươi mách <chủ> chuyện đối thực của X: X Chủ tin −10, bị đày xuống Tân Giả khố: <odds>» from BAL.ag.par3.cnv.black; else the old tmRefuse clause + doaTellX). Family: both printers (j15 person card / its moved plaque, j10 Cung nhân list) use it; `grep "bẩm lại với chủ"` = jagknow only now. j42 «Mặc kệ» missed after-line names the servant's real Chủ tin change. | j15 face «… · hỏng: X không chịu, có thể bẩm lại với chủ» + odds tmOdds; j10 list: no hỏng at all on the default road | j15 / plaque: «Tùy duyên · … · Bại X mặc kệ lời dọa (giữ kín được: Khó lường) · lộ thì ngươi mách <chủ> …: X Chủ tin −−− · bị đày xuống Tân Giả khố: Hiểm»; j10 the same words with numbers; tap Mặc kệ missed: master knowDT += X, X Chủ tin −10, her master's thiện cảm / oán to HER 0, log «… (X Chủ tin -10)»; kept: «… không ai nói ra» |
| (2) tell-face R4 (and R6) flake: real oán = face +1 | NOT state order: pvOan rounded n × nết BEFORE the pace peek (aaNum → Math.round → spSee), while oanAdd paces the UNROUNDED n × nết (j28 persF) with the holder's carry x.spc «oan:me». Probe 140 tells, random carry: **21 off by ±1**; + a nết ×2.1 rise (16.8) is cut by the daily cap BAL.oanPace.day 16 in opStep, not in the preview (+11 shown, +10 real) | jaudit `pvOan(t,n,lab,own)`: peek the unrounded rise, round once at the end (every pvOan caller, whole family); `own` (spyLearn runs inside opOwn) also peeks the daily cap via the new read-only joanpace `opUpSee` (mirror of opDnSee); tellMarks passes own = 1 and drops the oán piece if the cap is used up (as thiện cảm) | probe 21 / 140 off; tell-face R4 2 / 10 FAIL (reviewer), my R6 1 / 5 | probe **0 / 150**, **0 / 140**; tell-face **10 / 10 Fold + 10 / 10 iPad PASS** (61 ok each) |
| R5 j7 «Thử lòng trước» source-only (r2 N1) | — | tell-face R5 runtime: the real PEND.eunuch card for a real servant, face read after the fresh day, roll missed → spyLearn | source check only | face thiện cảm −5 / oán +6 / Danh −3 = tap −5 / +6 / −3, after-line names both |

## Gates (offline build CTM_IMG_BASE="", CDN stubbed; index.html / sw.js / assets.json NOT committed)
- **tell-face.js** (now R1–R7; R3a = RUNTIME black road: the DRAWN j15 face via jamove amOldBtns (the moved plaque's raw string → kitParse) + the j10 list face; no «bẩm lại với chủ»; «Mặc kệ» + Chủ tin + Tân Giả khố named; odds word on both = doaOdds; doaOdds vs 1500 real stf2Pick picks within 6 (e.g. 43 vs 41, 50 vs 48); real threatServ taps Mặc kệ missed / kept; R7 = deterministic carry sweep, every master × 7 carries, face oán vs spyLearn; `VP=ipad` for 1180x820): **branch 10 / 10 Fold + 10 / 10 iPad PASS · LIVE 66db13f1 FAIL 33 · mutation A (old rounding pvOan) FAIL 2 (R5 +8 vs +7; R7 23 of 70 off) · mutation B (doaFailX always the old words) FAIL 5 (R3a j15 + j10 tell promise / no Mặc kệ / Chủ tin).**
- **ev-face-num-scan** 16 units (`EXTRA=1 FACE=1 DLGS_ONLY=rd:bd_hen#6,nr:ch_co_10#0,nr:ch_bi_10#0,rd:pt_su#6,rd:td_tichbien#4,rd:bd_luuly#4,nr:dtq_bien_6#0,nr:td_ke_5#0,nr:thd_tro_7#0,j7:vulan,j7:condemnedmaid,j68:gossipTea,j72:rsv_tin,j72:tin_doi,j72:j72c-social-004,j70:thr`, fold,ipadAir, default FACE_FAIL incl. mat-risk): **ALL PASS 22** (Fold 50 taps / 16 cards, iPad 100 / 32; phantom / band info only).
- one-core-guard **PASS** (fails 0, inline 2620 ≤ 3592). oldsave-r1 (LIVE 66db13f1 build save → branch, 755x1000 / 1180x820 / 1366x1024) **RESULT 16 / 16**. kit-std-scan PASS = LIVE PASS. 0 page errors. **0 file deletions**; delta 20feca88..1cb0b0a4: 9 files +85 / −16. merge-tree vs origin/main 66db13f1: clean.

## Real touch taps — BLOCKED offline (say so plainly)
Recipe (rv26) rebuilt: hasTouch, serviceWorkers block, CDN stubbed (also tried 1px image stand-ins), another palace's servant (known đối thực, k61 «Đã quen») staged alone on her home stage, `popIdx=0;render()`, touch tap on the card tab «Hại người 3/3». Fold + iPad: the tab turns on but **no plaque hangs** (jkpcard: pane .pcg.on height 0, the acts stay in the hidden .kpc-src; Giao thiệp's plaques DO hang). **LIVE 66db13f1 behaves the same** in this setup → not this unit's change; I could not finish a finger tap on «Dọa tố đối thực» here. The face the plaque reads (the moved card's raw string) and the real handler (threatServ) are checked at runtime by tell-face R3a on both viewports instead. Scratch: /home/user/wt/efb2-out (realtap.js, shots looked at; not in git / CDN). Ask: a reviewer box with the CDN, or FOREMAN B (jkpcard) if the harm pane is meant to hang offline.

## Seen, not changed (other units — FOREMAN D)
- R4 / R1 roads also take «Đức −2 vì mua chuộc / dọa người hầu của …» (jsvt BẤT KÍNH covert act, only when the master was not greeted this buổi): not on the Mua chuộc / Dọa tố Tốn (law 3, Tốn exact; jsvt / jcover family → EV-FACE-C kind).
- pvOanSet rounds each chunk before the pace (same ±1 kind, several oanAdd per case) — not touched; pvOan non-own callers still skip the incident fold / daily cap (they print the full step; «có thể» faces).
- tmFear «kẻ đi đưa lời sợ liên lụy»: words only (seen by the previous fixer, unchanged).

---
# §EV-FACE-RESCAN-5 RESULT (worker session_01964izCwSTSEMipyJeevuJE, FOREMAN D) — review/ev-face-rescan-e bccd3ecd (stacked on -d b87bb1af; -d untouched)
PRIORITY #1 CHECK: OD law 1 (two-way) + law 2 (bạc twin) + law 3 + law 4 + law 11 | main 269f21d2 (LIVE, unchanged) | review/*: reused j70 S.nb70 / nbLend70 / nbRun70 / nbWire70 (-d), j70c j70Tier / j70TwSuc, jstory twinSuc, jecon actBac, jtamco econRoadNpc, act-audit LIB (real taps); did NOT edit -d b87bb1af (RV-D-28) | claims: CLAIMS row.
KIT CHECK: no kit part added or changed (jk* / j19 / j63 untouched); the only player-visible text is her existing log line «Không dùng bạc: ngươi bỏ sức thay N bạc (Sức -s).» and the kit's own result card. dev/kit/KIT_CHECKLIST.md. kit-std-scan REPORT_ONLY Fold + iPad: branch PASS = LIVE PASS (0 findings both).
LUẬT KIT TRƯỚC: «[OD:L491] LUẬT KIT TRƯỚC (KIT-FIRST RULE, restated, priority #1): EVERY place showing info (chips, stat rows, relations, cards…) across the game must come from the standard kit. Workers must NOT write/draw their own style. No kit yet → worker stops, reports to the coordinator → build the shared kit component, record it on the kit page (KIT.md + kit sample page) → only then workers use it.» — no kit part needed; nothing drawn.

## Before / after (one flow for her and NPCs, law 1 + 4; whole family, law 11)
| item | before (-d b87bb1af / LIVE) | after (branch) |
|---|---|---|
| NPC «…, không dùng bạc» plot (newPlot70 p.nb) at the strike | exec70 → mindRun → ACT f paid the act's jecon Bạc; ACT ok needed a.bac ≥ price → a poor NPC's plot ended «miss» (probe: Bạc 0 → miss ×40; Bạc 999 → Bạc −22…−59, Sức 0) | exec70 → `nbSet70` marks the ACTOR (her S.nb70, an NPC a.__nb70) BEFORE okAct70; `nbOf70(a)` read by the ONE nbLend70 / nbRun70: price lent to the check + the run, taken back, paid as Sức = twinSuc(paid, rank at the strike, route tier); Bạc never moves; mark cleared in finally |
| her twin with an EMPTY purse | okAct70 ran before her mark → «miss» (-d gate only tested a full purse) | strikes; Sức = face «Sức -s khi ra tay» |
| route tier at the strike | -d `try{tier70(...)}` — tier70 is closure-local in j70c → ReferenceError caught → tier 0 always (Sức ≠ face tier) | `j70Tier(r).t` (j70c's exported reader) |
| acts wired for the twin | nbWire70 wrapped OWN70 only → bribe / huydung (M70 acts with bạc routes) paid Bạc on a twin strike (hers too) | every M70 act + OWN70 |
| NPC road during a twin strike | jtamco econRoadNpc saw the lent price → bought the «hire» road with bạc (−10…−30) | sees an empty purse while the twin act runs (NB_RUN70); the Tâm cơ road stays |
| rank for the twin Sức | read after the act (an act that demotes changed the band) | the rank held when the act starts (= the face) |

## Gate + mutation (dev/test/scheme-bac-face.js extended, same file)
- (H) her twin, empty purse: strike, Bạc 0, Sức taken by the twin = face «Sức -s khi ra tay». (N) NPC twin plots (every M70 bạc route, NPC Bạc 0 and 999, the act's own rolls; harness holds off only the j95 motive gate and the jptime errand so the strike runs now; a fresh life when the cast thins): Bạc unchanged, no mark left, never «miss» where a full purse would strike, twin Sức ≤ twinSuc(price, rank, tier), ≥ 6 full payments.
- **LIVE 269f21d2 FAIL 513 · -d b87bb1af FAIL 40 (NPC rows + her empty-purse «miss») · branch PASS ×4** (409 face rows, 0 wrong; ~70 NPC twin rows).
- mutation (nbSet70 marks her only): **FAIL 33** (38 NPC rows) → restored PASS.
- one-core-guard PASS (inline 2607 ≤ 3592, fails 0) · oldsave-r1 LIVE→branch RESULT 16/16 · kit-std-scan REPORT_ONLY Fold+iPad branch PASS = LIVE PASS · 0 page errors · 0 deletions · diff vs -d: 2 files +51/−10 (j70.js, the test). index.html / sw.js / assets.json NOT committed (offline build, CDN stubbed).

## Real touch taps (hasTouch, CDN stubbed, act-audit LIB + HIDE; scratch /home/user/wt/efr5-out/realtap.js + shots, not in git / CDN; looked at every shot)
| device | taps | result |
|---|---|---|
| Fold 755x1000 | Bạc 0 · «Bày mưu» card → plaque «Bày mưu: …, không dùng bạc» (Tốn Sức 16) + ✓ → «Thời cơ ra tay» card → «Hạ độc vào điểm tâm …» + ✓ | Sức 80→64 at the route; strike: result card «MẤT Sức −16 · không dùng bạc, Đức −10 · thời cơ ra tay», header Bạc 0, log «Không dùng bạc: ngươi bỏ sức thay 24 bạc (Sức -16).» (LIVE / -d: «miss», nothing happens) |
| iPad 1180x820 | same | same: «MẤT Sức −16 · không dùng bạc», Bạc 0, log «… thay 22 bạc (Sức -16).» |
| both | other runs | real outcomes seen: the bought maid refuses at the route («refused»), her own maid begs off at the strike (act not run → no Sức) |
NPC strikes are not tappable (an NPC's own turn); covered by gate (N).

## Seen, not changed (for the foreman)
1. «Thời cơ ra tay» strike plaque (j70 optsWhen70) prints Tốn «không» while the tap takes the act's price (Bạc P, or Sức s on a twin) — law 3 at the tap. The exact number needs a display-only Tốn piece (option c is applied by the tap → double pay): = K-TON-LATER, being built by B-KIT-PK (review/kit-plaque-kem). Also her route plaque lifted shows Mất cut at «…về ta +» on Fold (the «Sức -s khi ra tay» piece is the first «kèm» but not visible on the lifted plaque) — same kit piece.
2. Harness: the «Thời cơ ra tay» card pushed right after the route ✓ sometimes stays behind the old card (timing in the scratch script only, not the game).
