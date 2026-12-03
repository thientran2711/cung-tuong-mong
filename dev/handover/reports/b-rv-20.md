# B-RV-20 — Foreman B reviewer (opus), successor of B-RV-19
PRIORITY #1 CHECK: seat continues RV-19 queue (HANDOVER end of b-rv-19.md) | FOREMAN_B_STATUS ~17:13Z | no other B reviewer running.
UP 03/12 (container clock) — depth 2 — START_CTX ~6 % → roll line 46 %, ceiling 60 %. LIVE c1d9d1bd.
Queue: (a) kit-size-guard r3 (KEEPER 29) → (b) K-TB-FIT r2 (PK-9) → (c) union A / 82 (UNION-3) → (d) stale-harness → (e) kit-audit1-xl a9dd5641 carry (LB-1); coop-queued-paint when RV READY; unit 80 waits PK-9.

## REVIEW 1 — unit 82 r8 review/lb1-82-r8 bda0803b (B-UNION-3; = lb1-102 888c9b94 on LIVE c1d9d1bd + c6485b61 + 510089ac + bda0803b)
PRIORITY #1 CHECK: Foreman B 17:18Z order + UNION-3 RV READY | reports/b-union-1.md «B-UNION-3 r8» | KEEPER 28 SIZE FAIL row (b-kit-rows.md) | OD L2835/L2840 (WHEEL CAP) | unit 82 body = lb1-82 b2f68fee LAND READY (QC-5, Foreman B 09:50Z) | claims B-UNION-3.
KIT CHECK: reuses §102.7b faces row (.faces.kstg-spk), kitNameRank tag, j39 porOf, kitRingItem + kitWheelMax / BAL.kring.maxWheel (KIT_CHECKLIST.md). kit-std-scan (full, Fold + iPad): 82 = X01 1 (see T1: a LIVE fault reached by this life), all other rules 0; LIVE = PASS (that card not reached).
CARRY (body): FF of LIVE ✔ · lb1-102 per-file sorted +/- delta md5 over c1d9d1bd == b2f68fee over 052e8a4f for every non-built file ✔ (0 differ, 0 extra files) · removed only dev/test/kit-wear-row.js (same in b2f68fee, intended) ✔ · files shared with the LIVE move (j10 j3 jamove jopic) → scans run on this build ✔ · build_site.sh rebuild = committed index.html except the build line; sw.js identical ✔.
DELTA read: 510089ac — HER face object (w0===S / __kp===S / w ["me"]) → pr=S → no speaker row (one check for all 83 who:pMe() sites, law 11) ✔. bda0803b — nameless/title-only speaker row shows a PORTRAIT: .who own non-fig picture, else porOf(person), else fig-→por- twin of the frame figure (src attr is always the 900 file; jfighd keeps src, only srcset gets hd) ✔. c6485b61 — kit-ring-all B wants min(bag, kitWheelMax()), KIT.md §104 line overwritten in place (law 14) ✔.
Runs (my box, worktree root over http):
| check | result |
|---|---|
| kit-ring-all | PASS — A 10/24/40/120 all tiles both devices; bag sample Fold 7/7 · iPad 12/12 (cap from BAL); errs 0 |
| hcring-frame-close | PASS 36/36 (Fold + iPad × court/rv/staff × F1–F6) — run via http.server: the test's own node server boot timed out ×2 on this box (harness, T2) |
| kk89b-wheel7 | PASS, 0 page errors |
| one-core-guard | PASS (inline 2328 = baseline, fails 0) |
| end-fit-scan (lb1-103 copy) iPad | 62 frames · scrolls 1 = PEND:pmLad 457/367 (LIVE baseline) · shrunk 0 · **PEND:ttw gone** (no speaker row) |
| end-fit-scan Fold | 64 frames · scrolls 0 · shrunk 0 |
| speaker faces row probe (same runs) | 48 rows (24 Fold + 24 iPad: ch1 ch2 trungcuu dongchi j7c ksp night2 giu prep cmBrawl/Land/Sec kc2Sel nfsum pmPick ctnsum + SRV ×8) — every src = por-*, loaded, 39–41 px; 0 fig-* |
LOOK (DSF 1, looked): Fold ksp — «Hoàng thượng» face portrait + name tag in the story box, text + 3 tier cards unscrolled ✔; iPad ch1 — «Thái hậu» face portrait + tag ✔. A face, not a body.
(c) RULING CHECK (Foreman B asked): OD 29/11 ~20:12Z/~20:13Z verbatim «12 người hay 7 người thì nó phụ thuộc vào cái iPad hay là cái điện thoại màn hình dọc» → BAL.kring.maxWheel {kv1 7, kv2 12}, over the cap = grid / list. Fold itarget 11 / plantsv 9–10 → list IS the owner's rule, not a fault ✔. The guard's Fold ring floor 51 was frozen on a LIVE without the cap → the floor is the keeper's (KEEPER 29) to lower; the cap itself changes only with the owner (law 16).
Laws: 1 n/a · 2/3 n/a (no choice changed) · 4 ✔ (cap read from BAL; no typed number) · 6c ✔ (sample shows N, Tư trang grid holds every piece) · 9 ✔ kit parts only · 11 ✔ (whole speaker family; one HER check) · 12 ✔ both devices · 14 ✔ KIT.md in place · 16 ✔ cap untouched.
TICKETS (not blocking 82):
- T1 (LIVE fault, kit keeper): a Tốn TIME RANGE is painted red — j19 KNEU only knows «\d+ khắc», so kaRows gives «1 đến 2 khắc» class r (kit X01: time = dark ink). Proved on LIVE c1d9d1bd and 82 alike: kaBody(kaRows(kaModelStr('tốn: 1 đến 2 khắc, Đức 0 đến 1 · …'))) → <span class="ef r">1 đến 2 khắc</span>. Seen on 82 in «Làm nhục · vừa» (Hoàng hậu, Giao thiệp, disabled). Family = every tier door with a khắc range.
- T2 (harness): hcring-frame-close's own createReadStream server (no content-type) → kit-ring-boot waitForFunction 240 s timeout ×2 here; the same test against python http.server PASS. Point it at QC_URL / a typed server.
- T3 (nit): fig-→por- twin has no fallback when no por- exists (img/fig-eunuch-ndp-tray.webp, a tray prop) → a broken face if a prop is ever the frame figure with a tag.
- Still owed (not mine): KEEPER 29 SIZE re-sign on bda0803b (+ Fold ring floor), K-SPK-FACE-FIT (kc2Sel 164/126 on 81+82), (b) L/XL growth = MAIN.
No CDN shots uploaded (scratch only, deleted).
### VERDICT: ★ RV PASS bda0803b (unit 82 r8). FF of LIVE c1d9d1bd. Land needs KEEPER 29 SIZE OK + CDN img/ACTS.json 7 keys (go-live note).

