# flight2-s23b — findings (seat s23 #1)
Life: flight2-s23b · fold 755x1000 · cautious · seed 2026112601 · build PIN b=7a717178dfed (s 52463f6e, = origin/main b6d0d649) · harness robot-rt.js @ b6d0d649.
Result: **LIFE DONE — «Vợ quan thanh liêm» (xuất giá, before entering the palace), age 19, year 2, buổi 230, taps 987, stuck 0, dead 0, bugs 0.** Audit: see -audit.md. Ending card «Thanh bạch trọn đời / Mở Sổ luân hồi» + «Tiếp theo» readable (flight2-s23b-end.png).
## Road to the ending (all real taps)
1. «Chiếu tuyển tú» (y2, buổi ~1017 steps): options «Ghi tên», «Xin cha lo cho được miễn tuyển…», «Xin tổ mẫu nói với cha cho miễn tuyển (Tốn Sức 10)». The CAUTIOUS persona picked the tổ mẫu exemption (not «Ghi tên»).
2. «Chương 1 · Chờ kỳ tuyển tú» → «Đi làm: Giữ lòng cha mẹ».
3. «Cha định hôn» (y2 buổi 1): «Vâng lời cha» (xuất giá) / «Có cơ · Quỳ xin cha cho đi tuyển tú (Tốn Sức 10)». Robot tapped the Có cơ one (✓), then the dialog came back with ONLY «Lên kiệu hoa — Được xuất giá / Mất kiếp này dừng ở ngoài cung»; robot tapped it (EXIT ROAD, only option left → real ending, VALID).
Note for MAIN/F: a cautious solo life that takes the exemption on «Chiếu tuyển tú» never reaches the palace (ends at age 19, 230 buổi). Not a defect by itself (two-way/tiered choice, ending clearly labelled), but it means «cautious» lives that dodge tuyển tú are short; to test the court the robot must take «Ghi tên». No Ban hoa in this life (Điện tuyển never reached).
## PLAY-STOPPERS: none. 0 bug rows. Console: only the known /img/kit/* and leading-slash 404s from the runner logs.
## Reign / Emperor warnings: none (life ended before the court).
