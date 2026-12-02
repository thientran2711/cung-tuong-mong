depth 1, START_CTX ~3%
# B-KIT-D-4 report (worker, child of FOREMAN B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh; session_01N1tNP5rxtkgsDik5Sjo8m8; roll line ~43 %, ceiling 60 %)
PRIORITY #1 CHECK: reports/b-kit-d-3.md FINAL HANDOVER + b-rv-11.md REVIEW 1/2 | LIVE b11f392e (ls-remote 02:35Z) | review/kit-spk-face-r2 3a7cd613, review/ui-tour-hands-2 e37e33af | claims B-KIT-D-4

## (A) spk-face r2 — root of the «flaky» FAILSPK (02/12 ~02:35Z)
- Not a timer race only: the new C4 nameless check printed `process.env.KDBG` INSIDE the page → ReferenceError inside its try → it could NEVER count. Fixed (KDBG passed into the page).
- Cached / decoded speaker pictures skip kitFigLate entirely (kstgLate returns early) → the old setInterval hook only failed figures whose picture was still loading = network-dependent. Now DETERMINISTIC: hook installed right after the game script is up (before start / any frame); every .kstg-sp picture goes kstgLate → kitFigLate whatever the network did, its REAL fail callback is queued and the probe runs the queue before reading the frame.
- With the deterministic hook, r2 3a7cd613 still failed (C4 3 Fold sample: thbirthday, adStroll, rg c1b): (1) kitWhoPerson resolves the {rk:"th"} / {rk:"emp"} face to the Thái hậu / emperor state object → pr non-null but kszRankName gives [title, ""] → the named branch drew nothing; (2) «story already names that face» counted the story's own faces row that the dialogue bubble HIDES. r2b fix (jkstage kstgSpkFace, one helper): a title-only person takes the nameless branch (frame figure picture + its .kt3 tag; no frame figure → the .who picture + rw via kitNameRank), dedupe only vs a faces row the player sees. rg c1b = a NORMAL-play event stage (no failure needed): Thái hậu speaks, no face/name on LIVE → now face + «Thái hậu» in the box (looked, Fold).
- Restacked on LIVE b11f392e = review/kit-spk-face-r2 (pushed after scans). Scans running (one at a time): FAILSPK r1 ×3, r2 ×3, LIVE ×1, SILSPK r2, kit-stage r2, kit-face-r3 normal r2.

## (B) ui-tour-hands-2 — restacked on LIVE b11f392e = 02df34ef (delta = sections.js 2 lines). Keeper 17 glance asked 02:40Z.

## 02/12 ~03:25Z — (A) r2b PUSHED review/kit-spk-face-r2 6a775622 (on LIVE b11f392e)
| scan (Fold + iPad) | LIVE b11f392e | r1 | r2b |
|---|---|---|---|
| kit-face-r3 FAILSPK=1 C4 (deterministic) | 12 / 12 | 12 / 12 ×3 | 0 / 0 ×3 |
| SILSPK=1 | — | — | ALL PASS |
| kit-face-r3 normal | — | — | ALL PASS |
| kit-stage | — | — | PASS, page errors 0 |
The 12 = ch1 ch2 trungcuu ksp night2 giu prep nfsum ctnsum rg-c1b (normal-play event stages: Thái hậu / Hoàng thượng speak, no face/name on LIVE) + thbirthday adStroll (dialogue, speaker figure failed). LOOK: iPad ksp, Fold c1b + thbirthday face + title ✔. Keeper 18 OK asked → B-QC-3 → B-RV-11.
(B) ★ B-RV-11 REVIEW 6 PASS ui-tour-hands-2 02df34ef → LB-1.
- 03:20Z KEEPER OK keeper 18 on 6a775622 → B-QC-3 asked. Keeper nit (non-blocking, later round): iPad Việc nhờ stage — asker stands as .kpsubj.kes>figure.kesf + .kpsn caption yet .faces.kstg-spk row still added (stands only looks at .kstg-sp); a visible .kpsubj figure with caption could count as «stands» (frees room for the centred turned card, keeper r8). r8 also edits jkstage kstgPlate (different lines) — second to land restacks.

