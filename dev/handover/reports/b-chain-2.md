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
