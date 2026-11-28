# flight2-s23a — bugs / findings (seat s23 #1, Foreman F ROOT 8 c4/c5)
Life: flight2-s23a · dev=fold 755x1000 · bot=cautious · seed=2026112593 · pick="Tĩnh dưỡng|Truyền thái y" · build PIN b=66feb9cc6a7c (s b1b1323d, = origin/main 06f1c98a) · harness robot-rt.js @ origin/main 06f1c98a.
Result: **LIFE DONE — Xuất gia (game-imposed ending), age 25, year 8, buổi 1012, taps 8343, steps 10305, stuck 0, dead buttons 0, VALID** (robot-audit: last bot tap was non-exit option «Nhận»; exitPick None).
Ending text: «Thanh đăng cổ Phật · Xuất gia — Hoàng thượng bị nhà Lễ bộ thượng thư dấy binh lật đổ, nàng không con cái, phẩm vị thấp, theo lệ cũ cạo tóc vào chùa». Shot: flight2-s23a-end.png. Ending came right after the Hoàng thượng was deposed (rank 3 «Tần» at that time); the ending screen carried no earlier on-screen warning I could find in the last ~10 buổi (consider for «life ending with no warning» review — NOT filed PLAYSTOP; the ending screen itself is readable and has a working «Chuyển kiếp» button).

## PLAY-STOPPERS: none filed.
No softlock, no dead button, no covered button, no crash, no JS page error (0 pageerror in 4 run logs), no save loss (saves err 0 at every checkpoint; save 252626 chars at buổi 1005). One «SAVE STALE»-class item: none.

## Bug table (8 rows in json, all classified)
| # | kind | what | class |
|---|---|---|---|
| 1 | game | item pick grid: «kipgo» confirm stays off-screen after 8 real scrolls (buổi ~1737 steps) | HARNESS gap per F c4 note (KK78): real player taps .kri-t.kri-front then .kri-main — not PLAYSTOP |
| 2 | harness | area tap would have landed on button «Đeo» — blocked | harness |
| 3 | game | two-tap plaque «Xóa dấu vết · Có cơ · Tốn 2 khắc · 40 bạ»: «Chọn» tapped for real, the lift stays (does nothing) | two-tap family (s2m) — known, fix owner = one-tap/merged-buttons family |
| 4-7 | harness | picker stalled 15 steps/23 s on .kscn «» (noclose 16, last refused tap gone «Chuẩn bị thị tẩm») ×4 → robot tapped Hoa điền / Quay phải / Trang sức / Y phục; life then continued (buổi 795→840) | harness (dress/«thị tẩm» prep picker; not a stuck life) |
| 8 | game | item pick grid re-opened 3× by «Gửi quà mừng» (Tốn món quà 1 / Được thiện cảm) with no gift given (every item locked / confirm never usable) | KNOWN per F c5 19:36Z: offer gate jts.js:370 ≠ PEND.giftpick item lock, worker F-GIFTPICK session_01UV1Szgp4K8F2Xhpm26gTrp fixing. NOT PLAYSTOP |

## Console errors (all 4 run logs, counts as printed by the runner)
- 303× 404 «/https://ctm-img.victoria-tntt.workers.dev/img/…webp» (leading-slash URL, ≥1 image: phi-tan-cung-xuan-sang, a-ca-so-ha-chieu, …) — the leading-slash family, still on LIVE 06f1c98a. 
- 123× 404 «/%23n» (fragment/hash glued as a path).
- 6× 429 /hello; 1× 404 /img/kit/ico-download.webp.
- 404 emo kit images: emo-fx/vui 4, emo-anim/vui 4, emo-tinhtu 4, emo-anim/binh 3, emo-fx/binh 2, emo-fx/ghen 2, emo-anim/ghen 1, emo-hanghai 1.
All cosmetic in the harness (game kept running); offline relevance: image 404s would show missing art without network.

## Watch-list answers
- Ban hoa at Điện tuyển buổi 0–1: **did NOT happen** — debut passed, life reached year 8 (BANHOA TALLY pass for seed 2026112593 on b=66feb9cc6a7c). Per-option picks of the debut cards are in flight2-s23a.json (choicePts/offers) and -moments.md.
- NO-TURN «Sang ngày mới» with queued dialog: not seen (0). «Chờ tin» softlock / no-clock loop: not seen. stuck 0.
- Illness dialog + cure road (Tĩnh dưỡng / Truyền thái y): **no illness dialog appeared in 1012 buổi**, so the pick regex never fired. Only «Cáo bệnh, không dự» as an option on «Hội phối đồ» cards (not picked).
- Promotion roads: 131 seen / 48 picked (decree 100 · exam 24 · select 7). Rank over time: 0 → 1 at ~year 1–3 (rank 1 at y3 buổi 284, flat through y6 buổi 763) → 2 at y7 (buổi ~950) → 3 («Tần») at y8 (buổi ~999). **No demotion, no Lãnh cung.** Road up works on this seed.
- Two-tap plaques: 1 (row 3).
- Dialogs with buttons below the screen: none seen on Fold. Item-pick grid reopen by «Gửi quà mừng»: row 8.
- Harness deaths: runner+server died when this session was idle (≈19:00Z and 19:10Z, 19:20Z), resumed resume=1 three times (ckpt intact, no state loss, content identical); none after the real run_in_background watcher.
