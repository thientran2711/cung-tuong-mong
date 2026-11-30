# f-origin — per-origin start stats from ONE table (report)

Worker F-ORIGIN session_01UV1SzkdKWr5NWbTn2RXRyk (opened by FOREMAN F ROOT 10 session_01UV1Szh118SyD3tP764hC8K), depth 1, START_CTX ~4 % of the 1M window (get_session reads 0; estimate).
Branch **review/f-origin** (restacked on LIVE d127a760, 30/11 ~18:05Z).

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

## 3. The table — before (LIVE 4a8c627b) → after, every stat, per origin
Measured with `node dev/measure/forigin-starts.js <index> 40` (40 seeds per origin, forced origin; same seeds both builds). Ranges = min–max seen; a bold value changed. Hoàng hậu* = after the court mood (raw −15 tt, −5 ch, +5 thd, else 0; unchanged).

| origin | Sắc | Tài | Tâm cơ | Đức | Sức | Danh | Sủng | Bạc | Thái hậu | Hoàng hậu* |
|---|---|---|---|---|---|---|---|---|---|---|
| tt | 40–94 → **37–77** | 31–77 → **51–79** | 10–29 → **13–25** | 30 → **45** | 80 → **65** | 33 | 8 | 210 | 5 | -10 |
| dtq | 40–94 → **52–92** | 31–77 → **26–54** | 10–29 → **13–25** | 30 → **40** | 100 | 23 | 8 | 140 | 0 | -5 |
| muoi | 40–94 → **52–92** | 31–77 → **31–59** | 10–29 → **18–30** | 30 | 80 | 8 | 8 | 380 | -5 | -5 |
| cn | 40–94 → **52–92** | 31–77 → **26–54** | 10–29 → **23–35** | 30 | 90 | 14 | 22–34 → **28** | 120 → **70** | 5 | -5 |
| nc | 40–94 → **58–94** | 31–77 → **31–59** | 10–29 → **13–25** | 30 | 80 | 38 | 8 | 180 | -15 | -5 |
| bd | 40–94 → **52–92** | 31–77 → **26–54** | 10–29 → **13–25** | 30 → **40** | 100 | 23 | 8 | 150 | -20 | -5 |
| pf | 40–94 → **58–94** | 31–77 → **31–59** | 10–29 → **14–26** | 30 | 100 | 28 | 8 | 170 | -15 | -5 |
| td | 40–94 → **52–92** | 46–92 → **56–84** | 25–44 → **33–45** | 30 | 80 → **70** | 14 | 15–21 → **18** | 130 | 0 | -5 |
| ch | 40–94 → **47–87** | 31–77 → **41–69** | 10–29 → **6–18** | 30 → **45** | 80 → **72** | 28 | 8 | 160 | 40 | -5 |
| thd | 40–94 → **42–82** | 51–97 → **66–93** | 10–29 → **13–25** | 40 → **45** | 80 → **75** | 8 | 8 | 80 | 0 | -2–2 |
| cnv | 40–94 → **43–82** | 31–77 → **20–50** | 10–29 → **23–35** | 30 | 80 → **95** | 2 | 0 | 6–11 | 0 | -5 |

Table ranges in BAL (the sample above stays inside them): tt Sắc 37–77 Tài 50–80 · dtq/bd 52–92 / 25–55 · muoi 52–92 / 30–60 · cn 52–92 / 25–55 · nc/pf 58–94 / 30–60 · td 52–92 / 55–85 · ch 47–87 / 40–70 · thd 42–82 / 65–94 · cnv 42–82 / 20–50.
Sủng cn / td: LIVE added the +20 / +10 through `apply()`, whose Sủng step is moved by the Emperor's trait (22–34); now the start value itself (28 / 18 = the LIVE mean).

### Best / weak stat per origin (why — history check reused from reports/balance-core.md §1)
| origin | best | weak | reason |
|---|---|---|---|
| tt Tể tướng | Đức (lễ nghi) 45, Tài 50–80 | Sức 65 | tutors and rites from childhood; a sheltered girl. Danh 33 / Bạc 210 stay high (L1485) |
| dtq Đại tướng quân | Sức 100 | Tài 25–55 | riding, sword-dance, camp discipline (Đức 40); letters weak. Múa = Vũ in BAL.orig.art |
| muoi buôn muối | Bạc 380 | Danh 8 | richest, lowest status (L1485 exactly); money sense (Tâm cơ 18–30) |
| cn cung nữ được sủng hạnh | Tâm cơ 23–35 | Tài 25–55 | knows every servant, noticed for her looks; low Danh 14 / Bạc 70 (L1485) |
| nc / pf công chúa | Sắc 58–94 | Tài 30–60 | court dance, foreign grace; Hán letters weak; their land's arts in BAL.orig.art |
| bd công chúa Bắc Địch | Sức 100 | Tài 25–55 | steppe: horse and bow; Hán letters / rites weak |
| td tội thần | Tâm cơ 33–45 | Sức 70 | noble schooling, then hard years of servitude |
| ch cháu gái Thái hậu | Đức 45 (+ Thái hậu 40) | Tâm cơ 6–18 | raised beside the Thái hậu in rites; sheltered |
| thd thầy đồ nghèo | Tài 65–94 (Thơ) | Bạc 80 | letters from her father; poor (Danh 8) |
| cnv cung nữ tuyển | Sức 95 | Tài 20–50 | commoner, labour; Danh 2 / Bạc 6–11 |

