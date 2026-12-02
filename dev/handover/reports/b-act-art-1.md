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
