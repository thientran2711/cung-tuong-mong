# B-RING-1 — RING-ALL (review/kit-ring-all) — report

PRIORITY #1 CHECK: OD L2835 / L2840 (WHEEL CAP, maxWheel {kv1:7,kv2:12}), L2894 (Hậu cung vòng nhóm by phẩm bậc), L2968 (01/12 ~20:55Z RING-ALL, N21 superseded), KK89 audit rows 10/11 (dev/handover/reports/kk89-wheel-audit.md) | main 98fc3b0d: jkring.js (ring, wiring A/C, `KIT_RING.min` 5), jkit.js KIT_SLOTS page 2 / spread 4 (`kitSlotsN`, read by j59lay only), jnhv.js (garden area scene) | review/hc-ring-r4-rvb5 dd9e1bf7 (R5: HC-RING r4 + kk-wheel7 + act-card3), review/lc51-b b559d43b (act-card3 × §98.20b OPTION A union, own gate) | claims RING-ALL = Foreman B c6 → B-RING-1.
KIT CHECK: reuses kitRing (§104, vòng người / vòng nhóm), kitPick thẻ gỗ (§98.1), WHEEL CAP kitWheelFits / ringPlan (§104.6), the Hậu cung ring jhcring (§104.7 info pane). No new kit part.

START_CTX ~3 % (depth 7, lineage limit 8).

## Owner words (verbatim, OD 01/12 ~20:55Z)
«Cái vụ mà 4 người gì đó tôi nhớ là mình đã bắt đầu đổ qua cái kiểu vòng quay, cái vòng người hoặc là vòng nhóm rồi, mà tại sao vẫn còn giữ cái kiểu 3 người, 2 người, 4 người gì là sao tôi không hiểu.»

## What changed
1. R5 restack (step 1, 03543364): the HC-RING r4 + WHEEL CAP parts of review/hc-ring-r4-rvb5 dd9e1bf7 onto LIVE 98fc3b0d by 3-way merge per file
   (jhcring.js, jkring.js, jkring-item.js, jbal2.js, jbaldf.js, jamove.js, jagharm.js, assemble.py, tests, KIT.md §104.6 / RING FACE / WIRED). No conflict.
   The act-card3 KK93 stack that R5 also carries (jfocus / jdf / jdfv / jkhand / jkpick / jkstage / j59 / j61 / jopic / jaccp; 14 hunks vs LIVE §98.20b) is NOT folded:
   it is already its own unit review/lc51-b (OPTION A union, KEEPER OK, gated on flip-move); folding it here would redo that work.
   hc-ring-rank.js PASS Fold + iPad on the restack.
2. RING-ALL (step 2):
   - `BAL.kring.minRing = 1` (new; was the kit knob `KIT_RING.min` 5, law 4) and `BAL.kring.minWheel = 1` (was 3, KK89 row 11) — canon overwrite per OD 01/12 ~20:55Z.
   - ONE arrival rule `kitRing.arrive()` (jkring): a NEW visit opens the ring once its arrival frames are done, fed by goTo AND by every stage render, so entries that
     do not walk (lãnh cung coldVisit, summons, servant life srvVisitOf, co-op rejoin) open it too. ✕ keeps the place stage for that visit.
   - jnhv `NHV.owns()` only while she stands in the garden (LIVE bug found by the scan: a stale `S.hall` of Ngự hoa viên kept the place ring out of every later place
     entered without a walk, e.g. lãnh cung).
   - Harness knobs: tests that kept the place ring out with `KIT_RING.min=…` now use `BAL.kring.minRing` (dlgs-play, ev-choice3-scan/tap, ev-face-num-scan, playstop-dayq);
     kk89b-wheel7 P5 follows the new canon (2 people → ring).
   - KIT.md §104 WIRING + §104.6 rewritten in place.
