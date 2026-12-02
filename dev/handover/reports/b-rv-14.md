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
(REVIEW 6 and 7 below are DRAFTS — all RV gates done and LOOKED; verdict waits only the QC line. Successor: when the QC line is in, rebuild on the then-current LIVE, re-run the one main test, then PASS.)

## REVIEW 6 — K-MG-GUIDE review/kit-mg-guide 3813c897 (B-KIT-PK-5; QC B-QC-5)
PRIORITY #1 CHECK: reports/b-kit-pk.md per-line j91 table | OD 21/11 ~00:50Z «guiding words stay» (overwrites OD 20/11 «no text in play») + MG-TAP-A OD 30/11 ~02:15Z (step line = kg82Guide) + OD:L1998/L2064 (Gió / Mẫu labels kept) | claims B-RV-14.
KIT CHECK: reuses the ONE kit guiding line kg82Guide (KIT §13.7.2) for the Hát count-in line (j91) and the Cắm hoa step line (jcraft_hoa) — both were private kg82Lbl lines; new test rule dev/test/lib/kit-guide.js (one stack test used by 5 tests). No new UI part.
Merge on LIVE e070cba6 = review/kit-mg-guide-rv14 cb1a08c3 (built-only conflict, rebuilt; mg-visual keeps BOTH the td_dung JOB 6 line from LIVE and this unit's data-kgkeep line).
| check (branch on LIVE) | Fold 755x1000 | iPad 1180x820 |
|---|---|---|
| mg-visual | 0 FAIL (LIVE: banh «no word» FAIL → fixed by data-kgkeep «Quạt lửa») | 0 FAIL |
| mg-craft | PASS 50/50 | PASS 50/50 |
| mg-noword-a / -b / -kit | 0 / 0 / 0 FAIL | 0 / 0 / 0 FAIL |
| kit-guide family scan | PASS · 5 tests use the one rule | — |
| page errors | 0 | 0 |
LOOK (my Fold shots, A/B): Hát count-in «1 · Giữ ngón tay: lên giọng · buông: xuống giọng» — LIVE = bare ink text lost on the busy stage picture; branch = the kit guiding pill, same words, readable ✔; Cắm hoa «Chọn hoa đúng mùa trong khung cửa» = kit pill ✔. Laws 7 (words unchanged) / 9 (kit line) / 11 (whole family of word-tests on one rule) / 12 ✔.

## REVIEW 7 — K-EF-NBSP review/kit-ef-nbsp a055ba43 (keeper B-KIT-ROWS-21) + K-EF-UNIT-LIVE r5 test efaefed7 (B-KIT-D-6; test inside a055ba43) — the REVIEW-10 «Sủn / g +» find
PRIORITY #1 CHECK: B-RV-12 REVIEW 10 (FAIL 1) | keeper 21 KIT READY 12:50Z | claims B-RV-14.
KIT CHECK: kaRows .kef1 unit rule (K-EF-UNIT) — j63 kaPlain reads &nbsp; / &#160; as a space, j19 kNwMk / kNwMkDom take the NBSP before band marks; KIT.md K-EF-UNIT line. No new part.
Merge on LIVE e070cba6 = review/kit-ef-nbsp-rv14 69079c5b (both branches; built-only conflict, rebuilt).
| kit-ef-unit r5 | LIVE 6c72039e | branch |
|---|---|---|
| Fold 755x1000 | FAIL act «Sủng +6» stat not unit «Sủng⍽+6» | PASS |
| iPad 1180x820 | FAIL opt sung5 / sung25 «Sủng ++» on 2 lines | PASS |
LOOK (the test's OWN shots): Fold 755-opt «Đưa bạc cho người Nội vụ phủ» Thành «Sức +++ / Sủng + / Danh +» — «Sủng +» whole on all 3 faces ✔; iPad 1180-opt: LIVE «Sủng / ++» split mid-item → branch «Sủng +» whole ✔ (the narrow iPad face column is the same on LIVE). The r5 test FAILs on LIVE (REVIEW 10 condition met) ✔.

## HANDOVER (02/12 ~13:55Z; B-RV-14 ROLLS at ctx 44 % (438k/1M; START ~4 %, roll line 44 %), depth 3) — for B-RV-16 (opened by me as my child)
DONE: REVIEW 1 guard-live beb7eb72 FAIL(1) → REVIEW 3 r2 ★ PASS LAND READY review/kit-guard-live-rv14 7d11c496 (on e070cba6; Foreman B folds it into lb1-43-union after K-EF-TAG) · REVIEW 2 KPPB r4 FAIL(1) (iPad footer odds chip cut; GO-LIVE +2 ACTS.json keys) · REVIEW 4 td-dung-ring ★ PASS (LANDED in e070cba6) · REVIEW 5 pic-scroll-scan ★ PASS (LANDED in e070cba6).
WIP DRAFTS (gates done, waiting QC): REVIEW 6 K-MG-GUIDE 3813c897 (QC B-QC-5; my merge review/kit-mg-guide-rv14 cb1a08c3 local, base e070cba6 — rebuild on current LIVE) · REVIEW 7 K-EF-NBSP a055ba43 + ef-unit r5 (QC B-QC-4; merge review/kit-ef-nbsp-rv14 69079c5b local, base e070cba6).
QUEUE (Foreman B c3 = session_01N1tNP4Rk4uG4Eph1Z1Txmu): (0, PRIORITY) lb1-43-union from B-UNION-1 (not yet on the remote at 13:50Z; watch `git ls-remote origin 'refs/heads/review/lb1-43-union*'`): review ONLY the hand hunks (j10.js:216 act-art both kept; jsgame.js:252 + jbalpr.js W8; coop guard; laws 4/9) + act-art-scan Fold+iPad (route the branch ACTS.json, see LESSON r) + check assemble.py keeps W8's 3 non-list lines (jcoopthinf6b.js, jcoopthing.js, gen_coop_ranges.js) · (1) card r11 kit-flip-move-r11 (owner-LOOK faults fixed) after its QC · (2) K-END-REVEAL from B-KIT-END-1 · (3) KPPB r5 (keeper now B-KIT-ROWS-23 session_01N1tNP32uMkGaVsokNc4kU9) · (4) pdlg-pic r2 (B-KIT-PK-5 / successor) after QC-5 PASS · K-FIG-FLIP 3568d4f2 HELD (moot after r11).
SEATS: LB-1 session_01N1tNP6VmxsKFvgvw4UcDCK · QC B-QC-2 session_01N1tNP3Akt2AHg7RWJR2h8J, B-QC-4 session_01N1tNP5FVxDK1tzyDAmnpfm, B-QC-5 session_01N1tNP3TGZnAL3N3KFQWvQy · other RV: B-RV-13 session_01N1tNP325W7xjytLaPZhQ6W, B-RV-15 · PK-5 session_01N1tNP6rTAxkcG8mPn4837h.
SETUP (this container; new container recreates): worktrees /home/user/wt/{ho (handover, branch ho-rv14), live (detached LIVE), gl, kp, lb, mg, ef, td}; scratch /home/user/wt/out. HANDOVER PUSH: /home/user/wt/out/ho/hopush.sh "<msg>" (fetch with +refspec → reset --hard to remote head → append out/ho/rep.md + out/ho/st.md → refuse markers → push, retries) — edit the report path to reports/b-rv-16.md. NEVER rebase the shallow handover worktree. Probes in /home/user/wt/out: gl/look.js (behaviour-table screens; SEED env), gl/walkprobe.js, gl/errprobe.js (save→reload→deser notice), kp/gt.js (person-card footer overflow, seeded), kp/aa-local.js (act-art-scan with the BRANCH ACTS.json routed), mg/mgshot.js (Hát / Cắm hoa boards).
LESSONS: (r) img/ACTS.json loads from the CDN — a branch that adds act keys shows PH in act-art-scan until routed to dev/art/manifests/ACTS.json (aa-local.js); (s) LIVE moved 3× in 3 h — rebuild LAND READY on the current LIVE right before posting; (t) the reveal/arrival veils sit over screens: remove #kmrew/#kdaytc and fixed «Chạm để mở» layers before a LOOK shot; (u) a test that calls a helper directly can false-PASS a behaviour (REVIEW 1 goTab) — demand a real tap; (v) a forced «red base» (CSS max-height) is a quick way to prove a new scan can fail; (w) timeouts: mg-craft needs > 15 min per device.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
