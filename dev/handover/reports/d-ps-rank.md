# D-PS-rank — play-stopper hunt, area «rank» (28/11, flight plan)

PRIORITY #1 CHECK: OD flight plan 28/11 18:10Z/18:25Z/18:27Z (MAIN_STATUS L964–977) | main b9ec6aa2 (LIVE 3211955a + LR-RULES-3 unit D) — existing rank harnesses reused: rank-pace.js, srv-rank.js, maid-ladder-6.js, promo-exam.js, realtap.js | review/* : PLAYSTOP-DAYQ (hidden queue, MAIN), HAU-CUNG2, F-FIRSTCARD-CHK — not touched | claims: D-PS-rank = session_01964izEH4T3x5ThYdK1ZXRR (brief dev/handover/briefs/d-playstop-hunt.md).
KIT CHECK: no UI change (test-only branch); no kit part touched.
START_CTX ~3 % (estimate, 1M window); now ~20 %.

## Verdict
**No play-stopper found in the rank area** on Fold 755×1000 (touch) and iPad 1180×820 (pointer), main b9ec6aa2, after a fair sweep (below). No game code changed → nothing to review/land.
One **near-stopper outside the rank area** (kit panel) is reported to Foreman D / KK78 below (not fixed: kit part, law 9).

## How
- `dev/test/d-ps-rank.js` + `dev/test/d-ps-rank-scen.js` on **review/d-ps-rank 417c28f7** (test-only). Boot the build, put the state in the area through the game's own functions (setup only), then every action is a REAL hit-tested tap (`dev/test/realtap.js`: touchscreen.tap on Fold, mouse.click on iPad; `rt.choose` for hand cards) until the page is free again. Stoppers logged: JS page error; a layer with no tappable button for 8 s; same screen after 4 taps; «Sang buổi» disabled with the page free and no way-on button; a refused tap (covered / off-screen).
- CDN host is 403 here → the harness answers it with a 1×1 picture (brief: missing pictures are not a stopper) so scene veils do not wait.
- usage: `node dev/test/d-ps-rank.js <url> <outdir> dev=fold|ipad|both [only=<regex>]`; shots go to <outdir> (never git).
- Existing gates on main b9ec6aa2: rank-pace.js ALL PASS (exam window family, maid road 1→5, double doors, Tân Giả khố «Nghỉ tay» BẠI row, old saves); srv-rank.js 14/14; maid-ladder-6.js PASS; promo-exam.js 18/20 — the 2 FAILs are stale test text (card now says «trượt: … chờ kỳ sau», not «chờ N tháng»; result-frame read after the frame closed) — real-tap run of the same door passes (rank +1).

## Coverage (screen · device · result)
| screen / door | Fold | iPad |
|---|---|---|
| Khảo hạch tấn phong window card «Thi ngay» → rounds («Bỏ qua» / «Môn kế tiếp» / «Xem kết quả») → Thánh chỉ «Đã hiểu» → Rương Nội vụ phủ / Trân phẩm / Phẩm phục «Nhận» → Nội vụ phủ phụ cấp người hầu → Lễ tấn phong → page free; rank +1 | OK | OK |
| same, forced fail → cooldown (cd set), no rank, page free | OK | OK |
| «Để sau» on the window card → exam later from the Hành sự card → pass, rank +1 | OK | OK |
| ✕ («Quay lại») inside the exam frame on a board / rules screen → round given up → next round → result → closes (= known E-a «Quay lại = 0 điểm», owner bug held by E, not new) | OK | OK |
| month decree (promote) ranks 0→1→2→3→4 with all reward screens + phân cung «Về nơi ở mới» | OK | OK |
| high ranks from Phi (decree screens) | OK | OK |
| phanCungEdict panel (her + 5 consorts) «Về nơi ở mới» → then() runs | OK | OK |
| maid: Khảo hạch Nội vụ phủ «Thi ngay» → pass → rung 1→2 | OK | OK |
| maid: every Hành sự act card (doors Hầu việc / Học / Nghỉ ngơi / Kiếm thêm / Dò la cho chủ incl. Lén giữ đồ, Nghe ngóng, Tự đi dò la, Canh chừng) chosen and driven to the end | OK | OK |
| maid: same cards, backed out with Lui / ✕ | OK | OK |
| Tân Giả khố: «Nghỉ tay một lát» + «Giặt đồ» + Sang buổi until the term ends → reassigned (lau 0, rung 1) | OK (12 rounds) | OK (16 rounds) |
| maid → Đáp ứng (srvRise) Thánh chỉ «Đã hiểu» → «Tạ ơn» | OK | OK |
| real buổi: consort 23–24 buổi (rank 0/1→1/3), maid 15–24 buổi, every dialog by first option | OK | OK |
| page errors (all runs) | 0 | 0 |

## Found, not a rank-area stopper (for Foreman D → KK78 / goal-link owner)
1. **«Cách làm» goal panel has no ✕ / Lui** (KIT §6.2l kitHowPanel, jopic.js:578–590). Its only button is «Đi tới»; kitCloseSync finds no closer (no #mr close, no cancel opt) so no ✕ is drawn and tap-outside does nothing. «Đi tới» does close it (and walks her there), so it is **not a softlock**, but a player who only wanted to read «Cách làm» cannot decline. Reproduced Fold + iPad (`only=howpanel`). Reached on the maid road from «Xong việc: Làm một việc hầu hạ» goal links. Fix belongs to the kit keeper (add the kit cancel «Lui» opt / close row to kitHowPanel) — KIT REQUEST candidate, not done here (law 9).
2. «Xong việc» tutorial panel → link → «Cách làm» → «Đi tới» returns to the same «Xong việc» panel (it stays queued under). «Lui» leaves. Cosmetic loop, not a stopper.
3. Ring «Từng người / Từng nhóm» (jkring) ‹ › — harness saw an unchanged screen after 3 taps on «›» on Fold (title stays the rank name); ✕ always present; not verified further (out of area, not a stopper).
4. Robot-rt lives on the cnv/td origins were stopped: with the CDN 403 each scene veil waits, ~3 buổi / 15 min (environment, not the game).

## Handover
Nothing open. Harness on review/d-ps-rank 417c28f7 can be rerun on any later LIVE: `node dev/test/d-ps-rank.js http://127.0.0.1:<port>/index.html <out> dev=both`.
