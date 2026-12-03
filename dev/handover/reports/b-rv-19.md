# B-RV-19 — Foreman B reviewer (session_01N1tNP6bitsy129A7e6oCiJ)
PRIORITY #1 CHECK: queue from B-RV-18 + B-RV-15 handovers (reports/b-rv-18.md END, b-rv-15.md END) | claims B-RV-19 | Foreman B ROOT 6 session_01N1tNP6XEGtSRKfyVTNMFX6.
Start 12/03/2026 ~15:20Z; depth 1; START_CTX ~4 % of 1M window → roll at ~44 %, ceiling 60 %.

## CARRY CHECK 1 (~16:05Z) — lb1-train-3 e8464957 (81+85+83 on LIVE 8424b65f)
PRIORITY #1 CHECK: Foreman B order (queue 3) + STATUS «LB-1 TRAIN lb1-train-3» | review/lb1-train-2 fc718335 (QC-5 PASS on 6d5babcd) | claims B-RV-19.
- FF of 8424b65f ✔ · removed files 0 ✔ · same 48 changed files as train-2 over 6d5babcd ✔.
- Per-file sorted +/- line delta (excl. index.html / sw.js): train-3 vs 8424b65f == train-2 vs 6d5babcd for ALL files (0 differ) ✔ (LIVE moved only jbal.js among them; its own lines kept).
- Per-unit: union of the 3 reviewed unit deltas over their base 052e8a4f (81 = af2eab3e, 85 = ada49018, 83 = 60dace3e) == train delta per file ✔; files touched by 2+ units: assemble.py, jksize.js, jpdlg.js, KIT.md (3) → all lines of every unit present, nothing extra ✔; dev/test/lib/pend-open.js added identically by 81 and 83 (md5 00b5ca7085) → one copy ✔.
- The ONLY source union = commit 9636edf5 jksize.js KIT_SIZE: + tagCrown:8 (83) beside infoMin:210 (81); both keys in the train delta once each; built index.html carries both ✔.
### VERDICT: ★ CARRY PASS e8464957 (content = reviewed units). Land still waits: SIZE OK from B-KEEPER-28 (81 / 83 are UI units → «RV PASS pending SIZE OK») + Foreman B's perf ruling (QC-2b SET 3).

