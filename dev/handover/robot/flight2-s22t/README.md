# flight2-s22t (s22 #3, 30/11) — HOST cover 452x1158 on e4aca93f (F-KHOST2, pin d29dc2a5), seed 2026112688, harness p2
## 19:20Z: no-way-out on .dlg «Bắt mạch, chữa bệnh» (y2 t17 b1, Cố Tịnh Nghi, rank 1, age 21, b198) — ILLNESS-TREATMENT dialog
nohit-bat-mach-dump-min.json / -full.json (full has the save). Class `dlg kpsc kpanel`; options `opt ka kart kopt khideout kodw` (y=1058 …) in the DOM, `khideout`, below the 820 frame, hit:false; exit = harness reload (lvl 3, step 4792). Same plain `khideout` subfamily as «Xử trí» (flight2-s22r/). F-KHOST2 (e4aca93f) does NOT fix it. A player who falls ill on the Fold OUTER screen can be left with no visible cure option on some opens.

## 19:41Z: no-way-out on .dlg «Tiết Đông chí · Chuyện bên lề hội» (y2 t21 b2, Cố Tịnh Nghi, rank 1, b253) — class `dlg kpsc kpanel kdreach`
nohit-dong-chi-dump-full.json (has the save). Options `opt ka kart kopt` (530x173, y=1156 / 1337 …) BELOW the 820 frame, hit:false; exit = harness reload (lvl 3, step 5953). This is the `kdreach` subtype that F-KHOST2 targets («Hoàng thượng» A/B: fixed) — yet it still fails on e4aca93f for THIS dialog (4-option festival side-event with 173px cards). So F-KHOST2 is incomplete for kdreach dialogs with 173px cards / ≥4 options too.

## 21:05Z: no-way-out #3 on e4aca93f in s22t: .dlg «Tin chờ người sai đi» (y4 t37 b1, Cố Tịnh Nghi, age 23, rank 1, b450) — `dlg kpsc kipdlg kpanel`
nohit-tin-cho-dump-full.json (has the save). The dialog has NO visible option cards at all: the only option element (`opt ka khideout kopinfo`, «Tốn Sủng 2 · Được Sức ++, nghỉ trọn…») and its ✓ are 0x0 / khideout, hit:false; exit = harness reload (lvl 3, step 11035). Plain `khideout` subfamily again (cards never dealt).
