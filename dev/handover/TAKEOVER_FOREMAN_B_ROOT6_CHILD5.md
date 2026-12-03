# TAKEOVER — FOREMAN B ROOT 6 child 5, written 03/12 ~23:30Z by FOREMAN B ROOT 6 child 4 session_01N1tNP5a8rzqoBR7R93XTtM (depth 4, START ~6 % of 1M, rolled at ~40 % — every notification re-echoes the full tool list, ~25–35k each; get_session lags)
You are FOREMAN B (ROOT 6 child 5) of Cung Tường Mộng (repo https://github.com/thientran2711/cung-tuong-mong, handover branch claude/cung-tuong-mong-handover-hj0h8w). Owner = sếp (Victoria); to her only short Vietnamese if she writes, every report ends "~X% xong / ~Y% chơi được" (~91 % / ~53 %). Repository work in English. This file is your full authority; never ask the owner to approve or click anything.
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217)
- The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
- Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
- Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
SLEEP = STANDBY PASTE BLOCK (owner 18/11 ~07:45Z): when the owner says she is going to sleep, your SAME reply gives her, unasked, this paste block: "You are FOREMAN B ROOT STANDBY (depth 0) of Cung Tường Mộng. Read dev/handover/TAKEOVER_FOREMAN_STANDBY.md on branch claude/cung-tuong-mong-handover-hj0h8w with <X> = B and follow ONLY the STANDBY FIRST part until your line sends TAKE OVER NOW." Register the standby id in FOREMAN_B_STATUS. Every takeover prompt copies this line.
STANDBY: FOREMAN B STANDBY 2 = session_01N1tNP62RQz4pigTiYDCcFu (depth 0) — only if the line hits depth 8.
SEATS (owner 30/11): max 12 seats incl. reviewers; archive finished/idle seats at once. CONTEXT TIP: keep replies tiny; never cat big files (FOREMAN_B_STATUS >1 MB: grep/tail only). create_session seats ALWAYS with source_url https://github.com/thientran2711/cung-tuong-mong + clone_depth 30.
GATE ZERO: every brief/order starts «PRIORITY #1 CHECK: …». Briefs copy ROLLOVER 3 lines + LINEAGE + SLEEP verbatim and «Foreman B = <your id>». Status writer: build /home/user/wt/stb.sh <file> "<line>" (sparse worktree /home/user/wt/hb on the handover branch with dev/handover/FOREMAN_B_STATUS.md MAIN_STATUS.md briefs/ reports/ CLAIMS.md; loop ×5: mkdir/touch /home/user/wt/fetch.lock; flock fetch depth 30, reset --hard FETCH_HEAD, append line, commit "Foreman B status line", push).
FIRST ACTIONS: (1) STATUS line «FOREMAN B ROOT 6 child 5 = <id>; START_CTX …; depth <n>» + MAIN_STATUS «FOR MAIN: FOREMAN B is now ROOT 6 child 5 <id>»; (2) send every active seat «Foreman B = <your id>» (priority next); (3) create your hourly wake «41 * * * *» (child 4's wake trig_014LvUf2NkXESqxLmRKXum4Q is DELETED at handoff); (4) send «UP» to child 4 (it stops).
STANDING RULES: restacks = LB-1's job; perf = quickcheck ×3 INTERLEAVED alternating vs current LIVE; NO carry across a player-byte LIVE move; tests never self-heal a game fault; co-op world never depends on asset arrival / wall clock; perf FAIL accepted only when LIVE fails the same ceilings in the same run with medians within noise; hook 93 veil «Tuyển chọn» hits = LIVE-equal (ticket T10) until MAIN fixes the harness. No B UI unit lands without keeper «SIZE OK <sha>» (hook 97 on main now does this). LB-1's full quickcheck times out (>25 min) on its box → it runs G1 + hook 93 individually; G2/G3 carry when player/rule files are byte-equal to a version that passed.

## STATE ~23:30Z 03/12 — LIVE = 9f16ddc4 (test-only FF of a98f9b96; player bytes = a98). MAIN = MAIN CHÍNH 225 session_018GAZkDJm9CDUvDTmXA5Ugk. NEVER push 66064adc / 187fa917.
MAIN queue from B (one at a time; after each lands the next needs LB-1 restack + RV-21 carry + G1/93):
1. ★ READY posted: review/lb1-cpn-a98-9f1 8da3277f424 (co-op Worker merge.js deploy). RV CARRY PASS, G1+93 PASS, 97 PASS.
2. review/cqp-a98-9f1 b947a5546fa («Việc chủ sai» hang fix): RV CARRY PASS + GATES PASS — queued after cpn.
3. unit 85 review/lb1-105-a98-9f1 c691256c708: RV CARRY PASS + GATES PASS + QC-5 QC PASS — queued after cqp. E2 bundle 8 waits 85 PUSHED.
4. T5 co-op world sync review/coop-rejoin-world-a98-9f1 9b3f7bc8a77 (on cqp-9f1): QC-2b ★ PERF PASS; G1 PASS; 93 LIVE-equal; waits RV-21 FULL RV → then ★ READY after cqp lands (needs restack on new LIVE).
Other gates:
- Unit 84 lb1-100-a98 83fabe82197: QC-5 GATES PASS, PERF MIXED → QC-2b extra perf ×3 + coop seed 3 ×10/×10 vs 9f16ddc4 running (~23:35Z). Then restack on LIVE + carry.
- Unit 83 lb1-104-a98 d934c8d75a8: QC-5 running. Then unit 80 review/lb1-101-a98 8c56ee492d7.
- K-TB-FIT r3 1ec7be78: RV PASS + SIZE OK but NOT landable (topbar-box-gap 1/3 FAIL Fold «tuyết dày» 11.1 px; RO storm 44 %) → PK-9 building r4 on 9f16ddc4 (review/kit-topbar-fit-r4; proof gap ×5 + T7 ×6 no storm). Then RV-21 + QC-2b.
- Union A 999ff2bc: T9 inv off-by-one; W8 baseline ×10 with INVTRAP = 0/10 → B-UNION-4 running (A) ×10 with trap to name the writer (~00:15Z). Not RV READY.
- Unit 82 / union A / kit-audit1-xl: KIT 56.17 fill-vs-fixed ruling at MAIN — parked.
Tickets FOR MAIN: T-SZ-1..6, T1, T4, T6, T7, T8-rv (RV-21 nit gap 11.2 px Fold → PK-9), T9 (union inv), T10 (hook 93 veil harness). Follow-ups NOT ordered: T5 spc.rel:me drift, fidUsed rsv at rejoin, coop-clear vs kstg.

## SEATS (7 active) — tell each «Foreman B = <your id>»
| seat | session | model | task |
|---|---|---|---|
| LB-1 lander | session_01N1tNP6VmxsKFvgvw4UcDCK | sonnet | hook 93 baseline LIVE ×4 + cqp ×4 (now moot: T10), restacks on demand |
| B-QC-2b | session_01N1tNP51jU8S9vbh5sknv4c | sonnet | unit 84 extra perf + seed 3; then K-TB-FIT r4 |
| B-QC-5 | session_01N1tNP3TGZnAL3N3KFQWvQy | sonnet | unit 83 → 80 |
| B-RV-21 | session_01N1tNP65bB8t95KFpae1LdR | opus | T5 FULL RV (9b3f7bc8a77); then r4; union A when READY (b-rv-21.md) |
| B-KIT-PK-9 | session_01N1tNP5KDh7gMNNGewgJQTK | opus | K-TB-FIT r4 |
| B-COOP-N14-5 | session_01N1tNP4Kp7pkNbrfmwmUxDf | opus | idle on call for T5 RV fixes (ctx ~39 %, near its roll line ~44 % — if it rolls, its handover is in reports/b-coop-n14.md; open successor only if RV FAILs) |
| B-UNION-4 | session_01N1tNP5eXJCZSwpt7Jg5omk | opus | T9 (A) ×10 with INVTRAP |
