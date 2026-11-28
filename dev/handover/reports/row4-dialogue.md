# Row 4 + 22 — side-line dialogue scenes (B WORKER ROWS 4+22) — HANDOVER (rolled at context line)

PRIORITY #1 CHECK: OWNER_DECISIONS / HANDOVER / PROGRESS grepped; origin/main + origin/review/* git-grepped; CLAIMS + FOREMAN_B_STATUS read. Reused: jdlgs engine + DLGS_DATA (jdlgsd_build.py), KIT §95 kitDialogue/kitScene, lib/dlgs-off.js guard. Row 22 (THIN P4/P6/P8) already LIVE — struck by MAIN, no work.

## STEP 0
| Item | State | Action |
|---|---|---|
| Row 22 THIN P4/P6/P8 roads | LIVE | none (struck) |
| Side-line / quest scenes (jdlgs, DLGS_DATA, BAL.dlgs) | on old branch | re-landed as review/sideline-dlg-4 on new LIVE |
| Main-road chapter scenes (609 units) | missing | helper B ROW4 ROAD-DIALOGUE (session_01N1tNP6X94bVbzA5TSJzzxJ) → review/road-dialogue, SSKs separately |

## Branch
review/sideline-dlg-4 @ be27aead348bda97bebfff793c6b20235d413641, merged on LIVE aecbc267. **LIVE is now 8a1a71de → successor must re-merge first.**

## What changed
- assemble.py: 'jdlgsd.js','jdlgs.js' right after 'jkitsel.js'.
- j71c.js compCard keeps `dlg:dlgsMk("j71:"+sd.id,…)` + LIVE rcpReg.
- jbal2.js: duplicate BAL.kdlg removed (one-core-guard), BAL.dlgs kept.
- jdlgs.js law-11 fix: after a scene ends, re-run jnolock's dead-screen judgement on the card that was hidden under the scene (kitDomDead → showModal).
- Tests: 84 conflicted + 117 auto-guarded with lib/dlgs-off ('off' card/scan tests, 'tap' play bots); EXEMPT rows added in dlgs-guard-scan.js; dead-card.js → 'off'; dlgs-play.js: stp/evc off, KIT_RING off, DQ.user=1, title veil case-free compare, `.kscn:not(.kring)`.

## Law-11 table (family fixes)
| Family | Before | After |
|---|---|---|
| Unguarded tests (dlgs-guard-scan) | 126 | 0 |
| BAL.kdlg set count | 2 | 1 |
| Card hidden under scene skipped by jnolock | dead-card FAIL 5 | DEAD-CARD PASS |
| dlgs-play "no scene resolved" (jdayq hold) | 655 FAIL | 0 |

