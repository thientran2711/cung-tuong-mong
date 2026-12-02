B-ACT-ART-1 = session_01N1tNP4BU561whjx5wtgNGu; depth 8; START_CTX ~5 % (own estimate, used_tokens reads 0, 1M window) → roll 45 %, ceiling 60 %
# B-ACT-ART-1 — every action button carries an illustration (OD 01/12 ~22:00Z ruling 1, OWNER ORDER 22:05Z job 2)
PRIORITY #1 CHECK: OD 01/12 ~22:00Z L2973 + OD 27/11 ~06:42Z (tabs keep act cards, no flip) | main: jk4 kitActCompactOn (.pc>.pcr / .kpanec compact act card with art slot, KIT §6.3/§43), j79 kpActArt/kitActKey, jph §59 placeholder, dev/test/tab-card-art-scan.js, opt-pics.js | review/*: ui-tour-states-0112 13fa75e (walk/seed reused), act-art/act-art2 (old art, ids reused) | claims: this seat only (B-ACT-2COL-1 owns two columns — overlap note below).
KIT CHECK: reuses kitActCompactOn + kpActArt (KIT §6.3 compact act card, picture square left), kitActKey + ACTS.json, §59 placeholder (kitPhActReady/kitPhNote), kitActCat.

## Milestones
- 22:55Z faction root cause: Giao tình › Phe phái buttons are `.rbtn > button.ka` (j10 facHTML), outside the two kit act areas (.pc>.pcr, .kpanec) → no art slot. Pictures ALREADY on the CDN: act-nhan-loi-vao-phe-h (Mời), act-roi-phe-h (Rời phe), act-ban-dung-h (Bán đứng), act-ly-gian-h (Ly gián), act-gia-nhap-phe (Xin vào phe) — no new art needed for the faction family.
- 23:20Z KIT REQUEST K-ACT-ART-KPPB (person-card footer Tìm gặp / Ghé cung, no art slot) → keeper ACCEPTED (picture slot on .kppb; keeper 16 holds it).
- 23:58Z ART REQUEST → FOREMAN_C_STATUS (6 rows).
- 00:15Z restacked on LIVE 918e1419 = 8f447b4f; ui-tour-states from review/ui-tour-hands 74f365d1.
- 01:10Z UI tour (review/ui-tour-hands sections own-fac, own-inv-viec, own-q72, tabs; Fold + iPad; real CDN art; branch ACTS.json routed until the go-live CDN push): dev/handover/reports/act-art/ui-tour-before-LIVE-7b45d484.pdf · ui-tour-after-a33058d8.pdf; act-art-scan JSON live-*/br-* (LIVE 918e1419 / branch 8f447b4f; touched files identical on a33058d8).

## Before / after (act-art-scan, filled life + Hoàng hậu life, every tab, sub-tab, person-card tab, pet-care dialog)
| device | build | act buttons | REAL | PLACEHOLDER | NO SLOT | OVF |
|---|---|---|---|---|---|---|
| Fold 755x1000 | LIVE 918e1419 | 140 | 61 | 21 | 58 | 0 |
| Fold 755x1000 | branch | 136 | 90 | 12 | 34 | 0 |
| iPad 1180x820 | LIVE 918e1419 | 139 | 60 | 21 | 58 | 2 |
| iPad 1180x820 | branch | 101 | 69 | 7 | 25 | 1 |
(counts per run differ with the random world; iPad branch walk saw fewer views.) Branch NO SLOT = only the person-card footer Tìm gặp / Ghé cung (K-ACT-ART-KPPB, built by keeper 16 on review/kit-act-art-kppb, lands after) + «Đi làm: Hành sự» (navigation, keeper agreed). PLACEHOLDER = the Foreman C art list. OVF = the pre-existing LIVE «Nhờ … trả ân» .pcb.kpanec (reported to Foreman B as a LIVE fault).
- 05:20Z FINAL head cf2ba3b5 on LIVE fd1d6205 (act-2col landed; delta 9 files). qc B-QC-3 FAIL on 225f10d8 = G4 text-hygiene «follow» (Vietnamese data-kactn inside the jpet template) → fixed (PET_KACTN table), static hygiene new 1 = LIVE's j52:55. Keeper 18 OK on the data-kac=1 one-column line. Scans on cf2ba3b5: act-cols Fold PASS / iPad PASS · stage-board-leak Fold PASS / iPad PASS · act-art Fold 141 = REAL 96 / PH 11 / NONE 34 / EMPTY 0 / OVF 0 · iPad 137 = 92 / 11 / 34 / 0 / 0 (NONE = KPPB footer + «Đi làm» only). JSON: reports/act-art/br-final-*.json. qc re-check pending.
- 05:50Z restacked on LIVE 5dd8f836 = **5f606d5e** (clean apply, built, text-hygiene static new 0). B-QC-3 asked to re-check 5f606d5e.

