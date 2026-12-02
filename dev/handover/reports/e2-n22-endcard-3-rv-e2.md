# e2-n22-endcard-3-rv-e2 — RV-E2-76 review of review/e2-n22-endcard-3 f5854594 (END-CARD part; F-RV12 owns the rebirth logic) for FOREMAN E2
START_CTX ~3 % · depth 6 · reviewer RV-E2-76 (never the author) · model opus · BIG review
PRIORITY #1 CHECK: OD law 3/9/10/11 (START_CORE) + MAIN 00:35Z (per-ending paintings stay on intermediate cards; life end card = one picture per direction) + FOREMAN E2 c5 02:11Z ruling (don't wait for K-END-FIT, exact duplicates only) | main LIVE 48a27e70 (rollback of b11f392e; no end-card code) | review/* e2-n22-endcard-3 f5854594 (author), e2-n22-endcard-2-rv-e2 9c715554 (RV-E2-72 PASS), e2-n22-rebirth-rv 5878906f (F-RV12), siblings e2-n22-closures-rv-e2 0b1c3126 (FAIL, fixer running) + e2-n22-theo-ht-rv-e2 eaf63cb1 | claims E2-N22-ENDCARD-3 RV READY; K-END-FIT = B-KIT-ROWS-18 (CLAIMS 02:37Z).
KIT CHECK: reuses kitRows (kcls rows), h4.kpst «Một kiếp nhìn lại», kitTitlePlate, .kbtn alt «Xem Bảng vàng», jksize picture ladder — no new kit part, no private CSS (diff vs LIVE: 0 style/class/CSS lines added in dev/build) (dev/kit/KIT_CHECKLIST.md). KIT-STD-SCAN (REPORT_ONLY, Fold + iPad) on 859d16f7: run 1 FAIL 1 (X08 «Trong cung: Chương 1…» ellipsis on the court tab — not the end card; same known flake the author saw) → run 2 PASS, every rule 0, page errors 0.

## VERDICT: PASS review/e2-n22-endcard-3-rv-e2 859d16f7 (descendant of LIVE 48a27e70) — ★ LAND READY, with the stated kit dependency K-END-FIT
Branch = f5854594 → **reviewer fix 6302b593** (merge review/e2-n22-endcard-2-rv-e2 9c715554, see R1) → merge LIVE 48a27e70 (built-only conflict, rebuilt) 859d16f7.
Law 10 is met on 34/84 measured cards; the other 50 scroll ONLY by kit parts (verified below) → fully met when K-END-FIT lands (FOREMAN B keeper, B-KIT-ROWS-18). FOREMAN E2 c5 ruled RV READY on that basis; I verified the attribution, not re-ruled it.

## R1 · reviewer fix — RV-E2-72 fixes were LOST on the author's branch (item 4)
endcard-3 is built on endcard-2 **29409707**, not on the PASSed rv branch 9c715554: 88714a04 (RV-E2-72 small fixes) was not an ancestor of f5854594 → `KIDS.ygiam` (guarded Thái hậu: no «bị cấm gặp» line about the son who shut her in) and the home legacy title «Phú giáp một vùng» were gone (git grep: 0 hits). Fixed by merging 9c715554 (only jbalge.js + jendcard.js change; built files rebuilt). After: both present in index.html; scan PASS.
FOR FOREMAN E2: the brief said «= endcard-2-rv-e2 9c715554 + …» — authors of fix rounds must start from the rv branch, not the author branch.

