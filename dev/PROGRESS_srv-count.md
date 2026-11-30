# PROGRESS srv-count (worker SRV-COUNT for MAIN CHÍNH 205)

PRIORITY #1 CHECK ('cung nhân|servant|promo.cap|srvMpN|srvRk'): OD L1632/L1636/L1778/L1789-L1800 (staff table, FINAL 18/11 ~02:50Z), L2830 (this bug) | main dev/build/jpromo.js:23 BAL.promo.cap, j10 capOf/hhHas/capTrim, jpromo prStaff/prCheck/prNpcScan | review/* none on this | claims: this worker only. Reused the existing table + prStaff; no new table.
KIT CHECK: reuses kitPersonReveal (§65.2) for the servants Nội vụ phủ sends; no new UI.

## Owner bug (OD L2830, 29/11 ~20:05Z)
«Tại sao tôi lên Tần rồi mà cung nhân chỉ có 2 người». Canon (OD 18/11 ~02:15Z + ~02:50Z, BAL.promo.cap): Tần = 2 cung nữ (incl. the personal maid) + 1 thái giám = 3.

## Root cause
jpromo prStaff gave AT MOST ONE servant per rank step (it returned after the first). Any hole left earlier (a servant died — jmort, rose to consort — j14,
moved to a bigger house, was bought/caught/expelled, ~20 removal paths) was never filled: her own household has no monthly refill (j10 fillStaff runs for NPCs only).
Proven on LIVE f7dca011 (real build, iPad 1180x820 + Fold 755x1000): Quý nhân with one maid gone → promoted to Tần → household 2+0 (stage chip «2 Cung nhân»),
no thái giám at all. Same gap after a cold-palace release (capTrim cut the household to row 0; z.r unchanged → no refill ever) and for NPC consorts (law 1).

## Fix (dev/build/jpromo.js)
- prStaff(p) now fills the household UP TO the rank's table (every missing place), returns the list. Sources, all real people (law 6b): Nội vụ phủ pool
  (takeFromPool) → new face (mkServ while the face list has room) → moved from the lowest-ranked other household (for an NPC: only a lower-ranked one, never hers).
- prCheck (her): one call per rank-up (fills to the new table), a person reveal per servant; cold palace marks z.o, the release refills to the restored rank
  («Chủ tử được phục vị …, Nội vụ phủ theo lệ bù …»); one-time catch-up S.prFix1 for saves made before the fix (her: reveal «Cung chủ tử còn thiếu người so với lệ …»;
  NPCs on the co-op host: data only). The owner's current save gets her 3rd person on the first load.
- prNpcScan (NPCs): same fill on every rank-up; v.prOut marks the cold palace, release refills (law 1).
- Numbers only from BAL.promo.cap via capOf (law 4). The paid «Thêm cung nữ / thái giám» button (her and NPCs, two-way) is unchanged.

