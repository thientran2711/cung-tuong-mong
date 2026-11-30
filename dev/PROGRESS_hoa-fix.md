# PROGRESS hoa-fix (worker HOA-FIX for MAIN CHÍNH 210; reviewer RV-214)
START_CTX ~5 % (session_018GAZkBBPZrNiNpopN4vzqN). Branch review/hoa-fix on origin/main 98d3566b.
PRIORITY #1 CHECK: OD 7 (L944, 1993, 2005, 2031, 2034, 2071, 2892) | main dev/build/jcraft_hoa.js (engine ikebana), j91.js KG82_CRAFT.hoa, j82.js KG82_TAP.hoa, jbal2.js:406-431 BAL.mgTier.hoa + lev.hoa, dev/test/mg-craft-hoa.js | review/* none | claims none.
KIT CHECK: reuses kg82Lbl (board label), kg82Pop (word pops), .kgt-hand + KG82_HAND (the Hướng dẫn hand), BAL.mgFx ring/glow, k91Btns ✓, kgReady open rows. No new kit part, no private CSS.

## Owner row (verbatim, law 15)
(30/11 ~02:15Z, MAIN CHÍNH 210 chat) OWNER (verbatim): «Sửa cái game cắt tỉa hoa cắm bình, bà mẹ nó, game gì không biết cắm sao luôn» → BUG (mini-game Cắm hoa, j91.js mg-craft-hoa «Chọn mùa · cắt cành · cắm thế thiên–nhân–địa», BAL.mgTier.hoa): she cannot tell how to play. RULES (MAIN rec applied, law 5 + 12): (1) she must know what to do at every step WITHOUT reading a manual: one short cổ trang line per step + the next target lit (which branch, where to cut, which vase spot), a ghost/arrow for the first move, and a clear «đúng / chưa đúng» feedback each step; (2) controls that work by plain tap on Fold and iPad (no hidden drag/long-press; if drag is used, the tap path also works); (3) the score rule is shown before start in one line (what makes Thiên–Nhân–Địa right); (4) difficulty still rises with rank (law 5) but rank 1 must be playable on the first try; (5) whole group (law 11): check every other mini-game for the same «don't know what to do» fault and list them.

## Step 1 — LIVE findings (real taps, Fold 755x1000 + iPad 1180x820; sent to MAIN 210 before code)
1 rules screen named only «chọn hoa + cắt cành»; no Thiên–Nhân–Địa rule, no seat / lean step. 2 no step line in play. 3 cut = hidden vertical SWIPE only; a tap on the stem / mark did nothing. 4 seat = DRAG only; tap stem + tap vase did nothing. 5 lean = drag only. 6 no «đúng / chưa đúng» per step (only stars per vase). 7 ✓ live from the first stem: a stray tap judged an empty vase (✗). 8 at contest «Vừa» the cut mark was faint/absent (ghost lever). Also: LIVE ease 0 oracle run never finished in 90 s (mg-craft-hoa.js FAIL); now finishes.

## Fix (before → after)
| step | before (LIVE) | after (review/hoa-fix) |
|---|---|---|
| rules screen | Chạm: «Chạm đúng hoa của mùa, cắt cành cho dài đúng so với bình.» | Chạm: «Chọn hoa đúng mùa · chạm vạch sáng để cắt cành · chạm bình để cắm · chạm vòng sáng để nghiêng.» + NEW open row Đúng: «Thiên cao nhất (rưỡi thân bình) · Nhân bằng ba phần tư Thiên · Địa ba phần tư Nhân; cắt đúng dài, nghiêng đúng thế.» (KG82_RULE, generic per kind) |
| step line | none | one line on the board per step: «Chọn hoa đúng mùa trong khung cửa» · «Cắt cành Thiên: chạm vạch sáng trên cành» · «Chạm miệng bình để cắm cành» · «Nghiêng cành Thiên: chạm vòng sáng» · «Đã cắm đủ: chạm ✓ để thầy chấm» |
| pick | tap (kept) | tap + «Đúng hoa của mùa» / «Chưa đúng: hoa trái mùa, chọn lại» |
| cut | swipe only | TAP the stem where to cut (swipe still works); lit mark; «Đúng: cành Thiên vừa dài» / «Chưa đúng: … dài quá / ngắn quá» |
| seat | drag only | TAP the lit vase mouth (drag still works); «Đã cắm cành …: giờ nghiêng cho đúng thế» |
| lean | drag only, faint dash | TAP the lit ring (drag still works); «Đúng: … nghiêng đúng thế» / «Chưa đúng: nghiêng quá / chưa đủ nghiêng / sai bên, chạm lại ngọn để sửa»; the stem just set must be leaned before the next cut |
| first move | none in play | kit hand (.kgt-hand «chạm») on the first pick / cut / seat / lean of vase 1 |
| ✓ | live from the start | off until every stem is set and leaned |
| law 5 | ghost [0,1] hid the mark at hard | NEW levers BAL.mgTier.lev.hoa.band [.22,0] / fan [22,0]: easy = one exact lit mark / ring; harder = a lit band / fan sitting off-centre (random ≤ .6 of its half-width) so it says «about here», never the answer; ticks fade (ghost), tolerances + time tighten, look-alikes rise as before. Line + tap path at every rank. |
| oracle | drags | taps (tutorial hand now says «chạm») |