## JOB C — K-RAW-ID (Foreman B 03:35Z; LIVE fault B-ACT-ART-1: Việc nhờ › Nợ ân «TA NỢ HỌ» showed «rv:6») ~04:30Z
PRIORITY #1 CHECK: git grep main + review/* — no q72-key name resolver; ktPersonK read only «r6» / «6».
Root: q72 debt keys are q72Key = kind:id («rv:6», «sv:3», «rsv:14», «off:<clan>», …); the rows printed q.dn[k] (name stored at debt time) else THE KEY — dn missing (old save / per-life reset / a.n undefined) → raw id. Fix at source: ONE reader q72KeyA / q72KeyName (j72) → live record first (q72A; a consort who left / died → her own record), then stored name, never the key; used by every debt-key surface: jtabs ktPersonK (Nợ ân rows: consort → kitPersonLine, others → ktPerson face + name), j72 q72HTML owe text, jmem hookMirror names + q72 debt settle. Same family bug: ktPerson read RV(a.id) for ANY kind (servant sv:3 could show consort #3) → only for a consort key.
Branch review/kit-raw-id-name 1efd0a4e (from LIVE b11f392e). No kit part / CSS changed.
| scan (Fold 755x1000 + iPad 1180x820) | LIVE b11f392e | fix |
|---|---|---|
| kit-raw-id R1 raw id visible (every tab × sub-tab, 94 views) | 15 / 15 | 0 / 0 |
| R2 direct renderers · R3 servant≠consort | 0 · 0 | 0 · 0 |
| one-core-guard · kit-std-scan REPORT_ONLY | — | PASS · all 0 |
LOOK Fold + iPad: LIVE «rv:1 / rv:2 / sv:1» → «Hoàng hậu Viên Cẩm Tâm», «Quý phi ???» (not met: kit unknown-name rule), «Cung nữ tam đẳng Tịch Nguyệt» with face. Harness note: a real DOM click on a sub-tab closes the page in this harness (state + render used, same as the game's handler).
→ B-QC-3 asked (after spk-face-r2) → B-RV-11.
- 05:40Z (A) r2c: keeper 18 nit fixed in place (caps() counts a visible .kpsubj>figcaption = r8 rule) + merge LIVE fd1d6205 = review/kit-spk-face-r2 aea0447a; FAILSPK C4 0/0, kit-face-r3 normal PASS, kit-stage PASS. Keeper 19 glance asked; B-QC-3 told to use aea0447a.
- 05:30Z ★ KEEPER OK keeper 19 on aea0447a. LAND NOTE: r8 afd1e52c also edits jkstage (kstgPlate + its own .kpsubj dedupe line) — second to land keeps ONE .kpsubj rule in kstgSpkFace (keep this one, the fuller). B-QC-3 on aea0447a in progress.
- 05:50Z (A) B-QC-3 QUICKCHECK PASS aea0447a (G4 1 = LIVE j52:55) → RV READY B-RV-11. (C) raw-id-name 1efd0a4e at B-QC-3 (after act-art).
- 06:40Z (C) B-QC-2 PASS raw-id-name (qc merge f5697a29 on LIVE 5dd8f836) → RV READY B-RV-11.
- 06:48Z ★ (A) B-RV-11 REVIEW 11 PASS spk-face r2c → LAND READY review/kit-spk-face-rv11 8f44a016 (LIVE 5dd8f836) → LB-1. Open: (C) raw-id-name at B-RV-11.
- 07:01Z ★ (C) B-RV-12 REVIEW 1 PASS K-RAW-ID → LAND READY review/kit-raw-id-name-rv12 f9772fad → LB-1.

## FINAL (B-KIT-D-4, 02/12 ~07:05Z) — ALL JOBS ★ PASS, nothing open
- (A) K-SPK-FACE-2 r2c → LAND READY review/kit-spk-face-rv11 8f44a016 (LB-1). LAND NOTE: r8 kit-flip-move also edits jkstage — keep ONE .kpsubj rule in kstgSpkFace (this one).
- (B) ui-tour-hands-2 02df34ef → B-RV-11 PASS → LB-1.
- (C) K-RAW-ID → LAND READY review/kit-raw-id-name-rv12 f9772fad (LB-1).
- Later round (keeper 18 nit, done in r2c). Harness notes for test writers: kit-face-r3 FAILSPK is now deterministic; in a file/route harness a real DOM click on a sub-tab closes the page (use state + render); route only index.html to the page (data files answered with HTML throw).
- Worktrees removed after push.

## JOB D (Foreman B 07:01Z) — KIT-MG-BACK — WIP, HANDOVER (B-KIT-D-4 rolls: context 48 % ≥ line 43 %)
PRIORITY #1 CHECK: FOREMAN_B_STATUS 05:15Z/05:18Z KIT-MG-BACK ticket | review/kit-mg-back none before | review/kit-ring-all 617caf0d (RING-YIELD touches mini-game ✕) NOT read yet | claims B-KIT-D-4.
Branch review/kit-mg-back 43483a81 (from LIVE 1dfa1331): test-only so far.
LIVE mg-back Fold 755x1000 = FAIL 2/12:
- FAIL 6 (jtd Tu đức free back «same:false», diff ["__mkAt"]) = NOT a spend: __mkAt / __mkL are jmoodknow's mood-sync stamps (mkTick on the clock) → added to the test's ambient list AMB. After: FAIL 6 ok.
- FAIL 1 (rules-screen ✕ not on top): the test now prints the covering layer (`over`). Run 1: jts «Hoàng thượng triệu» covered by **#kxcatch** (KIT 32.10 tap catcher, jk4 kitCatchOn, z = #rtoast z − 1; #rtoast z 290 in jkring) — a result toast + its catcher from the previous step still open over the mini-game frame #kg82. Run 2: startContest covered by **#kdaytc** (day-title card, j79 kitDayTitle, z 12000, pointer-events:auto) instead → the family = «another game layer over the mini-game frame's ✕» (toast catcher, day title, …), timing-dependent.
NEXT (successor): (1) read review/kit-ring-all 617caf0d (RING-YIELD vs mini-game ✕) first; (2) decide the kit rule — e.g. opening #kg82 closes / yields a floating result card + its catcher (kitCatchOn r5 «catcher lives only while its card is on screen») and the day-title card never takes taps over a game frame (or #kg82 above them); fix at the kit (jk4 / j79 / j82), list every layer with z ≥ #kg82; (3) mg-back Fold + iPad 1180x820 ×3 (timing) before/after; (4) keeper 19 → B-QC-4 → B-RV-12. JOB E (kaEfTag nested in kaRows, j63 L72) not started.
Scratch logs gone with this container.

## B-KIT-D-5 (session_01N1tNP2R17mfq91XxVmqBd5; depth 2; START_CTX ~5 % of 1M (get_session reads 0, own estimate); roll at 45 %, ceiling 60 %)
PRIORITY #1 CHECK: FOREMAN_B_STATUS 07:05Z/07:10Z | LIVE main 1dfa1331 (no KRING_OVER) | review/kit-mg-back 43483a81, review/kit-ring-all 617caf0d (RING-YIELD 3aad57e1, KRING_OVER in jkring) | main jk4 KIT 32.10a «a floating card never covers a dialog» (kdlg-on parks #rtoast/#kupdline + kitCatchOff) = the existing kit mechanism for the toast family | claims: this seat.
KIT CHECK: reuses KIT 32.10 kitCatchOn/kitCatchOff, KIT 32.10a kitDialogOpen/kdlg-on, KRING_OVER (§104.1d), kitDayTitleShow (§94b).
- 07:20Z start; worktree review/kit-mg-back 43483a81; baseline mg-back Fold + iPad ×3 running.
- 08:20Z JOB D pushed review/kit-mg-back f1c0a52e (on LIVE 1dfa1331). ROOT (3 kinds of «✕ not on top» in LIVE mg-back runs):
  (a) #kxcatch over the frame: 32.10a park missed the mini-game while its frame was VEILED (j82 kg82Veil, visibility hidden until pictures decode, cap BAL.mgVeilMs 1500) — kitDialogOpen skipped it, and the unveil changes only `style` (the park MO watches hidden/class) → a result card + catcher armed during the veil stayed. FIX jk4 kitDialogOpen: `#ov:not([hidden])` = an open dialog (32.10b).
  (b) #kdaytc (day title, z 12000, takes the tap) over the frame. It must stay over the day-change book (.kbk) and #kmrew at start/dawn (probe: both are [role=dialog] → 32.10a would hide it there), so FIX = CSS `body:has(#ov:not([hidden])) #kdaytc` parked (no frame gap). Day title still visible at start + dawn (probe).
  (c) «over #ov» = the frame still veiled at the test's fixed 900 ms (file:// loads no CDN picture → full cap; slower under CPU load) — not a layer; test now waits for the unveil (__unveil). Also FAIL 6 flake keys ag / nsM / hrec / adHap = jagent / jnsieve / jagharm world ticks + caches → ambient list.
  Ring: RING-YIELD (§104.1d KRING_OVER, review/kit-ring-all) already yields to #ov; KRING_OVER is not on LIVE and a 2nd `const KRING_OVER` would break the one script, so 32.10b reuses the existing 32.10a park (one mechanism per layer kind) and KIT.md 32.10b cross-refers §104.1d.
  SCAN dev/test/mg-layer-scan.js (5 callers tsGame / playArt / slapGame / tdPlay / startContest × result card before / after / ghost 400 ms / HELD 7.4, day title before / after, kitLine, top-bar toast = 40 cases):
  | device | LIVE 1dfa1331 | f1c0a52e (×3) |
  | Fold 755x1000 | 13 / 40 covered (#kdaytc 10, #kxcatch 3) | 0 / 40 · 0 · 0 |
  | iPad 1180x820 | 13 / 40 covered (#kdaytc 10, #kxcatch 3) | 0 / 40 · 0 · 0 |
  (kitLine / kitLineToast rows: the layer is not in the page — their calls are held by the UI capture wrapper in this harness; printed as WARN, they prove nothing either way.)
  mg-back: LIVE Fold 12,12,11,11 · iPad 10,11,10 /12 → f1c0a52e Fold 12,12,12 · iPad 12,12,12 /12.
  quickcheck #1 (run while other scans loaded the box): core gates PASS (G1–G4 incl. 96-kit-std-scan), open ok, old save ok, perf tabMs 559 vs live 423 (limit 550) FAIL → re-run on a quiet box in progress.
- 08:45Z JOB E pushed review/kit-ka-eftag 951ed9e7 (on LIVE 1dfa1331): kaEfTag moved to top level (it was a nested declaration inside kaRows → undefined → j79 kitRows' typeof guard skipped it). kaRows never called it (only declared it) → every kaRows / kaRowH caller unchanged (kit-ef-tag check 4 + kit-ef-unit owner of the real cards). Test dev/test/kit-ef-tag.js: LIVE FAIL 2/5 → PASS 5/5 Fold + iPad. Walk of every tab (kit-std-scan SUBS=0 + kitRows hook): 165 / 169 kitRows calls, pre-built ef stat items reaching kaEfTag = 1 (already tagged) — small live effect, the rule now holds for every caller (11 call sites pass pre-built ef spans: jkitpage 2, jeitem 2, jwdinv, jtoil, jrcp, jpet, jmood, jinv, j79).
  FAMILY SCAN dev/test/nested-fn-scan.js (report): helpers declared `function X(` but undefined at run time AND typeof-guarded from another file: LIVE 22 → 21. The 21 left are OUTSIDE the kit (j59title/j59known/j59unkSrc, ntTake, amRetitle, sendPos, esc, cyKnows, eaGrpK, staffOf, errOpen, knownList, k3ShowPlace, k3CatTabs, placeOfId, wName, kyArrive, nowW, ageOf, whoOf, goTab): each guard silently skips a dormant path; turning them on changes game behaviour in their modules → TICKET for Foreman B (not done here, law 16 risk).
- 09:00Z restack (Foreman B c2 08:27Z): JOB D review/kit-mg-back 1e730c39 = LIVE 0f13127a + 32.10b + B-KIT-PK-4 harness folded (review/kit-mg-back-pk4 e102b558: lib/s-ambient.js ONE ambient list + liftCovers; my ag/nsM/hrec/adHap moved into that one list; mg-layer-scan lifts #kload; s-ambient scan PASS 5 tests). Re-run on 0f13127a: mg-layer-scan 0/40 Fold + iPad, mg-back 12/12 Fold + iPad. JOB E review/kit-ka-eftag 4b1d2b14 = LIVE 0f13127a + K-EF-TAG: kit-ef-tag 5/5 Fold + iPad. Quiet quickcheck D running.
- 09:40Z JOB F pushed review/kit-guard-live 5eef2fe6 (LIVE 0f13127a). PRIORITY #1 CHECK: reports/b-kit-d-4.md nested-fn-scan list | no review/* branch | claims none. Every one of the 21 is declared inside its module's IIFE (acorn scope walk) and reached from another module only behind `typeof X==="function"` = always false.
  | helper (module) | guarded caller | was | now | behaviour change (for B-RV-12) |
  | j59title, j59known (j59) | jkitsel kitNameTag | known=true, title fallback «Tú nữ» | run | a person she has not met gets the unknown tag form («Hoàng hậu???»), titles from j59title — kit unknown-name rule now holds in kitNameTag |
  | j59unkSrc (j59) | jimg, jload preload | no preload | runs | unknown-figure pictures preloaded at boot (3 small webp) |
  | ntTake (j75) | jcoopthine, jcoopworld | no stamp | runs | co-op: «taken tonight» stamp S.ntk set on the guest / after a world merge |
  | amRetitle (jamove) | jdfkin «Ghé cung» | raw visit button | relabelled | kin visit button reads «Ghé cung» |
  | sendPos (jcoopworld) | jlooks | no push | runs | co-op: her new look reaches the friend at once |
  | cyKnows (jcycle) | j22 pregnancy-mismatch foes | hidden pregnancy never checked | runs | PREG-ROADS law 1: a foe who READ the book can check her (and a consort's) hidden pregnancy — harder, as designed |
  | staffOf (jemoact) | jworld2 vuco start | p.staff only | S.staff + S.maid | her own maid counts in the vũ cơ start |
  | errOpen (jerr) | jnotice, jcoopthin errand notice «Để ta xem» | go did nothing | opens Tin | the errand notice button opens the news |
  | placeOfId (jky) | jamove amAtId | home | roster place | move cards place a person by the day roster |
  | wName → kyWName (jky) | jdlgs walker name | ref.name only | Hoàng thượng / Thái hậu named | jdlgs names the Emperor / Thái hậu walker |
  | nowW (jmem) | jnsieve record week | rec.w kept | wk() | a news record of another week is rebuilt |
  | ageOf (jmort) | jdead dthStamp, jillcure | p.age / 0 | real age (S.age, thAge) | BALANCE: illness death chance now rises past BAL.mort.dieAge (it never did) |
  | whoOf (jne) | jemoact nm() | raw name | rank + name, «» if not named | emotion lines use the kit name (unknown → empty, falls back to p.name? no: whoOf returns "" → nm returns "") — RV please eye-check emo lines of unmet people |
  | goTab (jtut) | jamove person-card walk | tab stayed | → Hành sự | MAIN 169 LOOK note (a) now real: walking from a person card ends on Hành sự |
  | k3ShowPlace (jk3) | jplfs away walk | k3Shell | place shell | walking away from home shows the place shell |
  | knownList (jhc) | jnsieve wrapper | wrapper never applied | kitKnownList wrapped; jhc knownCol reads it | «Đã biết về X»: lines about HER first (Hậu cung view + pop-up chip) |
  | kyArrive (jky) | jevc wrapper | gate never applied | KY.arrive wrapped; jky's 3 own calls use KY.arrive | event-chain day lock (evcOK "ky") now blocks her arrival encounter |
  | k3CatTabs (jk3) | jpane wrapper | kitPane not after cat tabs | runs | pane re-fit after the act-list category tabs |
  | eaGrpK (jemoact) | jmoodknow wrapper | dead | wrapper REMOVED | none (eaGrpK already maps khoc→buon, hon→gian) |
  | esc (jcoopworld/jkslide) | jclose toast, jhaohuu | fallback used | dead guard REMOVED | none |
  SCAN dev/test/nested-fn-scan.js: LIVE 22 → 1 on this branch (the 1 = kaEfTag = review/kit-ka-eftag) → 0 with both. TEST dev/test/kit-guard-live.js: LIVE FAIL (page throws: amRetitle undefined) → PASS 10/10 Fold 755x1000 + iPad 1180x820. Gates next (after D/E quickcheck).
- 10:05Z JOB D QUICKCHECK PASS review/kit-mg-back 1e730c39 vs LIVE 0f13127a (quiet box): core gates PASS · open 3020 ms · old save ok · perf median new/live render 303/253, tab 473/466, buổi 2026/2940, tasks>200 45/37. KEEPER OK asked of B-KIT-ROWS-20 for D + E + F. JOB E quickcheck running. CORRECTION to the JOB F table row whoOf: jemoact nm() keeps p.name when whoOf has no name yet (beb7eb72) — never an empty name.
- 09:20Z ★ KEEPER OK B-KIT-ROWS-20: (D) 1e730c39 OK · (E) 4b1d2b14 OK on quickcheck PASS · (F) beb7eb72 OK kit side WITH condition: every player-visible change of the F table named in the RV hand-off so RV LOOKs at those screens Fold + iPad; quickcheck PASS after E. LAND ORDER: E before F. No shared file with keeper r10.
- 10:00Z JOB E QUICKCHECK PASS review/kit-ka-eftag 4b1d2b14 vs LIVE 0f13127a: core gates PASS · open 2167 · old save ok · perf render 306/271, tab 498/411, buổi 3424/5675, tasks>200 36/39 → B-QC-3. QC: D at B-QC-2 (started 09:21Z), E at B-QC-3, F after D at B-QC-2. F quickcheck running.
- 10:25Z ★ B-RV-12 PASS JOB E → LAND READY review/kit-ka-eftag-rv12 943fa357 (LB-1). ★ D QC PASS (B-QC-2: core gates all PASS, mg-layer 0/40, mg-back 12/12, s-ambient PASS; day-lives 79>72 noise advisory) → RV READY sent to B-RV-12. F at B-QC-2 (merged on LIVE bd4e5a98 = review/qc-kit-guard-live-m 6f2d3d82, ETA ~11:25Z); my own F quickcheck still running at roll time (/home/user/wt/d5-logs/qcf.txt in this container — will be lost; B-QC-2's run is the one that counts).
- JOB G (Foreman B c2 10:21Z): kit-ef-unit LIVE bd4e5a98 FAIL (pop-maid / tab-staff / tab-rv bad 4 each, iPad opt bad 1). WIP review/kit-ef-unit-live c964e6b5 (LIVE bd4e5a98, TEST ONLY so far). Findings (probes, Fold 755x1000 + iPad 1180x820):
  (1) pop-maid / tab-staff / tab-rv «bad 4, lines=0 rects=0» = the units measured inside the HIDDEN act-row source `.pcb.kpc-src` (1×1 px overflow:hidden, the kit plaques copy from it) — never on screen → STALE TEST. WIP: skip `.kpc-src` + elements with no rect wider than 1 px.
  (2) iPad «Tâm cơ + lines=2»: outer `.ef.kef1` + inner `.knw` (kNwMk) fragments on the SAME line 1 px apart (867-882 / 868-883) → bottom/6 rounding split → STALE MEASURE. WIP: lines = groups of vertically overlapping rects.
  (3) «Sủng +2 not a unit» (Fold w320/280 on LIVE; after my WIP at EVERY width on both devices): the option cards now show MARKS («Sủng ++», «Sủng +») not numbers; the visible copy is `<span class="ef g kef1"><span class="knw">Sủng ++</span></span>`, on screen (43 px), inside .kr .krv. My NBSP guess (regex `Sủng\s[+-]`) did NOT fix it — still open: dump the exact text char codes of the shown «Sủng ++» and why o.sung stays 0 after (1) (maybe every visible Sủng copy fails the new rect filter: check `[...e.getClientRects()].some(r=>r.width>1)` on the OUTER .ef whose only child is the .knw). Also «.opts» width no longer resizes the fixed plaques (law 10), so the w320/280 sweep may need to measure the plaque instead.
  (4) iPad card 1 «Sủng ++»: outer .ef has 2 fragments on two lines (656-670 / 669-682): check visually if «Sủng» and «++» split (real kit fault) or only an empty outer fragment precedes the whole .knw on line 2 (fine).
  NEXT (successor): finish (3)/(4); if only test: before/after table LIVE vs WIP Fold + iPad, no keeper needed (test-only) → QC → RV-12; if (4) is real: kit fix in j63 kef1/knw CSS → keeper 21 (B-KIT-ROWS-21 session_01N1tNP4PRfEpRyu2w6wX6BL) OK first.
  OPEN for successor: (D) await B-RV-12 verdict on review/kit-mg-back 1e730c39; (F) await B-QC-2 verdict on kit-guard-live beb7eb72 → then RV READY to B-RV-12 WITH the keeper condition (RV LOOKs at every behaviour-table screen Fold + iPad: name tags of unmet people, Hành sự after a person-card walk, kin «Ghé cung», errand «Để ta xem», «Đã biết về X» order, illness-age balance) and LAND ORDER E before F.
## B-KIT-D-5 HANDOVER (rolls ~10:35Z: context ≈ START_CTX 5 % + 40 % reached, own estimate)
Successor reads this section. Branches: review/kit-mg-back 1e730c39 (D, at RV-12) · review/kit-ka-eftag(-rv12 943fa357) (E, LAND READY) · review/kit-guard-live beb7eb72 (F, at B-QC-2) · review/kit-ef-unit-live c964e6b5 (G, WIP). Helpers used: dev/test/mg-layer-scan.js, kit-ef-tag.js, kit-guard-live.js, nested-fn-scan.js. Foreman B = session_01N1tNP67UXbkeUFBekZPF13 · keeper = B-KIT-ROWS-21 session_01N1tNP4PRfEpRyu2w6wX6BL · QC B-QC-2 session_01N1tNP3Akt2AHg7RWJR2h8J / B-QC-3 session_01N1tNP6siKzpsPzoAuSfpzB · RV B-RV-12 session_01N1tNP3abbk2Wxoa1jjT1q7.

## B-KIT-D-6 (session_01N1tNP2rjRZ73runrsXopdL, depth 3; START_CTX ≈ 3 % own estimate, get_session reads 0)
PRIORITY #1 CHECK: reports/b-kit-d-4.md «B-KIT-D-5 HANDOVER» | review/kit-ef-unit-live c964e6b5 (WIP, reused), review/kit-mg-back 1e730c39, review/kit-ka-eftag-rv12 943fa357, review/kit-guard-live beb7eb72 | claims: B-KIT-D seat (Foreman B c2) — nothing rebuilt.
KIT CHECK: reuses KIT §101 kitHand (kitHandPlate = the tap path to the enlarged card, kitHandDrop, `.khton` Tốn-only face), kaRows/kaRowH rows (.kr .krv .ef.kef1). Test only — no game file touched.
- 10:47Z JOB G pushed review/kit-ef-unit-live 9e2ea6e6 (on LIVE bd4e5a98, TEST ONLY: dev/test/kit-ef-unit.js r4). ROOTS (probes Fold 755x1000 + iPad 1180x820):
  (1) pop-maid / tab-staff / tab-rv «bad 4, lines=0 rects=0» = the hidden act-row source `.pcb.kpc-src` (1×1 px clip) — never on screen (B-KIT-D-5 fix kept).
  (2) iPad «Tâm cơ + lines=2» = outer .ef + inner .knw fragments on ONE line 1 px apart (B-KIT-D-5 fix kept: lines = vertically overlapping rect groups).
  (3) «Sủng +2 not a unit» had TWO causes, neither a kit fault: (a) at forced column widths ≤ 320 (Fold) / 280 (iPad) the hand lays its faces Tốn-only (KIT §101 `.khton`: Thành / Được / Bại rows `display:none` on the face, every row on the ENLARGED card = first tap §101.10) → the test now runs a 2nd pass that opens the enlarged card of EVERY hand card at every width (kitHandPlate) and runs the same unit check on it; «Sủng» must be a unit on a face OR its enlarged card; enlarged cards must exist 3/3. (b) the Sủng item is a band mark RELATIVE to her own Sủng, which a new life rolls: S.sung 0–3 → no Sủng item at all, 5–25 → «Sủng ++ / +», ≥ 40 → «Sủng không đổi» → flaky; the fixture now fixes S.sung = 12 (like its S.bac = 500). Char codes of «Sủng ++» = 53 1ee7 6e 67 20 2b 2b (plain space; no NBSP issue).
  (4) iPad card 1 «Sủng ++» 2 fragments = not a split: looked at the card ×3 (crop): «Sủng ++» stands whole on one line. No kit fix → no keeper needed.
  (5) Fold «act/person scenes: no unit at all» (after the .kpc-src skip): on the Fold the Hành sự pane is closed under the stage until she taps the «Hành sự» tab (tabGo alone opens nothing; 0 cards on screen, the only «units» LIVE counted were the hidden .kpc-src ones) → the test taps the real tab; NEW assertion: the Hành sự cards must show ≥ 1 unit on each device. Visible-card counts (kart) now count on-screen cards only.
  | device | LIVE test (origin/main kit-ef-unit.js) on bd4e5a98 ×2 | r4 test 9e2ea6e6 on bd4e5a98 ×3 |
  | Fold 755x1000 | FAIL ×2 (opt w320/280 Sủng; act/person no unit / opt all widths Sủng (roll); pop-maid + tab-staff kpc-src bad 4) | PASS ×3 (opt faces 11–13 units every width, enlarged 3/3 every width, act 39 units) |
  | iPad 1180x820 | FAIL ×2 (Tâm cơ + lines=2 w0–320; opt w280 Sủng; pop-maid + tab-staff + tab-rv kpc-src bad 4) | PASS ×3 (opt 10–13 units, enlarged 3/3, act 38, pop-maid 38) |
  No assertion weakened: every old check stays; added: enlarged-card units + stats, enlarged 3/3, Tốn-only face ⇒ enlarged units > 0, act units > 0.
  KIT-STD-SCAN (REPORT_ONLY, index.html = LIVE bd4e5a98 bytes, test-only branch): PASS, every rule X01–X23 = 0, page errors Fold 0 / iPad 0.
  NOTES for Foreman B (not this ticket): (i) on the Fold person card the stat items sit inside kitList rows («Nhẹ Ban thưởng: 1 khắc, Bạc 10», one plain-text .ef) — not .kef1 units; probe of word-range rects found no split today; (ii) S.sung < 5 hides the «Sủng +2» item from the option card entirely — design or bug? (law 3 «before: Tốn / Được / Mất»); (iii) the iPad hand faces show the « · » separators as stray dots on their own lines between rows (crop) — look only.
  NEXT: G → QC (box from Foreman B) → B-RV-12. (D) await B-RV-12 verdict on 1e730c39. (F) B-QC-2 runs F on review/qc-kit-guard-live-m 6f2d3d82 (ETA ~11:25Z), will message B-KIT-D-6 → on PASS: RV READY to B-RV-12 with the keeper condition (RV LOOKs at every behaviour-table screen Fold + iPad) and LAND ORDER E before F.
