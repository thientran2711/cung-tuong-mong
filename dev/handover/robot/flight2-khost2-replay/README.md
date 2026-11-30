# F-KHOST2 replay A/B (s22 #3, 30/11 16:50Z)
Save: flight2-s22m/nohit-5-hoang-thuong-loop-dump-full.json (the .dlg «Hoàng thượng» music-teacher LOOP). Script: replay-dump.js (Playwright, 452x1158 hasTouch isMobile, ?khost=1; seeds localStorage from the dump `ls`, waits for the CDN loader card, real touch taps «Chơi một mình» → «Tiếp tục», closes the news dialog, taps «Sang buổi», taps through the scenes «Cây tỳ bà cũ…» / «Hoàng thượng Trẫm không…» / «Một ánh nhìn…», then measures the option dialog with elementFromPoint).
Same save, same script, only the served build differs:
- OLD 64444069 (flight build): dialog class `keskdscroll kdper kdpbanner kdpall kdreach`, options at y=1059 / 1199 / 1339 in the 820-high frame, hit:false ×3 → NOT reachable; taps on the scene box do not advance (the loop).
- NEW e4aca93f (F-KHOST2): class `keskdscroll kdper kdpbanner kdreach` (no `kdpall`), options at y=427 / 567 / 707, hit:true ×3; a REAL touch tap on option 0 «Giải thích đó là việc học nhạc» closes the dialog and the game goes on.
=> F-KHOST2 fixes the «Hoàng thượng» loop on host cover for this save (deterministic repro).
