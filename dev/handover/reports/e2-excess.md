# E2-EXCESS — N6 «Coi lại game coi có các gì nhiều quá thì giảm bớt» (OD L2893) — TABLE BEFORE ANY CUT
Worker E2-EXCESS session_01DgYSWkistVVNMBTiouaJKY (opus, depth 3) · coordinator FOREMAN E2 c3 session_01DgYSWm6eLUGEUK9U7eZ6fw · LIVE origin/main 5b9b9830 (site build s 100f8a47 / b fbf64741b6c5).
PRIORITY #1 CHECK: OD L2893 (order) + L2105/L2109 (empty tabs keep the empty card) + L2608 (keep all result rows, nothing hidden) | prior audit reports/excess-audit.md (E-N6, stopped 05:50Z, no MAIN ruling on it) REUSED + re-checked | owned, NOT redone: BTN-COUNT-2 (buttons), EVENT-BUDGET / E2-FEST-BUDGET (popups/contests), NOTICE-SEQ (order), ITEM-CULL (item kinds), E2-CONC-UP4, E2-EV-TIER7, E2-NIGHT-FLOW (nights), E2-PREG-TAPS (pregnancy taps), CHAIN-AUDIT | claims: CLAIMS row E2-EXCESS.
18 laws read. Law 2/3: features stay; only duplicates, empty entries and repeats go.

## Method (law 12, both devices)
1. Tab sweep, real taps on the 8 bottom tabs (`#tabs button`), Fold 755x1000 + iPad 1180x820, scenario hh; DOM groups of visible buttons per parent (tabs.js → tabs-fold.json, tabs-ipadAir.json). Same structure on both devices.
2. Stage sweep, 21 places, Fold (stage.js → stage-fold.json).
3. FREQUENCY (the gap left by the prior audit): robot-rt.js real-tap lives (bot=sens) with a read-only recorder (notice-log.js = NOTICE-SEQ recorder + kg82Play wrap) on LIVE: F7 Fold 9 palace months · I11 iPad 17 months · I13 iPad 14 months (= 40 palace months). Per-month numbers below = palace months only (from 1/4). Analyzer ex2.py → freq.txt. Raw jsonl in scratch (not committed, shots rule).
Honest limits: (a) F11 Fold crashed at buổi 41 and F7 at buổi 114 («Page crashed», 4 lives in parallel on 4 cores — likely memory; FYI for F, not chased); I7 ended at selection (Ban hoa). (b) Robot taps HUD chips more than a person, so LUẬT/ĐIỀU help cards (2.6–3.9/month) are robot-made, not counted as excess. (c) newsAdd counts are CALLS; the j28.js:126 sieve drops most before she sees them.

