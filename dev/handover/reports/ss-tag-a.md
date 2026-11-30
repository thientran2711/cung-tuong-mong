# SS-TAG-A — STORY-SPINE step 7 data pass, origins 1–5 (tt minus tt_co, dtq, muoi, cn, nc)

PRIORITY #1 CHECK: OD L2958–2965 (STORY-SPINE orders + sếp GO 30/11 ~21:15Z) | main LIVE 265b8b62: 72 roads = 576 chapters / 3762 hồi (j67 + jrd_*) | review/* review/story-spine-b c4913260 (jss.js, jssdat.js format, ss-tag-scan.js; tt_co hand-tagged) | claims STORY-SPINE-B (Foreman D), SS-TAG-B = origins 6–9.
START_CTX ~5 % (1M window); end ~17 %. Worker, opus, 30/11 21:43Z–~22:30Z.

## What
- **Branch review/ss-tag-a 5229f22e** (from review/story-spine-b c4913260; 5 commits, one per origin).
- NEW `dev/build/jssdat-a.js`: `window.SSK=window.SSK||{}; Object.assign(window.SSK,{…})` — one block per origin, ONLY adds keys, tt_co untouched, no code changes.
- `dev/build/assemble.py`: `'jssdat-a.js'` loaded right after `'jssdat.js'`, before `'jss.js'` (STORY-SPINE-B asked to add the same line on its branch; trivial merge).
- Every one of the **2008 hồi** of 39 roads (312 chapters) tagged `kind:way,way,way[!]` after reading each hồi's real text (title, body, options + their gains). Chapters 5–10 that four roads share word for word (e.g. tt_ruong/gia/tho/thu, dtq_ngua/hang/thuong/ky, muoi_gia/tien/thi/hoi, cn_chuoi/tiec/chuviet/theo, nc_men/kinh/nu/the) carry identical tags (one text = one tag); their _11 differ only at x1.
- «!» (law 6 real people): only on the hồi where a real NPC ({v}/{v2}/{foe}, a named official / censor / rival house) acts against her or her family; ≤1 per chapter; prefer a c-slot, else the slot where the real attack sits. Chapters with no real enemy move have none (e.g. tt_oan_5, tt_oan_11, tt_mat_9, tt_mat_11; dtq_vu_5/7/11; muoi_no most; cn_chu_9–11; nc_gian/su/vuong premise + shared _6/_7/_10). Borderline marks kept: nc_men c2 / nc_nu c1 ({v}'s demand), cn shared _5 c1 (poisoned porridge, unnamed hand).
- Way of tagging: origin tt by this worker by hand; dtq/muoi/cn/nc by four sub-agents of this worker on the same brief (kind/way definitions from jss.js KIND/WAY, the tt_co block as model), each self-checked, then spot-checked by me against the text.

## Scans (node dev/measure/ss-tag-scan.js <origin>, built dev/index.html)
| origin | roads | hồi | tagged before → after | bad kinds/ways | «!» > 1 per chapter | cost-only |
|---|---|---|---|---|---|---|
| tt (minus tt_co) | 7 | 368 | 0 → 368 | 0 | 0 | 0 |
| dtq | 8 | 422 | 0 → 422 | 0 | 0 | 0 |
| muoi | 8 | 396 | 0 → 396 | 0 | 0 | 0 |
| cn | 8 | 409 | 0 → 409 | 0 | 0 | 0 |
| nc | 8 | 413 | 0 → 413 | 0 | 0 | 0 |
| **total** | 39 | 2008 | 0 → 2008 | 0 | 0 | 0 |
Whole game after: 72 roads · 576 chapters · 3762 hồi · tagged 2057 (49 tt_co + 2008 here); the rest = SS-TAG-B. No PAGEERR. (bad kinds/ways + «!» count checked by a strict checker: valid kind, 2–3 distinct valid ways, every beat id of the chapter present, no extra beat.)

## Before / after per road (law 11 table; before = ssAuto reading)
| road | hồi | tagged before → after | «!» before → after | kinds before (ssAuto) | kinds after (hand tags) |
|---|---|---|---|---|---|
| tt_oan | 50 | 0 → 50 | 0 → 6 | dich24 an20 gia3 ket2 do1 | gia16 do13 chong9 dich7 ket3 an2 |
| tt_tranh | 51 | 0 → 51 | 0 → 8 | gia25 dich17 an7 do1 ket1 | gia23 ket12 chong9 do4 an3 |
| tt_mat | 71 | 0 → 71 | 0 → 6 | an44 dich18 gia4 ket4 do1 | ket27 an17 gia14 do8 chong4 dich1 |
| tt_ruong | 49 | 0 → 49 | 0 → 8 | gia21 dich13 an11 ket2 do1 thai1 | gia18 chong11 do7 ket6 an4 dich2 thai1 |
| tt_gia | 49 | 0 → 49 | 0 → 7 | gia23 dich12 an11 ket1 do1 thai1 | gia20 chong10 ket6 do6 an4 dich2 thai1 |
| tt_tho | 49 | 0 → 49 | 0 → 8 | gia24 dich14 an8 ket1 do1 thai1 | gia17 chong11 do8 ket6 an4 dich2 thai1 |
| tt_thu | 49 | 0 → 49 | 0 → 7 | gia23 dich12 an10 ket2 do1 thai1 | gia19 chong10 ket7 do6 an4 dich2 thai1 |
| dtq_bien | 57 | 0 → 57 | 0 → 8 | an26 gia18 dich8 ket4 do1 | gia26 do8 chong7 an7 ket5 dich4 |
| dtq_vu | 57 | 0 → 57 | 0 → 5 | an19 dich18 gia12 do5 ket3 | do22 gia15 dich14 chong5 an1 |
| dtq_binh | 56 | 0 → 56 | 0 → 8 | an23 gia10 dich10 ket9 do3 thai1 | gia27 chong14 an6 do6 ket3 |
| dtq_huynh | 56 | 0 → 56 | 0 → 7 | an24 dich11 gia9 ket7 do5 | gia33 chong13 do4 ket3 an2 dich1 |
| dtq_ngua | 49 | 0 → 49 | 0 → 7 | gia24 dich9 an8 ket6 do2 | gia16 chong9 do8 ket6 dich5 an5 |
| dtq_hang | 49 | 0 → 49 | 0 → 8 | gia24 an9 dich9 ket5 do2 | gia19 chong10 do7 ket6 an5 dich2 |
| dtq_thuong | 49 | 0 → 49 | 0 → 8 | gia23 an9 dich8 ket7 do2 | gia18 chong10 do7 ket6 an5 dich3 |
| dtq_ky | 49 | 0 → 49 | 0 → 8 | gia23 dich10 an8 ket6 do2 | gia14 chong11 do8 ket6 dich5 an5 |
| muoi_tuoc | 49 | 0 → 49 | 0 → 7 | gia21 dich16 an9 ket3 | gia25 chong14 ket4 an3 dich2 do1 |
| muoi_lau | 49 | 0 → 49 | 0 → 6 | gia21 dich17 an9 ket1 do1 | do17 dich12 gia11 chong5 ket4 |
| muoi_doi | 50 | 0 → 50 | 0 → 6 | an24 gia18 dich7 do1 | gia21 chong11 dich7 an6 ket3 do2 |
| muoi_no | 52 | 0 → 52 | 0 → 2 | dich38 an5 ket4 gia3 do2 | ket27 do9 chong9 dich4 gia2 an1 |
| muoi_gia | 49 | 0 → 49 | 0 → 4 | gia26 an8 dich7 ket6 do2 | gia23 ket11 chong9 do4 an2 |
| muoi_tien | 49 | 0 → 49 | 0 → 5 | gia30 dich8 an5 ket4 do2 | gia15 chong13 ket11 do8 an2 |
| muoi_thi | 49 | 0 → 49 | 0 → 4 | gia25 dich9 an7 ket6 do2 | gia21 chong11 ket11 do4 an2 |
| muoi_hoi | 49 | 0 → 49 | 0 → 5 | gia26 dich12 an5 ket4 do2 | gia20 ket12 chong11 do4 an2 |
| cn_chu | 50 | 0 → 50 | 0 → 5 | dich37 an5 do3 ket3 gia2 | ket23 chong11 an10 do5 dich1 |
| cn_tinh | 49 | 0 → 49 | 0 → 7 | an20 dich18 ket9 gia2 | chong25 do11 an7 ket5 dich1 |
| cn_ban | 57 | 0 → 57 | 0 → 6 | dich43 do5 an5 ket2 gia2 | ket22 dich14 do13 chong7 an1 |
| cn_than | 57 | 0 → 57 | 0 → 5 | an22 dich18 gia9 do5 ket3 | gia33 chong7 ket7 do6 dich4 |
| cn_chuoi | 49 | 0 → 49 | 0 → 6 | an21 ket10 dich9 gia7 do2 | chong14 ket14 an10 do10 gia1 |
| cn_tiec | 49 | 0 → 49 | 0 → 6 | an21 ket11 dich9 gia6 do2 | ket17 chong13 an11 do7 gia1 |
| cn_chuviet | 49 | 0 → 49 | 0 → 6 | an18 ket14 dich9 gia6 do2 | chong15 ket14 an13 do6 gia1 |
| cn_theo | 49 | 0 → 49 | 0 → 6 | an19 dich10 ket9 gia6 do5 | ket17 chong12 do10 an8 dich1 gia1 |
| nc_gian | 52 | 0 → 52 | 0 → 7 | an30 dich8 gia6 ket6 do1 thai1 | gia23 chong18 an6 do3 ket2 |
| nc_su | 53 | 0 → 53 | 0 → 7 | an30 dich10 ket5 thai5 gia3 | gia34 chong6 do5 an4 ket2 dich2 |
| nc_tuc | 60 | 0 → 60 | 0 → 7 | an37 dich15 do3 gia2 thai2 ket1 | chong20 an17 ket9 gia7 do4 dich3 |
| nc_vuong | 52 | 0 → 52 | 0 → 7 | an30 ket7 dich7 gia3 do3 thai2 | gia36 dich5 chong5 do3 an2 ket1 |
| nc_men | 49 | 0 → 49 | 0 → 4 | an27 ket8 gia6 dich6 do1 thai1 | an11 gia10 ket10 do9 chong7 dich2 |
| nc_kinh | 49 | 0 → 49 | 0 → 4 | an26 ket11 dich5 gia5 do1 thai1 | an13 ket12 gia9 chong8 do7 |
| nc_nu | 49 | 0 → 49 | 0 → 4 | an27 ket9 gia6 dich5 do1 thai1 | ket17 an11 chong8 gia7 do6 |
| nc_the | 49 | 0 → 49 | 0 → 4 | an28 ket10 gia5 dich4 do1 thai1 | gia13 an11 ket10 chong9 do6 |

Reading: ssAuto put most hồi on «an» (giữ ân sủng) or «gia»/«dich» by keyword; hand tags move the defence beats to «chong» (none before), witness/ledger hunts to «do», allies/debts to «ket», and give each «!» to a real enemy move (0 before).

## Handover
Done: all of origins 1–5 (scope). Not done: nothing in scope. Notes for STORY-SPINE-B: (1) add `'jssdat-a.js'` after `'jssdat.js'` in assemble.py; (2) no hồi here uses `thai`/`hau` kind except tt shared _6 c2 (child breaks Thái hậu's cup → thai); cn/nc/dtq/muoi have no pregnancy or maid beats.
~100% xong phần SS-TAG-A / game chơi được không đổi (dữ liệu nền cho STORY-SPINE).