Files: dev/build/jcraft_hoa.js, dev/build/j82.js (KG82_TAP.hoa + KG82_RULE + kgReady open row), dev/build/j91.js (KG82_CRAFT.hoa.how), dev/build/jbal2.js (lev.hoa band/fan + note), dev/test/hoa-fix.js (new).
Note to MAIN: MG_CRAFTS §3 «no word in play» is overruled for this board by the owner's 30/11 row (one line per step); the DOM play area still holds only ✓ (the line is drawn on the board).

## Tests (local build dev/index.html from this branch)
- node dev/test/hoa-fix.js dev/index.html 755x1000 → ALL OK (13 checks); 1180x820 → ALL OK.
- node dev/test/mg-craft-hoa.js dev/index.html 755x1000 → ALL OK (ease 0 now ends: raw 9.99; LIVE FAILed here).
- Tap-only full plays (real touch taps, contest + ease 5 + ease 0, Fold + iPad): every board ends, raw 9.45–10, no page errors.
- dev/test/mg-craft.js: FAILs at «ve own case» (browser closed) — SAME failure on unmodified origin/main (pre-existing, not this branch).

## Step 3 — whole group (law 11): other mini-games with the same fault (report only)
Runtime scan of every KG82_KIND (first move from each engine's KG82.peek, then tap-source + tap-target): 
A. Place-by-drag, a tap-tap path would fit (same fix as hoa): Câu đối (doi), Vẽ thủy mặc (ve), Khéo tay cắt hoa giấy (kim), Lễ nghi (le), Trị cung (tc), Thái hậu hỏi (thq), Dán hoa điền (hoadien), Điều hương sliders (huong: tap on the track) — tap-tap does NOTHING today.
B. Gesture by nature (tracing / fling / stroke; tap path not meaningful) — need at least the step line + first-move hand in play: Thơ (tho), Chép kinh (kinh), May áo (may), Chải lông thú (thu_tam), Đầu hồ (dauho).
C. OK on tap: Hoa đăng (den) tap-tap advances; tap / timing / hold games (dan, hat, co, ban, doden, theu, mua, td_*, chai, xa, duho, tat, ne, nghe, truyen, mac, thoico, thu_choi, tuoi, co7, banh) are not drag-bound.
D. No game besides hoa (now) draws a per-step guide line in play; most give only end-of-round stars / pops → MAIN to decide whether the step-line + «đúng / chưa đúng» rule goes to the whole family (I can do group A next, same pattern).

## r2 (MAIN 210 GO + side bug 9)
- Side bug 9 «Cắm hoa: Thủy mặc»: kg82Kind mapped art key "hoa" through KG82_PLAIN (hoa → ve, the Họa painting board) before looking at the art name, so playArt({art:'hoa',artName:'Cắm hoa'}) opened the Vẽ board/title. Fix (j82 kg82Kind): art "hoa" whose name says «cắm» → kind hoa. Check: art hoa+«Cắm hoa» → hoa; art hoa (no name) / «Họa» → ve (unchanged). Real callers today (ARTS key hoa = Họa; works go through jwkg kwkG) were already right; the test caller and any future caller now are too.
- iPad board size: the board height is the kit cap kg82Canvas = min(W×1.08, 480, 0.56 × screen height) shared by every mini-game; on iPad 1180x820 it is ≈459 px tall beside the kit figure column. A bigger board = a kit change for the whole family (KIT REQUEST to the kit keeper), not done here.

## Handover
Done: steps 1–2 + 3 (list). Remaining: RV-214 review; MAIN decision on groups A/B/D.