## CARRY CHECK 1 (~18:25Z) — lb1-cpn-a98 0fa8136dcd6 (= lb1-cpn 7c0dd6fbfc7 [CARRY PASS RV-19 CC5] restacked by LB-1 on LIVE a98f9b96, player-byte move)
PRIORITY #1 CHECK: Foreman B 18:17Z order | RV-19 CARRY CHECK 5 (b-rv-19.md) | claims LB-1.
FF of a98f9b96 ✔ · same 5 source files (merge.js, merge.test.mjs, jcoophl.js, jcoopthinc.js, coop-court-gen.js) + built; per-file sorted +/- delta md5 identical to 7c0dd6fb over c1d9d1bd (be07165972 / bf3da15ac0 / a5f5bfb244 / 7dcda98fc1 / 3e81243719) ✔ · removed 0 ✔ · no source file shared with the LIVE move c1d9d1bd→a98f9b96 (only index.html / sw.js) ✔ · build_site.sh = committed except the build line ✔.
On the build: coop-court-gen 7/7 · worker tests chat / merge / seat / stale / thin / vault 48 / ws all OK · coop-one-world seeds 1–3 PASS.
Perf: player bytes moved with LIVE → no perf carry; perf is the lander's line (QC) on a98f9b96. Land step unchanged: Worker auto-deploy (coop-worker.yml watch).
### VERDICT: ★ CARRY PASS lb1-cpn-a98 0fa8136dcd6.

