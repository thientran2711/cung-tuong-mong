# RV-E2-37 — review of review/e2-parity-fix 9281bfb7 (side patch for LE-1 bundle 2)

RV-E2-37 = session_01DgYSWmZnUPC4iJ9Pd29vqF, depth 6 of 8, START_CTX ~3 % (get_session reads 0; own estimate). Reviewer for FOREMAN E2 c5 (session_01DgYSWq3grLdZrSyLcutQah). Not the author (author E2-PREG-TAPS session_01DgYSWpGM4pcfs1xT8mGBrL).

PRIORITY #1 CHECK: OD law 1 (two-way) + law 4 + E2 c4 RULING 30/11 20:47Z «NPC gets the same as her» + E2 c4 RULING 30/11 21:42Z (amRise obeys roomFor; cap untouched) | main LIVE b8f2bd02: jagmaid.js amRise/srvRise wrapper, j27.js:56 roomFor cap gate, jtwoway.js:54 TW pray, jagacts2.js:37/95 cx2:fert | review/e2-parity-fix 9281bfb7; review/le1-bundle-2 1086961a (carries 9281bfb7 byte-identical in the 4 touched source files, restacked on LIVE) | claims E2-PARITY-FIX row (RUNNING); e-n3-thai report (Cầu tự set). Author report dev/handover/reports/e2-parity-fix.md: NOT FOUND on the handover branch at review time (commit message used as the report).

KIT CHECK: no UI touched (no kit part, no chip/row/frame, no player-visible word changed) — kit-std-scan not applicable.

Size: BIG (rules / promotion / NPC agent), 6 files, +21 / −12.

## VERDICT: FAIL 9281bfb7 (1 blocking item; (A) gt2/gt3 and (B) amRise cap are correct and proven)

### FAIL list for the author
1. **Law 1 masked in the scan map — «Cầu con · nặng» has no NPC road** (dev/tools/role-parity-scan.js:38-40, `KEYLAB["pray"] += ["Cầu tự","Cầu con"]`).
   Her «Cầu con · nặng» (jgthai.js:100-103) = ONE tap, cost BAL.gthai.cau {bac 70, suc 10}, odds od(BAL.tw.g.prayO 50 + cau.oB 20 = 70), win → pray AND fert for cau.m = 3 months, fail → fert BAL.ag.cx2.fert.m 3 months.
   The NPC holds only TW «pray» (jtwoway.js:54: 2 months = BAL.tw.g.pray, odds 50, req blocks while fert>0) and «cx2:fert» (jagacts2.js:95: 3 months). No NPC act reads BAL.gthai.cau; no NPC can ever get pray 3 months, nor the 70 odds, nor the fail fallback. Mapping the label to the `pray` key makes the scan print SAME for a result the NPC cannot reach — exactly the kind of masking this review was told to rule out. (Pre-patch the scan reported it honestly as P-ONLY ×8.)
   Fix (either): (a) give NPCs the same nặng deed — one `agRunReg("cx2:cau", …)` + provider row in the jagacts2 cx2 table (ok: !preg && !(pray>0&&fert>0)), reading BAL.gthai.cau / prayO+oB / fert fallback exactly like cauActs (better: one shared builder for her and them, law 4), and map «Cầu con» → `cx2:cau`; or (b) a Foreman E2 ruling that it is exempt, written as a row in dev/tools/role-parity-exempt.json with the reason. Not (c) a label alias onto `pray`.
2. (same family, law 11; fix together with 1) **«Cầu tự · nhẹ» is a second code path, not «SAME»**: her nhẹ (jgthai.js:95-96) is locked only by `S.pray>0` and writes `S.pray=g.pray` itself; the NPC's TW pray (jtwoway.js:54) also refuses while `fert>0`. She can pray while the Thái y medicine runs, an NPC cannot. Either her nhẹ calls the TW pray rule (one function → true SAME) or both gates match; then the KEYLAB alias for «Cầu tự» is honest.

