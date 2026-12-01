# B-RV-9 — the B reviewer (session_01N1tNP5ZmHyApzA9Y3vaRYq; parent Foreman B c5 session_01N1tNP6fxPWb61EJebcVq4x)
depth 6 · START_CTX ~3 % · roll at 43 % (ceiling 60 %).
PRIORITY #1 CHECK: read HANDOVER at END of reports/b-rv-8.md (a8a9a969) + FOREMAN_B_STATUS END; LIVE = origin/main 705128c6 (lb1-20 kit-ton-rel-u landed). Reuse B-RV-8 merges; never redo a PASS.
QUEUE at start (01/12 ~15:45Z): (1) kit-flip-move r4 — wait KIT READY from keeper 14 (review/kit-flip-move-r4 c2b6dcfa = WIP); (2) kit-label-net — B-QC-2 qc on review/qc-kit-label-net-m 586ed88fc4 (LIVE 2d997dfd) running; (3) coop relive 930e74e6 — qc at B-QC-3; (4) kit-d-focus 35d453c4 — re-qc at B-QC-3; (5) kit-hint-road-nghi 0fdf0f78 — branch not on origin yet; keeper OK + qc pending.

## REVIEW 1 — kit-label-net fa96c91b (K-LABEL-NET jstatfx; unit PASS B-RV-7 R14; qc PASS B-QC-2 on merge 586ed88f / LIVE 2d997dfd)
KIT CHECK: inside the kit stat-label part (jstatfx kitStatFx / KSF queue); no new part, no new UI.
Restack on LIVE 705128c6 = review/kit-label-net-rv9 40cd4d2b3a (built-only: index.html + sw.js conflict → theirs + build_site.sh; assets.json kept = LIVE; source delta vs LIVE = jstatfx.js +6/-1 + dev/test/kit-label-net.js only).
| check (on 40cd4d2b) | result |
|---|---|
| kit-label-net.js | PASS 51 · MUTATE=1 (LIVE form) FAIL 21/51 (test bites) |
| one-core-guard | PASS (fails 0) |
| qc B-QC-2 (same source on 2d997dfd, x5) | perf PASS (tasks>200 58/64, buổi 2495/2814) · core gates PASS (G4 crawl flake: branch + LIVE alone 106/0) · old save ok · stat-fx.js not discriminating on that box (branch = LIVE outcome) |
Laws: 3 (numbers honest: a −12 change no longer reads −24) · 11 (every top-bar stat key, both signs, + coin path kept).
### VERDICT: ★ PASS — LAND READY review/kit-label-net-rv9 40cd4d2b3a (FF of LIVE 705128c6).

