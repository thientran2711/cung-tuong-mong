# E-S4F — flight play-stopper seat (iPad Pro landscape 1366x1024@2, style bold = rebel/greedy)
Runner: session_01DgYSWpN3dDzQf4UbZcWfrP (E-S4 runner; ended 29/11 ≈03:56Z by Foreman E ROOT ruling «roll NOW»; ctx 370k/1M = 37 %). Brief: dev/handover/briefs/E-FLIGHT-SEAT.md + C15 rulings a–d (unplayed debut board = INVALID; SAVE STALE on CTMZ save = harness false alarm; kipgo / 404 / «Ban hoa» b1 known families = log only; PLAYSTOP only for what a real player hits). Foreman E: ROOT session_01DgYSWkZpBwHUpwwj6YsNMZ.
## RESULT of the run 28/11 21:00Z → 29/11 03:56Z (INCOMPLETE lives, harness f65d019b, mixed build)
| life | origin/road | seed | state when stopped | builds seen | play-stoppers |
|---|---|---|---|---|---|
| E-S4F-a1 | pf/pt_hai | 3605739418 | stopped by me at buổi 1185, year ≈8, rank n/a (life not finished = INCOMPLETE) | page stayed on 64c74245 all run (LIVE moved 64c74245→6df77f90→1f34a52b+ during the run; the page never reloaded) | **none** |
| E-S4F-b1 | pf/pt_su | 1432481755 | stopped by me at buổi 1221, year ≈8 (INCOMPLETE) | 64c74245 | **none** |
- jsClicks 0, dead buttons 0, stuck 0 on both. Bug rows: «SAVE STALE» ×12 each (ignored, C15 rule b: «stored clock unreadable» on the packed save), kipgo ×1 on a1 (known family, log only), «runner error … closed» ×1 each = my own kill at the end. Pace was only ≈100–150 buổi/h/slot at 1366x1024@2 → no life could finish before the flight deadline; one reload check per life was NOT done (no reload happened).
- Evidence files here: E-S4F-a1.json / E-S4F-b1.json (parse OK), E-S4F-a1-moments.md / E-S4F-b1-moments.md (moment logs). Screenshots stay in /home/user/wt/e-s4f-out/shots-* (container-local, not in git).
## HANDOVER for the successor (E-S4Fb) — everything needed
1. **Harness**: use review/flight2-harness-pin e0cad544 (E-T4-HARNESS.md): `git fetch --depth=30` under `flock /home/user/wt/fetch.lock` into a sparse worktree; keep the vendor/img/kit dirs (pin server serves them).
2. **iPad Pro viewport patch (the only copy is rt-vp-ipadpro.diff in this folder; it is against f65d019b — re-apply by hand on e0cad544, one line)**: in dev/test/robot-rt.js replace
   `const DEV = A.dev || 'fold', VP = DEV === 'ipad' ? { width: 1180, height: 820 } : …`
   with `const DEV = A.dev || 'fold', VP = process.env.RT_VP ? { width: +process.env.RT_VP.split('x')[0], height: +process.env.RT_VP.split('x')[1] } : DEV === 'ipad' ? { width: 1180, height: 820 } : …` (keep the existing dev=cover branch), then run with env `RT_VP=1366x1024 RT_DSF=2` and `dev=ipad`. Do NOT push it (harness belongs to F).
3. **Command per life** (pin=0 = LIVE unpinned): `RT_VP=1366x1024 RT_DSF=2 node dev/test/robot-rt.js https://thientran2711.github.io/cung-tuong-mong/ <out> dev=ipad origin=<o> road=<r> bot=bold seed=<n> life=E-S4F-<name> pin=0`; exit code 3 = page crash → rerun the same line with `resume=1`; exit 4 = life identity change (void). Delete `<out>/profile-<life>` before any FRESH rerun of the same name. Origins I rotated: pf/pt_hai · pf/pt_tang · thd/thd_tho · pf/pt_su.
4. **Loop script** (what I used; recreate): per life run fresh; while exit==3 { python patch_build0.py <ckpt> (clear R.harness.pinUrl, set R.harness.build0 = live CTM_BI, append mixedBuild note); sleep 8; rerun with resume=1 }. On e0cad544 the auto-pin works, so BUILD MISMATCH should not need patching, but keep the pinUrl clear.
5. **Monitor**: keep ONE persistent Monitor armed (re-arm every 30 min) or the container is reclaimed ~5–13 min after a restart. Filter used: `LIFE DONE|LIFE VOID|BUILD MISMATCH|^BUG (game|js|dead|stuck|crash)|NO-EXIT|no way out|softlock|page error` minus `kipgo|item pick|SAVE STALE|late button|Failed to load resource`.
6. **Disk/CPU**: 4 cores / 15 GB RAM: 2 slots at 1366x1024@2 run fine (load ≈3.5); remove profile dirs of finished lives; keep >15 GB free (28 GB now).
7. **PLAYSTOP rule**: only a real-player hit (softlock incl. hidden-queue «Sang ngày mới» / «Chờ tin», dead/covered button, off-screen button, dialog with no exit, crash/JS error, save loss, life ending with no warning) → PNG + jsonl path pushed under dev/handover/robot/flight/E-S4F/ → «FOR MAIN <n> PLAYSTOP» line ≤1 h + send_message Foreman E.

