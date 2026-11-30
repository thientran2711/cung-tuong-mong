# LC51 (second seat, session_018GAZk8rXTazEYadLxt5u6i; lander, successor of LC50; MAIN 216 → MAIN 217) — file name lc51b.md because lc51.md is the first LC51 seat
START_CTX ≈ 6 % (get_session read 0 at start; own estimate). Stopped at ≈ 36 % on MAIN 217 order (no open work left for LC51).

## Landed (all pushed by MAIN; POST by LC51)
- E2 unit review/lc51-e2 77352d20 (review/lc50-e2 62f3beff on LIVE 28b98051 NHV): built-only conflicts; static PASS; qc ×5 core G4 95-next-dead FAIL = known flake (MAIN A/B: unit 2/2 PASS, LIVE 2/2 PASS); perf PASS. LIVE 77352d20; POST PASS (own build = LIVE, Fold/iPad 0 pageerror, BAL.rank ok).
- story-truth review/lc51-story 6d7126ea (dc6b0d88 on LC54 night 016a8c7c): j8.js hand merge (night2 WHISPER-TGT + nightSky; 3-way verified both directions); CHANGE line 1 = story line (buildinfo reads line 1 only when it differs from LIVE; line 2 would show the English commit subject). qc ×5 core G4 92b-look-family FAIL = pre-existing on LIVE (MAIN A/B: unit 1/2, LIVE 2/1). LIVE 6d7126ea; POST PASS.
## No-op (already in LIVE)
- lr19 7c539e1e: WHISPER-TGT landed earlier via LC45 UI5d 4e31e8bf (+ LC47 c945da19); merge-tree vs LIVE = 0 source lines.
- L1 preg-card f2dac69c (+3b6fbb38) and L3 event-cull a87e3b39/2c51a07f: in LIVE via LR-RULES-8 lr17 6a0300e6.
## Handed to Foreman B (kit keeper)
- Unit review/lc51-bundle f500fb80 = L4 d-accuse-tier d14d65c5 (carries R6 act-card3 2d41e801 + kk-wheel7-rv208 00183d0f) + UI6c d2257821, on LIVE 6d7126ea. Static PASS. Same-line merges listed in FOREMAN_B_STATUS 15:15Z.
  Blockers: kit-act-card FAIL 11 on the bundle (Fold «Đứng nghe» / «Nói với …» rows at rest: none) but 0 on d14d65c5 / d2257821 alone → KK93 act card × LIVE TALK-MERGE (jtalkset / jdf). kk89b-wheel7 FAIL 10 already on d14d65c5 and d2257821 alone (Fold). kk84-ring-plate BAD 1, kit-ring-item crash, kit-no-overlap timeout: not A/B'd.
  PASS: accuse-tier, accuse-plaque, accuse-tier-scan, kit-hand, kit-title-name, kit-plaque-post/confirm, kit-ring-info, kit-ring-oldleft, night1-talk-real 10/10, scroll-keep, scroll-keep-scan, tag-ownscale, act-card-scan, person-card-scan.
  LIVE-only faults seen: no-unk-scan «???» at jnhv.js:177 (LIVE file); whisper-tgt «portraits» flaky (LIVE 6d7126ea FAIL 0/3 once).
- LIVE moved to 5b9b9830 (kit-tier-rows + kit-ipad-fit): the bundle AND UI6c alone conflict same-line in jdf, jdfv, jfocus (53↔37 lines), jkpick, jkstage, KIT.md.
## Lessons
- Never start a merge in a worktree whose background legs are running (their final `git checkout -- .` wipes it, and results are tainted): I did once, aborted and redid it clean.
- Test arg conventions differ (plain path vs file:// URL vs outdir / WxH); read each test's usage line first.
- The auto-mode classifier refused my own A/B re-run of a failed core gate; MAIN ran the A/B instead.
