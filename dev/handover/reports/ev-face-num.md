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
