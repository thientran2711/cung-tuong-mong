# E-FS3 flight seat — results + final handover (29/11 15:00Z, Foreman E ROOT child 3 session_01DgYSWpbCdmZNNuUqW7ZhMG)
Seat session_01DgYSWnh7HGJ9YZMPdyJWAR (depth 6), device Fold 755x1000 + cover (T4: khost=1 HOST mode, 412x1058), persona rand, fresh seed per life, real taps only.
Harness: lives 1-2 f65d019b; life 3 e0cad544; T4 lives 2e01affc (review/flight2-harness-p2) + E-FS2 dlgdom patch (applied clean, dlgdom.patch.used) + LOCAL persona tweak (Foreman E 06:51Z): day-1 «Hoàng thượng» debut card -> «Dâng Kỳ», never «Cúi đầu chờ xét» (untested on a live day-1 card; dev=cover viewport set to 412x1058 in my copy). Flag: «harness e0cad544» for life 3, «harness 2e01affc + dlgdom» for fold-4/cover-1.

## Lives
| life | device | seed | build | harness | end | VALID |
|---|---|---|---|---|---|---|
| E-FS3-fold-1 | Fold | 702152065 | accaaef0 (older pin) | f65d019b | Xuất gia age 25 y8 b1009, 13864 taps | VALID |
| E-FS3-fold-2 | Fold | 772722437 | 52463f6e | f65d019b | Hồng nhan bạc mệnh (Khó sinh) age 23 y5 b649, 9736 taps | VALID |
| E-FS3-fold-3 | Fold | 416168927 | 0d7c87e6+ | e0cad544 | INCOMPLETE-clean, stopped at T3 GO (b~1300 y10, alive) | not a life end |
| E-FS3-fold-4 | Fold | 535262668 | e124b118 = LIVE 64444069 (flight) | 2e01affc+dlgdom | INCOMPLETE at 15:00Z (b1005 y8, alive, maid 2) | not a life end |
| E-FS3-cover-1 | cover khost=1 412x1058 | 752739163 | e124b118 (flight) | 2e01affc+dlgdom | INCOMPLETE at 15:00Z (b417 y4, alive, rank 1) | not a life end |
Dead buttons 0 and stuck 0 on every life (the «dead buttons 1» of fold-3 = «Chọn sổ» ✕ under a #kveil veil, self-cleared ~90 s).

## PLAYSTOPS: 0 confirmed. All rows below are log-only per Foreman E rulings a–d / c
- kipgo off-screen after 8 scrolls / «item pick grid re-opened 3× with no gift» (gift picker family, ruling c): on accaaef0, 52463f6e, 0d7c87e6+ AND flight e124b118 incl. HOST cover → f-giftpick-rv2 b9ca3d13 not in flight build (noted after-flight).
- tú nữ two-tap plaque/hand «Chọn» lift stays («Làm quen với tú nữ», «Xóa dấu vết · Tùy duyên», «Trò chuyện với cung nữ»), «Đông sở» no-exit: harness false positive.
- #kveil «Đang bày tranh…» loading veil flagged «no way out» (6+ times, 26–90 s, self-cleared). Ticket «kveil long 90 s + Chọn sổ ✕ dead under veil» (evidence fold3: noeffect-1795929265840.png, nohit-1795929234331-dump.json; fold2: fold2-kveil-nohit-1795914365724.png).
- HOST-mode cover «no way out» on SCROLLABLE dialogs («Tin báo» kdreach, «Nguy hiểm chung», «Đại hàn, tuyết lớn»): #mb is overflow:auto (sh 1017–2088 > 514–531), action buttons below the fold; all cleared in 12–60 s; harness wheel-scroll in the rotated host frame is the likely cause (dlgdom dumps in cover1 shots). HOST-mode caveat for MAIN: a real swipe should reach them — not proven on a device. Evidence cover1-tinbao-kdreach-nohit.png.
- #kpop hint not closed by 3 taps in HOST mode (cover1-kpop-noeffect.png), cleared 9 s.
- «Luật · Bạc» rules popup over «Thêm cung nữ» (has own ✕), wardrobe «Rương trang phục» flagged «no close/next» (✕ + ‹Vòng present): harness.
- SAVE STALE on CTMZ-packed saves: harness gap (cannot read the packed clock). Restore test at life end not possible (lives incomplete).
- Console: known leading-slash 404 «/https://ctm-img…/…webp» ×400 (older builds), «/%23n» 404, and on flight build /img/kit/emo-anim/binh.webp, /img/kit/emo-fx/binh.webp, /img/kit/emo-chuyentam.webp 404 (missing emotion images — offline pack check).
- Not tested: iPad; the persona tweak on a real day-1 card; OFFLINE mode.

## HANDOVER (seat rolls? NO — T4 done at 15:00Z; START_CTX ~2 %, now ~25 % of window, no roll needed)
State: both T4 lives stopped at 15:00Z per brief. Nothing running. Worktrees under /home/user/wt (h4 = flight harness with my tweaks). Outputs /home/user/out/fs3 (shots never in git).
