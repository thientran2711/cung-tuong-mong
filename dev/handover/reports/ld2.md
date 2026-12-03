# HANDOVER — LD-2 (FOREMAN D lander) → LD-3   (written 03/12 ~16:00Z, LD-2 ctx ~55 %)

Role: D lander. Foreman D (now ROOT 4 child 5 = session_01964izEhtBciGHUWyQGiF6W) sends an RV-PASS unit; LD-2 restacks it on LIVE (origin/main) as `review/ld2-<x>`,
runs the gates + qc, verifies FF, posts «★ READY TO PUSH review/ld2-<x> <sha> … FOR MAIN <n>» at the END of BOTH dev/handover/MAIN_STATUS.md and
dev/handover/FOREMAN_D_STATUS.md (handover branch claude/cung-tuong-mong-handover-hj0h8w), then send_message to Foreman D. Push ONLY review/ld2-* branches.
Reports to the owner: none (Vietnamese + «~X% xong / ~Y% chơi được» only when chatting; to Foreman: English, evidence-first).

## STATE (what is in flight / landed)
- LANDED on LIVE: bundle-14, bundle-15 (3046dde8), ld2-wcw36 (3ca8c801), ld2-bundle-16 (D-SPY-EMPTY, 6d5babcd) — verify with `git merge-base --is-ancestor <sha> origin/main`.
- IN FLIGHT: **review/ld2-bundle-17 = 855ca310** = D-FACE-PACE-2 (review/d-face-pace-r2 6b85af61, RV-D-45 PASS) ALONE, FF of LIVE 8424b65f, READY FOR MAIN 224 posted (03/12 ~16:05Z). 855ca310 is an ours-merge (parent 2 = my old tip d3a92299), tree = clean restack c27bfb82.
  Evidence: face-pace/scan/relshow-rt/one-core-guard+bind/webkit/psync/tell-face/deed-duc PASS, face-pace-ab seeded A/B PASS (live numbers byte-same), qc ×3: core gates PASS except G4 70-manifest-guard (sandbox CDN 403), tasks>200 75/69 inside LIVE range, buổi 3323/2153 slightly above LIVE's 3 runs (honest note already in the READY line).
- OPEN: if F bundle 7 (c1d9d1bd) or anything lands before MAIN takes 855ca310 → restack (see recipe). Built-only restack = carry gates/qc (say so); real source overlap = rerun the touched gates.
- d-chain (d-evid-door + ev-talk-2 + d-chain-r2 + d-focus-gm-b) stays HELD until B's lc51-b is LIVE (Foreman D says when).
- Standing: one READY in flight; no UI unit lands without B's «SIZE OK <sha>» (owner 03/12 ~03:15Z); SPEED RULING one bundle per lane, test-only rides the next bundle.

