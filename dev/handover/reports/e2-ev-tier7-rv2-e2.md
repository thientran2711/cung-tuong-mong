# RV-E2-35 — re-review of review/e2-ev-tier7 8c08a2ff (E2-EV-TIER7 r2, fixes RV-E2-29 FAIL) — VERDICT: PASS efa37923 · ★ LAND READY

reviewer RV-E2-35 session_01DgYSWmW1mhN2YUWxrQXBdm · opus · depth 5 · START_CTX ~3 % · for FOREMAN E2 c4 session_01DgYSWmsfFnnUoWuegL6jVz · not the author (authors session_01DgYSWma84mkNRwuwydMu3H, r2 session_01DgYSWnxx2rhMXZDcqU9vZF)
PRIORITY #1 CHECK: OD law 2 (27/11 ~00:46Z, 30/11 ~01:34Z/01:41Z: one flat set ≤3; merge only same-tier dupes; keep every FEATURE; a bạc road always has a matching-tier twin) + L2897 + MAIN 216 12:40Z event cards ≤3 | main: LIVE b8f2bd02 (moved past 265b8b62 while queued; merged on the CURRENT one) — j70.js PEND.j70start, jstory.js opts67/twin6, jroad.js rdHpTag/hpNo | review/*: review/e2-ev-tier7 8c08a2ff (author report dev/handover/reports/e2-ev-tier7.md incl. «r2 fix» + «FOR MAIN content ruling») | claims: RV-E2-29 FAIL (report e2-ev-tier7-rv-e2.md); KIT REQUEST pay-with switch (FOREMAN_B_STATUS ec9d8a95) still open.
KIT CHECK: reuses kitPick option plaques + oddsChip + the Bày mưu frame ✕ (dev/kit/KIT_CHECKLIST.md); no kit part added or changed. kit-std-scan REPORT_ONLY Fold 755x1000 + iPad 1180x820: branch X06 12 · X08 4 (all other rules 0) = LIVE b8f2bd02 X06 12 · X08 4 → identical, nothing new.
Size: BIG (rules / engine / old saves: jstory.js, j70.js, jroad.js, j96.js).
Merge: review/e2-ev-tier7 8c08a2ff onto LIVE b8f2bd02 → **review/e2-ev-tier7-rv2-e2 efa37923** (sources merged clean; index.html/sw.js rebuilt by build_site.sh; one CHANGE line). Parent 1 = b8f2bd02 → descendant of current origin/main.

## Item by item (runtime)
### 1. mg67 joins only the 17 hand-tiered pairs + true duplicates — never forced (RV-E2-29 item 1) — OK
- `node dev/test/mg67-gate.js`: **ALL PASS** (98 beats static, 98 runtime, 6 help-ask ways, 0 lost); `MUT=copy` → 29 FAIL (mutant caught).
- Independent check of the «only 25 beats can show 4+» fold (dev/tools/mg67-maxshow.py): I verified every alias it folds against the code — CHU_R = LMMR = `S.srv&&S.srv.risen`, MATQ = qOn, thdHocTwo(A) = `!!A.n2`, egKidBig = the son67/hienAge test, the KIDX / HOPDAN pairs are exact negations, need th ↔ S.thDead. Re-counting ways (not names) gives the same 25. Runtime over 4896 beats × default life: beats with >3 own ways = **4 on the branch** (ch_co_6, ch_co_8, ch_co_10, ch_benh_7 — all FOR MAIN) vs **19 on LIVE**.
- The 17 hand pairs, read in the road data (endings, result, costs, go): every pair is two ACTS (never act + non-act), same endings (or both endless in pt_*), never ✦ rare, never a help-ask way. tt_co_11 x1 (both Sủng petitions, mid/lose) · dtq_bien_7 x1 (both win/mid compromises) · dtq_binh_10 t1 (both pleas «thu gươm», same wx) · pt_hai/pt_su_5/6/7/9/11/pt_tang/pt_tang_5/pt_dang_7 c1–c2 (the open-answer stance of a 4-stance hồi; NHẸ silence · NẶNG rumour kept) · pt_tang_9 c1 (identical `go`: rdOan + traoxl + xaloi) · ch_co_5 x1 (both win/lose, Sức 4, same E) · ch_co_7 x1 (win/mid) · ch_co_11 x1 (win/lose, Sức 5) · ch_benh_6 x1 (mid/lose, free). Accepted as same-tier look-alikes (law 2, L2897).
- **Re-checked the RV-E2-29 cases — all reachable again:** ch_co_8 x1 shows 4 plaques incl. «Làm theo lệnh» (Fold + iPad shot); tm96c c6 unmerged (gate S2: ✦ «Giả chết, theo chàng rời cung» never joined); td_tha_6 t1, ch_co_6, ch_co_10, ch_benh_7, thd_hoc_10, dtq_bien_9, dtq_binh_10 «Nhờ {eun}» untouched.
- Each merged hồi = ONE flat set of 3 with real result pools (shots: tt_co_11 x1 3 plaques Sức 5 · Sủng 2 · không; ch_benh_6 x1 3 plaques with «Nhường {v}» as the merged VỪA). A.mg[beat] v:2 keeps the pick stable; the other variant stays real in another life.