### What passes (proven)
- **(A) jgthai NPC Giữ thai, no `!v.hidden` gate**: her gtActs (jgthai.js:89) has no hidden gate; the NPC provider now offers gt2/gt3 the same way. Precedent: the NPC Nhẹ «cx3:anthai» (jagacts3.js:68/85) already ran with no hidden gate on LIVE, and the NPC result text goes through the same p3Run/agent runner as every NPC deed — no new reveal path. Family scan (law 11) `grep v.hidden` over jag*/jtwoway/jgthai/jpregroads: no other NPC act gated on hidden. Scan: gt2/gt3 P-ONLY ×16 (t1–t7, hh) → 0.
- **(B) amRise obeys roomFor** (jagmaid.js:88-89): same gate as her srvRise wrapper (jagmaid.js:132); no seat → amFav (maid stays, favoured, words only when she can see it). All 6 runtime callers (jagmaid.js:104/153/158/159, jsrvroad.js:60/61) already checked roomFor first, so live play does not change; the gate closes the direct-call hole inside the core. Runtime proof (my script, 5 seeds, Fold 755x1000, new build; start world 11 people vs cap 8):

| check | OLD 34120ace | NEW 9281bfb7 |
|---|---|---|
| no seat: NPC maid amRise → new consort | YES (over cap: 11 → 12) ✗ | no; m.fav set, still in staff ✓ |
| no seat: her srvRise → leaves maid life | no | no ✓ |
| live count after no-seat rises > cap | yes ✗ | no ✓ |
| one free seat: NPC rises / she rises | ✓ / ✓ | ✓ / ✓ |
| page errors | 0 | 0 |

  Old-build FAIL → new PASS for the new gate. Law 1 both ways ✓.
- **Cap number untouched (law 4)**: the patch does not touch jbal*.js; BAL.harem.cap = 8 (CONC-UP4, jbal.js:72) on 34120ace and 9281bfb7 alike (LIVE still 20). The scan/test only raise it inside the test world for one rise and restore it in `finally`.
- **The «free seat in the TEST world» is not masking a gap** (brief point 1). Scan on the new build WITH the seat (B) vs WITHOUT it (C, scan copy with `capUp` = no-op): every non-«up» row identical (0 differ). «up» 18 (B) → 369 (C) only because in C neither side rises (promo.me.ok=false, promo.npc.ok=false — which is the correct law-1 result with no seat), so the «up» column compares a maid against an existing consort (184 PROMO-me-onlyBorn + 28 onlyRisen + 129 N-ONLY + 28 P-ONLY = measurement of a rise that did not happen). Old build (A) had 371 «up» rows for the same reason on her side only (NPC rose over cap, she could not) — that asymmetry is what (B) removes.
- **The remaining «up» rows (brief point 3)** — 18 in B; vs the open list 9 fresh (staffUp, hh:reward, Răn dạy, Thêm người hầu, Trả về Nội vụ phủ, Xin ghi công, Điều đi việc ngoài, N drop, PROMO-npc-onlyRisen drop). Same scan on LIVE b8f2bd02 (D): every staff-era row is on LIVE (same rows in t1–t7/hh = mirrors) ✓. NOT on LIVE: `up N-ONLY drop`, `up PROMO-npc-onlyRisen drop` (also `hh P-ONLY label:Thăng phẩm`, `maid N-ONLY maid:beside`) — all four already in the bundle base 34120ace scan (A), so not made by this patch; they came with bundle 2 → **FOR LE-1** (not this patch's item). LIVE promo is clean (onlyRisen [] both).
- role-parity.test.js on the new build: 2 FAIL, both pre-existing (A has them): «no NEW gap» (73 rows outside role-parity-open.json; the staff-era family is on LIVE too) and «NPC promoted maid = born clone» (drop, bundle base). riseCore numbers ok (Sủng 23 / Danh 5 / Bạc 20 / old-master want, her + NPC), both promotions ok, 0 page errors. Note: role-parity-open.json can trim `up:P-ONLY:cx3:hire`, `maid:N-ONLY:maid:accuse` (now closed).
- Laws 2/3/6/7/9: no button, word, odds or UI change. Law 4: no number added (the gate reads roomFor/BAL.harem.cap). Law 6b: no person made beyond the palace rooms.
- Quickcheck on 9281bfb7: step 1 «own build» PASS (dev/build assembled = committed index.html except the CTM_BI build line); the full run (perf A/B vs LIVE) did not finish inside my 15-min bound on this box (killed, worktree restored) — NOT RUN; to be run in the re-review after the fix (patch adds one roomFor() call per amRise; all callers already made that call, so no perf risk is expected, but it is not measured).

Scans (scratch, not in git): A = old build + old scan, B = new + new scan, C = new + no-seat scan, D = LIVE + new scan; runtime cap script. Worktrees removed after the verdict.
