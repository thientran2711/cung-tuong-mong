# B-RV-10 — THE B reviewer (child of FOREMAN B ROOT 4 c6 session_01N1tNP5Utc2aqoXs6YzmfES)
PRIORITY #1 CHECK: read HANDOVER at END of reports/b-rv-9.md (d7b1f80c) + FOREMAN_B_STATUS END; LIVE = origin/main 3edaeb16; reuse B-RV-9 tables + local coop setup. depth 7 (limit 8). START_CTX ~4 % of 1M window; roll at ~44 %, ceiling 60 %.

## REVIEW 1 — kit-face-tests-fix-2 f6ebaf10 (B-KIT-D-2 job 9: K-FACE-SETTLE + 2 stale tests; keeper 14 OK 20:12Z; B-QC-2 qc PASS on ad569de6)
KIT CHECK: inside kit hand part (jkhand kitHandLay spill test, `.opts.khand` card faces kaRows rows); no new visual part; KIT.md §101.10 K-FACE-SETTLE line in place.
Merge on LIVE 3edaeb16 = local review/kit-face-tests-fix-2-rv10 (clean, built locally).
| check | unit (built on LIVE) | LIVE 3edaeb16 |
|---|---|---|
| kit-faces-opts Fold+iPad | cases 36 FAIL 0 | (stale-test fix; EVCLD/__e68off lift per case = ton-exact-scan pattern — accepted) |
| kit-opt-kem | PASS | PASS (sgLandClr per preview — accepted, shown==applied check kept) |
| kit-face-r3 | ALL PASS, C2 0 / 0 (61 frames, 195 cards each; C2T Fold 0 / iPad 7) | — |
| **re-lay transition probe** (4-card hand settled 3 s, then `kitHandLay(g,1)`, read CSSTransitions 2 rAF later) | **4 transform transitions start on every re-lay, both devices, 4/4 runs; cards read matrix(1,0,0,1) = snapped straight, then re-fan over .18 s** | 0 transitions, cards stay fanned (4/4 runs) |
### VERDICT: FAIL (1) → B-KIT-D-2
1. K-FACE-SETTLE `.khmeas` (transform:none + transition:none !important on every `.opts.khand>button.kopt` for the sync read) is removed in `finally` with no style flush in between: the next style change sees transform none → `translateY(--kyo) rotate(--kr)` with `transition:transform .18s` restored, so EVERY kitHandLay that runs spill() on a settled hand now snaps all cards straight and re-fans them (and a lifted `.klift` card drops and re-rises; a running lift transition is cancelled). LIVE: 0 transitions. That is a visible twitch on every re-lay (stage settle, late picture, resize, kitFrameApplyLive3) — owner 24/11 «Smoothness REQUIRED», law 10 no broken look. Fix the whole family (every reader under `.khmeas` on the hand: spill() + any other sync read you add): measure the rows on the card's own box WITHOUT touching styles (e.g. offsetTop/offsetHeight chain up to the card vs the card's offsetHeight — layout boxes ignore transforms), or, if a class must stay, end it so no transition can start (drop transform override → flush → drop transition override) and prove a lift mid-flight is not cancelled. Add a test row: settled hand + lifted hand, `kitHandLay(g,1)` → 0 new CSSTransitions, transforms unchanged, Fold + iPad. Then kit-face-r3 C2 0 both devices (×3) + kit-hand + badge-hand + kit-pick.
Probe (scratch, not in git): open a 4-option `Q.push({...opts});showModal()` hand (EVCLD=1, __e68off=1), wait 3 s, `kitHandLay(g,1)`, 2×rAF, count `b.getAnimations().filter(x=>x instanceof CSSTransition)` per card.
Accepted as-is: the two stale-test changes (kit-faces-opts, kit-opt-kem).

