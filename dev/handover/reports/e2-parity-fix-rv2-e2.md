RV-E2-50 = session_01DgYSWnD1MYRYg5ZuWCui8t, depth 6, START_CTX ~3 % (own estimate; get_session used_tokens reads 0)

# RV-E2-50 — re-review of review/e2-parity-fix 8aad9f31 (r2, E2-PARITY-FIX-2)

RV-E2-50 = session_01DgYSWnD1MYRYg5ZuWCui8t, depth 6, START_CTX ~3 % (get_session used_tokens reads 0; own estimate). Re-reviewer for FOREMAN E2 (c5 session_01DgYSWq3grLdZrSyLcutQah → c6 → c7 → c8 → root session_01DgYSWpT1GTKx722DqbNmqB). Not the author (E2-PARITY-FIX-2 session_01DgYSWkpvnFTcwcApscLQa6).

PRIORITY #1 CHECK: OD law 1 TWO-WAY (OD:L33, L1534) + law 4 + E2 c4 ruling 30/11 21:42Z (amRise roomFor, cap untouched) + E2 c5 ruling 01/12 01:04Z (no exempt row; one Cầu con deed for her and NPCs) | main LIVE 482f9c25: jaudit.js dbNeed/dbDo + servRanks wrapper (npcWhy dbPromo), jagday.js npwAsk (`tgt:r.t`), jtwoway.js TW pray, jsrvroad.js «Thăng phẩm» row | review/e2-parity-fix 8aad9f31 (= le1-bundle-2 1086961a + fix + LIVE da09b0f4); e-n3-thai-rv-e2 bfccc456 (bisect) | claims E2-PARITY-FIX-2; RV-E2-37 FAIL (9281bfb7); E2-PREG-TAPS-2 owns hidden gt2/gt3 (not touched).

KIT CHECK: no UI part touched (no chip/row/frame/button style, no player-visible word changed by the fix or by my reviewer fix) — kit-std-scan not applicable.

Size: BIG (rules / NPC agent / promotion). Branch **review/e2-parity-fix-rv2-e2** = 8aad9f31 + merge LIVE 482f9c25 (93901ae9; only index.html / sw.js conflicted, site rebuilt, dev/index.html = assemble output) + reviewer fix f169fb57 + merge LIVE 9cc0b52a (e8fe26e4; LIVE moved during the review: assemble union + jev3 last, j1 = bundle E2-LDX-W0 fmt + LIVE EV-POP-CLAMP apply, jbal2 kitReach ghostMs + kidHarm, CHANGE both sides; site rebuilt). Foreman E2 c7: no further LIVE chase (LIVE now f6fbea44; LE-2 restacks).

## VERDICT: PASS e8fe26e4 (review/e2-parity-fix-rv2-e2; descendant of LIVE 9cc0b52a) — with one reviewer fix (law 1, jaudit NPC «Thăng phẩm» road)

## Reviewer fix (law 1, found while checking brief point 2 «does the NPC really get the same promotion path»)
**jaudit.js:66 — the NPC master's «Thăng phẩm» road never ran (LIVE too).** The servRanks wrapper did `const o=npcWhy("dbPromo",{p,L});const s=o&&o.t;`. But npcWhy/npwAsk returns `{kind,who,tgt,why,place,flag,s}` (jagday npwAsk: `tgt:r.t`), so `o.t` was always undefined and no NPC master ever reached dbDo. The branch's new scan key srv:promo (SAMEK «one dbDo for both») would print SAME over that dead road. Fix: `const s=o&&(o.tgt||o.t);` (one token, same BAL, same dbDo/dbNeed gate, same cooldown BAL.ag.why.cd.dbPromo 12).
Family scan (law 11): all 70 `const x=…npcWhy(` result readers in dev/build/j*.js checked for fields outside {who,tgt,why,place,flag,s,kind} → the only real hit is jaudit.js:66 (j75 TP / jagknow r were false positives: not npcWhy results).

