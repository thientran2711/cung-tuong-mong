# flight2-s18g bugs / watch list (build main 42b55b80, b=62cf09ce1877, Fold 755x1000, greedy, seed 2026112582)

LIFE: ended «Nữ phu tử — Nữ phu tử», age 20, year 3, buổi 282, rank 0 whole life. Audit VALID. dead buttons 0, stuck 0, bugs 0 in harness table.
Container idle killed runner+server twice (buổi 41 and 87); both resumed with resume=1, save hash identical each time (no SAVE STALE/REWIND).

## WATCH list
- Ban hoa: NOT seen. Điện tuyển (year 3, buổi 1, tuần 1) offered 2 options, both «Có cơ»: «Đáp lời khiêm nhường» (Tốn không · Thành/Đức nặng hơn) and «Đối đáp lanh lợi» (Tốn … khôn). Robot picked the first. Result: «Trả thẻ bài» (card returned, not «Bị ban hoa, xuất cung»).
- «Trả thẻ bài» then offered ONLY exit roads: «Gả cho Thế tử hầu phủ», «Xin ở vậy, mở lớp dạy chữ cho con gái», «Cắt tóc đi tu» → bot took «Xin ở vậy…» (only options left, so exit pick is valid) → ending Nữ phu tử, then «Chuyển kiếp» dialog (not tapped).
- Question for Foreman D: a «Có cơ» Điện tuyển answer still ends the whole life at age 20 with no non-exit road; same family as the Ban hoa finding (5 of 7 solo lives).
- NO-TURN: none. «Chờ tin» softlock: none. Illness dialog / cure road (Tĩnh dưỡng, Truyền thái y): none (life too short). Dead buttons: 0. Two-tap plaques: none noted.
- Promotion roads seen/picked: 0 / 0 (never left rank 0; life ended at selection).
- Rank over time: 0 throughout. No demotion.
- Console noise (not game bugs): 404 /img/kit/ico-download.webp (×100+), 404 «/https://ctm-img…workers.dev/img/*.webp» (double-prefixed URL, e.g. phi-tan-cung-xuan-sang, ngu-hoa-vien-xuan-sang, lanh-cung-ha-trua), 404 /%23n, 429 /hello. Likely local-serve artefacts; the double-prefixed CDN URL looks like a real path bug on a build served from 127.0.0.1 (check on LIVE).
