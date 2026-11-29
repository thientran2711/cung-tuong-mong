# D-PS-heir — play-stopper hunt, area «heir» (28/11, flight plan)

PRIORITY #1 CHECK: OD flight plan 28/11 ~18:05Z/18:25Z/18:27Z | main LIVE fc921460 at start → rebased on 7bf48fc5 | review/* none for heir play-stoppers (night-*, cycle-*, preg-rate*, thaiy* are older feature branches; d-ps-rank harness reused) | claims D-PS-heir = session_01964izG24MtreGwBsCTHA94 (Foreman D c2 session_01964izGXrzuwvuQ8y8m8TGv).
KIT CHECK: no UI part added or changed (engine guard + call-site guards only).
START_CTX ~4 % (own estimate; used_tokens read 0; 1M window).

## Verdict
**ONE play-stopper found and fixed** (softlock, JS error): a `null` card in the notice queue Q. Everything else in the heir area: no stopper on Fold 755×1000 + iPad 1180×820.

**SẴN SÀNG KIỂM review/d-ps-heir-r1 4c2f221e** (= LIVE 7bf48fc5 + fix 6d405c0a + harness tweak 4c2f221e; `review/d-ps-heir a7f5bf23` is the same fix on fc921460 — superseded, force-push was not allowed).

## The stopper (root cause → family fix, law 11)
- Seen: Fold, kids-grow sweep, LIVE fc921460, real taps. Path: festival dress gate «Y phục dự Tết Trùng cửu» → «Mượn trâm … của Quý phi …» → the piece was already lent («đã có người mượn trước») → the code queued `Q.unshift(dcGateK(f.k))`, but `dcGateK` answers `null` when the festival has lapsed / nothing is missing → `null` at Q[0].
- Effect: j3 `showModal` throws `Cannot read properties of null (reading 'cls')` on every draw (jrf «RF modal», jdayq «dayq mine / wake» re-tries all throw), j68 `evGate` throws on `m.__seen` → no dialog ever comes, «Chờ tin» stays greyed (Q.length 3) = softlock, only a reload escapes (and the null is saved).
- Family = every place that pushes the result of a builder that may answer null straight into Q. Scan `dev/test/qnull-scan.py` (rcpReg builders + call sites):

| call site | builder can answer null | before | after |
|---|---|---|---|
| jdc.js borrow-failed road `Q.unshift(dcGateK(k))` | yes (festival lapsed / nothing missing) | unguarded | guarded (else dcEnter) |
| jdc.js dcTurn `Q.push(dcGateK(k))` | yes | unguarded | guarded |
| j95b.js j95bHear `Q.push(j95bRumCard(u))` | yes (rumour cleared / target dead) | unguarded | guarded |
| jeitem.js stipShow `Q.push(eitPilCard(...))` | yes (servant dead) | unguarded | guarded |
| j24 svCauseCard, j75 pregCard, jagent agSeek/agSeen, jagharm haSeen, jne neMorn ×2 | no (always an object) | ok | ok |
| **total unguarded** | | **4** | **0** |

