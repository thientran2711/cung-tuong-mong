depth 3, START_CTX 4%
# B-RV-14 report (independent B reviewer; child of B-RV-12; session_01N1tNP2jLRPfc8AxozqiPPH)
PRIORITY #1 CHECK: reports/b-rv-12.md HANDOVER (c2083197) | LIVE bd4e5a98 (git ls-remote) | FOREMAN_B_STATUS L1663 | claims B-RV-14 (this seat)
QUEUE: guard-live beb7eb72 (QC B-QC-2 pending) · KPPB r4 91fea8b3 (QC B-QC-4 pending) · PK-5 pdlg-pic 258b12e8 + mg-guide 3813c897 (QC B-QC-5) · K-EF-UNIT-LIVE r5 (B-KIT-D-6) · tut-replay only if newlife-pass FAILs.

## REVIEW 1 — K-GUARD-LIVE review/kit-guard-live beb7eb72 (author B-KIT-D-5 → B-KIT-D-6; QC B-QC-2 PASS on qc-kit-guard-live-m 6f2d3d82; keeper condition: RV LOOKs at every behaviour-table screen)
PRIORITY #1 CHECK: reports/b-kit-d-4.md JOB F table (L77–99) | FOREMAN_B_STATUS B-QC-2 line | OD L1405 (Sức max only = regen, not death) + L1419 (death is a real feature, no shield) | review/qc-kit-guard-live-m 6f2d3d82 (same source as mine: dev/build + dev/test diff empty) | claims B-RV-14.
KIT CHECK: reuses kitNameTag / j59 tag (unknown-name rule), kitNotice + kitNoticeOpen (Tin báo option card), kpanel person card buttons (Tìm gặp / Ghé cung), kitKnownList; no new part, no CSS. kit-std-scan (REPORT_ONLY, SUBS=0, Fold + iPad): LIVE X01–X23 all 0 PASS · branch all 0 PASS.
Merge on LIVE bd4e5a98 = review/kit-guard-live-rv14 d7de8c48 (built-only conflict → rebuilt; not pushed: FAIL).
| check | LIVE bd4e5a98 | branch on LIVE (d7de8c48) |
|---|---|---|
| kit-guard-live.js Fold / iPad | FAIL (page throws amRetitle undefined) | PASS 10/10 · PASS 10/10 |
| nested-fn-scan (typeof-guarded undefined helpers) | 22 | 1 (kaEfTag = ka-eftag, lands first) |
| LOOK 0 stage with an unmet consort (ring tag) Fold + iPad | iPad: «Tần · Nam Cung Cẩm Sắt» = name of a person she never met shown | «Đáp ứng · Người lạ», «Người lạ · Người lạ», figure veiled ✔ (kit unknown-name rule now holds) |
| LOOK 1 Hậu cung · Phi tần, unmet | silhouettes «Người lạ» | same ✔ |
| LOOK 2 «Đã biết về X» order (seeded 3 notes, the 3rd about her) | Thích hoa mai · Hay dạo · Ghét ngươi | Ghét ngươi ra mặt FIRST · Thích · Hay dạo ✔ (both devices) |
| LOOK 4 kin card (another consort's maid on a stage, no act) | raw «Đến cung n…» | «Ghé cung» ✔ |
| LOOK 5 errand notice after a save reload (ser → reload → deser), Tin báo | only ✕ (dead notice) | «Để ta xem» → «Tin chờ người sai đi» ✔ Fold + iPad |
| LOOK 3 person-card walk (Hậu cung · Phi tần card → «Ghé cung», real tap) | tab stays Hậu cung | **tab STILL Hậu cung** (Fold: arrival card «Ta bắt gặp» over a lit «Hậu cung» tab; iPad same) ✘ |
| whoOf emo names (unmet) | p.name | p.name (whoOf "" → keeps p.name; kaNamed gate) = no new leak ✔ |
| cyKnows / ageOf (laws 1, 4, 6) | never ran | j22 PREG-ROADS check both ways (her book read → can check them; ACT.musk); illness death past BAL.mort.dieAge [45,15,25] reads BAL ✔; OD L1419 (death real) — OD L1405 is about Sức regen only ✔ |
Root cause of LOOK 3 (probe walkprobe.js, listener instrumented): j21.js:66 / :76 / :92 (data-see / data-scout / data-visit) are document CAPTURE listeners registered BEFORE jamove.js:240; they move her first, so the jamove listener reads p0 = the NEW place and v0 = the NEW visit → `S.place!==p0||S.visit!==v0` is false → goTab("act") never runs (instrumented: listener fires with place=kn already). kit-guard-live check 9 calls goTab() directly, so the row false-PASSes.
### VERDICT: FAIL (1) → B-KIT-D-6 (+ FOREMAN B). Everything else in the behaviour table LOOKED and holds; r2 needs only this delta.
1. «goTab | jamove person-card walk | → Hành sự» (MAIN 169 LOOK note (a), claimed «now real») does not happen: after «Ghé cung» / «Tìm gặp» from a person card she walks but the person tab stays lit (Fold + iPad, LIVE = same, so not a regression, but the unit claims it). Fix the jamove walk listener so it records p0 / v0 BEFORE any walking handler runs (e.g. window capture or pointerdown snapshot) — whole family: every selector in its list (.pc data-see / data-visit / data-go / data-kgmgo / data-acask / data-scout, .kppbtns) — and make kit-guard-live prove it by a REAL card tap that moves her and ends on tab «act», Fold + iPad (must FAIL on LIVE and on beb7eb72).
(clock fix: the REVIEW 1 status stamp «~12:25Z» was a slip; real time ~11:20Z.)

## REVIEW 2 — K-ACT-ART-KPPB r4 review/kit-act-art-kppb-4 91fea8b3 (keeper B-KIT-ROWS-21; lands after act-art 35e11e46; B-QC-4 QC line not in yet — FAIL found first, sent now so r5 does not wait)
PRIORITY #1 CHECK: reports/b-kit-rows.md L530–588 (KPPB r3/r4 history, «act-art-scan iPad OVF 4 → 0» claim) | review/lb1-42 187fa917 (LB-1 READY, FF of LIVE bd4e5a98, holds act-art) | CDN img/ACTS.json (live manifest) | claims B-RV-14.
KIT CHECK: reuses the §6.4b person-card footer (.kppbtns kbtn/alt), oddsChip (K-PP-ODDS), kitActKey + ACTS.json (one act table), §59 placeholder kitPhPick; new KPP.artPx slot + kppFootFit step documented in KIT.md (keeper's own part).
Merge: KPPB onto LIVE bd4e5a98 alone = REAL conflicts j30 / j70 / jrash (act-art vs F law1, already resolved by LB-1) → merged onto review/lb1-42 187fa917 instead = review/kit-act-art-kppb-4-rv14 f9e98619 (built-only conflict, rebuilt; KPPB delta vs 35e11e46 == my delta vs lb1-42, sorted-line diff empty). Not pushed: FAIL.
| check | before (lb1-42 = LIVE + act-art) | KPPB on lb1-42 |
|---|---|---|
| act-art-scan Fold / iPad, CDN manifest (today's live img/ACTS.json) | NONE 34 / 34 (every footer button) | NONE 2 / 2, but footer buttons = PH (CDN has no «Tìm gặp» / «Ghé cung» key yet) · OVF 0 / 1 |
| act-art-scan Fold / iPad, branch ACTS.json routed (go-live state) | — | REAL 125 / 126, footer all REAL (act-den-gap 42 KB, act-den-tham 61 KB, act-nghe-len on the CDN ✔) · **OVF 0 / 2** |
| kit-person-panel ALL=14 HAB=1 Fold / iPad | — | bad 0 / bad 0 (it does not measure text inside a button) |
| my probe gt.js (seed 20261121, 4 Phi tần cards × Thông tin + Giao tình), iPad | 0 overflow | **6 / 8 footer «Tìm gặp» buttons overflow: scrollWidth 175 > clientWidth 158** (button 160 px) |
| same, Fold | — | 0 overflow ✔ |
LOOK (my iPad 1180x820 shot, Hoàng hậu card, Giao tình tab): «Tìm gặp · dò nơi ở · [odds chip] Tùy duyê|» — the odds word is CUT at the button's right edge; before (lb1-42, same seed) the same button reads «Tùy duyên · 1 khắc» whole. Fold Thông tin: picture + «Tìm gặp / dò nơi ở · Tùy duyên · 1 khắc» whole ✔.
### VERDICT: FAIL (1) → B-KIT-ROWS-21 (+ FOREMAN B; QC box after r5)
1. iPad 1180x820 cut text (law 7 odds word + «no truncated text», law 10 one button size): with the 44 px picture slot the footer «Tìm gặp» button at 160 px leaves the oddsChip (meter + «Tùy duyên», does not break) wider than the body → it runs 17 px out of the button and is clipped (seeded: 6/8 footer buttons, Thông tin AND Giao tình; act-art-scan iPad OVF 2 with the go-live manifest). The r4 wrap fix only lets plain words break; K-PP-FOOT step (4) runs only when a TAB scrolls (kppfc false here). Fix in the kit, whole family (every person-card footer, every tab, every kind, Fold + iPad): a footer button whose content is wider than the button must fit (e.g. the compact step also on button overflow, the chip on its own line, or the sub-line dropping the place word first) — prove act-art-scan OVF 0 Fold + iPad WITH the branch ACTS.json routed, plus a button-content overflow check in kit-person-panel (FAIL on 91fea8b3).
GO-LIVE NOTE (not a FAIL item): the two new ACTS.json keys «Tìm gặp»→den-gap, «Ghé cung»→den-tham must join the CDN manifest push (LB-1 note lists the 5 act-art entries only); without them every footer shows the §59 placeholder.

## REVIEW 4 — TEST-ONLY review/test-td-dung-ring 3f2650f4 (B-KIT-PK-5 JOB 6; no QC seat, test-only)
PRIORITY #1 CHECK: FOREMAN_B_STATUS L1670 (LIVE ticket mg-visual td_dung) | jtd.js:72 `if(dir)kg82FxRing(g,hx,…)` on LIVE | claims B-RV-14.
KIT CHECK: test of the kit ring kg82FxRing (Đi đứng touch); no game code (dev/build diff vs LIVE: none; 1 line dev/test/mg-visual.js).
| check | LIVE bd4e5a98 test | branch test on LIVE |
|---|---|---|
| mg-visual Fold 755x1000 | FAIL td_dung + FAIL banh (2) | td_dung ok · FAIL banh (1, same as LIVE = pre-existing, not this unit) · page errors 0 |
| mg-visual iPad 1180x820 | — | td_dung ok · FAIL banh (1, pre-existing) · page errors 0 |
| not weakened (mutation on LIVE jtd.js) | — | ring line removed → check FAILs ✔; fillRect half-screen box put back → FAILs ✔; the old literal `kg82FxRing(g,W/2+dir` no longer exists on LIVE (stale) ✔ |
### VERDICT: ★ PASS → LAND READY review/test-td-dung-ring-rv14 36799df8 (FF of LIVE bd4e5a98, test-only) → LB-1. FYI ticket (pre-existing LIVE): mg-visual «play of banh (Nấu ăn) shows no word» FAILs on LIVE Fold + iPad.
(REVIEW 4 re-land: LIVE moved to d2afcb94 (LD-2) → LAND READY is now review/test-td-dung-ring-rv14 6f2db9b9 (FF of d2afcb94; jtd.js unchanged, ring check true on d2afcb94); 36799df8 superseded.)

## REVIEW 5 — TEST-ONLY review/test-pic-scroll-scan 180f63c4 (B-KIT-PK-5 JOB 5; no QC seat)
PRIORITY #1 CHECK: dev/test/end-fit-scan / kit-conform (the scan is built on their case list) | FOREMAN B c3 order 11:41Z («show one red case on a known-bad base») | claims B-RV-14.
KIT CHECK: report/gate scan only (law 10 + 11: scene picture while text scrolls / >120 px picture while options scroll); no game code (1 new file dev/test/pic-scroll-scan.js).
| check | result |
|---|---|
| LIVE Fold 755x1000 | 29 framed dialogs · picture over scrolling content 0 · exit 0 |
| LIVE iPad 1180x820 | 28 · 0 · exit 0 · floats none |
| RED case (my forced base: #modal .kpb/.kpmain/#mb max-height 40 px + scroll, Fold) | 26 · **2** (SRV:night1 pic 85 + kpmain/mb scroll + opts scroll; SRV:plantpick) · **exit 1** ✔ the scan really fails |
| first red try (.kpmain only) | 0 — only «rule» scrolled and it has no picture: shows the check needs a picture AND scroll, as written |
FYI (not a FAIL): only 4 of ~29 cases carry a scene picture on a fresh life (SRV night1 / giftpick / plantpick / shop); the scan's reach grows with the case list it inherits.
### VERDICT: ★ PASS → LAND READY review/test-pic-scroll-scan-rv14 76619192 (FF of LIVE d2afcb94, test-only) → LB-1.

## REVIEW 3 — K-GUARD-LIVE r2 review/kit-guard-live 76b6bba0 (B-KIT-D-6; REVIEW 1 FAIL 1 delta)
PRIORITY #1 CHECK: REVIEW 1 above | FOREMAN_B_STATUS L1685 (D-6 r2) | claims B-RV-14.
KIT CHECK: no UI part changed (jamove walk listener moved document → window capture); REVIEW 1 kit-std PASS + LOOKs stand.
Delta beb7eb72 → 76b6bba0: dev/build/jamove.js (1 line: window capture) + dev/test/kit-guard-live.js check 11 (real card tap). Merge on LIVE e070cba6 (LIVE moved twice during the review: bd4e5a98 → d2afcb94 → e070cba6; rebuilt each time) = review/kit-guard-live-rv14 7d11c496 (built-only conflict, rebuilt; kit-guard-live 11/11 Fold + iPad again on e070cba6; nested-fn 1 = kaEfTag).
| check | beb7eb72 / LIVE | r2 on LIVE (5a668a9b) |
|---|---|---|
| kit-guard-live Fold / iPad | — | PASS 11/11 · PASS 11/11 |
| walkprobe (real «Ghé cung» click, Fold / iPad) | tab rv after the walk | tab act · tab act ✔ |
| LOOK walk (my shots, real tap) Fold / iPad | «Hậu cung» lit over the arrival card | «Hành sự» lit, stage of the new place + «Kết quả · Đến cung nàng ta thăm» ✔ both |
| scout «Tìm gặp · dò nơi ở» (no walk) | — | j21 scout never touches S.visit / S.place → no tab jump ✔ |
| other behaviour rows (REVIEW 1) | — | unchanged code → still hold (r2 run: «Đã biết về» her line first, stage stranger tags «Người lạ», 0 page errors) |
Note (not a FAIL): one iPad frame 0.7 s after a walk showed grey stranger silhouettes over figures; 4 s later in another run the stage was clean; the veil swap is j59's own LIVE code (j59unk; the export only preloads the 3 silhouettes) → not this unit.
QC: B-QC-2 QC PASS r2 (qc-kit-guard-live-m2 6c0b3237: core 18 PASS, perf inside gate, kit-guard-live 11/11 ×2 both devices; one day-life 73>72 noise).
Laws touched: 1 (cyKnows both ways) ✔ · 4 (dieAge from BAL) ✔ · 6 (real people named / unknown kept unknown) ✔ · 9 / 11 (kit name tag rule now holds everywhere; whole typeof-guard family 22 → 1) ✔ · 12 (Fold + iPad LOOKED) ✔.
### VERDICT: ★ PASS → LAND READY review/kit-guard-live-rv14 7d11c496 (FF of LIVE e070cba6) → LB-1. LAND ORDER: K-EF-TAG (ka-eftag-rv12 943fa357, in the LB bundle) BEFORE this (nested-fn kaEfTag).
