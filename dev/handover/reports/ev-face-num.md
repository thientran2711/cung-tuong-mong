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
