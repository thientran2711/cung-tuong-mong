# B-CHAIN-2 — «Đổi người» change mode keeps her current pick (worker of Foreman B c4)

PRIORITY #1 CHECK: OD «theo hầu» / CA-B1 via reports/b-chain.md + START_CORE law 3 | main: LIVE 2f27bb49 has NO change mode (git grep: no «Giữ những người này» / chg in j95s) | review/*: b-chain-rvb6 91d48eb3 carried in lb1-10 9289aaa958 / lb1-11 366562ebe5 (READY at MAIN); no branch on this defect | claims: none (seated by FOREMAN B c4 00:50Z).
KIT CHECK: reuses the existing picker card (kit option rows, .ksel, kitOff greyed option, kitNotice §42.2 chipGo) — no new part, no visual change.
START_CTX ≈ 3 %. Depth 5. Rollover not reached.

## A/B — new with b-chain (not pre-existing)
LIVE 2f27bb49: the picker only comes before she leaves (all her people at home); no «Đổi người» chip, no change mode → the defect cannot happen.
lb1-11 366562ebe5 (b-chain CA-B1): the chip opens the picker in change mode while she is OUT; her companion's j95 row = [place,"follow","me"] → j95sFree(x,"home") false → greyed «theo hầu chủ ở <nơi> · không theo được hôm nay», sel false → «Giữ những người này» greyed «chưa chọn ai».

## Branch review/b-chain-keep 1087ccdfbe (FF from LIVE 9cc0b52a)
LIVE 482f9c25 + b-chain-rvb6 91d48eb3 merged + keep fix 636005240 + merges of LIVE 482f9c25, 63dbf936 (F-KHOST3), 9cc0b52a (lb1-15, jev3), built rebuilt each time. assemble.py = LIVE list + jsangnay.js before jktop.js (jev3 stays last; it wraps none of endTurn / chooseM / kitReward / kitDayTitleShow / dawn). (Earlier 6cbc9692 off lb1-11 joined by an ours-merge so every push is fast-forward.) Conflicts: assemble.py = LIVE list + jsangnay.js before jktop.js; KIT.md / KIT_REQUESTS.md union, «Sáng nay» = KIT §108 (the keeper took §107 in lb1-10).

## Fix
j95s.js: new j95sWithMe(id,x): one in TODAY's pick (S.ent.ids) whose row is following her (not busy) or on her way to her (jwalk «go», x[2]="me") counts as free FOR HER in j95sMine (field withMe). Same rule as an NPC mistress's retinue (j95sPick `prev`: those already walking with her stay) → two-way (law 1). Pre-select already reads S.ent.ids in change mode, so she is now selected and «Giữ những người này» is live with its real gain/loss line. A picked person pulled away by a deed (meet / called / ag_*) stays greyed with her reason (real-world law).

## Whole group (law 11) — every picker that marks people busy
| picker | where | before | after |
|---|---|---|---|
| her entourage, change mode («Đổi người» chip) | j95s j95sEntAsk chg | current companion greyed, not selected, «Giữ» greyed | **free + selected, «Giữ» works** |
| her entourage, first departure (at home) | j95s j95sEntAsk | all at home, j95sFree correct | unchanged (same code, withMe only adds) |
| NPC mistress retinue (two-way) | j95s j95sPick prev | current retinue kept | unchanged = the reference rule |
| her runner «Người chạy việc» | jhc PEND.runner | current runner not greyed («đang chạy việc», selectable) | OK, unchanged |
| auto runner | jptime ptRunner | no picker (auto) | n/a |
| other kitOff pickers (jge, jbancung, jagday, jagent, jpq, jfamg, j7) | — | grey on time / rank / bạc / no one, never a person's busy row | n/a |

## Test dev/test/b-chain-keep.js (Fold 755x1000, 4 walks × each run)
| check | LIVE 2f27bb49 | base lb1-11 366562eb | fix (6cbc9692, again on b504873e) |
|---|---|---|---|
| K1 walk → chip → change-mode picker | no chip (no change mode) | 4/4 | 4/4 (×4 runs) |
| K2 current companions free + selected | — | **FAIL 4** | PASS |
| K3 «Giữ những người này» live, keeps ids, no walk | — | **FAIL 8** | PASS |
| K4 picked person taken by a deed still greyed | — | PASS | PASS |
| total | 1 FAIL (K1 n/a) | **12 FAIL** | **PASS** |

