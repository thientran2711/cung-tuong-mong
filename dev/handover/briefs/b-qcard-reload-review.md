# BRIEF — BIG review: review/b-qcard-reload b67b179f09e8b67bf300bfa674f7a2f6e28d7577 (= fix 5debeaf2 + LIVE 53b5a1d0) (Foreman B ROOT 3 child 7 session_01N1tNP2hq8r2CjfgdDTBETk, opus, FRESH reviewer)
PRIORITY #1 CHECK ('exAsk'): OD 0 | ledger 0 | claims 6 | main 13 | review/* 0 | archive 0. See the fixer's report dev/handover/reports/b-qcard-reload.md (prio1 lines there) + jexam.js exAsk on LIVE; family history in reports/b-regate-save.md (T1) and briefs/b-flight-seats.md §H.
This brief is your full authority, never ask the owner. Coordinator = Foreman B ROOT 3 child 7 session_01N1tNP2hq8r2CjfgdDTBETk (send_message + line at END of dev/handover/FOREMAN_B_STATUS.md). MAIN = MAIN 195 session_018GAZkANMc6pw8qYdkEf3W8 (other account: «FOR MAIN 195» lines at END of FOREMAN_B_STATUS.md AND MAIN_STATUS.md). Lander = LR-RULES-6 session_018GAZkBTUD4mB46jGBQUftS (play-stopper lane, ALONE).
READ FIRST: dev/rules/START_CORE.md (18 LAWS) + START_WORKER.md + START_REVIEWER.md (handover branch). FLIGHT: feature freeze 29/11 06:00Z, last push 12:00Z; this is a play-stopper (save loss) fix — only the fix may land, no extras.
WHAT: «Khảo hạch tấn phong» exAsk offer card (jexam.js) queued by a step (tuần tick / srv merit rise) was left out of the jqsave step write → LOST on true reload at a year flip (Fold + iPad). Fix = card made by rcpReg("exAsk",[ex,last]) generator, remade on load (lapses if its window is gone).
CHECK (all on the branch head AND the same gates on newest LIVE for A/B; Fold 755x1000 + iPad 1180x820):
1. Root: read the diff in full; confirm the root is the step-write omission, not a symptom patch; no change to j6/jcloud save writer unless proven needed.
2. SUL exask-open/last/srv: LIVE FAIL, branch PASS; MUTATE (revert the generator) FAILs again.
3. Lapse: card whose window has passed is NOT remade (no ghost exam offer); card answered before reload is NOT remade (no double offer / double reward).
4. Law 11: re-run dev/test/qcard-reload-scan.js (16 lives) — every queued code-card kind on true reload; LIVE LOST n → branch 0; any other kind lost = FAIL unless proven out of scope with a ticket.
5. Gates: SUL full, oldsave-r1 16/16, save-fail-warn, q-softlock, flight-save, quickcheck ALONE; real-tap Fold + iPad: open card → reload → card still there → answer works → 20 buổi no stuck.
6. VANPHONG: no new player-visible words unless needed; if any, cổ trang, no %.
7. Merge newest LIVE (git ls-remote) if behind; built-only conflicts (index.html, sw.js) OK.
VERDICT in dev/handover/reports/b-qcard-reload.md «## REVIEW». PASS → line «★ FOR MAIN 195 / LR-RULES-6: LAND READY review/<b> <full sha> (BIG; flight PLAY-STOPPER save loss exAsk card on reload; lands ALONE; base <LIVE sha>)» + send_message to Foreman B. FAIL → list items; Foreman B opens a fixer from your branch.
ROLLOVER: at START_CTX % + 25 % of the window (ceiling 60 %), write handover in the report and tell Foreman B (coordinator opens the successor).
