# E-FS2-ipad-3 (real-tap harness , ipad)

| life | ending | age | buổi | taps | dead buttons | stuck | bugs | exit pick | promotion roads seen / taken |
|---|---|---|---|---|---|---|---|---|---|
| E-FS2-ipad-3 | running |  | 86 |  | 0 | 0 | 2 | — | 10 / 6 (decree 10) |

## Dead buttons


## Bugs

- [game] ×1 SAVE STALE: the stored save stopped following the live game (no setItem error seen)
- [harness] ×1 BUILD MISMATCH at reload: life recorded on 64c74245 (827edd317528 2026-11-28T19:41Z), page is 6df77f90 (f65289b9d10b 2026-11-28T21:12Z) via https://thientran2711.github.io/cung-tuong-mong/ — hard stop; serve the recorded build (dev/test/rt-serve-build.sh --b 827edd317528 <port>) and resume