3. Not changed (kept by owner rulings, law 16/17): her room stage (`home`: her household; a tap on a person of rank there rings), the Ngự hoa viên area scene (jnhv, OD 24/11),
   the old kit LISTS of KK85 (face strips, Ân oán, Phe phái, Việc nhờ — owner 29/11 ~17:50Z «danh sách hồi xưa»), event dialogue stages (two-person talk, OD 26/11 ~18:55Z).
   KIT_SLOTS (page 2 / spread 4) stays as the layout of the place stage UNDER the ring (seen after ✕) and of her room.

## Scan — `node dev/test/kit-ring-all-scan.js <url> <shots>` (before = LIVE 98fc3b0d, after = this branch)

**Totals** — before: `SUMMARY ring 12 fixed 111 area (NHV, apart) 8 skip/none 55` · after: `SUMMARY ring 166 fixed 0 area (NHV, apart) 8 skip/none 12`.
**FIXED (people of rank on the KIT_SLOTS page 2 / spread 4 stage, no ring): before 111 → after 0.** Page errors 0 / 0.

Legend: RING = the kit person ring holds them (vòng người, or vòng nhóm over the cap); FIXED = fixed-slot stage; AREA = Ngự hoa viên area scene (jnhv, OD 24/11, kept, counted apart);
NONE = people of rank there but none drawn on the stage (folded); NOONE = no person of rank came (the day plan moved them); SKIP = the place refused entry (dtd: its own enter hook, no people view).
Harness: every case by day (S.buoi 0), the access gate j41 bypassed (`__accStay`), people placed by day-plan rows (S.roster), arrival frames drained.

| screen (Fold 755x1000 + iPad 1180x820; places × 1·2·3·4 people) | before LIVE 98fc3b0d | after |
|---|---|---|
| place vuon | AREA 8 | AREA 8 |
| place thu | FIXED 8 | RING 8 |
| place dtd | SKIP 8 | SKIP 8 |
| place tn | FIXED 8 | RING 8 |
| place kn | FIXED 1 · RING 7 | RING 8 |
| place r2 | FIXED 5 · RING 3 | RING 8 |
| place r3 | FIXED 8 | RING 8 |
| place r4 | FIXED 8 | RING 8 |
| place r5 | FIXED 7 · NONE 1 | RING 8 |
| place tyv | FIXED 8 | RING 8 |
| place ksp | FIXED 8 | RING 8 |
| place lc | FIXED 7 · NOONE 1 | RING 8 |
| place cnh | NONE 4 · NOONE 4 | RING 8 |
| place tgk | NONE 4 · NOONE 4 | RING 8 |
| place ttp | FIXED 8 | RING 8 |
| place acs | FIXED 8 | RING 8 |
| place dc | FIXED 4 · NOONE 4 | RING 8 |
| place nth | FIXED 4 · NONE 4 | RING 8 |
| place pd | NONE 4 · NOONE 4 | RING 8 |
| place nvp | FIXED 8 | NOONE 1 · RING 7 |
| place dtv | FIXED 8 | NOONE 1 · RING 7 |
| stage tap (2 people, after ✕) | RING 2 | RING 2 |
| lãnh cung | FIXED 3 · NONE 3 | RING 6 |
| Hậu cung tab court (before = the old kit face list, KK85; after = HC-RING per OD L2831) | NONE 2 | RING 2 |
| Hậu cung tab rv | NONE 2 | RING 2 |
| Hậu cung tab men | NONE 2 | RING 2 |
| Hậu cung tab staff | NONE 2 | RING 2 |

