# E-KPANEL-FIX review — E-KPANEL-RV (BIG, PLAY-STOPPER, kit; for KK83)

**10:05Z NOTE: review/e-kpanel-fix-rv is REFERENCE ONLY, NOT a land sha.** The landing sha is RV-197c's decider review/e-kpanel-fix-rv197c 9ecf9ab0 (MAIN 199 08:05Z / Foreman E 09:48Z). r2 below = an independent PASS of the E part (2ded3da5) on LIVE fa41179e. Dump replays on 9ecf9ab0 (normal motion, place ring closed): E-FS2b ipad-2 Daihan (kipdlg) 1180x820 3/3 · E-S4F nohit-1795941313427 (kipdlg, iPad Pro) 1366x1024 3/3 · E-S5F y5t52 (khdlg) 1180x820 2/2 · E-FS4 speed-6 daiphong 1180x820 4/4 options reachable; KIT_REACH 0, 0 page errors in all 4. A save reload rebuilds the dialog healthy, so these replays show no harm on those exact saves; they do not reproduce the stuck state.

## r2 (29/11 09:55Z) — VERDICT: **PASS** · review/e-kpanel-fix-rv = merge 74d695a1 (+ this file), FF of LIVE fa41179e
PRIORITY #1 CHECK: as r1 (no other option-reach guard on main / review/*; review/kpanel-rv197c not on origin, so no competing sha). KK83's 2 conditions (MAIN 199 07:29Z / 07:48Z) are checked below.
KIT CHECK: reuses kpanel, the 32.5 fit family (#mb as the one scroller), KIT.md §32.5d in place; no new frame / chip / card.

Reviewed: review/e-kpanel-fix **2ded3da5** (r1 head 2db012aa + dc677569 stable-geometry double check + 868bc3bd LIVE f27e47fe merge + 6d09417a KK83 skip + 2ded3da5 wait out a held / still-animating hand). LIVE moved f27e47fe → 593f041c → **fa41179e** during the review. I re-merged onto fa41179e myself: built-only conflicts (index.html + sw.js), `--theirs` + `bash dev/site/build_site.sh` (shell 2f74af38a353). The diff vs LIVE is the branch's 7 files only. All results below are on that merge (74d695a1) unless noted.

| check | result |
|---|---|
| r1 item 1 (false fire on a healthy kstage hand mid-deal) | **fixed**: fires only when the same option geometry stays unreachable on two looks ≥ 500 ms apart, and not while a finite animation runs on `.opts` (infinite idle sways ignored); `d.__kdr` reset on reach-ok and on each paint |
| KK83 (a) FF of LIVE + kstg-pick-recover Fold/iPad | FF of fa41179e ✓. kstg-pick-recover: Fold **PASS**; iPad **PASS** on a copy where any guard firing throws a page error («no page error» PASS → the guard never fired on the talk card). Its «a real tap chooses» step is flaky on this box on BOTH builds: iPad FAIL once on 74d695a1 under load, and **LIVE fa41179e FAIL** on the same step (iPad), LIVE 593f041c FAIL (Fold) → not this branch |
| KK83 (b) skip visibility:hidden + `.kstalk .opts.khand` | in `kitDlgReachOk` (6d09417a; + `.opts.khpre`, a hand held before its deal). The real bug states (`dlg kpsc kpanel`, no kstage / kstalk) are still covered: A3 / A3b reach 4/4 |
| `KPR_SAVE=<E-FS2 ipad-14 dump> node dev/test/kpanel-reach.js` 1180x820 + 755x1000 | **PASS** (A, A3, A3b, B1, B, B2, C; C = normal-motion kstage hand, CPU ×4, 0/3 loads fire at both sizes) |
| MUTATE (on 74d695a1's index.html) | m1 no jgift clear → FAIL A(1), B2(1) · m2 guard off → FAIL A(3) 0/4, A(3b) 0/4 · m3 single-look guard (r1 behaviour) → FAIL C 3/3 loads fired. All three bite |
| robot save replays, normal motion, 1180x820 (E-FS2 ipad-14 ×2, FS4-speed-5 Đại trai đàn, E-S5F ipad-1 y2t14 Lễ Phật đản + y3t23 Tết) | all load; KIT_REACH **0** in 5/5; no page errors. FS4 + Tết options are on screen inside the panel but under the place ring `kring-band` that my replay leaves open — **same on LIVE fa41179e** (harness artefact; kpanel-reach closes the ring for the same reason) |
| built files | build reproduces (only the `window.CTM_BI` build line differs); sw.js from the build |
| core gates (quickcheck.sh on 74d695a1) | G1 one-core ✓ · G2 rules ✓ · G3 kit-conform ✓ (MISSING 348, floats none) · G4: webkit-syntax / webkit-boot / odds-cap / coop-one-world / mk-layer / manifest-guard / npc-purpose / dialog-fixed / dead-card / button-crawl / look-dedupe ✓ · **93-press-keep FAIL** «Tuyển chọn · Cúi đầu chờ xét — row text covered: DIV#kveil.kscrv» = the same failure on LIVE c73c7c5d (r1 addendum, mine + the fixer's) → pre-existing, not this branch |
| quickcheck.js (open · old save · perf, --runs 3, vs LIVE fa41179e) | run 1 FAIL perf-only: worst long task median 5869 > 5000 ms (runs 2404 / 7673 / 4065; LIVE 2397 / 4006 / 3672; every other median equal or better). Retry (the landers' perf-only retry rule): **QUICKCHECK PASS** · open 2578 ms · old save ok · render 350/322 · tab 651/660 · buổi 2339/2494 · tasks>200 54/57 · worst task 2543/3976 |
| perf cost of the guard | 1.5 s watch = one element read while closed; while open, one rect pass over the options; a 600 ms re-look only while a dialog is failing or animating. Bounded |
| laws | 9 KIT FIRST ✓ (kit guard, KIT.md §32.5d) · 11 whole group ✓ (one guard for every kpanel dialog) · 12 both devices ✓ · 18 freeze ✓ (PLAY-STOPPER) |

Note for the lander: press-keep fails the same way on LIVE (kveil over «Tuyển chọn»), so treat it as pre-existing. Perf: a single worst-task outlier, PASS on the retry.
Shots and probes: scratch only, none in git, none on the CDN.

---
## r1 (kept as written)

PRIORITY #1 CHECK: git grep origin/main + review/* for kdreach / kitDlgReach / option-reach guards → none (only the 32.5 fit family kitDlgFit / kdscroll / kdper and dev/test/dlg-clip.js, which the fix sits next to and reuses). FOREMAN_E_STATUS 07:07Z–07:27Z: the fix + RV slot LC42; no second worker on it.
KIT CHECK: reuses kpanel (`#modal .dlg.kpanel`), the 32.5 fit family (kitDlgFit / kdscroll layout of #mb as the one scroller), KIT.md §32.5d written in place. kit-std-scan REPORT_ONLY on the LIVE-f27e47fe merge: FAIL 16 (2 rules: X06 bare ladder word, X08 ellipsis, all on the court tab, not dialogs — not touched by this diff; baseline compare owed next round).

Reviewed: review/e-kpanel-fix fix c3e2c383 + tests 4bd2fa2b + head **2db012aa** (idle-gate tweak). LIVE moved c73c7c5d → f27e47fe during review; trial merge onto f27e47fe = built-only conflicts (index.html + sw.js), rebuilt, re-tested (item 1 holds there too).

## r1 VERDICT: **FAIL** (one item, small fix; everything else is good) — fixed in r2

### 1. The guard fires on a HEALTHY ksz live-frame / kstage dialog (brief: «guard cannot fire on healthy dialogs (… ksz live frame …)»)
Repro (real robot state, not forced): replay the E-FS2 ipad-14 dump save (`dev/handover/robot/flight/E-FS2/E-FS2-ipad-14-nohit-Thatich-chuyen-ben-le-dump.json`, its `ls` into localStorage → `loadSlot(1)` + `deser` + render, tap the scene through) at 1180x820, **normal motion** (no reducedMotion). The first choice is the kstage hand «Hoàng thượng» (`dlg kpsc kpanel kstage khdlg kszf ksz3 kszlive`, 3 cards). Result:
- 4bd2fa2b: `KIT_REACH` 1 + `.kdreach` on the dialog in **3 of 11** loads; 2db012aa merged on LIVE f27e47fe: **2 of 6** loads. Also seen at 755x1000.
- Cause (captured by wrapping `kitDlgReachOk`): the hand **deals** its cards from off-screen — at the failing check every option sits at x 1210 / y 875 (1180x820; 796 / 1048 at 755x1000), `#mb` overflow visible, nothing scrolls → «unreachable» → the 2×rAF / 450 ms / 1.5 s watch samples mid-deal and fires. `.kdreach` then sticks until the next paint.
- Effect today: the screenshots fired vs clean are pixel-equal except the blinking header alert (kstage does not use the #mb flow the kdreach CSS changes), so no visible layout change found — but the guard's own contract (KIT §32.5d «a healthy dialog is never touched», `KIT_REACH` counts real faults for robot dumps) is broken: robot dumps will read false KIT_REACH hits on ~⅓ of kstage cards, and any healthy dialog that animates its options in (deal, krin roulette, kesRise) is exposed. The test does not see it because it runs `reducedMotion:'reduce'` (the deal is instant).
- **Fix (verified by me on a scratch copy of 4bd2fa2b's index.html):** fire only when the unreachable state is STABLE — same option geometry on two checks ≥ 500 ms apart. In `kitDlgReach()` replace `if(kitDlgReachOk(d))return false;d.classList.add("kdreach")` with:
  ```js
  if(kitDlgReachOk(d)){d.__kdr=null;return false}
  const g=[...d.querySelectorAll("button.opt")].map(b=>{const q=b.getBoundingClientRect();return (q.left|0)+","+(q.top|0)}).join(";"),t=performance.now();
  if(!d.__kdr||d.__kdr.g!==g){d.__kdr={g,t};setTimeout(kitDlgReach,600);return false}
  if(t-d.__kdr.t<500)return false;d.classList.add("kdreach")
  ```
  (+ reset `d.__kdr=null` where the outer showModal wrapper clears `.kdreach`.) With it: E-FS2 save replay 6/6 loads, `kitDlgReachOk` false mid-deal 3× but the guard fired **0×**; `kpanel-reach.js` 1180x820 + 755x1000 still **PASS** (forced E-FS2 states (3)/(3b) still reached 4/4).
- **Test to add** (so it bites): a normal-motion case in `dev/test/kpanel-reach.js` — a kstage hand (deal) card at both sizes, `KIT_REACH` must stay 0 over ~3 s. MUTATE: the current 2db012aa guard should FAIL it at least sometimes; loop it ×5 or slow the deal (CPU throttle via CDP `Emulation.setCPUThrottlingRate 4`) to make it deterministic.

## What passed (on 4bd2fa2b unless said)
| check | result |
|---|---|
| diff minimal / freeze-appropriate | yes: jgift 1 line (+1 comment), jk4 one guard block + one style block, KIT.md §32.5d, test, PROGRESS. No other behaviour touched. Law 9 KIT FIRST ok (kit part, KIT.md in place); law 18 freeze ok (PLAY-STOPPER fix) |
| built files | `bash dev/site/build_site.sh` on 4bd2fa2b reproduces index.html (only `window.CTM_BI` build line differs) and sw.js byte-equal (shell 769994180b85). The sw.js PRE gain of `audio/MANIFEST.json`, `audio/VOICES.json` is the build script's own output (files are tracked on LIVE), not a hand edit |
| `node dev/test/kpanel-reach.js` 1180x820 + 755x1000 | **PASS** 34/34 (4bd2fa2b) |
| MUTATE (1) drop the jgift clear | FAIL 2 (A (1), B2 (1) card carries kgiftdlg) — bites |
| MUTATE (2) guard never fires | FAIL 2 (A (3) 0/4, A (3b) 0/4) — bites |
| healthy kdscroll world cards (wc-thb-001/2/3) mid entry-animation (krinP / krinL / kes-in rise) at 755x1000 | guard check ok at every sample 16–600 ms. At 1180x820 krinP (a portrait-only animation) fails at 16/33 ms — not reachable in play (land → krinL), note only |
| E-FS2 ipad-14 + FS4-speed-5 saves on LIVE vs branch | both load, first choice = kstage hand, options reachable on both builds; the guard does not change the picture (pixel-equal); only item 1 |
| perf | watch = one `getElementById` + `hidden` read every 1.5 s when closed; when open one rect pass over the options (getComputedStyle only for an option already out of view). Negligible. quickcheck perf: run started on 4bd2fa2b, stopped by me once item 1 was confirmed (rerun on the fixed sha) |
| quickcheck / core gates | **not completed** this round (stopped in G4 button-crawl, no FAIL reported before it) — owed on the fixed sha |

## Next round (RV checklist)
1. Item 1 fixed + its normal-motion test; MUTATE (old guard) bites.
2. FF of current LIVE (f27e47fe or newer): built-only conflicts → `git checkout --theirs index.html sw.js` + `bash dev/site/build_site.sh` (did it: clean).
3. kpanel-reach 1180x820 + 755x1000, E-FS2 save replay ×6 normal motion `KIT_REACH` 0, quickcheck --runs 3 + core gates, kit-std-scan vs LIVE baseline.

Reviewer probes (scratch, not in git): animation probe (`kitDlgReachOk` sampled 16–600 ms into krinP / krinL / kes-in on wc-thb cards) and save replay (dump `ls` → loadSlot → tap through → wrap `kitDlgReachOk` to log failing geometry). Shots: scratch only, none in git, none on the CDN.

## Addendum 07:55Z — G3 kit-conform + G4 93-press-keep on 2db012aa alone (Foreman E ask), LIVE c73c7c5d side by side, same scripts, 755x1000
| gate | 2db012aa | LIVE c73c7c5d |
|---|---|---|
| G3 kit-conform | run 1 FAIL (floats: kveil; MISSING 334), reruns 2/2 **PASS** (MISSING 340 / 337, floats none) | PASS ×2 (MISSING 343 / 339) |
| G4 93-press-keep | FAIL fold «Tuyển chọn · Cúi đầu chờ xét» row text covered by DIV#kveil.kscrv | **same FAIL** (ipad, same row, same kveil) |

MISSING ≈ 334–343 on both builds is the normal count; G3 exits 0 with it, so it is not the failure. The first G3 failure was a kveil timing float, and the reruns pass. press-keep fails the same way on LIVE (the kveil cover on «Tuyển chọn»), so it is not this branch; the idle-write fix in 2db012aa holds. Neither gate blocks this branch. The only FAIL is item 1.
