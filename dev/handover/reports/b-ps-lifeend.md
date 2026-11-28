# B-PLAYSTOP-LIFEEND (session_01N1tNP6jhs5ivmYeabT5ptu) — report
PRIORITY #1 CHECK ('rebirth'/'ending'): OD 4 | ledger 1 | claims 8 | main: dev/test/ending-screens.js, ending-scan.js, newlife-oldsave.js, newlife-leak.js, hdr-kiep.js, robot-rt.js, realtap.js | review/* 8 (co-op rebirth = COOP r6 seat, not mine) — reused all of them; new harness only for the missing piece (forced ending → real tap «Chuyển kiếp» → 20 buổi → save/reload): dev/test/lifeend-play.js on review/b-ps-lifeend.
depth 7 (limit 8) · START_CTX ~6 % of 1M (used_tokens reads 0; own estimate) → roll at ~31 %, ceiling 60 %.

## Report 1 (11/28/2026 22:20Z) — LIVE c2ac3711
- ending-scan.js: 41 ending callers, untyped/missing 0 (PASS).
- newlife-oldsave.js: FAIL 0 (PASS).
- ending-screens.js (Fold 755, iPad 1180, cover 904): FAILs are geometry of the stand-in overlay art (flower/drape position) + «top bar hidden» on stay endings + 2 iPad setup errors (geS() null for the random origin of that run = test setup, not a player path). No dead/missing ending button on a path a player reaches. Not play-stoppers → parking lot / KIT owner.
- newlife-leak.js: 10 FAIL = old-life caches (kDlgFront, KIT_AV, EMOX, AG, LUX_LAST…) still hold old-life names after a new life. No crash / no stuck seen from it yet; checking whether any shows an old-life person on screen in the new life.
- lifeend-play.js (new, real taps): Fold death → ending screen OK (kes-t-death, «Chuyển kiếp» inside the screen; first the ink entrance «Tiếp theo» covers it = by design, a person taps it first) → new life starts (Kiếp thứ hai) . Harness fixes for hand-style option cards in progress; full 3-device × 11-ending run next.
Play-stoppers found so far: 0.

## Report 2 (11/29/2026 00:00Z) — LIVE c2ac3711, review/b-ps-lifeend 57b6652b (test only)
- lifeend-play.js Fold 755x1000 + iPad 1180x820, real taps: death → ink entrance «Tiếp theo» → ending screen (kes-t-death, «Chuyển kiếp» inside the screen, hit-test OK) → real tap → roulette → «Thân phận kiếp này» → new life (Kiếp thứ hai) → 20 buổi → slot holds the new life → reload → «Chơi một mình» → «Tiếp tục kiếp này» → same life, same day. PASS on both devices (no page error).
- Checked and CLEARED (not game faults, all harness):
  (a) «reload gives another person»: probe dev(scratch) nl-reload.js — the reloaded tú nữ life is the same person; it then ENDED legitimately in the selection («Duyên cung lỡ hẹn», fate «Bị ban hoa, xuất cung») because the bot picked at random, and the bot tapped «Chuyển kiếp». Harness now stops + checks a natural ending.
  (b) «Đông sở» card with no tags: the wooden tags appear after one tap on the stage (dialogue stage), by design.
  (c) «Sang buổi» grey «Chờ tin» with a card queued: a person view is open (✕ + tags on screen) — owner rule (c), the card waits until she closes the view (q-softlock.js covers it).
  (d) Ban-hoa ending: the selection scene «Thái giám: … ban hoa! Chạm để tiếp ▸» plays over the ending screen; one tap on the scene and the ending screen with «Chuyển kiếp» is reachable (new life started). Order is scene → ending: OK.
- Full run 11 ending kinds × Fold + iPad (death, death with a queued card, exile, leave, throne, lãnh cung, grand-exit, rare-exit, REAL triggers: servant xuất cung at srvAge.out on a real «Sang ngày mới», old-age illness death, lãnh cung madness) restarted with the harness fixes; cover 904 after.
- newlife-leak.js 10 FAIL = memory caches only (kDlgFront = last front card, KIT_AV avatar cache, EMOX registry, AG): no old-life person shown on screen in any new life I played → PARKING LOT (memory hygiene), not a play-stopper.
Play-stoppers found so far: 0.
