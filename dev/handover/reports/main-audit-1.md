# MAIN-AUDIT-1 — kit / size / one-core audit of LIVE main 3046dde8

Worker MAIN-AUDIT-1, session_018GAZk8h5vgRK6mXzmrypPD, child of MAIN 221 (session_018GAZkA84s72PsJshiqCr2J). depth 4. START_CTX ~4 % (get_session used_tokens read 0; estimate).
AUDIT ONLY: no game code changed. Build = `python3 dev/build/assemble.py && bash dev/site/build_site.sh` on a sparse worktree of origin/main 3046dde8 (build line 3046dde8 · 2026-12-02T17:43Z).
Devices: Fold 755x1000 + iPad 1180x820 (law 12). Screenshots at 2x (except the 2 xl-one end shots, 1x), in the CDN review folder
`https://ctm-img.victoria-tntt.workers.dev/img/_review/main-audit-1/<file>` (never in git). Whoever gives the verdict wipes it: `python3 dev/site/cdn_sync.py --wipe-review main-audit-1`.

PRIORITY #1 CHECK: owner ask 02/12 ~20:30Z (verbatim in the brief; not yet logged in OD, which ends at L2980) + OD:L2466 (25/11 ~07:00Z: focus figure = the stage size 1:1, S/M/L/XL standard sizes) + OD:L2289 (24/11 EVENT FRAME LAYOUT) + OD:L2977 (01/12 LOOK gate r10: (1) scene picture = no figure, (2) two-box dialogue = OD:L2289) + law 4/9/10/11.
Reused: every scan named in the brief + kit-focus-fig, fig-fill, book-fig-scale, popup-fullbody, ipad-size-ratio, ui-tour-states (the owner LOOK tour). `dev/test/frame-ratio-scan.js` **does not exist** on main; ipad-size-ratio.js was run in its place.
The only new read-only tooling: `numscan.js` (literal-number grep, part 3) and `cap-audit.js`/`lib-audit.js` (ui-tour cap.js plus a DOM figure measure per shot, dpr 2). These are kept in the session scratchpad, not committed.
KIT CHECK: reuses KIT_SIZE (jksize.js:17-25 frame + fig table), kitFrameLive3, kitStage/kitHand, kitFocus, kszPor3, kitFigBody.

**Short answer to the owner:**
- **Figures:** not all the same size. People on the stage, in the L person frame, the shop, the Tuần lục book, the tutorial guide and the focus view (Fold) are at standard size. But in every **XL** frame (Tin, Báo/notice, Đêm, long info, Đại kết cục / Kết cục, Đêm 1) the person on the left is drawn **~118–134 px tall where the KIT XL figure is 398 px** (fill 17–24 % of the frame body). The tall frame stands almost empty.
- **Layouts:** the shared kit is used (kit-std gate 1 item left; it was 28). Three layout families still break the rules:
  - the identity card (iPad, head under the top bar);
  - the XL end frames, which run past the bottom of the screen;
  - the two-person Việc nhờ talk on iPad (two FULL figures at 1.3× stage size, the talk box over both bodies). OD:L2289 / L2977(2) ask for the speaker full on the left, HER half body on the right, and no box over a figure.
- **One core:** every guard passes and **no new typed number since the baseline** (2400 inline rule numbers left, baseline 3592). Some numbers are still typed outside BAL in places the guards do not look:
  - 2 typed khắc costs in code;
  - ~15 private rule tables (H54, J71, E68CFG, J70CFG, Q72CFG …);
  - 8 bare `Math.random()` odds.

  This is old debt, not new invention.

---

## (1) FIGURES — every frame kind with a person on the LEFT

KIT size table (jksize.js:24): figure BODY height S 142 · M 218 · L 294 · XL 398 (design px; kindLay: choice/info/rule/notice/night = "big" → L; result/news = "small" → M).
The stage figures are the 1:1 reference (OD:L2466). Home stage measured image box: Fold 412–432 px, iPad 412–450 px.
Feet line: stage `--kfb`. "body" = skull→feet measured by the scans (fullbody-frames-scan, fig-col-fill-scan).