## Tests (this branch, served locally, Fold 755x1000 + iPad 1180x820)
- kit-ring-all-scan.js: PASS (FIXED 0, page errors 0). Before on LIVE 98fc3b0d: FIXED 111. Re-run after the merge of LIVE 4cece446: FIXED 0 (RING 164), errors 0; hc-ring-rank PASS.
- hc-ring-rank.js: PASS (step 1 and step 2).
- kit-ring-wire.js: stage C PASS both devices after the WHEEL CAP fix of its check (a crowd over the device cap rings as vòng nhóm → the tap turns her GROUP to the front; the old check wanted a person focus). Fold «court» / «crew» list cases FAIL — the SAME FAIL on LIVE 98fc3b0d in the same session (harness: PLACE() leaves the Fold place page without its kgf buttons) → pre-existing harness flake, not this unit.
- kk89b-wheel7.js: FAIL P1/P2/P3 on Fold — the SAME family fails on step 1 (R5 restack alone, 13 FAIL there): the boot crowd at Thái y viện is now 8 people on LIVE (> Fold cap 7), so the fixture's «≤ cap» premise no longer holds; P5 updated to the new canon PASSES. Fixture drift of R5's own test, flagged for the keeper; not touched further (never skip a test).
- Shots (look ×3, both devices): /tmp shots sent with the report: place with 2 / 4 people (before fixed slots → after vòng người with ‹ ›), lãnh cung 2 (before fixed slots → after ring; unmet people stand as the §59.1 stranger figure, as the stage did), Hậu cung › Phi tần ring by phẩm bậc.

## Open for MAIN / keeper (not decided here, law 16)
1. Her room with a GUEST of rank (a visiting consort) still stands on the room's fixed slots (her room is not a place visit; a tap on the guest rings). Ring it on arrival too? (MAIN rec: yes, same rule as places; her own figure + household stay.)
2. Ngự hoa viên area scene (jnhv) shows ≤ 3–4 groups per view (OD 24/11 design) — kept; say if it should become the vòng nhóm ring too.
3. act-card3 (KK93) half of R5 → review/lc51-b (its own gate), not folded here.

## UI-tour pages (owner order 01/12 ~22:05Z): dev/handover/reports/b-ring-1-uitour.pdf
Touched frames, Fold left / iPad right, built from this branch with review/ui-tour-states-0112 (cap.js tabs → compose): Hành sự (her room — unchanged, see open item 1), Dư đồ, Hậu cung › Chí tôn · Phi tần · Nam nhân · Cung nhân (kit person ring per tab, vòng nhóm by phẩm bậc on Phi tần). Looked: no frame inside a frame, no stage board inside a picker frame, ring figures full body, kit name tags. The place ring screens themselves are in kit-ring-all-shots.js (place 2 / 4 people, lãnh cung).

## Round 2 (keeper B-KIT-ROWS-15 fixes + MAIN 220 answer 01/12 ~23:50Z; restacked on LIVE 918e1419)
- (a) kk89b-wheel7: P1 premise asserted (crowd ≤ cap made by day-plan rows; FAIL when it does not hold); crowd rows at the boot place (was 'vuon' from the old garden boot). PASS Fold + iPad.
- (b) kit-ring-wire Fold court/crew: NOT a flake — LIVE 4cece446 PASS 2/2, branch FAIL 2/2 (R5 dd9e1bf7 itself FAILs too). Root: a person-card board (jkpcard .kpc-host, Việc nhờ tab) dropped from the page by a tab re-render stayed CUR → body.kpk-open stayed → #kshR hidden (Fold Chí tôn / Cung nhân buttons covered). Fix in the kit: jkpick deadCheck on every render; jkring focus / pickOpen never act on a closed ring. kit-ring-wire PASS 2/2 Fold + iPad.
- MAIN 220: her room with a GUEST of rank → ring (guest = consort / Hoàng hậu / Emperor / Thái hậu / man; household = children, servants, teaching mama, not guests), once per guest set; Ngự hoa viên area scene kept.
- The place ring closes when she leaves Hành sự (found in the UI tour: a ring built at home stood over Hậu cung) and opens again on return.
- Scan harness: a figure counts as SEEN only when its middle point is not covered (an event scene over the stage is not a fixed-slot view).
- Final runs (this code, before the LIVE 7b45d484 merge): kit-ring-all-scan FIXED 0 / RING 167 / errors 0 (LIVE 918e1419 before: FIXED 127); kit-ring-wire PASS 2/2; kk89b-wheel7 PASS; hc-ring-rank PASS; kit-pick PASS. UI-tour pages refreshed (review/ui-tour-hands cap.js --only tabs): dev/handover/reports/b-ring-1-uitour.pdf (Hành sự, Dư đồ, Hậu cung 4 tabs; Fold + iPad) — looked: Hậu cung = its own ring per tab, no place ring over it.
- Merge LIVE 7b45d484: jkring-item conflict = F-PNUM B21 edited kriWearRows inside the toilette ring adapter that WHEEL CAP (kk-wheel7, R5, MAIN 209 ruling) removes — the removal is kept (toilette = inline strip, no ring); dev/test/kit-wear-row.js retired with it (as in R5 / kk-wheel7 981a0ae6; KIT K-WEAR-ROW line already says so). F-PNUM's own goal (no double «Sắc» on a wear result) has no ring path left to apply to.

