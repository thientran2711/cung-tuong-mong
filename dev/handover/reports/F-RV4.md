# F-RV4 — review of review/f-origin (per-origin start stats, OD L1485)

Reviewer F-RV4 session_01UV1SziLi5ej1R8vTDYsZSF (opus, BIG tier), for FOREMAN F ROOT 10 child 1 session_01UV1Szk8WejXvhamrpuk3Ua. START_CTX ~3 % of the 1M window (estimate).

PRIORITY #1 CHECK: OD L1485 (16/11 ~23:08Z) + OD 30/11 ~05:40Z / ~14:40Z | main: BAL.start (npc study/focus only) on LIVE 265b8b62 | review/f-origin bd9c3a25 → 0ca5e351 (report-only), reuses balance-core-r3 history check | claims: F-ORIGIN session_01UV1SzkdKWr5NWbTn2RXRyk.
KIT CHECK: reuses the existing life card rows (kaRows/kcls, j52 nlCard) — no UI change in the diff (dev/kit/KIT_CHECKLIST.md: no line touched).

## VERDICT: FAIL (land condition D: HH reach dropped)

## Laws checked
| law | result |
|---|---|
| 4 one core | OK — ORIGINS / ORIGIN_BR / BAL.orig.bd / BAL.orig.pf hold no start number; j2 start(), j42 srvInit, j8 rstats read BAL.start.o; only `.r` (rank) is read elsewhere. one-core-guard PASS. Follow-up (pre-existing, not this branch): j8 rstats fallback path still types the old common start (40+R(55) …). |
| 1 two-way | OK — 100/100 new consorts over 10 lives read their origin row (keys muoi thd dtq td tt); a later newRival too. |
| 7 wording | OK — no new player text; life card cổ trang, no %. |
| 9/12 kit, devices | OK — own shots Fold 755x1000 + iPad 1180x820 (tt cn thd cnv): same kit rows, only numbers move, 0 page errors. |
| old saves | OK — a save made on LIVE (cn) loads on the branch with identical player + every NPC stat. |
| perf smoke | start() 297 → 334 ms (noise). |
| 3 gain-and-loss / D's HH guard | **FAIL** — see below. |

## Tests (own build)
f-origin.js 12/12 on bd9c3a25 · on the merge with LIVE 265b8b62 it FAILED test 4: a new NPC from a Sức-100 row (dtq/bd/pf) was born above her own Sức cap (jkh sucCap 98–99) and was clamped on the next load — 95/1650 new consorts, LIVE 0. Reviewer fix on review/f-origin-rv 6d26bce2 (j8 rstats clamps to sucCap at birth) → 12/12, 0/1650 over cap; one-core-guard PASS; ag-taimat2 16/16.

## HH reach (F-ORIGIN long run, runb sens + inpage6/instudy, HHSTOP, LIVE d127a760 vs branch; interim 21:09Z)
| arm | lives | HH | ban hoa (cut at selection) | HH among those past the selection |
|---|---|---|---|---|
| LIVE | 18 | 8 (44 %) | 5 (28 %) | 62 % |
| branch | 36 | 8 (22 %) | 23 (64 %) | 62 % |
Ban hoa 28 % → 64 % is far beyond noise at these n. Cause (F-ORIGIN): the entry selection — her selection base drops for dtq / cn (Tài/Sắc re-cut) and the cut score rises ~1.3 because NPC tú nữ now carry their origin rows.

## FAIL list for the worker
1. HH reach / selection: the branch more than doubles «Bị ban hoa» at entry (28 % → 64 %) and halves HH reach (44 % → 22 %). Re-cut the BAL.start.o rows (and/or the NPC tú nữ offset) so each origin's selection score base (BAL.entry.w.kc weights over Sắc / Tài / Đức / Danh …) and the cut score match LIVE, keeping one best + one weak stat per origin; then re-run ≥ 40 lives/arm, LIVE vs branch, same harness. Pass = ban hoa and HH within noise of LIVE.
2. Keep the reviewer fix of review/f-origin-rv 6d26bce2 (j8 rstats: `if(O&&typeof sucCap==="function")v.suc=Math.min(v.suc,sucCap(v))`), or an equal fix — a new consort must never start above her Sức cap.
3. Restack on the current LIVE (265b8b62 or newer) before the next review; f-origin.js must pass on that base.

