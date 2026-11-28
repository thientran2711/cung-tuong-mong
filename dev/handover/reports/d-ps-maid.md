# d-ps-maid — play-stopper hunt, area MAID (her own maids / eunuchs) — 28/11 ~22:30Z

PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z/18:27Z | main LIVE fc921460 at start | review/* none on servant play-stoppers (MAIN PLAYSTOP-DAYQ owns the hidden-queue softlock) | claims D-PS-maid (this seat).

Branch: `review/d-ps-maid` e486fd6d (TEST-ONLY: `dev/test/d-ps-maid.js`; no game code touched). Build: `python3 dev/build/assemble.py && node dev/test/d-ps-maid.js [seeds] [fold|ipad] [buoi]` (`SHOWCLICK=1` lists every tap, `DUMP=1` dumps the card buttons).

## Verdict
**No servant-specific play-stopper found.** One play-stopper family still reproduces on LIVE and is NOT servant code: a hidden queue (details below) — evidence for MAIN PLAYSTOP-DAYQ.

## HIDDEN QUEUE — new member of the family, evidence for PLAYSTOP-DAYQ (not fixed here)
- Q = 1 card **«Áo trái mùa»** (jdc.js:262, evId dc:season, her season check, once per tuần), no dialog on screen, «Sang ngày mới» enabled, one tap does nothing (Q stays 1). Waiting 3.5 s does not show it.
- Seen: Fold seeds 1 + 2 (buổi 3 / 4), iPad seeds 1 + 2 (buổi 3 / 4), LIVE fc921460, plain new life (`start()`, S.bac 9999, taps only). Repro: `node dev/test/d-ps-maid.js 1 fold 6` → `info … hidden Q [Áo trái mùa] … after one #next tap: dialog=false Q=1` (screenshot hq-*.png written to the scratchpad).
- Not a servant card; it is an optional j68-style card (`evOptional`) → `evGate` (j68.js:148) drops/holds optional cards; the DAYQ fix (j93 kmRankCard, dawnOpt) covers rank cards only. Whoever owns DAYQ: check that a `dc:*` card pushed by the weekly season check is released/shown when it is Q[0] after the buổi turn.

## Coverage table (screen · device · result)
| Screen / flow | Device | Result |
|---|---|---|
| New life → tutorial chests/«Nhận», Chương card, tap-to-continue cards | Fold, iPad | OK (chest needs ~12 taps then «Nhận»; stale label «Chạm để mở» stays under the open shelf — cosmetic) |
| Cung nhân tab: ring pager «‹ Châu · 1/28 ›» opens the servant picker, ✕ closes it | Fold | OK (real taps, ✕ closes within 1 s) |
| Servant stage pop card: group tabs (Giao thiệp / Mưu kế / Trừng phạt…), ✕ | Fold, iPad | OK |
| Every act of her servants through talkOpts→talk (Trò chuyện/Tâm sự, Hỏi chuyện, Giao việc phòng bị, Tiến cử, Chọn làm cung nữ thân cận, Thưởng phạt door → Thưởng vô cớ / có cớ / Phạt / Tha lỗi / Đổi người, Cài người vào cung khác ring + ✕, Dò la) | Fold | 35 acts over 3 seeds × 6 buổi: 0 JS errors, every dialog reachable and closable |
| Same stage-card taps | iPad | 3 seeds × 6 buổi: 60 taps, 0 JS errors; only the hidden-queue above |
| «Thêm cung nữ / Thêm thái giám» | Fold | greyed with reason «CẦN đủ số theo phẩm» at start (cap) — no dead enabled button seen |
| Result card layer #kxcatch (tap anywhere closes) | Fold | closes on first tap every time |
| Servant death / sold off / spy-reveal / Kẻ hầu xin card bodies | — | NOT reached in 6 buổi × 3 seeds (no servant died; Kẻ hầu xin is MAIN's queue seat). Gap: needs a longer life or save-edit; not covered. |

Notes: harness false positives I removed (not stoppers): `.kpc-src` source buttons are 1 px hidden buttons that kitPick plaques click; `#kxcatch` is the designed tap-to-close layer; art missing = CDN 403 (stubbed with a 1x1 png so the scene loader finishes — with images aborted the scene veil «Đang bày cảnh…» never lifts, harness-only).
One transient: Fold seed 2 buổi 0 once had no `#next` with Q=1 right after a phase-B act; the next round continued normally (not reproduced; flagging only).

~85% xong / ~95% chơi được (no servant stopper; the hidden-queue is owned by DAYQ).
