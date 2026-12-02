Depth: worker (child of FOREMAN F c4). START_CTX ≈ 3 % of the window (used_tokens reads 0; own estimate).

# F-PSYNC-2 — «Về phòng» while unplaced
PRIORITY #1 CHECK: OD «Về phòng» home-way rules (OD 26/11, 29/11 VEPHONG-SPILL) | main jplrule.js homeWay/homeGo (one rule already) | review/* f-psync-rv 851e5b32 only | claims F-PSYNC-2 (this seat).

Branch review/f-psync-2 = review/f-psync-rv 851e5b32 + ONE commit (not yet rebased: f-psync has not landed on main).

## Root cause
Unplaced cung nữ (j42 srvPend: S.selx pending, or new life on the roulette) waits at Nội vụ phủ. The top-bar #k3room (jk3 k3Shell) is shown on the two-page spread (iPad 1180x820) regardless of placement; its tap (k3RoomTap) only opens the room page = nothing visible = dead button. The other «Về phòng» doors (Dư đồ row plMap, closing-notice chip jstagehere, homeGo) all read homeWay().

## Fix (one gate, kit parts only)
- jplrule `homeUnplaced()` (= srvPend()) is THE gate. `homeWay()` returns null while unplaced (null = no way home at all, already the meaning for lãnh cung / servant modes) → Dư đồ row, jstagehere chipGo notice, homeGo() all drop out through that one return.
- jk3 k3Shell: `#k3room.hidden` also when homeUnplaced(); k3RoomTap returns when unplaced (belt and braces). No new UI part (hidden, not a custom chip).
- After the selection (kc2SelDo sets selx.done) srvPend is false → gate opens, plaque back on iPad.
- Not touched (checked): jk4.js:181-189 is CSS only for #k3room; jk3:380 is the kit page sample; jselxsc hides #k3room via html.selxdays for tú nữ days (already hidden); a maid's homeWay is null after placement too (mode "srv"), so her plaque is only the room-page button (unchanged).

| «Về phòng» control while unplaced | before (851e5b32) | after |
|---|---|---|
| iPad 1180x820 top-bar plaque #k3room | visible, tap = nothing | hidden |
| Fold 755x1000 top-bar icon | hidden (one-page) | hidden |
| Dư đồ top row (plMap) | not offered (homeWay null for srv) | not offered |
| closing-notice chip / homeGo | none / false | none / false (same gate) |
| old save mid-selection (JSON round-trip) | plaque on iPad | gated |
| placed save | plaque | plaque (unchanged) |

