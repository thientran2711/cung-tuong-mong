B-RV-17 = session_01N1tNP5xz3uvmoLYeC6KFin; START_CTX ~6 % (get_session reads 0; own estimate ~60k/1M); depth 7. Roll line 46 %, ceiling 60 %.
PRIORITY #1 CHECK: OD 0 new | ledger 0 | main 3046dde8 | review/* kit-flip-move-r11 ec31c2c2, kit-pic-ladder 219bfe21, kit-pdlg-pic 598d5fac (PK-7 restack not pushed yet), kit-end-fit-r4 c221fa8a, lb1-43-union(-now8)-l90, kit-act-art-kppb-5 27b02792 | claims B-RV-16 → B-RV-17.
Read: START_CORE (18 laws) + START_WORKER + START_REVIEWER, HANDOVER at end of reports/b-rv-16.md (88c1dcf3).

## CARRY CHECK 02/12 ~20:15Z (source delta = reviewed sha; sorted-line diff of dev/ excl. built index.html / sw.js)
| unit | reviewed (base) | restack (base) | delta md5 | FF of LIVE 3046dde8 | removed files |
|---|---|---|---|---|---|
| K-PIC-LADDER | 37a47c35 (90fafe4f) | 219bfe21 (3046dde8) | 76c624ac = 76c624ac | yes | 0 |
| card r11 | 5122887d (90fafe4f) | ec31c2c2 (3046dde8) | 3f6db484 = 3f6db484 | yes | 0 |
→ REVIEW 14 (r11) and REVIEW 15 (K-PIC-LADDER) RV gates + LOOK carry to the new shas. Still waiting: r11 QC-4b perf line + sếp re-LOOK; K-PIC-LADDER QC line (B-QC-5) + lands only with K-END-FIT r4 restacked on 3046dde8 (c221fa8a is still on 90fafe4f). pdlg-pic r2: waiting PK-7 restack + scan fix.

