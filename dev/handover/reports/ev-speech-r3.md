# EV-SPEECH-3 report (worker, FOREMAN D) — review/ev-speech-r3 426ac887 — HOLD (never land)
PRIORITY #1 CHECK: OD L2845 + L2849 | main j92.js:274 (no docked choice slot on LIVE) | review/ev-speech-r2 56afed28 (base) | claims none.
STATUS: STOPPED by FOREMAN D 13:28Z — owner canon overwrite OD 30/11 ~12:55Z (OD L2939–2940): the docked-options-in-speech-box design is WRONG; new design = two figures L/R, lit speaker, vertical bubble log, choices as Bàn bài cards (kitHand, flip to centre ~13:05Z). review/ev-speech-r2 / r3 = HOLD, never land.

## What the branch holds
- 4ec089d0: review/ev-speech-r2 56afed28 + LIVE origin/main 1a63f5e8 (index.html + sw.js rebuilt offline; 0 file deletions vs main).
- 760e24bd / 17c3d776: `kitDlgDock.fit` last step `pane` (wide box ≥ BAL.dlgs.dock.two.minW → two panes `.kdv-2p`: story left, options right one column, rows re-asked of kitOptTier/kitOptPersonEq; steps normal → .kdv-cp → .kdv-cq + maxH2) + `clamp` (story clamp «… Đọc trọn lời» opening the full text in the same box). KIT §95.3 updated. Keeper B-KIT-ROWS-4: two panes = KEEPER OK; clamp = needs MAIN ruling.
- 426ac887: clamp OFF by default (BAL.dlgs.dock.clamp.on=false), KIT says PENDING; dlgs-play `DOCK_BAL` (merge into BAL.dlgs.dock to force a step) + DOCK_OUT records pane/clamp + DOCK_DBG lists #mb items.

## Results (Fold 755x1000 + iPad 1180x820, offline STUB_CDN build)
- Open item b, BEFORE (r2 + LIVE): iPad rd:nc_vuong#10 / rd:tt_mat#11 (and cnv_ban#6, pt_tang#7 in other casts) rows cut 15–35 px; Fold rd:cnv_ban#6 cut 13–14 px.
- AFTER, two-pane alone (clamp off): iPad all 4 fit (two panes, 1 col, no scroll). Fold rd:cnv_ban#6 still cut 17 px in one cast (fits in others) = the one open case (needs clamp ruling or the keeper question «hide speaker squares in story lines while docked», FOREMAN_B_STATUS 12:35Z — not built).
- ev-speech ALL PASS 32 · kk81-dhcap-strip ALL OK · one-core-guard PASS · oldsave-r1 16/16 · kit-std-scan 6 (LIVE 8).
- Full `DOCK=1 DLGS_STEP=1` family scan: NOT finished (killed at STOP; before-scan ran ~1h50, after-scan restarted with clamp off ~55 min, no output written — the tool writes only at the end). No before/after table.

## Reusable for the new design
- `dlgs-play.js` DOCK / STUB_CDN / DOCK_BAL hooks and the offline build recipe: copy dev/site/build_site.sh, skip assets.py, take the CDN manifest list from LIVE sw.js (`grep -o '"https://ctm-img[^"]*"'`) instead of curl (CDN blocked in this box).
- `kitDlgDock` result-in-box flow (release/resIn/end, «Chạm để tiếp ▸») and the watchdog/MutationObserver relay pattern; the fit steps are specific to the speech-box slot and likely not reused once choices become kitHand cards.