### 2. Original ways returned, 0 help-asks lost (RV-E2-29 item 2) — OK
Own probe (scratch hp.js, every one of the 216 RDHP keys, Bạc 0 and Bạc 999, the real opts67 chain): branch **414 / 414 tagged ways shown keep rdHpTag, 0 missing**. On LIVE the same probe only finds 236 (the bạc-priced copies lose identity there — the pre-existing loss the author fixed with `src67`).

### 3. j70 «<act> ngay» tier from BAL Tốn + bạc ngay twin (RV-E2-29 item 3) — OK
- `node dev/test/j70-tier.js <LIVE index.html>`: **ALL PASS** (130 routes, 11 acts, old save 121 plots, C2 included); `MUT=all` → 17 FAIL.
- Own runtime probe (scratch, setter traps on S.bac/S.suc), Bạc 0, twin «… ngay, không đợi thời cơ, không dùng bạc»:
  | act | direct run | sent servant (errand lands via ptLand) | refused (pay-on-success) |
  |---|---|---|---|
  | Hạ độc | Bạc stays 0, Sức −10, one «Không dùng bạc» line | Bạc 0, Sức −10 at landing (mark carried) | – |
  | Hủy dung | Bạc 0, Sức −15 | Bạc 0, Sức −15 | – |
  | Rút thẻ bài | Bạc 0, Sức −20 | Bạc 0, Sức −20, line «ngươi bỏ sức thay 76 bạc (Sức -20)» | Kính sự phòng refuses → no Sức (rich: no Bạc) ✔ |
  The lent price never leaks (Bạc ends at 0 in every case); «Thuê người làm thay» at Bạc 0 stays unavailable (needs real bạc) ✔. Rich «ngay» spends Bạc as on LIVE.
- Shots (Fold + iPad, Bạc 0, Hạ độc card): Fold = «Hạ độc ngay» (NHẸ, Tốn Đức 10 · Bạc 20) + its twin (Tốn Đức 10 · Sức 10, Mong manh) + 2 routes + their twins; iPad (another ladder) = NHẸ route · VỪA route · NẶNG route + 2 twins. ✕ on the frame, inside the box, nothing cut.

### 4. The 8 beats left at 4 ways → FOR MAIN content ruling (not a FAIL) — confirmed genuine
I read each one in the road data: ch_co_8 x1 (obey / fake / betray / refuse — 4 endings mixes) · ch_co_6 x1 (confess / deflect / ask TH (needs th) / kneel — 4 different endings) · ch_co_10 x1 («Để cô mẫu tự đánh» and «Đứng về phía Càn Ninh cung» share mid/lose but the second sets the cn stance flag used later) · ch_benh_7 x1 (4 acts, 4 ending mixes, two bạc) · thd_hoc_10 x1 (her own son's road — core feature) · dtq_bien_9 t1 (help-ask way, law 6b) · td_tha_6 t1 (hate / mercy flags + help-ask; 4 only when {foe} exists) · tm96c c6 (✦ rare ending c_tron). None is a lazy leave-out. The 4-way set breaks no other law: each plaque has Tốn + odds word (law 3/7), kit plaques fit on Fold (ch_co_8 shot: 4 plaques, nothing cut) and iPad. They stay a **law-2 ruling for MAIN / sếp** (author's options (a) allow 4 at climaxes / (b) per-beat rewrite).

