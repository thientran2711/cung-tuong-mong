# EV-SPEECH — worker report (review/ev-speech)

PRIORITY #1 CHECK: OD L2845-2846 (event choices INSIDE the speech box) + L2849-2850 («Lời nhận xét» overlap) read in full; OD «speech box» 2 hits, «choice slot» 1 (= these rulings), kitDhCap 0, ledger 0 | main: jdlgs.js (dialogue-scene player, all side-line families), jkitsel.js KIT §93 kitScene / §95 kitDialogue, jkstage.js §102.2 «dialogue on the stage» (thẻ gỗ — a #modal hand frame turned into its own stage; NOT reusable here: it replaces the jdlgs scene with the event picture = the jump she ruled out), jdh.js kitDhCap (the overlap root) | review/*: review/road-dialogue c662bd3f (not on main) only adds road units to the same jdlgs player → covered by this part when it lands; dialog-*, sideline-dlg-*, kit-dialog* all merged on main; no speech-box choice slot anywhere | claims: none on this topic.
KIT CHECK: reuses kitScene (§93), kitDialogue speech box rect (§95), the #modal card itself (kpanel head, kit option rows §6.2 with Tốn/Được/Mất/odds, k3OptCols §31.16, kitOptTier §6.2d, kitOptPersonEq), the §7 result card (#rtoast.karesult), the §95 hint «Chạm để tiếp ▸», kitTitlePlate + kdhCapFit (§82.2). New kit parts: §95.3 kitDlgDock, §95.5 person speaks (KIT.md).

## What changed
1. **KIT §95.3 kitDlgDock — speech-box choice slot** (`dev/build/jkdvch.js`, last module; `jdlgs.js` dlgsPlay keep(); `BAL.dlgs.dock`). After the last line the scene stays (backdrop + both figures); the SAME card docks into the speech box (same left/width, bottom of the layer, grows up to .64/.70 of the layer so faces stay visible), picture band + speaker column not drawn, kit option rows re-laid by the kit for the box width. Pick → result card in the same box → tap ends the scene → the held next card shows. Card in front / reload («again») / lost scene / §101 hand all handled; people-pick cards defer to the §104 ring (owner 29/11 ~20:12Z ring rule).
2. **KIT §95.5 person speaks** (`jdh.js` kitDhSpeaks + kitDhCap; CSS in jkdvch). Root: kitDhCap moved ANY titled plate into the picture. Now on every card with a speaker (`who`, not a title panel spec.dh, not a subject picker) the tag stays ONCE with the portrait, plate kept inside the column; a §59 stand-in / no picture → strip dropped. Title panels + kk81 pickers keep the plate on the picture (OD 21/11, law 16).

## Family scans (law 11)
### Part 1 — every card with a dialogue-scene intro (DLGS_DATA, 2,076 units)
| family | units | before (LIVE b27055c1) | after |
|---|---|---|---|
| j68 situations | 550 | scene closes → separate XL frame with picture + portrait | choices + result inside the speech box, same scene |
| j70 plots | 129 | same jump | same fix |
| j71 festival side events (owner's «Tết Đoan ngọ» shot) | 80 | same jump | same fix |
| j72 việc nhờ | 374 | same jump | same fix |
| j7 intrigue | 114 | same jump | same fix |
| ky kỳ ngộ | 102 | same jump | same fix |
| nr road asks | 636 | same jump | same fix |
| wc watch scenes | 91 | same jump | same fix |
| roads (review/road-dialogue, not landed) | — | same player | covered when it lands |
| people-pick cards (e.g. j68c-sea-034, j7-021) | — | jump to XL | the §104 people ring opens (owner ring rule); dock lets go |
Runtime: `DLGS_STEP=40 PICK=1 node dev/test/dlgs-play.js` (sample of every family, Fold + iPad, real tap on a choice) — see results below.

### Part 2 — «person speaks» cards
`python3 dev/tools/speak-notice-scan.py --md`: 143 Q sites in 72 files (notice 105 · choice 38) + every kitPanel with a subject. Before: speaker plate → picture whenever the speaker wears a title. After: plate once with the portrait, picture clean (rule is per card, not per site, so every site is covered).

## Tests
- `node dev/test/ev-speech.js` (owner's real j71c card + «Lời nhận xét» titled speaker + «Danh hiệu mới»), Fold 755x1000 + iPad 1180x820: ALL PASS 32.
- `node dev/test/kk81-dhcap-strip.js` (with the y05 fixture from the handover branch): ALL OK (title + picker plates still on the picture).
- `DLGS_STEP=40 PICK=1 node dev/test/dlgs-play.js` (52 units across all 8 families × Fold + iPad, real tap on a choice + result + end): 4324 pass, 2 FAIL that were the test's own assumption (a choice that asks a further step keeps its card — now checked as «stays docked»); those 2 units re-run: ALL PASS 171. People-pick cards j68c-sea-034 / j7-021 → the §104 ring (by design).
- `REPORT_ONLY=1 node dev/test/kit-std-scan.js` full: LIVE base 16 (2 rules: X06 «Tùy duyên» bare word on tab court, X08 chapter ellipsis — pre-existing) vs branch 20 (+4 X01 on the random «result» probe); `ONLY=result` re-run ×2 on both builds: X01 0 / PASS both → the +4 is the probe's random card, not this branch.

Shots (looked at, dsf 1): /home/user/wt/evs-shots/evs/ (worker container, not in git).