## CARRY CHECK 2–4 (~19:00Z) — restacks on LIVE a98f9b96 (player-byte move from c1d9d1bd); tool /home/user/wt/rv20out/carry.sh (FF · same file set · per-file sorted +/- delta md5 · removed · files shared with the LIVE move)
| restack | from (reviewed) | FF | file set | delta md5 | removed | shared with LIVE move |
|---|---|---|---|---|---|---|
| lb1-105-a98 2f8b9145fc4 (unit 85) | lb1-105 dc42a23dfff (CC RV-19) | ✔ | same 15 | 0 differ | 0 | none |
| lb1-100-a98 83fabe82197 (unit 84) | lb1-100 371c010c9a6 (CC6 RV-19) | ✔ | same 6 | 0 differ | 0 | none |
| lb1-104-a98 d934c8d75a8 (unit 83) | lb1-104 8d806d7a750 (CC7 RV-19) | ✔ | same 29 | 0 differ | 0 | none |
No source file shared → the unit's code meets the same LIVE code it was reviewed on, apart from the moved files it does not touch. Perf: no carry across the player-byte move (lander's line on a98f9b96).
### VERDICT: ★ CARRY PASS lb1-105-a98 2f8b9145fc4 · ★ CARRY PASS lb1-100-a98 83fabe82197 · ★ CARRY PASS lb1-104-a98 d934c8d75a8.
Pending: lb1-82r8-a98 99295cb2ff0 (same 98 files, 0 differ, removed kit-wear-row.js as before; SHARES j3.js + jpet.js with the LIVE move → unit scans on the build next) · cqp-a98 6af3f027c6d (clean, e2e A/B running) · guard r3 0e634f32 / r3-a98 fae320fe818 (same delta + rebuilt index/sw).

## CARRY CHECK 5 + KIT REVIEW (~20:10Z) — unit 82 on LIVE a98f9b96: lb1-82r9-a98 5a047c5c295 = lb1-82r8-a98 99295cb2ff0 (restack of bda0803b, my REVIEW 1 PASS) + K-SPK-FACE-FIT bc8b6f76 (KEEPER 29, = b2b4168e)
PRIORITY #1 CHECK: Foreman B 19:22Z order | REVIEW 1 above | KEEPER 29 KIT READY (reports/b-kit-rows.md) | KIT_REQUESTS K-SPK-FACE-FIT (UNION-3) | claims KEEPER 29 / LB-1.
KIT CHECK: reuses §102.7b faces row (.faces.kstg-spk) — the change is ONE kit rule in the kit file jkstage.js (every stage box), KIT.md §102.7b line + KIT_REQUESTS closed in place.
CARRY r8-a98: FF ✔ · same 98 files, 0 delta differ vs bda0803b over c1d9d1bd ✔ · removed only kit-wear-row.js (as before) ✔ · SHARES j3.js + jpet.js with the LIVE move: different hunks (LIVE: affTxt wording / pet use text; 82: other lines) ✔ → unit scans on the build.
r9 delta over r8-a98 = jkstage.js +1 CSS rule (kpmain flow-root, speaker faces row float:left, max-width 40 %) + KIT.md + KIT_REQUESTS.md + built ✔.
Runs on r9-a98 (my box, http.server):
| check | result |
|---|---|
| kit-ring-all | PASS (Fold 7 / iPad 12) |
| kk89b-wheel7 | PASS |
| one-core-guard | PASS |
| hcring-frame-close | run 1 FAIL 1, run 2 FAIL 1 = iPad court F1 taps 0/2 «→null» (picker closed ✔); the same F5/F1 tap-miss UNION-3 saw on bda0803b and on union (A) under load → harness ticket T2 (read timing / late-drawn card), not this delta (CSS on .kpmain only) |
| end-fit iPad | r9: 5 / 1 / 5 scrolls; r8-a98: 1 / 1 (interleaved, same box) — the extra rows are ALWAYS night2 / prep / SRV:ksp / SRV:night2 at 130/127–133/127 (3–6 px), the known LIVE-intermittent family (QC-5 LIVE iPad runs showed ksp / night2 too); pmLad 457/367 = LIVE baseline |
| end-fit Fold | 1 scroll (pmLad 639/548, LIVE baseline) |
| kc2Sel (the request) | iPad kpmain 93/93, Fold 93/93 — no scroll (was 164/126) ✔ |
LOOK (DSF 1, looked): iPad kc2Sel — «Hoàng thượng» portrait + tag at the left, the two story lines beside it, box unscrolled ✔; Fold night2 — face + tag left, story + aside flow beside / under, 130/130 ✔.
Laws: 9 ✔ one kit rule · 10 ✔ face at its standard size, no private size · 11 ✔ every stage box · 12 ✔ both devices.
TICKET T4 (kit keeper, not blocking): iPad speech box 3–6 px over on night2 / prep / ksp (130/127) in 2 of 3 r9 runs vs 0 of 2 r8-a98 runs — the family pre-dates 82 on LIVE, but the float can add the face block's height when the story is shorter than face + tag; check `.kpmain` min line box vs face height (clear the float only when the face is taller than the text).
### VERDICT: ★ CARRY PASS lb1-82r9-a98 5a047c5c295 incl. ★ KIT PASS K-SPK-FACE-FIT (T4 ticket). Land: KEEPER 29 SIZE OK on r9-a98 + CDN ACTS 7 keys.

