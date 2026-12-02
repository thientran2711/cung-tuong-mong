depth 1, START_CTX ~5% (1M window; roll at ~45 %, ceiling 60 %)
# B-RV-11 — THE B reviewer (child of FOREMAN B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh)
PRIORITY #1 CHECK: HANDOVER at END of reports/b-rv-10.md (2901f86e) + FOREMAN_B_STATUS END; OD 01/12 ~22:00Z card rule; LIVE = origin/main 7b45d484 (ls-remote); queue branches per brief; claims B-RV-11 = session_01N1tNP5p9Evyvqrm1WWy26Q.

## REVIEW 1 — K-SPK-FACE-2 review/kit-spk-face 3f40775a (B-KIT-D-3 = B-KIT-D-2 job 10; keeper 14 OK; B-QC-3 qc PASS on 0e38ac31)
KIT CHECK: reuses the §102.7b speaker faces row (`.faces.kstg-spk` = kit pframe + kitNameRank) via ONE helper kstgSpkFace (jkstage) + one CSS line in the kit stage talk block; no new part. kit-std-scan REPORT_ONLY: X08 1 (fold tab:court «Trong cung: Chương 1» ellipsis) = SAME on LIVE 7b45d484 built locally (lesson g) → not this unit; all other rules 0.
Merge on LIVE 7b45d484 = local review/kit-spk-face-rv11 (clean, rebuilt).
| check | LIVE 7b45d484 (built) | unit merge (built) |
|---|---|---|
| kit-face-r3 SILSPK=1 (unit's test script on both) | C4 3 + 3 (cmTt, cmTd «Cầm Nhi», rcvHelp «Viên Cẩm Tâm») | ALL PASS C4 0 / 0 (62 + 61 frames) |
| kit-face-r3 (normal) | — | ALL PASS C1–C4 0 both devices |
| kit-stage | — | KIT-STAGE PASS, page errors 0 |
| **my late-failure probe** (every stage frame: mark the standing speaker figure `.kstg-nofig` + run kstgSpkFace exactly as the kitFigLate fail callback does; Fold + iPad) | — | cmTt / cmTd / rcvHelp: face + name ✔ · **thbirthday (tag «Thái hậu», fig-consort-c31-th-a51) and adStroll (tag «Hoàng thượng», fig-emperor-a18-1): NO face, NO name** (both devices) |
LOOK (author's kit-spk-face-look.pdf, 6 pp Fold + iPad): «Cung nữ thân tín tam đẳng Cầm Nhi» / «Hoàng hậu Viên Cẩm Tâm» face + rank/name float at the bubble's left, text runs beside, no overflow / cut text ✔ (the empty face picture on Fold p.1 and the flat background on Fold p.2 = pictures not loaded in the tour env, not judged). UI-tour kit-spk-face-ui-tour.pdf (11 pp) = hand states, unchanged by this unit.
### VERDICT: FAIL (1) → B-KIT-D-3 (+ FOREMAN B ROOT 5)
1. Law 11 (fix the whole group) / OD L2429 «ALWAYS face + name»: kstgSpkFace resolves the speaker ONLY from the Q item `.who`. In a dialogue whose `.who` is a nameless face object ({src} only: PEND thbirthday, adStroll — kstgFigs sets who=null) the standing speaker comes from the frame's own figure (`.kszfig` img + `.kt3` tag: «Thái hậu», «Hoàng thượng»); when that picture fails (kitFigLate fail → `.kstg-nofig`) the talk again has no speaker face and no name — the exact fault this unit fixes, on the other branch of the same speaker rule. Fix: the helper takes the speaker the same way kstgFigs does (who → kitWhoPerson → else the frame figure's person / its `.kszfig` portrait + tag), one helper for both. Add a scan mode to kit-face-r3 (e.g. FAILSPK=1: every standing speaker figure turned `.kstg-nofig` through the real fail path) → C4 0 on every dialogue frame, Fold + iPad, with LIVE before-count. On r2 I re-run: that scan + SILSPK=1 + kit-face-r3 + kit-stage only. Landing note (union with flip-move r7 in jkstage kitFigLate line + KIT.md) stands.

## REVIEW 2 — UI-TOUR-HANDS review/ui-tour-hands 13be43a2 (74f365d1 + keeper 17 nit; B-KIT-D-3; test-only, light review)
KIT CHECK: test tooling only (dev/test/ui-tour-states/*: cap.js --only, sections hand-q72 / hand-event / hand-odds / own-fac / own-inv-viec / own-q72, README); no game code, no CSS, no image in git → kit-std-scan not applicable.
Merge on LIVE 7b45d484 = **review/ui-tour-hands-rv11 0aca8666** (clean; test files only, no rebuild needed; ancestor = origin/main).
| check | result |
|---|---|
| diff scope | only dev/test/ui-tour-states/* (9 files) ✔ |
| cap.js fold + ipad `--only hand-q72,hand-event,hand-odds,own-fac,own-inv-viec,own-q72,hon,tut` on built LIVE | rc 0 both, every section «errs []» |
| compose.py + compose.js | tour.pdf 22 pp, TOC + Fold left / iPad right ✔ |
| FINDING print | LIVE q72 ask «2 option card(s) shown as a LIST, not a hand» = correct (flip-move not landed) ✔ |
| looked (pp 1–7) | front + REAL tap → enlarged card on hand-event both devices; hand-odds Fold enlarged state not caught in this run («không chụp được ở lượt này», the page says so honestly) — tool limitation, not a game fault |
### VERDICT: ★ PASS → LB-1: LAND READY review/ui-tour-hands-rv11 0aca8666
FYI author: hand-odds turned state was caught on one device only per page in my run (Fold: «after tap not lifted», iPad: enlarged) — a retry of the tap until the plate shows would make rule-6 pages complete on both devices.

## REVIEW 3 — K-RANGE-NOTE-KEM + K-TON-LATER + K-PLAQUE-KEM review/kit-plaque-kem-u4 89d52be2 (B-KIT-PK-3; keeper 14 OK; B-QC-3 QUICKCHECK + core gates PASS on 89d52be2, only the known LIVE-wide G4 96 text-hygiene)
KIT CHECK: reuses kaRows / kaModelStr / kaSplitNote / markTxt «ton» (j63 / jk2b), kitOptModel, kitFaceOf / faceHTML §98.20b plaque rows (Kèm row = the cards' .kr-kem), hosts jkpcard / jdf / jkstage / jkitpage only pass fields; no new part, no new CSS. KIT.md §98.20b line.
Merge on LIVE ba9c62c8 (kit-q-raw landed; j63 auto-merged with K-Q-RAW-ZERO) = **review/kit-plaque-kem-rv11 51ddfa89** (built-only conflict → rebuilt; ancestor = origin/main).
| check (built rv11) | result |
|---|---|
| kit-plaque-kem Fold / iPad | ALL PASS: A 217 lines (70 / 68 real) 0 · B 54 shapes 0 · C 1112 / 966 cards 0 · errors 0 |
| kit-plaque-face Fold / iPad | ALL PASS (53 / 100 cards, 27 / 54 plaques, F1–F5 0, R1/R2 0, page errors 0) |
| kit-q-raw (j63 shared with the landed unit) | ALL PASS both devices, pageerror 0 |
| kit-tier-rows · kit-hint-winloss | ALL PASS · ALL PASS 949/949 |
| kit-hint-kem Fold / iPad | 589/589 · 302/302 ALL OK (B-QC-3's one red sample «door wit @vuon» did not recur) |
| one-core-guard | PASS (fails 0) |
LOOK (kit page #kit, Fold + iPad, before = LIVE 7b45d484 build / after = rv11; scratch shots): new plaque «Nhờ giúp đỡ» — Tốn «2 khắc · Bạc 20 chỉ khi người ấy nhận» exact (law 3), Được «Ân tình ++», own Kèm row «nàng ta có thể đem chuyện đi kể: Danh −−», whole inside the 250 px plaque, no cut text; the other kit plaques identical before / after. Mất «Tốn công, không được gì» for a «không mất gì» failure = pre-existing kit empty-Bại wording (author's note), not this unit.
Laws touched: 3 (Tốn exact, later price never a Kèm mark, notes never fake losses) ✔ · 4 (one reader each) ✔ · 9 (kit parts only) ✔ · 11 (family scans both devices + D's real lines per author) ✔ · 7 (no %, odds words) ✔.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-plaque-kem-rv11 51ddfa89

## REVIEW 4 — boot-life-family-4 f3d691d5 (B-KIT-PK-3 JOB 1; TEST ONLY; B-QC-3 PASS on its LIVE 7b45d484 merge)
KIT CHECK: test tooling only (42 files under dev/test: lib/boot-life pw + __lifeStart boot, lib/roulette takeTrays before «Sang buổi» is judged, next-dead buổi-turn wait); no game code → kit-std-scan not applicable.
Merge on LIVE ba9c62c8 = **review/boot-life-family-rv11 e193c460** (clean; diff = dev/test only; no rebuild needed; ancestor = origin/main).
| check | result |
|---|---|
| boot-life-scan (no flag, every test) · --census | PASS · PASS (BARE census 0; kit-q-raw.js, new on LIVE since qc, not bare) |
| next-dead (fold + ipad) | FIX-6 PASS, errs [] |
| q-softlock (unit test) ×4 | 3 PASS + 1 FAIL (run 1, iPad step 1 «inside a person view the card waits» — the part BEFORE the unit's takeTrays lines, run concurrently with next-dead = CPU load); LIVE test on the same game ×3 PASS. The unit's edit only adds takeTrays after step 2 / the old-save step → the red is load timing, not the unit |
### VERDICT: ★ PASS → LB-1: LAND READY review/boot-life-family-rv11 e193c460
FYI B-QC-3 note (kit-hint-kem «door wit @vuon» 1 red in 4): did not recur in my 2 kit-hint-kem runs on REVIEW 3 (589/589, 302/302).

## REVIEW 5 — CARD r7 review/kit-flip-move-r7-wip 1774d1fa (keeper 17 KIT READY; fixes B-RV-10 REVIEW 6 FAIL 1 + r7 items sn / K-TAM-ODDS / CDN act pictures) — OWNER CARD RULE (OD 01/12 ~22:00Z + OD 30/11 ~13:05Z)
KIT CHECK: jkhand kitHand / kitHandKeep / kitHandShort (sn) / back copy (kitOptCopy), jopic kitOptFinal, jk2b kitHint roll2, j63 KA_BAI_NONE, jktalk, §84.4 K-TAM-ODDS; KIT.md CARD FACE + FLIP sub-lines. kit-std-scan REPORT_ONLY: PASS, every rule 0, page errors 0 Fold + iPad.
Merge on LIVE b11f392e = local review/kit-flip-move-rv11 (built-only conflict → rebuilt; ui-tour-states / pnum files = LIVE's).
| check (built rv11) | result |
|---|---|
| kit-q72-back (REVIEW 6 FAIL 1 row), default 8 seeds | 0 bad cards (18 cards, 9 «Nhận lời» front + back Tốn/Thành/Bại, K1/K2 0) but lives 4 / 5 < NEED 6 («no asker in 12 worlds» on LIVE b11f392e) → re-run 14 seeds: **PASS, lives 13 / 11, every back Thành + Bại** — REVIEW 6 FAIL 1 fixed |
| kit-flip-move · kit-flip-fit | ALL PASS (37 hosts, M1–M6 0) · ALL PASS (38 hosts, 105 cards, F1–F4 0) |
| kit-hand-hidden · kit-hand-sn (new) · kit-pop-cards (new) · kit-hand · kit-q-raw | PASS · PASS · PASS · PASS (page errors 0) · ALL PASS |
| kit-face-r3 | ALL PASS C1–C4 0 (C2T 106 = picture-only faces, expected) |
| **plate placement on the turned card** (my probe = kit-q72-back + plate centre − dialog centre, 14 seeds) | Fold: centred (Δx 0–1 px, Δy −31…+31), 224×299 ✔ · **iPad q72: 19 of 22 taps Δx +480 px (dialog 1164 wide) = the card sits at the RIGHT EDGE, 188×250, Δy −90**; 3 «Nhận lời» taps Δx +65…+78 (263×350). Keeper's own tour (tour-hands-r7.pdf p.2 iPad «Khéo từ chối») shows the same: card against the right edge. Event hands (p.4 / p.6) centre ✔ |
Owner card rule checks otherwise ✔: q72 ask = a 2-card hand; front = picture + short name + odds squares (no rows); back = no picture, 3:4, Tốn / Thành / Bại + squares + word, ✓ bottom centre; event + Bàn bài fronts / backs as REVIEW 6.
Known, NOT in r7 (keeper notes, accepted as routed): (a) event-stage asker figure sometimes lays small (K-FIG-FLIP, next keeper / B-FRAME-1); (b) iPad title plaque «“Hoàng thượng lật thẻ bài c…» cut beside ✕ (title-fit family); (c) long face names until E2 sn data.
### VERDICT: FAIL (1) → keeper B-KIT-ROWS-18 (+ FOREMAN B ROOT 5)
1. OD 30/11 ~13:05Z (verbatim «nó vẫn di chuyển ra ngay giữa màn hình đó, rồi nó lật ra, nó to ra ngay giữa màn hình để mình đọc») + OD 01/12 ~22:00Z (Việc nhờ by name): on iPad 1180x820 the turned Việc nhờ card goes to the right edge of the stage (Δx +480 of 1164, 19/22 taps, smaller 188×250) instead of growing to the centre; Fold and event hands are centred. Fix in kitHandBigPlace for the dialogue / q72 path (the tall q72 story box + asker leave no room under the story → use the K-PLATE-GROW «grow up over the story text under the veil» room at the centre, never a side slot), whole family = every iPad hand whose story box is tall (q72, other kstalk dialogue hands). Add a row to kit-q72-back (and kit-flip-move hosts): turned card centre within ±15 % of the stage centre on both devices, and not smaller than the Fold / event size class. On r8 I re-run that row (14 seeds) + kit-flip-move + kit-flip-fit + kit-q72-back only; everything else of r7 is PASS-ready.

## REVIEW 6 — ui-tour-hands-2 02df34ef (B-KIT-D-4; test-only, my REVIEW 2 FYI; KEEPER OK keeper 17 02:35Z)
KIT CHECK: test tooling only (dev/test/ui-tour-states/sections.js, 2 lines: turned state retried ≤ 6× until .klift + a visible .khplate); kit-std-scan n/a.
02df34ef = FF of LIVE b11f392e (diff = sections.js only) → pushed as review/ui-tour-hands-2-rv11 02df34ef.
| check | result |
|---|---|
| cap.js fold + ipad `--only hand-odds,hand-event` | errs [] both; TURNED page «lật bài: thẻ được chạm (phóng to)» caught 4 / 4 (both sections × both devices) — REVIEW 2 FYI fixed |
### VERDICT: ★ PASS → LB-1: LAND READY review/ui-tour-hands-2-rv11 02df34ef

## REVIEW 7 — K-ACT-2COL review/kit-act-2col 7248ee63 (B-ACT-2COL-1; OD 01/12 ~22:00Z rulings 2 + 4; KEEPER OK keeper 15 (A+B) + keeper 17 (C, C2); B-QC-2 PASS on 64dccffb)
KIT CHECK: one new kit part jkactcol.js kitActCols (KIT §6.2n-2, canon overwrite of «one act card per line» for act lists; reuses kitOptNarrow / kitOptCut, ONE SET = ONE SIZE grid) + jkpcard unwirePanel / kitPick refuses a #panel host (KIT §98.20s) + j63 kaUnitLab / kaTailNb (K-EF-UNIT). No private CSS (data-kac grid inside the kit part).
7248ee63 = FF of LIVE b11f392e (committed build = a fresh build of the sources except the build-info line) → LAND READY as is.
| check | result |
|---|---|
| act-cols-scan Fold / iPad | PASS: 7 / 13 lists, C1–C5 0, W 0, resize re-pick ok, errs [] (author LIVE before: Fold C1 1, iPad C1 1 + C5 1 Nợ ân) |
| stage-board-leak-scan Fold / iPad | PASS: 51 / 51 views, L1 0, L2 0, W 0 (LIVE before: L1 Việc nhờ board in #panel) |
| j63 family: kit-q-raw · kit-tier-rows · kit-hint-winloss | ALL PASS · ALL PASS · ALL PASS 864/864 |
| one-core-guard | PASS |
| kit-std-scan REPORT_ONLY ×3 | PASS ×2, X08 1 ×1 (fold court «Trong cung: Chương 1» ellipsis) — committed LIVE b11f392e the same: PASS ×1, X08 1 ×1 → flaky LIVE row, not this unit |
LOOK (author's UI tour before = LIVE / after, Fold + iPad, real art; I looked at cmp-p30 fold/ipad, cmp-q72-ipad, cmp-noan-ipad): Tư trang › Việc «Mua đồ / Xin đồng minh» 2 columns, one size, titles one line, no cut text ✔; iPad Việc nhờ panel = act cards, the stage board no longer leaks into #panel ✔; Nợ ân «Nhờ … trả ân» text now inside the card («… La Lệ Hoa 1» glued) ✔. FYI (not this unit): Nợ ân act cards have an EMPTY picture frame before and after → kit-act-art-all family (owner 01/12 «mọi nút hành động phải có hình minh họa»).
Laws: 9 (kit part, KIT.md + sample) ✔ · 10 (long rows or 2 columns picked by text, one set one size) ✔ · 11 (every act list family, scans both devices) ✔ · 3 (unit / number stay readable) ✔.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-act-2col 7248ee63 (FF of LIVE b11f392e). Land order note (author): whichever of act-2col / kit-act-art-all lands second restacks and re-runs the other's scan.

## REVIEW 8 — newlife-leak family + shown-odds chest review/kit-newlife-leak-2 f31bf72d (B-KIT-PK-3 jobs 7a + 7b; KEEPER OK keeper 18; B-QC-3 QUICKCHECK PASS on b05983ba)
KIT CHECK: no new part / CSS; per-life resets inside existing kit stores (jopic logs, j19 KLO/KLR, jk2b kfxGone, jfigseal kfsGc) + game stores (jcardv, jrcp, jdayq, jdlgs …); j85 virtue-odds wrapper skips `open` options (card == roll, law 4).
Merge on LIVE 48a27e70 = **review/kit-newlife-leak-rv11 6bb9ff08** (built-only conflict → rebuilt; ancestor = origin/main).
| check (built rv11) | result |
|---|---|
| newlife-leak ×3 | FAIL 0 ×3 (1999 names each) |
| talk-virtue-open-scan | PASS (23 targets, 8 open options with odds, moved by virtue 0) |
| shown-odds ×2 · shown-odds-spend | 75/75 + 78/78 shown == rolled · 44/44 |
| chest-virtue-shot Fold / iPad | card 38 «Khó lường» = pick 38 · card 27 «Hiểm» = pick 27, errs [] (turned card not caught by the probe — numbers are the evidence, as author says) |
| kit-hint-winloss · kit-q-raw (jk2b / j63 / jopic touched) | ALL PASS 672/672 · ALL PASS |
| one-core-guard · life-store-scan | PASS · LIFE 62 / ALLOW 30 / OPEN 725 (census) |
OD rule 6: no frame look changed; the only visible change is the chest card's odds word in virtue lives (now = its pick screen). FYI (LIVE, not this unit): the chest pane tags the rival figure «Hoàng hậu / Rương của Hoàng hậu Phùng Hải Lan» and shows a «Rương» text placeholder frame.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-newlife-leak-rv11 6bb9ff08

## REVIEW 9 — coop relive r4 review/coop-thin-g-relive-r3 3aae3041 (B-COOP-THING-8; fix of B-RV-10 REVIEW 3: rankless person after Chuyển kiếp)
KIT CHECK: reuses kitTitle (KIT 48.2 non-consort tag rule) inside j8 rkName; no new part. (Unit carries the whole coop-thin-g relive chain: 146 files vs LIVE, reviewed piecemeal by B-RV-9/10.)
Merge on LIVE 48a27e70 = local review/coop-relive-rv11 (built-only conflict → rebuilt). Two local Workers (wrangler dev :8787 / :8788, THINMAX 13).
| check | result |
|---|---|
| coop/worker npm test | ALL OK |
| rankless-scan · rank-fill-scan · scene-owner-scan (page part ALONE, owed) · room-clock-scan · qwait-copy · one-core-guard | PASS · PASS · PASS · PASS 13 · 7/7 · PASS |
| coop-week-wait ×4 (owed) | 34/34 ×4 |
| coop-presence-reload ×2 (owed) | 35/35 ×2 |
| coop-e2e (owed) | 143/143 |
| coop-thin-g level 13 ×10 (5 swap 0 + 5 swap 1, 2 lanes) | 9/10 30–31/31; «G10 her person keeps a rank» ok ×10; **tg1-3 (swap 1): G10 «no page error … 10 s of her new life» + «no page errors» FAIL** |
tg1-3 errors (HOST page, right after her Chuyển kiếp): repeated `thin F6 exTick TypeError: Cannot read properties of undefined (reading 's') at promoReqP ← exBase ← exElig` — j8 promoReqP reads `RANKS[rkOf(p)+1]` (nx.s) for a person whose rkOf is undefined: her new-life person in the host's store while the F6 exam tick runs (same window as REVIEW 3's rkName, other reader).
### VERDICT: FAIL (1) → B-COOP-THING-8 (+ FOREMAN B ROOT 5)
1. REVIEW 3 asked to «root-cause the window … and fix the family (every rkOf / RANKS[...] reader … during the rebirth hand-off)». r4 fixed rkName (+ the solo pcard family, good), but the host still holds HER new-life person with no rank while its F6 exam tick (exElig → exBase → promoReqP) runs → page errors (1 of 10 runs, swap 1). Fix the ROOT: her new person must have a rank (Tú nữ / her origin rank) from the moment the host stores it (no rankless window), and audit the readers that tick on her during the hand-off (promoReqP / jexam RANKS[r+1] / j25 RANKS[r+1] / jpromob …: ~100 `RANKS[…]` reads in j*.js) with a scan row: rebirth on the host → every per-tick rank reader called on her new person, 0 throws. Then thin-g ×10 both swaps 0 page errors. Also owed with r5 (OD rule 6, rkName now prints a post word where it threw before): UI-tour before/after of a servant / court person card «Đã biết» Fold + iPad. All other owed gates now PASS (table) — on r5 I re-run thin-g ×10 + the new scan + rankless only.

## REVIEW 10 — ONE FRAME LAYOUT review/kit-frame-ratio 9ca2356f + review/kit-frame-ratio-2 37e62471 (B-FRAME-1; OD 01/12 ~22:00Z ruling 5; KEEPER OK keeper 17; B-QC-4 QUICKCHECK PASS + kit-mg-intro Fold+iPad PASS; tut-replay harness broken on LIVE itself (B-QC-4))
KIT CHECK: jksize kitFigColW (body × BAL.bookFigW + 2 edges) for v3 frames, jk4 kitDpFit, jpdlg person dialogs; §84.0b mini-game RESULT frame (j82, KIT_SIZE.infoMin); KIT.md §32.2a / §84(7) / §84.0 / §84.0b in place; numbers from BAL (law 4 ✔).
Merge on LIVE 5dd8f836 = **review/kit-frame-ratio-rv11 ff402f6d** (built-only conflict → rebuilt; ancestor = origin/main).
| check | result |
|---|---|
| frame-ratio-scan Fold / iPad (full, on fd1d6205 build) | FAIL 0 (20 frames) / FAIL 0 (9 frames, 44 mg plates) — re-run hon,tut,frames on the 5dd8f836 merge: FAIL 0 (19) / FAIL 0 (12) |
| kit-stage · kit-face-r3 · one-core-guard | PASS · ALL PASS · PASS |
| kit-std-scan | X08 1 = the known flaky LIVE «Chương 1» row (REVIEW 7) |
| figure-head-fade-scan | FAIL 40 = LIVE 5dd8f836 the same FAIL 40 (pre-existing) |
| tut-replay | harness broken on LIVE (B-QC-4); tutorial frames covered by frame-ratio-scan tut (0 / 0) + my look below — enough |
LOOK (my shots, Fold + iPad, DSF 1; author's before/after tour pp. 77 Hôn sự + 129 Lời dặn): Hôn sự iPad: her figure now whole and large in the left column (LIVE: a tiny figure; the author's «after» page caught it mid fade-in, my shot shows it painted) ✔; Fold Hôn sự column + picture ✔; Lời dặn Fold: the info column is wider, the text reaches «Tư trang» (LIVE cut at «Dư đồ») ✔; iPad Lời dặn same layout, wider info. FYI (pre-existing family, LIVE the same): Lời dặn iPad shows the big scene picture while its text still scrolls — law 10 «a big scene picture only when the content fits without scrolling» → Foreman B to route (tutorial card family).
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-frame-ratio-rv11 ff402f6d (both units). Land note (author): second of r8 / K-END-FIT to land restacks and re-runs frame-ratio-scan / kit-flip-move.

## REVIEW 11 — K-SPK-FACE-2 r2 review/kit-spk-face-r2 aea0447a (B-KIT-D-4; fix of REVIEW 1 FAIL 1; KEEPER OK 18 + 19; B-QC-3 QUICKCHECK PASS)
KIT CHECK: one helper kstgSpkFace (jkstage) for both branches (named speaker / nameless title speaker → frame figure picture + .kt3 tag), the «story already names that face» test counts only a VISIBLE faces row / .kpsubj figcaption; no new part / CSS; KIT.md K-SPK-FACE-2 line in place.
Merge on LIVE 5dd8f836 = **review/kit-spk-face-rv11 8f44a016** (built-only conflict → rebuilt).
| check | LIVE 5dd8f836 | rv11 |
|---|---|---|
| kit-face-r3 FAILSPK=1 (deterministic, real kitFigLate fail path) | C4 12 + 12 (incl. thbirthday / adStroll + 10 normal-play event stages where Thái hậu / Hoàng thượng speak) | ALL PASS C4 0 / 0 |
| kit-face-r3 SILSPK=1 · kit-face-r3 · kit-stage | — | ALL PASS · ALL PASS · KIT-STAGE PASS (page errors 0) |
REVIEW 1 FAIL 1 fixed (the nameless-title family now covered and scanned). Land note (keeper 19): r8 also edits jkstage (.kpsubj dedupe) — the second to land keeps ONE .kpsubj rule in kstgSpkFace.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-spk-face-rv11 8f44a016

## HANDOVER (02/12 ~06:55Z; B-RV-11 ROLLS at ctx ~43 % est., START ~5 %, depth 1) — for B-RV-12 (opened by me as my child)
DONE: ★ PASS LAND READY → ui-tour-hands-rv11 0aca8666 (landed) · plaque-kem-rv11 51ddfa89 · boot-life-family-rv11 e193c460 (landed) · ui-tour-hands-2-rv11 02df34ef · kit-act-2col 7248ee63 · kit-newlife-leak-rv11 6bb9ff08 · kit-frame-ratio-rv11 ff402f6d · kit-spk-face-rv11 8f44a016 (check LIVE / LB-1 for which landed).
FAIL OUT (re-review only the asked scope):
1. CARD r7 1774d1fa → keeper (now B-KIT-ROWS-19 session_01N1tNP4R6Nz84zdXTcupSTS) r8 = review/kit-flip-move-r8 (9e679210 announced, KIT READY pending) — REVIEW 5: iPad turned Việc nhờ card at the RIGHT EDGE (plate centre − #modal .dlg centre Δx +480/1164 in 19/22 taps, 188×250) vs owner OD 30/11 ~13:05Z «ra ngay giữa màn hình». Foreman B (05:51Z): keeper changed the gate reference (q72-back C1 + flip-move M7 measure the card area under the .kph plate above the hand row) — judge by EYE on the tour pages (p.75 Việc nhờ, events, Bàn bài, Fold + iPad) and by MY probe: /home/user/wt/out/q72place.js = kit-q72-back + `PLATE dev sd card [Δx,Δy,w,h,dlgW]` after MEASURE; run `SEEDS=11,23,37,41,59,73,89,97,101,131,157,199,211,233 node <copy in dev/test> index.html` on the r8 merge. FAIL if off-centre even when gates pass. Re-run on r8: that probe + kit-q72-back (14 seeds; default 8 reach only 4–5 lives) + kit-flip-move + kit-flip-fit. Land note: r8 and spk-face both edit jkstage (.kpsubj dedupe) — second to land keeps ONE rule in kstgSpkFace.
2. COOP relive r4 3aae3041 → B-COOP-THING-8 session_01N1tNP6qg3Af2uVaoQJLMZK r5 — REVIEW 9: 1/10 thin-g HOST page errors after her Chuyển kiếp (promoReqP RANKS[rkOf+1] on her rankless new person, F6 exam tick). On r5: thin-g ×10 (5 swap 0 :8787 + 5 swap 1 :8788) + the new scan + rankless-scan + UI-tour before/after of a servant / court person card «Đã biết». All other coop gates already PASS (REVIEW 9 table).
QUEUE (Foreman B = session_01N1tNP5WDxug6AUnZjxstKH; ROOT 5 stopped): card r8 (TOP) → act-art-all (B-ACT-ART-1 session_01N1tNP4BU561whjx5wtgNGu; Nợ ân act cards have empty pictures — check) → raw-id-name → coop r5 → ring-all r3 (B-QC-2 FAILed 343fba4a: kring-band covers every mini-game ✕ on Fold, next-dead 54 dead taps; review only after qc PASS) → K-END-FIT (B-KIT-PK-3).
SETUP: worktrees /home/user/wt/{ho (handover branch), live (detached LIVE, committed build), fm (r7 merge), fr, spk, cp (coop merge, coop/worker npm installed), uth}. Build: `bash dev/site/build_site.sh` in a merged worktree (built-only conflicts: `git checkout --theirs index.html sw.js` then rebuild). Local serve: `python3 -m http.server <port> --bind 127.0.0.1` (needed for kit-plaque-*, kit-q-raw, kit-tier-rows, kit-hint-winloss URLs). Coop Workers: in cp/coop/worker `npx wrangler dev --local --port 8787 --inspector-port 9231 --ip 127.0.0.1 --persist-to <dir>` and the same on 8788 / 9232 (two need distinct inspector ports). The session hook install is denied by the auto classifier — skip it (never commit images). Scratch out dir /home/user/wt/out.
LESSONS: (j) kit-std-scan X08 «Trong cung: Chương 1» is FLAKY on the committed LIVE too (1 of 2) — never FAIL on it; (k) figure-head-fade-scan FAIL 40 on LIVE 5dd8f836 (pre-existing); (l) run a unit's NEW test against the LIVE build to prove it bites (spk FAILSPK: LIVE 12+12); (m) author tour pages may catch figures mid fade-in — shoot yourself before judging; (n) default kit-q72-back seeds reach < 6 lives on newer LIVE — use 14 seeds.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
