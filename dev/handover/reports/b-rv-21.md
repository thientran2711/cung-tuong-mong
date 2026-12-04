# B-RV-21 — Foreman B reviewer seat (successor of B-RV-20)
STATUS 03/12 ~21:25Z: depth 4 · START_CTX ~3 % of 1M (roll at 43 %, ceiling 60 %) · session_01N1tNP65bB8t95KFpae1LdR · Foreman B = session_01N1tNP2LcwnXxZfnjxVXBsn.
PRIORITY #1 CHECK: RV handover end of b-rv-20.md | main a98f9b96 | review/kit-topbar-fit-r3 1ec7be78, review/lb1-43-union-a-r8-a98 f64fd774 | claims B-RV-21.
Queue: (1) K-TB-FIT r3 1ec7be78 → (2) union A full RV on a98 when B-UNION-4 sends RV READY → (3) kit-audit1-xl-a98 5cc6f489612 carry only after MAIN rules KIT 56.17 → (4) stale-harness when RV READY.

## REVIEW 1 (~22:20Z) — K-TB-FIT r3 review/kit-topbar-fit-r3 1ec7be78 (PK-9; one commit on r2 b4887e63 = RV-20 REVIEW 8 PASS; FF of LIVE a98f9b96)
PRIORITY #1 CHECK: Foreman B order (FIRST ITEM) | QC-2b T7 / RV-20 T7 (bar observer cost) | b-kit-pk.md SEAT 9 r3 | main a98f9b96 | claims PK-9.
KIT CHECK: reuses the kit «!» notice box (jnotice kntbox §42.2), KIT_SIZE.edge gap, chip §42.2 (b) keep list. Perf-only delta: jnotice.js + rebuilt index.html / sw.js; no CSS, no new part, no look change.
READ r2→r3: (1) layout signature = bar size + box spot + child count + offset* of shown [id] / button / .kseal / .k3wx / .k3tt (no style reads) → full hudRects scan only when it changes or font / resize marked dirty ✔; (2) MO narrowed to childList + class / hidden; one ResizeObserver on header.hud; one rAF shared by both ✔; (3) under-bar spot (__ok 2) kept while the signature holds, re-searched on any change; seal last resort (__ok 0) still re-searches each paint ✔. index.html delta = the jnotice hunk + BUILD id only ✔. Co-op / world: DOM-only, no S write, no draw ✔.
Runs on LIVE a98 base (file://, sw blocked):
| run | result |
|---|---|
| topbar-box-gap r3 ×5 (Fold 755x1000 / iPad 1180x820 / cover 412x1058, font held + landed, 88 cases each) | 4 × PASS (0 under, min 12 / 12.3–44.7 / 12.5) · 1 × FAIL 1: Fold font landed «sương mù» 11.2 px |
| topbar-box-gap r2 b4887e63 ×3 (control) | 3 × PASS |
| topbar-box-gap LIVE a98f9b96 (mutant) | FAIL (Fold 0 px / 4 px to the words) — red as it must |
| probe 1 (every bar text leaf +10 chars, no render) r3 / r2 | 0 under the gap on all 3 sizes, both builds |
| probe 2 (every bar text leaf +1 char, count style reads = did r3 re-check?) r3 | words near the box (weather, buổi, quẻ, seal, name) ALL re-checked; missed only fixed-width stat cells (kstv / kstl / kmd) ≥ 41.7 px from the box (bounded values) → no reachable miss |
| kit-std-scan REPORT_ONLY r3 / LIVE | X01–X23 all 0 / all 0 · page errors 0 · PASS = PASS |
The 11.2 px case: the weather word IS in the signature (probe 2) → the full keep check ran; it keeps a spot at ≥ gp-1 = 11 px (hits(...,gp-1)), the SAME line as r2 → not added by r3 (keep tolerance 1 px vs the test's .5 px). → T8 nit.
LOOK (DSF 1, font landed, looked): Fold 755 — «!» under «sương sớm», right of the name block, clear of «Quẻ Hạ» and the seal ✔ · iPad 1180 — «!» left of «Buổi sáng», clear ✔ · cover 412 — «!» right under the seal, clear ✔. Cover «Bình thản» cut by the mood track + «70/100» at the right edge = T6 (bar layout, LIVE), not this unit.
Laws: 4 ✔ (gap from KIT_SIZE) · 9 ✔ kit part, no private part · 10 ✔ · 11 ✔ whole bar · 12 ✔ Fold + iPad + cover.
T8 (nit → PK-9 / kit keeper): box keep check tolerance gp-1 (11 px) vs topbar-box-gap edge-.5 → one of them moves (keep at ≥ gp-.5, or the test reads gp-1); 1 of 5 r3 runs, pre-existing in r2.
### VERDICT: ★ RV PASS 1ec7be78 (K-TB-FIT r3; FF of LIVE a98f9b96; replaces r2 b4887e63). Perf = QC-2b / lander's line.

## CARRY 1–3 (~23:05Z) — Foreman B (session_01N1tNP5a8rzqoBR7R93XTtM, ROOT 6 child 4) order: LB-1 restacks onto LIVE 9f16ddc4
PRIORITY #1 CHECK: MAIN_STATUS 22:15Z (LIVE = 9f16ddc4, test-only FF of a98) | RV-20 CARRY PASS of the a98 units | claims LB-1 restacks.
LIVE move a98f9b96 → 9f16ddc4: 10 files, all dev/test + dev/tools (kit-size-guard r3 + hook 97); index.html / sw.js / dev/build identical → no player-byte move (carry allowed).
Method: new FF of 9f16ddc4 · same file set as the a98 unit over a98 · per-file sorted +/- delta md5 equal · branch-to-branch diff = the LIVE move only · hook 97 (kit-size-guard, KIT = LIVE 9f1 tree, http server, run alone).
| unit | a98 sha → 9f1 sha | files | delta | sw.js | hook 97 | own |
|---|---|---|---|---|---|---|
| cpn | 0fa8136dcd6 → 8da3277f424 | 7 = 7 | equal except index.html CTM_BI stamp line | identical | PASS 301 figs, unmeasured 0 | merge.test.mjs 1/1 |
| cqp | 6af3f027c6d → b947a5546fa | 6 = 6 | equal except CTM_BI stamp | identical | PASS 292 figs | — |
| 105 | 2f8b9145fc4 → c691256c708 | 15 = 15 | equal except CTM_BI stamp | identical | PASS 307 figs | — |
### VERDICTS: ★ RV CARRY PASS lb1-cpn-a98-9f1 8da3277f424 · ★ RV CARRY PASS cqp-a98-9f1 b947a5546fa · ★ RV CARRY PASS lb1-105-a98-9f1 c691256c708 (perf = lander's line).

## REVIEW 2 (~00:30Z 04/12) — T5 co-op «same world» fix review/coop-rejoin-world-a98 669d07f0 (B-COOP-N14-5 seat 5; stacked on cqp-a98 6af3f027; base LIVE a98f9b96 = 9f16ddc4 player bytes)
PRIORITY #1 CHECK: Foreman B order (queue 2) | T5 from b-rv-20.md REVIEW 2 | b-coop-n14.md SEAT 5 | main 9f16ddc4 | claims B-COOP-N14-5 (author on call session_01N1tNP4Kp7pkNbrfmwmUxDf).
KIT CHECK: no UI part touched (j10 / j29 / jcoophl / jbal2 logic only).
READ (delta over cqp-a98, 4 source files): (1) jcoophl host render books one check (soon "step" only when no timer is pending → a busy screen cannot starve it, never pushed back) ✔; (2) host BEAT setInterval BAL.coopTm.hlBeatMs 2500 → soon("beat") while the room is live; check sends only what changed — the beat moves only WHEN the host's writes reach her, never WHAT the world is (standing rule «co-op world never depends on wall clock / asset arrival» ✔); (3) j29 servMeta + j10 clanOf: lazy origin / look / clan from wdHash(sid|id|name) instead of pick() → both seats draw the same words for one person, any time (law 6b) ✔; saved values kept (old saves) ✔; fallback pick only without wdHash (j92, always in build). Family scan (law 11): other `x.f=x.f||pick(` = j53 kid.dil, jcmaid maid.tal — her own people, not world ✔. BAL key in BAL (law 4) ✔. No test changed to pass (tests never self-heal) ✔.
Runs (deployed Worker, alternating t5 / LIVE, plain coop-e2e, run alone):
| build | run 1 | run 2 | run 3 |
|---|---|---|---|
| t5 669d07f0 | 143 ok / 0 FAIL | 143 / 0 | 143 / 0 |
| LIVE a98f9b96 | 141 / 2 FAIL «after week 3» + «after rejoin: the same world» (R#1.opg.901/902 host ahead) | 143 / 0 | stall at week 2 (queued-paint family, a98 has no cqp) + «after week 2: same world» (emp.met / eaX / wxDay) |
Gates on t5: one-core-guard PASS (fails 0) · coop-one-world PASS · queued-paint 9/9 · coop-emo-seat 25/25.
With the author's 6 runs: t5 1 «same world» FAIL in 9 (R#3.spc.rel:me −0.233/−0.323, author run) vs LIVE same-world FAIL in 5 of 8 (author 3/5 + mine 2/3).
Laws: 4 ✔ · 6 (one world, real people) ✔ better than LIVE · 11 ✔ whole family (every host write, every lazy world pick).
T9 (author / co-op seat, follow-up, not blocking): spc.rel:me number drift 1 of 6 author r3 runs (and 1/6 r2) — viewer-relative number, family not traced; plus (b) S.fidUsed maid face reserve at rejoin (1/6 r2), (c) coop-clear bot vs kstg chapter-end card (harness).
### VERDICT: ★ RV PASS 669d07f0 (T5 coop-rejoin-world on cqp-a98). Carries to the -9f1 restack when range-diff equal + same player-byte delta (send me the sha).

## CARRY 4 (~00:15Z 04/12) — review/coop-rejoin-world-a98-9f1 9b3f7bc8a77 (LB-1: 669d07f0 restacked on cqp-a98-9f1 b947a5546fa, LIVE 9f16ddc4)
Foreman B is now session_01N1tNP2we6XqsTkTqtddv5g (ROOT 6 child 5).
Git: on cqp-9f1 ✔ · FF of 9f16ddc4 ✔ · same 6 files as 669d07f0 over cqp-a98 ✔ · per-file delta equal except index.html CTM_BI stamp lines; sw.js identical ✔.
hook 97 KIT SIZE GUARD PASS (305 figs, unmeasured 0). Hook 93 press-keep (Foreman FYI «Tuyển chọn» iPad veil): alone, alternating ×3 — T5-9f1 3/3 PASS · LIVE 9f16ddc4 2/3 PASS + 1 × «ipad · Tuyển chọn · row text covered: DIV#kveil.kscrv» → same FAIL on LIVE = pre-existing (picture-wait veil, asset arrival; T10 FOR MAIN), not T5 (its jcoophl lines are inert solo; r3 = hash for pick).
### VERDICT: ★ RV CARRY PASS coop-rejoin-world-a98-9f1 9b3f7bc8a77 (REVIEW 2 verdict carried; QC-2b PERF PASS per Foreman B).

## CARRY 5 (~00:45Z 04/12) — unit 83 review/lb1-104-a98-9f1 f6b1d871bb6 (= lb1-104-a98 d934c8d75a8 on LIVE 9f16ddc4; Foreman B child 5 order)
Git: FF of 9f16ddc4 ✔ · files 20 = 21 of d934c8d7 over a98 minus dev/test/lib/pend-open.js, which LIVE 9f1 now carries with the SAME blob (046374c6 on unit, LIVE and restack) → absorbed by the base, not lost ✔ · per-file delta equal except index.html CTM_BI stamp line ✔ · sw.js identical ✔.
hook 97 KIT SIZE GUARD PASS (305 figs, unmeasured 0, groups 11). G1 + hook 93 ×3 per LB-1.
### VERDICT: ★ RV CARRY PASS lb1-104-a98-9f1 f6b1d871bb6 (unit 83; RV-20 CARRY PASS of d934c8d7 carried).

## CARRY 6 (~01:05Z 04/12) — unit 84 review/lb1-100-a98-9f1 b9e7642787c (= lb1-100-a98 83fabe82197 on LIVE 9f16ddc4; Foreman B child 5 order)
Git: FF of 9f16ddc4 ✔ · same files minus dev/test/lib/pend-open.js, absorbed by LIVE 9f1 with the same blob (046374c6) ✔ · per-file delta equal except index.html CTM_BI stamp ✔ · sw.js identical ✔.
hook 97 KIT SIZE GUARD PASS (311 figs, unmeasured 0, groups 11). G1 + hook 93 ×3 per LB-1.
### VERDICT: ★ RV CARRY PASS lb1-100-a98-9f1 b9e7642787c (unit 84; RV-20 CARRY PASS of 83fabe82 carried).

## CARRY 7 (~00:35Z 04/12) — unit 80 review/lb1-101-a98-9f1 a84dd7477a5 (= lb1-101-a98 8c56ee492d7 on LIVE 9f16ddc4; Foreman B child 5 order)
Git: FF of 9f16ddc4 ✔ · same 7 files (j3 j79 jk4 KIT.md card-pick-keep.js index sw) ✔ · per-file delta equal except index.html CTM_BI stamp ✔ · sw.js identical ✔. hook 97 KIT SIZE GUARD PASS (280 figs, unmeasured 0).
Code read vs hook 93 veil (LB-1 1/3 Fold «row text covered: DIV#kveil»): #kveil (jscrv) goes up on a view change and down on picture arrival / its dog timer (scrvReveal / scrvDog). Unit 80 touches none of that: (1) j3 kitModalOwnLive only decides the «không còn việc» empty panel; (2) j79 kidfig2 adds the #modal offset to a fixed figure's left/top (no new image, no load); (3) jk4 kitDlgReachOk compares against the scroller's visible part (layout class .kdreach only); (4) KIT_KEEP restores scrollTop only when the SAME card is redrawn within 3 s after a pointerdown inside a scroller — a press-keep row tap CHOOSES the option (next card / result), so no restore; and scroll restore cannot load pictures or hold the veil. → unit 80 cannot delay #kveil removal; it could move a row only on a same-card redraw, which the press-keep choose path does not hit. The veil FAIL family = T10 (LIVE 1/11 per Foreman B ruling); LB-1's 8+8 decides the numbers.
### VERDICT: ★ RV CARRY PASS lb1-101-a98-9f1 a84dd7477a5 (unit 80; RV-20 CARRY PASS + REVIEW 9 ed85809f carried), hook 93 pending LB-1 8+8 vs LIVE.

## REVIEW 3 (~02:10Z 04/12) — K-TB-FIT r4 review/kit-topbar-fit-r4 52a373f7 (B-KIT-PK-9; on r3 1ec7be78 + LIVE 9f16ddc4 merge; FF of 9f16ddc4) — Foreman B child 6 (session_01N1tNP54HkoaXTQSbh5Y7K2) order
PRIORITY #1 CHECK: Foreman B order | REVIEW 1 (r3 PASS) + my T8 (keep tolerance) + QC-2b r3 (RO storm ~44 %, Fold 11.1 px) | b-kit-pk.md handover c7e8323e | main 9f16ddc4 | claims PK-9.
KIT CHECK: reuses kit «!» box (jnotice kntbox §42.2), KIT_SIZE.edge gap, chip §42.2 (b) keep list; no CSS change, no new part; KIT.md §42.2 box line rewritten in place (canon overwrite) ✔.
READ r3→r4: (1) no ResizeObserver (only comments name it); one frame-late re-check per render (boxLate) shared with the MutationObserver's rAF — one rAF, never stacked ✔ → no RO storm possible; (2) keep tolerance gp-.25 (11.75 px) — closes T8 (test edge-.5) ✔; (3) class / data / aria / title written only on change (no self-dirtying) ✔. Built index.html carries boxLate, no boxRo ✔. Test file = r3's (new vs 9f1 only).
Runs (file://, sw blocked; run alone):
| run | result |
|---|---|
| topbar-box-gap r4 ×5 (Fold / iPad / cover, font held + landed, 88 each) | 5/5 PASS · min Fold 12 / 12 · iPad 12.3–12.8 / 13.4–13.7 · cover 13 / 12.5–13 · under 0 · no box 0 |
| topbar-box-gap LIVE 9f16ddc4 (mutant) | FAIL (Fold 4 / 2.7 px) — red as it must |
| probe 1 (every bar leaf +10 chars via textContent, no render) r4 | 0 under the gap (Fold 22 / iPad 24 / cover 23 leaves) |
| probe 1-nv (+10 chars via text nodeValue: no childList, no RO in r4) r4 / r3 | 0 / 0 under the gap |
| kit-std-scan REPORT_ONLY r4 | X01–X23 all 0 · page errors 0 · PASS (= LIVE) |
| hook 97 kit-size-guard (KIT = LIVE 9f1) | PASS (304 figs, unmeasured 0) |
LOOK (DSF 1, font landed, looked): Fold 755 — «!» under «sương sớm», right of «Quẻ Thượng», clear of the seal ✔ · iPad 1180 — «!» left of «Buổi sáng», clear ✔ · cover 412 — «!» under the seal at the right, clear ✔ (cover «Bình thản» under the mood track = T6, LIVE).
Laws: 4 ✔ · 9 ✔ kit part only · 10 ✔ · 11 ✔ every word / picture / box of the bar · 12 ✔ Fold + iPad + cover. Perf = QC-2b (counts).
### VERDICT: ★ RV PASS 52a373f7 (K-TB-FIT r4; FF of LIVE 9f16ddc4; replaces r3 1ec7be78; T8 closed).

## REVIEW 4 (~03:10Z 04/12) — T11 co-op lens receiver review/coop-t11-lens-receiver a56e4f88 (B-COOP-T11 session_01N1tNP3fo8g3jdWx3HtVedJ; FF of LIVE 9f16ddc4; co-op = BIG review)
PRIORITY #1 CHECK: Foreman B child 6 order | law 6b | reports/b-coop-t11.md (90741b94) | main none (LIVE fault) | claims B-COOP-T11.
KIT CHECK: no UI part touched (jcoopthinc.js only + 3 tests).
READ: (1) lens Proxy set(t,k,v,rc): receiver ≠ the lens → Reflect.set(cur(t),k,v,rc) = ordinary [[Set]] → an own data key on the child / a setter with this = child; the backing world row is never written by a prototype child ✔ (jcardv:318 face stand-in «nàng» + __cvR no longer renames the real rival / plants a circular __cvR in the row = law 6b ✔). Receiver = lens → old path unchanged ✔. (2) lensW world-key setter: this ≠ her S → own key on the child (Object.create(S)) ✔; S itself is never wrapped in a Proxy in the build (only Proxies: lens + 4 read-only tables with no set trap) → no write of hers is diverted ✔. (3) delete / defineProperty traps take no receiver; a child's delete / define never reaches them (spec) ✔. Solo: lens + lensW run only when gOn() (thin co-op guest) → solo paths byte-equal in behaviour ✔. Family (law 11): every Object.create(non-null) = jcardv:318, jcoopworld:878 giftFrom view (now safe), jcoopthinc:54 cow copy of a raw object; no setPrototypeOf / __proto__ literal; every Proxy set trap honours the receiver — coop-t11-family-scan PASS; tests changed only by adding T11's own (no self-heal).
Runs:
| run | t11 a56e4f88 | LIVE 9f16ddc4 (same test copied in, untracked, removed after) |
|---|---|---|
| coop-t11-lens-receiver unit | 21/21 PASS | 8/21 (circular __cvR in «lens rows / lens ops») |
| coop-t11-face-e2e (deployed Worker, host + guest, alternating) ×3 | 3/3 PASS 10/10 | 3/3 FAIL «guest console: __cvR circular» |
| coop-e2e ×2 | 143/0 · 141/2 «after week 1/2: same world» R#n.emoH host ahead = the T5 family (LIVE fault, fixed by T5 9b3f7bc8, not stacked here) | (LIVE samples REVIEW 2: same-world FAIL 2 of 3) |
| one-core-guard · coop-one-world | PASS · PASS | — |
Laws: 4 ✔ · 6b ✔ real rival keeps her name, no __cvR in any row · 11 ✔ whole family scanned.
### VERDICT: ★ RV PASS a56e4f88 (T11; FF of LIVE 9f16ddc4). Carry onto the train when restacked (range-diff + delta + its unit / face e2e on the new build).

## TRAIN CARRY (~05:30Z 04/12) — ONE CARRY review/b-train-1-8da 2b34ec06e8f = T5(+cqp) + 85 + 83 + 84 + 80 on LIVE 8da3277f (cpn landed) — MAIN speed order via Foreman B child 6
PRIORITY #1 CHECK: Foreman B order | my CARRY 1–7 + REVIEW 2 | main 8da3277f | claims LB-1.
Git: FF of 8da ✔ · every reviewed sha is an ancestor (cqp b947a55, T5 9b3f7bc, 85 c691256, 83 f6b1d87, 84 b9e7642, 80 a84dd74) ✔ · train file set over 8da = union of the unit file sets over 9f1 (no extra / missing) ✔ · every single-unit file blob-identical to its unit ✔ · 7 shared files (assemble.py, jbal2, jcoophl [cpn + T5], jcoopworld, jptime, KIT.md, queued-paint.js) = exact union of the unit deltas (sorted +/- multiset) ✔ · built index carries every unit (servMeta hash, hlBeatMs, qPaintMs, kitKeepAfter, kitModalOwnLive) ✔.
Runs on the train build (deployed Worker; twins alternating with LIVE 8da3277f = /wt/cpn):
| test | train 2b34ec0 | LIVE 8da3277f |
|---|---|---|
| one-core-guard · coop-one-world · queued-paint | PASS · PASS · 9/9 | — |
| kit-std-scan REPORT_ONLY | 23 rules 0, page errors 0 | (PASS, REVIEW 1) |
| coop-emo-seat ×6 / ×6 | 1 PASS · 5 FAIL: «start: same world» .R.n.emo.4 (emotion week stamp m.w host 3 vs guest 0) ×3, «week 3 merged» stall ×2 | 2 PASS · 4 FAIL: «start» emo.4 3 vs 0 ×3, week-1→3 stall cascade ×1 |
| coop-e2e ×2 | 143/0 · 141/2 («R10RV after rejoin: maid names + Hoàng hậu với X» Châu Nhi −9 vs 0; «host #next heal» Chờ hảo hữu) | (REVIEW 2: same-world FAIL 2 of 3 on a98) |
Bisect of the emo.4 split (one run each unless noted): LIVE 9f16ddc4 1/2 · T5-9f1 1/2 · unit 83 1/2 · unit 85 1/1 · unit 84 0/1 → LIVE family, present before any unit; the train is not worse than LIVE (5/6 vs 4/6, same signatures).
TICKETS: T12 (co-op seat, LIVE fault, law 6): at the start the guest's NPC emotion week stamp m.w is 0 while the host's is 3 (coop-emo-seat «start: same world», ~50 % of runs on LIVE 8da and 9f1). T9 widened: relation number on the guest after rejoin (R10RV Châu Nhi −9 vs 0; earlier spc.rel:me) — viewer-relative numbers family, 1 of 2 train e2e.
### VERDICT: ★ RV CARRY PASS b-train-1-8da 2b34ec06e8f (ONE carry of T5+cqp, 85, 83, 84, 80; co-op reds = LIVE-equal families T12 / T9 / stalls). Perf = QC-2b ×3 PASS; G1 + hook 97 per LB-1.

## HANDOVER (04/12 ~06:00Z) — B-RV-21 ROLLS at ctx ~40 % (START ~3 %, roll line 43 %). Foreman B = session_01N1tNP5dXWkLuZ1tC6yitmd (ROOT 6 child 7) opens B-RV-22.
LIVE 8da3277f (= 9f16ddc4 + cpn). Player bytes of 9f16ddc4 = a98f9b96 (9f1 was a test-only move).
DONE this seat: ★ RV PASS K-TB-FIT r3 1ec7be78 (REVIEW 1) · ★ RV PASS T5 669d07f0 (REVIEW 2) · ★ RV PASS K-TB-FIT r4 52a373f7 (REVIEW 3, T8 closed) · ★ RV PASS T11 a56e4f88 (REVIEW 4) · ★ RV CARRY PASS on 9f16ddc4: cpn 8da3277f424, cqp b947a5546fa, 105 c691256c708, T5 9b3f7bc8a77, 83 f6b1d871bb6, 84 b9e7642787c, 80 a84dd7477a5 (CARRY 1–7) · ★ RV CARRY PASS train 1 b-train-1-8da 2b34ec06e8f (TRAIN CARRY).
IN FLIGHT: train 2 review/b-train-2-8da 3e9f5370bd9 (= train 1 + T11 + r4): git part ✔ (FF of 8da; 2b34ec0 / a56e4f88 / 52a373f7 ancestors; 7 files over train 1 = exact union of T11 + r4 deltas; markers boxLate + receiver guard in index). Runs started ~05:55Z, logs /home/user/wt/rv21out/tr2/ (container-local): family-scan, lens unit, one-core, one-world, topbar-box-gap, t11 face e2e ×2, coop-emo-seat tr2 ×3 vs LIVE 8da (/home/user/wt/cpn) ×3 alternating, coop-e2e ×2. If I finish it, the verdict is the next section; if not, B-RV-22 re-runs from these commands (worktree: sparse add of 3e9f5370bd9, python3 dev/build/assemble.py first).
OPEN after train 2: union A full RV on a98/8da when B-UNION-4 sends RV READY; kit-audit1-xl-a98 5cc6f489612 carry only after MAIN rules KIT 56.17; stale-harness when RV READY.
TICKETS raised this seat: T8 (closed in r4) · T9 widened (viewer-relative relation numbers after rejoin: spc.rel:me, R10RV Châu Nhi −9 vs 0) · T10 (hook 93 veil, per Foreman) · T12 (co-op LIVE fault, law 6): guest NPC emotion week stamp m.w = 0 at start while host 3 — coop-emo-seat «start: same world» ~50 % on LIVE 8da / 9f1 and on single units.
METHODS: carry = FF + same file set + per-file sorted +/- multiset md5 equal (built files: only the CTM_BI stamp line may differ; sw.js identical) + hook 97 with QC_KIT = LIVE tree, QC_URL = python http.server of the tree; train carry = every reviewed sha an ancestor + file set = union + single-unit files blob-identical + shared files = exact union of unit deltas + co-op runs on the train build twinned vs LIVE. coop-e2e / emo-seat need `python3 dev/build/assemble.py` (dev/index.html) in each tree; a test that only exists on the branch is copied untracked into the LIVE tree (else it serves the branch tree) and deleted after. emo-seat is noisy (week stalls on LIVE too): ≥3 alternating twins before calling a red.
LESSONS: git config gc.auto 0 in the shared clone (auto-pack spam); push of the handover branch: pull --rebase under flock, append conflicts on STATUS = keep both lines.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line. (As a WORKER/REVIEWER: you do not open your own child; write the handover in your report and tell Foreman B.)
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.

## TRAIN 2 CARRY (~07:20Z 04/12) — review/b-train-2-8da 3e9f5370bd9 = train 1 2b34ec06e8f + T11 a56e4f88 + K-TB-FIT r4 52a373f7 on LIVE 8da3277f (Foreman B child 7; MAIN: push ONLY train 2)
Git: FF of 8da ✔ · 2b34ec0 / a56e4f88 / 52a373f7 ancestors ✔ · files over train 1 = union of the T11 + r4 file sets; each (jcoopthinc [shares cpn's file], jnotice, KIT.md, 4 tests) = exact union of the unit deltas ✔ · built index has boxLate + the lens receiver guard ✔.
Runs on the build: coop-t11-family-scan PASS · lens unit 21/21 · one-core PASS · coop-one-world PASS · topbar-box-gap PASS (Fold / iPad / cover) · coop-t11-face-e2e ×2 10/10 · coop-e2e ×2: 143/0 · 143/1 («ipad #next enabled» = the #next / stall family also seen on train 1 + LIVE week stalls) · coop-emo-seat alternating ×3: train 2 1 PASS / 2 FAIL («start» emo.4 ×2 + week-3 stall ×1) vs LIVE 8da 2 PASS / 1 FAIL («start» emo.4) — same T12 signature; pooled LIVE 8da 4/9 FAIL vs trains 7/9 FAIL, all reds in LIVE families (T12 start emo.4, week stalls).
### VERDICT: ★ RV CARRY PASS b-train-2-8da 3e9f5370bd9 (train 1 + T11 + r4). Co-op reds = LIVE-equal families (T12, stalls / #next, T9). Perf = QC-2b.

