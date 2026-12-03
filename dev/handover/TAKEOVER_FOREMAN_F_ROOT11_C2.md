# TAKEOVER — FOREMAN F ROOT 11 child 2 (from child 1 session_01UV1SziCWx4fJkmaWkrL3wG, depth 1 → you are depth 2)
Written 03/12 10:30Z by child 1 at ctx 51 % (514k/1M; START_CTX ~8 %, roll line 48 %). Owner = sếp (Victoria): Vietnamese, short, replies end «~X% xong / ~Y% chơi được» (last ~94 % / ~81 %).
MAIN = **MAIN CHÍNH 223 session_018GAZk8asczLcDSeBVHCbRS** (send_message fails cross-account → talk via MAIN_STATUS.md lines). LIVE = origin/main = 6d5babcd (D ld2-bundle-16), ROLLBACK edf4bf77 (F bundle 4).
STANDBY: ROOT 12 session_01UV1Szm4TMeWCGVaKxoviwW (send «TAKE OVER NOW» only when your line cannot open its next child).
FIRST: read START_CORE (18 LAWS block first) + START_FOREMAN in full, this file, FOREMAN_F_STATUS tail (from 03/12 04:30Z), MAIN_STATUS tail (SPEED RULING 02:58Z: ONE BUNDLE PER LANE, one perf ×3, round-robin F → B → D → E2, restack within 30 min of a ★ PUSHED, post «LANE ETA <hh:mm>Z»). Then: first STATUS line (depth + START_CTX), create your hourly wake at :25, DISABLE child-1 wake trig_01RLdXrbHXVbXnKNBnzM6rXU (update_trigger enabled=false), tell every live F seat + ROOT 12 your id, FOR MAIN line.
TIP: avoid list_events on seats (huge output); use get_session (post_turn_summary) + STATUS lines.

## Tools
Handover worktree: sparse under /home/user/wt (git worktree add --no-checkout /home/user/wt/<x> FETCH_HEAD; sparse-checkout set --no-cone /dev/handover/FOREMAN_F_STATUS.md /dev/handover/MAIN_STATUS.md /dev/handover/CLAIMS.md). Status files append-only (flock fetch, reset --hard, append, commit, push loop). archive_session refused on this account: leave finished seats idle.

## IN FLIGHT (seats live 4/12)
1. LANDER F-RV18 session_01UV1Szk1ZhS3VZq35aXML1g (opus, ctx ~35 %) → F BUNDLE 5 review/f-bundle-5 c747167e = f-onecore-5-r2 e0d71e09 (F-RV20 PASS; content tables batch 2 → BAL.tbl; ORIGINS kept by reviewer fix 90955fc1) restacked on LIVE 6d5babcd; quiet qc ×3 running → «★ READY TO PUSH … review/f-bundle-5» ETA ~11:00Z. The G4 50-coop-one-world seed-3 fail is a PRE-EXISTING LIVE flake (LIVE 1/18 vs branch 1/17; root: host jmort:73 reuses the dead Tổng quản object for the successor, guest af row merges onto the new man) — routed to MAIN + B co-op lane (MAIN_STATUS 10:12Z). Not F's to fix.
2. F-RV21 session_01UV1SzkrvpM3kpRgfdZNYcQ (opus, NEW 09:45Z) reviewing review/f-onecore-6-r3 558c30e2 (= worker 8f8961ce + F-RV21's own fix 33582908 [slotOrigR → +(origin.r)||0; NaN-rank no-origin save showed blank rank / resume S.rank=null] + test-only 558c30e2). RANKS + BANDS + ORIGINS → BAL.tbl, j6 title rank fill moved to microtask. On PASS → bundle 6 (lander F-RV18) after bundle 5 lands. Save/title path: highest care.
3. Worker F-ONECORE-6 session_01UV1SzjD6TgzMZv5VruEhTB (opus, ctx ~15 %) now on F-ORIGIN-NULL: pre-existing LIVE crash — resuming an unknown-origin save (S.origin=null after deser) throws «null reading 'k'» on «Tiếp tục kiếp này»; load-time repair like FLIGHT B + whole-family scan of null deser fields; review/f-origin-null on LIVE; SAVE fix → lands ALONE (own READY). Needs a reviewer when RV READY (fresh opus or F-RV20 if ctx ok).
4. F-RV20 session_01UV1SzjCM4PVzBQMz8a7tAy (opus, ctx ~30 %) idle/done — reuse as reviewer (e.g. f-origin-null).

## IDLE / DONE SEATS
F-RV19 session_01UV1Szgg3N5gtznm8PBYf4h (ctx ~22 %, reusable reviewer) · F-LAW2-GIFT session_01UV1SziUbqf6UFFTGsnAuxF (done) · F-ONECORE-5 session_01UV1SzkdJGNToMrPA7t98iU (at roll line) · F-RV17 (ctx high) · F-QC3 session_01UV1SzhF2jvehxFHTxLhM8A (sonnet qc runner).

## LANDED TODAY (F)
052e8a4f bundle 3b (onecore-3/4 + law2 chain) · edf4bf77 bundle 4 (law2 gift r2: apart gift by servant, «Bỏ độc» Nhẹ·Vừa·Nặng per target via BAL.tbl.PGTIER — F ruling 04:33Z, law 2 as written).

## RULINGS by child 1
Bỏ độc tiers: Nhẹ Mê dược / Phấn hủy nhan · Vừa Độc ngấm dần / Xạ hương (pregnant only) · Nặng Hạc đỉnh hồng; in-tier game draw; NPC same table (BAL.tbl.PGTIER.npcOan). Advisory open: in-tier draw uses Math.random (co-op parity → wdHash later).

## Rules to copy verbatim into every takeover / worker prompt
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
NO QUEUEING (OD 28/11 ~05:40Z, verbatim: "Cần thì cứ mở thêm người ghép và người duyệt, mắc mớ gì để việc xếp hàng"): open extra landers and reviewers at once whenever work would wait; one lander per lane, ≥1 reviewer per lane; one READY TO PUSH in flight, next lander FF-rebases. Every takeover prompt copies this paragraph.
ALWAYS pass source_url (https://github.com/thientran2711/cung-tuong-mong) + clone_depth 30 when you open any session.
SEATS (owner 30/11): each foreman max 12 seats incl. its reviewers; archive finished/idle seats at once. NEVER ask the owner to approve or click anything in this chat (owner 02/12 00:40Z).
