# B-KIT-FLIP report — review/kit-hand-flip

PRIORITY #1 CHECK: OD L2766 (30/11 ~13:15Z ✓ bottom edge, canon overwrite) + L2943–2944 (~13:05Z flip, ~13:10Z back = info only, ~13:40Z front = odds squares bar only) + OD 24/11 ~15:15Z mẫu 1/mẫu 4 | main: jkhand kitHand (kitHandBigBuild/Fit/Place/Go/Conf), jkpick conf(), jopic §93.8 kitOddsBadge, kitOptCopy | review/*: kit-tier-rows-r3 e6b7942b = base | claims: this seat (B-KIT-FLIP 13:50Z).
KIT CHECK: reuses kitHand (§101), kitPick conf ✓ (.kbtn.khok.kpk-gob, BAL.kpkgo), kitOdds .kodm (bar + word), §93.8 badge .kodb, kitOptCopy rows (kaRows/kcls). No new private part.
depth 3 · START_CTX ~4 % (1M window).

## Branch
review/kit-hand-flip **f893fa68** = review/kit-tier-rows-r3 e6b7942b + LIVE origin/main 77352d20 (merge f19e8a25; only CHANGE.txt + built files conflicted, rebuilt) + 453a4452 + 9d19b885 + d3be7dcd (turned card ≥ KIT_HAND.big.minBW 200 px: the hand shrinks for a card-tall room; kitHandFresh: the click ending the touch that lifted a locked card never drops it) + f893fa68 (kit-std-scan to the canon).

