# KK89 — whole-game wheel audit (vòng người · vòng nhóm · vòng vật phẩm vs grid / list)

AUDIT ONLY — no code changed by this file (law 16: she approves first).
Owner order 29/11 ~18:20Z (OD L2823, verbatim there): «Cái vòng quay này chỉ dành cho những cái gì mà ít món thôi. Tức là mình tặng quà cho người ta thì chỉ hiện ra những cái món mình có thể tặng được thôi … Cần phải coi lại trong game mình, còn phải phân bổ lại là cái nào là nên dùng vòng quay người, cái nào dùng vòng quay nhóm, cái nào là dùng vòng quay vật phẩm, chứ không phải cái gì mình cũng quăng hết kiểu này vô được.»

PRIORITY #1 CHECK: OD L2634 (26/11: the new animation kit replaces EVERY person / group / item picker, «old left = 0») + L2823 (29/11, this order) | main dev/build/jkring.js (vòng người / nhóm wiring A–G), dev/build/jkring-item.js (vòng bảo vật wiring 1–15), BAL.kring (jbal2.js, seats 12) | review/* KK85 review/kk-hc-list (people lists back instead of the ring pager = row C below) | claims KK85 session_018GAZkA2uZM5H6HKqcBEkzs.

Source of «today»: LIVE c019fcef. Counts: probe on a fresh life (IT 371 kinds, 10 live rivals, NVP shop 12, 53 wardrobe kinds, 7 hoa điền kinds, 22 pet kinds, 3 court rows) + OD numbers (Ngự hoa viên 16–18 people) + typical mid-game (her chest «mấy chục món»).

## Proposed size rule (one rule, one BAL number)
- **Wheel only for a SMALL, FILTERED set: ≤ 7 choices** (what one ring shows calmly: the bright front + 3 each side). The set is filtered to what she can actually choose here first (gift = only giftable pieces, shop = only what that shop sells, people = only who fits the act).
- **More than 7, or a set that grows with play (her chest, her titles, everyone she knows) = the old grid / list, seen at a glance** (kit grid + §70.6 inline strip for items, kit rows / face cards with group tabs for people).
- **Vòng nhóm** = a crowded place only: people stand in their real groups, the ring turns group by group (each group ≤ 7). Vòng người = a place or picker with ≤ 7 people.
- The number 7 would live in BAL (e.g. `BAL.kring.maxWheel`, law 4); a picker whose filtered set is > 7 falls back to its grid / list by itself.

## Table — place · what is chosen · typical count · today · should be

| # | Place (code) | What is chosen | Typical count | Today (LIVE) | Should be |
|---|---|---|---|---|---|
| 1 | Tư trang › Túi đồ: bag tile, «Bên mình» slots, veil chest, pets (jkring-item (2)(3)(8)(9)(10)(12)(15)) | her items | 30–60+ | **grid again** — KK89 review/kk-tutrang-grid e44ba620 | grid + inline strip (done, her direct order) |
| 2 | Tặng quà / Dâng quà / Cài đồ / Biếu (jgpick giftpick · giftto · plantpick · wkgive → item ring (1)) | a piece from her chest | ring lists the WHOLE chest (kipList, doable first): 20–60 | item ring | **filter to giftable / doable only**; ≤ 7 → item ring, > 7 → the old kip grid (already the engine under the ring) |
| 3 | Rương trang phục (toilette dress #kg82, jtoil → item ring (4)) | dress / hairpin / jewellery to wear | dozens (53 wardrobe kinds) | item ring | **grid + inline strip** (same family as Tư trang; bag-inline-pickers.js toil rows fail on LIVE today because of the ring) |
| 4 | Shop buy: Nội vụ phủ, pet shop, every kitShop (item ring (5)) | what to buy | NVP 12, pet shop up to 22 | item ring with Mua/Bán tabs | **list / grid** (> 7) |
| 5 | Shop sell (kitShop «Bán» tab (6)) | a piece of her chest | her whole chest, dozens | item ring | **grid** |
| 6 | Danh hiệu (jdh dhPanel → item ring (11)) | a title to wear | few early, grows to dozens (2 870 possible) | item ring | **list** (grows with play) |
| 7 | Hoa điền (toilette makeup step jhd → item ring (13)) | which hoa điền | ≤ 7 kinds | item ring | **keep wheel** |
| 8 | Dung mạo (new-game card j86 face → item ring (14)) | a face | few per origin | item ring | **keep wheel** (if a road ever offers > 7: grid) |
| 9 | Kit page sample §104 «Mở vòng bảo vật (Tư trang)» | sample | — | item ring | keep (kit page only; rename the label to not say Tư trang) |
| 10 | Crowded place visit (jkring wiring: goTo, ≥ 5 people) | a person there | 5–18 (Ngự hoa viên 16–18) | vòng người | ≤ 7 → vòng người; **> 7 → vòng nhóm** (real groups, each ≤ 7) |
| 11 | Stage figure / rail person tap (wiring C, dfOpen) | that person | 1–18 | vòng người at her (any count) | same as 10 (≤ 7 vòng người, > 7 vòng nhóm); 1–2 people → no ring, her own card |
| 12 | Person-picker frames (wiring A: plant a servant, probe, evidence, item target, gift receiver, offer, spy, hire, close maid, scold, runner …) | a person for an act | 2–15 (filtered by the act) | vòng người | ≤ 7 → vòng người; > 7 → the old face-card list |
| 13 | Face strips / pager (wiring B: Phi tần, Con cái, Nam nhân, Kế vị, Thân tộc, Hôn, Quan, Khuê các) | a person to view | 10–40, grows | vòng người («‹ tên · i/n ›» opener) | **list** — KK85 review/kk-hc-list already on it (same rule; coordinate, no double work) |
| 14 | Việc nhờ «Đang làm / Đã qua» (wiring D, q72) | a request | few → dozens («Đã qua» grows) | vòng người | **list** |
| 15 | Ân oán person slot (wiring E, relPopOpen + group tabs) | anyone she knows | dozens | vòng người + group tabs | **list with the group tabs** (old dialog) |
| 16 | Group buttons «Cung nhân» · «Chí tôn» (wiring F) | a servant / court person to view | Cung nhân 1–8, Chí tôn 3 | vòng người | **keep wheel** (≤ 7); a household > 7 → list |
| 17 | Phe phái «Lập phe cùng / Mời / Gạch tên / Hợp mưu» (wiring G) | a consort | 3–15 | vòng người | ≤ 7 → vòng người; > 7 → list |

Not wheels (no change asked): Bàn bài kitHand (event choices, ≤ 3 tiers by law 2), thẻ lụa kitPick plaques (acts of one person) — choice cards, already small by law.

## Count
- Done: 1 place (Tư trang, row 1).
- Keep the wheel as is: 4 (rows 7, 8, 9, 16).
- Change to grid / list always: 7 (rows 3, 4, 5, 6, 13 [KK85], 14, 15).
- Wheel only when the filtered set is ≤ 7, else grid / list / vòng nhóm: 5 (rows 2, 10, 11, 12, 17).
- Total to change after her yes: **12 places** (1 of them, row 13, already in KK85's hands).

## Questions only she can answer (law 17: none of these is ruled yet)
1. The size rule «wheel only ≤ 7 filtered choices; more = grid / list» — yes / another number?
2. Crowded places (rows 10–11): > 7 people → vòng nhóm (groups) instead of one big vòng người — yes?