| # | Frame kind | Device | KIT expects | Measured | Result | Scan / shot |
|---|---|---|---|---|---|---|
| 1 | Stage (home, Dư đồ) | Fold / iPad | stage standard (KIT §33.9, kitStageScale) | box 412–432 / 412–450, feet on one line | PASS / PASS | ui-tour cap-audit |
| 2 | Person dialog (kpanel.kesdlg, coach, Lời dặn, pdlg) — size | Fold / iPad | L, one body for everyone | body 341.9–342.0 for 9 people (spread 0.02 %), cut 0, fill 0.71 | PASS / PASS | fullbody-frames-scan, fig-col-fill-scan |
| 3 | Lời dặn coach (Tống ma ma) — top gap | Fold | KIT 56.17: crown just under the name tag | ~170 px empty band between the name and the head (box 401 px) | **FAIL** (Fold) | tip-gap-fold.jpg |
| 4 | Nội vụ phủ shop | Fold / iPad | L | body 384.5, fill 0.785–0.795 | PASS / PASS | fullbody, figcol |
| 5 | **XL Tin trong cung (news)** | Fold / iPad | XL 398 (or M 218 by kindLay "small") | **body 117.9 px**, fig 129–130, fill 0.177 / 0.237 | **FAIL / FAIL** | fig-news-755x1000.jpg, fig-news-1180x820.jpg |
| 6 | **XL Báo (notice)** | Fold / iPad | XL 398 (kindLay L 294) | body 117.9, fig 128–133, fill 0.18 / 0.23 | **FAIL / FAIL** | fig-notice-755x1000.jpg |
| 7 | **XL Đêm (night) + Đêm 1 (night1, Hoàng thượng)** | Fold / iPad | XL 398 | fig 125–129, fill 0.17–0.23, 557–576 px empty under the feet | **FAIL / FAIL** | fig-night-*.jpg, fig-night1-755x1000.jpg |
| 8 | **XL long info (info-long)** | Fold / iPad | XL 398 | fig 129–131, fill 0.18 / 0.235 | **FAIL / FAIL** | fig-info-long-1180x820.jpg |
| 9 | **XL end frames** (Đại kết cục / Kết cục / quiet end) — figure | Fold / iPad | XL 398 | figure box 220x134 on both (one size for the 3 end scenes = OK, but that size is S-tier) | **FAIL / FAIL** | xl-one-size |
| 10 | XL end frames — frame position | Fold / iPad | frame inside the screen | bottom 1034–1035 > 1000 (Fold); 854–855 > 820 (iPad) | **FAIL / FAIL** | end-offscreen-*.jpg (1x) |
| 11 | Ending board (kes, «Thiên mệnh», no person) | Fold / iPad | smallest size, XL only with a person | 8/8 cases OK | PASS / PASS | kes-size-scan |
| 12 | **Identity card «Thân phận kiếp này»** (her full-body figure) | Fold / iPad | whole body, nothing cut (KIT 56.11/56.13) | Fold body 381 (OK); **iPad body 524–525, painted head/crown runs 59–128 px up under the top bar** (9/9 people) | PASS / **FAIL** | fig-idcard-1180x820.jpg |
| 13 | Focus view (kitFocus .kfoc-fig, OD:L2466) | Fold / iPad | the stage figure 1:1 | Fold: copy 1:1 OK. iPad: **the action-button tap did not call onAct** (a function fault, not size). jfocus.js:101-103 does copy the stage rect. | PASS / FAIL (tap) | kit-focus-fig |
| 14 | Tuần lục book page (kitBookFig) | Fold / iPad | one body per viewport, feet 0 | body 530.6 / 408.1 for Thái hậu + consort + silhouette, feet 0.0, aspect 1.000 | PASS / PASS | book-fig-scale |
| 15 | **Việc nhờ two-person talk (kscn, jkitsel.js)** | iPad | OD:L2289 + L2977(2): speaker FULL left, her HALF body right, boxes never over a figure; stage size 1:1 | **both FULL body, 557 px box = 1.3–1.35× the stage 412–432; the VIỆC box lies over both bodies (knee to hem)** | **FAIL** | dlg-viecnho-ipad.jpg |
| 16 | Việc nhờ card hand (kitStage NL frame) | Fold | OD:L2977(1): scene picture → no figure | speaker shown only as a ~56 px avatar in the speech box, no figure (follows (1)) | PASS by (1) — **RULING NEEDED**: (1) and (2) collide for «Lời nhờ» (named in both) | hand-viecnho-fold.jpg |
| 17 | Event hand (kitStage, PEND ksp, «Hoàng thượng lật thẻ bài») | Fold | (1) no figure on a scene picture | no figure (OK) | PASS (figure) | stage-title-cut-fold.jpg |
| 18 | Có người đến / Thái hậu triệu / visit / emperor / man / two / child dialogs | Fold / iPad | L person column (§32.7) | **not measurable**: stage-fig-size, dlg-fig-scan, fig-fill all open 0 dialogs on LIVE («skip hidden Q1» / «shown:false», dlg-fig 60/60 "hidden") | INCONCLUSIVE (scan harness stale) | — |