## Gates
On 1087ccdf: b-chain-keep PASS · b-chain-ca1 / ca2 / ca3 / ca4 PASS · one-core-guard PASS. On b504873e: ksz-keep-scan (F-KHOST3, no SAVE dump) FAIL pattern identical to LIVE 63dbf936 run the same way (scan needs the robot dump; not this unit).
On 052e7fda (= b504873e minus F-KHOST3): kit-tier-rows ALL PASS (Fold+iPad) · kit-std-scan REPORT_ONLY 16 (2 rules) = LIVE 16 · one-core-guard PASS.
quickcheck (alone, vs LIVE, tasks > 200 ms new/live medians): 052e7fda qc1 PASS 43/43 · qc2 FAIL 58/38 (limit 57) | b504873e 10-run PASS 65/44 · 8-run PASS 42/62 · qc3 FAIL (new 95,79,49 vs LIVE 101,58,81 — LIVE's own runs break the day ceiling 72 and max 5000 ms too) · qc4 PASS 45/55 · qc5 killed by the tool time limit | 1087ccdf FAIL 71/47 (new 73,48,69 vs live 81,47,32).
**Pooled, every run above: new 33 runs vs LIVE 33 runs, tasks > 200 ms median 55 vs 48, mean 53.6 vs 52.5, Mann-Whitney z = 0.53 (no difference).** The median-of-3 gate flips on which lives are drawn (see Perf).

## Perf (Foreman B c4 PRIORITY ADD: LB-1 quickcheck long-task FAILs on lb1-10/11)
Finding: **no main-thread work added by b-chain**; the long-task count is set by the life the run draws, not by the build. No code change for perf.
- CPU profile, 7 day turns, LIVE vs LIVE+b-chain: jsangnay's own work ≈ 20 ms in total (snBuild ≈ 15 ms); its 20.9 s inclusive time is the wrapped originals (endTurn …) that LIVE runs too.
- In the quickcheck window «Sáng nay» is never built (SN.stat.built = 0); BAL.sangNay.on=false gives the same counts; kitNotice 1–3 calls ≈ 60 ms like LIVE.
- Phase split (scratch copy of quickcheck.js, 8 runs each, all day lives S.selx2, tasks > 200 ms: new-life start P / 8 tab visits T / the buổi B):
  new P 48,24,39,25,20,46,18,21 · T 10–15 · B 5–9 → total median 42
  live P 48,43,50,14,20,17,49,44 · T 9–16 · B 6–10 → total median 62
  P is bimodal (≈ 20 or ≈ 45) in BOTH builds = which life the run draws; T and B are equal. A median of 3 vs 3 FAILs whenever the draws split unevenly (LB-1's 51/29, my qc2 58/38 — the reverse, 42/62, happens just as often).
- Buổi layouts (CDP LayoutCount) new 51–85 vs live 53–104: no extra layout per buổi.
Suggestion for the gate owner (not done here): judge long tasks by phase, or seed the life, or runs ≥ 8.

## Note for MAIN / Foreman B (not fixed, separate element, rare)
Seen once on base (1 of ~20 walks): the default auto pick chose a maid who was free at the departure khắc but on her rest turn («đang nghỉ theo lượt») at the outing khắc; the j95 record rightly leaves her home (j95sPick: pick ∩ free now), the picker greys her truthfully, but the chip line still says «<tên> theo hầu» (law 3, chip text). Fix idea: j95sEntAuto picks from those free at the outing khắc, or the chip line re-reads the record. Not in this unit.

No CHANGE line: b-chain is not live yet; this fixes b-chain's own unit before it lands (rides with lb1-10/11).

## Handover
Not needed.

---
# B-CHAIN-2 follow-up unit — review/b-chain-rest a66fa667d2 (off review/b-chain-keep 1087ccdfbe; Foreman B c4 01/12)
PRIORITY #1 CHECK: own open note above; j95s / jptime on LIVE 9cc0b52a + b-chain-keep; no review/* branch on auto-pick vs rest turn. KIT CHECK: no new part (kitNotice chip §42.2, same fields).

## Defect (A/B)
The default entourage (j95sEntAuto, 0 taps at her first walk) judged «free» at the khắc she LEFT; the walk takes 1–2 khắc and the record (j95sPick) judges at the khắc the outing STARTS. A maid whose rest turn began on the way was picked, the record left her home, the chip said «<tên> theo hầu» (law 3). Same family: her runner (jptime ptRunner, auto) checked only «not already sent» — probe 6 lives × 40 khắc on 1087ccdf: 16/240 sends took a maid whose record row said «đến lượt nghỉ của nàng», 11 one away on her own errand.

## Fix
- j95s `j95sEntSettle(auto)` (called after the walk and after «Giữ những người này»): j95sync, then for the default: those already with her stay; one who did not come is replaced by the next free one (thân cận first, else most trusted, same rule), sync again; today's pick = who the record holds; the chip names exactly them («Ngươi đi một mình» if nobody). Change mode: chip names who is with her now; a newly picked one who cannot join this outing gets «<tên> theo hầu từ lần ngươi ra ngoài sau.» (VANPHONG: plain cổ trang, no numbers).
- jptime `ptRestOK` in `ptRunner`: runner only from those free in the record now (not shift / sleep / nightw / own errand / deed — j95sBusy); order kept (best messenger, ma ma), then the others of her people by thiện cảm (no spies). No record (co-op / j95 off): as before. Behaviour note: when all her people are resting the runner action shows «no one free» (truthful) — probe after fix: 0 resting / 0 errand sends.

## Whole group (law 11)
| auto-pick | where | before | after |
|---|---|---|---|
| her default entourage | j95s j95sEntAuto + goTo wrapper | judged at departure khắc; resting maid picked, chip lied | **re-taken at the outing khắc; chip = record** |
| her change-mode pick (on demand) | j95s j95sEntAsk chg | chip named every pick | **chip = who is with her now (+ «từ lần ngươi ra ngoài sau»)** |
| her picker at departure (on demand) | j95sEntAsk | greys by row now, record ∩ free | unchanged (no chip) |
| NPC mistress retinue | j95sNpcPick / j95sPick | judged at the outing khắc in the record | unchanged = reference |
| her runner (auto) | jptime ptRunner | only «not already sent» | **skips rest / sleep / night watch / own errand / deed** |
| errands (jerr) | jerr via ptRunner | — | follows ptRunner |
| other kitOff pickers | jge, jbancung, jagday, jagent, jpq, jfamg, j7 | grey on time / rank / bạc | n/a |

## Test dev/test/b-chain-rest.js (Fold 755x1000; her default maid's rest turn forced from the next khắc, 6 walks; runner 4 lives)
| check | base 1087ccdf | fix a66fa667 |
|---|---|---|
| R1 resting maid not in today's pick; every pick with her in the record | FAIL | PASS |
| R2 chip line = record | FAIL | PASS |
| R3 another free one walks with her instead | FAIL | PASS |
| R4 change mode chip = with her now | FAIL | PASS |
| R5 runner on her rest turn not sent | FAIL 4 | PASS |
| total | **34 FAIL** | **PASS** (R1–R4 ×4 runs, R5 ×1) |
Also on a66fa667: b-chain-keep, ca1..ca4, one-core PASS; news-runner-lines 107 ok = base; ptime.test / errand-scan / delegate-nomg / kit-gift-out crash the same on base (harness / missing fixture, not this unit).
quickcheck on a66fa667 vs LIVE f6fbea44 (alone): FAIL — tasks > 200 ms new 64,71,76 vs live 52,45,29 (median 71/45, day ceiling 76 > 72), render 283/300, tab 595/622, buổi 2664/2275. Same draw-noise pattern as the keep unit (pool 33+33 there: no difference); this unit adds 1–2 j95sync per walk (record pass skips when nothing changed) and a cheap row read in ptRunner. Reviewer to judge with more runs.

## Perf A/B for the follow-up unit (Foreman B c5 01/12): review/b-chain-rest a66fa667 vs LIVE f6fbea44, 8 + 8 interleaved, same box, alone
Per run (all day lives S.selx2): tasks > 200 ms by phase — P = new life to first turn (playable), T = 8 tab visits, B = the buổi; fn = calls / ms of the wrapped functions in the whole window.
| run | new P (playable) | new T | new B | new total | live P (playable) | live T | live B | live total |
|---|---|---|---|---|---|---|---|---|
| 1 | 45 (39 s) | 11 | 7 | 63 | 22 (134 s) | 11 | 6 | 39 |
| 2 | 49 (43 s) | 11 | 7 | 67 | 46 (45 s) | 11 | 8 | 65 |
| 3 | 42 (38 s) | 17 | 8 | 67 | 35 (65 s) | 11 | 6 | 52 |
| 4 | 50 (46 s) | 18 | 10 | 78 | 15 (55 s) | 9 | 6 | 30 |
| 5 | 48 (40 s) | 16 | 8 | 72 | 40 (37 s) | 12 | 7 | 59 |
| 6 | 24 (20 s) | 10 | 8 | 42 | 47 (41 s) | 11 | 6 | 64 |
| 7 | 30 (32 s) | 13 | 7 | 50 | 40 (39 s) | 11 | 6 | 57 |
| 8 | 43 (40 s) | 10 | 7 | 60 | 23 (20 s) | 13 | 6 | 42 |
| median | | | | 65 | | | | 57 |
- The unit's code never runs in the quickcheck window: goTo 0 calls, ptRunner 0, j95sEntSettle 0 (no walk, no runner there). j95sync: new 36–81 calls / 451–804 ms, live 32–277 calls / 438–1452 ms — the same work.
- The gap is the life drawn: P tracks how long her first turn takes (the 3 selection days ≈ 40 s → P ≈ 45; a short start ≈ 20 s → P ≈ 23). Like with like (playable 37–46 s): new P 45, 49, 42, 50, 48, 43 (mean 46) vs live 46, 40, 47, 40 (mean 43); T and B equal within 1–2 except two new runs T 17/18.
- Seeded lives: not possible as asked — the two builds consume Math.random in a different order, so a fixed seed gives different lives (tried earlier in this unit); the phase split + function counts stand in for it.
- Pooled, every b-chain run vs LIVE in this unit (keep + rest, 44 + 44): tasks > 200 ms median 60 vs 50, mean 56.3 vs 51.5, Mann-Whitney z 1.62 (not significant; the rest-unit runs alone lean new-high, the keep-unit 8-run leaned live-high 42/62).
Verdict: no cost found in the auto-pick family; no code change. The gate's long-task count is driven by the first-turn length; suggestion for the gate owner: compare P per second of playable, or judge T + B only.

## HANDOVER (01/12 ~10:45Z, ctx near the ceiling after a long run; Foreman B opens the successor)
- review/b-chain-keep 1087ccdfbe and review/b-chain-rest a66fa667d2 are at B-RV-8 (RV READY sent; perf tables above). Successor: wait for B-RV-8's verdict and fix any FAIL first (worktree pattern: sparse, off the branch tip; tests dev/test/b-chain-keep.js, b-chain-rest.js, b-chain-ca1..4.js, one-core-guard.js; build `bash dev/site/build_site.sh`, commit index.html + sw.js).
- If main moves before landing: merge origin/main, keep assemble.py = LIVE list + 'jsangnay.js' before 'jktop.js' (jev3 last), rebuild, rerun the tests.
- NOT STARTED: KIT REQUEST K-HUD-SLOT2-FOLD (Foreman B c5 10:42Z; FOREMAN D 10:23Z; review/story-spine-b c6695fbf KIT_REQUESTS) — kitHudSlotAdd «Việc tháng» slot 623 px > row 618 px at Fold 755; fix on LIVE 59bfd421, branch review/kit-hud-slot2-fold, builds on kit-hud-slot2 140e5300; whole group every HUD slot Fold + iPad; KEEPER OK keeper 13 session_01N1tNP356KXfDFsDjUhMar6 → KIT READY FOR FOREMAN D + B-RV-8 + STATUS lines.
- KEEPER OK for K-HUD-SLOT2-FOLD given by keeper B-KIT-ROWS-13 session_01N1tNP356KXfDFsDjUhMar6 (10:42Z): fix in the shared HUD slot part; whole group = every HUD slot, Fold 755x1000 + iPad 1180x820, scan + before/after table; KIT.md line in place (canon overwrite); stay OFF jkhand.js kitHandKeep/KeepRoom/BigPlace/BigFit and jkstage.js kstgPlace (keeper's, review/kit-flip-move). KIT READY → B-RV-8 + tell the keeper the sha.
