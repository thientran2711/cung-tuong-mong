# SS-TAG-B — STORY-SPINE step 7, second hand (origins 6–9: td · ch · thd · cnv)
Worker SS-TAG-B (session_01964izD9fB18qoECWiyCjZW), Foreman D child 1. START_CTX ~4 % (1M window); finished ~12 %.

PRIORITY #1 CHECK: OD L2958–2965 (STORY-SPINE orders + sếp GO 30/11) | main 265b8b62 (j67: 72 roads / 576 chapters / 3762 hồi) | review/story-spine-b c4913260 (jss.js ssTag, jssdat.js format + tt_co hand tags, dev/measure/ss-tag-scan.js) | claims STORY-SPINE-B (Foreman D); SS-TAG-A = origins 1–5.

## Result
**review/ss-tag-b d9c6de98** (from review/story-spine-b c4913260; 4 commits, one per origin, pushed after each):
- NEW `dev/build/jssdat-b.js`: `window.SSK=window.SSK||{}; Object.assign(SSK,{"<chapter id>":{"<beat>":"kind:way,way[,way][!]"},…})`, one block per origin. Only adds keys; tt_co / jssdat.js / code untouched.
- `dev/build/assemble.py`: one entry `'jssdat-b.js'` after `'jssdat.js'`, before `'jss.js'` (proposed to STORY-SPINE-B; drop at rebase if B adds it its own way).
- No player-visible text, no numbers, no UI (laws 4/7/9 not touched). Tags only feed jss's chance/ways; no step added (law 2). Ways name real people/evidence of each hồi (law 6): `chung` only where a real letter/ledger/object exists or is sought.

## Scan (node dev/measure/ss-tag-scan.js <origin>, built index) — before/after per origin
| origin | chapters | hồi | tagged before → after | untagged after | bad kind/way | «!» (≤1/chapter) | cost-only | kinds BEFORE (ssAuto) | kinds AFTER (hand tags) |
|---|---|---|---|---|---|---|---|---|---|
| td  | 64 | 430 | 0 → 430 | 0 | 0 | 29 | 0 | dich 155 · an 135 · gia 64 · ket 56 · do 20 | chong 107 · gia 98 · do 86 · ket 80 · dich 43 · an 16 |
| ch  | 64 | 470 | 0 → 470 | 0 | 0 | 38 | 0 | an 268 · dich 96 · ket 68 · gia 24 · do 13 · thai 1 | ket 154 · gia 132 · do 94 · chong 63 · an 19 · dich 7 · thai 1 |
| thd | 64 | 403 | 0 → 403 | 0 | 0 | 52 | 0 | an 148 · dich 109 · gia 65 · ket 60 · do 19 · thai 2 | gia 106 · chong 94 · ket 79 · an 49 · do 41 · dich 34 |
| cnv | 64 | 402 | 0 → 402 | 0 | 0 | 40 | 0 | an 227 · dich 57 · ket 67 · gia 32 · do 19 | hau 125 · ket 81 · do 70 · chong 60 · an 35 · dich 27 · gia 4 |
| **total** | 256 | **1705** | 0 → 1705 | 0 | 0 | 159 | 0 | (ssAuto had no `chong`, no `hau`) | |
Whole game after: 72 roads · 576 chapters · 3762 hồi · tagged 1754 (= tt_co 49 + mine 1705; origins 1–5 = SS-TAG-A). Per-chapter «!» ≤ 1 and 2–3 valid ways checked by a strict validator over every beat id (incl. capital-D ids of ch_ho: sD/cD/tD/xD, 20 hồi).

## Method
Extracted every hồi (title, text, who, every option with gain/loss/costs/gains) from the built game, tagged per origin from that real text, validated (missing/bad/extra/«!»), merged, rebuilt, scanned. «!» only where a real NPC acts against HER; removed where the actor was anonymous (td 4× `_7 x1` «giấy dán ở cổng», unsigned — law 6) or the attack hit someone else (cnv_ban_7 s2 → ket, friend Xuân Đào framed; cnv_ma_10 c1, Phùng cô cô only watching). cnv: hau while she serves; an on the emperor road (cnv_mat).

## Findings for STORY-SPINE-B / Foreman D (no action taken — outside this lane)
1. **Copied road text (×4).** In every one of my origins, the four «later» roads share chapters _5–_10 word for word, and _11 s1–t1 too (only x1 differs): td_daixa/tichbien/monsinh/honuoc, ch_tuyentu/lenhbai/diensan/honngoai, thd_dich/dien/uoc/giay, cnv_kho/thu/hach/tieu. Tags lean a little to each road's theme, but the hồi are the same story 4×. Worth a writer pass (feature freeze: report only).
2. ss-tag-scan counts capital beat ids fine; only my own scratch validator had a lowercase-only pattern (fixed before tagging ch_ho D-variants).

## Handover
Lane done; nothing pending. Scratch (extractor/validator/tags) in /home/user/wt/sstb-tools (not in git).
