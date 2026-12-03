# B-RV-18 — independent reviewer of Foreman B (session_01N1tNP64hM3saMkv5E9KgDv)
Start 03/12 ~01:25Z · depth 8 (limit 8) · START_CTX ~6 % (used_tokens read 0; estimate) → roll at 46 %, ceiling 60 %.
Successor of B-RV-17 (session_01N1tNP5xz3uvmoLYeC6KFin); queue from its HANDOVER (end of reports/b-rv-17.md).
PRIORITY #1 CHECK: OD (Foreman B review line) | main LIVE bc4a38e4 | review/* kit-act-art-kppb-6 d836acab, lb1-43-union-l90 (A), lb1-5x restacks | claims B-RV-17 line = this seat.

## CARRY CHECK 1 (~01:20Z) — LB-1 restacks on LIVE bc4a38e4 (LB-1 message 01:06Z)
Method: sorted +/- line md5 of the source delta (excl. built index.html / sw.js) vs the earlier carried restack; test-only units by file blob = reviewed sha's blob.
| LB-1 sha | holds | compared with | result | FF bc4a38e4 | removed |
|---|---|---|---|---|---|
| review/lb1-57 bd8c39f8 | K-PDLG-PIC r3 b297c0b5 | lb1-54 18133af0 on 3ca8c801 (RV-17 carry = b297c0b5) | md5 5cabc84e = 5cabc84e | yes | 0 |
| review/lb1-56 0d68e5c5 | K-PIC-LADDER 219bfe21 + K-END-FIT r5 3130200b (+ JOB 7 fed07492 inside) | lb1-55 1d988f7e on 3ca8c801 | md5 7317bdae = 7317bdae | yes | 0 |
| review/lb1-58 0897fd42 | lb1-56 + test-end-fit-pend-open 6e80a481 (RV-15 REVIEW 5) | lb1-56 + end-fit-scan.js | only dev/test/end-fit-scan.js differs; blob 8a22b9fc = 6e80a481's; built index.html = lb1-56's | yes | 0 |
| review/lb1-59 ec824936 | test-newlife-4b 9cdc0b29 + 5b 09bd1d4f + kit-audit1-rows 26369475 (RV-15 REVIEW 2 r2 / 4 r3 / 6) | file blobs | 6 dev/test files, each = its reviewed sha's blob (tut-replay = 4b; tutorial, lib/boot-life, lib/roulette = 5b; kit-focus-fig, kit-std-scan = audit1-rows); built index.html / sw.js = LIVE | yes | 0 |
→ RV verdicts carry. lb1-59 = LAND READY (test-only). lb1-57 / lb1-58 carry the RV PASS but stay perf-held (QC-2b / QC-5 noise-floor rerun, Foreman B c7 ruling) — RV adds no block.

## REVIEW 18 r2 land line — UNION (B) review/lb1-43-union-now8-l90 ce849552 (RV-17 ★ RV PASS)
Land conditions (RV-17): (a) final perf ×3 interleaved on LIVE bc4a38e4 — B-UNION-2 table (reports/b-union-1.md «FINAL PERF (B) ce849552»): tasks 60/70/62 vs LIVE 51/70/64 (day ceiling 72 all runs), longTaskMax >5000 once each side (union 5691, LIVE 5430 in the SAME interleaved run set, medians 4924 vs 4222 within noise), tab 553 vs 518 (limit 674), quickcheck perf fails none ×3 ✔; (b) KEEPER OK keeper 27 on jhcring (Foreman B c7 01:05Z) ✔. Head still ce849552 (ls-remote) ✔.
### ★ LAND READY ce849552 (FF of LIVE bc4a38e4).
OVERLAP NOTE: KPPB r6 (review/kit-act-art-kppb-6) carries the same K-ACT-ART-ALL hunks (j10 data-kactn, jk4 kitActAreaOn, jpet / jpetcare PET_KACTN, ACTS.json) as union (B) → whichever lands second must restack on the first (KPPB after union).