## REVIEW 2 — kit-hint-winloss-u3 fb990245 (B-KIT-D jobs 6–8 + K-HINT-ZERO-ROW fix of B-RV-9 REVIEW 5; keeper 14 OK 20:41Z; B-QC-3 perf PASS, quickcheck G4 95-next-dead printed FAIL, qc judged flake)
KIT CHECK: inside kit hint / row parts (jk2b kitHint fail0 → «hỏng thì không mất gì»; jopic kitOptFinal lone clause → `ef n kdup` nothing-word span, neutral like Tốn «không»); no private part. Family (Thành/Được fallback words, Kèm optional row, jdoor doorGain → base hint) accepted per b-kit-d-2.md JOB 1.
Merge on LIVE 98fc3b0d = **review/kit-hint-winloss-rv10 35e4b839** (built-only conflict index.html/sw.js → rebuilt; ancestor = origin/main).
| check (built rv10) | result |
|---|---|
| kit-hint-winloss Fold+iPad | ALL PASS 789/789, F7 396/0 |
| kit-tier-rows ×4 alone | ALL PASS ×4 (zero-only fail clause lv0/1/2 + face Bại nothing-word neutral + 0-only kèm rows ok) |
| kit-hint-all | ALL PASS, census options 958 (LIVE 98fc3b0d 1341 ALL PASS — the 27-option LIVE fault of REVIEW 5 is gone on LIVE) |
| door-row-hint (7146 rows) · kit-kem-row · kit-win-pay | bad 0 · PASS · PASS |
| kit-hint-road-nghi 21840/0 ×2 dev · kit-hint-road 1179/0 · kit-hint-kem 409/409 | PASS |
| kit-evid-exact 82/82 · kit-tier-range-dup 545/545 · kit-plaque-face | ALL PASS |
| one-core-guard · one-core-khac · kit-std-scan (REPORT_ONLY) | PASS · PASS · 0 findings |
| **qc G4 next-dead re-run (the gate's own script, 4 / 6 concurrent)** | unit 9/10 PASS; LIVE 7/7 PASS. The 1 fail (iPad B real): «Mâm thưởng Thái hậu ban · Chạm để mở» tray ON screen (a real tap target) while S.mg true → life-dependent test edge; the unit touches no tray / mini-game code (j63 kaRows tốn, jk2b, jopic, jdoor, jbal mark.big.art only) → not this unit. FYI owner of next-dead: count an on-screen reward tray as «something on screen». |
LOOK (my shots, DSF 1, Fold + iPad hand + lifted plate, «Thử 0» Tố giác/Dò la hint frame): Bại «không mất gì» neutral, no «thiện cảm 0», no overflow / cut text.
FYI (LIVE family, NOT this unit, synthetic input only): a plain Q item WITHOUT the hint path (no ev / pid / pp / hideOut / kit choice) renders the raw `x` line: a 0 piece shows as «Hoàng hậu thiện cảm 0» and a «kèm:» piece lands in the Bại row («Thái hậu thiện cảm 0·Danh −»); LIVE 98fc3b0d identical. No real game card with a literal 0 found by the unit's census — Foreman B to route if a real raw-x card can carry one.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-hint-winloss-rv10 35e4b839

## REVIEW 3 — coop relive r2 review/coop-thin-g-relive-r2 b97c1b3e (B-COOP-THING-7, fix of B-RV-9 REVIEW 4; KEEPER OK B-KIT-ROWS-14 22:23Z for the kitScene onGone change)
KIT CHECK: inside kit scene part (jkitsel kitScene open → onGone to the replaced owner, S0.close own layer only; 5 owners wired); no new frame / chip / row.
Merge on LIVE 98fc3b0d = local review/coop-thin-g-relive-rv10 (built-only conflict). Local Worker wrangler dev :8787 (THINMAX 13).
| check | result |
|---|---|
| coop/worker npm test | ALL OK |
| room-clock-scan | PASS 13 |
| scene-owner-scan | static rows all ok (5/5 owners, tell, own close, 8/8 hiders); page part timed out under load → re-run alone on r3 |
| coop-thin-g level 13 ×10 (5 swap 0 + 5 swap 1, 3 parallel) | G1 week-step: **0 stalls in 10** · G3 write trap 0 writes · G3 host person unchanged 10/10 · **9/10 28/28; tg6 (swap 1, iPad hosts) 28/29: «no page errors» FAIL** |
tg6 page errors (guest = Fold phone, right after G10 «Duyên cung lỡ hẹn» → Chuyển kiếp → new life «Thân phận kiếp này / Nhập cung / Mệnh truyện kiếp này»): 5 × `TypeError: Cannot read properties of undefined (reading 'n')` at rkName (j8 `RANKS[r].n`, r = rkOf(S) = S.rank undefined) ← kszRankName / kszPor3 (kitFrameLive3) and renderHUD / renderSoon.
### VERDICT: FAIL (1) → B-COOP-THING-7 (G1 stall + G3 of REVIEW 4 = fixed in my 10 runs)
1. Relive (G10) on her phone: the new life renders the HUD + frame portrait while her S.rank is undefined → rkName throws (5 console errors, 1 of 10 runs, swap 1). A new life must never render a person without a rank (law: no page error; real person). Root-cause the window in the co-op rebirth (her new S from the host patch / Chuyển kiếp path vs nsPre «Tú nữ» guard) and fix the family (every rkOf / RANKS[...] reader in the HUD + kit frame during the rebirth hand-off), add a G10 row «no page error in the 10 s after Chuyển kiếp», then thin-g ×10 both swaps 0 page errors. Gates still owed on r3 (not run yet, CPU given to the owner's flip-move order): coop-week-wait ×4, presence ×2, coop-e2e (incl. your 142/144 night hand-off), one-core, scene-owner-scan page part alone.
Cross-unit: r2 conflicts textually with kit-flip-move-r5 d811a406 in dev/build/jkitsel.js (kitScene.fig vs kitScene.open — different functions, keep both) + assemble.py file list (union) — rebase r3 on LIVE after flip-move lands.

## REVIEW 4 — K-FLIP-MOVE r5 fix review/kit-flip-move-r5 d811a406 (keeper B-KIT-ROWS-14, fix of B-RV-9 REVIEW 6) — checked against the OWNER CARD RULE (OD 01/12 ~22:00Z + OD 30/11 ~13:05–13:40Z; Foreman B c7 order: top of queue)
KIT CHECK: kit hand / flip part (jkhand kitHandBigPlace / plate / khfl flip, jkitsel kitScene.fig → kitFigOf fallback, kitHandReplate); KIT §101.10b.
Merge on LIVE 4cece446 = local review/kit-flip-move-rv10 6bfd0be6 (assemble.py file list union: LIVE's list + jktalk.js after jkstage.js; built-only).
Probe (Playwright, Fold 755x1000 + iPad 1180x820; UI-tour lib + seed rich life; q72 «Việc nhờ — có người ngỏ lời nhờ» = tour p.75; a 3-card ev event hand). UI-tour cap.js q72 stops on the dialogue scene (no hand), so the card state was shot by my probe.
Shots (CDN, before = LIVE 4cece446, after = r5): https://ctm-img.victoria-tntt.workers.dev/img/_review/b-rv10-flip/{before,after-r5}-{fold,ipad}-{event-front,event-back,q72-front}.png
| rule (owner) | LIVE (before) | r5 (after) |
|---|---|---|
| event hand FRONT portrait 3:4 | 0.62 Fold / 0.52 iPad, rows on the face | 0.74–0.76 Fold / 0.68–0.70 iPad ✔ |
| FRONT = picture + short name + odds squares only | odds word + Tốn/Thành/Bại rows | picture + name + squares, no word ✔ — but see item 2 (picture not full; empty band under the name) |
| tap → grows to centre WHILE flipping | wide plate, no flip | grows 149→287 px to centre in ~600 ms with a rotateY flip (khfl matrix3d) ✔ |
| BACK = no picture, info only, same card shape | khwide 1.62 / 1.90 flat rectangle | portrait 0.74 / 0.68, no picture, Tốn/Thành/Mất + squares + word, ✓ bottom centre ✔ |
| Việc nhờ ask (tour p.75) uses the card | long flat option rows | **UNCHANGED: «Nhận lời» / «Khéo từ chối» long flat rows in the person frame, no hand** ✘ |
| Bàn bài | not reached by my probe | not checked → keeper shows it in r6 |
### VERDICT: FAIL (2) → keeper B-KIT-ROWS-15 (r6); talk_held scope of REVIEW 6 re-run on r6 together
1. Việc nhờ ask (q72 offer, tour p.75 — the owner's own example) still shows its choices as long flat option rows inside the person frame; the owner's card rule covers it by name. Make it a card hand (front full picture + short name + odds squares; tap → grows to centre while flipping; back info only, same 3:4 shape). Whole family (law 11): every frame whose choices are kit option cards but is excluded from the hand today (KIT §101 «NOT a hand: … person dialogs (.kpdlg)» and the like) → scan + list + before/after; canon-overwrite that KIT line with OD 01/12 ~22:00Z (a PERSON PICKER — every card a person — stays the portrait picker). Evidence: UI-tour pages p.75 + an event + Bàn bài, Fold + iPad, before/after.
2. FRONT «full hình» (owner: «mặt phía trước là full hình, đại diện hình minh họa … cái tên … cái thanh tỷ lệ … thôi»): the r5 front shows the picture on the top ~60 % then a name strip and an EMPTY band with a rule line under the name (Fold 135×178, iPad 98×139). The illustration fills the card face; the short name sits on it (kit name band), odds squares on top; no empty band. Whole family: every hand front (events, Việc nhờ, Bàn bài, kitHand.mount panes).

## REVIEW 5 — kit-face-tests-fix-2 r2 05a46f3b (B-KIT-D-3; fix of REVIEW 1 FAIL 1; keeper 14 OK 22:23Z, keeper 15 re-ran kit-hand-settle PASS; B-QC-2 qc PASS on d98b2215; author UI tour review/tour-kit-d3 f9319e64)
KIT CHECK: inside jkhand kitHandLay spill() — rows measured by the offsetTop chain inside the card (layout ignores transforms); .khmeas CSS removed; KIT.md K-FACE-SETTLE rewritten in place.
Merge on LIVE 4cece446 = **review/kit-face-tests-fix-2-rv10 37682acc** (clean + rebuilt; ancestor = origin/main).
| check (built rv10) | result |
|---|---|
| my re-lay transition probe ×2 (Fold + iPad) | 0 new transitions, cards stay fanned (= LIVE) — REVIEW 1 FAIL 1 fixed |
| kit-hand-settle (new) | PASS |
| kit-face-r3 ×3 | ALL PASS, C2 0 / 0 every run (C2T Fold 0, iPad 5–7) |
| kit-hand · badge-hand · kit-pick · kit-faces-opts | PASS · PASS (0 bad of 17) · ALL PASS ×2 sizes · 36 / FAIL 0 |
| cross-unit merge-tree | winloss-rv10: clean · flip-move-r5: only assemble.py (flip-move vs LIVE list, known) |
LOOK (my shots DSF 1, Fold + iPad, 3-card hand + lifted card): fanned, faces whole, no cut text. «thiện cảm 0» on the raw-x synthetic card = LIVE raw-x family (review/kit-q-raw), not this unit.
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-face-tests-fix-2-rv10 37682acc

## REVIEW 6 — K-FLIP-MOVE r6 review/kit-flip-move-r6 05ca16ff (keeper 15; fixes REVIEW 4 FAIL (2) + keeper's iPad finds) — OWNER CARD RULE check + REVIEW 6 (B-RV-9) talk_held scope
KIT CHECK: jkhand kitHand / kitHandLay / BigFit / BigPlace / back copy + #modal[hidden] MutationObserver hand pass; KIT §101 CARD FACE + FLIP line.
Merge on LIVE 918e1419 = local review/kit-flip-move-rv10 3a98f436 (assemble.py list union = LIVE list + jktalk.js; KIT.md: r6 «CARD FACE + FLIP» line + LIVE's K-FACE-SETTLE sub-line kept; built).
| check (built rv10) | result |
|---|---|
| talk_held ×10 (ONLY=talk_held kit-flip-move) | 10/10 faces 2/2, names 2/2, M1–M6 0 (REVIEW 6 FAIL 1 fixed) |
| kit-flip-move full · kit-flip-fit | ALL PASS (37/38 hosts, M1–M6 0) · ALL PASS F1–F4 0 (105 cards) |
| kit-hand-hidden (new) · kit-hand · kit-hand-clip · kit-talk-api · kit-hand-settle · kit-pick | PASS · PASS · ALL OK (6) · PASS · PASS · ALL PASS |
| kit-face-r3 | ALL PASS C1–C4 0 (C2T 106/102 = picture-only faces, expected) |
| q72 Việc nhờ ask, 6 seeds × Fold + iPad (1- and 2-step asks; Foreman B ROOT 5 ask) | 12/12 a card hand, 2 cards, w/h .76 (3:4) ✔ |
| event hand front / back (keeper shots + mine) | front = full picture + name band on it + squares; back portrait, no picture; grows to centre while flipping ✔ |
| **q72 BACK rows** | **4 of 12 backs have NO Bại row** (seed 99 Fold; seeds 7 / 13 / 555 iPad) although every option line carries «hỏng: Ân tình −1/−2»; the hand card's own .kb also lacks kr-bai there; kitHint lv 0/1/2 on the same lines keeps «hỏng thì Ân tình −» (checked) → the row is lost after kitHint (kitOptFinal / face → back copy on the new hand path); LIVE (list) shows «BẠI Ân tình −−» |
Not judged (env): q72 card pictures read «Đang thỉnh tranh…» in the UI-tour lib (act-*.webp come from the CDN, blocked there); the small person face in the q72 story box is empty for the same reason; person figure small at the left = B-FRAME-1 (frame layout).
### VERDICT: FAIL (1) → keeper B-KIT-ROWS-16 (r7); everything else ★ PASS-ready
1. Law 3 «Tốn / Được / Mất + odds before the tap»: a rolled Việc nhờ card («Nhận lời», Có cơ / Vững) loses its Bại row in ~1/3 of lives on the new hand path (4/12 backs; hand .kb has no kr-bai), so the player is not told what failure costs. Root-cause where the «hỏng» piece is lost after kitHint (long Thành clause + item piece? face compaction copied to the back?), fix the family (every hand built through the new hidden-open pass + every back copy), add a row to kit-hand-hidden (or kit-tier-rows): every rolled card's BACK has Thành + Bại (or Bại «không mất gì»), q72 real offers × 6 seeds Fold + iPad. On r7 I re-run that row + kit-flip-move + kit-flip-fit + kit-hand-hidden only.

## REVIEW 7 — kit-q-raw 39bc6b45 (B-KIT-D-3 job D = my REVIEW 2 FYI, LIVE raw-x Q family; keeper 15 OK; B-QC-2 qc PASS on f6163f0e)
KIT CHECK: inside j63 kaRows only (kaZero signed + unsigned zero → Ghi chú «… không đổi»; rolled card whose only failure moved 0 → Bại «không mất gì» neutral); no new part, no CSS.
| check | result |
|---|---|
| kit-q-raw Fold + iPad (on 39bc6b45 built + on my LIVE 7b45d484 merge) | ALL PASS ×2 (unit, modal, pageerror 0) |
| kit-tier-rows ×3 · kit-hint-winloss ×2 | ALL PASS · ALL PASS 979/979 + 803/803 |
| kit-ton-zero 37/0 · kit-ton-row 18 · door-row-hint 7233 rows bad 0 · kit-kem-row · kit-hint-road 1179/0 · one-core-guard | PASS |
| kit-hint-all census | ALL PASS, options 968, HIDDEN 0 |
| kit-std-scan | X08 1 (fold tab:court «Dạo này» row without its «!») — SAME on LIVE 918e1419 built locally (the committed LIVE build has the «!» and passes) → local-build artefact, not this unit |
| my raw-x dump (the REVIEW 2 FYI cards) Fold + iPad | «Bại không mất gì» + «Ghi chú Hoàng hậu thiện cảm không đổi»; kèm 0 no longer in Bại (= fixed) |
LOOK (Fold lifted card): Mất «không mất gì» neutral, Ghi chú row, no «thiện cảm 0», no cut text.
LIVE moved to 7b45d484 (F-PNUM also edits j63, auto-merged clean): merge = **review/kit-q-raw-rv10 ba9c62c8** (rebuilt; kit-q-raw / tier-rows / winloss re-run PASS on it).
### VERDICT: ★ PASS → LB-1: LAND READY review/kit-q-raw-rv10 ba9c62c8

## HANDOVER (02/12 ~02:15Z; B-RV-10 ROLLS at ctx ~42 %, START ~4 %, roll at 44 %; depth 7) — for B-RV-11 (Foreman B ROOT 5 session_01N1tNP6sPj2Jv9G79ieQpWh opens it)
DONE ★ PASS (LAND READY): kit-hint-winloss-rv10 35e4b839 (R2, landed lb1-29) · kit-face-tests-fix-2-rv10 37682acc (R5, landed lb1-30) · kit-q-raw-rv10 ba9c62c8 (R7, on LIVE 7b45d484, sent to Foreman B for LB-1).
FAIL out (re-review only the asked scope):
1. K-FLIP-MOVE r6 05ca16ff → keeper B-KIT-ROWS-16 session_01N1tNP31U34WkqFXVUmxXwL (r7) — REVIEW 6: q72 Việc nhờ backs lose the Bại row in 4/12 lives. On r7: run the new row (every rolled back has Thành + Bại) + q72 × 6 seeds Fold+iPad with my probe (scratch q72dom.js idea: UI-tour lib openPage(seed) + seed.rich + q72Offer → click .kscn until .opts.khand → tap card → dump .khplate .kr classes) + kit-flip-move + kit-flip-fit + kit-hand-hidden. Everything else of r6 already PASS (REVIEW 6 table). Owner card rule checks done there (3:4, full-picture front, back no picture, grow-to-centre flip, q72 a hand). TOP of B queue (owner order OD 01/12 ~22:00Z). Restack: assemble.py union (LIVE list + jktalk.js after jkstage.js); KIT.md keep LIVE's K-FACE-SETTLE sub-line under r6's «CARD FACE + FLIP» line.
2. coop relive r2 b97c1b3e → B-COOP-THING-7 session_01N1tNP31n8gpiijsCJtRArv (r3) — REVIEW 3: 1/10 page errors after G10 rebirth (rkName S.rank undefined). On r3: thin-g ×10 both swaps 0 page errors / 0 stalls / G3 0 + the owed gates: coop-week-wait ×4, presence ×2, coop-e2e (+ author's 142/144 night hand-off), one-core, scene-owner-scan page part ALONE (timed out under load). Keeper 14 OK already given for its kitScene change. r2 conflicts with flip-move in jkitsel.js (different functions, keep both) + assemble.py.
QUEUE (as RV READY arrives): plaque-kem-u3 89cd5c7f (B-KIT-PK-2, qc B-QC-3) → boot-life-family-2 4bb31d2d (supersedes census f4335e27 + 95-next-dead tray gate) → kit-spk-face 3f40775a (B-KIT-D-3, qc B-QC-3) → ui-tour-hands 74f365d1 (B-KIT-D-3, test-only, light review) → ring-all.
SETUP: worktrees /home/user/wt/{rv10 (face-tests), rv10b (q-raw), rv10c (coop), fm (flip-move rv10 merge 3a98f436, has ui-tour-states untracked), live, ho}. Local serve: `python3 -m http.server <port> --bind 127.0.0.1` from a built worktree (the container restarted once and killed servers + bg jobs — start the server inside the same bg command). Coop Worker: `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1`.
LESSONS (add to B-RV-9's): (f) kit-q-raw needs the ROOT index.html (window.__ctmBuilt), not dev/index.html; (g) kit-std-scan X08 «Dạo này» fails on ANY local build (LIVE built locally too) — compare with a locally built LIVE, never with the committed one; (h) UI-tour cap.js q72 stops on the dialogue scene — use ui-tour-hands (74f365d1) sections hand-q72/hand-event/hand-odds once landed, or a probe; (i) the owner card rule (OD 01/12 ~22:00Z) must be checked on every hand unit before PASS, with before/after Fold+iPad shots on the CDN (img/_review/<topic>/; wipe with the verdict: python3 dev/site/cdn_sync.py --wipe-review b-rv10-flip after flip-move lands).
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
ADDENDUM (after roll): RV READY already received — review/kit-spk-face 3f40775a (B-KIT-D-3; keeper 14 OK; B-QC-3 PASS on 0e38ac31; known textual conflict with flip-move r6 in jkstage kitFigLate line + KIT.md: keep r6's success callback + spk-face failure callback). Flip-move r7: root of REVIEW 6 fixed on review/kit-flip-move-r7-wip 7a78904d (keeper 16: hint-mode q72 cards — est ≥95 «nhưng» price / empty «hỏng:» for prince asker; + §101.10b q72 asker head cover) — KIT READY comes from keeper B-KIT-ROWS-17 session_01N1tNP2okLYQDipwQ28fxmL.
