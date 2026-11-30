# F-RV2 — reviewer of Foreman F ROOT 10 (session_01UV1SzhggabQbD1p7ThuSFG; successor of F-KHOST-RV)
PRIORITY #1 CHECK: OD standing order MAIN 213 (own reviewer per foreman) | main 93b74df9 | review/buoi-perf 6ba137ce (FAIL, fix pending), review/f-khost2-rb7c adbb6fa3 | claims: F-KHOST-RV successor.
START_CTX ~4 % (depth 1). Roll at 44 %, ceiling 60 %.

## JOB A (30/11 ~07:00Z, F ROOT 10): «Hoàng thượng» real touch on review/f-khost2-rb7c adbb6fa3 vs LIVE 93b74df9 — PASS, no HOLD
| check | rb7c adbb6fa3 | LIVE 93b74df9 |
| khrv.js save (s22m nohit-5 «Hoàng thượng» dump) cover 452x1158 ?khost=1 | reach 3/3, real-tap pick → life moves on, 0 errors · KHRV PASS | reach 0/3 (options at y 1059–1339 > 820), pick does nothing · KHRV FAIL 2 (= the bug rb7c fixes) |
| khct.js court: Hậu cung → sub-tab «Chí tôn» → real taps Thái hậu / Hoàng thượng / Thái hậu / Hoàng thượng faces (elementFromPoint hit each time), person card switches each time; 452x1158 host + 755x1000 host + 1180x820 host, run twice | 12/12 hit + open, 0 errors · PASS | 12/12 · PASS |
F-QC's 4 failed tries = script: the Hậu cung tab opens on sub-tab «Phi tần»; the «Chí tôn» sub-tab must be tapped first (shot court1-452x1158h looked at: rotated frame, «Hoàng thượng» card with Thông tin / Giao tình shown). Tool: dev/handover/robot/F-RV2/khct.js. Shots in scratch only, deleted.

## JOB B: BUOI-PERF step (1) re-review — waiting for BUOI-PERF-2's fixed sha (branch still 6ba137ce).
Tool check: brv-j76.sh on 6ba137ce vs LIVE 93b74df9 → «would change board 4 · save 0» (FAIL reproduced; the MUTATE catches the stale board).