## 1 · law 10 — my own matrix (n22-endcard-fit on MY merge 6302b593, Fold 755x1000 + iPad 1180x820, real taps)
| | fits, kit button 44 px | scrolls («Kéo xuống», button 112 px) |
|---|---|---|
| Fold (42 cards) | 13 | 29 |
| iPad (42 cards) | 21 | 21 |
| total | **34 / 84** (author 34/84 — same) | 50 |
ge-ht rows: SKIP on this build (theo-ht unmerged), as the author reported. Loose lines: 0 — every Phúc duyên / Kiếp dở dang / Mốc luân hồi / Truy phong / Bảng vàng line is a kit row in «Một kiếp nhìn lại» (test column «rows» = pd/dd/ms/tp/rk, no p.pdend, no own section). ONE «Tổng» per card (looked: iPad home-thiep-max «+38 (kết cục +5, thân phận rất khó +20, kiếp khó +13) · Tổng 98 · đổi thân phận cần 100», Mốc row «Năm kiếp trọn +10 · Tám kết cục +10» — 98 includes the milestones; Fold ge-giu-max same shape).
Worst overflow: Fold lanh-cung max 780/530, iPad ge-giu-dead max 484/268.
**Why every remaining scroll is the kit's (jksize, untouched by this branch — `git diff b11f392e..HEAD -- jksize.js jkit.js j19.js` empty):**
- the scroller is always `.kpmain` inside `.k3right` under `.dlg.kszlive.kszbs` = jksize KIT BUG #3 r2 rule (line 788: `.kszbs .k3right>:not(.opts):not(.k3ev):not(.kscue){min-height:min(120px,40%);overflow-y:auto}`) — the same rule gives the footer its 120 px min → «Chuyển kiếp» 112 px (K-END-FIT part 1; confirmed in the code, not only the measure).
- `kszOver3()` (jksize:401) measures `.k3right`, `.k3body`, `#mb`, `.opts` only; under kszbs the overflow sits in the child `.kpmain`, so it reads 0 and `kszPicStep3` never steps the picture → iPad scrolling cards keep the 168 px picture (part 2; confirmed in code).
- Fold: the picture is already at the 85 px strip on every card and they still overflow 95–250 px → only a kit layout step (value column ~205 px beside the XL figure) can fix it (part 3).
No card-side scroll source: no private CSS, no extra section, no duplicate row left (R2). Law 9 respected (no per-card picture drop: the author's try was reverted because the kit inserts kitDefaultBanner).

## 2 · law 3/16 — only exact duplicates cut
- «Về sau» summary row (endEpiRows: «N năm sau · mất năm A tuổi · K người con» — kind "after" only): every SKIP line (`_`, tu, ht) prints {y} and {a}; K = alive children = mySons()+myDaus() = the «Con cái» row just above (same filter `k.alive`); a home life (`pre`, no Con cái row) ends with S.kids empty → «không con» = KIDS_H.n words. «Hậu thế» (dead) never had the row. No fact lost.
- alive «Kết cục» row dropped only when `endSame(fate,[nm,h,t])` (same words ignoring case/tags/punctuation) → the fact is the card title (nm), the h3 heading (h, shown when ≠ nm) or the first line; «Mệnh tận» always kept (`live&&` guard). Looked: Fold ge-giu-max heading «Đại kết cục · Hiền tướng hậu cung», no repeated row. PASS.

## 3 · direction mapping (scratch merge rv + closures-rv-e2 0b1c3126 + theo-ht-rv-e2 eaf63cb1; assemble union + jght.js after jnotefix.js; jnotefix --theirs (scratch only))
My head list is code-built: own grep of every literal head of over()/kcEndDo()/kc2End() in dev/build/j*.js (38 sites; new vs rv = j14 «Một đời nơi lãnh cung») + the variable heads in the siblings' diff (bietOpt n = «Xin dời ra biệt cung» / «Dưỡng thai nơi biệt cung»; selx «Ban hoa»; jght «Theo Hoàng thượng · ${GE_HT[*][0]}» + fallback «Cùng người du ngoạn»). Probe endDirOf(h,"",fate,overAlive(fate,alive)) in the built page:
| head · fate | alive | dir |
|---|---|---|
| Một đời nơi lãnh cung · Sống trọn đời nơi lãnh cung | true | giu |
| Xin dời ra biệt cung · sau quốc tang / khi đổi triều | true | giu |
| Dưỡng thai nơi biệt cung | true | giu |
| Ban hoa · Bị ban hoa, xuất cung | true | roi |
| Theo Hoàng thượng · <each of the 45 GE_HT titles + fallback> · Cùng Thái thượng hoàng du ngoạn: … | true | ht (46/46) |
Alive never «Mệnh tận»: row label is `live?"Kết cục":"Mệnh tận"`; alive tu heading = the ending's name (endEpiFor). n22-endcard-scan on the scratch merge: PASS, closure 50/50 (closure:giu 8, closure:ht 2), page errors 0. Note: theo-ht-rv-e2 and closures-rv-e2 conflict with EACH OTHER in jnotefix.js (reEndAsk) + assemble.py — whoever lands second resolves it (not this branch).

## 4 · RV-E2-72 PASS items
13 j99succ heads (HEAD_DIR + succDir) unchanged · home endings alive + home epilogue unchanged · kesT rare branch unchanged (scan row) · ygiam + home legacy title **restored by R1**. n22-endcard-scan on 859d16f7's code (run on 6302b593): grand 176 · rare 103 · closure 49 · home 22 · deaths 5, all 2 titles / epilogue / 3–4 sentences / direction picture — SCAN PASS, page errors 0.

## 5 · tests (859d16f7 = final unless noted)
- rebirth-n22 Fold + iPad: **18/18 PASS**, no pageerror.
- save-death-rebirth Fold + iPad: **6/6 PASS**.
- coop-rebirth-end.js on a LOCAL Worker (coop/worker `npx wrangler dev --local --port 8799`): **33/33 PASS**.
- n22-endcard-oldsave vs LIVE b11f392e index.html (LIVE 48a27e70 adds no end-card code): **OLDSAVE PASS**; quickcheck old save from LIVE 48a27e70: ok.
- KIT-STD-SCAN: PASS (2nd run; 1st FAIL 1 = X08 court tab ellipsis, known flake).
- quickcheck 859d16f7 vs LIVE 48a27e70: play part **QUICKCHECK PASS** · 339 s · open 2201 ms · old save ok · perf median new/live render 240/244 ms, tab 383/314, buổi 1500/1543, tasks>200 ms 23/19.
- **per-gate A/B** (coregates on LIVE 48a27e70 worktree, run at the same time):
| gate | new 859d16f7 | LIVE 48a27e70 |
|---|---|---|
| 90-button-crawl | killed 600 s rc 143 | FAIL rc 1 (1 sure fault: Phụ tuyến Tân quân lập uy loop) |
| 92b look-family | PASS | FAIL 1 |
| 93 press-keep | FAIL 1 (fold «Tuyển chọn» row covered by #kveil) | FAIL 1 (same, ipad) |
| 95 next-dead FIX-6 | FAIL 2 → reruns PASS, PASS | PASS → reruns FAIL 2, PASS |
| 96 noise-hygiene | TEXT-HYGIENE FAIL 1 → PASS; NOISE-DAY 0 days | same; NOISE-DAY 2 days |
| every other gate | PASS | PASS |
No gate fails on new that does not fail (or flake) the same way on LIVE → known flakes only.
- DISK: dev/tools/rt-serve-build.sh does not exist on this base; no --deepen in dev/tools/*.sh.

## Nits (no FAIL)
1. «Xem Bảng vàng» is a kit .kbtn INSIDE a kit row value (rkEndVal). Kit parts only, looks clean (iPad shot), but the kit's documented pattern is rows then the button below (.kslot-a); if the keeper wants it there, K-END-FIT can move it (author already listed «button into the footer beside Chuyển kiếp» as a kit option).
2. Fit test uses a forced «Cung nữ tuyển vào cung» Thân phận on home-life cases (test state, not play).

## UI-tour
Account E has no Cloudflare key → not uploaded (not worked around). MAIN / C-LOOK-1: shoot **review/e2-n22-endcard-3-rv-e2 859d16f7** with `DEV=Fold node dev/test/n22-endcard-fit.js "" OUT --report-only` and `DEV=iPad …` (parallel, ~40 min). Shots looked at by me (scratch only, /home/user/wt/rv76-s, not in git): iPad home-thiep-max (fits, 44 px button, one Tổng), Fold ge-giu-max (K-END-FIT scroll, 112 px button, no duplicate Kết cục row).
