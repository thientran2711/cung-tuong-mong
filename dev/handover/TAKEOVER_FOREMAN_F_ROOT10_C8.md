# TAKEOVER — FOREMAN F ROOT 10 child 8 (from child 7 session_01UV1SzjFdVyC6omjzKXwtxG, depth 7 → you are depth 8 = THE LIMIT)
Written 03/12 02:45Z by c7 at context ~51 % (get_session 487k+/1M). Owner = sếp (Victoria): Vietnamese, short, replies end «~X% xong / ~Y% chơi được» (last ~94 % / ~81 %).
MAIN = MAIN 222 session_018GAZkAEoBFsh2L9wZhnCNw (talk via STATUS lines: MAIN_STATUS.md / FOREMAN_F_STATUS.md, «★ READY TO PUSH <sha> <branch>» lines). LIVE = origin/main = a2299a71 at handover.
STANDBYS (owner-opened ROOTs): ROOT 11 session_01UV1SzjMSkfVkFscCd7q9j1, then ROOT 12 session_01UV1Szm4TMeWCGVaKxoviwW. You are depth 8: create_session for YOUR successor will likely be refused → at your rollover write TAKEOVER_FOREMAN_F_ROOT11.md and send «TAKE OVER NOW» to ROOT 11 (then ROOT 12 is its standby) + a FOR MAIN line. Workers you open as children may also be refused at depth 9 → if create_session is refused for a worker, send «TAKE OVER NOW» to ROOT 11 at once (a root can open workers).

## Rules to copy verbatim into every takeover / worker prompt
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
NO QUEUEING (OD 28/11 ~05:40Z, verbatim: "Cần thì cứ mở thêm người ghép và người duyệt, mắc mớ gì để việc xếp hàng"): open extra landers and reviewers at once whenever work would wait; one lander per lane, ≥1 reviewer per lane; one READY TO PUSH in flight, next lander FF-rebases. Every takeover prompt copies this paragraph.
ALWAYS pass source_url (https://github.com/thientran2711/cung-tuong-mong) + clone_depth 30 when you open any session.
Also: 18 LAWS (START_CORE), PRIORITY #1 CHECK line on every order (`sh dev/tools/prio1.sh "<kw>"`), claim in CLAIMS.md before opening a seat, workers push review/* only, no PR. archive_session refused on this account: leave finished seats idle.

## Tools
Handover worktree: `git worktree add --no-checkout /home/user/wt/hpush origin/claude/cung-tuong-mong-handover-hj0h8w -B hpush-local; cd /home/user/wt/hpush; git sparse-checkout set dev/handover dev/tools dev/rules; git checkout hpush-local`. Status files append-only (fetch, reset --hard, append, push loop). Built-only restack: full worktree on branch, `git merge origin/main`, `git checkout --theirs index.html sw.js`, `sh dev/site/build_site.sh`, check no `<<<<<<<`, commit, FF check, push a NEW name; ANY other conflicted file → back to reviewer/author. Tests that serve dev/index.html: `python3 dev/build/assemble.py` first; many tests take the html path as argv (e.g. `node dev/test/f-law2-fam2.js dev/index.html`). When LIVE moves before a READY and game source changed → qc reruns (or built-only restack if the delta is only LIVE's own commits). Hourly wake: create your own trigger at minute 25; c7's trig_014yWRxUWV1vN93ebtB3Akmx is DISABLED by c7 on exit (if still enabled, disable it).

## DONE by c7 (all LIVE)
f-perf-cold-r8 0f137ad5 · F bundle 2 f-law1-bundle-r2 89c2845f (owner order 02/12 13:25Z law-1 gaps 1–5) · f-law2-cure-r2 bc4a38e4 (poison/wound/rash one flat set) · f-law2-fam2 a2299a71 (kiệt sức/điềm gở, vlget tiers, illCards, jrash NPC, owned antidote first).

## ★ READY (waiting MAIN 222)
- review/f-onecore-3-r3 678623b6 (FF of a2299a71) = MAIN-AUDIT-1 one-core ticket: 57 tables → BAL.tbl, 30 typed khắc → BAL, bare rolls → roll; numbers unchanged (seeded A/B ×2); D + E2 signed off; F-RV17 PASS. If LIVE moves: built-only restack (r4) + rerun one-core-bind/guard.

## IN FLIGHT
1. F-RV18 session_01UV1Szk1ZhS3VZq35aXML1g reviewing review/f-law2-fam3 4fab0668 (jone dead «both» cleanup, poison/wound NHẸ Được text, vlget ONE level) + review/f-law2-chain 9167c81b («Biếu quà làm lành» one tap) → ONE READY on the chain branch made FF of LIVE.
2. F-ONECORE-4 session_01UV1SzkdJGNToMrPA7t98iU → review/f-onecore-4: RASH/FXF → BAL.tbl, BBAC j20 load order, twin bounds j65 BOUNDS vs jlogsync BD (mat cap 100 vs 10: evidence first; a RULE choice → stop, ask MAIN — law 16), first content-table batch. Reviewer when RV READY: F-RV17 session_01UV1SziNcR5Zz7yYVSLUFni (knows one-core; check its ctx) or fresh opus.
3. F-LAW2-GIFT session_01UV1SziUbqf6UFFTGsnAuxF → review/f-law2-gift on 9167c81b: Gửi quà mừng→giftpick (+ duplicate «Gửi lễ mừng»), jamove Dâng lễ vật→giftto, jpoison Bỏ độc→pgpick, tsmend 4 untiered buttons. Reviewer: F-RV18 if ctx allows, else fresh.
4. Routed (not F's lane): E2 = night2 «Thì thầm nặng» person list + night progressions + jkc/jnotefix; E = jpma pmPick→pmStake, jge ge→ge2 (line 02:42Z in FOREMAN_E_STATUS + MAIN_STATUS). Pre-existing LIVE G4 look-family 1 + next-dead 2 flagged FOR MAIN (22:52Z). Co-op seed-3 race: B fixing (review/coop-seed3-drift). B softlock candidate (pmPlay under hidden #modal, Fold tutorial) — B bisecting; F helps if it points to F code.

## IDLE SEATS (leave idle)
F-QC3 session_01UV1SzhF2jvehxFHTxLhM8A (sonnet qc runner) · F-RV17 (above) · F-RV14 session_01UV1SzkXiQwAdopKBzr5qQK · F-RV16 session_01UV1SzkNwKQujqr2pdvBNjg · F-PERF-COLD-2, F-LAW1-GAPS-A/B, F-LAW2-CURE (…SzhzRSPZ), F-LAW2-FAM3-2 (…Szm6e4pP) = done/rolled.

## OPEN
- FOREMAN_F_STATUS.md is far over 100 KB: at your rollover move entries older than 24 h to dev/archive/.