## What (one kit part, whole family — every kitHand: frame hand, stage Bàn bài via kstgPlate, kitHand.mount hosts; every kitPick plaque)
- FRONT = picture + short name + the odds squares bar on the picture top (word hidden); no rows on the face.
- TAP = the card leaves its slot, grows (one scale, the hand card's own proportions) and moves to the centre WHILE turning over (rotateY, one WAAPI motion, transform only, 440 ms; back 320 ms).
- BACK = same card shape, NO picture: whole name (tier «· nhẹ/vừa/nặng» when the option name carries it) · full odds (bar + word) · Tốn · Được/Thành · Mất/Bại · Kèm (kitOptCopy). Locked card: its why, no ✓.
- ✓ centred ON the bottom edge (straddling) of the big card AND of every lifted kitPick plaque (plaque grows half a ✓ at its bottom so no text sits under it). 2nd tap on the big card still chooses (KK86).
- Close / other card = turns back into the slot. Wide/horizontal info frame removed.
- Judgement calls for MAIN: (a) the big card may now stand over the story box while it is up (owner «to ra ngay giữa màn hình»; still never over the hand row); (b) last resort when the info cannot fit even at the smallest type in the room: the card gets a little wider at the room height (law 10 «text never clipped» outranks the shape; seen only on «Nhận bạc, làm tai mắt» in kit-hand-clip).

## Tests (this container; before = f19e8a25 merge, after = 9d19b885)
| test | before | after |
|---|---|---|
| kit-hand | PASS | PASS (checks rewritten to the canon: flip, back no picture, card proportions, ✓ bottom-edge, front no rows) |
| badge-hand | PASS | PASS (+ «badge = squares bar only, no word») |
| kit-face-r3 | ALL PASS (C2T 110/110) | ALL PASS (C2T 104/106: every hand card = rows on the back) |
| kit-plaque-face | — | ALL PASS |
| kit-tier-rows | — | ALL PASS |
| kit-hand-clip | — | ALL OK (6) (first run FAIL 2 → fixed by the last-resort widen) |
| kit-pick | — | ALL PASS both (✓ check rewritten: centred on the plaque bottom edge) |
| kit-r4 | PASS | PASS |
| kit-hand-mount | FAIL 4 (env) | iPad ALL PASS on d3be7dcd; Fold FAIL 1 = env: the tap hits the boot/loading cover `DIV.modal kpscene kload klife` (CDN slow in this container); the same Fold mount flow by hand (probe) lifts + turns + ✓ OK |
| kit-std-scan REPORT_ONLY (KIT CHECK) | X06 12 · X08 4 | X06 12 · X08 4 (= base; X02 / X21 rewritten to the canon: Bàn bài front has no Tốn row, ✓ centred on the bottom edge) |
Look-gate probe (kit-hand-flip-video.js): big card asp = hand card asp (Fold 1.352/1.352, iPad 1.467/1.467); ✓ dx 0–1 px, dy 0 px from the bottom-edge centre; back has no picture; plaque ✓ dx 1, dy −2/−3 px. Frame times in this headless software-GL container while recording video: p95 50 ms Fold / 67 ms iPad — NOT a device measure; the smoothness gate (OD 24/11 (f)) needs a real Fold + iPad measure.
Test-tool note: kit-hand-god-video.js routes EVERY ctm.test request to the 24 MB page → the renderer is OOM-killed after the first card tap (looked like «page closed»); the new kit-hand-flip-video.js serves index.html only.

## LOOK GATE (Fold 755x1000 + iPad 1180x820, real taps)
- video: https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-banbai.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-banbai.mp4 (deal → tap → grow+turn → back → tap outside → turns back → tap card 2 → ✓ → result)
- video: https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-plaque.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-plaque.mp4 (thẻ gỗ: lift → ✓ on the bottom edge → picked)
- frame strips: https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-flip-strip.png · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-flip-strip.png
- stills: https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-banbai-01.png / ipad-banbai-01.png (front) · *-banbai-08.png (back, sure card) · *-banbai-14.png (back, odds card «Có cơ») · *-plaque-02.png

## Coordination
- B-KIT-TALK session_01N1tNP2MvKuKS8UCc5tJiX5: API unchanged; DOM .khplate>.khfl>(.khff,.khbc); told.
- KEEPER OK asked from B-KIT-ROWS-5 session_01N1tNP3F5LrcyG2iWZA6rvs (pending). QC asked from B-QC «QC review/kit-hand-flip 9d19b885» (pending).

## Update 17:22Z — keeper conditions done → 7af8768c
- (a) RESTACKED on review/kit-tier-rows-r5 181b1092 (a214ef03): r5 kitHandLay face-width retry kept, FLIP face height kept; KIT.md FLIP face kept (canon overwrite of r5's face-rows text); kit-face-r3 C2TF is void for a flip front (a front without rows = C2T). CHANGE.txt: r3 line «ghi ngay trên mặt thẻ đủ Tốn…» removed (overwritten by the flip line).
- (b) jkpick conf()/makeWay() = B-RV-4 c5d3d42b's code + the ✓ centred on the bottom edge (1c1c1b09); not the whole act-card3 branch.
- (c) LOOK GATE NOTE for MAIN / sếp: while turned, the big card may cover the story box INCLUDING the visitor face + name (K-SPK-FACE, OD L2429); they come back when it turns back. MAIN/owner decide.
- 7af8768c: the turned card takes the hand card's proportions at place time (r5 re-lay changed them).
- NOT merged with the new LIVE 5b9b9830 (it carries tier-rows rvb2 + ipad-fit N9 K-PLATE-GROW on the same jkhand/jkpick lines): r5 must restack on LIVE first; this branch follows r5.
- Tests on cbe0131e/7af8768c: kit-hand PASS · kit-hand-mount PASS (Fold flaky on the boot cover in some runs) · badge-hand PASS · kit-plaque-face ALL PASS · kit-tier-rows ALL PASS · kit-hand-clip ALL OK (6) · kit-pick ALL PASS · kit-std-scan X06 12 · X08 4 (= base) · kit-face-r3: C4 2 on Fold (cmTt/cmTd speaker Thải Liên) in the full run only; ONLY=cmT on Fold = ALL PASS (order-dependent; reviewer please look).
- QUICKCHECK cbe0131e --runs 5 (self-run, Foreman B order): core gates PASS · old save ok · open 2975 ms · median new/live: render 310/361, tab 665/663, buổi 2968/2571, tasks>200 ms 82/87 → FAIL «day life longTasks200 > day ceiling 72» on 3/5 runs — the LIVE build is over the same ceiling (median 87) in this container, new ≤ live on long tasks; buổi +15 % (one run 4708 ms).
- New videos on 7af8768c (same URLs, replaced): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-banbai.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-banbai.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-plaque.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-plaque.mp4 · strips https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/{fold,ipad}-flip-strip.png.

## Update 19:13Z — 8ddcade4 (KEEPER OK B-KIT-ROWS-5 18:27Z) · B-RV-5 PASS (code) on 7af8768c
- Stack: e21c426d (r6 216dce77 restack: LIVE N9 K-PLATE-GROW folded into the FLIP fit; §101.14 K-CARD-SUBLINK) + d6e1c180 review/kit-tier-rows-rvb3b (r6 PASS + LIVE d127a760; CHANGE/built only).
- Tests on c2e02972/8ddcade4: kit-hand PASS · kit-card-sublink PASS (Fold+iPad) · badge-hand PASS · kit-face-r3 ALL PASS (C4 0) · kit-r4 PASS · kit-hand-mount PASS · kit-hand-clip ALL OK · kit-plate-grow ALL OK · kit-pick ALL PASS · std-scan = base · kit-set-rows FAIL 6 = identical on pure r6 216dce77 (pre-existing).
- QUICKCHECK 8ddcade4 --runs 5: perf PASS — median new/live render 364/328, tab 715/782, buổi 2660/2520 (+5.6 %, live runs 2336–2868, new 2454–6527 one outlier), tasks>200 ms 62/64. The +15 % on cbe0131e was before LIVE's buoi-perf (e4aca93f); now within run noise. Core gate G4 92b-look-family FAIL 1–2 = flaky «Tâm trạng · Ngươi» ✕ real tap (q 1 after the tap): the SAME FAIL on the pure base rvb3b d6e1c180 (1 of 2 runs) and PASS on LIVE; not this branch (no look-up panel code touched).
- LOOK GATE note (keeper (c)): while turned, the big card may cover the story box incl. the visitor face + name — MAIN / sếp decide. Videos (7af8768c, same look): https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-banbai.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-banbai.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/fold-plaque.mp4 · https://ctm-img.victoria-tntt.workers.dev/img/_review/kit-hand-flip/ipad-plaque.mp4.

## Update 19:19Z — d9052ccc: B-RV-5 FAIL 1 fixed (locked back reason full width; kit-hand check added). KEEPER OK 19:25Z. RV READY → B-RV-5.
