# D-FINAL-LIVES — flight QA, D areas (findings only) — Foreman D c5
PRIORITY #1 CHECK: OD flight plan 28/11 18:05Z/18:25Z/18:27Z | main LIVE c73c7c5d (frozen line) | review/* harnesses reused (no new harness): d-ps-rank 417c28f7 (d-ps-rank.js + scen), d-ps-gift 1e68da79 (gift-flow-ps.js), d-ps-heir-r1 4c2f221e (d-ps-heir.js + scen, qnull-net.js), d-ps-oan-sweep.js (on main) | claims: B-FINAL-LIVES (maid/consort/punish), E-FS1..9, F flight2 — not touched.
Session: session_01964izE8T27iFjvzGRKSTVN, START_CTX ~4 %.

## Setup
- Sparse worktree /home/user/wt/dfl at LIVE c73c7c5d; built index.html served by python http.server; harness files copied from the review branches (not committed). CDN host ctm-img…workers.dev is 403 here → pictures missing (not a stopper per earlier briefs).
- Runs: `node dev/test/d-ps-rank.js <url> <out> dev=both`, `node dev/test/d-ps-heir.js <url> <out> dev=both`, `node dev/test/gift-flow-ps.js --root . --dev fold,ipad --out <out>`, `node dev/test/d-ps-oan-sweep.js index.html`.