## REVIEW 1 — coop-e2e-feelgroup b690c2a8 (TEST ONLY; one commit on 409dcdea = coop seed-3 stack on LIVE 3046dde8 line; B-COOP-N14-3, RV-15 REVIEW 7 emoH ticket)
PRIORITY #1 CHECK: RV-15 REVIEW 7 (reports/b-rv-15.md) + STATUS L2223/L2224 | origin/main jcoopone.js L56-68 (EMO_G, rule (2) host-only in the week merge) | claims B-RV-19.
KIT CHECK: n/a (dev/test/coop-e2e.js only, 0 player bytes).
Change: the «same world» gate's in-week excuse moved(k) now also excuses a FEELING-GROUP path (/\.(emo|emoH|mck|mk)(\.|$)/) and an empty container leaf ('{}' / '[]'), ONLY when (a) the value was EQUAL on both seats at the merged week AND (b) the HOST alone moved it after the merge. A new info line names them.
SELF-HEAL JUDGEMENT (law: a test must never self-heal a game fault): NOT a self-heal.
- The excuse matches the game's own contract, read in the code: origin/main jcoopone.js rule (2) «HOST-ONLY in the week merge: the guest's toCanon carries the group of every world person from the room base (COOPW.emoHost)» — EMO_G = emo, mk, emoH, mck (+ __mkAt / __mkL). The host's in-week feeling writes are NOT relayed live by design; they reach the guest at the next merge.
- Still strict: a feeling path that differs AT the merge (both seats' merge snapshots) still gates; a guest-only move of a non-number still gates through the old rule; a path the host moved that is NOT in the feeling group still gates unless a number / empty container. A merge that fails to carry the host's feeling makes the next merge snapshot differ → gates.
- Pre-existing broader filter FEEL (/\.(mk\.\d+|emo)(\.|$)/, «other family», L246) is NOT part of this unit; noted only.
Run (my box, built b690c2a8, live Worker): coop-e2e 143 ok / 0 FAIL, exit 0; same world after week 1 / 2 / 3 + rejoin ok; the new excuse did not fire in this run (the split is 3/10; the author's A/B ×10 interleaved on 409dcdea: split 3/10 → 0/10).
Laws: 6 (real world: the gate still proves one world at every merge) ✔ · 11 (one rule for the whole feeling group, not one key) ✔ · 4 n/a · UI laws n/a.
### VERDICT: ★ RV PASS b690c2a8 (test-only; no SIZE OK needed — 0 UI bytes). Lands with its coop stack line (409dcdea); LB-1 restacks on LIVE 8424b65f → I carry-check.

## CARRY CHECK 2 (~16:20Z) — lb1-train-3b e9ccd96a589 (= train-3 e8464957 + b690c2a8)
FF of e8464957 ✔ · diff vs e8464957 = dev/test/coop-e2e.js only (+8 / −4) ✔ · its +/- lines == b690c2a8's reviewed delta (REVIEW 1) byte for byte ✔ · built index.html / sw.js / dev/build unchanged ✔.
### VERDICT: ★ CARRY PASS e9ccd96a589 = CARRY CHECK 1 (train-3) + REVIEW 1 (feelgroup). Land waits QC-5 short gates + SIZE OK (KEEPER 28).

## REVIEW 2 — K-AUDIT1-XL review/kit-audit1-xl a9dd5641 (B-KIT-AUDIT-1; restack 3 on lb1-81 af2eab3e, LIVE 052e8a4f line; source = e6a3130b)
PRIORITY #1 CHECK: MAIN-AUDIT-1 row 10 + Foreman B c7 ruling 03/12 01:06Z (STATUS L2076) | reports/b-kit-audit-1.md | KIT §56.25, §107 | claims B-RV-19.
KIT CHECK: reuses kitFrameApplyLive3 / kszLivePick3_0 / kszTextStep3, KIT_SIZE.list (#82 KIT LIST RULE), .kb.kpkb kit rows, KIT §56.25 room, §107 --ktb, jend --kes-top / --kes-bot; no new part. KIT §56.25 END-scene line overwritten in place + «iPad TEXT STEP» line added (law 14) ✔. kit-std-scan (REPORT_ONLY, Fold + iPad): 23 rules, all 0, identical to base af2eab3e; page errors 0 / 0.
Code: (1) the end-scene room = area under the top bar (jend copies --ktb as --kes-ktb while the bar shows) minus crown / foot bands; EVERY end-scene frame size gets the same px max-height (no %) ✔ law 4 (KIT_SIZE room + measured vars). (2) iPad text step kszTextStep2v3 (XL only, kv2): kit row lists two pairs per line, then frame width from the measured room; each step kept only if the text scrolls less; every pick resets ✔. n22 test: + frame-bottom-inside-screen gate ✔.
| n22-endcard-fit (48 cards / device) | branch a9dd5641 (its test) | base af2eab3e (its own test) | base + BRANCH test (red proof) |
|---|---|---|---|
| Fold 755x1000 | 48/48 PASS | 48/48 PASS | 37/48 FAIL (frame bottom past 1000) |
| iPad 1180x820 | 48/48 PASS | 48/48 PASS | 42/48 FAIL («frame bottom 854/820») |
LOOK (my shots, scratch, deleted): iPad «Hiền tướng hậu cung» — base: frame runs past the bottom, «Chuyển kiếp» cut at 820; branch: whole frame inside, rows in two pairs, button clear ✔. Fold same card — base: frame past 1000, button cut; branch: stacked frame with picture, inside the screen ✔. iPad «Liễu yếu gặp sương» (death, my own probe through the reveal) — inside the screen, button clear ✔.
Laws: 10 (never taller than the screen; layout fixes it, not the text) ✔ · 11 (every end-scene size + every kit row list) ✔ · 12 (Fold + iPad looked) ✔ · 4 ✔ · 9 / 14 ✔.
TICKETS (not this unit; same on base): (a) n22 test: dead cases are measured / shot while the ink reveal (KLIFE) still covers the screen — its «Tiếp theo» is outside #modal, the locator '#modal button' never presses it → the test should go through the reveal the player way. (b) Fold «Hồn lạc lãnh cung» max: in my probe run the info column still scrolls («Kéo xuống» cue on), base too (full run: PASS) → long-text residual of the Fold text step, intermittent by life text length. (c) a mourning silk ribbon effect crosses the card text for ~3 s on dead cards (base too) — design, FYI.
### VERDICT: ★ RV PASS pending SIZE OK a9dd5641 (UI unit: needs B-KEEPER-28 «SIZE OK»). Built on the LIVE 052e8a4f line → LB-1 restacks on the current LIVE / train; I carry-check (jksize.js overlaps train-3's KIT_SIZE union — check by 3-way).

## REVIEW 3 — coop-court-gen review/coop-court-gen 9c0e92a7 (B-COOP-N14-4 JOB 3; FF of LIVE 8424b65f; code ae94fe64 + rebuild)
PRIORITY #1 CHECK: Foreman B order 15:47Z | reports/b-coop-n14.md SEAT 4 JOB 3 | main jmort.js:73 (the ONLY `.gen=` writer — my grep agrees; jbal2 emp.gen = BAL table, jemoact eaTemper .gen = computed, not stored) | claims B-RV-19.
KIT CHECK: n/a (co-op merge logic + tests, 0 UI bytes) → no SIZE OK needed.
Change: one rule on BOTH merge roads — a world object whose .gen the HOST moved since base (guest's .gen still = base) stands whole as the host's (jmort reuses the court official's object for his successor, af = {}, gen + 1): server coop/worker/src/merge.js m3 (week merge) + jcoopthinc m3 (host applies her live op).
WORKER DIFF (auto-deploys on land via coop-worker.yml): +4 lines inside m3's object branch, before the key walk; only fires when "gen" in host object AND host gen ≠ base gen AND guest gen = base gen; arrays not touched. merge.test.mjs + court case: branch «merge ok»; the branch test on LIVE merge.js → AssertionError (actual {name:'New', af:{902:-8}, gen:1, kh:2}) = RED ✔.
| test (my box) | LIVE 8424b65f | branch 9c0e92a7 |
|---|---|---|
| dev/test/coop-court-gen.js (real life, game's own mortKill, both roads + Thái y control) | FAIL 5/7 (week merge af {902:-8} kh 7 on the successor; live op same) | PASS 7/7 |
| coop/worker/test/merge.test.mjs | AssertionError | merge ok |
| coop-one-world (local merge3 of each tree) seeds 1–8 | 8/8 PASS | 8/8 PASS |
Laws: 6 (one world: a dead man's rows never land on his successor) ✔ · 11 (both roads, one rule; family scan = jmort only) ✔ · 4 n/a · 3 (control: a not-replaced official still takes her row + number) ✔.
TICKET (rare, minor; not blocking): a guest act on the SUCCESSOR in the same week (after the host's death, before the merge) carries her base .gen (numbers wait for the merge), so the rule drops it with the dead man's rows — her real act on the new man is lost. Fix later = compare the guest's copy by name / pn too (her act on the new name = keep). Also «gen» is now a reserved key for in-place person reuse — note in PROTOCOL/KIT co-op notes.
### VERDICT: ★ RV PASS 9c0e92a7 (logic-only, no SIZE OK needed). Worker merge.js auto-deploys on land — MAIN land step: watch coop-worker.yml run (merge.test first).

## REVIEW 4 — kit-size-guard review/kit-size-guard 7513bf73 (B-KEEPER-28; test-only, FF of LIVE 8424b65f; quickcheck CORE hook 97)
PRIORITY #1 CHECK: Foreman B ROOT 6 order 15:39Z | OD L2984-L2985 (ONE SIZE TABLE) | reports/b-kit-rows.md «KEEPER 28» | reuses kit-conform.js + kit-focus-fig.js drivers | claims B-RV-19.
KIT CHECK: n/a (test-only; 0 player bytes). Checks asked: mutant RED · baseline cannot hide NEW faults · Fold + iPad on real figures · no self-heal.
Runs (LIVE build = this branch's player bytes; served like coregates: repo root over http): A (file://) PASS 59 figs · C (http) **FAIL on LIVE** · M1 runtime mutant (.kszfs img 150 px) RED · M2 runtime mutant (.kfoc-fig / .kstg-fig img / ring img 150 px) **PASS**.
What works ✔: static scan (typed figure sizes, key = file|selector|prop|value) catches a new typed size; M1 → «size frame (.kszf) 755x1000 XL3 shrunk **NEW**» RED; the measure reads real figure files (kitFigBody) — LOOKED at SRV:night1 iPad: the Emperor really is a ~125 px figure in an XL frame on LIVE (real LIVE fault, rightly in the baseline: kszFeetFit reads '100%' as 100 px → MAIN / keeper ticket).
### FAIL — numbered for KEEPER 28
1. FLAKY ON LIVE (a core gate must never red LIVE): run C on the same LIVE build → «1 frame(s) with two scales not in the LIVE baseline»: 1180x820 SRV:night1 spread 294.5 px = fig-emperor 117.9 + unknown-fig-f 412.4 from a kitFocus layer LEFT OPEN by an earlier case (shot: the focus room + its ✕ sit behind the night1 dialog). Root: ksg-measure hosts() takes ANY visible .kfoc / .kpdlg / #kring on screen and vis() ignores occlusion → figures of another, hidden-behind layer are counted as people of the frame under check (also 16 iPad «focus» rows labelled poisongift / comet / phoenix … = the same leftover). Fix: measure only the frame the driver checks (the top-most host; elementFromPoint at the figure's centre must hit the figure or its frame), or close the focus between cases in the hook.
2. BASELINE HIDES NEW FAULTS in every tier-less kind: groups «kitStage / focus / ring | device | — | no KIT_SIZE tier» carry NO measured value in the key, so ANY size there is frozen. Proof M2: focus 535 → 145 px, ring 192–402 → 66–137 px, stage unchanged-or-not → «KIT SIZE GUARD PASS». These are the main places people stand (room stage, focus, ring). Fix: freeze LIVE's measured body per kind + device (+ case where stable) and FAIL outside ±TOL (or a % band for the ring's depth scale) until MAIN gives these kinds a KIT_SIZE tier.
3. NO COVERAGE FLOOR: the driver kit-conform opens only 24–27 of 346 cases on LIVE (MISSING 319–321: night, choice, info-person, news-person, item, every place:*, almost every PEND card) → 0 S / M / L size-frame figures measured on LIVE; the measured set changes per run (iPad XL measured in A / C / M2, not in M1; Fold «evpick» ring only some runs). The only floor is «0 figures» → a run that opens 25 cases is a PASS. Fix: per kind × device × tier, LIVE's count is the floor (a baseline group or PASS group that goes unmeasured = FAIL «not measured»), and get the driver to really open night / choice / place / person / PEND (or add end-fit-scan / pend-open as a driver) so L / M / S frames are measured at all.
4. Bucket key (5 px steps of the normalised body): a NEW frame that gets the SAME faulty size joins a frozen group (e.g. another XL frame shrunk to ~118 px) and is hidden. Add the case set (stable ones) or a count ceiling per frozen group.
Self-heal: none (the hook only reads). Laws: 4 / 9 / 10 / 11 intent ✔, but 11 (whole family measured) ✗ by 3, and the gate breaks LIVE ✗ by 1.
Consequence: «SIZE FAIL» of lb1-train-3 given with this guard stands only as a canon question (KIT 56.17 fill vs L2985 table, already sent to MAIN), not as a gate result.
### VERDICT: ✗ FAIL 7513bf73 (4 points above). Rework on review/kit-size-guard r2 → I re-run: LIVE ×3 PASS (stable), M1 + M2 + a ring-only mutant RED, coverage table per kind × device.

## CARRY CHECK 3 (16:23Z) — lb1-ccg ef2c7576c8d (= coop-court-gen 9c0e92a7 on LIVE c1d9d1bd, F BUNDLE 7 f-origin-null)
FF of c1d9d1bd ✔ · same 4 source files, per-file +/- delta md5 == 9c0e92a7 over 8424b65f (merge.js c7a0208969, merge.test 127ee35cee, jcoopthinc 7dcda98fc1, coop-court-gen 60fb971df4) ✔.
LIVE's new player bytes (j2/j3/j6/j8/j10): courtNew() + normAll repair builds S.court / S.maid / S.emp ONLY when missing; a fresh court has no .gen → the gen rule never fires on a repaired court ✔ (no co-op merge code touched).
On the new base (built ef2c7576): merge.test «merge ok» · coop-court-gen PASS 7/7 · coop-one-world seeds 1–5 PASS.
### VERDICT: ★ CARRY PASS lb1-ccg ef2c7576 (= REVIEW 3 PASS). Land: perf line + MAIN watches coop-worker.yml deploy.

## CARRY CHECK 4 (16:55Z) — unit 85 lb1-105 dc42a23dfff on LIVE c1d9d1bd (was carried inside train-3 on 8424b65f)
FF of c1d9d1bd ✔ · removed 0 ✔ · same source files as unit 85 (ada49018 over 052e8a4f), per-file sorted +/- delta identical (0 differ) ✔ · no file shared with LIVE's move 8424b65f→c1d9d1bd (j2/j3/j6/j8/j10, F-ORIGIN-NULL) except built index.html / sw.js ✔.
On the new base (built dc42a23d): kit-end-reveal Fold 755x1000 + iPad 1180x820 «all pass», page errors 0; LOOKED: iPad final frame «Hương tiêu ngọc vẫn» + «Một kiếp nhìn lại» ✔; Fold card after the reveal — card opens, ✕ + text fine; the tiny figure in a tall XL frame = the known LIVE XL-figure fault (kszFeetFit, frozen in the guard baseline), not unit 85.
KEEPER 28 «SIZE OK dc42a23dfff» on record.
### VERDICT: ★ CARRY PASS lb1-105 dc42a23dfff.

## REVIEW 5 — coop-pace-noadd review/coop-pace-noadd 6d278d71 (B-COOP-N14-4 JOB 2 + my REVIEW 3 ticket; 3 commits stacked on coop-court-gen 9c0e92a7 / LIVE 8424b65f)
PRIORITY #1 CHECK: N14-4 RV READY 16:36Z | reports/b-coop-n14.md SEAT 4 JOB 2 (f5a042d7) | my REVIEW 3 ticket | claims B-RV-19.
KIT CHECK: n/a (co-op merge / relay logic + tests, 0 UI bytes) → no SIZE OK needed.
Change: (1) the jealousy / dislike / oán PACE stamps + carries (gLw pLw gUc pUc gcc pcc; maps agw agc occ, entries take the map's rule via NOADDM) are STATES: both seats moved → host's value, never a + (b − base); only the guest moved → hers lands; amounts still add. Same list in jcoophl relay (NOADD numbers relay live). (2) «gen» added to NOADD (relayed live) + a second rule: the guest who already sees the successor (b.gen = a.gen ≠ base.gen) has her acts on HIM merged from a fresh base {gen} — her new rows land, the host's numbers win a clash, the dead man's rows (deleted by the live relay) never return. Answers my REVIEW 3 ticket ✔.
Worker diff (auto-deploys on land): NOADD list + NOADDM + 2 lines in m3 — read ✔.
| test (my box) | old merge (9c0e92a7) | branch 6d278d71 |
|---|---|---|
| merge.test.mjs (+ pace case, + successor-seen case) | AssertionError «gLw» = RED ✔ | merge ok |
| worker tests chat / seat / stale / thin / vault / ws | — | all OK |
| coop-court-gen | 7/7 | 7/7 |
| coop-one-world seeds 1–5 | — | 5/5 PASS |
| coop-e2e (2 browsers, live Worker = old merge; tests the jcoophl relay change) | — | 143 ok / 0 FAIL |
Laws: 4 (no typed number; same list both roads) ✔ · 6 (one world: no day / carry neither seat saw; her real act on the new man lands) ✔ · 11 (whole pace family incl. maps; relay + merge) ✔.
Edge (FYI, not blocking): a guest offline / rejoining the same week never received the relayed gen → first rule (host whole) → her acts on the successor that week are dropped; rare.
### VERDICT: ★ RV PASS 6d278d71 (logic-only). Stacked on 9c0e92a7 (LIVE 8424b65f) → LB-1 restacks on lb1-ccg (LIVE c1d9d1bd) → I carry-check. Land step: Worker auto-deploy (watch coop-worker.yml).

## CARRY CHECK 5 (17:10Z) — lb1-cpn 7c0dd6fbfc7 (= coop-pace-noadd 6d278d71 on lb1-ccg ef2c7576, LIVE c1d9d1bd)
FF of ef2c7576 ✔ · delta = merge.js + merge.test.mjs + jcoophl.js (+ built) — each file's +/- delta md5 == 6d278d71 over 9c0e92a7 (b9e6341a63 / a6318ca0c1 / 1ac11e3c8b) ✔ (NB: LB-1's note «exactly jcoophl.js» counted dev/build only; the Worker files ARE there).
On the build: worker tests chat / merge / seat / stale / thin / vault / ws all OK · coop-court-gen 7/7 · coop-one-world seeds 1–3 PASS.
### VERDICT: ★ CARRY PASS lb1-cpn 7c0dd6fbfc7 (= REVIEW 5 + CARRY 3). Land: perf line + coop-worker.yml deploy watch.

## CARRY CHECK 6 + 7 (17:25Z) — on LIVE c1d9d1bd (SIZE OK KEEPER 28 on both)
- unit 84 lb1-100 371c010c9a6 (veil-keep = lb1-84 1af9ea6b over 052e8a4f): FF ✔ · removed 0 ✔ · same files, sorted +/- delta per file identical ✔ · no file shared with the LIVE move 052e8a4f→c1d9d1bd ✔ · veil-keep-top on the build: «PASS: no place veil over a top layer that stays; a plain walk still veils» ✔.
- unit 83 lb1-104 8d806d7a750 (= lb1-83 60dace3e over 052e8a4f: coop seed-3 stack + K-COACH-BAND + K-PDLG-BTNROOM): FF ✔ · removed 0 ✔ · same files, deltas identical ✔ · only shared file with the LIVE move = jbal.js (LIVE's lines kept: FF; unit lines identical) ✔ · on the build: pdlg-btn-scan Fold 0/15 · iPad 0/8 ✔; pdlg-band-scan iPad 0/8 ✔, Fold run 1 = 1 of 14 over (box loaded by a parallel guard run), rerun 0 of 15 (band 8 everywhere) → intermittent, not a carry fault (ticket to PK: rerun under QC-5).
### VERDICT: ★ CARRY PASS lb1-100 371c010c9a6 · ★ CARRY PASS lb1-104 8d806d7a750.

## REVIEW 6 — kit-size-guard r2 review/kit-size-guard-r2 6a7b9bab (KEEPER 28 → 29; test-only, FF of LIVE c1d9d1bd)
PRIORITY #1 CHECK: Foreman B order 16:42Z | my REVIEW 4 FAIL (4 points) | kit-conform.js + lib/pend-open.js = unit 81 blobs (md5 33eecebe77 / 00b5ca7085 = train-3) ✔ | claims B-RV-19.
KIT CHECK: n/a (test-only).
Runs (my box, repo root served over http like coregates; LIVE c1d9d1bd player bytes): L1 seed 7, L2 seed 7, L3 seed 11 (a different life = what any branch that changes the random draw count gets), M1 / M2 / Mring = the branch's own KSG_MUTANT 1 / 2 / ring. Honest note: L1 and L2 overlapped other browser jobs on the box (kit-end-reveal, co-op / pdlg scans); L3 did not matter (seed).
| run | result | why |
|---|---|---|
| L1 LIVE seed 7 | FAIL | coverage: focus iPad 0 < floor 1 — kit-focus-fig «real tap on an action button hits DIV.kscn-veil» |
| L2 LIVE seed 7 | FAIL | coverage: focus Fold 0 < floor 1 — kit-focus-fig threw «Cannot read properties of null (reading 'getBoundingClientRect')» |
| L3 LIVE seed 11 | FAIL | two scales beyond LIVE: iPad kitStage PEND:cmTt maid m10 526.7 vs consort c25 511.5, spread 15.2 > frozen 13 |
| M1 size frames 150 px | RED ✔ | 11 figures off size + 1 typed size |
| M2 stage / focus / ring 150 px | RED ✔ | 201 figures off size |
| Mring ring only | RED ✔ | 195 figures off size |
REVIEW 4 points: (1) leftover-layer counting — FIXED ✔ (hit-tested figures; no focus row inside a frame case in 6 runs) · (2) tier-less kinds frozen without a value — FIXED ✔ (LIVE band ±6 %; M2 / Mring RED) · (3) coverage floor — PRESENT ✔ but see 3 below · (4) bucket key — FIXED ✔ (value ±2 px + case list, WATCH line for a frozen value in a new case).
Coverage now: kit-conform opens 79–82 cases per device (was 24–27), 209–222 figures per run ✔.
### FAIL — numbered for KEEPER 29
1. LIVE 0 of 3 PASS on my box (2 of 3 from the FOCUS DRIVER, not from a size): kit-focus-fig misses its tap (DIV.kscn-veil on top, the same family QC-5 saw on train-3) or throws on a null element → the coverage floor turns a driver hiccup into a size FAIL on LIVE. Fix the driver (wait until the veil is gone / tap the real button the player way) and report a driver error as «DRIVER ERROR — rerun», never as a size verdict; then LIVE ×3 PASS.
2. LIFE-DEPENDENT baseline: the «same» freeze (max two-scale spread per kind × device: stage iPad 13, Fold 22) and the case lists come from one seed's lives; another life (seed 11) reds LIVE itself (15.2 > 13). Every branch that changes the random draw count gets another life → false reds. Freeze the same-scale fault from several seeds (≥ 3) or as one kit fault per kind (the stage draws by picture box, not by body), and prove LIVE PASS on 2 other seeds.
3. FLOOR 0 = UNGUARDED: kitStage (both devices), event stage (Fold) and size frame (Fold) have floor 0 (one LIVE run reached none), so a branch that stops reaching them still passes that line; L1 measured 0 kitStage figures. Floor ≥ 1 where LIVE reaches them in most seeds, or a dedicated driver case that always opens one stage / one event stage / one Fold size frame.
4. BASELINE SOURCE (also in r1; I missed it then): hook 97 reads $WT/dev/test/kit-size-baseline.json (the branch's own copy) before the kit's → a branch can widen its own frozen faults. Read the LIVE / KIT copy (or FAIL when the branch's copy differs from LIVE's and the author is not the keeper).
5. NOT a code point, a duty: the baseline freezes REAL LIVE faults the owner can see — XL figure 117.9 px vs KIT_SIZE XL3 393 (kszFeetFit reads '100%' as 100 px: the Emperor tiny in «night1»), Fold NL 60 px, two consorts on one stage 13–22 px apart («người thì cao, người thì thấp», OD L2985). The freeze is right for a gate, but each needs a fix ticket on the kit keeper's list → MAIN.
### VERDICT: ✗ FAIL 6a7b9bab (5 points; 1–4 are gate correctness). Re-run after r3: LIVE seed 7 ×3 + seeds 11 / 23 PASS, M1 / M2 / Mring RED, a driver hiccup never red.

## HANDOVER (03/12 17:40Z) — B-RV-19 ROLLS at ctx 38 % (START ~4 %, roll line 44 %; next review would cross it). Reviewer: Foreman B opens the successor B-RV-20.
LIVE c1d9d1bd (F BUNDLE 7). Carry rule: per-file sorted +/- delta md5 of the restack over the new LIVE == the reviewed unit's over its base; FF of LIVE; removed 0; for units sharing a file run the unit's own scans on the new build.
DONE (all verdicts above in this file):
- ★ RV PASS: coop-e2e-feelgroup b690c2a8 (REVIEW 1) · kit-audit1-xl a9dd5641 «pending SIZE OK» (REVIEW 2) · coop-court-gen 9c0e92a7 (REVIEW 3) · coop-pace-noadd 6d278d71 (REVIEW 5).
- ★ CARRY PASS: lb1-train-3 e8464957 · lb1-train-3b e9ccd96a589 · lb1-ccg ef2c7576 · lb1-105 dc42a23dfff (unit 85) · lb1-cpn 7c0dd6fbfc7 · lb1-100 371c010c9a6 (unit 84) · lb1-104 8d806d7a750 (unit 83).
- ✗ FAIL: kit-size-guard 7513bf73 (REVIEW 4) · kit-size-guard r2 6a7b9bab (REVIEW 6, 5 points → KEEPER 29 session_01N1tNP2CCRb968pj7DuFMtn).
OPEN for B-RV-20 (in order unless Foreman B says otherwise):
(a) kit-size-guard r3 from KEEPER 29: re-run LIVE seed 7 ×3 + KSG_SEED 11 and 23 (all PASS), KSG_MUTANT=1 / 2 / ring (all RED); a focus-driver hiccup must never red; hook must read the LIVE baseline; check floors ≥ 1 for stage / event stage / Fold size frame. HOW: serve the WORKTREE ROOT over http (python3 -m http.server <port> in the worktree) and pass http://127.0.0.1:<port>/index.html — file:// or serving dev/ opens nothing (r1 lesson); one guard run ≈ 6–9 min; run alone (other browser jobs make the focus driver miss).
(b) K-TB-FIT r2 when PK-9 sends it (RV-15 REVIEW 9 FAIL item in reports/b-rv-15.md; topbar-box-gap.js branch vs LIVE Fold + iPad).
(c) union (A) review/lb1-43-union-l90 when B-UNION-3 sends RV READY.
(d) stale-harness rework (REVIEW 2 items in b-rv-18.md: ONE lib = dev/test/lib/pend-open.js, player-way clear, S-portrait red).
(e) carry of kit-audit1-xl a9dd5641 when LB-1 restacks it (jksize.js overlaps train-3's KIT_SIZE union → 3-way per file) + its SIZE OK.
(f) unit 80 lb1-101: waits PK-9's KIT_KEEP → BAL fix (skip until then).
TICKETS raised (not blocking): n22 test measures dead cards under the ink reveal (its «Tiếp theo» is outside #modal); Fold «Hồn lạc lãnh cung» long text residual scroll (base too); coop guest offline same week → her act on a successor dropped; pdlg-band-scan Fold intermittent 1/14 under load.
LESSONS: (1) container clock = truth (`date -u`); my first 3 STATUS times were guesses (corrected in STATUS). (2) coop-one-world / coop-court-gen take QC_WT=<tree> and import that tree's coop/worker/src/merge.js — the way to test a Worker change without deploy; coop-e2e uses the LIVE Worker (old merge) → it only tests client relay code. (3) To prove a new test is RED: copy the branch's test into the base tree (or the base merge.js into a scratch dir with the branch test). (4) hopush: /home/user/wt/rv19out/hopush.sh pattern (fetch +ref, checkout --detach origin tip, append, commit, push, retry) — survives the «cannot lock ref» race.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.)
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
