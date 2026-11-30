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
