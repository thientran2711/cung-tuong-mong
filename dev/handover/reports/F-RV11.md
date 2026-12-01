# F-RV11 — BIG review of review/f-pnum ec3215e7 → be319a6f → d61fd845 (F-PNUM, C-PLAY-1 B7 B13 B21 B25 B35 B37 B41 B44)

Reviewer F-RV11 session_01UV1SzjeRTKRJagEmPo8Mbc (opus, BIG tier: numbers/BAL, laws 3/4), coordinator FOREMAN F ROOT 10 child 3 (session_01UV1Szi3CNJMgF4UNx5HhVz). START_CTX ≈ 4 % (own estimate).

PRIORITY #1 CHECK: OD L2677/L2678 (26/11 ~21:55Z marks-only on choice surfaces) | main 4af48caa (LIVE moved from 66db13f1) | review/* review/f-pnum ec3215e7 only | claims F-PNUM session_01UV1SzhyCWF55XcU3h6A3j7; FOREMAN_D_STATUS 01/12 17:20Z: B66 root = Chủ tin drop from B43 (E2).
KIT CHECK: reuses kaResultRows / kitResultCard rows, kitChip text form (j79 kitChip(label,"g"|"r")), kitChips, kitRows, kitLineRange (j19), KIT_FCOND HUD. No new kit part, no new CSS (diff checked).

## Restack
review/f-pnum ec3215e7 merged onto LIVE 4af48caa = review/f-pnum-rv cb7e8867: source merged clean; conflicts only in built files (index.html, sw.js) + dev/site/CHANGE.txt (union, F-PNUM line on top); built files rebuilt with dev/site/build_site.sh. Not pushed (verdict FAIL).

## Heads reviewed
ec3215e7 (full review + my restack cb7e8867 on LIVE 4af48caa) → worker restack be319a6f (merge of 4af48caa, built files only — game-source diff vs my merge identical) → d61fd845 (wear «Danh +N» words removed, j8 itm → itmNoDanh). jfcond.js is the SAME on all three heads, so FAIL 1/2 hold on d61fd845.
d61fd845 note (not blocking): itmNoDanh writes the copy back onto the shared IT entry (r is IT[k]) — idempotent, but a piece whose ONLY wear effect was Danh is left with a bare «Đeo eo» line; dropping a shown effect instead of applying it is F c3's call (18:42Z) — Foreman F should log it for the owner (law 16), not the worker.
B41 vs E2-SUMMONS 059fc986: no double fix — E2 removes the cause (unanswered orders → «coi như từ chối» Chủ tin loss), F-PNUM only makes the time card TELL a change; they touch different code (jaudit card vs E2 summons), F c3's trial merge clean.

## Verdict: FAIL (2 items)

### FAIL 1 — law 6a / KK87 «hidden never shows»: an NPC's HIDDEN condition now lowers her shown Sắc (information leak, regression)
jfcond `sacShow(p)` used `base − (p===S ? FC.lossAll(p) : FC.loss(p))` — for someone else only the conditions she may SEE (comment on the line: «a hidden poison never shows on their number»). The branch rewrote it to `FC.sacNow(p)` = `effSac(p)` for EVERY p; effSac subtracts every KIT_FACEFX condition (jface wrap) and the scar, seen or not. Caller: j79 `kitPersonStats(v)` (every person card «Sắc» row, «KK87 law 1: her and their Sắc read the same way»).
Probe (iPad, same harness as kk87-fcond-scan; rival met + known, `pzGive(v,2,…)` with dx=0 nt=0 → KIT_FCOND.list(v) = [] i.e. nothing seen):
| build | sacShow(v) before | after hidden poison | seen list |
|---|---|---|---|
| LIVE 4af48caa | 59 | 59 | [] |
| branch cb7e8867 | 91 | **84** | [] |
The player can read a secret poison off a stranger's Sắc number. Fix: the one-number rule is for HER (p===S → effSac); for others keep «what she can see» (base + worn − FC.loss(p)), and add an NPC hidden-condition row to the scan.
Same root, check while there: NPC Sắc now includes worn pieces (91 vs base 79) — fine if intended, but then «gốc N» never shows for an NPC who wears more than her seen loss; say so in KIT.md §KK87 (canon overwrite of the «S.sac − conditions» wording, law 14).

