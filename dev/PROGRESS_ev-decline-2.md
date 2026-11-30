# PROGRESS ev-decline-2 (EV-DECLINE-2, MAIN 209 brief; owner OD 29/11 ~20:24Z «Rồi nút chọn không chuộc đâu?» + law 2 OD 27/11 ~00:46Z)
Base: review/lr12-rules 4119c610 (carries EV-DECLINE 37f59264). Branch review/ev-decline-2.

PRIORITY #1 CHECK: OD L2847 (ruling) + L2717 (law 2 Nhẹ·Vừa·Nặng) + OD 13:20Z (5) «confiscated: back only through atonement» | main: jil.js PEND.ilback (EV-DECLINE «Chuộc về» + «Thôi, không chuộc»), BAL.il, KK87 law-2 pattern j70/jrash/jface «<road> · nhẹ|vừa|nặng» bạc ↔ Sức (BAL.fcond.xinSuc) | review/*: ev-decline(-rv209) 37f59264 (in lr12, base) | claims: none.
KIT CHECK: reuses kit option card (j67 line rows Tốn · Thành · Mất, odds word via `p` → kodds), hand cards (jkhand), tier word in the title (KIT §399 ACT-MERGE «<road> · nhẹ»), KIT 32.10 decline card unchanged. One KIT REQUEST (item price in Tốn) → dev/kit/KIT_REQUESTS.md.

## What changed
- jil.js PEND.ilback «Đồ cũ trở về» (law 2): roads now
  - «Nhờ thái giám dò hỏi xin về · nhẹ» — Tốn Sức BAL.il.askSuc (4) · odds BAL.il.askP (45 = Tùy duyên) · thành: piece back · hỏng: holder asks BAL.il.askUp % more (x.pr raised; host side).
  - «Chuộc về · vừa» — Bạc x.pr, sure (unchanged road, tier word added).
  - «Đem <món> đổi lại · vừa» — the matching NON-bạc road of the bạc road: her cheapest durable piece (ilDur, in S.inv, not worn, not a sắc phong item, not the same piece) worth ≥ ilVal(piece); sure. Law 6c: the given piece goes to the box as ownerless at «mkt» (the holder's; may be resold/bought by NPCs, ilWeek), never offered back as HER ransom piece (own "", ret 1e9). Shown only when she owns such a piece.
  - «Thôi, không chuộc» — NO road card (EV-DECLINE, unchanged).
- jitev IEV_PID.ilback: acts derived from the live option list (every road = "back", «Thôi…» = null).
- jcoopworld: guest seat swap — her pay {iu} rides COOPW.ilWant; if the host piece was gone, P2H.iltake answers ilrefund {iu} and P2H.ilrefund hands her traded piece back (ilTake). Nhẹ miss on the guest seat does not raise the host's price (host box = world truth; logged).
- jbal2 BAL.il: askSuc 4, askP 45, askUp 25 (law 4).

## Family (law 11) — 4 same-kind cards
| card | roads before | law 2 check | after |
|---|---|---|---|
| jil PEND.ilback «Đồ cũ trở về» | Chuộc về (bạc) + Thôi | bạc road with no match → FAIL | nhẹ Sức+odds · vừa bạc ↔ vừa đổi món · Thôi |
| jil PEND.ilconf «Đồ bị tịch thu» | Chép kinh sám hối (Sức) + Thôi | no bạc road → law 2 match N/A; a bạc road is FORBIDDEN by owner OD 13:20Z (5) «back only through atonement» | unchanged |
| jnf PEND.nfsum / jctn PEND.ctnsum | Tắm gội chờ giá + Cáo bệnh | no bạc road, one matter (go / decline) | unchanged |
| j77 j77LastWalk | Đi (khắc) + Thôi, ở lại đây | no bạc road | unchanged |

## Tests (Fold 755x1000 + iPad 1180x820)
- `node dev/test/ev-decline-look.js index.html <out>` PASS — cases ilback / ilback-poor / ilback-swap (new) / ilconf / nfsum / ctnsum / lastwalk; every case checks all required roads on show + no ✕; new functional check «swap-road»: piece back in S.inv, traded piece gone from S.inv and held ownerless at mkt. Stills looked at (fold-ilback-poor, ipad-ilback).
- `node dev/test/thoi-cards.js` PASS · `python3 dev/test/ev-decline-static.py` DECIDE-1 0 / inline 0.
- kit-std-scan REPORT_ONLY: X06 12 · X08 4 · X18 8 = base 4119c610 identical (one flaky X01 nav:how on the 1st run, gone on re-run; not touched here).
## Open
- KIT REQUEST: the swap card's FACE Tốn line reads «Tốn: không» (kit keeps only stat prices in Tốn); the enlarged card shows Mất «<món> ra ngoài cung». Needs a kit item-price field → kit keeper.