Shots: worker's CDN folder img/_review/f-origin/ wiped with this verdict; own shots were scratch only (deleted).

---
# RE-REVIEW v2 (01/12 ~00:35Z) — review/f-origin 5066d404 (F ruling B)

## VERDICT: PASS 3b768a0d ★ LAND READY review/f-origin-rv 3b768a0d (FF of LIVE 2f27bb49; site index.html / sw.js rebuilt)

PRIORITY #1 CHECK: OD L1485 + F c1 ruling B (30/11 21:09Z) | main 2f27bb49 | review/f-origin 5066d404 | claims F-ORIGIN.
KIT CHECK: no UI change (life card kaRows unchanged); dev/kit/KIT_CHECKLIST.md no line touched.

- v2 change (b8457060): BAL.start.o rows re-cut so each origin's nhập cung selection base (.15 Sắc + .15 Tài + .05 Đức) = LIVE and the five-stat sum = LIVE; BAL.start.npc.lift (td / thd player-only bonus kept off NPCs); my Sức-cap clamp kept (22e1e98a).
- HH gate (F-ORIGIN, 40 lives/arm, LIVE 265b8b62 vs v2): HH 30 % vs 22 % (p .61), ban hoa 50 % vs 55 % (p .82), HH among those past selection 12/20 vs 9/18 (p .74); selx-fair 160/arm kept .77/.79, cut 77/77. Within noise → gate met (not «clearly below LIVE»). Note: LIVE itself read 44 % / 30 % across the two runs — the harness is noisy; a larger run would be needed to see a gap under ~15 points.
- Reviewer fix (law: OD L1485 verbatim «cung nữ origins: low Danh/Bạc, high Tâm cơ/maid skills»): v2 cut cnv Tâm cơ to 0–12 (below LIVE 10–29). Restored cnv tamco [23,35], Sức 90 → 67 pays (Sức is not in the selection base; Đức untouched), best "tamco" / weak "tai". Selection base and five-stat sum unchanged; cnv lives only.
- Own checks on the merge with LIVE 2f27bb49: f-origin.js 13/13; one-core-guard PASS; ag-taimat2 16/16; 0/1650 new consorts above their Sức cap; NPC rows 100/100 (law 1); a LIVE-made save loads identical (player + NPCs); 0 page errors; shots Fold 755x1000 + iPad 1180x820 (dtq, cnv): same kit card, cổ trang wording.
- Follow-up (not blocking, logged by F c1): j8 rstats fallback still types the old common start (one-core).
Shots: scratch only (deleted); CDN img/_review/f-origin wiped.

---
# ADD-ON review/f-origin-fb 66313059 (01/12 ~00:50Z) — PASS; ONE land with f-origin

## VERDICT: PASS 0e9f9477 ★ LAND READY review/f-origin-rv 0e9f9477 (f-origin v2 + my cnv / Sức-cap fixes + f-origin-fb, FF of LIVE 2f27bb49, site rebuilt). Supersedes 3b768a0d.
- fb: BAL.start.npc.def holds the common NPC start; j8 rstats fallback + j1 newRival read it (law 4, my note b). Checked each mapping by hand (R(8)→[0,7], 40+R(55)→[40,94], 30+R(50)→[30,79], R(20)→[0,19], R(15)→[0,14], R(20)−5→[−5,14], 50+R(31)→[50,80], t[1]+R(20)−10→mal [−10,9], age 23 = ageMin 18 + ageHi 5): identical.
- f-origin-fb.js 8/8 with reference = f-origin build 3b768a0d (same seeds → same NPC stats, fallback + newRival; MUTATE follows). Against LIVE as reference test 2 differs by design (agOrg RNG of f-origin) — the right reference is the branch before fb.
- On the merge: f-origin 13/13, one-core-guard PASS, ag-taimat2 16/16, 0 page errors. Behaviour identical → HH gate result of f-origin v2 holds.
