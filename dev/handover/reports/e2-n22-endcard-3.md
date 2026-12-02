# e2-n22-endcard-3 — life END CARD law 10 fix round (F-RV12 FAIL 1–2 on review/e2-n22-rebirth) ON TOP of endcard-2 (worker E2-N22-ENDCARD-3, for FOREMAN E2 session_01DgYSWoUPbT9fr2QrN1W6Fi; copy for FOREMAN F)
START_CTX ~3 % · depth 5 · model opus · branch **review/e2-n22-endcard-3 4f572e85** = review/e2-n22-endcard-2 29409707 + F-RV12 merge 5878906f (rebirth 735e7a53) + LIVE origin/main 7b45d484 (merge 777fba02, assemble.py union: jendcard after jend, jrebirth last; index.html/sw.js rebuilt).
PRIORITY #1 CHECK: OD N22 end-card (owner 21:20Z one picture per direction) + OD:L1229 one owner per card + law 10 | main none (LIVE 7b45d484) | review/* e2-n22-endcard-2 29409707 (RV-E2-72) + e2-n22-rebirth 735e7a53 / rebirth-rv 5878906f (F-RV12 FAIL) | claims FOREMAN F 00:57Z → E2 → this seat.
KIT CHECK: reuses kitRows (kcls rows; values joined by the kit «·»), h4.kpst «Một kiếp nhìn lại», the kit .kbtn alt «Xem Bảng vàng», the kit picture ladder (KIT 56.6 kszPicStep3) — NO new kit part, NO private CSS. KIT-STD-SCAN (REPORT_ONLY, Fold + iPad): PASS every rule 0 (1st run FAIL 1, two reruns PASS = the known flake).

## VERDICT OF THIS ROUND: card side DONE, law 10 NOT fully met — BLOCKED on KIT REQUEST K-END-FIT (FOREMAN B, posted 01:40Z in FOREMAN_B_STATUS)
Not posted as RV READY: 57 of 84 measured cards still scroll (table below). The rest is kit work (law 9: I may not change jksize).

## What changed (files)
| # | item | fix |
|---|---|---|
| 1 | Phúc duyên lines (j52 + j69 + jdiff) were 2 loose paragraphs + «Tổng» twice | ONE kit row «Phúc duyên» = +N (kết cục +5, thân phận rất khó +20, kiếp khó +13) · Tổng N · đổi thân phận cần 100 (j52 pdEndPaint; m.pdP parts; ONE Tổng = the balance now — F-RV12 note c) |
| 2 | jkiep «Kiếp dở dang» paragraph | kit row «Kiếp dở dang» (why · mất Phúc duyên kiếp này (n), trừ thêm 30 · Tổng · kiếp sau không được đổi thân phận) in place of the Phúc duyên row; −30 unchanged |
| 3 | jrebirth «Mốc luân hồi» paragraph with its own Tổng | kit row «Mốc luân hồi» «Năm kiếp trọn» +10 Phúc duyên; its pay is in the ONE Tổng of row 1 |
| 4 | jpromob «Truy phong» own section (h4 + rows) | kit row «Truy phong» |
| 5 | jrank «Bảng vàng» own section (h4 + 2 rows + button) | kit row «Bảng vàng» = Công danh N · đứng hạng N trên M kiếp + the kit button «Xem Bảng vàng» (co-op: no button, as LIVE); the async send/answer repaints the row (rkEndVal/rkEndRow) |
| 6 | the slot | j32: ONE slot at the end of «Một kiếp nhìn lại» (END_XR) + ONE writer endRowsSet(card,key,rows), fixed order pd · ms · tp · rk; an old card without the slot keeps its old lines (old saves) |
| 7 | duplicate row | the endc «Về sau» summary row (years · age · children) dropped: the passage just above says the same words (every SKIP line carries {y}/{a}) — told FOREMAN E2 01:35Z, no STOP |
| 8 | picture drop | tried a card-side «no picture when it scrolls» → REVERTED: the kit then puts the room picture in (kitDefaultBanner), and kit canon (KIT 56.6 / kszEvLaw10) says the picture is NEVER dropped below the strip → kit decision, in K-END-FIT |
Tests touched: NEW dev/test/n22-endcard-fit.js (the law 10 matrix); rebirth-n22.js reads the milestone kit row; rank-e2e.js co-op check accepts the Bảng vàng row.

