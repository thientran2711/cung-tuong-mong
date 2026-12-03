PRIORITY #1 CHECK: OD 0 (prio1 'kitFrameLive3 kszLivePick3') | main dev/build/jksize.js (kitFrameLive3, kszLivePick3, §56.25 kes room), jend.js §91 | review/* lb1-49 2f0f1362 → lb1-58 0897fd42 (K-END-FIT r5 + b4cd5199 ONE FRAME LAYOUT) | claims K-AUDIT1-XL = this seat.
KIT CHECK: reuses kitFrameLive3 / kszLivePick3_0 / kszTextStep3 (Fold text step), KIT_SIZE.list (#82 KIT LIST RULE), .kb.kpkb kit rows, KIT §56.25 room, KIT §107 --ktb, jend --kes-top / --kes-bot, kitFrameApplyLive3. No new chip/row/frame part.

# B-KIT-AUDIT-1 — K-AUDIT1-XL (MAIN-AUDIT-1 (A) + (B), Foreman B)

Seat: session_01N1tNP2drXEDn8zLWGEoL12 · depth 8 · START_CTX ~5 % (get_session read 0; estimate).
Branch: **review/kit-audit1-xl e6a3130b** on **lb1-69 aee87bf0** (= LIVE a2299a71 + K-END-FIT r5 + K-PIC-LADDER + JOB 7, LAND READY; Foreman B c8 order).
History: 4a334cf7 + 9e581818 on lb1-49 → ca492435 + ddc7b07f on lb1-58 → e6a3130b on lb1-69 (one restack commit, same source; built files rebuilt).
Why on the lb1 line: (A) is fixed only there (b4cd5199 inside K-END-FIT r5). The before columns of the scan tables were measured on LIVE bc4a38e4 and lb1-58 0897fd42; the branch scans were rerun on e6a3130b (same numbers). LIVE is now 32d2c3f5 (moved at ~04:00Z 12/03); perf below is vs a2299a71 as ordered.

## (A) XL live-frame figure size — ALREADY FIXED, not duplicated
Root (LIVE): `kszFeetFit` read the live frame's `max-height` («100%» from KIT §107 jktop) with parseFloat as **100 px**, so the figure shrank to the floor ×0.3: 393 × 0.3 ≈ 118 px = the audit's body 117.9.
b4cd5199 (B-FRAME-1 ONE FRAME LAYOUT, inside K-END-FIT r5) reads a % max-height against its parent box, so «frame grows ⇒ figure grows» holds. Scan `node dev/test/fig-col-fill-scan.js` (Fold 755x1000 + iPad 1180x820):

| Frame | LIVE bc4a38e4 Fold / iPad (size · fig px · fill) | Branch e6a3130b Fold / iPad |
|---|---|---|
| night1 (Hoàng thượng) | XL · 125 · .17 / XL · 125 · .23 FAIL | M · 302 · .89 / M · 302 · .89 |
| news | XL · 129 · .18 / XL · 129 · .24 FAIL | S portrait frame (no figure column, kit S «one») |
| notice | XL · 129 · .18 / XL · 129 · .24 FAIL | M · 318 · .88 / M · 314 · .87 |
| night | XL · 129 · .18 / XL · 129 · .24 FAIL | M · 311 · .86 / M · 314 · .87 |
| info-long | XL · 129 · .18 / XL · 129 · .24 FAIL | XL · 687 · .94 / XL · 500 · .91 |
| end frames (xl-one-size) | XL fig box 220x134 both | Fold 196x569 · iPad 142x389 (room under the bar) |
| **total** | **16 frames, 10 FAIL** | **14 frames, 0 FAIL** |
Frames now take the smallest size their content needs (law 10) because the figure no longer reads as a tiny outlier; XL figures fill the column.
MAIN RULING (a) 02/12 20:55Z (scene picture = no figure; two-person talk = left full + right half): no frame of this unit changed which slot shows a figure; the Việc nhờ two-person talk (kscn, audit row 15) is NOT in this unit (family C, K-AUDIT1-ROWS / D).

## (B) End frames past the screen bottom — NOT fixed by K-END-FIT r5 → fixed here
Root: the end scene (`.modal.kes`) read its room from the full screen (`100dvh` / `100*--kvh`) while `#modal` starts under the KIT §107 top bar (`--ktb` = 161 px on both devices). The frame = whole area height + the crown-band margin → 34–35 px below the screen.
Fix (ca492435): jend copies the bar edge as `--kes-ktb` while the bar shows (`html.ktb-on:not(.ktb-off)`); KIT §56.25 kes `--kph` subtracts it, and EVERY end-scene frame size (forced XL, person-less board, Fold stacked NL/NM/NS) gets the same px `max-height` (no %, so kszFeetFit / kszFigFill3 read the real room). KIT §56.25 END line overwritten in place; §91 kit sample note.
Law 10 TEXT FIRST in the smaller true room (Foreman B c7 ruling 12/03 01:06Z: the layout fixes it, not the text): new **iPad (kv2) text step** `kszTextStep2v3` (ddc7b07f), the first step of `kszTextStep3` (so every pick and the jend forced XL run it). Only when the story text still scrolls after text-first: (1) every kit row list `.kb.kpkb` of the info column lays two label|value pairs per line (#82 KIT LIST RULE family, `KIT_SIZE.list`; a row that no longer reads on one line in its half takes the whole line, measured from the value's own line height); (2) the XL frame takes the width the screen room leaves (`#modal` minus side air and the end screen's drapes, measured), the rows re-measured. Each step kept only when the text scrolls less; every pick resets. Fold keeps its stacked NL > NM > NS step (unchanged). KIT §56.25 «iPad TEXT STEP» line.

Whole family = every life end card (n22-endcard-fit: 5 grand endings alive + dead, lãnh cung, death, xuất cung, Nhị thánh, 2 home lives × min / max / dở dang = 48 per device) + the 3 kes end dialogs (xl-one-size) + the Thiên mệnh board (kes-size-scan). `n22-endcard-fit.js` now also FAILS a card whose frame runs past the screen (it did not look before, so the off-screen cards passed).

| Scan | LIVE bc4a38e4 | lb1-58 0897fd42 (base) | Branch e6a3130b (and ddc7b07f) |
|---|---|---|---|
| xl-one-size: end frames inside screen | FAIL 1034/1000 · 854/820 | FAIL 1034/1000 · 854/820 | PASS Fold 251..979 · iPad 251..799 |
| n22 Fold: frame off-screen / text scroll | 42 / 29 (42 FAIL) | 36 / 0 (36 FAIL) | **0 / 0 (48/48 PASS)** |
| n22 iPad: frame off-screen / text scroll | 42 / 21 (42 FAIL) | 42 / 0 (42 FAIL) | **0 / 0 (48/48 PASS)** |
| kes-size-scan (board size, 8 cases) | 0 FAIL | 0 FAIL | 0 FAIL |
| fig-col-fill-scan | 10 FAIL | 0 FAIL | 0 FAIL |
One Fold n22 run under load (3 other browser suites in parallel) showed 3 «scroll cue on, nothing scrolls» rows; rerun alone on a quiet box: 48/48 PASS.
Looked at: Fold + iPad «Đại kết cục» (frame inside, figure whole, flower in its band), iPad lãnh cung dở dang (widest card: wide frame, rows in pairs, drapes inside the screen, «Chuyển kiếp» visible, no scroll). Shots in the session scratchpad only (not uploaded; ask if the reviewer needs them on the CDN).

## Tip frame (368 vs tutorial 574) — NOT changed, ruling sent to MAIN by Foreman B
Measured: person tip (Tống ma ma) 560x504; no-person tip 560x368 (short) / 560x574 (long, reaches --kph); tutorial pages + steps 560x574 (person). Both follow the current canon: KIT 56.15 (owner OD 18/11 ~21:20Z: a person frame's height follows the figure when the text is short, --kph is only the cap) and KIT §72 WHO MAY APPEAR (owner 25/11 ~06:55Z: no-person = content height up to --kph, no blank). Padding a tip to 574 would add a ~200 px empty band. The KIT line «tutorial pages, spotlight steps and tips are identical» (popup-fullbody-r1, 16/11) is older and stale against both → popup-fullbody's tip-size check is stale too. Foreman B c7: leave as is; question to MAIN.

## Gates (on e6a3130b)
- quickcheck `CTM_LIVE_REF=a2299a71 bash dev/tools/quickcheck.sh HEAD --cpu 4`, 4 runs one after another on a quiet box (quickcheck.js alternates new/live inside each run):
  - run 1 PASS (core gates PASS) · perf medians new/live: render 294/281, tab 435/367, buổi 1916/1522, tasks>200 36/35. Per run new: 296/347/1916/36, 188/435/1232/27, 294/439/4247/39 · live: 281/367/1522/35, 319/377/2124/46, 190/364/1256/25 (render/tab/buổi/tasks).
  - run 2 PASS (core gates PASS) · medians: render 229/275, tab 419/404, buổi 1458/3501, tasks 32/41. new: 298/380/4884/33, 229/459/1458/32, 197/419/1183/30 · live: 219/472/3501/48, 275/404/2258/32, 285/390/4758/41.
  - run 3 CORE GATES FAIL G4 50-coop-one-world (no perf: the gate stops first).
  - run 4: perf PASS · medians: render 263/225, tab 480/496, buổi 1780/1391, tasks 40/35. new: 231/594/1122/31, 286/480/1780/40, 263/401/9948/51 (3 leftover buổi cards = life events) · live: 200/613/1391/32, 225/496/1386/35, 307/456/2239/42. Core: G4 50-coop-one-world red again.
  - **50-coop-one-world alone ×5, alternating (branch / LIVE a2299a71): branch 1/5 FAIL, LIVE 2/5 FAIL, same message «merge differs from the host»** → a LIVE flake (as the END-1 hint says), not this branch.
  - Earlier on lb1-58 vs bc4a38e4 (3 runs): perf PASS ×3; one-off G4 90-button-crawl (run 1) and 96-noise-hygiene (run 2, NOISE-DAY advisory budgets) reds, both green in the other runs; superseded by the lb1-69 runs above (90 / 96 green in all 4).
- core hooks: G1 one-core guards, G2 rules-one-source, G3 kit-conform: PASS in every run (only G4 50 above).
- kit-std-scan (REPORT_ONLY, Fold + iPad): only X08 ×1 (court-tab «Trong cung: Một vị Tần tâu xin Hàm An cu…» ellipsis = MAIN-AUDIT-1 family D, on LIVE too; baseline 28).
- Pre-existing, not this unit: LIVE coop-one-world flake; the court-row ellipsis.

## Restack 3 — a9dd5641 on lb1-81 af2eab3e (LIVE 052e8a4f), Foreman B c8 order 12/03 06:39Z
Same source as e6a3130b (cherry-pick clean; built files rebuilt). n22-endcard-fit Fold 48/48 + iPad 48/48 PASS; xl-one-size all pass.
quickcheck `CTM_LIVE_REF=052e8a4f … --cpu 4` ×3 one after another (new/live alternate inside each run), per run render/tab/buổi/tasks>200:
- run 1 PASS (core PASS) · medians 285/280, 376/407, 2076/4584, 39/39 · new 270/449/1545/41, 307/363/2076/39, 285/376/5207/38 · live 280/441/4584/40, 277/407/1930/39, 306/390/5415/33.
- run 2 PASS (core PASS) · medians 273/308, 470/587, 2257/5099, 46/44 · new 273/479/2084/46, 266/453/4794/54, 309/470/2257/44 · live 308/389/5873/43, 357/621/5099/44, 216/587/2785/45.
- run 3 perf PASS · medians 233/311, 451/495, 1225/2062, 35/38 · new 223/496/1194/35, 288/380/1773/36, 233/451/1225/29 · live 324/513/2062/43, 294/495/1535/35, 311/380/4093/38; core: G4 50-coop-one-world red = the known LIVE flake (alone ×5 on a2299a71: branch 1/5, LIVE 2/5, same «merge differs from the host»).
★ QC READY / RV READY **a9dd5641**.

## Handover
None open: the restack-3 order is done in this seat (ctx ≈ 44 %). If LIVE moves again: in /home/user/wt/xl `git reset --hard <new lb1 base>; git cherry-pick -n a9dd5641; git checkout <base> -- index.html sw.js`, rebuild, commit, push -f, then the gates above.