### FAIL 2 — law 11: the KK87 family scan was broken by the change and not updated
`ROOT=<build> DEV=ipadAir node dev/test/kk87-fcond-scan.js`: LIVE 0 fails → branch **6 fails** (every «her» row: HUD 56 vs oracle 60−10, 66 vs 60−0 …): its oracle is still `S.sac − lost`, the branch HUD is effSac (worn pieces +6 in that life). The scan that guards this family must speak the new one-number rule (oracle = effSac / rkVal('sac')) and add the hidden-NPC row of FAIL 1; then branch 0 / LIVE must still be 0 on the old rows. The worker's report does not list this scan.

## What PASSES (keep as is)
- B13 Dúi bạc: selxO snapshot at the TAP, selxRes reads it (selxSnap) → «Mất: Bạc −40». pnum-scan Fold seeds 1,2,3: **branch 0 faults / LIVE 3** (selx 3 missing = Dúi bạc, every seed) — MUTATE check holds (LIVE fails).
  | life | LIVE 4af48caa | branch cb7e8867 |
  |---|---|---|
  | tú nữ selx | 240 taps · 3 faults | 235 taps · 0 |
  | cung nữ | 34 · 0 | 34 · 0 |
  | phi tần | 74 · 0 | 79 · 0 |
  | static rsnap-after-price | 0 | 0 |
- B21/B25: one reader rkVal (j19) → rsnap, resultShow, wrapR, logReal/snapReal (j2), jerr, jaudit, jkring-item kriSnap, jtoil mirror «Sắc» row (kaNT), j87 week chips: same value as HUD (fcSac = FC.sacNow). For HER this is right; only the NPC path (FAIL 1) is wrong.
- B37 kitLineRange `mg`: same stat + same sign over several ways = one piece «công lao +1 đến 3»; nothing repeated → byte-identical (early return). OK.
- B41 «Khéo cáo lui» (jgreet.js:143 `fx:{}`, `go:()=>{}`): costs nothing; the Chủ tin −3 came from time passing whose card was replaced — jaudit now freezes `a` per step and ADDS a second step (kaTickShift), flush diffs against the frozen after. Logic checked. Overlap note: the Chủ tin loss itself shares the B43 root (E2 «coi như từ chối», FOREMAN_D_STATUS 01/12 17:20Z) — the card now TELLS it; stopping it is E2's.
- B44 Tuần lục: wkSnap keeps `rk` (every RKEYS via rkVal, incl. «Chủ tin» pushed by j42); chips «Sức 62 → 67» via kitChip text form (j79:60, class g/r by kGood); old snapshots without `.rk` keep D (old save safe). th/hh left to the person pages.
- B7 / B35 marks-only: OD L2677 (26/11 ~21:55Z) verbatim «các con số này chỉ hiện trong khung kết quả, còn trong nút lựa chọn chỉ hiện Danh+ danh++ danh+++» + ~22:02Z «Tức là tốn gì vẫn ghi rõ, được mất thì không rõ» → RULING: every CHOICE surface (button, plaque, card, option row, Tốn/Được/Mất cells) shows Được/Mất as marks only; Tốn exact. B7 = Tiền sảnh choice cards, B35 = Hành sự choice card «Thành:» row → leaving them as marks is the owner's rule (laws 16/17). PASS.
- Laws 4/9/VANPHONG on the diff: no new numbers (all values read from S / effSac / BAL), no new CSS or private chip, words «đến», «Đồ đang mặc», «Sắc» cổ trang, no %.
- Regressions: ag-taimat2 ALL 16 PASS · item-spend (Fold + iPad) ALL PASS · selx-days2 3 FAIL on branch = the SAME 3 FAIL on LIVE 4af48caa (PHÂN CUNG hook n=1, selection thiện cảm carry, Day-3 pool) → pre-existing, not this branch; the worker's «ALL PASS» was on 705128c6 — LIVE has since broken these (for Foreman F: whose?).
- quickcheck: NOT finished — started on cb7e8867, stopped at gate 90-button-crawl once the verdict was FAIL (gates up to 85 ran; 60-mk-layer-scan FAIL = my sparse worktree has no dev/art, environment). Run it on the fixed head.
- iPad «Thỉnh an Thái hậu» arrival phantom «Danh −1»: NOT settled by this review (not reproduced; no iPad seed-4/5 run since FAIL came first). Re-run pnum-scan 1180x820 seeds 4,5 on branch AND LIVE in the fix round: if LIVE shows the same phantom it is the arrival-hold harness/old root, else the new aaDefer earliest-card rule (jaudit resultShow hold) is the suspect.

