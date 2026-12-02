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