Counts part 1: **PASS 13 · FAIL 16 · ruling 1 · inconclusive 2** (cells kind×device; rows 5–10 both devices, row 3 Fold, rows 12, 13, 15 iPad).

Root of rows 5–9 (one family, law 11): in the live v3 XL frame (`kitFrameLive3` jksize.js:736 → `kszLivePick3` jksize.js:702) the person column draws the figure at ~S size (≈118–134 px) while the frame takes XL height. KIT_SIZE.fig XL 398 / kindLay "big" L 294 are not applied. So **the frame grows, the figure does not**. Owner, OD 19/11 ~04:15Z (KIT 56.17): «tại sao ông hoàng thượng á, đứng trên cao vậy mà không có giãn cái tỷ lệ ra cho đúng mấy cái khung?» — the same fault is back.

## (2) KIT / LAYOUT

| Scan | Fold | iPad | Verdict |
|---|---|---|---|
| kit-std-scan (gate SUBS=0) | X08 ×1 | 0 | **PASS vs baseline** (1 ≤ 28; X02 20→0, X06 4→0, X08 4→1). The baseline can be lowered to 1. |
| kit-conform | 25 CONFORMS / 317 MISSING | 6 / 338 MISSING | INCONCLUSIVE: the harness no longer reaches the dialogs on LIVE |
| panel-size | 0 cases rendered | 1 case | INCONCLUSIVE (same cause) |
| popup-fullbody | 9 OK / 41 FAIL / 5 MISSING | 9 / 41 / 4 | 1 real FAIL (tip frame size, below). The 40 «person pop-up without the full-body figure column» are PEND events that now open as kitStage hands, where OD:L2977(1) removes the figure. STALE vs canon. |
| xl-one-size | end frames off-screen | end frames off-screen | FAIL (row 10) |
| ipad-size-ratio (frame-ratio-scan does not exist) | — | — | PASS (stage overlays ≤ 1.15× the Fold share) |
| kit-frame-same | not run | not run | It compares two builds (needs an old index + save). It is not a single-build audit. |

FAIL list by family (law 11):

| Family | Fault | Where (file:line) | Device | Owner |
|---|---|---|---|---|
| A. Figure scale in live frames | XL frames draw the person at ~S size (rows 5–9) | jksize.js:24 (fig table), :702 kszLivePick3, :736 kitFrameLive3 | both | **B kit** |
| B. Frame height / position | XL end frames run past the screen bottom (35 px) | jksize.js:736 + jend.js / jkc2.js (end card) | both | **B kit** (XL cap) + **E2** (end card) |
| B. | Tip frame 560x368–370 vs tutorial pages 560x574: one family, two heights (KIT 56.21 «one figure slot per frame size») | popup-fullbody «tip» case; kitTip / kitCoach | both | **B kit** |
| B. | Identity card figure cut under the top bar | j79.js:1157 kpIdFig, :1180 kpIdLay | iPad | **B kit** |
| C. Two-person dialogue layout | Việc nhờ talk: two full figures, 1.3× stage size, box over both bodies (row 15) | jkitsel.js:80 (kscn fig) | iPad | **B kit** (kscn part) + **D** (Việc nhờ / jnrask callers) |
| C. | Coach / Lời dặn: empty band above the head (row 3) | kesdlg figure column (KIT 56.17) | Fold | **B kit** |
| D. Text cut | Court tab row ellipsis «Trong cung: Một vị Tần tâu xin Hàm An cu…» (X08) | span.krv, tab Hậu cung › court (j19/j61 krv rows) | Fold | **B kit** |
| D. | kitStage title plaque cut «“Hoàng thượng lật thẻ bài c» (no wrap, no shrink) | jkstage.js:19 KIT_STAGE plaque | Fold | **B kit** |
| E. Function | Focus view: the action tap does not reach onAct | jfocus.js (kit-focus-fig fig0) | iPad | **B kit** |

Counts part 2: **gate scans PASS 3 (kit-std, ipad-ratio, kes-size) · FAIL 9 items in 5 families · inconclusive 3 scans** (kit-conform, panel-size, the popup-fullbody PEND part). These need their harness fixed (they cannot open dialogs on LIVE any more). **RULING for MAIN:** whose job — B (test owner of the kit scans)?

## (3) ONE CORE

| Gate | Result |
|---|---|
| one-core-guard | PASS — 547 modules, 989 BAL keys, **inline 2400 vs baseline 3592, NEW over baseline 0** (per file/kind/value diff) |
| one-core-bind | PASS — 1709 prints, 0 mismatches |
| one-core-khac | PASS — 0 typed khắc in player text |
| one-core-text / one-core-text-rule | PASS — 0 sites / DIFF 0 TYPED 0 |
| f-odds-typed | PASS both devices (shown odds == rolled: sab 46.75/46.75, probe 25/25) |
| npc-purpose-scan | PASS — 419 rows, open 0 |

