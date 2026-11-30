# F-TUT test kit (review/f-tut)
DUMP = path to `dev/handover/robot/flight2-s22r/ktut-loop-dump-full.json` (branch review/flight2-s22 1b79630d). Serve a built site (repo root) with `python3 -m http.server <port>`.
- `DUMP=… node explore.js http://127.0.0.1:<port> fold|ipad <shotprefix> "$(cat proof.txt)"` — direct mode, the dump save by REAL touch: dead link in the restored card → «Cách làm» → «Tới thẻ việc» → coach (honest words) → night → «Sang ngày mới» → goal rail → «Đi làm: Thỉnh an» → tap the lit card → «Xong việc: Thỉnh an…».
  (proof.txt holds PROBE / QUEST markers: replace them with probe.txt / quest.txt contents, as proof3.txt already does.)
- `DUMP=… node ex2.js http://127.0.0.1:<port> cover <shotprefix> "<steps>"` — host mode `?khost=1&krot=1` (game inside the rotated #krotf frame), same path; see reports/f-tut.md for the exact step string.
- `DUMP=… node scan.js http://127.0.0.1:<port> fold|ipad` — family scan: 18 jtq14 goal lines × {elsewhere, already here} «Cách làm» words; 8 act goals × {list scrolled away, read-only card on top} coach result.
- `DUMP=… node geo.js http://127.0.0.1:<port> fold|ipad <outdir>` — every tour step's coach geometry (hole / card / tap blockers / marks) + shot; diff two builds' output for the zero-visual-change check.
- `node tour.js http://127.0.0.1:<port>/ <W> <H> <outdir>` — a fresh life from the title, real touch through the entry and the whole Lời dặn tân thủ (12 steps).
