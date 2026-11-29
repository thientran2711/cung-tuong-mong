# E-FS7 results (Fold 755x1000@2, bot=sens ≈ skilled; real taps; depth 7)
START_CTX ~0%. Reports to Foreman E (now ROOT child 1 session_01DgYSWnfmRbkZT23NQSBKD2). No PLAYSTOP found so far.
| life | seed | build / harness | ending | age | buổi | VALID | playstoppers |
|---|---|---|---|---|---|---|---|
| fs7-l1 | 707 | 726c742a / c826-era (f65d019b) | Ban hoa | 18 | 1 | INVALID (ruling a: unplayed debut board huong 2 moves raw 0) | – |
| fs7-l2 | 711 | 726c742a **pinned old build**, harness f65d019b | Xuất gia — game-imposed (Hoàng thượng nhường ngôi, lệ cũ, no child) | 32 | 1848 | VALID (exit pick —, 23328 taps, 0 dead buttons) | 0 |
Shots (not in git): /home/user/wt/fs7-out/shots-fs7-l2/ (end.png = clean ending dialog with «Chuyển kiếp»).
## Logged only (no PLAYSTOP)
- Đông sở NO-EXIT / Bắc sở no-clock loop / area-tap blocked: harness false positives (C15/B-PLAYSTOP-ROLES).
- SAVE STALE at every CP: harness false alarm (ruling b). Real reload check: still TODO on L3 (new harness e0cad544).
- Go board #kg82 «Cờ» 0/10, 6-min no-move loop ×2 (harness board-loop family): ✕ close present, life continued. Evidence l2.log lines 70/85, shots stuck-1.png.
- Dress-up .kscn picker stalls (refused taps: disabled «Sang ngày mới» / gone «Ta biết rồi»): scene has own controls, life advanced → not a hidden-queue softlock.
- Known 404 families: ico-download.webp, /%23n, /https://ctm-img…/*.webp (lanh-cung-xuan-trua ×300, phi-tan-cung…).
- LIVE moved during run: 726c742a → 6df77f90/56ce1363 → 6e12f22e → bd3e06b4/0a2e98b4. L3 on newest LIVE + harness e0cad544 (flag «harness e0cad544»).
