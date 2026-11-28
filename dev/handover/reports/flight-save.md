# FLIGHT-SAVE (FLIGHT-OFFLINE task A2) — a long flight life never loses its save

PRIORITY #1 CHECK: OD save rows (save-growth / E-FIX-3 / save-fail-warn) | main dev/build/j6.js slotEnc/slotDec/slotPut/save (packed «CTMZ» save LIVE since save-growth rv26) | review/save-fail-warn-r2 909096b2 (LAND READY: held «Không ghi được sổ» notice per writer — WARNS, does not free room; no overlap, different lines of j6.js) | claims: none on «repack old stores».

## Measured (LIVE 06f1c98a)
- Site store quota (Chromium, Fold Chrome): 5,242,880 chars for ALL keys + values together.
- Packed save growth on LIVE realtap lives (handover robot/flight2-s2j.json, rerun-E-…-greedy5-h.json): b50 ≈ 80 K → b650 ≈ 205 K → b2150 ≈ 336 K chars ⇒ ~100 chars/buổi after year 1.
  6000 buổi ≈ 0.75 M chars per sổ; 3 full sổ ≈ 2.2 M. Every other key on a long life ≤ 20 K (ctm-nr 17 K largest).
- The same life in the OLD plain form: 5.13 M chars at b2556 (flight2-s2h) → packs to 0.57 M (×9.0, enc 171 ms / dec 75 ms desktop).
- iPad Safari: WebKit counts 2 bytes per char of a 16-bit string against its 5 MB → ~2.6 M chars. Packed chars are 16-bit, so 3 full-length sổ (~2.2 M) still fit; one flight life (~0.75 M) is far below.
  ⇒ A NEW life on LIVE cannot reach the quota on either device within a flight.

## The real loss path (fixed here)
A sổ written by an OLD build stays PLAIN until that same sổ is saved again. An untouched old Ô 2/3 (or old co-op copy `ctm-coop-wk` / `ctm-thin-e:<room>`) of a long life holds ~5.1–5.2 M chars = the whole store,
so EVERY write of the life she plays in another sổ is refused (QuotaExceededError → notice, but the life is never saved). The Foreman E item «5.2M save cannot restore on LIVE» is the harness
side of the same family (it puts a 5.2 M string back with setItem into a store that already holds other keys).
Fix (dev/build/j6.js slotPut, the ONE writer of every big life store: j6 save, j16 import, jcoopworld week copy, jcoopthine guest copy): when a write is refused, every OTHER big plain store
(hclh-save-v2-N, ctm-coop-wk, ctm-thin-e:*) is packed in place — only when slotDec(packed) gives back the exact text — then the write is tried once more. Nothing is deleted; no boot cost (runs only on a refused write).

## Before / after — node dev/test/flight-save.js (Fold, direct, store filled to 5,235,000 chars)
| check | LIVE 06f1c98a | review/flight-save |
|---|---|---|
| A old plain Ô 2 → new life in Ô 1 written | FAIL (Ô 1 null) | PASS (CTMZ 12 K) |
| A old Ô 2 gives back the same text | PASS (untouched) | PASS (packed 5.23 M → 0.57 M, exact) |
| C old plain ctm-coop-wk → new life written | FAIL | PASS |
| C old copy gives back the same text | PASS | PASS |
| B old plain Ô 1 loads + re-saves packed | PASS | PASS |
Family scan (big-store writers through slotPut): j6 save, j16 «Ghi vào ô», jcoopworld snapSave, jcoopthine guest copy = all covered by the one change; r10e-savewrite-scan silent 0; savegrow-codec ALL OK.
