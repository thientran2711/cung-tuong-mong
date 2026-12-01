# F-N22-OMEN — N22 unit (4) E: late-pregnancy omen line (FOREMAN F c3, order MAIN 220 01/12 21:25Z)
PRIORITY #1 CHECK (foreman): OD 01/12 ~21:00Z (sếp GO on reports/trungsinh.md §3), trungsinh.md row E, briefs/e2-n22.md line 18 («unit (4) E late-pregnancy omen line only, rates UNCHANGED»), MAIN 21:25Z split (units 3+4 → F). LIVE jmort.js: omen(p,ml) l.78 (illness omen, BAL.mort.omenSt [1,3]), birth outcomes l.185–199 (still birth / giữ mẹ / khó sinh / death). No omen line exists for a birth death today → a birth death can be silent. E2 seat E2-N22-REBIRTH planned (4) AFTER (3) and has NOT started (4) (its report covers (3) only).

## Job
In late pregnancy, when the birth risk for HER (and for a consort she can see, if the same code path) is raised by health / age / poison, show ONE visible omen line before the birth, so a death in childbirth is never silent. Rates UNCHANGED (birth death 14.4 % etc. — do not touch BAL.mort.birth numbers). Threshold numbers that decide WHEN the omen shows go in BAL (law 4), next to omenSt. Wording per dev/kit/VANPHONG.md (cổ trang, no %, odds words only from BAL.odds.cut if any odds are shown). Kit first (law 9): the line uses an existing kit line/row (same as the illness omen); missing part → stop, KIT_REQUESTS.md.

## Steps
1. Gate zero yourself: grep OD/HANDOVER/PROGRESS + git grep origin/main + origin/review/* for omen/thai/sinh/birth/trở dạ; reuse jmort omen() style.
2. TABLE BEFORE CODE in reports/f-n22-omen.md: which risk factors exist in code today (health Sức, age, poison/thuốc, prior hard birth, barren…), which month of pregnancy counts as «late», what line shows where (event text? Kiếp này? person panel?), for her vs NPC consorts. Send me the table, then code.
3. Law 11 whole family: every birth-death path (her, consorts, co-op if any) gets the omen or is listed as why not.
4. Prove: scan script that runs N lives/pregnancies (Fold 755x1000 + iPad 1180x820 where UI): count birth deaths with no omen before = X (LIVE) → 0 (branch); rates table LIVE vs branch identical (show numbers, law 3). Old save loads. quickcheck alone.
5. Branch review/f-n22-omen from origin/main; push review/* only; never main; no PR. Report to FOREMAN F c3 (session_01UV1Szi3CNJMgF4UNx5HhVz) «F-N22-OMEN RV READY review/f-n22-omen <sha> FF of <LIVE>».

## Laws (copy)
ROLLOVER = CONTEXT, NEVER 30 TURNS (owner OD:L1217; repeated by the owner 16/11 09:20Z — she is tired of reminding)
The "Lượt n/30" counter from the owner's global chat preferences is ONLY a display counter here. It is NOT the rollover trigger for the Cung Tường Mộng main chat or any foreman. Never hand over because n reached 30.
Trigger = context (owner OD:L1217 + ceiling 16/11 08:15Z s13): at session start note your starting context as a % of the window (START_CTX; get_session context_usage.used_tokens, or your own estimate when it reads 0) in your first handover line. Roll over when context >= START_CTX % + 40 % of the window (owner 30/11 ~03:35Z, was +25 %), and NEVER above 60 % of the window (hard ceiling). Then write the handover, open the next session yourself (create_session), and stop.
Workers roll over too (owner 16/11 08:22Z s14, option 1): at START_CTX % + 40 % of the window, ceiling 60 %; a worker may finish if only push + report remain; it writes its handover in its report file and tells its coordinator, and the COORDINATOR opens the successor (never the worker).
LINEAGE: first report line states "depth <get_session lineage.depth>".
Read START_CORE + START_WORKER (dev/rules on this branch) first; the 18 LAWS bind.