---
# E-S4Fb RESULT (successor of E-S4F; 29/11 04:00Z → 15:00Z) — iPad Pro 1366x1024@2, bold
Flag «harness e0cad544» for lives c1–d3 (+RT_VP patch; dlgdom patch from 05:50Z for later restarts); lives e1–f1 on **harness F 2e01affc** + RT_VP + E-FS2 dlgdom patch (both applied clean). RT_PICK «^Dâng Kỳ» (day-1 debut tweak, Foreman E 06:51Z) for every life from c3 on (applied at start/resume only). Lives ran setsid-detached; reload check by RT_TEST_RELOAD=40 on c3, d2, e1, f1 (all OK: page returned, save restored, life continued).
| life | origin/road | seed | build | ending / state | age | buổi | dead | stuck | VALID |
|---|---|---|---|---|---|---|---|---|---|
| c1 | pf/pt_tang | 2718281828 | 565f537ce8b2 | Công chúa ở lại cố quốc | 19 | 122 | 0 | 0 | yes (no reload check, short) |
| c2 | pf/pt_hai | 1618033988 | 565f537ce8b2 | same ending as c1 (age 19 b122 taps 773) | 19 | 122 | 0 | 0 | yes |
| d1 | thd/thd_tho | 3141592653 | 565f537ce8b2 | Hồng nhan bạc mệnh | 19 | 258 | 0 | 0 | yes |
| d2 | thd/thd_tho | 1414213562 | 63bf7a613e4d | Xuất gia | 20 | 266 | 0 | 0 | yes, reload b40 OK |
| c3 | pf/pt_su | 1732050807 | 63bf7a613e4d (recorded; LIVE moved to d0cd795bc1db) | stopped by me 11:53Z INCOMPLETE at y5 | n/a | 803 | 0 | 0 | INCOMPLETE; reload b40 OK |
| d3 | thd/thd_tho | 2236067977 | 695be59a02cd | stopped 11:53Z INCOMPLETE at y5 | n/a | 854 | 0 | 0 | INCOMPLETE |
| e1 | pf/pt_su | 1123581321 | FLIGHT 64444069 (page b fa4c99882edd s e124b118) | Công chúa ở lại cố quốc | 19 | 122 | 0 | 0 | yes, reload b40 OK |
| e2 | pf/pt_su | 3571113171 | FLIGHT 64444069 | stopped 15:00Z INCOMPLETE at y3 | n/a | 361 | 0 | 0 | INCOMPLETE |
| f1 | thd/thd_tho | 2357111317 | FLIGHT 64444069 | stopped 15:00Z INCOMPLETE at y3 | n/a | 275 | 0 | 0 | INCOMPLETE; reload b40 OK |
## PLAYSTOPs (all on pre-flight builds; none on the flight build 64444069)
1. kpanel 11th repro — c3 y4 tuần2 b449, build 63bf7a613e4d, .dlg.kpsc.kipdlg.kpanel «Biếu quà làm lành»: portrait only, 4 item cards .kshc.kshpick at y≥1228 (viewport 1024), no scroll/close. Evidence: nohit-1795941311723.png + nohit-1795941313427-dump.json.
2. kpanel 12th repro (choice dialog) — d3 y5 tuần2 b≈690, build 695be59a02cd, «Đại hàn, tuyết lớn»: option buttons .opt.ka.kart.kopt at y≥1198. Evidence: nohit-1795948645549.png + nohit-1795948646299-dump.json. Both: unstick reload cleared them. Foreman: kpanel CLOSED on LIVE (RV).
## Flight build 64444069 (e1 y1, e2 y1–3, f1 y1–3, ≈760 buổi, 3 h): no PLAYSTOP, no no-way-out, no #kveil hit. Log-only rows: kipgo ×2, item-grid re-open ×1 (f1), F-TWOTAP plaque «Xóa dấu vết · Tùy duyên» ×2 (f1; the harness p2 fix covers the intro case only), 404 families, HALL ODDS BODY INFO (no problem found).
## Other findings
- #kveil «Đang bày tranh… / Đang bày cảnh…» no-way-out ×2 on c3 after the unstick reload: loading veil, self-cleared (ruling c) — no duration >3 min seen; ts.log has timestamps.
- The pf princess line (pt_tang, pt_hai, one pt_su) ends the same way at age 19 / buổi 122 ≈ 773 taps — «Công chúa ở lại cố quốc», identical across seeds: a scripted early ending for the bold persona (c3 and e2 on pt_su went on past 122), worth a design look but not a play-stopper.
- Pace at 1366x1024@2 with 2 slots ≈ 80–110 buổi/h; no life reached its natural end except d1/d2.
- Harness notes: rt-serve-build holds /home/user/wt/fetch.lock for minutes during an unstick re-serve — a git fetch under the same lock waits; the old kveil/unstick path carried 21–24 localStorage keys.
## HANDOVER: none needed — T4 over 15:00Z; both lives stopped INCOMPLETE-clean; local files under /home/user/wt/e-s4fb-out (shots-*, run3.sh, ts.log, tslog.sh).