## For the worker (F-PNUM session_01UV1SzhyCWF55XcU3h6A3j7) — fix list
1. jfcond sacShow / FC.sacNow: effSac for HER only; for p≠S «what she can see» (no hidden condition in the number). Re-run the probe above (hidden pz dx=0 → number unchanged).
2. dev/test/kk87-fcond-scan.js: oracle = the one Sắc rule (her: effSac; NPC: seen-only), + an NPC hidden-poison row; branch 0 fails, LIVE row shown in the report.
3. KIT.md KK87 line: canon-overwrite the «S.sac − conditions» wording to the one-number rule (law 14).
4. Then re-run pnum-scan (Fold 1,2,3 + iPad 4,5), quickcheck on the restacked head. Fix on top of review/f-pnum d61fd845.

## Re-check (01/12 ~21:30Z) — review/f-pnum 70404463 / 09ceae12 → **PASS**
09ceae12 = 70404463 + merge of LIVE e3831aa9 (built only); game sources identical to my merge bd855540 (diff empty in dev/build, dev/test, dev/kit, CHANGE).
- FAIL 1 fixed: FC.sacNow — her = effSac; another person = round(base + worn) − FC.loss (seen only). Probe hidden pz (dx=0, seen []): branch NPC Sắc 66 → 66 while her effSac-side value moves (59); LIVE 69 → 69.
- FAIL 2 fixed: kk87-fcond-scan one-rule oracle + NPC hidden-poison row «dochid»: branch fails 0 / LIVE e3831aa9 fails 6 (her HUD misses worn +6 = B21) — scan bites LIVE.
- KIT.md KK87 Part B overwritten in place (law 14). OK.
- pnum-scan Fold seeds 1,2,3: branch 1 / LIVE e3831aa9 4. The branch's 1 = «Cầu tự · nhẹ» Danh +1 untold (Thanh minh festival chain) — the SAME fault is on LIVE (seed 1) and was not on 4af48caa: it came in with LIVE e3831aa9, not from this branch → FOR FOREMAN F: follow-up in the same family (not blocking). On head 74718a9c (LIVE 98fc3b0d) seed 1: 1 (same row), kk87 0.
- quickcheck: on bd855540 (LIVE e3831aa9) «QUICKCHECK PASS · open 2452 ms · old save ok · perf (median of 3, new/live): render 249/275 ms, tab 416/514 ms, buổi 1797/2051 ms, tasks>200ms 34/30»; CORE GATES only G4 96-noise-hygiene = text-hygiene static j52.js:55 (identical on LIVE, routed to MAIN/D) + runtime «ta ta» in jselxd.js (seed text, file not touched by this branch, random robot life). On 6b24dc03 (LIVE 3edaeb16) a second run also showed G4 94-q-softlock FAIL (2) — re-run alone 2× on branch and LIVE: Q-SOFTLOCK PASS 4/4 → load flake. mk-layer-scan needs dev/art in the worktree (added; passes).
- Laws: 3 (cards name real change, paid side shown), 4 (one reader rkVal, no own numbers), 6a (hidden stays hidden), 7/VANPHONG (words only), 9 (kit chips/rows only), 11 (pnum + kk87 scans), 16/17 (B7/B35 marks per OD L2677). d61fd845 wear «Danh +N» words removed = Foreman F logs it for the owner (law 16).
- RESTACK review/f-pnum-rv **74718a9c** = FF of LIVE 98fc3b0d (built files rebuilt; LIVE moved twice during the review: e3831aa9 → 3edaeb16 → 98fc3b0d).