## REVIEW 2 (~20:40Z) — coop-queued-paint: review/coop-queued-paint-c1d f28287fc (on c1d9d1bd) → restack cqp-a98 6af3f027c6d (on LIVE a98f9b96) (B-COOP-N14-5)
PRIORITY #1 CHECK: Foreman B order 18:18Z + N14-5 RV READY | reports/b-coop-n14.md «SEAT 5» (its own PRIORITY #1 line ✔) | LIVE has no qPaint / ptTick paint door (git grep) | claims B-COOP-N14-5.
KIT CHECK: n/a (no UI part; showModal = the existing card door).
CARRY c1d→a98: FF ✔ · same 6 files · 0 delta differ · removed 0 · no source shared with the LIVE move ✔.
READ: a3596d6d — jptime ptTick wrapper: a tick that grew Q while #modal is hidden calls showModal (its own gates — jdayq hold, night choice, scene — still decide). f28287fc — jcoopworld qPaint() from tryEnd while the co-op wait (pend / pendBuoi / wantB) holds on a non-empty Q: #modal hidden, no kscn scene, no kitDialogOpen → showModal, once per top card per BAL.coopTm.qPaintMs (jbal2, law 4); the existing 2.5 s held-end beat re-runs tryEnd. The throttle times only a REPAINT, never world state (standing rule: co-op world never depends on wall clock ✔). Family (law 11): every after-step queueing door goes through ptTick; every co-op wait goes through qPaint (test check 4/6).
Runs (my box; e2e uses the deployed Worker, client-only change):
| check | branch | LIVE |
|---|---|---|
| queued-paint.js | 9/9 PASS (c1d) | c1d9d1bd RED (coopQPaint missing; non-vacuous) |
| coop-one-world seeds 3 / 7 | PASS / PASS (c1d) | — |
| coop-e2e | c1d ×2: 142/143 (both «after rejoin: the same world on both seats», coop-host-lag family; N14-5's own 5 runs never showed it); a98 ×2: run 1 stalled at the join step (40 min timeout, no FAIL row), run 2 **143/143** | a98f9b96 ×1: 142/143 — «week after rebirth advances» = THE hang this fixes (B: endHold Q3→Q1, q0 «Việc chủ sai»; A waiting) |
| q-softlock (solo, a98) | PASS (Fold + iPad, one real tap each, 0 page errors) | — |
Laws: 4 ✔ (qPaintMs in BAL) · 6 ✔ (a real card is never lost in Q: both seats move on) · 11 ✔ (whole door family) · 3 n/a.
TICKET T5 (co-op, not blocking): «after rejoin: the same world on both seats» FAIL 2 of 4 branch runs on my box (c1d build, deployed Worker); not seen in N14-5's 5 local-Worker runs nor in the a98 143/143 run; LIVE not sampled enough here → one LIVE a98 ×3 sample on the deployed Worker by the co-op seat (rejoin path, coop-host-lag family).
### VERDICT: ★ RV PASS f28287fc · ★ CARRY PASS cqp-a98 6af3f027c6d (FF of LIVE a98f9b96).

## REVIEW 7 (~22:00Z) — kit-size-guard r3: review/kit-size-guard-r2 9f16ddc4 (KEEPER 29; = r3 0e634f32 + 986f5785 waiver listed once + merge of LIVE a98f9b96; test-only, FF of LIVE a98f9b96)
PRIORITY #1 CHECK: KEEPER 29 GUARD READY r3 18:48Z + restack note 19:20Z | RV-19 REVIEW 6 FAIL (5 points, b-rv-19.md) | reports/b-kit-rows.md «KEEPER 29 — GUARD READY r3» | claims KEEPER 29.
KIT CHECK: n/a (test-only). Same delta as LB-1's kit-size-guard-r3-a98 fae320fe818 except the 986f5785 one-line waiver listing (kit-size-guard.js +1/-1) + built lines.
Runs (my box, guard tree root over http, ALONE — no other browser job; player bytes = LIVE a98f9b96; baseline = the kit's copy):
| run | rc | result | figures |
|---|---|---|---|
| LIVE seed 7 a | 0 | PASS | 287 |
| LIVE seed 7 b | 0 | PASS | 278 |
| LIVE seed 7 c | 0 | PASS | 287 |
| LIVE seed 11 | 0 | PASS | 290 |
| LIVE seed 23 | 0 | PASS | 289 |
| M1 size frames 150 px | 1 | RED: 27 off size + 1 typed | 284 |
| M2 stage / focus / ring 150 px | 1 | RED: 240 off size | 294 |
| Mring | 1 | RED: 235 off size | 296 |
Every driver rc 0 on every run (kit-conform 98–173 s, focus 13–19 s, anchor 24–40 s); no rerun needed, no DRIVER ERROR.
REVIEW 6 points: (1) driver hiccup → rerun ≤ 2, still short = DRIVER ERROR exit 3 (hook 97 says «rerun», non-zero = never a PASS) ✔ (no hiccup on my 5 LIVE runs; the r2 L1/L2 veil + null were the scene layer, scenes now off in every driver context) · (2) kitStage two scales read on the drawn picture box (one box for every person) ✔, 2 other seeds PASS ✔; the 13–24 px body spread inside one box is LISTED (art line + T-SZ-3 for MAIN), M2 RED proves a box change is caught · (3) floors: anchors open night1 / shop / vnight / tsgiftpick / thbirthday / cmTt / cmTd / evpick on both devices every run; coverage on all 5 runs ≥ floor: kitStage 8–14 / 3, size frame 14 / 4, focus 1 / 1, ring 115–118 / 47–51 ✔ · (4) hook 97 reads $KIT/dev/test/kit-size-baseline.json only; a branch copy that differs is printed as NOTE and ignored ✔ · (5) tickets T-SZ-1..4 to MAIN (owner-visible faults stay frozen until fixed).
CORRECTION to the READY note (not a fault): «event stage stays 0 … any figure there is RED» is not what runs — ANCHOR:shop measures one event-stage (.kesdlg) figure 384.1 px on both devices every run, judged «FAIL no KIT_SIZE tier (LIVE baseline)» = frozen in the ±6 % band, so a figure there passes while it stays in that band. Keeper: either list it on the T-SZ ticket (a figure in an event stage on LIVE) or say the rule as it runs.
Laws: 4 ✔ (sizes read from KIT_SIZE, no typed number) · 9/10 ✔ (guard enforces one kit size per tier, OD L2985) · 11 ✔ (every frame kind) · 12 ✔ both devices · 16 ✔ (wheel cap waived, not changed).
### VERDICT: ★ RV PASS 9f16ddc4 (kit-size-guard r3; FF of LIVE a98f9b96). fae320fe818 = same guard minus the 1-line waiver listing → land 9f16ddc4.

## REVIEW 8 (~21:00Z) — K-TB-FIT r2 review/kit-topbar-fit-r2 b4887e63 (B-KIT-PK-9; RV-15 REVIEW 9 FAIL item 1 + Foreman B T6; FF of LIVE a98f9b96)
PRIORITY #1 CHECK: PK-9 RV READY 20:27Z | RV-15 REVIEW 9 (b-rv-15.md) | reports/b-kit-pk.md SEAT 9 | claims B-KIT-PK-9.
KIT CHECK: reuses the kit «!» notice box (jnotice kntbox, §42), KIT_SIZE.edge gap, chip §42.2 (b) keep list (kitToastKeepRects). Kit file only (jnotice.js) + KIT.md line + test.
READ: hudRects(drawn) counts every DRAWN thing of header.hud — words, pictures (seal / portrait / icons), framed boxes (border / fill / picture: chips, ☰, framed rows); a frameless holder (the «me» button) by its parts ✔. Gap = KIT_SIZE.edge (law 4/10) ✔. No free spot → the box hangs just under the bar at the right, over nothing kept; seal only last resort; re-scanned each paint ✔. One MutationObserver on the bar (childList / text / class·style·hidden), own moves ignored, coalesced to one rAF; fonts loadingdone repaint ✔.
Runs (topbar-box-gap.js r2, Fold 755x1000 + iPad 1180x820 + Fold cover 412x1058, font held + landed, 88 cases each):
| build | result |
---|---|
| branch b4887e63 | PASS — min gap 12 / 12.1 / 12.9 / 12.5 / 12.5 px, under the gap 0, no box 0 |
| LIVE a98f9b96 | FAIL 362 — e.g. iPad «hoa đào bay» 3.7 px to «Buổi sáng», cover «gió lớn» 6.7 px to #kstrow (non-vacuous) |
LOOK (DSF 1, looked; life opened the player way): Fold 755 — «!» right of «sương sớm», clear of the seal ✔; iPad 1180 — «!» left of «Buổi sáng», clear ✔; Fold cover 412 — «!» on the right under the seal, clear of seal and words ✔.
Laws: 4 ✔ (gap from KIT_SIZE) · 9 ✔ kit part · 10 ✔ «whole but never touching» · 11 ✔ every element of the bar · 12 ✔ both devices + cover.
TICKETS (not this unit): T6 Fold cover 412: the «Kiếp thứ nhất» chip runs under the «TRẦN NỮ» seal and «100/100» Sức touches the right edge (bar layout, not the box; check LIVE) → kit keeper. T7 perf note: the bar observer repaints the box on every class/style change of header.hud (coalesced per frame); watch the quickcheck day longTasks on landing.
### VERDICT: ★ RV PASS b4887e63 (K-TB-FIT r2; FF of LIVE a98f9b96).

## REVIEW 9 + CARRY 6 (~21:25Z) — unit 80 K-CARD-KEEP: lb1-101-a98 8c56ee492d7 = lb1-101 b861436b (LB-1, on c1d9d1bd) + PK-9 KIT_KEEP→BAL ed85809f, on LIVE a98f9b96
PRIORITY #1 CHECK: Foreman B 20:30Z order + PK-9 RV READY | QC-5 FAULT 1 (one-core-guard G6b: jk4 KIT_KEEP outside BAL, FOREMAN_B_STATUS 12/03) | claims B-KIT-PK-9 / LB-1.
KIT CHECK: reuses KIT §56.19b keep (KIT_KEEP); no look change.
CARRY: FF of a98 ✔ · same 5 source files · j3.js / j79.js / card-pick-keep.js delta md5 = lb1-101 over c1d9d1bd ✔ · jk4.js + KIT.md differ ONLY by the PK-9 delta (KIT_KEEP literal → Object.assign(BAL.tbl,{KIT_KEEP}) + const alias, same values; KIT.md line) ✔ · removed 0 · j3.js shared with the LIVE move (different hunk: LIVE affTxt wording) ✔.
READ ed85809f: one object, same values, BAL loads before jk4 (assemble order jbal → jbal2 → … jk4) ✔; runtime KIT_KEEP === BAL.tbl.KIT_KEEP {ms 3000, again [0,120,360,700], sel 5} ✔ (law 4 one core).
Runs on the build: one-core-guard PASS (was the QC-5 FAULT 1 on lb1-89) · card-pick-keep PASS (R0–R4 + control C1, Fold + iPad).
### VERDICT: ★ RV PASS ed85809f (KIT_KEEP→BAL) · ★ CARRY PASS lb1-101-a98 8c56ee492d7 (unit 80; perf = lander's line on a98).

## HANDOVER (03/12 ~21:30Z) — B-RV-20 ROLLS at ctx ~40 % (START ~6 %, roll line 46 %; Foreman B ordered the handover). Reviewer: Foreman B opens B-RV-21.
LIVE a98f9b96 (D bundle 17 on F bundle 7; player-byte move from c1d9d1bd). Carry rule: FF of LIVE · same file set · per-file sorted +/- delta md5 == the reviewed unit's over its base · removed · files shared with the LIVE move → run the unit's own scans on the new build; no perf carry across a player-byte move (lander's line). Tool: /home/user/wt/rv20out/carry.sh <oldbase> <old> <new> (copy it; the container may be gone).
DONE this seat (verdicts above):
- ★ RV PASS: unit 82 r8 bda0803b (REVIEW 1) · coop-queued-paint f28287fc (REVIEW 2) · kit-size-guard r3 9f16ddc4 (REVIEW 7) · K-TB-FIT r2 b4887e63 (REVIEW 8) · KIT_KEEP→BAL ed85809f (REVIEW 9) · ★ KIT PASS K-SPK-FACE-FIT (in CC5).
- ★ CARRY PASS on a98: lb1-cpn-a98 0fa8136dcd6 · lb1-105-a98 2f8b9145fc4 · lb1-100-a98 83fabe82197 · lb1-104-a98 d934c8d75a8 · lb1-82r9-a98 5a047c5c295 · cqp-a98 6af3f027c6d · lb1-101-a98 8c56ee492d7.
- CARRY CONSISTENT (git only, NOT a pass): lb1-43-union-a-r8-a98 f64fd7742d9 (238 files, 0 differ vs 5035e84d; shares j2 j3 j76 jaudit jky jpet with the LIVE move).
OPEN for B-RV-21 (in order unless Foreman B says otherwise):
(a) union (A) FULL RV on the a98 build (f64fd7742d9 or its successor) when B-UNION-4 (session_01N1tNP5eXJCZSwpt7Jg5omk) sends RV READY (it owns perf + G2/G3). It has NEVER been RV PASSed: full review (kit-std-scan, coop-e2e A/B, one-world, hcring with a real http server, laws 1/2/6). 6 source files shared with the LIVE move.
(b) kit-audit1-xl a9dd5641 carry: NOT restacked yet (still on its old base) → wait for LB-1's restack on LIVE + its SIZE OK (jksize.js overlaps train-3's KIT_SIZE union → 3-way per file).
(c) stale-harness rework (REVIEW 2 items in b-rv-18.md: ONE lib = dev/test/lib/pend-open.js, player-way clear, S-portrait red): no RV READY received; review/test-stale-harness 3af4dd5e is the old head.
TICKETS raised (owners):
- T1 kit keeper (LIVE fault): a Tốn time RANGE «1 đến 2 khắc» paints red (j19 KNEU only knows «\d+ khắc»; kaBody(kaRows(...)) on LIVE). Family = every tier door with a khắc range.
- T2 harness: hcring-frame-close's own createReadStream server → kit-ring-boot 240 s timeout on a quiet box; with python http.server PASS; under load F1/F5 taps «→null» (UNION-3 saw it on 82 and union A) — read timing vs late-drawn card.
- T3 nit (82): fig-→por- twin has no fallback for a fig without por- (img/fig-eunuch-ndp-tray.webp).
- T4 kit keeper (82r9): iPad night2 / prep / ksp speech box 3–6 px over in 2 of 3 r9 runs vs 0 of 2 r8-a98 (LIVE-intermittent family; the float face can add height when the story is shorter).
- T5 co-op seat: «after rejoin: the same world on both seats» FAIL 2 of 4 coop-queued-paint runs on the c1d build (deployed Worker) — sample LIVE a98 ×3.
- T6 kit keeper: Fold cover 412x1058 «Kiếp thứ nhất» chip under the «TRẦN NỮ» seal, «100/100» Sức at the right edge (bar layout).
- T7 lander: K-TB-FIT's bar observer repaints on every class/style change of header.hud — watch quickcheck day longTasks.
- KEEPER 29 note: event stage is not «0 / any figure RED» — ANCHOR:shop's event-stage figure 384 px is frozen in the LIVE band; list it on T-SZ.
LESSONS: (1) never `git fetch` bare inside a worktree (it fetched everything; killed) — always `flock … fetch --depth=30 origin <ref>:<ref>`. (2) end-fit-scan.js + lib/pend-open.js live only in unit-81 branches: copy from review/lb1-103 into the tree under test (untracked), delete after. (3) coop-e2e writes only result.txt + shots: save its stdout (`> e2e.log`) — a stalled run (join step) leaves no FAIL row; rerun. (4) guard: one run ≈ 10–13 min, run ALONE; 8 runs ≈ 100 min in one background chain. (5) kit-std-scan person scene depends on the life the earlier scenes built: a new X01 can be a LIVE fault reached by a new life — prove with the formatter on both builds.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.)
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
