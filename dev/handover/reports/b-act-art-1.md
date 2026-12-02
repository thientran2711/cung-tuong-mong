B-ACT-ART-1 = session_01N1tNP4BU561whjx5wtgNGu; depth 8; START_CTX ~5 % (own estimate, used_tokens reads 0, 1M window) → roll 45 %, ceiling 60 %
# B-ACT-ART-1 — every action button carries an illustration (OD 01/12 ~22:00Z ruling 1, OWNER ORDER 22:05Z job 2)
PRIORITY #1 CHECK: OD 01/12 ~22:00Z L2973 + OD 27/11 ~06:42Z (tabs keep act cards, no flip) | main: jk4 kitActCompactOn (.pc>.pcr / .kpanec compact act card with art slot, KIT §6.3/§43), j79 kpActArt/kitActKey, jph §59 placeholder, dev/test/tab-card-art-scan.js, opt-pics.js | review/*: ui-tour-states-0112 13fa75e (walk/seed reused), act-art/act-art2 (old art, ids reused) | claims: this seat only (B-ACT-2COL-1 owns two columns — overlap note below).
KIT CHECK: reuses kitActCompactOn + kpActArt (KIT §6.3 compact act card, picture square left), kitActKey + ACTS.json, §59 placeholder (kitPhActReady/kitPhNote), kitActCat.

## Milestones
- 22:55Z faction root cause: Giao tình › Phe phái buttons are `.rbtn > button.ka` (j10 facHTML), outside the two kit act areas (.pc>.pcr, .kpanec) → no art slot. Pictures ALREADY on the CDN: act-nhan-loi-vao-phe-h (Mời), act-roi-phe-h (Rời phe), act-ban-dung-h (Bán đứng), act-ly-gian-h (Ly gián), act-gia-nhap-phe (Xin vào phe) — no new art needed for the faction family.
- 23:20Z KIT REQUEST K-ACT-ART-KPPB (person-card footer Tìm gặp / Ghé cung, no art slot) → keeper ACCEPTED (picture slot on .kppb; keeper 16 holds it).
- 23:58Z ART REQUEST → FOREMAN_C_STATUS (6 rows).
- 00:15Z restacked on LIVE 918e1419 = 8f447b4f; ui-tour-states from review/ui-tour-hands 74f365d1.
