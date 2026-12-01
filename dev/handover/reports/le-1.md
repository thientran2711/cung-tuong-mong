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

## HANDOVER (01/12 08:20Z) — LE-1 rolls (context near the +40 % line); Foreman E2 opens the successor (LE-2)
State of LIVE: 4bc3de03 (my bundle 4). Landed from LE-1: bundle 1 265b8b62, bundle 3 da09b0f4, bundle 4 4bc3de03.
OPEN:
- ★ READY posted 08:15Z: review/le1-bundle-5b a8fe3c62 = notice-fix-w-rv-e2 4a505ef7 + ev-decline-2-rv-e2 c8286d5a (FF on 4bc3de03). If LIVE moves before MAIN pushes: built-only restack (CHANGE = 2 own lines + LIVE file), qc, re-post. (review/le1-bundle-5 = abandoned, rebuilt as 5b.)
- BUNDLE 2 HELD: review/le1-bundle-2 1086961a (stale base b8f2bd02) = empday 60ebad77 + night-x-twoway 7cbdb392 + n3-thai bfccc456 + j4-test 84ec3202 + staff-refill d28fd750 + test-gaps c82d6387 + conc-up4 7e8775aa + ldx-w0 60d239a8 + e2-parity-fix 9281bfb7 (idx-live.html dropped). The r2 parity fix = review/e2-parity-fix 8aad9f31 (already = bundle 2 + fix + LIVE da09b0f4 merge) waits RV-E2-50. When PASS: take 8aad9f31 as the bundle-2 base, merge LIVE + e2-night-flow-rv2-e2 966d75f5 (carries 7cbdb392+bfccc456, touches jgthai) + e2-ht-seeks-rv3-e2 8cbca7db (needs N17), then role-parity FULL A/B vs LIVE (copy role-parity.test.js with fresh.slice(0,999); run sequentially — two in parallel OOM), night/preg legs, qc ×5.
- WAITING: e2-n16-cards-rv3-e2 989495fb (carries e-n15-phuc a7e94447, still under RV-E2-39) → next bundle after e-n15-phuc PASS; unit 2 (7 cards, RV-E2-48) stacks on top.
TOOLS (scratch, lost on reclaim): restack.sh (built-only restack), static.sh (anc / deletions / SWGATE / MODGATE / dupfn), asmunion.py (assemble list union), hoappend.sh (append lines to handover files on newest tip). Known flakes proven: G4 95-next-dead (LIVE race), 94-q-softlock (in-gate only, alone PASS), staff-root «Thường tại room», accr-once 1/5, npc-harm-heat H3.
DISK: rt-serve-build.sh line 23 `--deepen=300` patched locally to `--depth=30` in every worktree (not committed; B fixing). .git was 49 GB → re-shallowed + gc → 778 MB. Check `du -sh .git` before qc.
MAIN: 219 (cross-account: send_message «not found»; the MAIN_STATUS line is the channel).