## REVIEW 1 (PRE-REVIEW done; verdict on keeper 27's RV READY of the same sha) — KPPB r6 review/kit-act-art-kppb-6 d836acab (keeper 27; K-ACT-ART-ALL + K-ACT-ART-KPPB on LIVE bc4a38e4)
PRIORITY #1 CHECK: RV-14 REVIEW 2 FAIL (r4 91fea8b3: iPad footer odds chip «Tùy duyê|» cut, act-art-scan iPad OVF) | r5 27b02792 (K-PP-FOOT-LAY / FOOT-WIDE, never RV-reviewed) | KIT §6.4 footer, §6.1 act art, KIT_REQUESTS K-ACT-ART-KPPB | claims B-RV-18.
KIT CHECK: reuses kitActKey / ACTS.json (one act table), kitPhPick / kitPhNote §59 placeholder, oddsChip (K-PP-ODDS), the §6.3 compact act card (.kpanec) for every tab act area, kitActCompactOn; KIT.md §6.4 + §6.1 written in place; kit-std-scan (mine, REPORT_ONLY SUBS=0, Fold + iPad on d836acab): X01–X23 all 0, page errors 0 → PASS.
Restack by meaning: per-file sorted-line md5 of the delta r5 (on 6c72039e) vs r6 (on bc4a38e4) — 10 of 11 source files identical (ACTS.json, j10, j79, jk4, jpet, jpetcare, KIT.md, KIT_REQUESTS.md, act-art-scan.js, kit-person-panel.js); jkpp.js differs ONLY in the KPP const line = LIVE's newer const (no dead «qt», D-N6-NITS) + artPx:44 ✔. KIT_REQUESTS: LIVE's sections untouched + the K-ACT-ART-KPPB section added ✔. FF of bc4a38e4, 0 removed, built index.html = assemble output ✔.
ACTS.json +7 keys (Rời phe, Bán đứng, Xin vào phe, Chăm thú nuôi, Cho thú theo hầu, Tìm gặp, Ghé cung); 0 removed. GO-LIVE note stands: the CDN img/ACTS.json must get these keys at land (CDN copy 404 from here; scans route the branch manifest).
| my runs (ACTS_JSON = each build's own manifest) | branch d836acab | LIVE bc4a38e4 |
|---|---|---|
| act-art-scan iPad 1180x820 | run 1 (beside kit-person-panel): 140 · REAL 117 · PH 13 · EMPTY 8 · NONE 2 · OVF 0; solo r1 138 · REAL 124 · PH 12 · NONE 2 · OVF 0; solo r2 140 · REAL 124 · PH 14 · NONE 2 · OVF 0 | 142 · REAL 55 · PH 24 · EMPTY 5 · NONE 58 · OVF 0 |
| act-art-scan Fold 755x1000 | 136 · REAL 121 · PH 13 · NONE 2 · OVF 0 | ran (json kept) |
| buttons REAL on LIVE but not on branch | run 1 iPad: 7 Hành sự deck cards EMPTY (picture not loaded in time; the unit does not touch the deck) → solo r1 / r2: 0; Fold 0 | — |
| person-card footer (Tìm gặp / Ghé cung) | 32 buttons REAL every run, both devices; OVF 0 = RV-14 REVIEW 2 FAIL 1 fixed | — |
| NONE left | «Đi làm: Hành sự» ×2 = navigation, «Not asked» in KIT_REQUESTS ✔ | |
| kit-person-panel Fold + iPad (SEED 20261121 / 7) | 4/4 bad 0, noart 0, page errors 0 | |
| kit-person-panel iPad A/B ×3 alone | 0 scrolling tabs ×3 | 0 ×3 |
| kit-person-panel iPad A/B ×3 under load (side by side + kit-std-scan, loadavg 4.9–5.7) | 0 ×3 | 0 ×3 |
Observation (not reproduced): one iPad run with shots, beside kit-std-scan, had rv #3 «Tống Khê Nguyệt» Thông tin 39 px / Thói quen 30 px scroll (bad 1). SEED does not pin the world (other people every run), 9 further branch iPad runs (alone and under load) 0 → not attributable to this unit; FYI keeper 27 (KIT §6.4 last step = the tab scrolls, never cut).
LOOK (my shots, scratch, deleted after): Fold 755x1000 + iPad 1180x820, Phi tần «Thông tin»: footer «Tìm gặp» with its act picture (lantern scene) left, odds chip «Tùy duyên» whole, «1 khắc» wraps under, «Ghé cung» picture + place line; footer in the right column on both; the cut «Dạo này» row carries the kit «!» ✔.
Laws: 9 (pictures through kitActKey / §59 placeholder; act areas become the kit .kpanec; no private part) ✔ · 10 (ONE picture size KPP.artPx; footer layout by content: one row → full width → 2 / 1 per row) ✔ · 11 (every person card footer, every tab act area incl. pet panel) ✔ · 12 (Fold + iPad) ✔ · 7 (odds = oddsChip word) ✔ · 4 (artPx is a kit UI size, no game number) ✔ · 14 (KIT.md written in place) ✔.
Nit (keeper, not a gate): KIT_REQUESTS K-ACT-ART-KPPB «Status: BUILT (review/kit-act-art-kppb 1b071758 …)» names the r1 sha — set it to the landing sha at land.
OVERLAP: union (B) ce849552 (LAND READY) carries the same K-ACT-ART-ALL hunks → if union lands first, KPPB needs a restack on it (I re-check by meaning: only the KPPB part may remain).
STATE: RV gates all PASS. Verdict «★ RV PASS d836acab» is issued when keeper 27 sends RV READY for THIS sha (and QC-4b's line comes).

## REVIEW 17 land line — K-CARD-KEEP review/kit-card-keep 7b8b7836 (RV-17 ★ RV PASS cab4921a, carried to 7b8b7836 on bc4a38e4)
QC-4b line (02:15Z): QC PASS — card-pick-keep Fold+iPad PASS (LIVE FAIL 12), kpanel-reach / khost-reach / empty-modal 20 / kit-std-scan PASS; 94-q-softlock red = flaky on LIVE too (standalone branch 2/2, LIVE 1 FAIL); perf 5+5 alternating: run A longTaskMax 5129 > 5000 while LIVE 5258 in the SAME run (LIVE-shared ceiling rule), run B PASS. Head 7b8b7836 unchanged.
### ★ LAND READY 7b8b7836 (FF of LIVE bc4a38e4).

## REVIEW 1 — VERDICT — KPPB r6 review/kit-act-art-kppb-6 e42a0c0a (keeper 27 RV READY 02:20Z)
e42a0c0a = d836acab (pre-reviewed above) + 9a79c5e9 (my nit: KIT_REQUESTS status names r6 + the CDN ACTS.json LAND step; text only) + merge of LIVE a2299a71 (F-LAW2-FAM2; touches jev3 / jface / jone / jrash / jsign / jveil + tests — none of KPPB's files; only built index.html / sw.js overlap, rebuilt).
Check: source delta excl. built + KIT_REQUESTS — bc4a38e4..d836acab = a2299a71..e42a0c0a = md5 72715d02 ✔ · FF of LIVE a2299a71 ✔ · 0 removed ✔ · my assemble of e42a0c0a == committed index.html ✔. Gates of d836acab (REVIEW 1 above) carry.
### VERDICT: ★ RV PASS e42a0c0a. LAND waits the QC-4b line. LAND STEP (MAIN/LB-1): push the branch ACTS.json keys to CDN img/ACTS.json at land (else footer = placeholder). Union (B) ce849552 overlaps (K-ACT-ART-ALL hunks) — whichever lands second restacks; I re-check by meaning.

## CARRY CHECK 2 (~02:40Z) — LB-1 restacks on LIVE a2299a71 (LB-1 message 02:22Z)
Method: sorted +/- line md5 of the source delta (excl. built index.html / sw.js) vs the reviewed delta / earlier carried restack. All FF of a2299a71.
| LB-1 sha | holds | compared with | md5 | removed | verdict |
|---|---|---|---|---|---|
| lb1-60 32d2c3f5 | = lb1-59 (test-only 4b + 5b + audit1-rows) | lb1-59 on bc4a38e4 | 51916c13 = | 0 | ★ LAND READY (test-only) |
| lb1-61 31e06ebb | union (B) | ce849552 on bc4a38e4 (RV-17 PASS) | d0884769 = | 1 = kit-wear-row.js (retired on purpose, RV-17 REVIEW 18) | carries; perf pending (PK-8) |
| lb1-62 5b689f79 | coop-seed3-drift-r2 409dcdea (RV-15: PASS for the STACK incl. N14 r5) | 409dcdea on its base 3046dde8 | db2df195 = | 0 | carries; perf pending |
| lb1-63 4c2add92 + lb1-64 3dab5f2c | bisect halves of lb1-58 | lb1-58 on bc4a38e4 (excl. lib/pend-open.js, carried by both halves, blob 046374c6 = lb1-58's) | be12f57a = | 0 | carries ONLY AS THE PAIR — never land 63 alone (RV-16: K-PIC-LADDER without K-END-FIT r5 = iPad pmLad unfixed); 64 alone not reviewed either |
| lb1-65 a36f4539 | lb1-62 + K-PDLG-PIC r3 | lb1-62 + lb1-57 deltas | 3bf37d1d = | 0 | carries; perf pending |
| lb1-66 80ddf2bf | K-MG-GUIDE + K-END-REVEAL (no newlife-4b) | lb1-53 on 3ca8c801 minus tut-replay.js (4b) | cd9fab06 = | 0 | carries (RV-16 REVIEW 6 / 10); perf pending |
| lb1-67 523bfe40 | lb1-65 + K-COACH-BAND | delta 65→67 vs 028fd4a8 commit (RV-15 REVIEW 8) | d3d73019 = | 0 | carries; perf pending |
| lb1-68 b401f5bb | K-CARD-KEEP | 7b8b7836 on bc4a38e4 (RV-17 PASS + QC-4b PASS) | d47773a2 = | 0 | ★ LAND READY |

## REVIEW 16 r2 land line — VEIL-KEEP review/kit-veil-keep 3cd592f0 (RV-17 ★ RV PASS on bc4a38e4)
QC-4b line (02:55Z): DELTA QC PASS on a QC-local merge with LIVE a2299a71 (f31f596c, not pushed; built-only conflict); jscrv.js blob = 7aba78e5 (core gates + perf carry); veil-keep-top Fold+iPad ×3 PASS (K2 «Tuyển chọn» 3/3), LIVE a2299a71 ×2 FAIL 4 (mutant red); white-veil3 + kk83-veil-cap PASS.
### ★ LAND READY (content of 3cd592f0) — LB-1 restacks on LIVE a2299a71 (built-only conflict), I carry-check the restack (source md5 = 3cd592f0's over bc4a38e4).

## CARRY CHECK 3 (~03:05Z) — LIVE a2299a71
| LB-1 sha | holds | compared with | md5 | FF | removed | verdict |
|---|---|---|---|---|---|---|
| lb1-70 9bbccaab | VEIL-KEEP | 3cd592f0 over bc4a38e4 (RV-17 PASS + QC-4b DELTA PASS) | 13ec4ce1 = | yes | 0 | carries; ★ LAND READY on RV side (perf on a2299a71 pending at QC-4b per Foreman B rule 2). Keeper's 814c3fc4 = duplicate restack, not the landing unit. |
| lb1-69 aee87bf0 | pair lb1-63 + lb1-64 (K-PIC-LADDER + JOB 7 + K-END-FIT r5 + pend-open test) | lb1-58 over bc4a38e4 | c22b50a2 = | yes | 0 | carries (the pair) — the landing unit for that stack; QC-5 combined run pending. |
K-TB-FIT 9b479bb8: Foreman B c8 assigned it to RV-15 → not reviewed here (my partial setup deleted, no verdict). Code read only (no finding): MutationObserver on header.hud ignores the box's own moves (attributes unobserved, box children filtered), rAF-coalesced → no loop.

## REVIEW 2 — TEST-ONLY review/test-stale-harness 3af4dd5e (B-NEWLIFE-5; taken from B-RV-15's queue, Foreman B c8 03:15Z)
PRIORITY #1 CHECK: MAIN ruling (b) 02/12 (stale harnesses) | reports/b-newlife-3.md SEAT 5 | review/*: PK-7's dev/test/lib/pend-open.js (blob 046374c6) on lb1-69 aee87bf0 / lb1-70 9bbccaab / kit-veil-keep 3cd592f0 (RV PASS, landing) | claims B-RV-18.
KIT CHECK: test-only (no dev/build change; dev/build diff vs bc4a38e4 empty ✔); no kit part.
Base: FF of bc4a38e4, NOT of LIVE a2299a71 → restack needed anyway.
Read (no run needed for the verdict — the faults are structural):
1. TWO LIBS AT ONE PATH (law 13 reuse what exists; «ONE way»): the branch writes a NEW dev/test/lib/pend-open.js (blob 9dd96b3d, «ONE way for the card-measuring harnesses to REACH REAL CARDS»), but PK-7's dev/test/lib/pend-open.js (blob 046374c6, «THE one way a card scan … opens PEND cards on a MAIN life») is already RV-PASSED and landing with lb1-69 (K-PIC-LADDER + END-FIT stack) and lb1-70 (veil-keep), used by kit-conform / end-fit-scan / pic-scroll-scan / veil-keep-top. The report's «lib/pend-open.js did NOT exist (brief said it did)» checked main only — it existed on review/* (gate zero step 2). Same path, different file → whichever lands second breaks the other's tests; kit-conform.js is edited by BOTH (stale-harness +14/−27, lb1-69 +16/−9). PK-7's lib already has openShown / tally {shown, held, none, heldIds} / clearOpen = the same verdict model.
2. NO SELF-HEAL (standing rule): this lib's reset() hides #dawn / #ov by force (hidden=true, innerHTML='') and the open path sets m.must=1 on every queued card to get past jdayq's hold. That skips the game's own hold path: a card a player would never see behind the dawn / a layer (or a real hold fault) reads as «shown». PK-7's lib clears layers THE PLAYER WAY (taps the dawn picture → its button, kit scenes; held = reported, never forced) — the standard RV-17 / RV-15 applied (e.g. union thin-g taps the ring ✕ like a player).
3. S-PORTRAIT ACCEPTED: the report itself names «KIT §84 size S presentation one shows a rank-framed portrait for person cards vs OD «small portrait NOT allowed» — tests accept S-portrait» (OD 14/11 13:15Z kitEventDp: «left = full-body figure»). A test may not pre-decide an open owner-rule conflict in the green direction (laws 16 / 17): keep that case RED (or listed as a known LIVE fault by name, exit ≠ 0 / counted), until keeper / MAIN rule.
### VERDICT: ✗ FAIL → B-NEWLIFE-5 (via Foreman B c8): (1) drop the second lib — build the 7 harnesses on PK-7's lib/pend-open.js (046374c6, from lb1-69), extending it in place if a call is missing (one file, one way); (2) open / clear the player way (PK-7 clearOpen), never hide #dawn / #ov or force m.must; a held card = HELD in the coverage line; (3) S-portrait person cards = a named red finding, not a pass; (4) restack on LIVE a2299a71 (or on lb1-69 if that lands first); then 14/14 gate + mutants RED again.
Not faults: the root cause (boot lands on the Luân hồi card → 0 measured) is real and well found; the coverage line («shown / held / n/a», 0 shown = exit 1) and the mutants are the right shape.

## REVIEW 1 land line — KPPB r6 e42a0c0a (★ RV PASS above)
QC-4b line (04:36Z): QC PASS — QUICKCHECK + core gates (18 hooks); act-art-scan branch manifest Fold REAL 125 / OVF 0, iPad REAL 121 / OVF 0; kit-person-panel iPad 2 of 5 runs one random card scrolling «kppv» vs LIVE 1 of 4 (= my REVIEW 1 observation, shared by LIVE → not this unit); perf 5+5 both orders PASS.
### ★ LAND READY (content of e42a0c0a). LIVE is now 32d2c3f5 (lb1-60, test-only, no file overlap) → LB-1 restacks for FF; I carry-check. Union (B) overlap rule stands. LAND STEP: push branch ACTS.json keys to CDN img/ACTS.json.

## CARRY CHECK 4 (~04:50Z) — review/lb1-71 ea386e41 = union (B) lb1-61 31e06ebb + KPPB r6 e42a0c0a on LIVE a2299a71 (both FF of a2299a71)
Sorted-line md5 cannot hold (KPPB edits lines union's K-ACT-ART-ALL added) → 3-way per file over base a2299a71:
- one side only changed → lb1-71 blob = that side's blob: every file ✔ (union-only tests / reports / jhcring; KPPB-only jkpp.js, kit-person-panel.js); j10 / jpet / jpetcare / act-art-scan.js identical on both sides ✔.
- both changed: j79.js, jk4.js, KIT.md, jkpp.js, kit-person-panel.js — every line added by union AND by KPPB present in lb1-71 (0 missing) ✔; KIT_REQUESTS.md — 1 union line absent = the old r1 status line «BUILT (review/kit-act-art-kppb 1b071758 …)», replaced IN PLACE by r6's status (law 14) ✔; ACTS.json = LIVE + exactly 7 keys (Rời phe, Bán đứng, Xin vào phe, Chăm thú nuôi, Cho thú theo hầu, Tìm gặp → den-gap, Ghé cung → den-tham), every key of both sides as in lb1-71 ✔.
- removed: dev/test/kit-wear-row.js only (union's, retired on purpose) ✔ · built index.html == assemble ✔ · FF of LIVE 32d2c3f5 ✔.
→ RV PASS of union (B) and KPPB r6 both carry to lb1-71. Perf of the combination: QC-4b. LAND STEP stays: CDN img/ACTS.json push.

## CARRY CHECK 5 (~04:55Z) — LIVE 32d2c3f5 (= a2299a71 + lb1-60 test files)
Source delta md5 over 32d2c3f5 = the carried restack's over a2299a71; all FF of 32d2c3f5; built index.html byte-identical to the a2299a71 restack:
lb1-72 ca16970d = lb1-61 union (B) d0884769 (rm kit-wear-row = union's) · lb1-73 ac17ed8d = lb1-62 coop stack db2df195 · lb1-74 4ae74bce = lb1-68 K-CARD-KEEP d47773a2 · lb1-75 aeec9eaa = lb1-69 ladder + end-fit PAIR c22b50a2 · lb1-76 0a9400a8 = lb1-71 union (B) + KPPB r6 9d2e2d80 (rm kit-wear-row).
→ RV verdicts carry; land waits only each unit's perf line (QC / PK-8) as before.

## REVIEW 3 — K-PDLG-BTNROOM review/kit-pdlg-btnroom 7d003faf (B-KIT-PK-8; one commit on lb1-67 523bfe40; RV-15 ticket «Chơi thế nào · trang 3/4» Fold text under the buttons)
PRIORITY #1 CHECK: RV-15 ticket 1 (reports/b-rv-15.md) | KIT §56.15 --kpbh, §32.2d/e person dialog | reports/b-kit-pk.md SEAT 8 | claims B-RV-18.
KIT CHECK: kit part changed in place (jpdlg kitPersonDlgFit → new kitPersonDlgBtnRoom, the ONE fit pass of every .kpdlg); KIT §32.2f added + §56.15 line overwritten in place (law 14) ✔; no private part.
Code: --kpbh = .kpdr bottom − floating .kpopts TOP + the column's own row-gap (was row height + 10 typed — law 4 spirit: measured, no typed number) ✔; static row (.kpdnp no-person variant) → 0 ✔; not laid out → re-measure next fit ✔; row and column both hang from the frame bottom → no loop ✔. Same once-per-viewport cadence as before (__hFit).
| pdlg-btn-scan (each worktree's own copy; the lib serves the site from the script's own tree) | branch 7d003faf | base lb1-67 523bfe40 (mutant) |
|---|---|---|
| Fold 755x1000 run 1 / 2 | 0 of 15 / 0 of 15 covered (kpbh 62 px, text ends 8 px above the row) | 13 of 13 / 15 of 15 covered (cover 4 px) = RED ✔ |
| iPad 1180x820 run 1 / 2 | 0 of 7 / 0 of 8 (kpbh 54 px, 8 px clear) | 0 of 8 / 0 of 7 (4 px clear) |
LOOK (my shots, scratch, deleted): Fold «Chơi thế nào · trang 3/4» — the fact list ends at «y phục, trang sức; sáng» with a clear band above «Bỏ qua lời dặn / Tiếp», the rest scrolls inside the column, nothing under the buttons ✔; iPad same page — same, clear gap ✔; Fold «Sang buổi» 12/12 — picture + short text, buttons clear ✔.
Laws: 9 (kit part in place) ✔ · 10 (text never under the button row; frame unchanged) ✔ · 11 (every .kpdlg through the one fit pass; scan walks every coach card) ✔ · 12 (Fold + iPad) ✔ · 14 ✔ · 4 (measured, no typed px) ✔.
### VERDICT: ★ RV PASS 7d003faf. Lands ON its base lb1-67 line (one commit on 523bfe40) → LB-1 restacks it on the current lb1-67 restack (LIVE 32d2c3f5); I carry-check. Perf: author ×3 neutral vs base; land waits the stack's perf line.

## HANDOVER (03/12 ~05:10Z; B-RV-18 ROLLS at ctx 45 % (START ~6 %, roll line 46 %), depth 8 = limit) — for B-RV-19 (Foreman B c8 = session_01N1tNP3rZY3vS5io8LfsCgR opens it)
LIVE 32d2c3f5 (= a2299a71 F-LAW2-FAM2 + lb1-60 test-only). Carry rule: sorted-line source delta md5 (excl. built index.html / sw.js) of a restack on the new LIVE = the reviewed / earlier carried one; FF of LIVE; 0 removed (except kit-wear-row.js, retired on purpose by union B). For a restack that STACKS two units editing the same lines (e.g. lb1-71/76 union B + KPPB) use the 3-way per-file check over the common base (CARRY CHECK 4).
DONE (verdicts, all in this file):
- ★ RV PASS: KPPB r6 e42a0c0a (REVIEW 1; QC-4b PASS → LAND READY; CDN img/ACTS.json push = MAIN go-live step) · K-PDLG-BTNROOM 7d003faf (REVIEW 3; one commit on lb1-67 → LB-1 restack on the lb1-67 line, carry check OPEN).
- ✗ FAIL: test-stale-harness 3af4dd5e (REVIEW 2; NEWLIFE-5 accepted all 4 points; rework = a NEW seat via Foreman B; branch not to land).
- LAND lines: union (B) ce849552 (perf ×3 + keeper OK), K-CARD-KEEP 7b8b7836 (QC-4b), veil-keep 3cd592f0 (QC-4b delta).
- Carry checks 1–5: current carried set on LIVE 32d2c3f5 = lb1-72 (union B) · lb1-73 (coop seed3 stack) · lb1-74 (card-keep) · lb1-75 (ladder + end-fit PAIR — never land 63/K-PIC-LADDER alone; lb1-64 alone was never reviewed) · lb1-76 (union B + KPPB r6) · lb1-70 (veil-keep, on a2299a71 — needs its 32d2c3f5 restack check) · lb1-65 / 66 / 67 (on a2299a71, carried; check their 32d2c3f5 restacks). All wait ONLY their perf lines (QC-4b / QC-5 / QC-2b / PK-8).
- K-TB-FIT 9b479bb8 was RV-15's (RV-15 REVIEW 9 FAIL); r2 from keeper 28 comes to this seat (Foreman B c8 03:15Z).
OPEN (successor): (a) carry checks of every new LB-1 restack (veil-keep, lb1-65/66/67 + K-PDLG-BTNROOM on 32d2c3f5); (b) K-TB-FIT r2 (keeper 28) — check REVIEW 9 FAIL item in reports/b-rv-15.md, topbar-box-gap.js branch vs LIVE Fold + iPad (test sets the weather word + render only, measures; no self-heal seen in r1); (c) union (A) review/lb1-43-union-l90 when B-UNION-2 sends RV READY; (d) stale-harness rework when its new seat sends RV READY (check: ONE lib = PK-7's dev/test/lib/pend-open.js, player-way clear, S-portrait red); (e) any keeper 27/28 / AUDIT-1 / PK-8 RV READY.
SETUP (this container; a new one recreates): worktrees /home/user/wt/{ho (handover, detached on origin tip), live (LIVE a2299a71 built), kp (lb1-71 built), br (btnroom 7d003faf built), b67 (lb1-67 built)}; scratch /home/user/wt/out. hopush.sh exists but FAILS when the remote handover branch is rewritten (shallow → add/add on every file) — use: fetch +ref, `git checkout --detach origin/<handover>`, append, commit, push (what I did from 04:40Z on).
LESSONS: (a) dev/test/ui-tour-states/lib.js serves the site from the SCRIPT's tree (__dirname): an A/B must run each worktree's own copy of the scan; (b) a «new» test lib must be grepped on review/* not only main (stale-harness collided with PK-7's pend-open.js); (c) act-art-scan needs ACTS_JSON=<tree>/dev/art/manifests/ACTS.json (CDN copy lacks branch keys); run it alone — EMPTY pictures appear under load; (d) kit-person-panel SEED does not pin the world; an iPad random-card «kppv» scroll shows on LIVE too (~1 in 4–10 runs); (e) a background job's default 30-min limit kills long scan chains — pass a longer timeout.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.)
