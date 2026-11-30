# B-KIT-WEAR — pop-card plaques over the wear row (MAIN 217 ticket 15:45Z)
depth 4 · START_CTX ~3 % (get_session used_tokens 0 at start; own estimate)
PRIORITY #1 CHECK: OD 1 hit (wear row) | main: LIVE 5b9b98301 jkpcard.js hang() host height `need` + jkpick.js postBox postTop (root cause) | review/*: kk70-wearrow, kk71-wearrow-r2, kk72-wearseed, rv188-wearrow-on-ui12 (wear row itself — reused, not rebuilt), kit-tier-rows-r5 (keeper; touches jkpick ordering KK56, not postBox/geo floor) | claims: WEAR-ROW plaques CLAIM Foreman B child 3 16:05Z
KIT CHECK: reuses kitPick (§98.1 post / §98.1h set rows), jkpcard kitPcard host .kpc-host, KIT_PFO.side (jk2b, wear row side rule), kitWearSlots .kwear — no new part, no private CSS.

## Branch
review/kit-wear-plaque = 58ef949662, ONE commit restacked on keeper's kit unit review/kit-tier-rows-rvb3b d6e1c180 (= r6 + LIVE d127a760), as keeper asked. Earlier history (from LIVE 5b9b98301, keeper OK on 1ab88efc, then a2abf51fe) replaced by force-with-lease.

## Root cause
kitPick hangs every board at KIT_PLAQUE.postTop (kv1 176 / kv2 120) + tabs + rail from the HOST top (§98.1, made for the stage). jkpcard sized a person card's plaque host (.kpc-host) to `need` = a one-column stack WITHOUT postTop, so the lower plaque rows always hung below the host floor. On a card with a wear row, KIT_PFO.side (jk2b) saw that false "room" under the right column's short host and moved the wear row (.kpside) right there — under the overhanging plaques (Ngân Linh / maid / staff, E-N4-SERV brought the servants first on stage → kit-set-rows FAIL 6).

## Fix (ONE kit rule, jkpick.js, KIT.md §98.1i CARD FLOOR)
A FLOW host (.kpc-host, or any [data-kpkgrow]) holds its whole board: postBox never takes the compact tier for it, build() sets the host height to board bottom + KIT_PLAQUE.cord.gap (each build / group swap). Stage and focus hosts unchanged. postTop, columns, set rows, plaque sizes untouched. No number added outside KIT_PLAQUE (law 4).
Effect: plaques always inside the card floor; KIT_PFO.side no longer finds false room, so the wear row stays in the left column text area (.kplscr) as on every other card without side room; a long card scrolls (Fold maid: the card scrolls to the facts under the wear row — nothing cut; reviewer please look).
LIFTED PLAQUE (added after the first keeper OK): on LIVE the lifted §98.20b face also dropped below the host floor / rose above the host top. upFit(P,n) (end of faceFit + after conf in lift) measures every .kpk-n bottom; on a grow host the host grows to bottom + cord.gap, a ResizeObserver keeps it while the plaque is up, drop() restores G.H; lift() does not rise on a grow host.
Known, not this ticket: the «Xử trí» merged-tier face is very tall (kit-tier-rows matter) → host grows, card scrolls; iPad left column cutting «Áo vải» label is on LIVE too; quickcheck LOOK-FAMILY iPad emp mood ✕ fails on main too.

## Family scan dev/test/kit-wear-plaque.js (law 11)
Every person on stage at home (maids, eunuchs, servants, elders, npc), the garden (rival + npc), Đức Thọ (Thái hậu), Càn Ninh (Hoàng hậu, wear row) × host POP (#popw) and PANEL (#panel single card: on LIVE today those cards show no act plaques — host not on screen, reported "-") × boards real / B1 (10, 3 sets) / B3 / B6 × Fold 755x1000 + iPad 1180x820. Checks: plaque inside the host floor, not past the card's visible bottom unless the card scrolls, no plaque on the wear row, no two plaques overlapping.

| build | cases measured | FAIL | on wear row | outside floor |
|---|---|---|---|---|
| LIVE 5b9b98301 | 69 | 61 | 3 cases (Fold maid B1 2, B6 1) | 61 cases |
| review/kit-wear-plaque 58ef949662 (+ lift board) | all | 0 | 0 | 0 |

## Gates
On 58ef949662: kit-wear-plaque ALL PASS · kit-set-rows ALL PASS 3 of 4 runs (1 run FAIL 1, then 3 clean: game redraw timer flake; LIVE: crash / FAIL 6) · kit-plaque-face Fold + iPad ALL PASS · kit-plaque-post PASS · kit-tier-rows Fold + iPad ALL PASS · kit-board-ipad PASS · kit-plate-grow ALL OK (6) · kit-person-panel iPad run · pcard-overlap PASS · kit-pick ALL PASS · kit-std-scan REPORT_ONLY FAIL 16 (2 rules) = LIVE 16 (no growth) · quickcheck: QUICKCHECK PASS · 1118 s · old save ok · perf new/live render 341/380, tab 727/695, buổi 2425/3144 ms · core gates PASS (58ef949662)
Pictures (Fold + iPad together, before | after, looked 3×): /home/user/wt/kwear-shots/both-devices.png (scratch, not in git).

RV READY review/kit-wear-plaque 58ef949662 — KEEPER OK asked on the restack (session_01N1tNP3F5LrcyG2iWZA6rvs); first KEEPER OK was on 1ab88efc.