### 5. Laws, kit, old saves, perf
- Law 3: every shown plaque carries Tốn + odds word; results unchanged (res67). Law 4: BAL.mg67.max, BAL.j70c.tier (pts/cut/bac) — no typed number. Law 7: odds words only (Mong manh / Khó lường / Tùy duyên / Có cơ …), no %. Law 1: NPC twinNpc / pickRoute70 untouched (j70-tier B/D PASS). Law 9: kit only (scan = LIVE).
- Old saves (own probe: life saved on LIVE b8f2bd02 with the story card open on tt_co_11 x1, pt_dang_7 c2 (+ a pledge on the bạc way), ch_benh_6 x1, pt_su_9 c1 → loaded on the branch): 0 errors, cards re-read with 3 plaques, tapping the last plaque runs exactly that way (log matches). The LIVE pledge on pt_dang_7 «Mời {v} góp…» is DROPPED on load when the merged pick is the non-bạc variant (author's chosen remap/drop, RV-E2-29 allowed «map … or drop») — no penalty, nothing lost from her purse. kyngo-oldsave not re-run (no change there).

## Tests (merged tree efa37923 vs LIVE b8f2bd02, this box)
| test | branch | LIVE |
|---|---|---|
| mg67-gate / MUT=copy | ALL PASS (98 static, 98 runtime, 0 lost) / 29 FAIL | – |
| j70-tier (old save = LIVE) / MUT=all | ALL PASS (130 routes, 11 acts, 121 old plots) / 17 FAIL | – |
| bac-twin-scan | ALL PASS | – |
| rdc-play | ALL PASS (59) | – |
| road-end | 51/51 | – |
| hadoc-loop | ALL PASS | – |
| ag-paywin | 3 FAIL (#2 Xin Hoàng hậu giáng, #3 Mua chuộc cung nữ, #5 Mua người trong cung nàng) | **same 3 FAIL** → pre-existing, author's claim verified |
| kit-std-scan REPORT_ONLY Fold + iPad | X06 12 · X08 4 | X06 12 · X08 4 (same) |
| own probes (scratch) | help-ask 414/414 · twin engine table above · old-save cards · runtime >3 beats 4 (FOR MAIN) | help-ask 236 · >3 beats 19 |
| quickcheck.sh --runs 5 (full: core gates, old save, perf alternating new/live) | CORE GATES PASS (hooks 18) · open 0 errors · old save ok · perf FAIL only on longTaskMaxMs 3398 vs live 1981 (per run new 2340,3398,3401,5577,2136 · live 3710,1981,3072,1835,1764 — LIVE itself hit 3710) | – |
| quickcheck.js perf --runs 7 (rerun, alternating) | **QUICKCHECK PASS** · old save ok · medians new/live: render 262/263 · tab 578/507 · buổi 1953/2248 · tasks>200 37/38 · longTaskMax 2494/2840 (per run new 3347,2931,1907,1681,2056,3093,1587 · live 2245,1635,3021,2952,2470,2727,3643) ⇒ the run-1 gate was noise, no regression | – |
Shots looked at (scratch only, not in git, no CDN folder): rdc-ch_co_8-x-x1 fold/ipadAir, rdc-tt_co_11-x-x1 fold/ipadAir, rdc-ch_benh_6-x-x1 fold/ipadAir, rdc-j70-poison fold/ipadAir. Plaque pictures read «Đang thỉnh tranh…» (CDN blocked in this box) — pre-existing. (pt_su_7 c1 shot opened on its dialogue scene first, not used.)

## Notes for the author / Foreman (non-blocking, not FAIL)
N1. j70 card at Bạc 0 when «ngay» shares a tier with a route: the route is kept (payable), «ngay» is hidden, but its twin «…, không dùng bạc» still shows (iPad shot: NHẸ = route + ngay-twin). Honest (the act-now road stays reachable with Sức) and inside the twin «waits kit» state; when the kit pay-with switch lands, the keep rule must count the twin as «payable» so ngay and its twin fold together.
N2. Pre-existing on LIVE: «<act> ngay» shows Bạc 20 on its face but the act really takes econSchemePrice (e.g. 34 / 76); and the unpayable «ngay» plaque is not greyed at Bạc 0 (routes are). Not this branch.
N3. mg67 «best for her» ranks w (Được) but not `go` side effects (e.g. ch_co_7 «Tiến cử tướng trẻ» CHR_TH vs «Xin chia»): ties go to odds / Tốn / random. Acceptable under L2897; worth a look in the content ruling.

## VERDICT
**PASS efa37923 — ★ LAND READY** (review/e2-ev-tier7-rv2-e2; parent 1 = LIVE b8f2bd02, fast-forwardable). RV-E2-29 items 1–3 fixed and verified at runtime. The 8 four-way beats go to MAIN as a law-2 content ruling (section 4), not a FAIL. Notes N1–N3 non-blocking.
Shots: scratch only, deleted with the verdict; no CDN review folder used.