## REVIEW 2 (unit pre-review) — review/kit-hint-road-nghi 0d7d9719 (B-CHAIN-3, K-HINT-ROAD-NGHI; = 0fdf0f78 merged on LIVE 705128c6, FF ✓)
KIT CHECK: inside the kit hint / row parts (jk2b KIT_HINT_ROAD, j63 kaRows Kèm rule); no new part, no new words (road text = j70's own).
Source delta vs LIVE: jk2b.js (KIT_HINT_ROAD widened: «Bày mưu» | «ra tay ngay chỉ» | «<name> sinh nghi thì khó thành hơn» | «sa xuống <odds> thì đành bỏ mưu») + j63.js (a Kèm-line road piece stays in the Kèm row) + new test.
| check (file:// build of 0d7d9719, each alone) | result |
|---|---|
| kit-hint-road-nghi Fold + iPad | PASS: 130 routes · 7280 lines · 21840 road pieces · bad 0 / 0 |
| KMUT=1 (old /^Bày mưu\s/) | FAIL 65520 (e.g. «ra tay ngay chỉ Mong manh – … sinh nghi …» in kr-bai of «Giao cho người làm») — test bites |
| kit-hint-road · kit-hint-kem (333/333) · kit-hint-all (1541 options, HIDDEN 0) · kit-tier-rows | PASS · ALL OK · ALL PASS · ALL PASS |
| one-core-guard | PASS |
Laws: 3 (before = after: the road reads as the road, never a green Được) · 11 (every route × odds × senior × shape × card × device).
Not run here: D's d-focus-gm-b gate (D's branch) — FOREMAN D re-runs it on its stack.
### UNIT VERDICT: PASS — becomes ★ LAND READY when keeper 14 OK + B-QC-3 qc PASS arrive (no re-review needed unless the sha changes code).

## REVIEW 3 — UNION kit-d-focus dc228e90 (B-KIT-D: K-EVID-EXACT, K-TIER-RANGE-DUP, K-PLAQUE-NOTE, K-PLAQUE-TONCUT, K-LIFT-TOP) + kit-hint-road-nghi 0d7d9719 (B-CHAIN-3) on LIVE 705128c6
KIT CHECK: inside kit parts kitFaceOf/faceHTML (§98.20b rows), kitHintPhrase/kitMk/markTxt, kitLineRange, jkpick liftFrame, jk2b KIT_HINT_ROAD, j63 kaRows; kit page §53d; no new part.
Branches: review/kit-d-focus-rv9 d6b2e36605 (dc228e90 on LIVE, clean merge, rebuilt) → review/kit-d-road-union-rv9 97a95b3386 (+ road-nghi 0d7d9719 + 2 reviewer fixes).
FOUND + FIXED (cross-unit, law 4 one reader / law 3 / law 11): kit-d-focus jfocus KIT_FACE_ROAD=/^(Bày mưu\s|ra tay ngay chỉ\s)/ was a SECOND road regex; the split road pieces «<name> sinh nghi thì khó thành hơn» / «sa xuống <odds> thì đành bỏ mưu» went to the PLAQUE Mất row (probe on d6b2e366 and on the plain union). Fix: KIT_FACE_ROAD = jk2b KIT_HINT_ROAD (B-KIT-D agreed). Probe after: Mất = «thiện cảm −−» only, 4/4 road pieces → Ghi chú.
FOUND + FIXED (test, whole family): kit-tier-rows «holder phrase» row still wanted the old «nắm chứng cứ về ta +»; K-EVID-EXACT (Foreman D ruling) now writes «nàng nắm 1 chứng cứ về ta» → FAIL 6 → check follows the exact count → ALL PASS.
| check (97a95b33 / ec454906 build, each alone) | result |
|---|---|
| kit-hint-road-nghi Fold+iPad | PASS 21840 pieces bad 0 |
| kit-evid-exact · kit-tier-range-dup · kit-plaque-toncut 6 | ALL PASS 89/89 · 556/556 · 12/12 |
| kit-plaque-face · kit-plaque-confirm · kit-pick · kit-wear-plaque | ALL PASS · PASS · ALL PASS · ALL PASS |
| kit-hint-road · kit-hint-kem 760/760 · kit-hint-all (1118 options, HIDDEN 0) · kit-tier-rows | PASS · ALL OK · ALL PASS · ALL PASS (after test fix) |
| one-core-guard · one-core-khac · kit-std-scan REPORT_ONLY | PASS · PASS 0 typed khắc · PASS |
LOOK: Fold 755 plaques (kit-plaque-confirm, kit-pick lift) inside their frame, rows whole; road Ghi chú row checked by DOM probe (no harm-card shot in these runs).
Laws: 3 (road never a loss/gain; proof counts exact) · 4 (one road reader) · 6c (proof = real object count) · 10 (plaque inside its frame) · 11 (family scans both devices).
### UNIT VERDICT: PASS on review/kit-d-road-union-rv9 97a95b3386 — ★ LAND READY when B-QC-3 qc PASS on this sha (supersedes separate qc of dc228e90 / 0d7d9719) + keeper 14 OK (K-LIFT-TOP + K-HINT-ROAD-NGHI). Land as ONE unit (apart, the plaque regex stays half-blind).
### REVIEW 3 — gates met: B-QC-3 qc PASS on 97a95b33 (core 18 hooks PASS, medians level) + KEEPER OK B-KIT-ROWS-14 (01/12 18:00Z). Restack on LIVE 66db13f1 = review/kit-d-road-union-rv9 38635d10f2 (built-only: index/sw conflict → rebuilt; jkitpage + KIT.md auto-merged with LIVE hud-slot2-fold; road probe re-run: Mất = «thiện cảm −−» only).
### VERDICT: ★ PASS — LAND READY review/kit-d-road-union-rv9 38635d10f2 (FF of LIVE 66db13f1) = kit-d-focus dc228e90 + kit-hint-road-nghi 0d7d9719 + 2 reviewer fixes, ONE unit. LANDING NOTE: real jkpick conf() conflict with kit-flip-move r4 a198ded0 — keeper 14 does the union restack of whichever lands second (rule in keeper's 18:00Z line: closed-act path makeWay + liftFrame; main path liftFrame right after the rise, BEFORE makeWay measures).

## REVIEW 4 — coop relive review/coop-thin-g-relive-r1 (B-COOP-THING-6; RV READY 7a2f2800, tip b264b1b5 = d1337e78 [LIVE 66db13f1 merge, built-only] + 2 test-dump commits)
KIT CHECK: no new UI part; coop logic + Worker. New player text: 130 strings in the added lines, every one checked present on LIVE (moved, not new); no %; one inline `style="text-align:center"` + `.past` = LIVE j10 pattern (veil card), kg82Rows / kitItem reused.
Worker: THINMAX 9 → 13; level = min(THINMAX, both seats' caps) → deploy order safe both ways (site first = level 9 rooms as LIVE; Worker first = old clients cap 9). presence ps / who / here / buried-socket «gone»; level ≥ 13: no guest seat copy, guest `end` refused, host C = next state.
| gate (local wrangler :8787 THINMAX 13; each alone) | 7a2f2800 | b264b1b5 |
|---|---|---|
| coop/worker npm test | ALL OK | — |
| coop-thin-g 13 swap0 / swap1 | 27/27 · 27/27 | **r1 25/27 FAIL** · 28/28 · 27/27 · 27/27 · **r5 26/27 FAIL** · 27/27 |
| coop-week-wait SWAP0 / SWAP1 | 34/34 · 34/34 | 34/34 ×2 · 34/34 ×2 |
| coop-presence-reload | 35/35 ×3 | — |
| qwait-copy · one-core-guard | 7/7 · PASS | — |
| coop-e2e · BANHOA=1 | 143/143 · 142/143, 143/143, 143/143 | — |
| LIVE 66db13f1 BANHOA=1 baseline (Worker THINMAX 9 :8788) | 141/143 (same «same world» check + #next heal) · 143/143 | — |
BANHOA «same world after rejoin» (S.fidUsed.35/36 A undefined, B maid:m18/m37) = pre-existing LIVE family (LIVE fails the same canonical-W check 1 of 2) → not this unit; logged.
LOOK (e2e shots Fold host + iPad guest: world, rejoined, reborn): no overflow, kit frames, no cut text.
r1 FAIL lines (b264b1b5, swap 0):
```
FAIL G1 week 4: week merged once [{"thq":[["cmx525u3h9",null,"Sứ đoàn vào triều",false]],"liveK":{},"hd":{"cy":null,"gh":true,"fp":false,"rp":[],"mg":false,"hmg":false,"fr":false,"wk":7,"dl":[["patch","b",49,3],["card","b",1],["patch","b",50,1],["patch","b",51,6],["pick","cnvScold",0],["patch","b",52,11]],"df":[["b",0]],"held":false},"gl":[["go",2,2],["stand-back",3],["her-week",2,2,3,"",0],["go",3,3],["stand-back",3],["her-week",3,0,4,"",1]],"w":3,"b":0,"pend":true,"sent":2,"Q":[],"dis":true,"nt":"Chờ hảo hữu…"},{"w":3,"b":0,"pend":false,"sent":-1,"Q":["Sứ đoàn vào triều"],"dis":true,"nt":"Sẵn sàng","log":[["sent","dmx523arc-22","npc:6"],["sent","dmx523cfy-23","npc:6,npc:6,npc:6,npc:6,npc:6,npc:6"],["sent","dmx523chm-24","npc:6"],["sent","dmx523cox-25","npc:6"],["sent","dmx523t7q-42","rows:1"]],"modal":false,"q0":"t,who,h,opts,mustChoose,thin,must,__evcW,__el,__kw,__seen,__k61,__dlgk","q0p":"","gq":[["Sứ đoàn vào triều","cmx525u3h9"]],"ov":{"h":true,"d":"none","tx":"","b":["mgt:","mgh:","mgb:","mgskip:"],"hit":null},"pz":false,"gc":[],"mg":false,"km":0,"fr":false,"cy":null,"dead":false}]
FAIL G3 the host's own person unchanged by her week end (no leak between the two) [["emoSeen",[["s1","7","8"]]]]
```
r5 FAIL line (b264b1b5, swap 0):
```
FAIL G3 the host's own person unchanged by her week end (no leak between the two) [["where",[["902","\"tn\"","\"r3\""]]],["emoSeen",[["s1","7","8"],["s20","7","8"]]]]
```
### VERDICT: FAIL (2) → B-COOP-THING-6 — both are the owner's co-op deadlock / two-person families this unit exists to close
1. G1 «week merged once» STALL, 1 of 8 thin-g runs here (author: ~4 of ~25): week 4, her phone holds «Sứ đoàn vào triều» in Q with #next disabled («Sẵn sàng»), host «Chờ hảo hữu…» forever (thq has the card [cmx525u3h9, null, …, false]). A room that never steps a week = the P89H deadlock class (law 3/11). Find the root (why the held card is neither shown nor carried on her phone at level 13 — stepQ / live-card path), fix the whole family, then thin-g ×10 swap0+swap1 with 0 stalls (or prove it is the bot with a trace + bot fix, same 10 runs).
2. G3 «the host's own person unchanged by her week end» FAIL 2 of 8 (swap 0 both): host person emoSeen s1/s20 7→8 and where[902] "tn"→"r3" changed while her week ran on the host. Either a leak of her context into his person (law: two real people, one core) or the probe's own baseline timing (as seat 5's S.tuan case) — prove which with a write trap on his emoSeen / where inside her context (the seat-5 9-sync row does not cover emoSeen/where writes), fix the family, add the row.
Not blocking: Worker deploy goes with the land (FOR MAIN: deploy coop/worker after the site, or before — both safe).

## REVIEW 5 — kit-hint-winloss-u2 b93a382a (B-KIT-D jobs 6–8: K-HINT-WINLOSS, K-TON-REL-2, K-HINT-NGAY; on union 38635d10; keeper 14 OK 18:01Z; qc B-QC-3 PASS 19:09Z)
KIT CHECK: inside kit hint / row parts (jk2b kitHint / kitHintSign / KIT_HINT_MAG + KIT_ART_RE from j1 ARTS, jopic kitOptFinal rows, j63 kaRows tốn continuation, jdoor doorHint, BAL.mark.cut.big.art); new row «Được ngay» = existing .kr-duoc.kb-a class; words «khi thành», «được ngay», «không thêm gì» cổ trang, no %.
Merge on LIVE 4af48caa = review/kit-hint-winloss-rv9 8a161094 (built-only conflict).
| check (each alone unless noted) | result |
|---|---|
| kit-hint-winloss Fold+iPad | ALL PASS 123/123 |
| door-row-hint (7119 rows) · kit-kem-row · kit-win-pay | bad 0 · PASS · PASS |
| kit-hint-road-nghi · kit-hint-road · kit-hint-kem 702/702 | PASS · PASS · ALL OK |
| kit-evid-exact 84/84 · kit-tier-range-dup 521/521 · kit-plaque-face | ALL PASS |
| one-core-guard · one-core-khac · kit-std-scan | PASS |
| **kit-tier-rows** | runs: FAIL 8 · PASS · PASS · FAIL 4 → T4 «P11 «Tố giác»: hỏng «Hoàng hậu thiện cảm 0» but no Bại row» (Fold, life-dependent: her held liking 0) |
| kit-hint-all | FAIL «options 27» (< 50 floor) — LIVE e3831aa9 gives the SAME 27/FAIL → pre-existing on LIVE (union 705128c6 base gave 1118), not this unit |
### VERDICT: FAIL (1) → B-KIT-D-2
1. K-HINT-WINLOSS (b) drops a «… 0» piece; when it is the ONLY fail piece («hỏng thì Hoàng hậu thiện cảm 0», P11 «Tố giác» with her liking clamped at 0) the rolled card loses its whole Bại row (kit-tier-rows T4, 2 of 4 runs). A card with odds must still say what failure brings (law 3 «no hidden outcome», kit rule Thành + Bại on every rolled card): when every piece of a row is a 0-piece, keep the row with the kit's nothing-word («không mất gì» / the kdup «không») instead of removing it. Whole family: every row (b) can empty (Thành, Được, Bại, Mất, Kèm; kitHint parts + jopic + jdoor doorGain). Add a test row: fail clause = only «X thiện cảm 0» → Bại row present with the nothing-word, at lv 0/1/2, Fold + iPad.
FYI FOREMAN B: kit-hint-all census on LIVE e3831aa9 reads only 27 options (FAIL < 50); on 705128c6 it read 1118 → something landed since broke the census path (test or game) — needs an owner.

## REVIEW 6 — K-FLIP-MOVE r5 review/kit-flip-move-r5 e5d74de1 / ea69343b (keeper B-KIT-ROWS-14; = r4 + union 38635d10 + LIVE; ea69343b = same source on LIVE 3edaeb16, built-only — checked: 0 source diff)
KIT CHECK: inside kit hand / stage / pick / talk parts (jkhand kitHandLay/BigPlace/BigFit, jkstage, jkpick conf → makeWay + liftFrame ONE placement, jktalk §95.6 two-box, jkitsel kitDialogue.log, jkring K-TALK-RING); KIT §101.10b / §98.20b in place; no private frame.
| check (built e5d74de1, each alone) | result |
|---|---|
| kit-flip-move Fold / iPad | ALL PASS 37 hosts, M1–M5 0 |
| kit-flip-fit Fold / iPad | F1/F3/F4 0 (105 cards each) |
| kit-hand · kit-hand-clip (6) · kit-talk-api · kit-title-fit | PASS · ALL OK · PASS · ALL PASS (rule 0, seal 0) |
| kit-plaque-toncut TALL / normal | 12/12 · 12/12 |
| kit-pick · kit-plaque-confirm · kit-plaque-face · kit-wear-plaque | ALL PASS · PASS · ALL PASS · ALL PASS |
| union gates: kit-hint-road-nghi 21840/0 · kit-evid-exact 92/92 · kit-tier-rows | PASS |
| one-core-guard · kit-std-scan | PASS · PASS |
LOOK (my shots DSF 1, looked at): iPad PEND_nfsum, rg_c1b_court_choice, Fold PEND_nfsum, PEND_rcpacc, PEND_cmBrawl — turned card off every face / name and off the event-stage story box (MAIN 219 gate met there). Note (not blocking, MAIN LOOK): Fold cmBrawl turned card keeps ~160 px of empty card below its 3 rows.
**talk_held (the new §95.6 talk scene), ONLY=talk_held ×5 + full run:** HER standing figure (right, the player) is MISSING in Fold 5 of 6 and iPad 5 of 6 runs (SUMMARY faces 1 instead of 2): an empty thin outlined frame stands where she is, and the turned card is placed into that space (Fold: top centre; iPad: x795–1022 over where her face goes). When she loads (iPad run 4 / keeper rerun) the card sits right of her face — fine. So M1–M5 = 0 is VACUOUS in most runs (no face to test), and a player with a slow figure load sees a broken frame.
### VERDICT: FAIL (1) → keeper B-KIT-ROWS-14
1. talk_held: her figure missing ~5/6 runs on both devices (empty outlined frame; the look gate cannot be proven). Root-cause why the second figure of the talk scene does not load / show in time (jktalk / kitScene fig of the player: path, lazy load, figx wait) — a figure that is not ready must use the kit figure fallback, never an empty outlined frame (law 10 «no broken look», law 9 kit part), and the turned card must re-place once she arrives (the r4 «replate after late stage re-lay» must cover a late FIGURE). Test: kit-flip-move must FAIL when a host has fewer measured faces than figures (no vacuous PASS); then ONLY=talk_held ×10 Fold+iPad with faces 2/2 and M1–M5 0.
Everything else ★ PASS-ready; on the fix I re-run only talk_held ×10 + kit-flip-move full + kit-hand + kit-talk-api.

## HANDOVER (01/12 ~21:40Z; B-RV-9 ROLLS at ctx ~39 %, START ~3 %, roll at 43 %; depth 6) — for B-RV-10 (Foreman B c6 session_01N1tNP5Utc2aqoXs6YzmfES opens it)
DONE: ★ PASS → LB-1: kit-label-net-rv9 40cd4d2b (R1, LANDED in lb1-25) · union kit-d-road-union-rv9 38635d10 = kit-d-focus + kit-hint-road-nghi + my 2 fixes (R2/R3, LANDED lb1-28, LIVE 3edaeb16).
FAIL out (wait for the fix sha, re-review only the asked scope):
1. flip-move r5 e5d74de1/ea69343b (keeper B-KIT-ROWS-14 session_01N1tNP36m2tKWQ7tgZU34Dm) — REVIEW 6: talk_held her figure missing ~5/6 runs. On fix: ONLY=talk_held ×10 (SHOTS=<scratch> DSF=1 ONLY='talk_held' node dev/test/kit-flip-move.js <index.html>; look: SUMMARY faces must be 2) + kit-flip-move full + kit-hand + kit-talk-api; everything else of r5 already PASS (table in REVIEW 6). FIRST in queue (unblocks talk chain, lc51-b, D units, E2 preg-taps).
2. kit-hint-winloss-u2 b93a382a → u3 fb990245 (B-KIT-D-2 session_01N1tNP5UoQ4JL9cEhCDFHcE) — REVIEW 5: 0-piece drop empties Bại row (kit-tier-rows T4, life-dependent: run kit-tier-rows ×4). Re-run the REVIEW 5 table on u3 after keeper OK + qc.
3. coop relive (B-COOP-THING-6 session_01N1tNP4uAapzXdYm6Rr5wMs → B-COOP-THING-7) — REVIEW 4: G1 week-step stall + G3 host-person change. On r2: thin-g ×10 (both swaps) 0 stalls / 0 G3, week-wait ×4, presence ×2, e2e, npm, one-core. Local: `cd coop/worker && npm install && npx wrangler dev --local --port 8787 --ip 127.0.0.1` (bg), `python3 dev/build/assemble.py` first; LIVE baseline Worker on :8788 from a LIVE worktree (symlink node_modules). BANHOA canonical-W split = LIVE family (don't FAIL on it).
QUEUE after (Foreman B c6 21:42Z order): plaque-kem restack (B-KIT-PK-2) → kit-hint-all-census f4335e27 (kit-hint-all FAILs on LIVE e3831aa9 itself: 27 options) → kit-face-tests-fix-2 f6ebaf10 (B-KIT-D-2: RV READY, keeper OK 20:12Z, qc B-QC-2 PASS 21:06Z on ad569de6; merge with flip-move r5 = only KIT.md keep both) → spk-face → coop relive r2.
LESSONS: (a) merge every unit on current LIVE first; built-only conflicts → `git checkout --theirs index.html sw.js` + `bash dev/site/build_site.sh` + `git checkout origin/main -- assets.json` (the local build rewrites assets.json — never commit it); (b) cross-unit: before PASS, `git merge-tree --write-tree --name-only` the unit against every other READY unit — two kit units touching the same reader = one-reader fault (my R3 found KIT_FACE_ROAD that way); (c) vacuous PASS: read the test's SUMMARY counts (faces/hosts), not only ALL PASS; (d) life-dependent tests (kit-tier-rows, kit-hint-all) — run ×3–4 alone; (e) handover push: use a cherry-pick loop (depth-30 shallow history makes `git rebase` replay others' commits) — script: fetch, `reset --hard origin/<ho>`, `cherry-pick <mine>`, drop conflict markers (append-only), push, retry ×5.
Takeover prompt must copy verbatim the ROLLOVER / LINEAGE / SLEEP lines of this seat's brief.
