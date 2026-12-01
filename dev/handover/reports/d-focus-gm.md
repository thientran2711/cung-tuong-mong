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

---
# D-FOCUS-GM-2 (successor; session_01964izGLLT1LP5s78GMKZNC) — review/d-focus-gm **7ae6d407** (code 844776a1)

PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 (Tốn exact; Được/Mất marks only via kitMk/BAL.mark.cut) + law 4 + law 11 | main 4bc3de03 (LIVE has the raw «bớt oán ta 5») | review/d-focus-gm fd6964c8 (predecessor) on review/d-chain-r2 5c501874 | claims: D-FOCUS-GM-2 row.
KIT CHECK: reuses the kit choice formatter (jk2b markTxt/kitMk, kitHintSign «bớt oán» = gain), kitParse/optLine, kitFaceOf. No kit file (jk*) touched; no CSS; K-PCARD-DOORFACE left to B.

## Part 2 — the two law-3 items + family (DONE, pushed 844776a1)
Cause of «bớt oán ta 5»: jaudit `pvOan(t,n<0)` with no label printed an UNSIGNED number; the kit choice formatter marks only SIGNED numbers, so the exact 5 reached card + plaque (every pvRel / AOUT fall of oán: «Giúp đỡ nàng», «Tạ lỗi», «Nhún nhường», «Trò chuyện / Hầu chuyện · nhẹ», pet care).
Fix (data side only):
- jaudit pvOan fall → `nàng bớt oán ta −N` (signed → kit marks «nàng bớt oán ta −−»; «bớt oán» is the kit's own gain word, so it stays in Được — a plain «oán ta −−» was put in Mất, checked).
- j9 «Nhờ giúp đỡ»: its line now carries the REAL outcomes of helpAsk (jrcv rcvHelpOpts, her side as asker), all BAL: Thành «Bạc ++ hoặc chứng cứ +» (BAL.ag.cx2.help.bac / BAL.ag.ev.one), Bại «nàng từ chối thì hai bên quý nhau −−, nàng đem đi mách thì Danh −−» (help.fail / BAL.rcv.help.danh); the receive word + «nàng có thể giúp hết lòng …» stay as Ghi chú.
- Same family (unsigned / typed change on a choice): «Thỉnh an» Hoàng hậu «nàng bớt ghen 5» (typed in jaudit + j2 go) → BAL.talk.thinhGhen (new key, 5), signed, go reads it (law 4); j24 apSorry «nàng bớt oán N» → signed; j7 «các con khỏe thêm 10» (typed) → BAL.eff.j7.hpGo_4 signed.

| check (dev/test/d-focus-gm-lines.js: every talkOpts line × 26–27 people of every kind + every ONE-door member m.x, read as the kit draws it) | 5c501874 | 844776a1 |
|---|---|---|
| (a) unsigned stat change in Được/Mất | 16 («bớt oán ta 5/8/15», «bớt ghen 5») | 0 |
| (b) «Nhờ giúp đỡ» has a mark in Được AND Mất | 5 FAIL | 0 |
| (d) oán/ghen fall sits in Mất | – | 0 |
| total | **LINES FAIL 21** | **LINES PASS** (164 lines, 17 oán/ghen-fall pieces, page errors 0) |
Mutations: pvOan back to unsigned → LINES FAIL 17; pvOan as plain «oán ta −N» → LINES FAIL 12 (fall lands in Mất).
REPORT (not fixed, for the foreman — different form, wide): bare COUNTS in Được/Mất on door lines: «nàng nắm 1 / 2 chứng cứ» (Hạ uy thế, Tung tin đồn, Vu oan, Hãm hại, Ngáng chân, Chia sẻ bí mật: j17 caughtW / AOUT bribe, j63 kaCaughtTxt, j25, balAb), «biết 1 / 2 điều thật» (Dò la), «còn thiếu 3 công lao»; ~20 more sites game-wide print «nắm/thêm N chứng cứ» (j42, jlost …). Ruling needed: is an evidence COUNT an outcome that must be a mark («chứng cứ +»)? Also lines with no mark at all (Giao việc phòng bị, Dâng lễ vật, Xin bắt mạch, Xem sổ nguyệt sự, chest «Vu oan nàng») — info gains, listed by the scan's REPORT lines.

## Part 1 — real-tap harness (NOT finished)
dev/test/d-focus-gm.js (7ae6d407): every plaque now re-opens the focus on the person by ref at the same moment (buổi 0, figures stubbed), retries when a day card (Bổng lộc / Lật thẻ / Xử trí) closed it, clears Q and puts DF.p back in the visit before ✓. Last runs: Fold «ONE-door plaques read 6/6» PASS (Được/Mất = picked member, marks); iPad read 5 in one world, 1 in another (the focus opens on the HOME MAID's acts — the iPad scene swaps the visit/focus to her room). ✓ check still reads `ONE.last` null on both devices: the lifted plaque's ✓ is hit (elementFromPoint = .kpk-gob ✓) but by then the focus is gone (DF.F null, dfHere −1, a day card in Q) → dfTap drops the tap.
NOT run: plottap, plot-scan auto+talk+focus, one-core-guard, kit-std vs base, shots (none taken worth looking at).

## HANDOVER
Worktrees: /home/user/wt/dfgm2 (review/d-focus-gm, :8911), /home/user/wt/dfgm2-base (5c501874, :8912). Offline build: `bash /home/user/wt/dfgm2-build.sh <wt>` (build_site.sh minus assets.py / CDN curl; then `git checkout sw.js`). Probes /home/user/wt/dfgm2-probe (boot.js, p1 Nhờ/Giúp lines, p3 kit placement). Scan outputs lines-base.txt / lines-new.txt there.
Successor: (1) harness ✓: stop the day from moving under the focus — stub the day queue (DQ / dayq pushes) or freeze `endTurn`/buổi events while the focus is open, OR drive the ✓ through a deterministic seed world (fixed seed, no day cards), then FAIL-on-base / PASS, shots both devices looked 3×; iPad: find what swaps the visit to the home maid (scene rebuild of a home visit holding a stranger) — maybe give the rival a palace place «r<id>» once dfOpen works there (it failed «no cur» at r<id> in my try). (2) gates listed above (kit-std ≤ base, 0 deletions beyond base). (3) Foreman: the evidence-COUNT ruling above; K-PCARD-DOORFACE stays B's.
~88% xong / ~70% chơi được
<<<<<<< HEAD

---
# D-FOCUS-GM-3 (successor; session_01964izCDbXQcmkyXhrkL9NS) — review/d-focus-gm **efcaf827**

PRIORITY #1 CHECK: OD law 3 + OD L2677–2678 (Tốn exact; Được/Mất marks) + law 2/6c/11/12 | main 9cc0b52a LIVE | review/d-focus-gm 7ae6d407 (D-FOCUS-GM-2) on review/d-chain-r2 5c501874 | claims D-FOCUS-GM-3 row. Foreman ruling kept: evidence COUNTS in Mất stay exact (law 6c real objects).
KIT CHECK: reuses kitFaceOf / kitParse / kit K-TIER-RANGE kline (jone); no kit file (jk*) touched, no CSS. K-PCARD-DOORFACE stays B's.

## (1) Real-tap harness dev/test/d-focus-gm.js — DONE, ALL PASS 69/69 (Fold 755x1000 + iPad 1180x820, one run each)
Causes found: (a) iPad «home maid»: the harness built a hand-made home visit holding a rival; the roster re-stages it (j95c render → j95stage) back to her room. Now she WALKS there (goTo, the game's move) to where the person stands when the walk lands (roster per khắc); the greeting card / entry pass are skipped as their own confirm steps. (b) At a palace crowd jkring holds her in the person RING (band over the tabs); the check uses the plain focus view (`__kringOff`) — same dfData groups. (c) ✓: with (a) the focus no longer drops; no stubs on the visit.
Checks per plaque: ONE door → lifted Được/Mất == picked member (count + marks), marks only, ✓ runs that member, **plaque Tốn holds every amount the ✓ took** (khắc/Bạc/Sức/Đức; «<way>: …» pieces = other ways); a ✓ that puts up a 2nd card → that card's Bạc == plaque's. TIER door (P5 3-tier, P6, maid ndo/dola/xtri) → Được/Mất == kline, ✓ puts up the tier card, plaque Tốn = a tier's whole price and nothing the tiers do not take.
Fix found by it (jdf dfOneFace, 1 line): a tier door's plaque Tốn was the host's bare «1 khắc» (maid «Nâng đỡ» hid Bạc 10–30, Danh 2) → now its kline Tốn range «1 khắc · Bạc 10 đến 30 · Danh 0 đến 2». Before: harness FAIL 2/72 → after ALL PASS 69/69.
Shots (offline, images blocked; /home/user/wt/dfgm3-shots, not in git) looked 3×: Fold + iPad lifted «Hãm hại» plaque — Được/Mất marks ok.

## (2) Gates on efcaf827
| gate | result |
|---|---|
| d-focus-gm.js (real taps, both devices) | ALL PASS 69/69 |
| plottap (DC_ONLY=plottap d-chain.js) | D-CHAIN ALL PASS 18/18 |
| plot-scan SCAN_VIA=auto,talk,focus | SCAN PASS |
| d-focus-gm-lines.js | **LINES FAIL 1** — «Xin Hoàng hậu giáng» member line puts a CONDITION «cần Hoàng hậu thiện cảm 45+» in Được/Mất (hh only; random world, not hit by -2's run). Not fixed (out of budget). |
| one-core-guard | PASS (fails 0) |
| kit-std REPORT_ONLY new vs base 5c501874 | 16 = 16 (2 rules) ≤ base |
| deleted files vs base | 0 |

## Found, NOT fixed (for the foreman)
1. «Hạ uy thế» picks «Vu oan» (talk opt, HARMK frame): plaque says Tốn «2 khắc», Được «nàng mất Danh và Sủng −−−» (old AOUT.frame line, j25 optLine), but the tap runs jevdoor's vo* act (runAct frame → VB tier): takes **Đức 2** and plants «2 chứng cứ tội nhẹ» — law 3 (Tốn hidden + wrong Được). Family: every VO_OLD key (frame/plant/giahoa) talk line should read the vo* key of her band (voTierFor) — jevdoor/j25 owner.
2. «Dò la» ONE member «Dò la» / «Nghe lén», «Hạ uy thế»→«Ly gián»: ✓ takes nothing and puts up a 2nd card («Tự ra tay / Giao cho người làm / Thôi») — law 2 (no multi-step) + «Thôi» card (owner 26/11 ~22:43Z); its rows print exact numbers («chứng cứ +1, thiện cảm -8»). Bạc matches the plaque.
3. ONE-door plaque Tốn shows an extra «1 khắc» beside the member's «2 khắc» (Hãm hại → Hắt trà took 2 khắc only) — misleading piece; P5 tier plaque Tốn repeats two ranges («0 đến 2 khắc · Bạc 0 đến 62 · 1 đến 2 khắc · Bạc 0 đến 23»).
4. «Lấy của» plaque Tốn text cut («(chưa làm đư…») on Fold and iPad — kit plaque overflow (B).
5. LINES FAIL 1 above.

## HANDOVER
Worktrees /home/user/wt/dfgm3 (branch), /home/user/wt/dfgm3-base (5c501874). Serve: `node /home/user/wt/dfgm3-probe/srun.js <root> <test.js> [args]` (in-process server, URL = argv[2]). Offline build: build_site.sh up to index.html (no assets.py / CDN) + `python3 dev/site/buildinfo.py $PWD $B`. Gate outputs /home/user/wt/dfgm3-probe/gates/.
~90% xong / ~72% chơi được

---
# D-FOCUS-GM-4 (successor; session_01964izDdaCokqXcMqiQqqhP) — review/d-focus-gm **2a6e063d**

PRIORITY #1 CHECK: OD law 2 + law 3 + OD L2677–2678 (Tốn exact; Được/Mất marks; conditions are not results) + law 4 + law 11 | main f6fbea44 LIVE (ls-remote) | review/d-focus-gm efcaf827 (D-FOCUS-GM-3) on review/d-chain-r2 5c501874 | claims D-FOCUS-GM-4 row. D ruling kept: evidence COUNTS stay exact (law 6c).
KIT CHECK: reuses the j63 rvGroups «Cần» row (data-kneed from ACT[k].x), kitParse / kitFaceOf, kit K-TIER-RANGE `kitLineRange` (+ jone `kline` read by optLine), jdf dfOneFace. No kit file (jk* / j19) touched, no CSS.

## Done (code e9305cd1 + 2a6e063d)
**(1) «Xin Hoàng hậu giáng» condition in Được — whole family (LINES FAIL 1).** Cause: j15 `rvGroups` appends `ACT[k].x` whole to the act card line when the act has no AOUT; its leading «cần Hoàng hậu thiện cảm 45+» became a Thành / Được piece (card, door member, plaque). Fix: j15 `rvXRes` keeps only result pieces; the condition stays where it belongs — the card's Cần row (j63 wrapper already reads it from ACT[k].x; checked: data-kneed holds it / LACK). The scan now reads EVERY rival act card (doorCardAll, open or locked, ~360–450 lines) → same family found and fixed: «Kết giao» «nàng bớt ghen 10» (unsigned, jaudit ally → signed, kit marks it), «Bỏ phấn lạ» «Sắc giảm 5–16 trong 1–4 tuần» on a choice (jrash AOUT → «Sắc giảm vài tuần», the act's own words like «Tát»; exact numbers stay in the result).
**(a) «Vu oan» face ≠ tap.** Cause: the talk «Vu oan» (j9 placeHarms, k frame) drew the OLD frame line (Tốn «2 khắc», Được «nàng mất Danh và Sủng −−−», «Danh ++») while the tap runs the vo* act of her band (jevdoor runAct VO_OLD → voTierFor): Đức 2/4/6 (+ Bạc 30/60) and «nắm thêm 2 chứng cứ (mức …)». Fix: jevdoor `voKeyFor` / `voOpt` / `voRange`; j9 the option IS the vo* act (key, odds, run); j25 keeps that key (AOUT outcomes) and shows `tonX` (the act's Đức/Bạc, exact, in Tốn; not charged by the talk runner — runAct spends it once). Family: the chest «Vu oan nàng» (opens door P16) showed «Tốn công, không được gì» → its face = the P16 tier range (kline, kitLineRange over the open tiers). NPC / old callers already go through runAct VO_OLD (unchanged).
**(c) extra «1 khắc» on a ONE-door plaque.** Cause: dfOneFace took Tốn from the copied OPTION line (host khắc + fields jone copies) — it could show the host's khắc beside the member's and lose a price the copy lacks (the new tonX). Fix (jdf): Tốn = the PICKED member's own Tốn (o.mx) + the other ways' «<way>: …» pieces. Tier doors untouched.

| check | base efcaf827 | 2a6e063d |
|---|---|---|
| d-focus-gm-lines.js (+ gate (e) condition-in-result on every act card, (f) «Vu oan» face = tap, chest real Được) | **LINES FAIL 26** (Vu oan Tốn lacks Đức ×7, Được ≠ tap ×7, chest empty ×8, «cần …» ×2, bớt ghen 10, Sắc 5–16) | **LINES PASS** ×6 runs (bad 0, page errors 0) |
| mutation: rvXRes → identity | – | LINES FAIL 2 (condition-in-result) |
| mutation: tonX dropped from j25 | – | LINES FAIL 9 (Vu oan Tốn lacks Đức) |
| d-focus-gm.js real taps Fold 755x1000 + iPad 1180x820 (+ new: plaque own khắc = khắc the ✓ took; tier Tốn read as a range) | – | 76/77 PASS — new checks all PASS (e.g. «Hãm hại → Hắt trà» plaque own «2 khắc», took 2: the -3 «1 khắc · 2 khắc» case; tier ranges ndo / P5 PASS); 1 FAIL = iPad «Khiêu khích» plaque did not lift on the real tap (tap/timing, no face read; same flake class as -2/-3). Earlier run (before the range fix): 63/67, fails = the «Bạc 0 đến 74» false read + iPad home-maid focus «no cur» / day card «Kính sự phòng» under the ✓ |
| plottap (DC_ONLY=plottap d-chain.js) | – | D-CHAIN ALL PASS 16/16 |
| plot-scan SCAN_VIA=auto,talk,focus | – | SCAN PASS |
| one-core-guard | – | PASS (fails 0) |
| kit-std REPORT_ONLY SUBS=0 Fold+iPad (same scanner) | 6 (2 rules) | 6 (2 rules), per-rule identical |
| deleted files vs 5c501874 / efcaf827 | – | 0 / 0 |
Harness note: the tier-door check read the K-TIER-RANGE «Bạc 0 đến 74» (the Nặng tier of P5 takes no bạc) as a flat «Bạc 0» → false FAIL in some worlds; now read as a range (every tier's amount inside, both ends real, no price the tiers do not take).

## NOT done → successor (HANDOVER)
- **(b)** «Dò la» / «Ly gián» ✓ puts up a 2nd card «Tự ra tay: <game> / Giao cho người làm / Thôi» (jsgame PEND.sgpick, SG_ACTS + data-a act cards + place talk acts). Two parts: (b1) the «Thôi» option — owner 26/11 ~22:43Z: remove (✕ closes); kit kitCancelIx (j3) already treats a no-fx «Thôi» as the cancel — check whether the kit still DRAWS it as a card on this stage (the -3 shot says yes) and drop it at the source (`{n:"Thôi",fx:{},showOut:true}` in sgpick) + the same family (36 files hold `{n:"Thôi"…}`; dev/test/thoi-live-scan.js / thoi-scan.py exist — KIT-STAGE-R5 owned the game-wide scan: check its branch first, PRIORITY #1). (b2) the 2nd card itself = a mini-game vs delegate choice (owner OD 25/11 ~04:12Z DELEGATE-NOMG keeps the «Tự ra tay» game) — law 2 «one tap gives the whole result» vs that feature needs a FOREMAN ruling before code (e.g. the ONE door member runs «Giao cho người làm» at once and «Tự ra tay» becomes its own member/tier, or the card stays as the mini-game entry). Also its rows print exact numbers («chứng cứ +1, thiện cảm -8») — law OD L2677 marks.
- **(c-2)** P5 tier plaque Tốn repeating two ranges («0 đến 2 khắc · Bạc 0 đến 62 · 1 đến 2 khắc · Bạc 0 đến 23») — not reproduced in my worlds (P5 showed «2 khắc · Bạc 0 đến 74»); it comes from kit kitLineRange (j19) merging tier lines whose Tốn pieces differ in order → if seen again: KIT REQUEST for B (never edit j19/jk*).
- **(d)** «Lấy của» plaque Tốn text cut («(chưa làm đư…») — kit plaque overflow → KIT REQUEST for B (not filed by me; check dev/kit/KIT_REQUESTS.md first).
Worktrees: /home/user/wt/dfgm4 (branch), /home/user/wt/dfgm4-base (efcaf827). Offline build `bash /home/user/wt/dfgm4-build.sh <wt>` (CTM_IMG_BASE=""); serve+run `node /home/user/wt/dfgm4-probe/srun.js <root> <test.js> [args]`; probe `CODE='…' node …/srun.js . /home/user/wt/dfgm4-probe/p1.js`. index.html is NOT committed (offline IMG_BASE); landers rebuild.
Shots /home/user/wt/dfgm4-shots (offline, images blocked; not in git) looked 3×: Fold «Hãm hại» Tốn «2 khắc · Đức 3», iPad «2 khắc · Đức 2 · Ngáng chân: Đức 4» — one khắc, marks only. Seen, NOT mine: iPad «Hãm hại» Mất carries a long plot hint («Bày mưu pha độc … ra tay ngay chỉ Khó lường … sa xuống Mong manh thì đành bỏ mưu») — a hint, not an outcome (law 3, P70 plot pick face) → foreman.
~91% xong / ~73% chơi được

=======
>>>>>>> f1cd776f1 (B-RV-8: REVIEW 17 interim)