## Gates on be27aead
| Gate | Result | Note |
|---|---|---|
| quickcheck perf/open/old save | PASS (render 251/280, buổi 1659/2748) | |
| core G4 96-noise-hygiene | FAIL | TEXT-HYGIENE FAIL 2 then PASS in the same gate (flaky); LIVE text-hygiene PASS; noise-day advisory. Successor: rerun once |
| q-softlock | FAIL | same FAIL on LIVE → pre-existing |
| j72c/j68c/kyc/j71c/wc/j7c plays | ALL PASS | |
| j70c-play | 1 FAIL "old j70 count unchanged (52/52)" | LIVE run crashed (#krotf timeout) → not comparable; successor: rerun on both |
| coop-e2e SWAP0/1 | timeout, 7 FAIL (seat B stalls buổi 0:3 «Chờ hảo hữu…») | LIVE 3 FAIL same coop-host-lag family; Foreman B: known red, owned by COOP-REBIRTH-RESYNC → pre-existing, do not chase |
| dlgs-play STEP=40 fold,ipadAir | 2823 PASS / 31 FAIL | ALL 31 are "cannot cast: q72Make nr_*" / j72 court cast — test harness cannot force those cards in this world after the aecbc267 merge; no scene fault. Successor: fix the caster in dlgs-play (nr_do/thu/che/emp) |
| dead-card | PASS | |

## Shots
Fold 755x1000 + iPad 1180x820 shots NOT yet taken/looked at 3× — successor does it.

## Handover (successor to-do)
1. Re-merge origin/main 8a1a71de into review/sideline-dlg-4 (redo assemble.py list insert; keep jdeadcard deleted; one BAL.kdlg).
2. Fix dlgs-play caster for q72Make nr_* + j72 court (31 cannot-cast).
3. Rerun j70c-play on branch AND LIVE; rerun quickcheck alone (one browser at a time).
4. Shots Fold + iPad, look 3×, outside git.
5. SSK «SẴN SÀNG KIỂM review/sideline-dlg-4 <sha> (BIG; on LIVE <sha>)» at end of FOREMAN_B_STATUS.md; message Foreman B. Note coop-e2e + q-softlock pre-existing.
6. Relay helper's SSK of review/road-dialogue if not yet sent.

## r2 (B WORKER ROW 4 side lines r2, session_01N1tNP5BGCjSbd18PTpVBvk) — 28/11
START_CTX ~15 % of 1M window (get_session 148k).
PRIORITY #1 CHECK: handover report + brief + START_CORE/START_WORKER read; FOREMAN_B_STATUS tail read; origin/main git-grepped for q72Make wrappers (jsideq q72Fit, `window.__sqoff` = existing content-test switch reused), #kveil (jscrv KIT §97), text-hygiene static rules. Reused: lib/dlgs-off, dlgs-guard-scan, __sqoff.
KIT CHECK: no UI change (tests + one scene word + data rebuild); scenes stay kitScene/kitDialogue.

### What changed (on review/sideline-dlg-4 c01c437b8e53b445da80afe9a0baa484a3cf635f)
- Merged LIVE 5fc4bc79: built-only conflicts (index.html, sw.js) rebuilt; assemble list keeps jdlgsd/jdlgs after jkitsel; one BAL.kdlg.
- LIVE's 2 new turn-drive tests d-row37.js + dayq-noturn.js guarded (lib/dlgs-off 'tap') → dlgs-guard-scan PASS (UNGUARDED 2 → 0).
- dlgs-play caster: LIVE jsideq wraps q72Make with q72Fit (asker she knows at her band); the caster now sets window.__sqoff while casting (as j72c-play / nrask-engine) → the 31 «cannot cast: q72Make nr_*» gone.
- dlgs-play card shot waits for #kveil (KIT §97 screen-change veil) to lift — iPad card shots were the «Đang bày tranh…» veil (CDN picture still coming), not a scene fault.
- G4 text-hygiene static (was not flaky: 2 NEW faults from jdlgsd.js): scene line «từng muỗng từng muỗng» → «từng muỗng một» (j72:hh_om, writer file j72_old.md, rebuilt); text-hygiene static skips an object's «id» value (internal key: unit id j70:catswap:dọa). LIVE faults 291 → 291 with the new scanner (hides nothing).

### Law-11 table
| Family | Before | After |
|---|---|---|
| Unguarded tests (dlgs-guard-scan) after LIVE merge | 2 | 0 |
| dlgs-play cannot-cast (q72Fit wrapper) | 31 | 0 |
| text-hygiene static new faults | 2 | 0 |
| iPad card shots under the veil | 2/3 | 0/3 |

### Gates on c01c437b8e53b445da80afe9a0baa484a3cf635f
| Gate | Result | Note |
|---|---|---|
| quickcheck.sh (core gates G1–G5 + hooks 17, time-spill, open, old save, perf) | PASS, EXIT 0 | perf new/live: render 353/382, tab 632/614, buổi 3310/2352, tasks>200 58/60 (gate PASS) |
| dlgs-play STEP=40 Fold+iPad | ALL PASS 4032 | was 2823/31 FAIL; STEP=200 shots run ALL PASS 862 |
| dlgs-guard-scan | PASS | |
| d-row37 | ALL PASS 13 (branch) = LIVE ALL PASS 13 | one earlier branch run FAIL 4 (B trung y), rerun PASS: flaky B-block |
| j70c-play | 1 FAIL «old j70 count unchanged (52/52)» = LIVE same 1 FAIL | pre-existing LIVE test drift: test hard-codes 51 j70 routes, LIVE has 52 |
| dayq-noturn | crash «Target page closed» after N3 = LIVE crash at N3 | pre-existing on LIVE |
| coop-e2e, q-softlock | not chased | pre-existing LIVE red (COOP r4 / q-softlock) |

### Shots (outside git, looked 3×)
Fold 755x1000 + iPad 1180x820: scene line 1, line 2, card after the scene, 3 scenes each. Kit frames, names, no cut text, no overflow, card shows with its choices after the last line.

### State
LIVE moved to e1130869 during the run: merge-tree = built-only conflicts (index.html, sw.js) → lander rebuilds.
SẴN SÀNG KIỂM review/sideline-dlg-4 c01c437b8e53b445da80afe9a0baa484a3cf635f (BIG; on LIVE 5fc4bc79; LIVE now e1130869, built-only conflicts)

## REVIEW r2 (B BIG REVIEWER sideline-dlg-4, FRESH, opus, session_01N1tNP3fFtVMKCPHQLMpm8y) — 28/11
START_CTX ~5 % of 1M window (estimate).
PRIORITY #1 CHECK ('sideline-dlg|row4|side lines'): row 4 WORKLIST_OPEN | main LIVE e1130869 → 81f9733c → c2ac3711 during the review | review/* sideline-dlg-4 c01c437b (earlier BIG PASS 02842ca2 re-merged) | claims B ROWS 4+22 2GvCVsyL → r2 5BGCjSbd → this rv.
KIT CHECK: reuses kitScene (KIT §93) + kitDialogue (KIT §95) only; no UI part added or changed (jdlgs draws nothing of its own). kit-std-scan REPORT_ONLY Fold+iPad: branch 16 (X06 12, X08 4 — all tab:court, untouched) vs LIVE 18 (3 rules) → not worse.

### VERDICT: PASS → review/sideline-dlg-6 528af5ca33f6b15a868050ab83b7d2acae25ca34 (base LIVE 81f9733c; LIVE now c2ac3711 = built-only conflicts index.html/sw.js)

### Branches
- review/sideline-dlg-5 = c01c437b + merge LIVE e1130869 (built-only) → e02047e3 guards LIVE's aff-preview.js + kit-hint-kem.js (lib/dlgs-off 'off'; guard-scan UNGUARDED 2 → 0) → 815beb7b scene fix wc:wc-away-004 (her line addressed the host as the guest: «{A} gan thật, mời cả {goi} lẫn {B}» → «{Goi} gan thật, mời cả {xung} lẫn {B}»; family scan of her lines with {goi} in the invitee slot 1 → 0).
- review/sideline-dlg-6 = 815beb7b + merge LIVE 81f9733c with REAL conflicts, resolved: assemble.py (LIVE list + jdlgsd/jdlgs after jkitsel); j72seeds_a/b.md per seed = LIVE (new «dh» field) + the branch's 16 seed asks ({xung}/{goi}, review r1 F1/F2), j72sd.js rebuilt (256 seeds, j72seeds_validate 0 errors); kit-hint-kem.js = LIVE + 'off'. LIVE's new tests guarded: 11 browser tests 'off' + 3 static scripts EXEMPT (UNGUARDED 14 → 0). Site rebuilt.
- LANDING NOTE: LIVE c2ac3711 adds dev/test/wx-garden-acts.js (turn drive) → dlgs-guard-scan UNGUARDED 1 after the land merge: guard it with lib/dlgs-off 'tap' (one line, test only).

### Extra checks (brief)
| # | Check | Result |
|---|---|---|
| 1 | dlgs-play caster sets window.__sqoff | HONEST. __sqoff = LIVE jsideq's existing content-test switch (q72Fit «asker she knows at her band»; 7 LIVE tests use it; the rank gate has its own test sideq-optscan). A/B q72Make(nr_*, forced consort asker, q72PlOk lifted): LIVE 81f9733c tries 24 · null without __sqoff 24 · with 0; branch identical 24/24/0 → the refusal is LIVE's gate, not a scene fault. |
| 2 | text-hygiene skips object «id» values | HIDES NOTHING. Every string id value with Vietnamese letters/space in dev/build: LIVE 9 (j70 route id «dọa», KIT_SAMPLES ids «§84 tạm» …), branch +1 (DLGS_DATA unit id «j70:catswap:dọa»); all internal keys (display uses n/title). Static: branch scanner on LIVE 291 = LIVE scanner on LIVE 291; LIVE scanner on branch = 1 new (that id) → branch scanner 0 new. |
| 3a | j70c-play 1 FAIL | = LIVE: «old j70 count unchanged (52/52)», test hard-codes 51; same on branch (sd5 + sd6) and LIVE e1130869. Pre-existing test drift. |
| 3b | dayq-noturn «crash after N3» | NOT a fault: the «Target page closed» is the runner's timeout (25 min) killing the browser (EXIT 124, both builds). Run without limit on branch: ALL PASS (Fold N1–N3 + iPad N1–N3, 61 min). |
| 3c | coop-e2e SWAP0 | = LIVE: branch FAIL «buổi 0:3 advanced for both» («Chờ hảo hữu…») + week 1 fold/ipad advanced + same-world (coop-host-lag); LIVE e1130869 the same 4 FAIL lines in the same order. Pre-existing family (COOP-REBIRTH-RESYNC). SWAP1 not run (same family; 1 h each). |
| 3d | q-softlock | PASS on branch (sd5 + sd6) and LIVE e1130869 (LIVE fixed it: __kringOff). |
| 3e | j68c-play | flaky on BOTH: j68c-fx-visit-001 «rel.A 0≠-4 fx {}» branch 4/6 FAIL, LIVE 4/6 FAIL (6+6 runs) → pre-existing LIVE flake (report to its owner); sd6 run ALL PASS. |
| 3f | aff-preview (LIVE's new test) | FAIL on sd6 (20: POST j9 «Nhún nhường» / «Cảnh báo nàng» no number) = LIVE fc921460 FAIL 21 same lines → pre-existing LIVE. |
| 4 | law 7 wording | 2076 scenes / 10 320 lines: 0 «%», 0 digits; sample 24 scenes across all 8 families read: cổ trang, xưng hô right except wc-away-004 (fixed). Content otherwise unchanged since BIG PASS 02842ca2 (1 line j72_old). Law 9: kit only. Law 4: no typed numbers. Law 6b: roles cast from the family's live people (unchanged engine). |
| 4 | law 12 shots | Fold 755x1000 + iPad 1180x820, 8 scenes each (line 1, line 2, card after), looked at 3×: kit box + names, speaker lit / her dimmed, no cut text, no overflow, the card with its choices after the last line. |

### Gates on 528af5ca (sd6)
| Gate | Result |
|---|---|
| quickcheck.sh ALONE (vs live 81f9733c) | QUICKCHECK PASS · core gates PASS · old save ok · perf new/live render 311/306, tab 603/592, buổi 1909/1960, tasks>200 35/45 |
| dlgs_validate (plain / --strict / --cover) | 2076 scenes 0 errors / 0 / ALL 100 % |
| dlgs-guard-scan | PASS |
| text-hygiene --static | PASS (0 new) |
| dlgs-play STEP=40 Fold+iPad | ALL PASS 4032; STEP=200 shots ALL PASS 862 |
| j72c / j68c / kyc / j71c / wc / j7c play | ALL PASS |
| j70c-play | 1 FAIL = LIVE (52/52) |
| q-softlock, dead-card, d-row37 (13), kit-hint-kem (329/329), titles2-unit (84) | PASS |
| oldsave-r1 | 16/16 |
| norep-oldsave | ALL PASS |
| kit-std-scan REPORT_ONLY | 16 (LIVE 18) |
| aff-preview | FAIL = LIVE |
(also on 815beb7b/e02047e3: quickcheck PASS 504 s, dayq-noturn ALL PASS, coop-e2e SWAP0 = LIVE.)