- Net on the ONE draw path (law 11 + jnolock's role «no dead card»): `kitQClean()` in jnolock drops every non-object entry from Q before each draw (outermost showModal) and at the start of `evGate`; logged once in `window.__nullCards` for the robots. No numbers, no UI.
- Gate `dev/test/qnull-net.js` (fresh page per case, Fold + iPad): null ahead of a real card · only a null · undefined + string · dry evGate · save→load. **Branch 10/10 PASS; LIVE 8/10 FAIL** with the exact errors (cls / __seen).
- Regression on the branch build: dead-card.js PASS · night-softlock.js 7/8 (case 6 FAILS the same on LIVE — pre-existing) · dayq-hold.js FAIL 2 (N2 «card not painted first», the same 2 FAIL on LIVE — pre-existing) · dayq-noturn.js N1–N3 PASS on the branch (run continues, result line appended in FOREMAN_D_STATUS). Co-op: coop-e2e cannot run here (ctm-coop worker host blocked by the proxy); the change only removes non-object entries from the local queue, no co-op message touched.

## Coverage (screen · device · result) — `dev/test/d-ps-heir.js` + `d-ps-heir-scen.js` (real hit-tested taps, realtap.js; setup by game state only)
| scenario | Fold | iPad |
|---|---|---|
| Kính sự phòng lật thẻ → «Chuẩn bị thị tẩm» / «Tắm gội chờ giá» → Đêm thị tẩm choices → «Đêm mặn nồng» → morning, ×3 nights | OK | OK |
| hidden conception → Thái y bắt mạch «Có tin vui» → «Giữ kín, dặn thái y» | OK | OK |
| healthy pregnancy to term by monthly taps → «Hạ sinh …» scene → end button → child in S.kids | OK | OK |
| forced miscarriage → loss card, page free | OK | OK |
| hard birth → «Giữ mẹ hay giữ con» → giữ mẹ → card, life goes on | OK | OK* |
| hard birth → giữ con → her death → ending screen; the «Hiểm sinh nở» HUD chip (odds word) is on screen from month 6 = the warning before it | OK (chip seen) | OK |
| hard birth → «Khó sinh, băng huyết» death; chip on screen at death (`chip:true`); a pet rescue can save her (jpet) | OK | OK |
| stillbirth → card, grief, free | OK | OK |
| save→load at month 9 → birth still comes | OK | OK |
| pregnancy with the game's own risks + 2 real buổi a month ×10 | OK | OK |
| children (newborn + 5 y) 14 months: illness card, growth, festivals | **STOPPER (null card) → fixed**; rerun OK | OK |
| cycle months (kỳ nguyệt sự «Báo đúng ngày», nights) 12 tuần | OK (see note) | OK (see note) |

\* iPad keep-mom rerun: one hit-test refusal while the Tuần lục book was mid page-turn (`div.kbk-flow`), ✕ and ‹ › on screen — harness timing, not a stopper. Same kind: one «Sang ngày mới» tap landed while the late «Hoàng thượng lật thẻ bài» scene (`.kmhint`, «Ta biết rồi») was opening.
Note cycle-months: the harness looped inside the «Phối đồ» mini-game (TÀI NGHỆ) alternating «Quay lại» / an item; ✕ and «Bỏ qua» (maid picks) are on screen — rerun with «Bỏ qua» (4c2f221e): Fold OK 267 steps; iPad one hit-test refusal when the «Đêm không được triệu — Chạm để bỏ qua» dawn beat (tap-anywhere) opened over a result card — a person taps it away; same beat passed in every other run. Not a stopper. Mini-games are not this area.

## Not stoppers, for the owner of each area (no change made)
- Month change shows «Bổng lộc tháng …» frames several times in one month change (same title, several frames) — wording/flow, not a lock.
- Birth death is owner-approved (OD 16/11 «4 pregnancy parts», 25/11 «no change to death rates without her ruling»); the warning is the «Hiểm sinh nở» chip from month 6 — confirmed on screen at the death.

## Files
review/d-ps-heir-r1 4c2f221e: dev/build/jnolock.js (kitQClean net) · dev/build/j68.js (evGate) · dev/build/jdc.js ×2 · dev/build/j95b.js · dev/build/jeitem.js · index.html + sw.js rebuilt (assets.py skipped: CDN 403 here; sw PRE list kept from main) · dev/test/qnull-scan.py · dev/test/qnull-net.js · dev/test/d-ps-heir.js · dev/test/d-ps-heir-scen.js.
Usage: `node dev/test/qnull-net.js <url>`; `python3 dev/test/qnull-scan.py dev/build` (exit 1 on an unguarded site); `node dev/test/d-ps-heir.js <url> <outdir> dev=fold|ipad|both [only=<regex>]`.
