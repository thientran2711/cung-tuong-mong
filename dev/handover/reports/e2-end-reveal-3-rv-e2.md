# e2-end-reveal-3 — review RV-E2-86 (opus, session_01DgYSWkmZcpiwsaSeA7HU6H, for FOREMAN E2 ROOT child 6 session_01DgYSWpcCRMZpSF7MTotKhR)
START_CTX ~4 % · depth 7 · reviewer, not the author (author E2-END-REVEAL-3 session_01DgYSWoHFcEBqA4fQuDRK8D).
PRIORITY #1 CHECK: OD life gate / end reveal (end-reveal-2 rulings in FOREMAN_E_STATUS 03/12) | main 9f16ddc4 (LIVE; jload #klife gate KIT §35.3, no jendrevw) | review/* review/e2-end-reveal-3 c64ab6ff (author), review/lb1-105-a98 2f8b9145 (B unit 85), review/le4-bundle-8 2f6c7ab7 | claims E2-END-REVEAL-3 (author, not me).
KIT CHECK: reuses jload life gate (its own exit KLIFE.go), j79 §94b day card (its own close), K-END-REVEAL kitEndReveal, §91 end card — no CSS, no DOM, no size, no words changed (dev/kit/KIT_CHECKLIST.md lines touched: none).

## Branch
**review/e2-end-reveal-3-rv-e2 664ff991** = c64ab6ff + merge of LIVE 9f16ddc4 (39db2665; LIVE only added kit-size-guard tests → auto-merge, no conflict) + rebuild (664ff991: build line only; sw.js identical → shell unchanged). Descendant of LIVE 9f16ddc4 ✓. Normal push, no force.
E2 delta over B 2f8b9145 = jendrevw.js (+62, of which the end-reveal-3 part = `aside()` + over()/render/showModal/start wrappers), jbalge rev, assemble list, KIT_REQUESTS, 2 tests + built.

## Code read (jendrevw.js)
- `aside()` sets `KLIFE.go=true` only when the gate is on, not yet gone, `S.dead`, `S!==fromS`, and not a co-op stand-in (`CW.ctx`). `KLIFE.go` is exactly the flag jload's own «Vào cung ngay» click handler sets (jload.js:309); the gate loop breaks on it within one 120 ms round, adds `.out`, removes the cover, keeps pictures coming (lAfter) and never re-runs (`!LIFE.go`). → wiring only, law 9 ✓.
- `start()` makes a NEW `S` object (j2.js:8), and jload's start wrapper opens the gate BEFORE the new S exists — `fromS` (the dead S the start was called from) is exactly the guard needed (R1 test proves it).
- `#kdaytc` close = j79.js:610 `c.onclick=close` (pure fade + remove, no side effect) ✓.
- Co-op: stand-in lives (`CW.ctx`) excluded; jload's start gate is already skipped in `COOPW.ctx`; her own seat's end goes through the same over() → same step-aside (correct).