## Tests
- dev/test/psync-header.js extended (`__hp` probe: #k3room visibility, plMap row, homeWay, homeGo, tap): fold + iPad pending = no control; old save mid-selection gated; placed save open; iPad after selection plaque back. Before the fix: 3 FAIL (iPad plaque visible while pending, gate missing); after: ALL PASS (run 5x, 1 flake: «B34 … visit list» check from rv3, random life where the provisional mistress' name is in the Nội vụ phủ visit list; not touched by this change, passes on rerun).
- Shots (outside git, /home/user/wt/psync2-shots, looked at): ipad-pending-after.png (no plaque), ipad-placed-after.png (plaque «Về phòng»), fold-pending-after.png, fold-placed-after.png. Pending card shots *-pending-card-after.png.
- quickcheck on c35ef35e (bash, not-capped run, 2190 s): stage 1 core gates run, stage 2 «QUICKCHECK PASS · 421 s · open 2131 ms · old save ok · perf render 261/236, tab 382/410, buổi 1793/1716». Overall FAIL = CORE GATES G4 96-noise-hygiene: TEXT-HYGIENE --static «new (not frozen) 1» = `leak «why» j52.js:55 disabled data-why="thiếu Phúc duyên (cần §, có §)"` — IDENTICAL on the base review/f-psync-rv 851e5b32 (same 284 faults, same line), not in a file this change touches. noise-day is ADVISORY (robot lives ended early, 0 days measured; same box limit as F-PSYNC notes). Not fixed here (j52 Phúc duyên «§» is another seat's string) — foreman call.
- Branch note: not rebased on main (f-psync not landed); FF of review/f-psync-rv 851e5b32 (LIVE 7b45d484 inside).
- First attempt with `timeout 1500` was cut by the box (Terminated mid-gates); the rerun above has no cap.

## Fix round (F-RV9 FAIL: placed servant / Kính sự away from room saw a dead «Về phòng») — review/f-psync-2 07730463
PRIORITY #1 CHECK: homeUnplaced homeWay | main none | review/* f-psync-2 | claims L1290 (me).
Built ON c35ef35e, merged review/f-psync-rv3 843e77ba and origin/main b11f392e (FF-OK: `merge-base --is-ancestor origin/main HEAD`), rebuilt.
F decision (b): ONE gate «no way home» = `homeNoWay()` (jplrule) = homeWay()==null (unplaced cung nữ, servant, Kính sự, lãnh cung). jk3 k3Shell hides #k3room with it; homeUnplaced stays (hide in all views). Every other reader (Dư đồ row, jstagehere chip, homeGo, k3RoomTap) already drops out through homeWay()==null.
One judgement call (law 3 vs trapping): on the ONE-PAGE view (Fold) the plaque is also the way BACK from a tab / person card to her room page (k3Home really changes the screen). So for a no-way-home life it shows ONLY while a tab / card page covers her room (tap = back to the room page), and is hidden on the spread (iPad) and on her room page where the tap would do nothing. Unplaced = hidden always.
| «Về phòng» | before | after |
|---|---|---|
| iPad placed cung nữ (home / away) | visible, tap nothing | hidden |
| Fold placed cung nữ, room page | hidden | hidden |
| Fold placed cung nữ, tab covering room | visible (works as back) | visible (works as back), gone once on room page |
| Kính sự mode (iPad / Fold) | visible, dead | hidden |
| unplaced | (c35ef35e) hidden | hidden |
| consort away from room (iPad / Fold) | «Về phòng · 2 khắc», tap walks home | unchanged, tap walks home |
psync-header: ALL PASS (24 ok): srv away/tab/after-tab, Kính sự, consort away + tap at both sizes, unplaced, old save, placed save (run 1 of the final build; the rv3 B34 «visit» check flakes ~1 in 5 on random lives, passes on rerun, not this change).
Shots (/home/user/wt/psync2-shots *-r2.png, looked): iPad placed cung nữ — no plaque; Fold pending — no plaque.
quickcheck (uncapped, 2059 s): stage 2 PASS (open 2132 ms, old save ok, perf render 254/240, tab 387/364, buổi 1380/1649). Overall FAIL = core gate G4 96-noise-hygiene text-hygiene static «new 1» = j52.js:55 `data-why="thiếu Phúc duyên (cần §, có §)"` — same line on base rv, not touched here (another seat's string; foreman call).
START_CTX ≈ 3 %, now ≈ 20 % of the window (no rollover needed).

## Fix round 3 (F-RV9 FAIL r2: Fold, placed cung nữ away, tab Dư đồ — plaque shown, tap = nothing) — review/f-psync-2 e15d89687
Cause: k3Home() only sets K3SH.home / closes a person card; on the Dư đồ tab (tab==="go") the map panel stays up, so the no-way plaque did nothing. Fix (jk3 k3Shell, same gate): the no-way plaque shows only while a person card is open, or a tab OTHER than the map covers her room (K3SH.home false, tab!=="go"). Unplaced still hidden always.
psync-header: + «Fold placed-away + Dư đồ tab → plaque hidden» (r3); the tab-back probe now uses a non-map tab. ALL PASS (25 ok). Built on LIVE main 48a27e70 (FF-OK, merge-base check).
quickcheck e15d89687: 1st run stage 2 FAIL perf only (longTaskMaxMs 3086 vs limit 2722 — one outlier, open 3031 ms); rerun stage 2 PASS (open 1997 ms, old save ok, render 222/261, tab 331/323, buổi 1427/1785). Core gate G4 96-noise-hygiene FAIL = text-hygiene static j52.js:55 «§», identical on base, not ours.
Coordinator now F c6 (session_01UV1SzkkBGLWVfA25Cb1C6h). START_CTX ≈ 3 %, now ≈ 28 %.
