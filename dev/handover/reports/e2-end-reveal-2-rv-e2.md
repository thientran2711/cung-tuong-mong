# e2-end-reveal-2-rv-e2 — review of review/e2-end-reveal-2 c2ff7304 (reviewer RV-E2-85 session_01DgYSWpE5tneRHzP6fJqH33, opus, for FOREMAN E2 ROOT c4 session_01DgYSWkrVnn5ySqaAXyTKyL)
START_CTX ~3 % · depth 5 · NOT the author (author E2-END-REVEAL-2 session_01DgYSWmgKP4GdyDrgVbY6fm; first author E2-END-REVEAL; prior review RV-E2-84 FAIL 1).
PRIORITY #1 CHECK: OD 02/12 ~13:35Z (ENDING REVEAL) + OD 03/12 ~03:05Z «LOOK OK K-END-REVEAL» + OD 03/12 ~03:15Z ONE SIZE TABLE | main LIVE edf4bf77 → 6d5babcd during review: BAL.endc (jbalge.js), jendcard endDirOf, j32 over() + deathChain, jpq pqDoom/pqClan | review/* e2-end-reveal-2 c2ff7304 (fix of RV-E2-84 FAIL on e2-end-reveal-rv-e2 c005ef6a) | claims RV-E2-85 = this seat.
KIT CHECK: reuses kitEndReveal (K-END-REVEAL, KIT §91.8) unchanged, §91 end card, j93 kitInk; kit-std-scan (quickcheck hook 96): total 0 (baseline 28).

## VERDICT: **PASS 3c800190** (review/e2-end-reveal-2-rv-e2; descendant of LIVE 6d5babcd ✓)
= c2ff7304 + merge LIVE edf4bf77 (035a75e6) + one small reviewer fix (2bdba1b5) + merge LIVE 6d5babcd (3c800190). Both merges: conflicts index.html / sw.js only (built) → rebuilt, no logic edits.
Note for the lander: the branch carries B's kit base jendrev.js (K-END-REVEAL); B TRAIN lb1-train-1 (holding K-END-REVEAL) failed QC-5 per FOREMAN E2 10:54Z → land after / with B's kit part, never ahead of it. SIZE: **PENDING B kit keeper «SIZE OK <sha>»** (no size typed anywhere in the E2 delta — not my FAIL).

### Reviewer fix (small, 2bdba1b5) — law 3 / 7, whole group
- Found: the jpq «Ban chết» ending (pqDoom → over(t = `${txt} Tội mưu hại X: ban lụa trắng. ${pqClan}`)) ends its own text on the clan ledger sentence «Nhà Đại tướng quân bị liên lụy: cha ngươi bị cách chức, thế lực nhà Đại tướng quân -30, các phi tần nhà Đại tướng quân Danh -8.» → that ledger became the gold epilogue line on the painting (seen in run 1). A stat row is the card's result row, not an epilogue.
- Scan (law 11): every over()/die()/kcEndDo/kc2End call text in dev/build for a signed-number tail (`-${`, `+N`, pqClan, lwOther): only jpq:72 carries one.
- Fix: jendrevw endRevArgs ① own-text candidates skip a sentence holding a signed number (`/(^|\s)[+\-−]\d/`); then Ban chết reads «Tội mưu hại Hoàng hậu: ban lụa trắng.» (checked in page with the real ledger text). Test: new assert «(A) no epilogue line is a stat ledger» (FAILs on the mutant build). No new words.