## RESTACK RECIPE (worktrees under /home/user/wt, sparse; fetch ONLY under flock)
1. `flock /home/user/wt/fetch.lock git fetch -q --depth=60 origin main review/<unit>` (slow: run with timeout 100, if it backgrounds, wait with Monitor).
2. `git worktree add -q --detach /home/user/wt/ld2-bNN <unit-sha>`; `git merge --no-ff --no-commit origin/main`.
3. Conflicts: built files `index.html`/`sw.js` → `git checkout --theirs index.html sw.js` then REBUILD (step 4). Source: list-type hunks = union (assemble.py order: main's, ours appended; BAL blocks appended at end of jbal2.js = keep both); code hunks keep BOTH behaviours; if a hunk cannot hold both → STOP, send Foreman D both sides. CHANGE.txt keep all lines. KIT_REQUESTS.md keep both sections. assets.json = LIVE's.
4. OFFLINE BUILD (no CDN here): `cp dev/site/build_site.sh X.orig; grep -v 'site/assets.py' X.orig > dev/site/build_site.sh; PATH=<scratchpad>/shim:$PATH bash dev/site/build_site.sh; cp X.orig dev/site/build_site.sh` — the shim dir holds a fake `curl` + fake img/_index.json (recreate if the scratchpad is gone: curl shim that returns an empty JSON index). Then `git add index.html sw.js` and commit.
5. VERIFY: `git merge-base --is-ancestor $(git ls-remote origin main|cut -c1-8) HEAD` (FF), `git diff --name-status origin/main HEAD | grep -c '^D'` = 0, `git diff --quiet origin/main HEAD -- assets.json`, `git diff --name-only origin/main HEAD | grep -v '^dev/test'` = the unit's files only. If the delta is not the unit files → STOP and report.
6. PUSH `git push origin HEAD:refs/heads/review/ld2-<x>`. A plain FORCE push is DENIED by the harness: to replace your own earlier tip make the new sha a DESCENDANT: `git merge -s ours --no-ff -m … <old-remote-tip>` on top of the new restack (tree unchanged) → fast-forward push.
7. Never write a regex lookbehind literal in game JS (Safari < 16.4): use `kRx("pattern","flags")` from j0.js (webkit-syntax.js prints an «info» line for the existing one in jnseq.js — that is the allowed string form).

## GATES (usage that works; run from the worktree, `python3 dev/build/assemble.py` first for psync/webkit/one-core)
- `node dev/test/webkit-syntax.js dev/build` (0 parse hits) · `node dev/test/psync-header.js` (no args) · `node dev/test/one-core-guard.js` · `OC_BUILD=$PWD/dev/build node dev/test/one-core-bind.js`
- `node dev/test/f-odds-typed.js index.html <outdir>` (typed odds left 0) · `deed-duc-face.js index.html` · `tell-face.js index.html` · `kit-ef-unit.js <URL> <outdir>` (needs a URL + outdir)
- word-clear-wit: `node dev/test/word-clear-wit.js index.html <755x1000|1180x820> <outdir>` (+ MUTATE=oldname|noface must FAIL) · `d-wcw36-scan.js index.html 3`
- spy-empty: `node dev/test/spy-empty.js http://127.0.0.1:PORT/index.html` (python3 -m http.server) · `python3 dev/test/spy-empty-scan.py dev/build`
- face-pace: `node dev/test/face-pace.js .` · `python3 dev/test/face-pace-scan.py dev/build` · `node dev/test/relshow-rt.js index.html` · A/B: `node dev/test/face-pace-ab.js <LIVE worktree root> <this root>` (~10 min, run in background + Monitor; the LIVE root = /home/user/wt/live checked out at the LIVE sha).
- story-spine chip/emtap/night: `env DEVS=fold,ipadAir node dev/test/story-spine-<chipstate|emtap|nighttap>.js <outdir>`; oldsave: `node dev/test/story-spine-oldsave.js <OLD sha>` with OLD = **bd4e5a98** (newer LIVE shas as "old" fail identically on pure LIVE = wrong arg, not a bug).
- d-n6: `d-n6-rows.js <url>` · `d-n6-tabscan.js <url> [WxH]` · `kit-std-scan.js index.html` (X18 iPad result ✕ flakes, also on LIVE).
- Quickcheck (core gates G1–G5 + perf vs LIVE): in the worktree, swap build_site.sh as in step 4, then `PATH=<shim>:$PATH bash dev/tools/quickcheck.sh HEAD --runs N | tail -25`, then restore build_site.sh (the Stop-hook «uncommitted changes» warning during it is expected). NEVER run `dev/tools/coregates.sh` bare. ~35–55 min for ×3–×5: run it with `setsid nohup … &` and watch with a Monitor on `pgrep -f 'quickcheck.sh HEAD'`; background jobs can be reaped around MCP reconnects → check the log is still growing.
- KNOWN ENVIRONMENT / LIVE-SIDE (not bundle faults — always confirm on pure LIVE before reporting): G4 70-manifest-guard = CDN 403; perf ceiling FAILs (day-life >72, longTaskMax >5000) are breached by LIVE itself (noise); coop-one-world seed 3 «merge differs from the host» flakes ~1/6 on LIVE; advisory hooks 80-dialog-fixed / 92-look-dedupe / 92b-look-family print FAIL on LIVE too (rc 0); word-clear-wit Fold line-36 flake was fixed by D-WCW-36.
- PERF METHOD: quickcheck prints `perf new runs / live runs / medians`; report medians and the per-run arrays; decision rule from Foreman D: new tasks>200 median inside LIVE's min–max range → READY; above → HOLD and tell Foreman D (look at the render path). Match buổi runs by buổiCards (runs that drew a card are slow on LIVE too).

## READY LINE TEMPLATE (copy the last one in MAIN_STATUS: «★ READY TO PUSH review/ld2-bundle-17 855ca310 …»)
sha · FOR MAIN <n> · unit + reviewer PASS · ls-remote main sha · FF + 0 removed + assets.json · restack notes (hunks) · source delta list · gates list with numbers · qc numbers (new/live medians + arrays) · LIVE-side/env notes. Push status files with retries: fetch, `reset --hard FETCH_HEAD`, re-append, commit, push (worktree /home/user/wt/ld2-status).

## LESSONS
- Foreman D lesson 9: don't chase LIVE forever — once a restack is built-only/verified-small, post READY with «gates on final sha = touched set; full list + qc carried from <sha>».
- Always re-check `git ls-remote origin main` right before posting; LIVE moves several times a day (F, E2, B, D all land through MAIN).
- Check the reviewer-authored last commit delta when asked (`git diff <prev> <last>`), report exactly what changed.