| runtime probe (Fold, 12 servRanks rounds, every NPC servant 1 below her master's phẩm cap with merit BAL.dbMerit + loyalty ≥ BAL.dbLoyal / trust, master bạc 2000) | LIVE 482f9c25 | head before fix 93901ae9 | head f169fb57 |
|---|---|---|---|
| eligible NPC servants (dbNeed all ok, loyal ≥ trust) | 180 | 180 | 180 |
| NPC dbDo calls | **0** | **0** | **6** (bạc road) |
| NPC servants that rose a rank | 0 | 0 | 5 (1 failed roll) |
| her vừa row in the same state | «Thăng phẩm lên Cung nữ nhất đẳng» | same | same |
| page errors | 0 | 0 | 0 |

The fix enables a designed road; it does not move scan draws (role-parity.test on 93901ae9 = the same rows as f169fb57).

## (1) ONE Cầu tự builder — PASS
- Code: jgthai cauNhe(p) = TW.pray req / o / run + twCost("pray"); cauVua(p) = BAL.ag.cx2.fert; cauNang(p) = BAL.gthai.cau (cost, odds odA(p, prayO + oB), win pray+fert cau.m, fail fert cx2.fert.m). The NPC provider agReg("consort","cau") goes through p3O(cauNang(v)) and the runner agRunReg("cx3:cau") through p3Run(v, cauNang(v)). The «Cầu con» KEYLAB alias is gone (only «Cầu tự» → pray, now true: one function). Her nhẹ odds od() ≡ odA(S, …) (j1 `function od(b){return odA(S,b)}`), so her odds are unchanged.
- TW.pray.req now = !(pray>0) for both (the old NPC-only fert lock removed) — one gate, matches her old gate.
- cau-parity.test.js (Fold 755x1000 + iPad 1180x820): **old 1086961a 12 FAIL → head ALL PASS** (rerun by me; again on e8fe26e4).
- Natural run (bot life, Fold, seed 3, 30 days ≈ 10 months, no forcing): an NPC chose **cx3:cau 3×**, e.g. «Lương Anh Ninh» bạc 290→220, Sức 93→83, fail → fert 3 (pray 0) = BAL.gthai.cau 70/10 + cx2.fert.m 3; the text names her (law 3/6b). Longer parallel runs crashed the renderer under load (6 browsers), not the game; one LIVE life to 80 months had 0 cx3:cau (no such deed on LIVE) and 0 NPC dbDo (the bug above).

## (2) The 4 bundle-2 rows — bisect verified; fix at source
- My bisect (e-n3-thai-rv-e2 bfccc456 ALONE merged on LIVE da09b0f4, assemble = union, j75 / jbal2 conflicts resolved; scanned with da09b0f4's own tool, seeded): da09 18 gaps → +n3-thai 59. NEW: the 32 gt2/gt3/«Cầu tự»/«Cầu con» rows + **hh P «Thăng phẩm», up N drop, maid N maid:beside, maid N maid:accuse** (+ maid P cx2:bribeSrv). Closed: none. So n3-thai alone reproduces every row (the author's claim holds).
- drop / beside / accuse are world draws, not logic. Proof for beside: her «Hầu bên cạnh chủ» (j42 srvTalk «mis») and the NPC maid's beside (jagstaff asOpts) use the SAME gate (srvMisHome ≡ asMisHome: mistress not in her own palace). At runtime in head her row is absent with her mistress at home and present («Hầu bên cạnh chủ») with her mistress away. The probe world holds one of hers vs 16 NPC maids, so the row flickers with the draw. LIVE's own run shows maid:N-ONLY:maid:frame in the same way.
- «Thăng phẩm»: closed in the scan by SRCKEY → srv:promo + the mirrored «srv-promo» world (no game change by the author). The game side was NOT one road until the reviewer fix above: now her row and the NPC master both run dbDo over dbNeed (proven).
- Note on the scan's NPC credit for srv:promo: it credits the NPC when dbNeed's cap row fails (mirror of her LOCKED «Thăng phẩm» row, which the probe counts as held) or merit is enough. Lenient but symmetric with how her locked rows are counted; acceptable now that the road really runs.

## (3) role-parity FULL vs LIVE — 0 NEW logic rows
Same tool (this branch's role-parity-scan.js) on both pages, seeded:
| | LIVE 482f9c25 | head f169fb57 |
|---|---|---|
| gaps | 28 | **18** |
| NEW on head | — | maid N maid:beside (world draw, proven above) |
| closed vs LIVE | — | 9 × «Sang Thái y viện xin bắt mạch» (the bundle renamed the button «Xin bắt mạch» and the exempt row followed: same info-only exemption, not a real closure), maid N maid:frame (draw), maid P cx:gift (LIVE open-list row, draw) |
| promotion npc / me | onlyRisen [] onlyBorn [] | onlyRisen [] onlyBorn [] |
| law-1 families | GAP 1 «Co-op / Vay / lấy trộm khẩu phần» | same (baseline row) |
- role-parity.test.js, two runs each, seed-stable: **head 11 ok / 1 FAIL «no NEW gap» = [maid:P-ONLY:harm:accuse, maid:N-ONLY:maid:beside]**; **LIVE 11 ok / 1 FAIL = [maid:P-ONLY:harm:accuse, maid:N-ONLY:maid:frame]**. harm:accuse is on LIVE's own run (confirmed). know:hear did not appear in my runs (draw). Pre-fix merge 93901ae9 = the same as head. riseCore (Sủng 23 / Danh 5 / Bạc 20 / old-master want) her + NPC ok; both promotions → Đáp ứng, act sets equal; page errors 0. Note: open list can trim maid:P-ONLY:cx:gift (closed).

## (4) Cap / hidden rows / RV-E2-37 parts
- BAL.harem.cap = 8 (CONC-UP4, bundle base) on 1086961a and head alike; LIVE 20; the fix does not touch it (MAIN 218 open call).
- jgthai NPC Giữ thai provider (gt2/gt3, hidden rows owned by E2-PREG-TAPS-2): byte-identical 1086961a vs head.
- RV-E2-37 PROVEN-OK parts still hold: (A) no `!v.hidden` gate in the NPC Giữ thai provider (unchanged); (B) jagmaid.js:89 amRise `if(!roomFor("consort"))return amFav(…)`, the same gate as her srvRise wrapper (:132), with every caller gated; role-parity.test promotions ok with the test-world capUp.

## (5) Laws
1 ✓ (one Cầu builder both ways; NPC Thăng phẩm road now really runs — reviewer fix) · 2 ✓ (her three Cầu tự cards unchanged, one flat set) · 3 ✓ (her Tốn / odds / Được unchanged; NPC result line names the person and the months) · 4 ✓ (BAL.tw.pray, tw.g, ag.cx2.fert, gthai.cau (+ .g {kid:6}), dbCost/dbNeed; no typed number in the fix) · 6 ✓ (real NPC, real bạc / Sức paid) · 7 ✓ (no % ; odds via kit words) · 9 ✓ (no UI) · 11 ✓ (npcWhy family scan, 70 readers; Cầu family table in the author report) · 18 ✓ (lantern-wish NPC road parked by the author, not built).

## Tests on head (merged on LIVE 482f9c25)
- cau-parity: ALL PASS (old 12 FAIL). gthai.test: ALL OK ×2. preg-card PASS, preg-due PASS, preg-seq PASS, preg-roads PASS. preg-rate FAIL «peak notice not logged 0→0» — **same FAIL on LIVE 482f9c25 and on 1086961a** (pre-existing, not this unit).
- role-parity.test: see (3).
- quickcheck --runs 5 (LIVE 482f9c25 side by side): f169fb57 (vs LIVE 482f9c25): perf PASS (median of 5 new/live: render 247/258, tab 440/457, buổi 1733/1951, tasks>200ms 27/28), old save ok, open 2508 ms; core gate G4 92b-look-family FAILed inside the run → rerun alone: head PASS (Fold + iPad, 25 panels), LIVE 482f9c25 FAIL on its own run (iPad «Tâm trạng · Ngươi» ✕ after picture wait) = flake. **e8fe26e4 (vs LIVE 9cc0b52a): QUICKCHECK PASS, EXIT 0** (all core gates, old save ok, open 2517 ms, perf median of 5 new/live: render 276/248, tab 396/487, buổi 2029/1603, tasks>200ms 28/28). On e8fe26e4 also: cau-parity ALL PASS, NPC dbDo probe 6 calls / 4 up, role-parity.test = the same 1 FAIL rows (harm:accuse LIVE row + maid:beside draw). dev/test/pop-clamp-scan.js (new on LIVE) times out at boot in this box on LIVE 9cc0b52a too (CDN) — no signal.
- Local only (not committed, per Foreman E2 c6 disk note): dev/test/rt-serve-build.sh line 23 `--deepen=300` → `--depth=30` during qc.

Scratch (not in git): natrun.js / promo.js / beside.js probes, scans scan-*.json, bisect bis-*.json — removed with the worktrees after the verdict.
