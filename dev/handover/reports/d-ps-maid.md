# d-ps-maid — play-stopper hunt, area MAID (her own maids / eunuchs) — 28/11 ~22:30Z

PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z/18:27Z | main LIVE fc921460 at start | review/* none on servant play-stoppers (MAIN PLAYSTOP-DAYQ owns the hidden-queue softlock) | claims D-PS-maid (this seat).

Branch: `review/d-ps-maid` 2f297691 (rebased on LIVE c2ac3711 for the follow-up) (TEST-ONLY: `dev/test/d-ps-maid.js`; no game code touched). Build: `python3 dev/build/assemble.py && node dev/test/d-ps-maid.js [seeds] [fold|ipad] [buoi]` (`SHOWCLICK=1` lists every tap, `DUMP=1` dumps the card buttons).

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


## FOLLOW-UP (Foreman D c2 21:50Z «close the gap») — servant death / sold-off / spy-reveal, Fold + iPad, LIVE c2ac3711
Harness: `dev/test/d-ps-maid-loss.js` (`CASE=<0..2> OPT=<n> node dev/test/d-ps-maid-loss.js fold|ipad` = one card option per fresh life, real taps; no env = the logic cases). Forced with dev hooks (AP_MK builders, fireServ, servCaught, servDo, spyFound; `__e68off=1` to bypass the optional-card gate).
| Case | Fold | iPad | Result |
|---|---|---|---|
| «Kẻ hầu xin» Cho 10 lượng / Từ chối | ok | ok (first tap needed retries, ended ok) | bạc -10 on Cho, 0 on Từ chối; card closes |
| «Hàng chợ đen» Mua / Không mua | ok | ok | Mua: bạc -21, item really lands in Tư trang (inv 19→20) = law 6c ok; Không mua: no change |
| «Có người đến» svDefect Thu làm tai mắt / Đuổi về | ok | ok | Thu: bạc -20, she gets a spy; Đuổi về: no change |
| Đổi người (fireServ = sold-off) | ok | ok | line «Trả X về Nội vụ phủ. Bạc -20, Danh -1…» in the Sổ ghi; the cost is on the button (TỐN) before the tap |
| servCaught (her servant dies in prison) | ok | ok | line «X bị đánh chết trong ngục Thận Hình ti.» in the Sổ ghi; items/bạc untouched |
| Tra khảo a found spy → «Đuổi khỏi cung» | ok | ok | line names the spy and WHO she served («khai là tai mắt của …»); in the Sổ ghi |
| spyFound (spy reveal) | ok | ok | servant stays in her household, reveal line in the Sổ ghi |
| Phạt vô cớ (may sell her out later) | ok | ok | line shows the cost and «mang hận … có thể bán» warning in words |
No JS error, no dead dialog, no covered option, no item lost.
Observations (NOT fixed here, not play-stoppers):
1. **Hidden queue, 2nd evidence for PLAYSTOP-DAYQ**: after «Hàng chợ đen → Mua» the follow-up card «Nội vụ phủ điều người» (the Nội vụ phủ re-staffing card, pushed because my forced servants exceeded the rank cap → capSweep) stays Q=1 with no dialog (Fold + iPad, deterministic). Caveat: forced servant count; still a hidden Q[0].
2. **Law 6b gap (design, not a stopper)**: a servant who is returned (Đổi người), dies (servCaught) or is thrown out (Tra khảo) leaves EVERY household list (`servById(sid)` = null); the only trace is her name in the Sổ ghi line. No registry / news entry keeps her (so «a person named in any road still exists somewhere» does not hold for these three exits). A fix = a small `S.exServ` record + «Nội vụ phủ» pool; needs the owner's/main's go (law 16/18), so only reported.
3. Warning-before-loss: Đổi người and Phạt show TỐN / mang hận in words on the button; servCaught death comes from SENDING a servant on a harmful deed (j9:139, 30 % after a failed confession roll) — I did not verify the send-card names that risk; Che chở (đang bị bắt tội) is the visible rescue after trouble. Open: check the send card's risk word.

~92% xong / ~95% chơi được.