Biggest known-debt files (inline now / baseline): j68e 239/239 · j72 210/231 · j71 173/191 · jkc 173/188 · jreign 168/169 · j68f 141/145 · j7 128/147 · j68g 126/129 · j42 103/130 · j8 67/170.

The guards do not see three kinds of typed numbers (found by my literal-number grep, `numscan.js`). These are **not in the baseline's scope**, so this is not a "new vs baseline" verdict. It lists numbers a worker typed outside BAL:

1. **Typed khắc cost in code** (one-core-khac checks only text):
   - `j2.js:257` `kgDefer({...pay,khac:2},open)… spend(2)` (art lesson; Sức already reads BAL.artLes.tch);
   - `jrcp.js:270` `{…,khac:2}… spend(pc.khac)`.

   Should read a BAL key (BAL.artLes.k exists per one-core-khac's own list). Owner: **F** (one core).
2. **Private rule tables outside BAL** (the guard only checks that they are not set twice; their numbers are rules):
   - `j54.js:7` H54 (fee 6, cd 3, hoa {danh 10, th 8, sung 6, bac 60, suc -15} …)
   - `j55.js:3` TD
   - `j68.js:9` E68CFG (cd 54 …), `j68.js:137` E68S
   - `j69.js:17` OHARD69
   - `j70.js:11` J70CFG, `j70.js:576` SCAR70 (sung 4/8/14, need 4/8/14)
   - `j71.js:11` J71 (cost 6 Sức, promoCd 6, luck 30) + MF event cd 9…60 at j71.js:187–307
   - `j72.js:8` Q72CFG
   - `j97.js:12` R97CFG
   - `j52.js:15` PD_V
   - `jkc.js:25` KCGTU
   - `jkc2.js:255` KC2CD
   - `jlost.js:27` LO (rate 8, cd 6)
   - `j83.js:12-22` craft need 2–6
   - `jcraft.js:14` CRAFT

   Owner: **F** (move to BAL), with the content owners **D** (j68/j70/j72) and **E2** (jkc/jkc2/jreign) for sign-off.
3. **Bare `Math.random()` thresholds** (not via roll/BAL.odds): 8 sites.
   - Game-relevant: `jlant.js:45` (<.7, mini-game layout by tier) and `jsgame.js:76` (<.6, board).
   - Cosmetic or name/news variety (OK to keep): `j90.js:64`, `jname.js:91`, `jnwp.js:123`, `jtd.js:37`, `jts.js:73`, `jtoil.js:880`.

   Owner: **F**, low priority.
4. Checked and fine: the generated content data files (jrdcsd, j68sd, j72sd, j7sd, j71sd, jwsd, jselxd; ~1,900 quoted `"bac":1..3` etc.) are **tier steps**: they are multiplied by the BAL unit at read time (`jroadc.js:28-29` `n*C.fx[k]`, C = rdcB()). Not typed numbers. jecon.js:16 / jpoison.js:29 / j95s.js:40 hits are inside `Object.assign(BAL,…)` (they are BAL).

Counts part 3: **PASS 7 gates · NEW over baseline 0 · outside-guard debt: 2 typed-khắc sites + ~17 private rule tables + 2 game-relevant bare rolls**.

## Totals
- (1) Figures: PASS 13 · FAIL 16 · ruling 1 · inconclusive 2
- (2) Kit / layout: gate PASS 3 · FAIL 9 items / 5 families · inconclusive 3 scans
- (3) One core: PASS 7/7 · NEW 0 · outside-guard debt 21 sites

Rulings MAIN must make:
- (a) OD:L2977 (1) «scene picture = no figure» vs (2) «two-box dialogue» for Lời nhờ / talk-held. Fold shows (1), iPad shows a broken (2). Same kind, two layouts.
- (b) Who repairs the stale harnesses of stage-fig-size, dlg-fig-scan, fig-fill, kit-conform, panel-size, popup-fullbody (PEND part) and event-dp-scan (needs git objects of IMGREV, absent in shallow clones).

Setup note (not a game bug): a plain `python3 -m http.server` serves .html without a charset, and the page then fails to parse («Invalid or unexpected token»). Serve with `charset=utf-8` (as dev/test/lib/device.js does).

HANDOVER: none needed (finished, context ≈ 30 % < START_CTX + 40 %). The audit worktree /home/user/wt/audit1 is removed after push.
