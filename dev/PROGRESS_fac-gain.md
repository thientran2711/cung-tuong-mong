# PROGRESS — review/fac-gain (FAC-GAIN, successor of KK85; MAIN 204)

PRIORITY #1 CHECK: OD law 3 (18/11 ~09:20Z) + law 4 (OD:L1267) | main j10.js:168 divide() (typed 40 / 3 / 25 / 15 / 50), j10.js:205 Ly gián card (no gain), BAL.ag.par3.fac.gDiv / gDivTc (jbal2.js:1715, NPC road jagacts3.js:201) | review/* none on Ly gián gain (KK85 handover only) | claims FAC-GAIN = this session
KIT CHECK: reuses kitParse / kaRows rows (Tốn · Thành · Bại), kitOdds word (word()), no new part, no CSS.

## Order (MAIN 204, verbatim in dev/handover/reports/fac-gain.md)
Phe phái «Ly gián» read «Thành: Không được gì thêm · Bại: Tốn công, không được gì» = cost-only (law 3). Scan the whole family, give each a real gain from BAL.

## What changed
- BAL (law 4): `BAL.ag.par3.fac.div = {o:40, oan:25, aff:15, leave:50}` — the numbers j10 divide() used to type. No new number: the values are the ones the game already played.
- ONE Ly gián (law 1): `divO(a)` = odA(a, div.o + Tâm cơ / gDivTc) — gDivTc is the NPC road's own divisor. Her card, her deed, the NPC cx3:facDiv option and a rival leader dividing her faction all read it.
- Her card (j10 facHTML) now shows what the deed really does: **Thành** hai người trong <phe> sinh hiềm khích · trở mặt với nhau · có khi một người bỏ phe; **Bại** một người trong phe nắm chứng cứ về ta (divide(): evA, BAL.ag.ev.one).
- Same family, same card list: «Hợp mưu hạ …» wrote its failure as «lộ:», a label the kit parser does not know → its Bại row read «chỉ uổng công · không mất gì khác» while the deed punishes the whole faction (jointScheme). Now «hỏng: mưu bị lộ, cả phe bị phạt»; «bị trị tội» no longer leaks into Bại.

## Scan (law 11) — dev/test/fac-gain-scan.js
Draws facHTML in 3 states (she is outside / a plain member / the leader with a cold member and consorts outside), reads every card through the game's own kitParse, flags any card with no gain row.
Also checked by hand: the lãnh cung faction letters (j14 coldActsOf: Gửi thư xin rời / tố / xin vào phe) — each already has a gain.
Before: cards 22 | cost-only 4 (Ly gián ×3 states) — After: cards 22 | cost-only 0 | page errors 0.

| state | card | BEFORE Được/Thành | BEFORE Bại/Mất | AFTER Được/Thành | AFTER Bại/Mất | change |
|---|---|---|---|---|---|---|
| outside | xin | vào phe Phe A·có phe thì được che chở (nếu được nhận) |  | vào phe Phe A·có phe thì được che chở (nếu được nhận) |  | ok |
| outside | ly | — (ThànhKhông được gì thêm · BạiTốn công, không được gì) |  | hai người trong Phe A sinh hiềm khích·trở mặt với nhau·có khi một người bỏ phe | một người trong phe nắm chứng cứ về ngươi | FIXED |
| member | moi | Lư Hàm Yên vào phe ta (nếu nàng nhận lời) |  | Lương Phù Dung vào phe ta (nếu nàng nhận lời) |  | ok (other random name) |
| member | roi | Danh + | đồng đảng quý ngươi −− | Danh + | đồng đảng quý ngươi −− | ok |
| member | ban | Danh ++ | cả phe oán ++ | Danh ++ | cả phe oán ++ | ok |
| member | ly | — (ThànhKhông được gì thêm · BạiTốn công, không được gì) |  | hai người trong Phe B sinh hiềm khích·trở mặt với nhau·có khi một người bỏ phe | một người trong phe nắm chứng cứ về ngươi | FIXED |
| leader | moi | Tôn Nhã Ninh vào phe ta (nếu nàng nhận lời) |  | Nhâm Tư Dao vào phe ta (nếu nàng nhận lời) |  | ok (other random name) |
| leader | roi | Danh + | đồng đảng quý ngươi −− | Danh + | đồng đảng quý ngươi −− | ok |
| leader | ban | Danh ++ | cả phe oán ++ | Danh ++ | cả phe oán ++ | ok |
| leader | gach | Danh + | nàng oán ++ | Danh + | nàng oán ++ | ok |
| leader | hop | Tôn Nhã Ninh bị cả phe tố tội·Tâm cơ + | chỉ uổng công·không mất gì khác · bị trị tội | Nhâm Tư Dao bị cả phe tố tội và trị tội·Tâm cơ + | mưu bị lộ·cả phe bị phạt | REWORD |
| leader | ly | — (ThànhKhông được gì thêm · BạiTốn công, không được gì) |  | hai người trong Phe B sinh hiềm khích·trở mặt với nhau·có khi một người bỏ phe | một người trong phe nắm chứng cứ về ngươi | FIXED |

## Tests
- node dev/test/fac-gain-scan.js file://…/dev/index.html → cost-only 0 (exit 0); on LIVE c019fcef it exits 1 (cost-only 4) = the mutant check.
- node dev/test/gain-empty.js (scenario hau, Fold): cards 320 | empty Được 0 | page errors 0.
- one-core-guard / one-core-bind / one-core-khac / one-core-text / one-core-text-rule: PASS.
- divide() run with forced rolls: success → «Ngươi ly gián X và Y. X rời Phe B.», failure → «Mưu ly gián của ngươi bị Y nhìn thấu.»; NPC divO works; 0 page errors.
- Stills looked at (Fold 755x1000 + iPad 1180x820, Phe phái hậu cung, both factions' Ly gián cards with Tốn / Thành / Bại): CDN img/_review/fac-gain/.

## Noticed, not in scope (for MAIN 204)
- The ring plaque name of the faction acts reads «Ly giánKhó lường» (jkring gacts n:txt(o.firstChild) picks the framed title with its odds word) — pre-existing on LIVE.
- Mời / Rời phe / Bán đứng / Gạch tên / Hợp mưu cards print no «Tốn N khắc» row although their buttons are gated by can(2) khắc — pre-existing, a Tốn-row family, not law 3.
