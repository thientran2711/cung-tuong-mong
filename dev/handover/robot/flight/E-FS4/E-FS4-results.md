# E-FS4 results (iPad 1180x820, bot=speed, real taps, harness f65d019b)
| life | seed | build | ending | age | buổi | taps | verdict |
|---|---|---|---|---|---|---|---|
| FS4-speed-1 | 1008913919 | accaaef0 / f4933e96831b | Ban hoa (day 1, unplayed trial board «huong» raw 0.00) | 20 | 1 | 84 | INVALID (C15 ruling a) |
| FS4-speed-2 | 893286551 | accaaef0 / f4933e96831b (pin, resumed 2x) | Hồng nhan bạc mệnh | 23 | 782 | 4265 | VALID |
| FS4-speed-3 | 890422752 | 52463f6e / 7a717178dfed | Ban hoa (day 1, straight after debut «Hoàng thượng» dialog: Cúi đầu chờ xét / Dâng Cầm, no board played) | 20 | 1 | 222 | INVALID (ruling a) |
| FS4-speed-4 | 307519312 | 52463f6e / 7a717178dfed (pin) | not resumed by E-FS4b (old harness + old build) | | ~950 | | INCOMPLETE |
| FS4-speed-5 | 1442211035 | 695be59a02cd / dfd1383b+ (LIVE, auto-pin exit 2 = no pin), harness e0cad544 | stopped: BUILD MISMATCH at unstick reload (LIVE moved 695be59a02cd → 3fd9dd0e6880 / e00e708e; old build not servable: rt-serve-build needs origin/main + /home/user/wt) at b455 y4 rank 2; RT_TEST_RELOAD=40 PASS; PLAYSTOP kpanel «Đại trai đàn cầu phúc» b~310 y3 | 21 | 455 | | INCOMPLETE (audit: harness/no end) |
| FS4-speed-6 | 975410329 | e00e708e / 3fd9dd0e6880 (pinned local after reload), harness e0cad544 + dlgdom + debut tweak | stopped at T3 GO (old build) b~660 y5 rank 3; debut «Dâng Kỳ» OK; reload PASS; 2 kpanel PLAYSTOP («Đại phóng cung nhân», «Đại lễ tế Giao»); dead 1 («Chọn sổ» Lui, log-only); stuck 0 | | ~660 | | INCOMPLETE-clean |
| FS4-speed-7 | 257957885 | FLIGHT 64444069 (build line e124b118 / fa4c99882edd, pinned local 127.0.0.1:8780), harness F 2e01affc + dlgdom + debut tweak | stopped at 15:00Z (end of T4) b~788 y6 rank 1; debut «Dâng Kỳ» OK; RT_TEST_RELOAD=40 PASS; 0 PLAYSTOP, 0 dead, 0 stuck; log-only: kipgo ×1 (KK78), F-TWOTAP «Xóa dấu vết» «Chọn» no effect ×1 (still on flight build) | | ~788 | | INCOMPLETE-clean (time) |
BANHOA-KEEP4 repro (family c): speed lives 1 and 3 above, 2 of 3 die on day 1 with «Ban hoa».
PLAYSTOP filed: «Cung nữ bị ức hiếp» buttons absent ~60 s (FS4-speed-2, y3 b295, owner DLG-CLIP).
Harness-only: SAVE STALE every 50 buổi (stored clock unreadable), kipgo gift grid off-screen (KK78).