## HANDOVER (B-RING-1 rolls at ~45 % ctx; Foreman B seats the successor)
State: review/kit-ring-all 470da408 = FF of LIVE 7b45d484, all listed tests PASS; sent to qc B-QC-2 (session_01N1tNP3Akt2AHg7RWJR2h8J). KEEPER OK for round 2 still needed (keeper 16 session_01N1tNP31U34WkqFXVUmxXwL was inactive when asked) → then RV READY to B-RV-10 with dev/handover/reports/b-ring-1-uitour.pdf + kit-ring-all-shots.js stills.
Successor steps: on a new LIVE, merge (built-only conflicts → rebuild; jkring-item / assemble / CHANGE unions as above), rerun kit-ring-all-scan (FIXED must be 0), kit-ring-wire ×2, kk89b-wheel7, hc-ring-rank, kit-pick; servers: python3 -m http.server on the worktree root. Scripts: dev/test/kit-ring-all-scan.js, kit-ring-all-shots.js; UI tour from review/ui-tour-hands (cap.js --only tabs, compose.py + compose.js; keep the tool files out of the commit).

## B-RING-2 (session_01N1tNP2KwkgzDTczZz86jw8)
depth 1, START_CTX ~3 %
PRIORITY #1 CHECK: OD L2835/L2840/L2894/L2968 ring canon + MAIN 220 01/12 23:50Z | LIVE 5dd8f836 (was fd1d6205 at start) | review/kit-ring-all 343fba4a | claims RING-ALL (this seat).
KIT CHECK: reuses kitScene / kitRing (§104), the jdayq «screen holder» layer list (dqActEl / dqMgFree), dqShown; no new visual part.
LAWS: 9 (kit change in jkring + KIT.md §104.1d), 11 (whole family: every modal layer kind), 12 (Fold 755x1000 + iPad 1180x820).

### Fault (B-QC-2 QC FAIL, REAL)
On a place with the arrival ring up, the ring layer (kitScene z 57) stood over the mini-game layer #ov (z 32): the mini-game was not even visible and every tap on its buttons hit div.kring-band → next-dead FIX-6 «real S.mg» 54 DEAD taps (reproduced on d4b4fddd = ring-all on LIVE fd1d6205). Same on iPad (scan below). Every other overlay layer under z 57 had the same fault.

