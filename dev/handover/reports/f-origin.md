# f-origin — per-origin start stats from ONE table (report)

Worker F-ORIGIN session_01UV1SzkdKWr5NWbTn2RXRyk (opened by FOREMAN F ROOT 10 session_01UV1Szh118SyD3tP764hC8K), depth 1, START_CTX ~4 % of the 1M window (get_session reads 0; estimate).
Branch **review/f-origin** (v2 = F ruling B, restacked on LIVE 541d6edc, 01/12 ~00:10Z).

PRIORITY #1 CHECK: OD L1485 (16/11 ~23:08Z verbatim) + L2018 / L2020 + OD 30/11 ~05:40Z + ~14:40Z rows | main: start numbers typed in j1 ORIGINS[].o/th/hh + j2 start() base (Sủng 8, Danh 8, Bạc 60, Sức 80, Tài 30+R(50), Sắc 40+R(55), Tâm cơ 10+R(20), Đức 30) + j42 srvInit + BAL.orig.bd.o / BAL.orig.pf.o — not ONE table (law 4); arts per identity BAL.orig.art + sở đoản BAL.orig.doan already LIVE | review/balance-core-r3 8939c663: BAL.start per-origin table + origSet (dropped from LIVE by Foreman D «A + drop growth/start», 21/11, to protect HH reach; its numbers and history check REUSED here) | claims: CLAIMS.md «CLAIM per-origin start stats L1485 | review/f-origin | session_01UV1SzkdKWr5NWbTn2RXRyk».