## HANDOVER (E-FS4, roll 29/11 ~05:00Z; START_CTX ~5 %, rolled ~28 %; Foreman E = session_01DgYSWnfmRbkZT23NQSBKD2, ROOT child 1)
- Device: iPad 1180x820 (dev=ipad), bot=speed, fresh random seed per life. Reports: FOR FOREMAN E in FOREMAN_E_STATUS.md; PLAYSTOP = «FOR MAIN <current> PLAYSTOP» in MAIN_STATUS.md (MAIN now 198 session_018GAZkAxwyD4kWFeTQGnszE), evidence under dev/handover/robot/flight/E-FS4/.
- Lives so far: see table. FS4-speed-4 is mid-life (b~950, y7): ckpt FS4-speed-4.ckpt.json is in this folder (contains save). Resume = copy it to <out>/FS4-speed-4.ckpt.json, run `node dev/test/robot-rt.js <LIVE url> <out> dev=ipad bot=speed seed=307519312 life=FS4-speed-4 resume=1` on the SAME harness f65d019b (checkout review/robot-realtap f65d019b), flag «pinned old build 52463f6e/7a717178dfed» — or abandon it and start fresh lives on the new harness.
- NEW HARNESS for every NEW life: review/flight2-harness-pin e0cad544 (dev/handover/briefs/E-T4-HARNESS.md): auto-pin fixed, «HALL ODDS BODY» INFO hits to report as BANHOA evidence, stuck dump frames kg82, khost=1 for cover. T4 12:00Z: restart all on the flight build with it. Flag «harness e0cad544».
- Run recipe: until node dev/test/robot-rt.js https://thientran2711.github.io/cung-tuong-mong/ <out> dev=ipad bot=speed seed=<fresh random> life=FS4-speed-<n> resume=1; do sleep 5; done (background) + keep ONE Monitor armed on the log (containers die without it); re-arm every 30 min; node dev/measure/robot-audit.js <out> from the handover branch after each life.
- Rulings: (a) a life ending right after an UNPLAYED board / debut (0–2 moves) = INVALID, no PLAYSTOP; (b) known harness false positives, log only: «Đông sở» kstage NO-EXIT, SAVE STALE with «stored clock unreadable», kipgo/gift-grid reopen (KK78: tap .kri-t.kri-front then .kri-main); (c) day-1 «Ban hoa» = BANHOA-KEEP4 (owner «Giữ 4») — repro seeds 1008913919 / 890422752; (d) PLAYSTOP only for what a real player hits. FS4 already filed: «Cung nữ bị ức hiếp» buttons absent ~60 s (DLG-CLIP owns).
- Stop at 29/11 15:00Z or when Foreman E says.

## E-FS4b (session_01DgYSWmw1BMy1R2bP2LaATY, from 29/11 05:01Z)
- FS4-speed-5 PLAYSTOP 07:06Z: «Đại trai đàn cầu phúc» dlg kpsc kpanel, buttons y 1096+ (FS4-speed-5-PLAYSTOP-daitraidan.png / -dump.json). Same family as E-FS2 kpanel PLAYSTOP.
- Log-only: kipgo off-screen ×3 (KK78); two-tap hand «Giấu, không báo» ✓ no effect b~155 (F-TWOTAP); 404 /img/kit/emo-anim/binh.webp, emo-fx/binh.webp, emo-tinhtu.webp, emo-tutin.webp, /cung-tuong-mong/%23n; first board after resume «hat» blocked 89 raw 0.
- Next lives: harness e0cad544 + E-FS2 dlgdom patch + PERSONA TWEAK (day-1 «Hoàng thượng» card → «Dâng Kỳ», never «Cúi đầu chờ xét»; Foreman E 06:51Z), diff harness-e0cad544-dlgdom-debut.diff.
- FS4-speed-5 more log-only: two-tap plaque «Xóa dấu vết» «Chọn» no effect (F-TWOTAP); DEAD .mapsc «Phật đường» under stats side panel div.k3p.k3py (#kshR) y4 (map can pan/list); «.kscn» «Lui» ×3 stayed (no shot, life went on).

## E-FS4b FINAL (29/11 15:00Z, T4 end)
- Flight build 64444069 on iPad 1180x820 speed: ~4 h, b~788 y6, **0 PLAYSTOP / 0 dead / 0 stuck**; kpanel no-way-out NOT seen on flight build (it hit 3× on 695be59a02cd / e00e708e: «Đại trai đàn cầu phúc», «Đại phóng cung nhân», «Đại lễ tế Giao»).
- Still on flight build (log-only): F-TWOTAP plaque «Xóa dấu vết» «Chọn» does nothing; kipgo grid confirm off-screen (harness KK78).
- Harness notes: auto-pin works only when origin/main history is present (rt-serve-build exit 2 otherwise, also needs /home/user/wt for its lock); persona tweak + dlgdom diff: harness-2e01affc-dlgdom-debut.diff.
- Seat done; no life running. Nothing to hand over.