### Fix (RING-YIELD, jkring.js + KIT.md §104.1d)
ONE list `KRING_OVER` = the jdayq screen-holder layers (#ov · .kfoc · #title · #kload · #kpodov · #kmrew · .kmov:not(.km-out) · .kroul-ov · [id^=kroul] · #ktut .ktut-card) + #dawn. While any is shown (dqShown), `.kscn.kring` gets `kring-yield` (visibility hidden, no pointer events); it comes back by itself when the layer closes. Checked on every DOM change (MutationObserver hidden/class/childList, one rAF), each 250 ms ring watch tick, and on band pointerdown. #modal keeps its existing lift over the ring (z 280). New modal layer kinds join the list, never a per-screen z.

### Before / after (scan dev/test/kring-over-scan.js, Fold + iPad: every mini-game kind via openMG, a #modal event frame, every other list layer as a shown test layer; covered = top element at a tap target's centre is inside the ring)
| case | before 343fba4a (per device) | after 6aead6d5 (per device) |
|---|---|---|
| 6 mini-game kinds (cam ky hoa vu theu nau), 3 targets each | 18 covered | 0 |
| #modal event frame | 0 (z 280 lift) | 0 |
| #kpodov #kmrew .kroul-ov #dawn .kfoc #kload #ktut card | 7 covered | 0 |
| .kmov / [id^=kroul] (not in old list run) | — | 0 |
| total | 25 covered | 0 of 32 cases; ring back after every close |

### Gates (branch 6aead6d5 = LIVE 5dd8f836 + ring-all + RING-YIELD; run one at a time)
- next-dead.js fold,ipad ×3: FIX-6 PASS ×3 (0 DEAD taps). Before fix (Fold alone): FAIL, DEAD BUTTON cover div.kring-band ×many.
- kring-over-scan: covered 0 / 32 cases, ring back 0 lost.
- kit-ring-all-scan: ring 162, FIXED 0, page errors 0.
- kit-ring-wire ×2: exit 0, no FAIL. kk89b-wheel7 PASS. hc-ring-rank PASS. kit-pick ALL PASS. kit-ring-band PASS.
- kit-std-scan (REPORT_ONLY): 1 finding X08 fold tab:court span.krv ellipsis «Trong cung: Chương 1…» — SAME on LIVE 5dd8f836 alone (pre-existing, not this unit).
- Shots (looked, Fold + iPad): CDN img/_review/kring-yield/ — before-*-2mg (mini-game invisible under the ring), after-*-2mg (mini-game over the stage), after-*-3back (ring back after close).
- dev/test/kit-wear-row.js deletion: intended (retired in round 2).
Next: KEEPER OK B-KIT-ROWS-19 → qc B-QC-2 → RV READY B-RV-11.

### B-RING-2 later items + HANDOVER (B-RING-2 rolls at ctx ~41 %, START ~3 %; coordinator seats the successor on demand)
- QC: B-QC-2 PASS 07:28Z on 617caf0d (next-dead ×2 0 dead; perf OK). KEEPER OK keeper 19 (06:19Z). RV READY sent to B-RV-12 session_01N1tNP3abbk2Wxoa1jjT1q7 (07:30Z).
- Advisory (crawl 70 taps / 35 restores) checked, Fold crawl alone: branch 225 taps · 115 restores · dead 3 vs LIVE 5dd8f836 95 · 1 · 0. Restores = the home start screen is the arrival place ring (125/232 paths start by closing it), 0 band covers. 3 DEAD = span.kglink in «Mục tiêu chương» #modal «clipped by its scroller» (modal z 280 over the ring; LIVE's shorter crawl never reached it, pre-existing not proven) → left to B-RV-12.
- JOB 2 (Foreman B): review/test-newlife-pass c492ae23 (test-only) — ONE shared new-life pass in dev/test/lib/roulette.js; B-QC-4 PASS; RV READY B-RV-12. Report dev/handover/reports/b-ring-2-newlife.md on that branch (105 own-copy files for a later migration seat, Foreman B: after RV PASS).
- Successor: wait for B-RV-12 verdicts on both branches; on FAIL fix on the same branch (restack on LIVE first: merge, rebuild with bash dev/site/build_site.sh, gates = dev/handover/../ring2-out/gates.sh pattern: next-dead ×3, kring-over-scan, kit-ring-all-scan, kit-ring-wire ×2, kk89b-wheel7, hc-ring-rank, kit-pick, kit-ring-band, kit-std REPORT_ONLY). Worktrees /home/user/wt/ring2 (ring-all), /home/user/wt/nlp (newlife), /home/user/wt/ring2-ho (status, sparse). Scratch logs /home/user/wt/ring2-out, /home/user/wt/nlp-out.