### Balanced totals (no origin stronger overall)
Sum of the means of Sắc + Tài + Tâm cơ + Đức + Sức per origin = its LIVE sum: tt 251 · dtq 271 · muoi 251 · cn 261 · nc 250 · bd 271 · pf 271 · td 281 · ch 251 · thd 280.5 · cnv 251 (LIVE 251 / 271 / 251 / 261 / 251 / 271 / 271 / 281 / 251 / 281 / 251). A strong stat is paid by a weak one; Danh / Sủng / Bạc / Thái hậu / rank keep the approved origin values (OD:L19 / L43), so each origin's difficulty and the roulette weights are not re-opened. Script check: no origin is ≥ another on all nine start stats.

## 4. Old saves
`BAL.start.o` is read only inside `start()` (a NEW life) and srvInit (a new / re-seated maid start). A save keeps its own `S` (sac, tai, …) and never passes there. Test 4 serialises a life, rewrites every BAL.start.o row (Bạc 999, rest 7), loads the save: same stats. ORIGINS / ORIGIN_BR objects in old saves (S.origin) still carry their old o/th/hh fields — nothing reads them (grep: only j2 start read o.o / o.th / o.hh).

## 5. Tests (dev/test/f-origin.js — PASS 11/11)
1 a full row for every player origin (11) · cnv tin range · no ORIGINS / ORIGIN_BR start number (law 14) · start() / srvInit type no start number and read BAL.start.o (source check) · 2 every forced new life starts on its row (12 seeds × 11 origins) · 3 sums = LIVE sums ±1.5 · best above / weak below the all-origin mean · no origin dominates · 4 old save unchanged · 5 no page errors.
Other gates on the build (NEW vs LIVE): one-core-guard PASS / PASS · ag-taimat2 16/16 PASS / PASS · origins / origin-arts / bd-legacy-save / inv-origin crash the same way on LIVE (args or LIVE bug, not this branch); old-save gates of this branch = f-origin test 4.

## 6. Robot lives
### Short lives (brief: a few buổi each) — `node dev/measure/forigin-life.js <index> <out> 3 6` (3 seeds × 11 origins, sensible bot inpage5 + inty, 6 buổi, fresh page per life)
Ran (3 seeds × 11 origins × 6 buổi, fresh page per life) on the first base; the second run on LIVE d127 was not repeated (machine load). The bot plays the same first choices on both builds (start Sủng / Danh / Bạc unchanged); stall at the first night mini-game for dtq / cn / pf / bd on BOTH builds (it 4000, harness, kit ✕ result screen). Data: start stats = §3; nothing else differs in the first buổi.

### Full lives (HH reach, D's 21/11 land condition) — runb.js sens + inpage6 + instudy, HHSTOP=1, seed 21
LIVE d127a760 vs branch 97bba5e8, same seeds (SEED=21), CAP 5000 s each (a full life takes ~8–10 min under load, so only 10 / 6 lives finished):
| arm | lives | HH (rank 7) | passed the selection | HH among those | ban hoa at entry |
|---|---|---|---|---|---|
| LIVE | 10 | 2 | 5 | 2/5 | 5 |
| branch | 6 | 1 | 3 | 1/3 | 3 |
LIVE lives: tt r6 7.08y Thái phi theo con ra phủ · dtq r6 5.67y Khó sinh, băng huyết mà  · muoi r0 0y Bị ban hoa, xuất cung · cn r1 0y Bị ban hoa, xuất cung · nc r4 7.42y Thái phi theo con ra phủ · td r7 5.5y HH-STOP · ch r2 0y Bị ban hoa, xuất cung · thd r0 0y Bị ban hoa, xuất cung · tt r2 0y Bị ban hoa, xuất cung · dtq r7 5.58y HH-STOP
Branch lives: thd r6 7.25y Thái phi theo con ra phủ · dtq r1 0y Bị ban hoa, xuất cung · muoi r0 0y Bị ban hoa, xuất cung · cn r1 0y Bị ban hoa, xuất cung · nc r7 12.5y HH-STOP · td r0 4.5y Tuổi trời đã tận, trọng 
READING: too few lives for a ±10-point verdict either way. LIVE itself reads 20 % here (below the 25 % line in this harness: the inpage6 bot is cut at the selection in half its lives on BOTH builds). Not proven ≥ 25 %, not proven below LIVE. A longer run (≥ 40 lives per arm, its own seat) is needed before tuning anything (F's guard).
Selection only (`dev/measure/selx-fair.js 20`, real 3 days, 4 player profiles) — kept-rate LIVE → branch: skip .35 → .35 · fair .75 → .70 · good .95 → .85 · best 1.00 → 1.00; cut score p50 77 → 78 (NPC tú nữ now carry their origin rows). Within noise at n = 20; the branch is not easier.

## 7. Open / for F ROOT 10
- j8 rstats fallback (co-op guest / an origin without a row) still uses the old typed NPC start numbers (40+R(55) …): one-core follow-up, not this branch (F-RV4 note (b)).
- HH-reach guard: see §6 — sample too small; needs a long run before landing / tuning.
- Start screen: the life card shows Tài / Sắc / Tâm cơ / Đức / Danh / Thái hậu ưa / Bạc (no Sức, no Sủng) — unchanged, it prints S. Shots (before / after, Fold 755x1000 + iPad 1180x820, 11 origins): 44 JPEG, before / after × Fold 755x1000 + iPad 1180x820 × 11 origins, CDN https://ctm-img.victoria-tntt.workers.dev/img/_review/f-origin/<before|after>-<fold|ipad>-<origin>.jpg (looked at: tt, cn Fold; thd iPad before + after — same card, only the numbers move; the iPad «Lúc này không còn việc để chọn» line under Con đường is LIVE's, same on before).

## HANDOVER
(none needed yet)
