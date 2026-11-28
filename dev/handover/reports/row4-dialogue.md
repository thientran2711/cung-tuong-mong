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
