# EV-SPEECH-2 report (worker, FOREMAN D) — review/ev-speech-r2 56afed28
PRIORITY #1 CHECK: OD L2845 + L2849 | main j92.js:274 unchanged | review/ev-speech-rv210 5a06ea29 (base) | claims none.
KIT CHECK: reuses kitDlgDock §95.3, k3OptCols §31.16, kitOptTier / kitOptPersonEq §6.2d, kpanel, kit option rows §6.2. (kit-std-scan: branch 24 = LIVE 24, X06 12 · X08 4 · X18 8.)
START_CTX ~10 %; stopped ~55 % (roll rule +40 %): HANDOVER below.

## Done
- Base review/ev-speech-rv210 5a06ea29 + re-merge of LIVE origin/main 98d3566b (index.html + sw.js rebuilt; dlgs-play conflict kept the EV-SPEECH side). 0 file deletions vs main.
- RV-210 FAIL 1 fix in the kit part dev/build/jkdvch.js (`kitDlgDock.fit`, KIT §95.3 rewritten): the option list takes the WHOLE box width (it was a 436 px column in a 700-815 px box); fewest equal columns that show every option without scroll (BAL.dlgs.dock.pref Fold 1 · iPad 2, up to floor(width/BAL.dlgs.dock.col 330)), each step re-asked of kitOptTier/kitOptPersonEq; then compact rows (.kdv-cp), story one size smaller + compact head (.kdv-cq) + taller box (BAL.dlgs.dock.maxH2 .75/.76), one more column (colMin 250), finally the column count with the shortest list; re-fit after late kit passes and whenever a fresh .opts is drawn (MutationObserver — the old relay() never ran on a redrawn list). New BAL keys pref / colMin / maxH2 in jbal2.js (law 4).
- §95.5 person-speaks fix kept (ev-speech ALL PASS 32 incl. the person-speaks part, Fold + iPad).
- Test tools (committed): dev/test/dlgs-play.js `DOCK=1` (every docked card: all rows inside the box, no scroll; DOCK_OUT jsonl) + `STUB_CDN=1` (offline box: CDN images → 1×1 png, figFor stub — the box has no route to the picture CDN, scenes could not play before); ev-speech.js STUB_CDN.

## Tests (Fold 755x1000 + iPad 1180x820)
- j71c «Tết Đoan ngọ» (j71:fc-doanngo-c01): BEFORE rows 132 px, 2 rows in 274 px, list 1 col 436 px; AFTER Fold 1 col / iPad 2 cols, all inside, no scroll.
- j68c-day-001 (4 options in this build): BEFORE list 554 px in 324 (Fold) / 266 (iPad) → 2-3 rows hidden; AFTER 2 cols, all inside (iPad compact).
- ev-speech ALL PASS 32 · kk81-dhcap-strip ALL OK (fixture y05 copied from handover, not committed) · one-core-guard PASS · kit-std-scan 24 = LIVE 24.
- dlgs-play DLGS_STEP=40 PICK=1 DOCK=1: 5509 pass / 16 fail = 5 cast failures (box without figures: kid figure / random cast; same on LIVE) + 11 cards with ≥4 options (below).
- Family scan DOCK=1 (law 11) Fold+iPad, every 5th scene (j68 · j7 · j70 · j71 · j72 · ky · wc · nr · rd; scan stopped in rd): every card with ≤3 options fits in all of j68 / j7 / j71 / j72 / ky / wc / nr. Dock fails left:
  a) CONTENT (law 2, not this branch → MAIN): cards with 4–7 options cannot show in a box by law (n=4: 42, n=5: 26, n=6: 1, n=7: 26 over the scan; j68c-day-001, j68c-serv-034, j7-021, j7-061, j70c-* (7 options), rd:ch_co#6, rd:thd_tro#5, rd:rc-* …). Fix = merge to ≤3 tiers (law 2), then the dock fits them.
  b) OPEN (my last mile): rd main-road cards with a LONG story text, ≤3 options, ON iPad only: rd:cnv_ban#6, rd:nc_vuong#10, rd:pt_tang#7, rd:tt_mat#11 (iPad box ≈ 460 px, story ≈ 250 px, rows cut/scroll by 15–35 px); Fold: rd:cnv_ban#6 (14 px). The steps above already apply; what is left needs a different structure for wide box: iPad story LEFT / options RIGHT (one column of compact rows) inside the same box, or a story line clamp with «…» opening the full text.
- Scan files: /home/user/wt/evs2-out/*.log (scratch, not in git).

## HANDOVER for the successor
1. Take review/ev-speech-r2 56afed28; offline build = /home/user/wt/evs2-out/build.sh (CDN unreachable here: it copies the CDN manifest list from LIVE's sw.js and skips assets.py; the real CTM_IMG_BASE stays in index.html).
2. Close b) in jkdvch.js `fit()` (iPad two-pane box for long stories); re-run: `STUB_CDN=1 STUB_CDN_PNG=<1x1 png> DOCK=1 DLGS_ONLY=rd:cnv_ban#6,rd:nc_vuong#10,rd:pt_tang#7,rd:tt_mat#11 node dev/test/dlgs-play.js <out> fold,ipadAir 0` then a full `DOCK=1 DLGS_STEP=1` scan per device.
3. a) goes to MAIN as a content family (≤3 tiers).
4. KIT: B-KIT-ROWS needs to OK §95.3 change (see FOREMAN_B_STATUS).
~85% xong / ~70% chơi được (every ≤3-option dialogue card fits on both devices except 5 long-story iPad/Fold rd cards; >3-option cards are content).