## Before → after (law 11; node dev/test/n22-endcard-fit.js; BEFORE = the merge 777fba02 = endcard-2 + rebirth + LIVE without this fix; cell = kpmain overflow px / «Chuyển kiếp» height → after, card picture px)
Variants: min = Vừa, easy origin, no milestone · max = Khó, cnv «rất khó», milestone «Năm kiếp trọn», Truy phong on a non-servant death, Bảng vàng · dở dang = not trọn (Khó, cnv). LIVE «Chuyển kiếp» = 44 px.
| case | dir | Fold min | Fold max | Fold dở dang | iPad min | iPad max | iPad dở dang |
|---|---|---|---|---|---|---|---|
| ge-giu | giu | +195/112 → +87/112 pic 85 | +266/112 → +173/112 pic 85 | +248/112 → +153/112 pic 85 | +246/112 → fits/44 pic 84 | +297/112 → +194/112 pic 168 | +291/112 → +192/112 pic 168 |
| ge-quyen | quyen | +139/112 → fits/44 pic 85 | +228/112 → +136/112 pic 85 | +251/112 → +153/112 pic 85 | +246/112 → fits/44 pic 84 | +315/112 → +194/112 pic 168 | +291/112 → +192/112 pic 168 |
| ge-roi | roi | +139/112 → fits/44 pic 85 | +228/112 → +136/112 pic 85 | +211/112 → +134/112 pic 85 | +246/112 → fits/44 pic 84 | +315/112 → +194/112 pic 168 | +291/112 → +192/112 pic 168 |
| ge-theo | theo | +121/112 → fits/44 pic 85 | +228/112 → +136/112 pic 85 | +211/112 → +116/112 pic 85 | +246/112 → fits/44 pic 84 | +315/112 → +176/112 pic 168 | +273/112 → +174/112 pic 168 |
| ge-ht | – | not on this build (theo-ht unit unmerged) ||||||
| ge-giu-dead | tu | +185/112 → +130/112 pic 85 | +210/112 → +158/112 pic 85 | +193/112 → +156/112 pic 85 | +291/112 → fits/44 pic 84 | +316/112 → +216/112 pic 168 | +273/112 → +214/112 pic 168 |
| ge-quyen-dead | tu | +185/112 → +130/112 pic 85 | +210/112 → +158/112 pic 85 | +193/112 → +138/112 pic 85 | +273/112 → +170/112 pic 168 | +297/112 → +216/112 pic 168 | +291/112 → +168/112 pic 168 |
| ge-roi-dead | tu | +167/112 → +112/112 pic 85 | +192/112 → +140/112 pic 85 | +175/112 → +138/112 pic 85 | +291/112 → +151/112 pic 168 | +297/112 → +197/112 pic 168 | +273/112 → +195/112 pic 168 |
| ge-theo-dead | tu | +185/112 → +130/112 pic 85 | +192/112 → +140/112 pic 85 | +193/112 → +156/112 pic 85 | +273/112 → +170/112 pic 168 | +297/112 → +216/112 pic 168 | +291/112 → +195/112 pic 168 |
| ge-ht-dead | – | not on this build (theo-ht unit unmerged) ||||||
| lanh-cung | tu | +235/112 → +145/112 pic 85 | +342/112 → +250/112 pic 85 | +325/112 → +248/112 pic 85 | +285/112 → +167/112 pic 168 | +355/112 → +234/112 pic 168 | +331/112 → +232/112 pic 168 |
| death | tu | fits/44 → fits/44 pic 85 | fits/44 → fits/44 pic 85 | fits/44 → fits/44 pic 85 | +210/112 → fits/44 pic 140 | +234/112 → fits/44 pic 84 | +210/112 → fits/44 pic 84 |
| xuat-cung | roi | +139/112 → fits/44 pic 56 | +210/112 → +139/112 pic 85 | +193/112 → +156/112 pic 85 | +227/112 → fits/44 pic 84 | +315/112 → +197/112 pic 168 | +273/112 → +195/112 pic 168 |
| nhi-thanh | quyen | +240/112 → +129/112 pic 85 | +268/112 → +213/112 pic 85 | +269/112 → +174/112 pic 85 | +273/112 → fits/44 pic 84 | +318/112 → +197/112 pic 168 | +294/112 → +195/112 pic 168 |
| home-que | giu | +165/112 → fits/44 pic 85 | +183/112 → +128/112 pic 85 | +166/112 → fits/44 pic 85 | +234/112 → fits/44 pic 84 | +253/112 → fits/44 pic 84 | +228/112 → fits/44 pic 84 |
| home-thiep | theo | +121/112 → fits/44 pic 85 | +158/112 → +85/112 pic 85 | +140/112 → fits/44 pic 85 | +209/112 → fits/44 pic 168 | +227/112 → fits/44 pic 84 | +203/112 → fits/44 pic 140 |
Summary: cards that fit with no «Kéo xuống» 3/84 → 27/84; loose paragraphs/sections 84/84 → 0/84; tall 112 px button 81/84 → 57/84 (every remaining one is a card that still scrolls); worst overflow Fold 342 → 250 px, iPad 355 → 234 px.