## CHECK (1) — RV-E2-84 item 1 fixed for all endings
| check | result |
|---|---|
| order: own last sentence → earned-title legacy → death cause row → direction opening | PASS — read jendrevw endRevArgs: `own[last] \|\| leg \|\| (dead: cause \|\| t) \|\| L[0] \|\| t \|\| fate` |
| 351/351 endings (176 grand · 103 rare · 48 closure · 17 home · 7 death) reveal exactly once | PASS (3 runs) |
| shared by ≥3 endings with different titles | 0 lines / 0 rows (BEFORE 87–99); distinct 343–345/351 (random passages) |
| mutant fails | PASS — build with `line=L[0]\|\|own…` (old behaviour): 8 lines / 85 rows shared, assert FAIL, exit 1 |
| no t="x" | PASS — harness feeds real text per call site; thin-line check (<2 words / <6 letters) in place |
| never contradicts the ending | PASS — read every grand/rare/closure/home row: line = that ending's own payoff (e.g. dtq_bien_1 Nữ tướng Nhạn Môn → «…lính Nhạn Môn hát về một nữ tướng…»); stay→death rows use the earned-title legacy; deaths their cause row. Only defect found = the stat ledger (fixed above) |
| no new words (law 7) | PASS — 311/351 lines found verbatim / in chunks in dev/build sources; the other 40 are templates filled with the harness stub NPC name (author note a) or GE data, checked by eye; no %, no odds word typed |

## CHECK (2) — RV-E2-84 passes still hold on the merged branch
| item | result |
|---|---|
| co-op own life / stand-in | PASS — wrapper unchanged since c005ef6a (diff = endRevArgs body only): own seat over() → one reveal; CW.ctx stand-in → none. coop-one-world hook A/B: rv 2/2 PASS, LIVE 2/2 PASS (quickcheck's one FAIL «merge differs: S.court.tq» = flake, not reproduced) |
| old saves | PASS — (C) LIVE end-card save → no replay; LIVE in-play save → ends → ONE reveal (vs LIVE edf4bf77 and 6d5babcd) |
| wrapper order | PASS — jendrevw still last in assemble.py, after jrebirth |
| kit unchanged (law 9) | PASS — no CSS/DOM/size in jendrevw; jendrev.js = B's base unchanged |
| law 4 kicker | PASS — `K.ge && H.indexOf(K.ge)===0`, words from BAL.endc.rev.kick; minW = BAL.endc.rev.minW |
| dupfn | PASS — 173 names / 452 defs = LIVE 173 / 452, no new clash (endRevArgs in the IIFE) |
| devices | PASS — e2-end-reveal (B), real taps, Fold 755x1000 + iPad 1180x820 × giu · quyen · roi · theo · ht · tu · long; looked at every shot: painting under the top bar, kicker + gold title whole (Fold «Cùng người du ngoạn thiên hạ» 2 lines), longest line 3 lines Fold / 2 iPad above «Một kiếp nhìn lại», no overflow; summary cards open after the tap |
| quickcheck --runs 3 vs LIVE edf4bf77 | open 3331 ms · old save ok · kit-std 0 · button-crawl PASS · one-core PASS. Red rows all A/B'd: 93 press-keep «Tuyển chọn · Cúi đầu chờ xét» row covered by #kveil — LIVE fails the same row (1/4), rv 1/5; 92b look-family rv 2/2 PASS, LIVE 2/2 PASS; 50 coop above |
| perf (interleaved, 4 sets × 3) | render new/LIVE 332/277 · 257/314 · 278/382 · 300/356; tab ≈ equal; buổi 4085/1943 · 4593/2390 · 2071/4319 · 2734/3074 → pooled median 3336/2510 ms (limit LIVE+1500 = 4010: PASS); day-life tasks>200 and longTaskMax >5000 exceed the ceiling on LIVE runs too (LIVE 77/82/83, 5619–5882 ms) = box noise. The delta only runs inside over() + one body-class selector → cannot touch a buổi |

## Laws touched
1 PASS (co-op) · 3 PASS after fix (clear named result) · 4 PASS · 6 PASS (real paintings load, 1536 px; 6 C END-DIR-ART still wait) · 7 PASS · 9 PASS · 11 PASS (whole group: 351 endings + call-site scan) · 12 PASS (Fold + iPad looked) · SIZE PENDING B.
Shots (not in git, not uploaded — E has no Cloudflare key): /home/user/wt/rv85-shots2/{755x1000,1180x820}-{giu,quyen,roi,theo,ht,tu,long}-{1-reveal,2-card}.png.
Open (not mine, unchanged): RV-E2-84 author-call 1 (death = ink + reveal, 2 scenes) → KIT REQUEST question for MAIN/B.