## REVIEW 12 (carried from RV-16) — K-PDLG-PIC r3 review/kit-pdlg-pic-r3 b297c0b5 (B-KIT-PK-7)
PRIORITY #1 CHECK: RV-16 REVIEW 12 (RV gates + LOOK + perf on 598d5fac; QC-5 PASS) | Foreman B c6 condition 19:12Z (3 hooks branch + LIVE in the same run) | claims B-RV-17.
KIT CHECK: unchanged from REVIEW 12 (kitPersonDlgPic in jpdlg; r3 delta is test-only).
Source: b297c0b5 = FF of LIVE 3046dde8, 0 removed files; delta vs 20496088 (RV-16 restack of 598d5fac) = 5 test files only (lib/pend-open.js, ui-tour-states/lib.js, pdlg-pic-scan.js, sections.js, seed.js); sorted-line source delta of my own local merge 317f0f03→3046dde8 = PK-7's b297c0b5 (only the build line differs).
| hook (one script, interleaved per hook: branch then LIVE, same box, ~20:25–20:50Z) | branch b297c0b5 | LIVE 3046dde8 |
|---|---|---|
| 50-coop-one-world (seeds 7 + 3) | PASS (55 s) | PASS (56 s) |
| 92b-look-family | FAIL 2: Fold mood «me», iPad mood «emp» — ✕ tap misses after cover-wait 6 s | FAIL 1: iPad mood «me», same fault (✕ tap false, cover 6002 ms); my LIVE rehearsal ~20:05Z: FAIL 2 (Fold + iPad mood «me», same fault) |
| 90-button-crawl --fast | PASS · 0 sure faults (433 s) | PASS · 0 sure faults (597 s) |
→ each hook passes, or fails on LIVE too with the same fault kind (look-up mood panel ✕ after the 6 s cover, LIVE-wide intermittent; Foreman B c6 already ACCEPTED it as LIVE-wide).
| unit scan pdlg-pic-scan (branch) | result |
|---|---|
| Fold run 1 / iPad / Fold run 2 | 0 of 14 · 0 of 7 · 0 of 15 cards with picture while text cut/scrolls; coach card reached every run (hand clears 1 / 0 / 1, by the documented busy rule) — the «NO CARD REACHED» flake is gone |
Laws touched: 9 (kit part only) ✔ · 10 (picture out while text scrolls: scan 0) ✔ · 11 (scan covers every person-tab card) ✔ · 12 (Fold + iPad) ✔ · 13 (P#1 lines) ✔.
### VERDICT: ★ PASS → LAND READY review/kit-pdlg-pic-r3 b297c0b5 (= author sha, FF of LIVE 3046dde8) → LB-1.

## REVIEW 16 — VEIL-KEEP-TOP review/kit-veil-keep 7aba78e5 (keeper 25 → keeper 26 B-KIT-ROWS-26)
PRIORITY #1 CHECK: keeper 25 RV READY 20:22Z + reports/b-kit-rows.md «KEEPER 25» | KIT §97 (a)/(b) (veil only for a real scene change) | main jscrv.js:199 scrvDest | claims B-RV-17.
KIT CHECK: reuses kitScreenVeil §97 (jscrv scrvDest / scrvKey / SCRV_OV); no new part. FF of LIVE 3046dde8, 0 removed; delta jscrv.js 1 line + new dev/test/veil-keep-top.js.
Code read: scrvDest returns «scene» (= never veiled, §97 b) when the top layer key (|q event at Q head while #modal open · |v board · every SCRV_OV overlay with its element id) is non-empty and the SAME before and after; the life check («book») stays first, so a new life still veils. Every SCRV_OV layer is full-screen (checked #kchatp z 9400 covers the screen), so «place changed under the same top layer» is never a change she sees. Logic ✔.
| veil-keep-top.js (mine, same box, branch then LIVE, ×2 each) | branch 7aba78e5 | LIVE 3046dde8 |
|---|---|---|
| K1 dialog open, place changes under it | Fold ✔ ✔ · iPad ✔ ✔ (veil 0 ms, dialog open) | FAIL ×2 both devices (veil up) = mutant red ✔ |
| K2 real «Tuyển chọn» card, srvPendPlace home→nvp | **Fold FAIL ×2**: open0 {open:false, q:1, t:«Tuyển chọn», hand:false} = the card is QUEUED but never shown → nothing proven; iPad ✔ ✔ | FAIL ×2 both devices |
| K3 control cold walk still veils | Fold ✔ ✔ (1058 ms painted, limit 1660) · iPad ✔ ✔ | ✔ |
### VERDICT: ✗ FAIL → keeper 26 (B-KIT-ROWS-26), numbered:
1. K2 on Fold does not reach the real card on my box in 2 of 2 runs (card held in Q, #modal hidden) — the 225a9e75 retry does not cover it. Law 12 (Fold first): the real-card proof must run on Fold. Use the shared harness dev/test/lib/pend-open.js (clearOpen / openShown: the player-way clear of the first-life layers, B-KIT-PK-7 made it reach held cards) instead of a private retry; prove Fold ×3 + iPad ×3 with open0.open true every run; a held card stays a FAIL (never skipped).
2. KIT.md §97 not changed: §97 (a) still reads «a PLACE / LIFE change keeps a SHORT PAINTED veil». The new rule («a place that changes under the same top layer = not a scene change → no veil») must be written IN PLACE in §97 (a) / 97.4 (OD:L1096 (4), law 14 canon overwrite) + kit sample page if §97 lists the lines.
Not faults: code logic ✔, K1 / K3 ✔ both devices, LIVE red as the mutant.

## REVIEW 14 (carried from RV-16) — card r11 review/kit-flip-move-r11 ec31c2c2 (keeper 25 → 26)
PRIORITY #1 CHECK: RV-16 REVIEW 14 (RV gates + LOOK on 33c494ea / 5122887d) | OD line 2976–2977 OWNER LOOK r10 (re-LOOK of the videos still open, FOR MAIN 221) | B-QC-4b QC PASS (reports/b-qc-4.md «seat b») | claims B-RV-17.
KIT CHECK: unchanged from REVIEW 14 (kitTalk §95.6, kitScene §93, §102, kitDialogue); kit-std-scan (mine, REPORT_ONLY SUBS=0, Fold + iPad, on ec31c2c2): X01–X23 all 0 → KIT-STD-SCAN PASS (the «result» scene is not reached by the scanner on LIVE 3046dde8 either — same INFO line both builds, scanner limit, not this unit).
Source: ec31c2c2 = 5122887d source (sorted-line delta md5 equal), FF of LIVE 3046dde8, 0 removed.
QC-4b: core 18 hooks, 2 red = pre-existing (coop-one-world seed 3: r11 4/4 PASS, LIVE FAIL 1/2; 95-next-dead «stale S.mg» identical on both); perf 7+7 interleaved PASS (render 254/300, tab 531/448, buổi 2308/2214, tasks>200 41/46). One earlier 5+5 run had r11 day-life 84 > 72 with LIVE under in that run — QC re-benched and the 7+7 run passes; I take the QC PASS (the final run is a pass, not an accepted FAIL).
Laws touched: 9 ✔ · 10 (scene picture = no figure, scan 0) ✔ · 11 (scene-nofig whole family) ✔ · 12 (Fold + iPad) ✔ · 13 ✔.
### VERDICT: ★ RV PASS ec31c2c2 (= author sha, FF of LIVE 3046dde8). LAND GATE still open: sếp re-LOOK of the r10/r11 videos (OD 2977 «fix then re-LOOK»; the Fold dealt hand over the right half-body's chest is in that LOOK). LB-1 lands only after MAIN writes that LOOK as cleared.

## REVIEW 15 (carried from RV-16) — K-PIC-LADDER review/kit-pic-ladder 219bfe21 + K-END-FIT r5 review/kit-end-fit-r5 3130200b (PK-7)
PRIORITY #1 CHECK: RV-16 REVIEW 15 (RV gates + LOOK on 37a47c35) | RV-15 REVIEW 3 END-FIT PASS | QC-5 stack PASS (Foreman B c6 relay 20:18Z) | claims B-RV-17.
KIT CHECK: unchanged from REVIEW 15 (kitPicSteps / kitPicLadder, kszLadWatch, kitDpPicLadder; KIT §56.6c).
Source: 219bfe21 = 37a47c35 source (md5 equal); 3130200b = c221fa8a source (sorted-line delta equal); both FF of LIVE 3046dde8, 0 removed. My local stack 219bfe21 + 3130200b on 3046dde8: only built-file conflicts (rebuilt), stack source delta = the two deltas added, nothing else.
| pic-scroll-scan on my stack (3046dde8 base) | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| framed dialogs · picture over scrolling content | 79 · **0** (main-life PEND shown 53 held 0; servant 25/0) | 80 · **0** (shown 51 held 0; servant 25/0) |
QC-5 (stack on 90fafe4f): core 18 hooks PASS, perf ×5 medians inside ceilings (longTaskMax 4329/3788, one run 5062 > 5000, median inside), pic-scroll 0/0, end-fit-scan = LIVE, kit-std PASS.
Laws touched: 9 ✔ · 10 (picture out / strip while content scrolls: 0/0) ✔ · 11 (scan over every framed dialog) ✔ · 12 ✔ · 4 (scan threshold = the kit strip, no typed px) ✔.
### VERDICT: ★ PASS → LAND READY TOGETHER: review/kit-pic-ladder 219bfe21 + review/kit-end-fit-r5 3130200b (both FF of LIVE 3046dde8; never 219bfe21 alone — alone iPad pmLad 1 fault). → LB-1.
(REVIEW 12 note ~21:40Z: B-QC-5 on b297c0b5 — gates PASS (18 hooks), pdlg-pic-scan Fold 0/15·14·13 + iPad 0/8·7·8, no-card 0/6; perf 4 runs: run 1 FAIL buổi 4569/1314 not shared by LIVE, runs 2–4 PASS → formal QC FAIL by the 2/3 rule, Foreman B decides. RV read: the r3 delta over the perf-proven 598d5fac is TEST-ONLY (5 dev/test files), so the game code in b297c0b5 = 598d5fac's (×5 PASS + NO-OP proof, kitPersonDlg* 0 calls in the life) on the new base 3046dde8; one card-driven buổi outlier right after the gate run cannot come from test files. If Foreman B wants proof: NO-OP A/B on b297c0b5 itself (kitPersonDlgPic(){return}) ×3 interleaved, log buoiCards per run. My RV PASS stands on the RV gates; the land waits Foreman B's perf ruling.)

(~22:20Z) ★ LIVE moved to 89c2845f (F-RV17 f-law1-gaps-b). Every LAND READY line above was on 3046dde8 → LB-1 restacks; verdicts carry when source delta = reviewed.

## REVIEW 17 (PRE-CHECK, not RV READY yet — waits QC-4b) — K-CARD-KEEP review/kit-card-keep 95b7371b (keeper 26, TICKET 2)
PRIORITY #1 CHECK: keeper 26 TICKET 2 (NEWLIFE-4 proof: identity card scrolls back to top) | KIT §56.19 / 32.x kitDlgReach / §37.2 kitModalEmptyPut | claims B-RV-17.
KIT CHECK: changes kit parts in place (j3 kitModalEmptyPut + kitModalOwnLive, jk4 kitDlgReachOk scroller test, jk4 new §56.19b kitKeepTap / kitKeepAfter); KIT.md written in place (§32 reach line, §37.2, §56.19b). FF of LIVE 3046dde8 (now behind LIVE 89c2845f → restack needed).
Code read: K-REACH-CLIP measures above/below against the tried scroller's visible part (correct: a road card below .kpscroll's end is reachable by it); K-EMPTY-OWN: a card with an enabled own button (not data-m / ✕ / pager) is live; §56.19b keep: record at pointerdown inside a scroller, restore on a showModal of the same card within KIT_KEEP.ms, her own scroll stops it. KIT_KEEP is a kit UI-timing constant like KIT_SCRV (not a game number) — law 4 OK.
| my runs | result |
|---|---|
| empty-modal.js (branch) | PASS 20 |
| kit-empty-under.js (branch) | ALL OK |
| empty-scan.js fold,ipadAir (branch) | kitEmpty title ≥ 200 px everywhere |
| card-pick-keep.js fold,ipadAir 2 — branch ×2 | Fold 8/8 PASS each run (R1 road ✓, R2 Độ khó, R3 Dung mạo keep; C1 pinned «Đổi thân phận» → top) · **iPad: «only 0 lives with a road card» in 2 of 2 runs → FAIL 1** |
| card-pick-keep.js — LIVE 3046dde8 ×1 (mutant) | Fold 4 FAIL (R1–R3 back to 0) = red ✔ · iPad same 0 lives |
PRE-CHECK FINDING → keeper 26: the unit's own proof never reaches the identity card on iPad 1180x820 (0 lives, 3 of 3 runs, branch and LIVE) — the iPad half of the fix is unproven (law 12). Note the script needs the ROOT index.html (kboot sets __ctmBuilt), not dev/index.html as its usage line says → fix the usage line too.
(REVIEW 14 add ~22:25Z, MAIN ruling (a) 20:55Z via Foreman B c7 — MAIN-AUDIT-1 row 15 iPad «Việc nhờ» two-person talk (kscn, jkitsel.js; LIVE showed two FULL figures 1.3×, box over both bodies): on r11 ec31c2c2 my kit-talk-two iPad 1180x820 run = 4 hosts, T1–T6 all 0, ALL PASS; LOOKED (shots in scratch, deleted): scene-talk (.kscn, the row-15 host) — Quý phi left FULL body + her box top-right; Quý nhân (her) right HALF body (legs cut by the host bottom) + her box directly under box 1 (gap 10), left of her figure; no box over any figure; figures at stage size (not 1.3×) ✔. stage-loinho (VIỆC «Lời nhờ», dealt hand) same layout, hand cards clear of both figures on iPad ✔. → «r11 Việc nhờ iPad OK». r11 change touches jkitsel.js (the kscn figure), so every Việc nhờ caller that opens the kscn talk reads this one kit part.)

## CARRY CHECK 2 (~22:45Z) — LB-1 restacks on LIVE 89c2845f (sorted-line source delta, excl. built index.html / sw.js)
| LB-1 sha | holds | reviewed source (base 3046dde8) | md5 | FF of 89c2845f | removed |
|---|---|---|---|---|---|
| review/lb1-51 24c3543c | K-PDLG-PIC r3 | b297c0b5 | a0f56e34 = a0f56e34 | yes | 0 |
| review/lb1-52 a192aa13 | K-PIC-LADDER + K-END-FIT r5 (+ pend-cover) | 219bfe21 + 3130200b | 3f1a5b9d = 3f1a5b9d | yes | 0 |
| review/lb1-50 de7c1442 | lb1-48 (mg-guide + newlife-4b + K-END-REVEAL; RV-16 verdicts) | b8688cb1 | 26996c67 = 26996c67 | yes | 0 |
→ my REVIEW 12 / 15 verdicts (and RV-16's REVIEW 6 / 10) carry to these shas. Note for LB-1: lb1-51 and lb1-52 both touch jpdlg.js, KIT.md, dev/test/lib/pend-open.js — the second to land needs a restack on the first (pdlg-pic r3 still waits the QC-2b ×3 perf line).

## CARRY CHECK 3 (~23:00Z) — LB-1 restacks on LIVE 3ca8c801 (D-WCW test-only)
lb1-53 ff3e9532 (= lb1-50) md5 26996c67 = · lb1-54 18133af0 (= lb1-51 pdlg-pic r3) a0f56e34 = · lb1-55 1d988f7e (= lb1-52 K-PIC-LADDER + END-FIT r5) 3f1a5b9d = · all FF of 3ca8c801, 0 removed → verdicts carry.

## PRE-CHECK (union) — K-UNION-PERF d5f3c9f1 (PK-7) = review/lb1-43-union-now8-l90 head; Foreman B c7 points
(1) jkstage caps(): getComputedStyle(f).display → f.hidden. Scan of every CSS rule in dev/build that hides something under .faces: only `.kpmain.ksay>.faces{display:none}` hides a WHOLE faces row (already tested by the ksay class beside it); the others hide a figure / emotion chip inside a row (.kstg-dup figure, .kemo, khup kstg-spk figure parts), which the old filter (row display) never saw either; no JS sets .faces style.display / hidden. → equivalent ✔.
(2) jk4 kov-on: set in the body MutationObserver callback (subtree, childList + attributes hidden/class) from #ov.hidden — the old CSS was `#ov:not([hidden])`, the same attribute; no code shows #ov by style.display (grep 0); #ov added/removed fires childList; MO callbacks run before paint → no frame with a wrong #kdaytc ✔.
(3) perf: the union's final perf must run on LIVE 3ca8c801 (Foreman B) — waits UNION-2 RV READY.

## REVIEW 17 — K-CARD-KEEP review/kit-card-keep cab4921a (keeper 26 → keeper 27; RV READY via Foreman B c7)
PRIORITY #1 CHECK: keeper 26 TICKET 2 + MAIN-AUDIT-1 B (iPad identity figure head under the top bar) | my PRE-CHECK (iPad 0 lives) | KIT §32 reach, §37.2, §56.19b, §56.19c | claims B-RV-17.
KIT CHECK: kit parts changed in place (j3 kitModalEmptyPut + kitModalOwnLive; jk4 kitDlgReachOk scroller test; jk4 §56.19b kitKeepTap / kitKeepAfter; j79 kpIdLay modal offset §56.19c); KIT.md written in place; kit-std-scan (mine, REPORT_ONLY SUBS=0, Fold + iPad on cab4921a): X01–X23 all 0, page errors 0 → PASS.
Delta cab4921a over eee87238: j79 kpIdLay adds the #modal box offset (img.kidfig2 is position:fixed, its lines are #modal px; #modal starts at --ktb since §107) + card-pick-keep.js taps the first-run «Chọn nơi chơi» #kload notice the player way and waits on the real condition (root cause of my iPad «0 lives»). Base = LIVE 3ca8c801; LIVE is now bc4a38e4 (F-LAW2-CURE) → restack needed before land.
| card-pick-keep.js fold,ipadAir 3 (mine, interleaved, LIVE = bc4a38e4) | Fold rows | iPad rows | result |
|---|---|---|---|
| branch run 1 | 12/12 | 12/12 | PASS |
| LIVE run 2 | 6/12 | 6/11 | FAIL 16 (mutant red ✔) |
| branch run 3 | 12/12 | 12/12 | PASS |
| LIVE run 4 | 5/12 | 6/12 | FAIL 18 |
Earlier on this unit (95b7371b): empty-modal PASS 20 · kit-empty-under ALL OK · empty-scan OK (j3 unchanged since).
LOOK (my own R3-after shots, deleted): iPad 1180x820 — figure full body, head well below the top bar (§56.19c fixed), the card kept its place at Dung mạo page 3 after «Chọn», pinned Nhận / Đổi thân phận on screen, no «không còn việc» panel ✔. Fold 755x1000 — figure full body centred between the lines (lower than before, as KIT says), card kept at Dung mạo page 3, pinned row on screen ✔. FYI (not this unit, LIVE top bar): on Fold the time-of-day line «sương sớm» is cut by the «!» button.
Laws: 9 ✔ · 10 (pinned row never pushed off; figure inside the stage) ✔ · 11 (every in-card redraw path through one showModal pass; scroller-clip test for every kit panel) ✔ · 12 (Fold + iPad proven) ✔ · 4 (KIT_KEEP = kit UI timing like KIT_SCRV, no game number) ✔.
### VERDICT: ★ RV PASS cab4921a. LAND waits (1) the QC-4b line, (2) a restack on LIVE bc4a38e4 (I re-check source delta = cab4921a).

## REVIEW 18 — UNION (B) review/lb1-43-union-now8-l90 6dcbabdd (B-UNION-2; lb1-42 + B-UNION-1 jhcring fix + K-UNION-PERF d5f3c9f1, on LIVE 3ca8c801)
PRIORITY #1 CHECK: reports/b-union-1.md (B-UNION-1 + B-UNION-2) | B-RV-14 HANDOVER (union = hand hunks + act-art-scan + assemble) | Foreman B c7 3 points (pre-checked above) | claims B-RV-17.
KIT CHECK: reuses kitRing §104 picker + #modal .kring-held (DAYQ-RING), kitScene; K-RING-INFO left pane stays a filed KIT REQUEST (jhcring comment); no private part seen in the hand hunks.
Source: FF of 3ca8c801; 1 removed file dev/test/kit-wear-row.js = retired on purpose by RING-ALL (470da408 «kit-wear-row.js retired as in kk-wheel7») ✔. LIVE is now bc4a38e4 → my local merge 6dcbabdd + bc4a38e4: built-only conflicts (index.html / sw.js), rebuilt.
Hand hunks: assemble.py list = LIVE + jhcring.js only; every non-list line identical (script) ✔ · j10.js act-art key data-kactn «Mời vào phe» kept with LIVE's line ✔ (law 9) · K-UNION-PERF (1) / (2) equivalence ✔ (PRE-CHECK above).
| my runs (on local merge with LIVE bc4a38e4) | result |
|---|---|
| hcring-frame-close UNDER LOAD (act-art-scan running beside it) ×2 | run 1 **FAIL (1)**: iPad · rv · F6 picker0 true → closed **false** (the late-.hc race: a card shows while kitRing.cur has no .hc, .hc lands after); run 2 PASS 36/36. UNION-2 also saw 35/36 (iPad staff F6) under load. |
| act-art-scan Fold (branch ACTS.json routed) | 104 buttons · REAL 45 · PH 9 · NONE 25 · OVF 0 — LIVE bc4a38e4 same run: 138 · REAL 57 · PH 23 · NONE 58 (walk coverage differs per run; no button REAL on LIVE and PH/NONE on branch) |
| act-art-scan iPad | 137 · REAL 89 · PH 14 · NONE 34 · OVF 0 — LIVE 108 · REAL 59 · PH 14 · NONE 35; no crash (first try was killed by the container restart, rerun clean) |
### VERDICT: ✗ FAIL → B-UNION-2 (session_01N1tNP3PC11yy3hsVvANRnu), numbered:
1. F6 race is load-sensitive (mine 1 of 2 under load, iPad rv; UNION-2 1 of N, iPad staff): the picker can stay open over a card when .hc lands late — exactly the thin-g week-3 stall the fix is for (co-op, real players on weak devices = «under load»). The close must not depend on a timer window: close on the .hc assignment itself (or re-check on every #modal show until .hc is known), then prove hcring-frame-close ×5 under load (a heavy scan beside it) = 36/36 every run.
2. Restack on LIVE bc4a38e4 (built-only here) and run the union's final perf ×3 interleaved on THAT LIVE (Foreman B point 3; 3ca8c801 is no longer LIVE).
Not faults: hand hunks, assemble, K-UNION-PERF code, act-art (not worse than LIVE on either device), kit-wear-row retirement.

## REVIEW 16 r2 — VEIL-KEEP-TOP review/kit-veil-keep 3cd592f0 (keeper 27; REVIEW 16 FAIL fixes) on LIVE bc4a38e4
PRIORITY #1 CHECK: REVIEW 16 FAIL (1) K2 Fold card never shown, (2) KIT §97 not overwritten | keeper 27 RV READY 00:31Z | claims B-RV-17.
KIT CHECK: reuses kitScreenVeil §97 (scrvDest); no new part. FF of LIVE bc4a38e4; delta jscrv.js 1 line (same rule as reviewed) + veil-keep-top.js + dev/test/lib/pend-open.js (byte-identical to PK-7's in b297c0b5 → no conflict when both land) + KIT.md.
FAIL (2) fixed: KIT §97 (a) rewritten IN PLACE («a place change SEEN by her keeps the veil — a place that changes UNDER a top layer that stays the same |q/|v/|o is not a scene change, no veil») + 97.4 states scrvDest's order ✔ (law 14, OD:L1096 (4)).
| veil-keep-top.js fold,ipadAir (mine, same box) | result |
|---|---|
| branch run 1 / 3 / 4 | PASS ×3: K1 + K3 ✔ both devices; K2 shown='shown', open0.open true, place nvp, veil n 0 — Fold AND iPad every run (clearOpen player taps 11/0/11, 0/14/… ) |
| LIVE bc4a38e4 run 2 (mutant) | FAIL 4 (K1 + K2 red both devices) ✔ |
FAIL (1) fixed: K2 reaches the real «Tuyển chọn» card on Fold 3/3 through lib/pend-open (held = FAIL, no private retry) ✔.
### VERDICT: ★ RV PASS 3cd592f0 (= author sha, FF of LIVE bc4a38e4). Land waits its QC line (QC-4b).
(REVIEW 17 carry ~01:20Z: K-CARD-KEEP restack review/kit-card-keep 7b8b7836 on LIVE bc4a38e4 — source md5 1efb2492 = cab4921a's, FF, 0 removed → RV PASS carries; land waits only the QC-4b line.)

## REVIEW 18 r2 — UNION (B) review/lb1-43-union-now8-l90 ce849552 (B-UNION-2; FAIL fixes + restack on LIVE bc4a38e4)
PRIORITY #1 CHECK: REVIEW 18 FAIL (1) F6 late-.hc race under load, (2) restack + perf on bc4a38e4 | B-UNION-2 message 00:54Z | claims B-RV-17.
Source: FF of LIVE bc4a38e4; delta vs bc4a38e4 = 93 files +1613/−265 = the 6dcbabdd union delta (93 files +1607/−265) + the jhcring fix only. jhcring fix read: hcMark(R,key) at the 3 open sites sets R.hc + WeakMap HCM and runs the frame check AT the mark (a card already up closes the late ring at once); hcIs / hcKey read by hcGuard, #modal observer, hcAfter and the 400 ms tick (the tick no longer self-clears while a marked ring is up) → no timer window ✔ (glue only, no number, no kit part).
| hcring-frame-close UNDER LOAD (act-art-scan Fold→iPad beside it, loadavg 3.7–5.4) | result |
|---|---|
| run 1 / 2 / 3 | PASS / PASS / PASS (36/36 each), armed=false Fold + iPad every run |
(6dcbabdd under the same kind of load: 1 FAIL in 2.)
### VERDICT: ★ RV PASS ce849552. Land waits: (a) B-UNION-2's final perf ×3 interleaved on LIVE bc4a38e4 (alone) — LIVE-shared ceilings rule; (b) keeper OK on the jhcring change (requested via Foreman B); (c) union (A) is NOT part of this (not ready). LB-1 lands only on those two lines.

## HANDOVER (03/12 ~01:50Z; B-RV-17 ROLLS at ctx ~45 % (START ~6 %, roll line 46 %), depth 7) — for B-RV-18 (Foreman B c7 = session_01N1tNP2L8uvGXQ9qNqjQPxz opens it)
LIVE bc4a38e4 (F-LAW2-CURE; before: 3ca8c801, 89c2845f, 3046dde8). Rule: verdicts carry when the sorted-line source delta (excl. built index.html / sw.js) of the restack on the new LIVE = the reviewed sha's on its base; FF of LIVE; 0 removed files.
DONE (verdicts):
- REVIEW 12 K-PDLG-PIC r3 b297c0b5 ★ PASS (LB-1 lb1-54 18133af0 on 3ca8c801 = same source). Land waits Foreman B c7 perf ruling = B-QC-2b ×3 on LIVE (any FAIL → NO-OP A/B by PK-7).
- REVIEW 14 card r11 ec31c2c2 ★ RV PASS (QC-4b PASS; kit-std 0); «r11 Việc nhờ iPad OK» line sent; keeper restack d972805e on 3ca8c801 = same source. Land waits sếp re-LOOK of r10/r11 videos (OD 2977).
- REVIEW 15 K-PIC-LADDER 219bfe21 + K-END-FIT r5 3130200b ★ PASS, land TOGETHER (LB-1 lb1-55 1d988f7e on 3ca8c801 = same source). lb1-54 / lb1-55 overlap in jpdlg.js, KIT.md, pend-open.js (pend-open identical) → second to land needs a restack.
- REVIEW 16 r2 kit-veil-keep 3cd592f0 ★ RV PASS (FF bc4a38e4); land waits QC-4b line.
- REVIEW 17 K-CARD-KEEP cab4921a ★ RV PASS; restack 7b8b7836 on bc4a38e4 = same source; land waits QC-4b line.
- REVIEW 18 r2 union (B) ce849552 ★ RV PASS (on bc4a38e4); land waits UNION-2 final perf ×3 on bc4a38e4 + keeper OK. Union (A) review/lb1-43-union-l90 NOT ready (thin-g stall, UNION-2).
- lb1-53 (lb1-48 = mg-guide + newlife-4b + K-END-REVEAL, RV-16 verdicts) carried on 3ca8c801.
OPEN (successor):
(a) KPPB r6 review/kit-act-art-kppb-6 d836acab pushed (not RV READY yet) — review when keeper 27 / QC send it; RV-14 REVIEW 2 FAIL point (iPad footer odds chip cut; GO-LIVE +2 ACTS.json keys) must be checked.
(b) Carry checks for every LB-1 restack onto bc4a38e4 (lb1-5x) and any later LIVE.
(c) Union (A) when UNION-2 sends RV READY: hand hunks (W8 jsgame/jbalpr, coop guard, assemble keeps W8's 3 non-list lines) + act-art-scan Fold+iPad (ACTS_JSON = branch manifest) + hcring-frame-close under load + coop W8 tests.
SETUP (this container; a new one recreates): worktrees /home/user/wt/{ho (handover), live (LIVE bc4a38e4, built; act-art-scan.js copied in, untracked), un (union B ce849552), ck (card-keep cab4921a), vk (veil-keep 3cd592f0), pd, pl, r11}; scratch /home/user/wt/out. HANDOVER PUSH: /home/user/wt/out/hopush.sh (rebase; keeps both sides of FOREMAN_B_STATUS / report conflicts; stops on others) — change the report name to b-rv-18.md. 3-hook A/B script: /home/user/wt/out/hooksab.sh <branchWT> <liveWT> <out>.
LESSONS: (a) dev/index.html is a build artifact (assemble.py) — build before hooks (50-coop-one-world greps it); QC_URL = ROOT index.html (kboot sets __ctmBuilt); (b) `echo "rc=$?"` after `$(…)` reads the substitution's code — save rc first; (c) a fetch of a deep union branch can take > 2 min — run it without timeout under flock, or `git fetch origin refs/heads/<b>` then update-ref from FETCH_HEAD; (d) the old push loop pushed origin's tip after a failed rebase — use hopush.sh; (e) load-sensitive races (F6) only show with a heavy scan beside the test — run such gates under load.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.)
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