## Why the rest is the kit's (K-END-FIT, 3 parts)
1. kszbs rule (jksize KIT BUG #3 r2) gives .k3foot min-height 120 → «Chuyển kiếp» 119x112 on ANY XL frame that still scrolls (F-RV12 item 2, whole group).
2. kszOver3 does not read the kszbs inner scroller → the 56.6 picture ladder never steps (iPad max cards keep the 168 px picture while scrolling; min cards that fit step to the NM strip 84 px on their own).
3. Fold XL figure frame: value column ~205 px → every kit row wraps 2–5 lines; endcard-2's titles + «Về sau» passage + LIVE's rows + the restored rows exceed the frame even at the strip. Needs the kit's next layout step (two-column rows on wide columns, narrow figure NL3/NM3, stacked layout) or a ruled picture drop.
Card-side options for MAIN/E2 if wanted (NOT done, need a call): drop the «Kết cục / Mệnh tận» row when its words equal the heading / fact line (LIVE row, exact duplicate); move «Xem Bảng vàng» into the footer beside «Chuyển kiếp» (needs a 2-button footer = kit); shorten the closing note (KIT_END names, LIVE wording).

## Tests (on 9e38c612/4f572e85)
- n22-endcard-scan (code-built coverage): **PASS** 176/103/49/22/5, page errors 0 (endcard-2 behaviour kept: 13 j99succ heads, home epilogues, alive headings).
- rebirth-n22 Fold + iPad: **18/18 PASS** (A milestone paid once + row; B dở dang −30 row; C old book; D fast rebirth no roulette; E seen intro; F Đã gặp).
- save-death-rebirth Fold + iPad: **6/6 PASS**.
- coop-rebirth-end.js on a LOCAL Worker (coop/worker npx wrangler dev --local :8799): **33/33 PASS**.
- n22-endcard-oldsave vs LIVE 7b45d484 index.html: **OLDSAVE PASS**.
- Real taps Fold 755x1000 + iPad 1180x820: the fit matrix taps through the ink entrance like a player (84 cards each build); n22-endcard-shots: see quickcheck line below.
- quickcheck A/B vs LIVE: running, result appended below.
- DISK HAZARD: dev/tools/rt-serve-build.sh does not exist on this base — nothing to change.

## UI-tour pages
Account E has no Cloudflare key → not uploaded (not worked around). Pages made locally: /home/user/wt/ec3-s/fit3/ (every max card + every failing card, Fold + iPad) and fitB2/ (BEFORE). MAIN / C-LOOK-1 can shoot branch **review/e2-n22-endcard-3 4f572e85** with `DEV=Fold node dev/test/n22-endcard-fit.js "" OUT` and `DEV=iPad …` (run both in parallel, ~45 min).