## Runs (served http: rv :8861, LIVE 9f16ddc4 :8862, B base 2f8b9145 :8863)
| check | result |
|---|---|
| e2-endrev-gate rv ×3 (Fold 755x1000 + iPad 1180x820) | **all pass ×3** (E1–E8 + R1, N1 by design) |
| e2-endrev-gate LIVE 9f16ddc4 (mutant / twin) | **FAIL** (6 FAIL E8 + E1–E7 end card COVERED by #klife, INFO on a no-reveal build) |
| e2-endrev-gate rv with the step-aside neutered (`L.go=true` → `void 0`, scratch copy) | **58 FAIL** (= author's BEFORE) → the test really catches the fault |
| e2-end-reveal A+B over http ×3 | **81/81 PASS ×3** (A 351 endings, B 7 dirs × Fold+iPad incl. giu right after boot, real taps) |
| e2-end-reveal C old saves (file://, LIVE 9f16ddc4 saves) | **pass** (LIVE save on open end card reloads on its card, no replay; in-play LIVE save → ONE reveal) |
| kit-end-reveal Fold + iPad | **all pass** |
| dupfn (built index.html) | 173 names / 452 defs = LIVE 9f16ddc4 → no new clash |
| dead-save load under the cover | gate E8 ×3 pass (card on top at once, cover never back) |
| quickcheck HEAD --runs 3 vs LIVE 9f16ddc4 | open 2012 ms · old save ok · perf median new/live render 229/255, tab 406/352, buổi 1292/1573, tasks>200 26/28 → **perf PASS**; G4 reds below |
| co-op coop-ending-screens | not runnable here: guest never joins the room — **same on LIVE 9f16ddc4** (box/network) |

quickcheck G4 reds, A/B:
| red | rv | LIVE 9f16ddc4 | B base 2f8b9145 (no E2 change) | verdict |
|---|---|---|---|---|
| 50 coop-one-world «merge differs from the host» (S.court.tq) | seed 3: 1/1 in qc + 1/3 reruns FAIL; seed 7 pass | seed 3: **3/6 FAIL**, same path S.court.tq | — | LIVE flake, twinned |
| 92b look-family «Tâm trạng · Ngươi» ✕ | FAIL | known LIVE-side (RV-E2-85 / LE-4 / author A/B) | — | LIVE-side |
| 95 next-dead FIX-6 «B stale S.mg healed» | **2/6 FAIL** (qc Fold + 1 iPad) | **0/14** | **1/3 FAIL**, identical | see finding 1 |

## Finding 1 (not E2's delta — B base; blocks the bundle LAND until twinned or fixed)
95 next-dead (B stale S.mg) fails on rv 2/6 and on **B lb1-105-a98 2f8b9145 alone 1/3**, LIVE 0/14. Every failure has the same WHY: `{"stale":false,"on":["[id^=\"kroul\"] Luân hồi … Con gái Tể tướng"]}` — a Luân hồi wheel that appears after the test's 4×600 ms cleanup blocks dqMgStale, so the stale S.mg is never healed. E2's code cannot cause it (reproduces on B base without jendrevw). Repro: `node dev/test/next-dead.js http://<served 2f8b9145>/index.html` ×3–5. Owner: B (unit 85) — twin it on LIVE with more runs or fix (harness race vs a later wheel); until then the qc red is not twinned on LIVE.

## Nits (no action needed to land)
- N1 dev/test/e2-endrev-gate.js: on a build with no reveal (LIVE) E1–E7 «end card COVERED» print as INFO, only E8 counts as FAIL; the LIVE fault is real (law 11), so a FAIL would be the honest count. Test-only.
- N2 dev/test/e2-end-reveal.js:155–160: `--url http… --live file…` crashes leg C (LIVE saves written on the file:// origin, read on the http origin → `loadSlot` null → deser TypeError). Run C with file:// on both (as the author did) or document it in the usage line.
- N3 jendrevw over(): `#kdaytc` closed by its own close keeps `pointer-events:auto` for its 0.6 s fade (z 12000 over the reveal). The reveal fades in slower, real taps passed every run; the kit-side K-LIFE-GATE-END ask can cover it.

## Laws
1 n/a · 2 n/a · 3 PASS (the end's result is seen and its button takes the tap) · 4 PASS (no number) · 6 n/a · 7 PASS (no words) · 9 PASS (gate's own exit + day card's own close; no CSS/frame/size; K-LIFE-GATE-END filed advisory for B's kit keeper, not built here) · 11 PASS (E1–E8 family both devices, R1 guard, mutant 58 FAIL, LIVE twin) · 12 PASS — looked myself: Fold + iPad E6 early death (ink frame → «Mệnh tận · Liễu yếu gặp sương», cause line «Sức cạn dần mà không chữa.», «Một kiếp nhìn lại» clear, no wait card), Fold E1 normal ending «Kết cục · Tà dương cung cũ» + iPad its card «Một kiếp nhìn lại» with «Chuyển kiếp», Fold E8 dead save card «Lồng son mở cửa» on top (empty portraits = the test holds that life's pictures). Shots in /home/user/wt/er3rv-shots/gate1 (scratch, not git, not uploaded — account E has no Cloudflare key; MAIN/C-LOOK-1 shoots for sếp).

## VERDICT
**PASS 664ff991** for the E2 change (review/e2-end-reveal-3-rv-e2, descendant of LIVE 9f16ddc4). Land with B unit 85 only after B clears finding 1 (qc 95 next-dead red on B base 2f8b9145, not twinned on LIVE). SIZE: no size typed → PENDING B «SIZE OK». No reviewer code fix made.
