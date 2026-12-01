# D-FOCUS-GM — door focus plaques: Được / Mất from the real source (Foreman D; worker session_01964izFBkV5hJzdV5WhcVCa)

PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 (Tốn exact; Được/Mất marks only, BAL.mark.cut via kitMk) + law 9 + law 11 | main 4bc3de03 (LIVE has the fault, RV-D-17 note 1) | review/d-chain-r2 5c501874 (RV-D-17 PASS; jdf dfTon = one plain-Tốn feeder) | claims: this row only.
KIT CHECK: reuses kitFaceOf (jfocus, the ONE plaque reader), optLine → kitParse (kit line), jone K-TIER-RANGE kline, kit faceHTML. No new part, no CSS, no kit file touched.

Branch **review/d-focus-gm fd6964c8** (from review/d-chain-r2 5c501874; lands right after d-chain). 0 deletions.

## Cause (confirmed)
The person card door button of a TIER row wears the WORD-CLEAR-2 ways face (jone `ONE.face`: Tốn per way + Ghi chú, no Được / Mất rows). jdf `dfActs` (and kit jkpcard `actOf`) take Được / Mất with `kitFaceOf(<that button>)` → «Được: không · Mất: không». Two kinds of door wear it:
- ONE doors (tier row with one tier → jone falls back to ONE: the tap runs ONE seeded member): «Hãm hại» P7, «Hạ uy thế» P8, «Dò la» P5 (rivals; «Tố cáo» P11 is a KEEP door and already showed its rows).
- 2–3 tier doors (tap opens the tier card): «Dò la tin tức» (maid, `dola`), «Khiêu khích» P6 — same false «before».
Found on the way (same fault, law 3): a ONE door's plaque Tốn dropped the picked member's own non-bạc price — «Hãm hại» picking Ngáng chân showed «2 khắc · Hạ độc: Đức 10 · Hạ độc: Bạc 31» (its own Đức 4 hidden).

## Fix (D side only)
- jdf `dfOneFace(o)` (window): only doors of a TIER row (`ONE.mode(o.door)==="tier"`). ONE door → Được / Mất (+ odds word) from the picked member's OWN kit line `o.mx` (jone, unflattened), Tốn = the option's kit line (`optLine({...o})`: the member's fields jone copies + tonx, without the ways face since `_fp` is not copied). Tier door → Được / Mất from its K-TIER-RANGE line `o.kline` (union over open tiers); Tốn stays the host's. All read by kitFaceOf → kit marks. Plot picks (P70) keep j70TonL and now add the other ways' tonx pieces (MAIN 212 no hidden cost).
- jone: `d.mx = m.x` (picked member's own line) on the ONE face — data only, no behaviour change.
- Talk «one» doors (talk / gh / tq) unchanged (their card button already is the member line).

## Whole family (LUẬT SỬA CẢ NHÓM) — scan (rivals ×6 known + unknown, home people)
| surface | reads Được/Mất from | 5c501874 | fd6964c8 |
|---|---|---|---|
| focus view, ONE door (P5/P7/P8) | door button (ways face) | 28 empty | 0 (member line) |
| focus view, tier door (dola, P6) | door button | 3 empty | 0 (kline range) |
| focus view, in-person act | member card line (DOOR.more cm.x) | ok | ok (untouched) |
| card door rows (PEND.door / J2) | each member row | ok | ok |
| deck doors (Hành sự) | jone deckPaint = picked member rows | ok | ok |
| pop-up / panel plaques (kit jkpcard actOf) | door button | same fault | **KIT REQUEST K-PCARD-DOORFACE** (dev/kit/KIT_REQUESTS.md, for Foreman B keeper) |
| jkstage answer cards | answer card rows | ok (no door container) | ok |
Left, NOT a container fault (separate law-3 item for the foreman): «Nhờ giúp đỡ · vừa» (talk option, no door) — its own line has no Được / Mất at all (only «Ghi chú: nàng có thể giúp hết lòng, làm qua loa…»). Also «Giúp đỡ nàng»'s line prints «bớt oán ta 5» (exact number in Được, jaudit pvOan) — card and plaque alike.

## Checks
- **plot-scan SCAN_VIA=focus (new check: door plaques Được/Mất == the real outcome marks — expected computed apart from the host: ONE.members → ONE.pick with the door seed → member's own m.x → kitFaceOf; tier = kline; never empty; no exact signed number)**: 5c501874 **SCAN FAIL 48** (24/24 per act pass, all empty) · fd6964c8 **SCAN PASS** (24 read, 0 bad; Tốn checks unchanged 0) · mutation (Được/Mất read from the flattened option line instead of `o.mx`) **SCAN FAIL 8** («chuộng giản dị: quý +» piece lost).
- Real taps `dev/test/d-focus-gm.js` (Fold 755x1000 / iPad 1180x820): Fold — 6 ONE-door plaques lifted by a real tap show the member's pieces (count + marks), marks-only PASS, page errors 0. **OPEN (harness, not the fix):** iPad run opens the focus on the wrong person after the first (home maid stays current) and the ✓ check reads `ONE.last` null (the run is held by the on-figure / act flow) — see handover.
- NOT yet run on fd6964c8: plot-scan auto + talk, plottap (`DC_ONLY=plottap node dev/test/d-chain.js`), one-core-guard, kit-std REPORT_ONLY vs base, shots looked 3×.

## HANDOVER (rolled at the context mark)
Worktrees: /home/user/wt/dfgm (review/d-focus-gm, built offline with the real IMG_BASE via the build_site part before assets.py — CDN 403; served :8901), /home/user/wt/dfgm-base (5c501874, IMG_BASE "", :8902). Probes /home/user/wt/dfgm-probe (fam.js = family scan, dm.js, p3/p6). Shots: none worth sending yet (/home/user/wt/dfgm-shots).
Successor: (1) d-focus-gm.js — use the person index at dfOpen for every step on iPad too (re-open focus by `ref`), and for ✓ either stub the on-figure play the way plot-scan does (`DF.F={react(){},play(){return null}}`) or read the result card; then FAIL-on-base / PASS run + shots both devices, look 3×. (2) gates listed above. (3) Foreman: KIT REQUEST K-PCARD-DOORFACE → B keeper; the two law-3 items above.
~85% xong / ~70% chơi được