## Scan (dev/test/srv-count.js, LIVE vs fix) — LIVE 21 SHORT / 29, fix 0 SHORT / 29
| case | step | table | before step | LIVE after | FIX after |
|---|---|---|---|---|---|
| her, 1 hole(s) | Đáp ứng→Thường tại | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| her, 1 hole(s) | Thường tại→Quý nhân | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| her, 1 hole(s) | Quý nhân→Tần | 2+1 | 1+0 | 2+0  SHORT | 2+1  OK |
| her, 1 hole(s) | Tần→Phi | 3+1 | 2+0 | 3+0  SHORT | 3+1  OK |
| her, 1 hole(s) | Phi→Quý phi | 3+2 | 3+0 | 3+1  SHORT | 3+2  OK |
| her, 1 hole(s) | Quý phi→Hoàng quý phi | 4+2 | 3+1 | 4+1  SHORT | 4+2  OK |
| her, 1 hole(s) | Hoàng quý phi→Hoàng hậu | 5+2 | 4+1 | 5+1  SHORT | 5+2  OK |
| her, 2 hole(s) | Đáp ứng→Thường tại | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| her, 2 hole(s) | Thường tại→Quý nhân | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| her, 2 hole(s) | Quý nhân→Tần | 2+1 | 1+0 | 2+0  SHORT | 2+1  OK |
| her, 2 hole(s) | Tần→Phi | 3+1 | 1+0 | 2+0  SHORT | 3+1  OK |
| her, 2 hole(s) | Phi→Quý phi | 3+2 | 1+0 | 2+0  SHORT | 3+2  OK |
| her, 2 hole(s) | Quý phi→Hoàng quý phi | 4+2 | 1+0 | 2+0  SHORT | 4+2  OK |
| her, 2 hole(s) | Hoàng quý phi→Hoàng hậu | 5+2 | 1+0 | 2+0  SHORT | 5+2  OK |
| her, cold palace release | Lãnh cung→Tần | 2+1 | 1+0 | 1+0  SHORT | 2+1  OK |
| her, old save short | load at Tần | 2+1 | 1+0 | 1+0  SHORT | 2+1  OK |
| NPC, 1 hole(s) | Đáp ứng→Thường tại | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| NPC, 1 hole(s) | Thường tại→Quý nhân | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| NPC, 1 hole(s) | Quý nhân→Tần | 2+1 | 1+0 | 2+0  SHORT | 2+1  OK |
| NPC, 1 hole(s) | Tần→Phi | 3+1 | 2+0 | 3+0  SHORT | 3+1  OK |
| NPC, 1 hole(s) | Phi→Quý phi | 3+2 | 3+0 | 3+1  SHORT | 3+2  OK |
| NPC, 1 hole(s) | Quý phi→Hoàng quý phi | 4+2 | 3+1 | 4+1  SHORT | 4+2  OK |
| NPC, 2 hole(s) | Đáp ứng→Thường tại | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| NPC, 2 hole(s) | Thường tại→Quý nhân | 2+0 | 1+0 | 2+0  OK | 2+0  OK |
| NPC, 2 hole(s) | Quý nhân→Tần | 2+1 | 1+0 | 2+0  SHORT | 2+1  OK |
| NPC, 2 hole(s) | Tần→Phi | 3+1 | 1+0 | 2+0  SHORT | 3+1  OK |
| NPC, 2 hole(s) | Phi→Quý phi | 3+2 | 1+0 | 2+0  SHORT | 3+2  OK |
| NPC, 2 hole(s) | Quý phi→Hoàng quý phi | 4+2 | 1+0 | 2+0  SHORT | 4+2  OK |
| NPC, cold palace release | Lãnh cung→Tần | 2+1 | 1+0 | 1+0  SHORT | 2+1  OK |

## Tests
- dev/test/srv-count.js: fix 29/29 OK, no page errors (LIVE: 21 SHORT).
- promo-rules.js (755x1000): same result as LIVE (2 pre-existing FAILs on LIVE too: chest head-mark text, NPC servant exam seeding) — none touched here.
- promo-root.js: same 3 BAD as LIVE (lãnh cung «Bị bỏ quên» grace items, not this topic). coop-staff-cap.js: PASS.
- Device proof (real build, rank-up through render/prCheck; promoteP's bar not met in the probe so the rank was set directly, same prCheck path):
  LIVE stage chip «2 Cung nhân» at Tần → fix «3 Cung nhân» (iPad 1180x820); Fold 755x1000 household count 2 → 3.
- Site NOT rebuilt (index.html/sw.js): coordinator rebuilds on merge.

## SRV-COUNT2 (MAIN 206 rec after PASS of 431499e1; law 1) — branch review/srv-count2
When the Nội vụ phủ pool and the face list are empty, prStaff moves a servant ONLY from a LOWER-ranked house, one rule for her and NPCs
(before: she could take from ANY house, NPCs never from hers). An NPC above her may now take one of hers: the least trusted goes first
(her eyes and ears, lovers, a servant coming home last — same order as capTrim), and she is told (prMovedTell: log + kit notice «Nội vụ phủ điều người»).
Test dev/test/srv-count2.js: A NPC Phi, pool dry → takes 1 from her, notice shown · B she at Tần, houses only at/above her → none · C NPC Thường tại below her → she takes 1. PASS, no page errors.
srv-count.js still 29/29 OK.
