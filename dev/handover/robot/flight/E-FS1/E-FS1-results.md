# E-FS1 flight play-stopper seat — results (Fold 755x1000, bold ≈ "greedy"; harness has no greedy persona)
Seat session: E-FS1 (Foreman E c14→…→c3). Real taps only (robot-realtap), jsClicks 0. Style note: «greedy» mapped to bot=bold (3 acts/buổi, risk-seeking).

## Lives
| life | seed | build | harness | end | age/buổi | VALID | play-stoppers |
|---|---|---|---|---|---|---|---|
| FS1-fold-822253970 | 822253970 | f4933e96831b (pinned, old) | f65d019bb | INCOMPLETE-clean (closed by Foreman E 06:08Z; «pinned old build») | b1399 y10 | no (closed, no ending) | 0 |
| FS1b-fold-942066263 | 942066263 | 695be59a02cd (dfd1383b+) | e0cad544 + E-FS2 dlgdom | INCOMPLETE-clean (closed at T3 GO ~11:58Z) | ~b770 y6 | no | 0 |
| FS1c-fold-694471628 | 694471628 | e124b118 fa4c99882edd = FLIGHT BUILD (main 64444069, confirmed by Foreman E 11:58Z) | 2e01affc (flight2-harness-p2) + dlgdom + day-1 «Dâng Kỳ» pick tweak | INCOMPLETE-clean (stopped at T4 end 15:00Z, alive, 0 stuck/dead) | b409 y3 rank 1 | no | 0 |
Persona tweak (Foreman E 07:00Z): day-1 «Hoàng thượng» debut card → prefer «Dâng Kỳ», avoid «Cúi đầu chờ xét» (+100/−100 weight in the option scorer, robot-rt.js line ~965); applied from FS1c on; not yet seen firing.

## PLAY-STOPPERS: none found (0 «FOR MAIN PLAYSTOP» lines).
## Logged, ruled log-only by Foreman E (evidence: bug rows in FS1*-bugs.json here)
- Harness false alarm «SAVE STALE … stored clock unreadable» (f65d019bb): save is compressed «CTMZ0…», harness JSON.parse fails. Reported.
- two-tap «Chọn» plaque / hand «lift stays»: Đông sở tú nữ (.dlg), .kfoc («Thôi, lui về cung», «Xóa dấu vết»), «Bãi lệnh …», «Giữ nguyên» ✓ chip. Life advances each time.
- «item pick grid … kipgo confirm off-screen after 8 scrolls» / «re-opened 3× by Đồ trong rương … no gift given»: also on the FLIGHT build (FS1c 13:26Z, b~230). Grid can be left, no softlock (ruling c; F f-giftpick fix held by MAIN). No PNG saved by harness.
- «no way out … #kveil»: full-screen veil «Đang bày tranh…» (picture loading), no buttons; FS1b 07:05 (~1 min), 09:31 (~15 s), FS1c 13:5x (cleared by the time checked). Always cleared by itself. PNG+dump: FS1b-kveil-0706Z.png / -dump.json. FLIGHT-OFFLINE may care (a player offline whose pictures fail would stay on it).
- 404 assets: img/kit/ico-download.webp (already on MAIN FLIGHT-OFFLINE list), img/kit/emo-anim/binh.webp, request «/#n» (harness server).
- «area tap would have landed on a button» ×13 = harness safety (nothing tapped).
Harness gap note: bold persona has no «greedy»; no per-life flag for the day-1 pick.

## Handover (if rolled): nothing to resume; FS1c ends with the T4 window (15:00Z). out dirs on seat container: /home/user/wt/out (FS1), out2 (FS1b), out3 (FS1c, ckpt resumable with the same until-loop + resume=1).

## FINAL 15:00Z: seat stopped. FS1c bugs = 13 rows, all log-only/harness (FS1c-bugs.json). 0 PLAYSTOP on the flight build for Fold 755x1000 in ~3 h of play (b409).