## Results on LIVE c73c7c5d (real hit-tested taps, Fold 755x1000 touch + iPad 1180x820 mouse)
| area | case | Fold | iPad | note |
|---|---|---|---|---|
| RANK | exam pass / fail / «Để sau!» → exam later from Hành sự card | OK | OK | |
| RANK | exam-close-x (✕/«Quay lại» mid mini-game) | harness STOP «loop» | same | FALSE ALARM: first drive(max 4) cannot finish a mini-game by design; PSDBG rerun: «Quay lại» → next môn → «Xem kết quả» → page back |
| RANK | promo-direct (decree → edict → phẩm phục → phân cung) | OK | OK | |
| RANK | promo-month-decree (natural road) | OK | OK | |
| RANK | maid exam rung 1→2 / maid acts / Tân Giả khố / maid → consort / phân cung / promo high | OK | OK | |
| RANK | maid-acts-abort, buoi-consort (5 buổi) | ring ‹ › «dead» | same | ring «Từng người» ‹ ›: harness sig = front person's rank word («Tú nữ», «Quý nhân», «Thường tại») so a turn to another person of the same rank looks unchanged; ✕/Lui always on screen and used → not a stopper (same as d-ps-rank note 3) |
| RANK | buoi-maid | harness «covered (#kxcatch)» | OK | by design: KẾT QUẢ card up, first tap only closes it (shot checked) |
| RANK | howpanel «Cách làm» | no ✕ | no ✕ | KNOWN (d-ps-rank note 1): «Đi tới» closes it; not a stopper |
| NIGHT/HEIR | flip-her-night (Kính sự phòng → thị tẩm) | OK | OK | |
| NIGHT/HEIR | preg news / term normal / miscarriage / hard keep-mom / hard keep-child / hard die / stillbirth | OK | OK | keep-child iPad: first run STOP «loop 40» on monthly reward chests, rerun alone OK (68 steps, red «Ta biết rồi» warning before death → «Chuyển kiếp») = harness timing |
| NIGHT/HEIR | preg-reload (save → reload mid pregnancy) | OK | OK | save restored |
| NIGHT/HEIR | preg-months-play | ring ‹ › «dead» (Mệnh truyện «Hội Phượng · Chuyện bên lề hội», 1 item) | OK (211 steps) | ✕ on screen; not a stopper |
| NIGHT/HEIR | kids-grow (14 months) / cycle-months | OK (446 / 239 steps) | OK (403 / 264 steps) | |
| GIFT | 20 gift/letter families × all options + follow-ups + save/reload of the open card | 20/20 OK | 20/20 OK | gift-flow-ps 40 cases 0 FAIL (giftin_delay SKIP by harness) |
| OÁN | 33 intrigue cards × options (EV registry) | PASS, 0 page errors | PASS, 0 page errors | |
| OÁN | C1 covKill at Sức 3 → «Sắp kiệt sức» first, alive | PASS | PASS | |
| RANK | selx-banhoa.js (Ban hoa gate, laws 1/4/7/11) | 0 FAIL | — | |
| all | dead-card.js | PASS | — | |
| HEIR | dc-borrow-fail.js (lapsed-festival borrow) | A OK · **B FAIL** | A OK · **B FAIL** | = PS1 |
| HEIR | qnull-net.js | 4/5 FAIL | 4/5 FAIL | = PS1 (net missing) |
| all | page errors in the life runs | 0 | 0 | |
## Re-checks on later LIVE
- f27e47fe (K2 + P picker-dom): gift-flow-ps 40 cases 0 FAIL.
- 593f041c (HEIR): dc-borrow-fail 4/4, qnull-net 10/10.
- 593f041c (HEIR) full D re-run, real taps Fold + iPad: d-ps-rank 44 cases (harness flags 23), d-ps-heir 26 cases (flags 4), d-ps-oan-sweep ALL PASS (33 cards x2, 0 page errors). **0 real stoppers.** Flags checked by shot: ring ‹ › «dead» («Thường tại», «Hoàng hậu», «Phi», «Phúc ấm đầy nhà») = known sig blind spot, ✕ on screen; maid-acts iPad «covered» x8 = harness drifted into the open Hậu cung ring (✕ shown), act cards behind it; exam-close-x loop + howpanel = known; promo-direct Fold covered = tap during card deal, rerun ok (94 steps); cycle-months Fold covered = dawn beat «Chạm để bỏ qua» over KẾT QUẢ, rerun ok (252 steps); kids-grow Fold loop/covered = night result overlay (#kneov, «Nhận» on screen) over the reward card, dayq2 on-screen guard → not a softlock.

## Play-stoppers
- **PS1 (STILL LIVE on c73c7c5d) — null card in the notice queue after a lapsed-festival borrow** = the D-PS-heir stopper; its fix review/d-ps-heir-rv c681bed3 (LAND READY 03:45Z) is NOT on the frozen line (kitQClean absent). Repro: `node dev/test/dc-borrow-fail.js http://127.0.0.1:<port>/index.html <shots>` (from review/d-ps-heir-rv) → case B FAIL Fold + iPad: «Mượn trâm đồng mai hoa của Hoàng hậu …» → KẾT QUẢ «đã có người mượn trước», Q=["null"], no dialog, «Chờ tin» greyed for ever. qnull-net.js 8/10 FAIL. Unguarded producers on LIVE: jdc.js:217, jdc.js:232, j95b.js:217, jeitem.js:114. Reported FOR MAIN 198 PLAYSTOP + Foreman D. **CLOSED on LIVE 593f041c (unit HEIR landed): dc-borrow-fail 4/4 ok, qnull-net 10/10 ok, Fold + iPad.**

## BUG candidates (after flight)
- B1 ring ‹ › with ONE item (Mệnh truyện scene strip «Trăng soi rèm ngọc»): arrows drawn but nothing to turn to → looks dead. Kit: hide ‹ › when N<2 (jkring/jkring-item). Not verified by hand for N≥2 rings (harness blind spot, see table).
- B2 «Cách làm» panel has no ✕ (known, d-ps-rank note 1).
- Note: harness runs lost their browser twice = my own `timeout` wrapper, not the game.

## Step 2 — FINAL LIVE 64444069 (git ls-remote origin main after the 12:00Z last push; LIVE since 11:37Z)
Real taps (dev/test/realtap.js), Fold 755x1000 (touch) + iPad 1180x820 (mouse), local serve of the built root at 64444069. Pictures missing everywhere (CDN 403 in this container) — not a game finding.

| Area | Harness | Fold | iPad | Real stoppers |
|---|---|---|---|---|
| RANK / EXAM / PROMO | d-ps-rank.js (22 cases/dev) | ok except known flags | ok except known flags | 0 |
| NIGHT / HEIR (incl. preg-reload = save+reload «Tiếp tục», preg-months-play / cycle-months / preg-term-normal = 136–226 real-tap steps across many months) | d-ps-heir.js (13 cases/dev) | ok except ring flags | ok except ring flags | 0 |
| GIFT / FAMILY | gift-flow-ps.js | 40 cases, 0 FAIL (both devs) | — | 0 |
| OÁN | d-ps-oan-sweep.js | C1 covKill PASS, 33 cards swept, 0 page errors | C1 covKill PASS; 33-card sweep slow here (first run hit my 30-min cap; rerun running, result appended below); passed 33/0 on 593f041c | 0 |
| OFFLINE / SW | flight-offline.js | **ENV-BLOCKED** | ENV-BLOCKED | n/a |

Harness flags on 64444069 (16 total), every one checked by shot:
- ring ‹ › «dead» (people ring «Quý phi»/«Phi»; Mệnh truyện scene ring «Công cứu tế», «Thương dân năm đói», «Bạc nợ quỵt trắng», «Nuốt ruộng công điền»; «Việc khó xử» choice under div.kring-band) — ✕ on screen every time → not a stopper. NOTE: some of these rings show 2–3 items, so the harness blind spot is not only the N=1 case of B1; whether ‹ › really turns a 2-item Mệnh truyện ring is UNVERIFIED (log-only, see B1).
- exam-close-x loop, howpanel «Cách làm» no ✕ (B2), buoi-maid «Sang buổi» under #kxcatch (first tap closes the info card, by design), preg-hard-keepmom Fold loop (seen before on c73c7c5d, iPad ok) — known, not stoppers.

Offline: sw.js install precaches 28 CDN JSON files (PRE) with cache.addAll; this container cannot reach the CDN, so the worker never installs → flight-offline Fold FAIL 7 (all downstream of «SW does not control the page»). Routed by Foreman D to MAIN's FLIGHT-OFFLINE seat (has CDN) on 64444069. Risk posted FOR MAIN 200 (Foreman D 12:35Z): addAll is all-or-nothing — one missing PRE JSON on the CDN = no offline for every player; needs a 200-check of every PRE URL.

Verdict 64444069 (D areas): **0 play-stoppers, 0 JS page errors, saves reload.** Offline not verifiable here.
- oán iPad sweep rerun on 64444069: ALL PASS (33 cards, 0 page errors) → OÁN fully green on both devices.
