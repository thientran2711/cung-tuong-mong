B-RV-17 = session_01N1tNP5xz3uvmoLYeC6KFin; START_CTX ~6 % (get_session reads 0; own estimate ~60k/1M); depth 7. Roll line 46 %, ceiling 60 %.
PRIORITY #1 CHECK: OD 0 new | ledger 0 | main 3046dde8 | review/* kit-flip-move-r11 ec31c2c2, kit-pic-ladder 219bfe21, kit-pdlg-pic 598d5fac (PK-7 restack not pushed yet), kit-end-fit-r4 c221fa8a, lb1-43-union(-now8)-l90, kit-act-art-kppb-5 27b02792 | claims B-RV-16 → B-RV-17.
Read: START_CORE (18 laws) + START_WORKER + START_REVIEWER, HANDOVER at end of reports/b-rv-16.md (88c1dcf3).

## CARRY CHECK 02/12 ~20:15Z (source delta = reviewed sha; sorted-line diff of dev/ excl. built index.html / sw.js)
| unit | reviewed (base) | restack (base) | delta md5 | FF of LIVE 3046dde8 | removed files |
|---|---|---|---|---|---|
| K-PIC-LADDER | 37a47c35 (90fafe4f) | 219bfe21 (3046dde8) | 76c624ac = 76c624ac | yes | 0 |
| card r11 | 5122887d (90fafe4f) | ec31c2c2 (3046dde8) | 3f6db484 = 3f6db484 | yes | 0 |
→ REVIEW 14 (r11) and REVIEW 15 (K-PIC-LADDER) RV gates + LOOK carry to the new shas. Still waiting: r11 QC-4b perf line + sếp re-LOOK; K-PIC-LADDER QC line (B-QC-5) + lands only with K-END-FIT r4 restacked on 3046dde8 (c221fa8a is still on 90fafe4f). pdlg-pic r2: waiting PK-7 restack + scan fix.

## REVIEW 12 (carried from RV-16) — K-PDLG-PIC r3 review/kit-pdlg-pic-r3 b297c0b5 (B-KIT-PK-7)
PRIORITY #1 CHECK: RV-16 REVIEW 12 (RV gates + LOOK + perf on 598d5fac; QC-5 PASS) | Foreman B c6 condition 19:12Z (3 hooks branch + LIVE in the same run) | claims B-RV-17.
KIT CHECK: unchanged from REVIEW 12 (kitPersonDlgPic in jpdlg; r3 delta is test-only).
Source: b297c0b5 = FF of LIVE 3046dde8, 0 removed files; delta vs 20496088 (RV-16 restack of 598d5fac) = 5 test files only (lib/pend-open.js, ui-tour-states/lib.js, pdlg-pic-scan.js, sections.js, seed.js); sorted-line source delta of my own local merge 317f0f03→3046dde8 = PK-7's b297c0b5 (only the build line differs).
| hook (one script, interleaved per hook: branch then LIVE, same box, ~20:25–20:50Z) | branch b297c0b5 | LIVE 3046dde8 |
|---|---|---|
| 50-coop-one-world (seeds 7 + 3) | PASS (55 s) | PASS (56 s) |
| 92b-look-family | FAIL 2: Fold mood «me», iPad mood «emp» — ✕ tap misses after cover-wait 6 s | FAIL 1: iPad mood «me», same fault (✕ tap false, cover 6002 ms); my LIVE rehearsal ~20:05Z: FAIL 2 (Fold + iPad mood «me», same fault) |
| 90-button-crawl --fast | PASS · 0 sure faults (433 s) | PASS · 0 sure faults (597 s) |
→ each hook passes, or fails on LIVE too with the same fault kind (look-up mood panel ✕ after the 6 s cover, LIVE-wide intermittent; Foreman B c6 already ACCEPTED it as LIVE-wide).
| unit scan pdlg-pic-scan (branch) | result |
|---|---|
| Fold run 1 / iPad / Fold run 2 | 0 of 14 · 0 of 7 · 0 of 15 cards with picture while text cut/scrolls; coach card reached every run (hand clears 1 / 0 / 1, by the documented busy rule) — the «NO CARD REACHED» flake is gone |
Laws touched: 9 (kit part only) ✔ · 10 (picture out while text scrolls: scan 0) ✔ · 11 (scan covers every person-tab card) ✔ · 12 (Fold + iPad) ✔ · 13 (P#1 lines) ✔.
### VERDICT: ★ PASS → LAND READY review/kit-pdlg-pic-r3 b297c0b5 (= author sha, FF of LIVE 3046dde8) → LB-1.

## REVIEW 16 — VEIL-KEEP-TOP review/kit-veil-keep 7aba78e5 (keeper 25 → keeper 26 B-KIT-ROWS-26)
PRIORITY #1 CHECK: keeper 25 RV READY 20:22Z + reports/b-kit-rows.md «KEEPER 25» | KIT §97 (a)/(b) (veil only for a real scene change) | main jscrv.js:199 scrvDest | claims B-RV-17.
KIT CHECK: reuses kitScreenVeil §97 (jscrv scrvDest / scrvKey / SCRV_OV); no new part. FF of LIVE 3046dde8, 0 removed; delta jscrv.js 1 line + new dev/test/veil-keep-top.js.
Code read: scrvDest returns «scene» (= never veiled, §97 b) when the top layer key (|q event at Q head while #modal open · |v board · every SCRV_OV overlay with its element id) is non-empty and the SAME before and after; the life check («book») stays first, so a new life still veils. Every SCRV_OV layer is full-screen (checked #kchatp z 9400 covers the screen), so «place changed under the same top layer» is never a change she sees. Logic ✔.
| veil-keep-top.js (mine, same box, branch then LIVE, ×2 each) | branch 7aba78e5 | LIVE 3046dde8 |
|---|---|---|
| K1 dialog open, place changes under it | Fold ✔ ✔ · iPad ✔ ✔ (veil 0 ms, dialog open) | FAIL ×2 both devices (veil up) = mutant red ✔ |
| K2 real «Tuyển chọn» card, srvPendPlace home→nvp | **Fold FAIL ×2**: open0 {open:false, q:1, t:«Tuyển chọn», hand:false} = the card is QUEUED but never shown → nothing proven; iPad ✔ ✔ | FAIL ×2 both devices |
| K3 control cold walk still veils | Fold ✔ ✔ (1058 ms painted, limit 1660) · iPad ✔ ✔ | ✔ |
### VERDICT: ✗ FAIL → keeper 26 (B-KIT-ROWS-26), numbered:
1. K2 on Fold does not reach the real card on my box in 2 of 2 runs (card held in Q, #modal hidden) — the 225a9e75 retry does not cover it. Law 12 (Fold first): the real-card proof must run on Fold. Use the shared harness dev/test/lib/pend-open.js (clearOpen / openShown: the player-way clear of the first-life layers, B-KIT-PK-7 made it reach held cards) instead of a private retry; prove Fold ×3 + iPad ×3 with open0.open true every run; a held card stays a FAIL (never skipped).
2. KIT.md §97 not changed: §97 (a) still reads «a PLACE / LIFE change keeps a SHORT PAINTED veil». The new rule («a place that changes under the same top layer = not a scene change → no veil») must be written IN PLACE in §97 (a) / 97.4 (OD:L1096 (4), law 14 canon overwrite) + kit sample page if §97 lists the lines.
Not faults: code logic ✔, K1 / K3 ✔ both devices, LIVE red as the mutant.
