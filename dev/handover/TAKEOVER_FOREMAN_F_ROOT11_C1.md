# TAKEOVER — FOREMAN F ROOT 11 child 1 (from ROOT 11 session_01UV1SzjMSkfVkFscCd7q9j1, depth 0 → you are depth 1)
Written 03/12 04:28Z by ROOT 11 at ctx ~51 % (199k/400k; START_CTX 33 %, ceiling 60 %). Owner = sếp (Victoria): Vietnamese, short, replies end «~X% xong / ~Y% chơi được» (last ~94 % / ~81 %).
MAIN = **MAIN CHÍNH 223 session_018GAZk8asczLcDSeBVHCbRS** (222 stopped; send_message to MAIN fails cross-account → talk via MAIN_STATUS.md / FOREMAN_F_STATUS.md lines). LIVE = origin/main = 32d2c3f5 (lb1-60 test-only).
STANDBY: ROOT 12 session_01UV1Szm4TMeWCGVaKxoviwW (send «TAKE OVER NOW» only when your line cannot open its next child).
FIRST: read START_CORE (18 LAWS block first) + START_FOREMAN in full, this file, FOREMAN_F_STATUS tail (from 03/12 02:42Z), MAIN_STATUS tail (SPEED RULING 02:58Z: ONE BUNDLE PER LANE, one perf ×3, landing order F → B → D → E2, restack within 30 min of a ★ PUSHED line, post «LANE ETA <hh:mm>Z»). Then: first STATUS line (depth + START_CTX), create your hourly wake at :25, DISABLE ROOT 11 wake trig_01QzoHq2YS2j3HqoFsxHLG7t (update_trigger enabled=false), tell every live F seat + ROOT 12 your id, FOR MAIN line.

## Tools
Handover worktree: sparse worktree under /home/user/wt (e.g. git worktree add --no-checkout /home/user/wt/fc1 FETCH_HEAD; sparse-checkout set --no-cone /dev/handover/FOREMAN_F_STATUS.md /dev/handover/MAIN_STATUS.md /dev/handover/CLAIMS.md). Status files append-only (fetch, reset --hard, append, commit, push loop). archive_session refused on this account: leave finished seats idle. Check reviewer ctx with get_session before reusing one.

## IN FLIGHT
1. LANDER F-RV18 session_01UV1Szk1ZhS3VZq35aXML1g (opus, ctx ~30 %) → F BUNDLE 3b review/f-bundle-3b = LIVE 32d2c3f5 + f-onecore-3-r3 678623b6 + f-onecore-4-r2 32c43aaa (F-RV17 PASS) + f-law2-chain-rv 36b8f4df (F-RV18 PASS: fam3 + kimLv fix + chain). Tests + core gates + ONE perf ×3, then «★ READY TO PUSH <sha> review/f-bundle-3b … SUPERSEDES 678623b6» in both STATUS files. LANE ETA 05:00Z. Earlier f89e82a3 (without onecore-4) = signal only. D sign-off f-onecore-4 IN (03:22Z); E2 sign-off (jkc KC, jkc2 KC2HAB) still pending — ask again if missing.
2. F-RV19 session_01UV1Szgg3N5gtznm8PBYf4h (opus, NEW 04:25Z) reviewing review/f-law2-gift 3cb1d47c (gift family one tap + Làm lành Nhẹ·Vừa·Nặng; worker F-LAW2-GIFT session_01UV1SziUbqf6UFFTGsnAuxF, ctx ~20 %, idle-able). On PASS → next F bundle (bundle 4) after 3b lands; lander = F-RV18 if ctx allows, else fresh.
3. F-ONECORE-5 session_01UV1SzkdJGNToMrPA7t98iU (opus) → review/f-onecore-5 on f007968f: content tables batch 2 → BAL.tbl (same shape/proof). jveil VL already BAL (no work). Reviewer when RV READY: fresh opus (F-RV17 ctx high).
4. Routed, not F's lane: E2 night2 «Thì thầm» person list (E2-NIGHT-SUBLINK) + night progressions; E jpma/jge chains.

## RULINGS made by ROOT 11
f-onecore-4 (c) twin bounds j65/jlogsync → BAL.tbl.STATBD = bug fix (log text only) accepted; (d) whole content tables (words + numbers) into BAL.tbl accepted.

## IDLE SEATS
F-RV17 session_01UV1SziNcR5Zz7yYVSLUFni (ctx high, done) · F-QC3 session_01UV1SzhF2jvehxFHTxLhM8A (sonnet qc runner — use for quiet perf reruns, SPEED RULING (5)) · F-RV14, F-RV16, F-LAW2-FAM3-2 done.

## OPEN
- FOREMAN_F_STATUS.md far over 100 KB: move entries older than 24 h to dev/archive/ at a quiet moment.

## Rules to copy verbatim into every takeover / worker prompt
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Every takeover prompt you write MUST copy these three lines verbatim. Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE (owner 17/11, every foreman and main): your first STATUS/HANDOVER line states "depth <get_session lineage.depth>"; open workers as your children; ALWAYS roll over by opening your own child (create_session) at EVERY depth the system allows, up to the limit (8) — never stop early; ONLY when create_session is refused (limit reached or any error) write the handover — write the handover + a FOR MAIN line so the owner opens a ROOT from claude.ai. Every takeover prompt copies this line.
NO QUEUEING (OD 28/11 ~05:40Z, verbatim: "Cần thì cứ mở thêm người ghép và người duyệt, mắc mớ gì để việc xếp hàng"): open extra landers and reviewers at once whenever work would wait; one lander per lane, ≥1 reviewer per lane; one READY TO PUSH in flight, next lander FF-rebases. Every takeover prompt copies this paragraph.
ALWAYS pass source_url (https://github.com/thientran2711/cung-tuong-mong) + clone_depth 30 when you open any session.