## HANDOVER (rollover at ~45 % context, 02/12 05:50Z) — for the successor B-ACT-ART-2 (opened by Foreman B)
READ: CLAUDE.md, dev/rules/START_CORE.md + START_WORKER.md (handover branch), dev/kit/KIT.md §6.1 first bullet (ACT-ART), this report top to bottom, OD 01/12 ~22:00Z (OWNER_DECISIONS L2973).
STATE: branch review/kit-act-art-all = 5f606d5e on LIVE 5dd8f836. Delta 9 files: dev/build j10 (Mời data-kactn), j79 (kpActCtx data-kactn), jk4 (kitActAreaOn + `.kpanec-auto[data-kac="1"]` one column + «bán đứng»→muu-ke), jpet (PET_KACTN table), jpetcare (feed/bath/play kactn), dev/art/manifests/ACTS.json (+5 entries), dev/kit/KIT.md, dev/kit/KIT_REQUESTS.md (K-ACT-ART-KPPB BUILT), dev/test/act-art-scan.js.
GATES: KEEPER OK ×3 (15 d5ffbf0e, 16 8f447b4f, 18 225f10d8 — current keeper B-KIT-ROWS-19 session_01N1tNP4R6Nz84zdXTcupSTS). QC B-QC-3 session_01N1tNP6siKzpsPzoAuSfpzB: full run on 225f10d8 = only FAIL G4 text-hygiene (fixed in cf2ba3b5); re-check on 5f606d5e PENDING. Then «RV READY review/kit-act-art-all <sha>» to B-RV-11 session_01N1tNP5p9Evyvqrm1WWy26Q with: UI-tour PDFs (reports/act-art/ui-tour-before-LIVE-7b45d484.pdf / ui-tour-after-a33058d8.pdf — re-shoot own-fac/own-inv-viec/own-q72/tabs on the final sha if RV asks; branch ACTS.json must be routed: scratch runner idea = wrap ui-tour lib chromium.launch → newContext.route('**/img/ACTS.json*') to the branch file), the before/after table above, final scans (act-cols PASS, board-leak PASS, act-art EMPTY 0 OVF 0 on cf2ba3b5), KIT CHECK line, and the go-live note.
GO-LIVE NOTE (lander): push the 5 new ACTS.json entries to the CDN (cdn_sync pull → merge → push, manifest_guard) — my push was refused here (live CDN). Until then the faction «Rời phe»/«Bán đứng» and pet pictures fall back (Bán đứng would show act-ban-h).
FOLLOW-UPS: K-ACT-ART-KPPB (review/kit-act-art-kppb-2, keeper 19) lands after this; Foreman C art list (FOREMAN_C_STATUS end, 6 rows + Việc nhờ step «Nghe nhi thần kể chuyện đồng môn»); LIVE faults reported to Foreman B: «Nhờ … trả ân» overflow on iPad (now OVF 0 after 2col), «TA NỢ HỌ» shows raw «rv:6».
How to run: `ACTS_JSON=dev/art/manifests/ACTS.json REPORT_ONLY=1 node dev/test/act-art-scan.js fold|ipad <out.json>` (redirect to a file, never pipe into head); act-cols-scan.js / stage-board-leak-scan.js `<outdir> fold|ipad`. Run scans one at a time (parallel runs miss sub-tabs).


## B-ACT-ART-2
B-ACT-ART-2 = session_01N1tNP5z4Hsr3mWbs7gPy5q; depth 2; START_CTX ~5 % (own estimate, used_tokens reads 0, 1M window) → roll 45 %, ceiling 60 %
PRIORITY #1 CHECK: OD 01/12 ~22:00Z L2973 | review/kit-act-art-all 5f606d5e on LIVE 5dd8f836 (LIVE unchanged at 06:15Z) | handover above | claims: B-ACT-ART-1 → this seat.
- (02/12 ~06:15Z) took over; told B-QC-3 I am the author; B-QC-3 already running the act-art leg (merge on LIVE + act-art-scan Fold/iPad). Waiting for verdict → RV READY B-RV-11.
- (02/12 ~06:37Z) B-QC-3 interim on act-art-all 5f606d5e: act-art Fold 134 = REAL 88/PH 12/NONE 34, OVF 0 · iPad 109 = 77/7/25, OVF 0; act-cols PASS ×2; board-leak PASS ×2; text-hygiene static new 0; perf A/B run1 worst-task FAIL (3396/1775), re-run PASS (3376/2451, LIVE spikes 5.4-5.7 s). Full quickcheck with current kit running (~45 min) → final verdict.
- (02/12 ~07:30Z) B-ACT-ART-2: B-QC-3 QUICKCHECK PASS on 5f606d5e. LIVE moved to 1dfa1331 → restacked = **35e11e46** (built-only conflicts index.html/sw.js, rebuilt; source delta md5 identical to 5f606d5e). text-hygiene static new 0; act-art Fold 135 = REAL 89/PH 12/NONE 34/OVF 0. RV READY sent to B-RV-12 session_01N1tNP3abbk2Wxoa1jjT1q7; iPad act-art + act-cols + board-leak re-running on 35e11e46.
- (02/12 ~08:00Z) B-ACT-ART-2: final scans on 35e11e46 all PASS — act-art iPad 107 = REAL 75/PH 7/NONE 25/OVF 0 (Fold 135 = 89/12/34/0); act-cols Fold + iPad PASS (FAIL 0); stage-board-leak Fold + iPad PASS (FAIL 0); text-hygiene new 0. Sent to B-RV-12; waiting for verdict.
- (02/12 ~08:00Z) ★ B-RV-12 PASS act-art-all 35e11e46 → LAND READY sent to LB-1 (REVIEW 3 in reports/b-rv-12.md). Lander: push the 5 new ACTS.json entries to the CDN. B-ACT-ART-2 job done; follow-ups: K-ACT-ART-KPPB (keeper 20), Foreman C art list.
- (02/12 ~08:10Z) B-ACT-ART-2 FINAL: sent LB-1 (session_01N1tNP6VmxsKFvgvw4UcDCK) the exact 5 CDN ACTS.json adds — "Rời phe":"roi-phe-h", "Bán đứng":"ban-dung-h", "Xin vào phe":"gia-nhap-phe", "Chăm thú nuôi":"cham-thu-nuoi", "Cho thú theo hầu":"cho-thu-theo-hau"; images already on CDN img/act-<key>.webp (all HTTP 200). Job done (act-art-all 35e11e46 RV PASS → LB-1). B-ACT-ART-2 ends; Foreman B may archive.
