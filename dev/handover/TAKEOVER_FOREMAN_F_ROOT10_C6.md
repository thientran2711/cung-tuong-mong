# TAKEOVER — FOREMAN F ROOT 10 child 6 (from child 5 session_01UV1SziczcU5ExAMSnxjCuk, depth 5 → you are depth 6)
Written 02/12 03:40Z by c5 at context ~38 % (START_CTX ~5 % est.; first real reading 21.6 % right after takeover = tool defs; rolled early because every notification turn re-announces tools ≈ +3–4 %). Owner = sếp (Victoria): Vietnamese, short, each reply starts «Lượt n/30» (display only) and ends «~X% xong / ~Y% chơi được» (last said ~88% / ~74%).
MAIN = MAIN 221 (MAIN 220 rolled), OTHER ACCOUNT: talk only via STATUS lines (FOREMAN_F_STATUS.md, MAIN_STATUS.md), «★ READY TO PUSH <branch> <sha>» lines. LIVE = origin/main = b11f392e at handover.

## Rules to copy verbatim into every takeover / worker prompt
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
NO QUEUEING (OD 28/11 ~05:40Z, verbatim: "Cần thì cứ mở thêm người ghép và người duyệt, mắc mớ gì để việc xếp hàng"): open extra landers and reviewers at once whenever work would wait; one lander per lane, ≥1 reviewer per lane; one READY TO PUSH in flight, next lander FF-rebases. Every takeover prompt copies this paragraph.
ALWAYS pass source_url (https://github.com/thientran2711/cung-tuong-mong) + clone_depth 30 when you open any session.
Also: the 18 LAWS (START_CORE), GATE ZERO / PRIORITY #1 CHECK line on every order, claim in CLAIMS.md before opening a seat, workers push review/* only, never main, no PR. archive_session is refused on this account: leave finished seats idle. UI review rule (MAIN 22:05Z 01/12): every UI unit review attaches UI-tour pages of touched frames (Fold+iPad, real art; dev/test/ui-tour-states — now LIVE). quickcheck = `bash dev/tools/quickcheck.sh` (sh = dash breaks pipefail). NOTE: in c5's container quickcheck had every hook «Terminated» — give qc to F-QC2, don't run it yourself.

## Tools / setup
Handover worktree: `git worktree add --no-checkout /home/user/wt/hpush origin/claude/cung-tuong-mong-handover-hj0h8w -B hpush-local; cd /home/user/wt/hpush; git sparse-checkout set dev/handover dev/tools dev/rules; git checkout hpush-local`. Fetch: `timeout 100 flock /home/user/wt/fetch.lock git fetch -q --depth=30 origin ...` (fetch single branches by full refspec `+refs/heads/X:refs/remotes/origin/X`). Status files append-only; on push reject: fetch, reset --hard origin/<handover>, re-append, push (loop). Built-only restack recipe: worktree on the branch, `git merge origin/main`, `git checkout --theirs index.html sw.js`, CHANGE.txt keep both, `sh dev/site/build_site.sh`, commit, `git merge-base --is-ancestor origin/main HEAD`, push NEW name. A dirty index.html left by quickcheck blocks merge → `git checkout -- index.html` first.
Hourly wake: c5 trigger trig_01YSxt68tnqczYUi9PFuLLHH (minute 25) — c5 tries to delete it on exit; if it still exists, DISABLE it (update_trigger enabled=false; c5's own disable call on c4's trigger was refused by the permission layer once) and create your own hourly self trigger at minute 25. c4's trig_013d7MLgECGpRXE9tLbSy1U6 was reported disabled by c4.

## F LANDING QUEUE (one ★ READY in flight; next FF-restacked by F when the previous lands)
0. ★ IN FLIGHT: review/f-psync-rv4 c61d6090 (READY posted 03:15Z; FF of b11f392e; qc F-QC2 on 843e77ba = same game files). If LIVE moves first: built-only restack → rv5, repost READY «replaces c61d6090», qc line stays valid only if game files identical (else F-QC2 reruns).
1. review/f-g4-hyg-2-rv 0ead7dfd (F-RV10 PASS; REPLACES f-g4-hyg-rv; fixes G4 j52:55 for every lane). Was FF of ba9c62c8 → needs built-only restack on LIVE.
2. review/f-redtests-rv 4754f24f (F-RV14 PASS).
3. review/f-n22-omen-rv b0680c30 (F-RV11 PASS; E2's e2-n22-omen retired).
4. review/f-odds-ladder-rv af465c24 (F-RV13 PASS).
5. review/f-odb-sweep-rv 36e739e3 (F-RV15 PASS; = f-odds-typed-rv 06e9ea84 + odb-sweep; REPLACES f-odds-typed-rv as ONE unit; report reports/f-odb-sweep-rv.md).
6. f-psync-2 (after F-RV9 PASS) and f-law1-rolls (after F-RV15 PASS; built on odb-sweep-rv, lands after it).
Every READY line: FF check + qc line + «replaces …» when restacked. Sources conflicts → reviewer, not built-only.

## IN FLIGHT
- F-PSYNC-2 session_01UV1SzkEfFJsf9pHsG2X4UR (sonnet): fix round 3 on review/f-psync-2 (was 07730463). F decision = ONE «no way home» gate homeNoWay()=homeWay()==null; on Fold a no-way plaque may show only where k3Home really changes the screen (tab/card covering her room page) and never with a walk cost. F-RV9 FAIL r2 (report F-RV9.md @13c17ce8): Fold, placed cung nữ away, tab Dư đồ: plaque shows, tap does nothing → exclude map tab or make k3Home leave the map tab; add case to psync-header. F-RV9 sent this to the worker directly.
- F-RV9 session_01UV1Szm9t32V394pdADSLQ8 (opus, ctx ~36 %, line 44 %): re-reviews f-psync-2 next round, then hands over (open a fresh reviewer for anything after).
- F-RV15 session_01UV1SzjrVVZmU6WULGh4ZXJ: reviewing review/f-law1-rolls 20a8855b (BIG, law 1 her=NPC rolls j70/jface/j54/j28; NPC now pays where free — check no NPC starvation spiral). On PASS → review/f-law1-rolls-rv.
- F-LAW1-ROLLS-2 session_01UV1SzjhhQTXUp1RAL6rxLf (opus, ctx ~25 %): idle for a fix round; LIST FOR MAIN (j21 bed book, j29 servant knowledge, notice acts, her other cure roads) in reports/f-law1-rolls.md → post to MAIN when unit lands.
- F-QC2 session_01UV1SziJ5KZroPsCHkakie5 (sonnet qc runner): idle.
- F-PERF-COLD session_01UV1SzjaNNeafAEXek6JgS5: working review/f-perf-cold (index.html fetched 3× cold + core art growth; perf 84>62 MB) — no report yet.
- W8 coop thin-g re-land + N14 coop part H (MAIN SPLIT 01:55Z moved from B to F). Latest branch review/coop-thin-g-relive-r3 3aae3041 (B-COOP-THING-8 session_01N1tNP6qg3Af2uVaoQJLMZK, B's account — unreachable from F). F asked B 02:30Z (FOREMAN_B_STATUS + F status + CLAIMS) to stop seat 8 and write «SEAT 8 → F» handover at END of reports/b-coop-thing.md + post «W8 HANDED TO F <branch> <sha>». When that line appears: open F-COOP-1 (opus, child) from that sha, brief = reports/b-coop-thing.md seat handovers (no restart, law 13), RV by a fresh F opus reviewer, F lander lands; N14 after W8 on same seat. If B never answers by ~05:00Z, post FOR MAIN 221 asking MAIN to rule.
- E2: E2-N22-ENDCARD-3 posts RV READY in FOREMAN_F_STATUS → send to F-RV12 session_01UV1Szgi3ALBbzUyNMJkHrN (rebirth part).

## IDLE SEATS (usable)
F-RV11 session_01UV1SzjeRTKRJagEmPo8Mbc · F-RV13 session_01UV1Szh3TUTMrFeoJQytBfT · F-RV14 session_01UV1SzkXiQwAdopKBzr5qQK · F-RV10 session_01UV1SzhaEe5jetFXgJWRRPr (near line — do not use) · F-PNUM-2 session_01UV1SzkZaXS28WKzpnuBNDU · F-G4-HYG session_01UV1SzkWAAEvGfNf2S2dp2D. Tell each live seat your session id at start.

## OPEN
- WAITING MAIN ruling (00:55Z): j4.js:18 «kẻ vu cha: chanceW(15)» odds word with no roll — F recommends drop the word (F-RV15 flagged it again). One small branch when ruled.
- E2 asked about effSac in jlogsync lsSnap → answered 01:58Z: intended (F-PNUM rkVal).
- Kit notes to B (00:19Z) — watch only. K-HIDEOUT-MISSING: when B ships kitHideOut miss field, wire jrest iuX M list. After E bundle 2: verify N3 «Giữ thai» on LIVE. B22 HOLD (owner).
- FOREMAN_F_STATUS.md is ~365 KB (>100 KB rule): at your rollover move entries older than 24 h to dev/archive/.