## 1. Owner words (verbatim, they win)
- OD L1485 (16/11 ~23:08Z): «Không phải là cân bằng mỗi cái chỉ số tàu, phải cân bằng các cái chỉ số khác nữa, và nó phải phù hợp với đúng cái thân phận nữa.» (examples: Tể tướng high lễ nghi/Danh/Bạc; Đại tướng quân Sức/Múa; buôn muối Bạc high, Danh low; cung nữ low Danh/Bạc, high Tâm cơ/maid skills; thầy đồ nghèo Thơ/Tài; foreign princesses their land's arts).
- OD 30/11 ~05:40Z: «Câu 6, chỉ số khởi đầu theo xuất thân, mà cái này ta đã duyệt ngay từ đầu rồi mà. Tức là chỉ số ban đầu phải hợp với thân phận chứ.»
- OD 30/11 ~14:40Z: «… mỗi một thân phận sẽ có một cái chỉ số riêng, sẽ có những cái tài người ta giỏi riêng, hoặc là những cái tài người ta không có giỏi bằng …»
- L2018 / L2020 (20/11): each identity has 3–4 sở trường + 1–2 sở đoản ARTS — already LIVE (BAL.orig.art / BAL.orig.doan, origin × road); not touched here.

No conflict found between L1485 and L2020 / later rows: L2020 is about ARTS (3–4 strong, 1–2 weak, LIVE); the brief's «ONE strong + ONE weak subject per origin» is applied to the START STATS (best / weak per row), so both hold.

## 2. What changed (code)
| file | change |
|---|---|
| jbal2.js | `BAL.start.o` = ONE row per player origin (tt dtq muoi cn nc bd pf td ch thd cnv): sac/tai/tamco [lo,hi], duc, suc, danh, sung, bac, th, hh, thu (td), tin (cnv), best, weak; the BAL.start comment «Start VALUES are LIVE's» overwritten in place (law 14) |
| j1.js | ORIGINS keep key / name / rank / ally / text only (o / th / hh removed); new `origStartRow(k)` (branch without a row → its origin's row) + `origRoll([lo,hi])` (one R draw) |
| j2.js start() | every start number from `B0 = origStartRow(o.k)`; `apply(o.o)` gone; her own R draws stay in the old order (age, Bạc only for cnv, Tài, Sắc, Tâm cơ), but a seed does NOT build the same world as LIVE: j8 rstats now calls jagent agOrg for every new NPC consort (pick of clan + origin), which takes extra RNG draws, so rival names / stats differ from LIVE for the same seed (F-RV4 note (a)); robot arms are compared statistically, not life by life |
| j42.js | cnv ORIGINS entry: no o/th/hh; srvInit reads `BAL.start.o.cnv` (tin, Sủng, Danh, Bạc) |
| jorigins.js / jrd_pt.js / jbal.js / jbalpt.js | ORIGIN_BR.bd / pf keep no start number; `BAL.orig.bd` (o, th) removed, `BAL.orig.pf` keeps only r |

NPC consorts (F ROOT 10 GO 17:33Z): j8 rstats gives every NEW consort her origin row (agOrg), malice / rank on top (BAL.start.npc.base). Not changed: growth (stays dropped, D 21/11), arts / tứ đức (BAL.orig.art), roulette weights (BAL.orig.ow), any UI (the life card already prints Tài / Sắc / Tâm cơ / Đức / Danh / Thái hậu ưa / Bạc from S).

## 3. The table (v2 = F ruling B, 54cce3c7) — before (LIVE) → after, every stat, per origin
Before = LIVE start (Sắc 40–94, Tài 30–79, Tâm cơ 10–29, Đức 30, Sức 80, Sủng 8, Danh 8, Bạc 60 + the old ORIGINS deltas). After = the BAL.start.o row (ranges roll evenly). Bold = changed. Hoàng hậu = raw, before the court mood (unchanged).
v1 (bd9c3a25) moved points into Sức / Tâm cơ, which the nhập cung selection does not count → ban hoa at entry 28 % → 64 % in the long robot run (§6). v2 keeps BOTH the five-stat sum AND the selection base (.15 Sắc + .15 Tài + .05 Đức) of each origin = LIVE.

| origin | Sắc | Tài | Tâm cơ | Đức | Sức | Danh | Sủng | Bạc | Thái hậu | Hoàng hậu |
|---|---|---|---|---|---|---|---|---|---|---|
| tt | 40–94 → **37–76** | 30–79 → **45–75** | 10–29 → **13–26** | 30 → **45** | 80 → **70** | 33 | 8 | 210 | 5 | -15 |
| dtq | 40–94 → **70–93** | 30–79 → **25–55** | 10–29 → **13–26** | 30 | 100 | 23 | 8 | 140 | 0 | 0 |
| muoi | 40–94 → **52–92** | 30–79 → **35–64** | 10–29 → **18–31** | 30 | 80 → **75** | 8 | 8 | 380 | -5 | 0 |
| cn | 40–94 → **70–93** | 30–79 → **25–55** | 10–29 → **23–36** | 30 | 90 → **80** | 14 | 28 (LIVE 22–34) | 120 → **70** | 5 | 0 |
| nc | 40–94 → **60–94** | 30–79 → **30–59** | 10–29 → **13–26** | 30 | 80 | 38 | 8 | 180 | -15 | 0 |
| bd | 40–94 → **68–92** | 30–79 → **25–55** | 10–29 → **10–22** | 30 → **35** | 100 | 23 | 8 | 150 | -20 | 0 |
| pf | 40–94 → **60–94** | 30–79 → **30–59** | 10–29 → **13–26** | 30 | 100 | 28 | 8 | 170 | -15 | 0 |
| td | 40–94 → **47–87** | 45–94 → **55–84** | 25–44 → **38–51** | 30 | 80 → **70** | 14 | 18 (LIVE 15–21) | 130 | 0 | 0 |
| ch | 40–94 → **42–82** | 30–79 → **40–69** | 10–29 → **6–18** | 30 → **45** | 80 → **78** | 28 | 8 | 160 | 40 | -5 |
| thd | 40–94 → **42–82** | 50–99 → **65–94** | 10–29 → **13–26** | 40 | 80 | 8 | 8 | 80 | 0 | 5 |
| cnv | 40–94 → **68–92** | 30–79 → **25–55** | 10–29 → **0–12** | 30 → **35** | 80 → **90** | 2 | 0 | 6–11 | 0 | 0 |

Sủng cn / td: LIVE added the +20 / +10 through `apply()`, whose Sủng step is moved by the Emperor's trait; now the start value itself (= the LIVE mean).
NPC consorts: the row of their origin (agOrg: tt dtq ch thd td muoi), minus `BAL.start.npc.lift` (td Tài/Tâm cơ −15, thd Tài −20 Đức −10 = the player-only bonus LIVE never gave an NPC), personality (malice) and rank on top as before. Mean selection base of the NPC tú nữ = LIVE → the cut stays (§6).

### Best / weak stat per origin — and whether a player SEES it at the start (L1485 intent; F asked)
The start card «Thân phận kiếp này» shows Tài · Sắc · Tâm cơ · Đức · Danh · Thái hậu ưa · Bạc. Sức and Sủng are NOT on that card (Sức is in the HUD bars once in the palace).
| origin | best | weak | seen on the start card? | reason |
|---|---|---|---|---|
| tt Tể tướng | Đức 45 (lễ nghi) | Sức 70 | best yes · weak **no** (Sức) — Danh 33 / Bạc 210 high are seen | tutors and rites; a sheltered girl |
| dtq Đại tướng quân | Sức 100 | Tài 25–55 | best **no** (Sức) · weak yes; Sắc 70–93 reads high | riding, sword-dance; letters weak |
| muoi buôn muối | Bạc 380 | Danh 8 | both yes | richest, lowest status (L1485 exactly) |
| cn cung nữ được sủng hạnh | Tâm cơ 23–36 | Tài 25–55 | both yes; Danh 14 / Bạc 70 low seen | knows every servant, noticed for her looks |
| nc / pf công chúa | Sắc 60–94 | Tài 30–59 | both yes | court dance, foreign grace; Hán letters weak |
| bd công chúa Bắc Địch | Sức 100 | Tài 25–55 | best **no** (Sức) · weak yes | steppe: horse and bow |
| td tội thần | Tâm cơ 38–51 | Sức 70 | best yes · weak **no** (Sức) | noble schooling, then hard years |
| ch cháu gái Thái hậu | Đức 45 (+ Thái hậu 40) | Tâm cơ 6–18 | both yes | raised beside the Thái hậu; sheltered |
| thd thầy đồ nghèo | Tài 65–94 (Thơ) | Bạc 80 | both yes (Danh 8 too) | letters from her father; poor |
| cnv cung nữ tuyển | Sức 90 | Tài 25–55 (and Tâm cơ 0–12) | best **no** (Sức) · weak yes | commoner, labour; naive at court |
INVISIBLE AT START (Sức not on the card): tt weak, td weak, dtq best, bd best, cnv best. Under B the selection base forbids paying a weak stat with Sắc / Tài / Đức unless another of them rises, so for these the visible gap is carried by Sắc vs Tài (dtq/bd/cnv: Sắc high, Tài low). If sếp wants Sức shown on the start card, that is a KIT change (start card rows) → KIT_REQUESTS, not this branch.

### Balanced totals (no origin stronger overall)
Sum of the means of Sắc + Tài + Tâm cơ + Đức + Sức per origin = its LIVE sum (251 · cn 261 · dtq bd pf 271 · td thd 281), and the selection base = LIVE (19.7 · td 22.0 · thd 23.2). Script check: no origin ≥ another on all nine start stats.

## 4. Old saves
`BAL.start.o` is read only inside `start()` (a NEW life) and srvInit (a new / re-seated maid start). A save keeps its own `S` (sac, tai, …) and never passes there. Test 4 serialises a life, rewrites every BAL.start.o row (Bạc 999, rest 7), loads the save: same stats. ORIGINS / ORIGIN_BR objects in old saves (S.origin) still carry their old o/th/hh fields — nothing reads them (grep: only j2 start read o.o / o.th / o.hh).

## 5. Tests (dev/test/f-origin.js — PASS 13/13)
1 a full row for every player origin (11) · cnv tin range · no ORIGINS / ORIGIN_BR start number (law 14) · start() / srvInit type no start number and read BAL.start.o (source check) · 2 every forced new life starts on its row (12 seeds × 11 origins) · 3 sums = LIVE sums ±1.5 · selection base = LIVE ±0.2 · best above / weak below the all-origin mean · no origin dominates · 4 old save unchanged · 5 no page errors.
Other gates on the build (NEW vs LIVE): one-core-guard PASS / PASS · ag-taimat2 16/16 PASS / PASS · origins / origin-arts / bd-legacy-save / inv-origin crash the same way on LIVE (args or LIVE bug, not this branch); old-save gates of this branch = f-origin test 4.

## 6. Robot lives
### Short lives (brief: a few buổi each) — `node dev/measure/forigin-life.js <index> <out> 3 6` (3 seeds × 11 origins, sensible bot inpage5 + inty, 6 buổi, fresh page per life)
Ran (3 seeds × 11 origins × 6 buổi, fresh page per life) on the first base; the second run on LIVE d127 was not repeated (machine load). The bot plays the same first choices on both builds (start Sủng / Danh / Bạc unchanged); stall at the first night mini-game for dtq / cn / pf / bd on BOTH builds (it 4000, harness, kit ✕ result screen). Data: start stats = §3; nothing else differs in the first buổi.

### Full lives — HH reach + ban hoa at entry (land guard; F c1: relative to LIVE). runb.js sens + inpage6 + instudy, HHSTOP=1, seeds 21 + 22 × 20 lives per arm
PLAINLY: LIVE itself is under 25 % HH in this harness (the inpage6 bot is cut at the nhập cung selection in about half its lives on every build), so the guard is read RELATIVE to LIVE.
| run | arm | lives | HH (rank 7) | ban hoa at entry | HH among lives that passed |
|---|---|---|---|---|---|
| v1 (bd9c3a25, stopped) | LIVE d127a760 | 18 | 8 (44 %) | 5 (28 %) | 8/13 |
| v1 | branch v1 | 36 | 8 (22 %) | 23 (64 %) ✗ | 8/13 |
| **v2 = B (54cce3c7)** | LIVE 265b8b62 | 40 | 12 (30 %) | 20 (50 %) | 12/20 |
| **v2 = B** | branch v2 | 40 | 9 (22 %) | 22 (55 %) | 9/18 |
v2 Fisher exact (two-sided): HH p 0.61 · ban hoa p 0.82 · HH among passed p 0.74 → no real gap (v1's ban hoa jump p≈0.02 is gone).
Per origin [lives, ban hoa, HH] — LIVE: ch 5/3/2 · cn 6/2/1 · dtq 6/3/3 · muoi 6/5/0 · nc 4/0/3 · td 4/3/1 · thd 4/0/2 · tt 5/4/0; branch: ch 5/3/0 · cn 6/3/3 · dtq 6/5/1 · muoi 7/5/0 · nc 4/0/2 · td 4/3/1 · thd 4/0/1 · tt 4/3/1 (3–7 lives per origin: no per-origin verdict possible).

### Selection only — `dev/measure/selx-fair.js 40` (real 3 days, 4 profiles, 160 lives per arm), LIVE 265b8b62 vs v2
kept skip .47/.42 · fair .72/.80 · good .88/.95 · best 1.00/1.00 · overall .77/.79 · cut (4th kept) p50 77/77.
Per origin kept LIVE → v2 (n): ch .76→.88 (25/17) · cn .85→.83 (27/30) · dtq .74→.72 (31/32) · muoi .69→.68 (29/34) · td .75→.85 (16/20) · thd .95→.88 (20/17) · tt .58→.90 (12/10).
(v1 for comparison: cut 76.5→77.8; margin score−cut dtq 4.8→2.4, cn 5.9→1.5, muoi 6.1→2.9.)

## 7. Open / for F ROOT 10
- j8 rstats fallback (co-op guest / an origin without a row) still uses the old typed NPC start numbers (40+R(55) …): one-core follow-up, not this branch (F-RV4 note (b)).
- HH-reach guard: §6 — v2 within noise of LIVE (relative guard, F c1).
- Start screen: the life card shows Tài / Sắc / Tâm cơ / Đức / Danh / Thái hậu ưa / Bạc (no Sức, no Sủng) — unchanged, it prints S. Shots (before = LIVE / after = v2 re-shot on 541d6edc 01/12, looked: dtq Fold;, Fold 755x1000 + iPad 1180x820, 11 origins): 44 JPEG, before / after × Fold 755x1000 + iPad 1180x820 × 11 origins, CDN https://ctm-img.victoria-tntt.workers.dev/img/_review/f-origin/<before|after>-<fold|ipad>-<origin>.jpg (looked at: tt, cn Fold; thd iPad before + after — same card, only the numbers move; the iPad «Lúc này không còn việc để chọn» line under Con đường is LIVE's, same on before).

## HANDOVER
(none needed; worker context ~30 % at finish)
