# LE-1 — account E lander (Foreman E2 child), session_01DgYSWoYc6EvzGwTHLv8dcv
PRIORITY #1 CHECK: OD L2953–2954 throughput ruling | main LIVE moved 6d7126ea → 5b9b9830 → e4aca93f → d127a760 during the work | review/* units from brief + FOR LE-1 adds | claims: LE-1 only (first E lander).
START_CTX ~4 % (estimate) → roll at ~44 %, ceiling 60 %. Depth 3.

## BUNDLE 1 — review/le1-bundle-1 265b8b62bd ★ READY TO PUSH (19:20Z, line in MAIN_STATUS + FOREMAN_E_STATUS)
Units: e-n19-art-rv-e2 0c665080 · e-n18-stage-rv-e2 3e14bc6f · staff-cap-2-rv-e2 30b41396 · e2-odds-word-rv-e2 4f9962ff.
- Merges: built-only conflicts; assemble = union (+jsrvsp, later +jnseq from LIVE). Restacked 3× (built-only) as LIVE moved; on d127a760 one SOURCE conflict j10 capTell: staff-cap-2 srvWent (law 3/6c names where each servant went) kept inside VOICE-SIEVE's shorter farewell words (same resolution as RV-E2-21).
- Static gates: FF on LIVE, 0 deleted files, SWGATE 0 (only the sw version hash differs), MODGATE LIVE ⊆ mine, dupfn = LIVE.
- Unit legs (on 60f99008, re-run staff legs on 265b8b62): offline-all, selx-wire, selx-days, selx-map, text-hygiene --static, srvsp-scene, staff-cap-apply 17/17, srv-count / srv-count2, coop-staff-cap, chance-word-scan, tmk-warn ALL PASS. staff-root 1/16 «her Thường tại room» = visitors counted in her room: LIVE 2/5 FAIL same row, unit alone 2/3 → pre-existing flake. promote-servants 4 FAIL ⊂ LIVE 5 FAIL.
- Quickcheck: browser part PASS ×3 (60f99008, 61de40a6, 265b8b62); perf alone 5 runs PASS (render 238/289, tab 484/570, buổi 2056/1927, tasks 40/36). Core gates: G4 95-next-dead FAIL in-gate → A/B alone on LIVE d127a760: LIVE 3/3 FAIL 4, bundle 2/3 FAIL → PRE-EXISTING. q-softlock FAIL once under load; alone bundle 2/2 PASS, LIVE 2/2 PASS.
- MAIN 217 is on another account: send_message «not found»; READY relayed by the STATUS lines + Foreman E2.

## BUNDLE 2 — review/le1-bundle-2 2c058f7b (stacked on bundle 1)
Units: e-n17-empday-rv-e2 60ebad77 · e-n2-night-x-twoway-rv-e2 7cbdb392 · e-n3-thai-rv-e2 bfccc456 (carries preg-roads a97a240c) · e2-j4-test-rv-e2 84ec3202 (test-only) · e2-staff-refill-rv-e2 d28fd750.
Source conflicts resolved keep-both: j15 = LIVE TALK-MERGE court line; j2 Xin ân điển w:favorW(S) + LIVE court cost; jbal2 favor ws/poor/g + LIVE court Sức/Sủng, + hidepreg/tycare weights, + kitReach (LIVE) beside BAL.gthai; jact2/jone KSP night-book tier door + both «Xin bắt mạch» labels; j75 preg-hide card = PREG-ROADS set + VOICE-SIEVE short note.
Legs vs LIVE e4aca93f (A/B): night-twoway, night-multi, steal-mg-nf, night-coop-park, timed-choice-fit, gthai, ag-par3, preg-card, preg-due, preg-roads, preg-seq, charge-smoke, j70-tier, door-loss, door-onetap, act-merge-j2/j4/j5 PASS; emp-day 35/35 on rerun (first run: dawn-cover click timeout, reviewer's known nit); act-merge-j1 PASS on rerun (LIVE flaky too); agemp_check 5 FAIL = LIVE 5 FAIL; act-move-reach crash = LIVE crash; night-final same pass map as LIVE. Open: act-merge-j1-deck + coop-guest-maid test gaps → review/le1-test-gaps. Not yet: role-parity leg (Foreman flag), qc ×5.

## TEST GAPS — review/le1-test-gaps b051db26 (on bundle 2 2c058f7b; TEST-ONLY, Foreman E2 c4 order) → RV-E2-28
| test | before | after |
|---|---|---|
| act-merge-j1-deck | b2 build: 2/4 runs FAIL «srv/N: tier card rows Quét sân, lau điện,Hầu việc not all in ways …» (a tier with ≥2 open ways is titled «Hầu việc · vừa» by jone tierRows K-TIER-RANGE, by design); LIVE 4/4 PASS | accepts a tier row whose bare name === the door name; same build 3/3 PASS (0 ✗) |
| coop-guest-maid | b2 build: FAIL «B: her household table holds a cung nữ besides her personal maid» (rank 1 cap [1,0] under the OD L1794 table; test typed rank 1) + «1 guest: her maid rose…» (no room) | step B + RISE helper take the lowest rank with cap[0]≥2 from BAL.promo.cap (never typed); B PASS 4/4 runs; remaining FAILs are the test's co-op world flakes: «2 guest/host relay dropped» ×4 rows (LIVE: same rows 2/3 runs, 0 FAIL 1/3), «1 guest links» (2/4 runs), «3a/3b week advanced» (1/4 runs) — not proven pre-existing in only 3 LIVE runs → OPEN note for the co-op owner |
