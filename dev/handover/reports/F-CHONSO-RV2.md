# F-CHONSO-RV2 — independent BIG review of review/f-chonso-rv ef549e03 (save/slots, PLAY-STOPPER) — 29/11
PRIORITY #1 CHECK: OD 5 ('Chọn sổ') | main dev/build/j74.js (HM/SM, dropAll, showModal wrapper) | review/* review/f-chonso-rv ef549e03 (FF on LIVE fa41179e) | claims F-CHONSO-RV session_01UV1SziWt1XYfFSDFztEsED (fixer + first review).
KIT CHECK: reuses kitModal / kit ✕ (kitModalCloser → #mr «‹ Lui») / kpanel; logic only, no new part, no CSS. kit-std-scan (quickcheck gate) total 6 (baseline 28).
START_CTX ~10 % (estimate). Reviewer did not trust the fixer's report: own worktrees /home/user/wt/rv2-fix (ef549e03) + rv2-live (fa41179e), own site build, own probes.

## Verdict: PASS ef549e03 — LAND READY (alone, PLAYSTOP). Sha is a child of LIVE fa41179e (FF). Commit is NOT rebuilt (root index.html/sw.js) — the lander rebuilds as usual.

## Diff read (j74.js only + test + report)
- kpMark: every j74 title card (home, Chọn sổ, Sổ luân hồi, Thiết lập) gets m.__kpt (kitModal returns the Q item, so the mark rides the card).
- kpPurge in dropAll / showModal wrapper / #title-hidden observer removes ALL marked cards, not only the current HM/SM (closes the orphan hole: queue held aside by jdayq park/unpark and put back after the title closed).
- kpStale: #title hidden + title page DOM (.kpmenu/.kpt-mount/.kcl-body) on #modal → park parts, purge, hide, repaint game queue; also on a data-tgo tap with #title hidden (✕ never dead).
- False-purge scan (law 11): .kpmenu only j74 home (+ jcooplobby addBtn into the home menu); .kpt-mount only j74; .kcl-body only jcloud LM, which opens only when #title is up (open(): if(T.hidden)return); data-tgo only j74. Co-op lobby (cls kcoop) matches none of them → untouched; its «both» handover (drop then T.hidden) unaffected. No in-game dialog can match → no false purge.
- Click handler: with #title hidden it now returns early for every tap; before, it only acted on .kptitle modals with data-tgo (j74 only) → no other module affected.

## Tests (Fold 755x1000 + iPad 1180x820, real hit-tested touchscreen taps)
| check | LIVE fa41179e | fixed ef549e03 |
|---|---|---|
| dev/test/chonso-stale.js (fixer's test) | 26/38 — 12 FAIL (4 pages held-aside ×2 devices, raw stale Chọn sổ ×2, its ✕ dead after 3 real taps ×2) = MUTATE ok | 28/28 |
| RV2 probe flows (scratch): Sổ luân hồi open/✕, Thiết lập open, Sổ mây «Nối sổ» open + stays 1.2 s (no false purge) + ✕ back, Cùng hảo hữu → Chọn sổ co-op tab → ✕ home → ✕ game, Kiếp mới on an empty sổ → title gone, no title card left | 22/22 | 22/22, kpStale fired 0 times in normal flows |
| title-stale-sel.js (title hooks) | flaky 1 FAIL/run (kveil cover / replay / menu hidden — seen on LIVE 3/3 runs) | same flake, 1–2 FAIL/run, 0 on one run; __kpStaleN=0 → not the fix |
| Tiếp tục kiếp này (j6 data-load) + save while Chọn sổ up holds no title card | ok | ok |
| quickcheck: build same, coregates (one core PASS, webkit boot PASS, coop-one-world PASS, dialog-fixed all pass, mk-layer 0 bad, dead-card 0, kit-std 6/28) | — | PASS (gates listed all pass); noise-hygiene gate ran past the 25-min box budget (killed, not a fault signal) |
| quickcheck.js vs LIVE: «QUICKCHECK PASS · open 2238 ms · old save ok (Viên Cầm Thư loads + plays a buổi, 0 errors) · perf median new/live render 258/279, tab 562/493, buổi 2413/1981 ms, tasks>200 47/37 (day lives, noisy box)» | — | PASS |
| page errors | 0 | 0 |
Shots: none needed beyond the fixer's (logic only, no visual change); scratch only, nothing in git.

## Save risk
None: title cards never serialised (j3 isMenuCard); __kpt is a runtime flag on the Q item only; load path unchanged; old LIVE save loads and plays.

## Laws touched
4 one core — no numbers ✓ · 9 kit only ✓ · 11 whole family (home/Chọn sổ/Sổ luân hồi/Thiết lập + Sổ mây) + false-purge scan ✓ · 12 two devices ✓ · 13 prio-1 ✓ · 18 freeze: play-stopper, lands alone ✓.

## Notes (not blocking)
- title-stale-sel.js Fold is flaky on LIVE too (kveil / replay timing) — test owner.
- chonso-cloud.js flaky on LIVE (fixer's note) — not re-run here.
- quickcheck noise-hygiene gate exceeds the stated 1–3 min budget on this box (>15 min).