## JOB B (30/11 ~08:10Z): BUOI-PERF step (1) re-review — PASS review/buoi-perf 3c0aca07 → ★ LAND READY
KIT CHECK: no visual change (jroute repaint guard only). Laws: 4 n/a (no number), 11 (whole family: buoi-wrap-scan 37 nextBuoi wrappers, 8 inner; read by hand: j41/j76#1/j77 render after their change, j68/j70/jmen change Q/modal only — both in rtFp; j76#2 card.done now in rtFp), 16 (same calls, same order; only an identical repaint is skipped).
| step | result |
| 1 build | FF of LIVE 93b74df9, 0 deletions; build_site.sh reproduces index.html except CTM_BI; sw.js identical. LIVE moved to e4d1082a since: trial merge = jroute.js clean (LIVE changed other lines), only index.html + sw.js conflict → lander build-only restack |
| 2a MUTATE (RV repro brv-j76.sh, played j76 stand card) | 6ba137ce: would change board 4 → 3c0aca07: board 0 · save 0 (PASS) ; branch MUTATE=1 RRCHK=1 6×10: 0 skips taken (fingerprint moves, repaint kept) |
| 2b RRCHK=1 6×12 | 9 skips, 0 board / 0 save change |
| 2c cross-build (no RRCHK, skip live) 4×10 | game state identical every turn (first state-diff −1); board passes 8→6 per life; only board diff = #next ` style="width: 84px;"` (kitNextSize timer) — CONTROL=1 LIVE vs LIVE shows the same diff (pre-existing noise) |
| 3 perf quickcheck.js --runs 5 (iPad CPU 4x, interleaved) | QUICKCHECK PASS: render 373/323, tab 697/659, buổi 2667/2342, tasks>200 49/74. Cards per run new 0,0,0,0,0 / LIVE 2,2,0,0,0. 0-card buổi new 2041/2828/2814/2196/2520 vs LIVE 1976/2342/1967 (different lives) |
| 3b same-save replay A/B (buoi-replay-ab 3 lives × 3 reps × 6 turns) | cards-matched lives: task 17288→16903, 27533→25877 ms; passes 10→8, 17→16; life 2 cards 2/5 not comparable. (The tool's st hash differs between reps of the SAME build too: its seeding is loose, not this branch) |
| 3c fingerprint cost in page (iPad, CPU 4x) | rtFp 0.33–0.72 ms vs render() 322–359 ms (≈0.2 %) → the 0-card gap in 3 is life content, not this code |
| 4 core gates (coregates.sh on 3c0aca07 vs 93b74df9) | G1 one-core PASS, G2 rules 200 bad 0 + old save ok, G3 floats none, G4 all 18 hooks PASS (button-crawl 0 faults, kit-std-scan 6 vs baseline 28, coop-one-world PASS). Run hit my 30-min shell cap right after the last hook; no gate printed FAIL |
| 4b old save | quickcheck step 2: old save ok |
| 4c real touch | buoi-touch.js 6 taps Fold 755x1000 + iPad Air: PASS, 0 page errors; khrv.js save nohit-5 «Hoàng thượng» Fold 755h + iPad 1180h: reach 3/3 + life moves on, KHRV PASS |

## JOB C (30/11 ~09:30Z): NIGHT-TWOWAY review/night-twoway fa917db4 (MAIN 214 order via F ROOT 10) — checks done, waiting for the F-QC quickcheck leg
PRIORITY #1 CHECK: OD L1479/L1392/L33/L1534 (PROGRESS_night-twoway.md) | main jnf/jledger/jsmg/j11 | review/night-twoway fa917db4 | claims none open. KIT CHECK: reuses the jnf flip-choice dialog (kit option cards, ✕ = Thôi, kitCoopClock chip); no new part.
- Restack: base a2e40e74 (38 behind) → merged clean onto LIVE e4d1082a (no source conflict) + rebuilt = review/night-twoway-frv2 32050cd5. (LIVE has since moved to fc86f259 → restack again at land.)
- Branch test night-twoway.js: PASS 6/6 ×2 on the restack and on fa917db4 built on its own base; one run under parallel load missed case 5's setup (no nfch shown) — flake, 0/4 on reruns.
- MUTATE (built index, served): m1 her try never joins the NPC batch → 2,3,6 FAIL · m2 ldAsk never called → 1,2,3,4,6 FAIL · m3 ledger day not marked contested → 2,3,6 FAIL.
- Family (restack vs LIVE e4d1082a, same box): ledger ALL PASS both · night-multi 0 fails both · steal-mg-nf 0 errors both · night-coop-park 13/13 both · night-steal-unit 0 FAIL both · night-softlock FAIL 6 both (pre-existing) · night-final ×3 on restack / fa917db4 / LIVE: 4,7,9 fail on all (pre-existing), 8 flaky on all (LIVE run 1 too). night-steal-oldsave FAIL on LIVE→LIVE too (stale test wants a build without BAL); the old save loads on the new build (same name, 0 errors).
- Real touch (ntt.js on the test's own setup; Playwright touch on ✕ / card / ✓): Fold 755x1000 + iPad 1180x820 → her played-tối card ✕ → «Đêm mồng 5, thẻ bài của <Phi …> được lật. Ta có ra tay giành đêm ấy không?» + §69 clock, two cards (odds word, Tốn không) → tap → detail (Tốn / Thành) + ✓ → ✓ → the night contested in the book (e.c=1); 0 page errors, no horizontal scroll. Shots looked at, scratch only.
- Laws: 1 her → NPC ledger night now exists (one card a tuần, ruled by MAIN 214), NPC → her unchanged, no Giữ chân on ledger nights for anyone (ruled). 3 Tốn + Thành/hỏng + odds word before, true «Ngày N: …» after (tests 2/3). 4 numbers from BAL. 6 a won night is hers in the book and played at the settle (test 2).
- NOTE (not a fail; the same face as LIVE's played-tối card): the detail shows the Tâm-cơ hint words (nfHint «sủng chút ít · hỏng: mất chút sủng, chút đức»), so ldX's ledger gains (Ân tình +1, the có thai word, the holder's toll) are computed but never shown → F seat (c) carries the ledger night's own Được line into the tiered card.
- Restored after dbfe98899 (LC50 stale overwrite) deleted them: this report, robot/F-RV2/khct.js, robot/F-KHOST-RV/{brv-j76.sh,khrv.js}.