## TABLE — what · how many now · met per month · keep / merge / cut
| # | what | now (LIVE, both devices) | met / month (measured) | verdict |
|---|---|---|---|---|
| 1 | Mini-game kinds | 39 (KG82.kinds) | 1.8–2.1 boards / month (19, 30, 30 in 9/17/14 months) | **KEEP** — not too many for her (distinct mechanics, MINIGAMES.md). The prior «MG vs KG82 lesson registry» is code-only, nothing she sees → not a cut. |
| 2 | Bottom tabs | 8 | every buổi | **KEEP**. Prior row «Giao tình = Hậu cung sub-tab, same screen twice» was a MEASURING SLIP: the main tab «Giao tình» = sub-tabs Ân oán · Phe phái (relation row); the «Giao tình» inside Hậu cung is the person card's inner tab (.pctabs.kppt Thông tin · Giao tình). Different screens → nothing to merge. |
| 3 | Hậu cung | 4 sub-tabs (Chí tôn · Phi tần · Nam nhân · Cung nhân) + person card 2 tabs | — | **KEEP**. |
| 4 | Hoàng tự sub-tabs | 5: Con của ta · Kế vị · Hoàng tự trong cung · Hôn sự · Quý tộc kén rể · kén dâu | n/m (no child in 40 months of robot life) | **MERGE «Hôn sự» + «Quý tộc kén rể · kén dâu» → one «Hôn sự»** (both = marriage of a child; 5 → 4). Empty card «chưa có con» STAYS (owner L2105/L2109 — never hide the tab). NEEDS MAIN. |
| 5 | Mệnh truyện | 3 sub-tabs (Mệnh truyện · Việc nhờ · Sổ ghi) + 5 inner tabs (Chương này · Sắc phong · Đã qua · Triều cục · Tâm nguyện) | daily | Prior «8 sub-tabs» = 3 + 5 on two levels, not one row. **Only «Đã qua 0» at start**: show «Đã qua» from its first entry (5 → 4 at start). NEEDS MAIN (law 16: L2608 «nothing hidden» is about result rows; ask whether a 0 tab may hide). Sổ ghi: owner L2107 «do not touch until she speaks» — untouched. |
| 6 | Tư trang item tabs | 4 sub-tabs + **11** item tabs: Tất cả · Trang sức · Y phục · Vải vóc · Thuốc men · Hương liệu · **Lễ vật 0 · Thư từ 0 · Tác phẩm 0** · Dấu ấn · Tạp vật | every session | **CUT empty: an item tab with 0 items is not shown** (11 → 8 at start; it appears with its first item). **«Tác phẩm»** is ALSO Tài nghệ › Tác phẩm (her works) → one place (MAIN picks: keep Tài nghệ's). NEEDS MAIN (same law-16 question as row 5). |
| 7 | Hành sự filter tabs | **8 tabs for 15 cards**: Tất cả 15 · Giao thiệp 2 · Nghỉ ngơi 3 · Học tập·Tài nghệ 2 · Lễ nghi 3 · Mưu kế 3 · **Y dược 1 · Buôn bán 1** | every buổi | **MERGE**: a filter tab shows only when it holds ≥2 cards; a 1-card kind stays under «Tất cả» (8 → 6 now). BAL key `BAL.pane.catMin=2` (law 4). NEEDS MAIN/E2 GO. |
| 8 | Places | 21 (10 map regions) | ~1 walk / buổi | **KEEP** (law 6). |
| 9 | People on one stage | grouped: one figure + group buttons («7 Cung nhân», «2 Chí tôn»); 0 clipped names on Fold | each walk | **KEEP**. Prior «8 faces at once» flag is CLOSED on today's LIVE. |
| 10 | Cards she must tap (#modal + panel) | — | **25–27 / month** (~2 per buổi): VIỆC 12–14 · BÁO 3–4 · TIN 3–3.6 · KẾT 0.2–0.8; toasts 12–14 | Top repeats are owned: **night cards** «Kính sự phòng · Đêm …» 19–31 + «MẬT BÁO Kính sự phòng» 7–8 + «ghi sổ» per life (3–4 cards per night) → **E2-NIGHT-FLOW** (RV READY 67dfccee, 14 taps → 3). «Kỳ nguyệt sự» ~1 / month → **E2-PREG-TAPS**. «Tin trong cung buổi này» 2.5–3.3 / month → keep. Not redone here. |
| 11 | **Notice «Đủ chứng cứ tố giác <tên>»** | written design (jaccr.js:10): ONE notice the first time a charge is full, again only after spent/lost | **28–72 times per life for the SAME person** (≈ 3–4 / month: F7 Khương Hoán Khê ×41, I11 Vân Uyển Đình ×72, I13 Bành Nghi Tu ×44) | **CUT REPEATS → once per person+charge until spent/lost** (the readiness flaps: jaccr.js:44 deletes the key when the charge is not ready for one sync, so it fires again). Restores the written design, no rule change → **GO-ready**. |
| 12 | **Notice «Có tin đang chờ · xong việc đang làm đã»** | kit notice re-raised by every held «Sang buổi» render (jdayq.js:308) | **11–17 / month** (152–205 per life) | **CUT REPEATS → once per held episode** (raise when the hold starts, drop when it ends; the button label «Chờ tin» stays the whole time). Robot taps more than a person, but each re-raise is a new chip → **GO-ready**. |
| 13 | News (rumours) | 78–93 kinds of newsAdd calls; 100–142 calls / month | sieve j28.js:126 (witness / eyes / talkative servant) + ≤8 rows a week (newsHTML) + NPC-only deeds to the month digest | **KEEP** (already sieved). One note for NIGHT-FLOW: failed NPC night-steal lines «… nhưng Hoàng thượng không động lòng» = 5–9 calls / month — candidate to leave out of her feed. Not cut here. |
| 14 | Item kinds / events / buttons | IT 428 · EV / arcs · per-person buttons | — | OWNED (ITEM-CULL, EVENT-BUDGET/EVENT-CULL, BTN-COUNT-2). |

## What I propose to cut (features stay)
- GO-ready (restore written design / repeats only): **row 11** (tố giác notice once), **row 12** (held-news notice once per hold).
- NEEDS MAIN (touches «hide at 0» vs L2608, or merges two tabs): row 4 (Hôn sự merge), row 5 («Đã qua» from first entry), row 6 (item tabs at 0 + «Tác phẩm» one place), row 7 (filter tab only with ≥2 cards).
- Not excess: mini-games (~2/month), 8 bottom tabs, places, stage people.
Cuts go on review/e2-excess from origin/main, kit only (law 9), numbers in BAL (law 4), act-audit + find-ability re-run Fold + iPad, then RV READY.

## Files
dev/handover/reports/e2-excess/: tabs.js, stage.js (sweep; need scratch h.js from btn-count-3011/v2 with the path changed to the repo), run4.sh + notice-log.js (recorder; preload = notice-seq-tools/rt-notice-preload.js), ex2.py (analyzer), freq.txt (output), tabs-fold.json, tabs-ipadAir.json, stage-fold.json.

## UNIT review/e2-excess — rows 11 + 12 (GO Foreman E2 c3 17:25Z; rows 4–7 wait for MAIN, untouched)
Branch review/e2-excess from origin/main 5b9b9830; head b6f9b0318f (3 commits; site rebuilt from dev/build, diff = the 3 source edits only).
| row | before (LIVE) | after (branch) | change |
|---|---|---|---|
| 11 «Đủ chứng cứ tố giác <tên>» | robot: 28–72 per life for one person (F7 ×41, I11 ×72, I13 ×44); test: 5 lock/unlock → 5 new notices; best charge A↔B ×6 → 6 | test: 0 and 2 (one per charge); robot Fold F11 verify 15 months: max 5 for one person before the 2nd fix (ping-pong theft ↔ vu oan found and fixed in b6f9b031) | jaccr.js accrSync: the memory key `id:charge` lives while THAT charge is still full (chReady(S,v,c)), not while its road can run this buổi and not only while it is the best charge; notice again only after spent / lost (= the written design jaccr.js:10) |
| 12 «Có tin đang chờ · xong việc đang làm đã» | 12.1–16.9 / month (flashed after almost every act: the result toast held the next card a moment) | iPad I11 24 months: 1.8 / month · Fold F11 15 months: 3.4 / month | jdayq.js dqNextCue: the kit notice only after the hold lasted BAL.dqCue.cueMs (2500, jbal2.js, law 4) with no act result toast (#rtoast.on) up; the button label «Chờ tin» still changes at once (law 3: she still sees why the button waits) |
Law 11 family scan (all kitNotice texts, 3 lives): the other repeats are separate real events («X sai người sang», «<hầu> đã về: có tin báo») or one call 3× in the same instant that the kit already merges (same id + same line = no new chip). No other member.
Tests: dev/test/accr-once.js (new) Fold + iPad PASS (LIVE FAIL 0,1,2,3,4,5 / A↔B 6) · accuse-ready Fold + iPad PASS · kit-notice-hold PASS · dayq-hold FAIL 2 «N2×next-tap card not painted first» = SAME on LIVE 5b9b9830 (pre-existing, not this unit). act-audit / find-ability: no door, button or tab changed (notices only) → n/a. Old save: S.accrN keys unchanged in format; a stale key whose charge is no longer full is dropped on the first sync.
Kit: only kitNotice / kitNoticeDrop (law 9). Words: no new player text.

## Page crash (Foreman E2 c3 order: rerun the crashed seeds ALONE)
F7 (Fold seed 7, crashed buổi 114) and F11 (Fold seed 11, crashed buổi 41) rerun ONE life at a time on LIVE (site build s 9518def8+, b 9bbe376561ce), no recorder: C7 → buổi 130, C11 → buổi 60, **no crash**, dead buttons 0, stuck 0 (C11 2 harness/two-tap notes, not crashes). Verdict: **memory from 4 parallel lives on 4 cores**, not a play-stopper; no FOR MAIN line.

## HANDOVER (worker stops here; Foreman E2 opens the reviewer for b6f9b0318f)
- DONE: table (rows 1–14) · unit rows 11+12 RV READY review/e2-excess b6f9b0318f (built on LIVE 5b9b9830; LIVE has since moved to d127a760 — restack built-only at landing, source diff = jaccr.js + jdayq.js + jbal2.js + dev/test/accr-once.js) · crash check.
- WAITING FOR MAIN (nothing coded, nothing on the branch):
  - Row 4 Hoàng tự: merge «Hôn sự» + «Quý tộc kén rể · kén dâu» into one «Hôn sự» (5 → 4 sub-tabs). MAIN rules: merge yes/no. Ready to build: the .ksub row of the kid tab; the empty card «chưa có con» stays (L2105/L2109).
  - Rows 5 + 6 «hide at 0»: Mệnh truyện «Đã qua 0» and Tư trang item tabs «Lễ vật 0 · Thư từ 0 · Tác phẩm 0» shown only from their first entry. MAIN rules: is a 0 tab allowed to hide, given L2608 «keep all rows, nothing hidden» (which is about result rows)? Plus row 6b: «Tác phẩm» is both a Tư trang item tab and Tài nghệ › Tác phẩm; which one stays?
  - Row 7 Hành sự: a filter tab only when it holds ≥ BAL.pane.catMin (2) cards (8 → 6 now: «Y dược 1», «Buôn bán 1» stay under «Tất cả»). MAIN rules yes/no.
  - Each is a kit tab row (.ksub / .pctabs.kcattabs) → kit only (law 9), find-ability re-run btn-count-3011/v2/path.js Fold + iPad after.
- Tools for the next seat: reports/e2-excess/ (tabs.js, stage.js, run4.sh, notice-log.js, ex2.py); scratch h.js = btn-count-3011/v2/h.js with its path changed to the repo.
