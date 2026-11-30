# ITEM-CULL — audit table (step 1, BEFORE code) · worker = EV-DECLINE-2 seat · base LIVE origin/main 98d3566b · branch review/item-cull

PRIORITY #1 CHECK: OD 1 (30/11 ~01:16Z row) | ledger 0 | claims 0 | main: IT table j8.js:237 + generated kinds (jallot AL_N, jinv RANKED_*, jration LX, jscent, jshelf, jrcp, jveil, j92 wardrobe, jitev IEV_IT, jgiftreal gr_*), jil.js PEND.ilback + ilWeek, jlost.js loLose «Đồ thất lạc» | review/* 0 → reuse jil/jlost/jallot; no 2nd helper.
KIT CHECK: no UI part changes planned (only fewer notice frames; the low-value line goes to the existing Sổ ghi / log).

## How the audit was made
Live dump of `IT` after boot (431 kinds, 26 groups) + every field that gives a use (wear stats `w`/`wsl`, `use`, `dr` sewing, `gv` gift value, `host` tea for guests, `heat`/`cool`, `fert`/`ant`/`anti`, `il` poison, `evi`, `story`, `bk` recipe book, `lx` makeup box, `sc` incense, `vl` veil, `al` allotment) + a code scan of who names each key (script `icull-out/dump.js` + key-ref scan; can be committed under dev/test/ on request).

## Result: almost every kind has a real use in code
| group (n kinds) | real use in play | value (pr) | KEEP / CULL |
|---|---|---|---|
| Sách phổ (90: wkb_* books, wkp_* hand copies) | Đọc: learn a craft lối (jrcp) | 8–45 | KEEP |
| Bày biện (72) | Đa Bảo Các shelf + gift value gv | 0–300 (pr 0 = rare prize pieces, e.g. Núi ngọc, Ngọc tỷ nhỏ) | KEEP |
| Mạng che mặt (37) | covers a face wound (vl), grade by tier | 6–512 | KEEP |
| Trâm cài (27) · Y phục (25) · Hoa điền (8) · Trang sức (27) | worn: Sắc / Danh, dress code, toilette | 10–360 | KEEP |
| Kỷ vật (23) | rank tokens (Sắc phong, Ngọc ấn), Ngọc bội ngự ban, heirloom (Trâm bạc của mẫu thân), story tokens (tín vật, khăn tay, lệnh bài…) | 0 / bond | KEEP (bond) |
| Hương liệu (16) | túi thơm worn Sắc; hương trầm use; xạ hương (harm material); hộp hương xông (monthly stat) | 6–75 | KEEP |
| Thư từ (16) | letters (story / Sức+Đức), Tập chứng cứ (evi) | 0 | KEEP |
| Son phấn (16 lx boxes) | makeup boxes used at the mirror (6 uses) | 8–60 | KEEP |
| Lễ vật (15) | gift value gv to Hoàng thượng / consorts; Rương vàng bạc (bạc +120) | 12–200 | KEEP |
| Vải vóc (13) | sew a dress (dr); Vải thô = maid cloth (thiện cảm) | 2–300 | KEEP |
| Điểm tâm (9) · Trà (5) · Rượu (1) · Thuốc (6) · Thuốc bổ (4) · Than sưởi (2) · Băng (2) | consumables (Sức, guests, warmth, cure, fertility…) — ilDur=false, already never «lost» / ransomed | 0–60 | KEEP |
| Độc dược (5) · Vật chứng (1) | poison roads / framing (law 6a) | 0–150 | KEEP |
| Tạp vật (4) | kim bạc thử độc, dù / áo tơi / giày cỏ (weather gear) | 12–15 | KEEP |
| Dầu chải tóc (3: Nước bào hoa / Dầu hoa quế / Dầu hoa lan) | GATES the Kiểu cầu kỳ hair presets at the mirror (visible) | 3–12 | KEEP (but low value → no notices) |
| **Nến (3: Nến mỡ dê / sáp vàng / sáp trắng)** | 3 a month at every rank; an evening Luyện cầm kỳ / Đọc binh thư burns one for +1 of that act (BAL.allot.light) — the bonus is never shown where she studies; she only sees candles pile up, get lost, get «ransomed» | 2–6 | **CULL (rec)** |
| Tác phẩm (1: tp) | her own handmade work | wkSellVal | KEEP |

## CULL proposal (needs MAIN 210 OK)
- **Nến ×3 (alnen0/1/2)**: remove from the monthly allotment (jallot alGoods), shops (SHOP_ALL), stip down map, NPC agents; the hidden +1 evening study bonus goes with them (BAL.allot.light.on=false-style switch, numbers stay in BAL for history). Save migration once: every candle in any chest / box / lost case → its bạc value (alPrice tier price × count) to the holder, one Sổ ghi line («Nội vụ phủ thu lại nến, đổi ra Bạc N»), law 6c.
- No other kind is use-less in code. The owner's «món tào lao» noise comes from **cheap durable goods** being lost / ransomed, which rule (1)+(2) below fixes without culling.

## Value line (rule 1/2) — BAL.il.backMin
- Proposed **BAL.il.backMin = 20** bạc (ilVal: wardrobe price, own-work value, else IT.pr). Under it today (durable, not bond): 104 kinds — hair oil, candles, cheap túi thơm r0–r2, low veils mc00–mc20, lx makeup tier 0–1, wkp hand copies + tier-2 books, Đệm gấm, everyday trâm/áo/giày of servants. Plain everyday goods never qualify.
- **Always notice (bond / on purpose)** whatever the value: IT.keep / IT.nt (rank tokens, ngự tứ), story / grOf gift pieces, `e.giver` set or `e.from` ∈ emp/th/hh (gift from Hoàng thượng / Thái hậu / Hoàng hậu / kin), dowry (`jkc` khuê các pieces ngocboikc / vongbackc), heirloom (divat), pr-0 prize pieces; and any piece TAKEN ON PURPOSE by a real person: jlost cause "riv" (a rival stole / planted it), ilGone how conf / evid / emp (seized, tang vật — law 6a/6c).

## Notices that change (rule 1/3)
| notice | today | after |
|---|---|---|
| jil ilWeek → PEND.ilback «Đồ cũ trở về» (sold / pawned / servant-pocketed piece back at market) | any durable piece | only valuable (≥ backMin) or bond; low pieces stay traceable in the box (market resale as today), no frame |
| jlost loLose → «Đồ thất lạc» frame (servant / misplaced, cause srv/mis) | any piece among her 3 dearest | frame only valuable / bond / cause riv; else one Sổ ghi line («… thất lạc»), case still in Tư trang › Việc |
| jlost find / return notices of the same cases | every case | same gate (low → log line) |
| jil PEND.ilconf «Đồ bị tịch thu» | seized pieces | unchanged (seized on purpose = law 6a) |

## Tests planned
Fold 755x1000 + iPad 1180x820: a low piece lost / sold → no frame, a Sổ ghi line; a valuable / bond / stolen piece → frame as today; old save with candles → bạc once, no candle left anywhere; family scan: no road / shop / allotment / text names a cut kind (grep + live IT scan).

## MAIN 210 ruling (30/11 ~01:30Z): OK both — (a) CULL the 3 Nến kinds incl. the hidden study bonus; (b) BAL.il.backMin = 20, bond + on-purpose always framed, ilconf unchanged.

## CODE (WIP commit on review/item-cull, worker rolled at START+25 % ctx — HANDOVER below)
- jallot.js: `BAL.allot.light.cut:true` + `alNenOn()`: no candle IT kind / shop (SHOP_ALL) / stip unit / priceTier / stip.down / monthly line (alLines, cold palace too) / study bonus (alCandle → [], alLight → 0, alLightNote → "" so the j2 study cards lose the candle note; jagacts NPC study the same). AL_N.nen names removed. `alNenCull()` on normAll (every load): every candle in any chest (S, rivals, their staff), the jil box, a lost case (closed, how "doibac"), the counted stock → its alPrice bạc to its holder, ilLog «đổi ra bạc»; her one Sổ ghi line «Nội vụ phủ thu N cây nến trong rương ngươi về kho đèn của cung, trả Bạc +X.» (story candles = palace lighting fixtures, kept). Idempotent.
- j42.js: errand text «Lĩnh than, vải vóc…» (no nến).
- jil.js: `ilBond(e)` / `ilWorth(e)` (BAL.il.backMin 20 in jbal2): ransom visit «Đồ cũ trở về» (her seat + co-op ilAsk) only for worth pieces.
- jlost.js: `loLoud(c)` / `loPush(c,m,logged)`: «Đồ thất lạc» / «Tìm thấy đồ thất lạc» / found-at / returned frames only when worth, cause riv or a named taker; else one Sổ ghi line (case stays in Tư trang › Việc). Theft accusations (j92 wdframe), seals (jdh2), co-op NPC thief, fire (jtsb) unchanged (on purpose / event).
- Story mentions of «nến» (j68sd/jdlgsd lines, jnrask_m «Dò hộp nến» road, jtds «Nến sáp ong» charity craft name) = palace lighting / craft product, NOT the cut chest item — kept; reviewer to confirm.

## TESTS
- NEW `node dev/test/item-cull.js index.html <out>` PASS Fold 755x1000 + iPad 1180x820 (cut: no IT / shop / month line / note; migration: chest + NPC + box + lost case → exact bạc, twice = once; ransom low/high/bond = no/yes/yes; lost found low-srv = no frame + piece back, low-riv / high-srv = frame).
- `dev/test/allot-season.js` (candle assertions updated to the cut): all PASS except `npcStockBack` (I switched its RV-187 example from candles to hair oil; oil issue path differs — fix the example or pick another stock good).
- `dev/test/monthly-allotment.js` (candle assertions updated): FAIL `cold` (expects a cold-palace candle line → should now expect none) and `rankTxt` (expects «nến» in the rank text → expect none). Slow (~10 min).
## HANDOVER (successor): done by ITEM-CULL-2 (below).

## ITEM-CULL-2 (successor, 30/11 ~02:20Z), START_CTX ~3 %
PRIORITY #1 CHECK: same as above (reuse jil / jlost / jallot / jseason; no new helper).
KIT CHECK: no kit part changes (fewer frames only; the low line goes to the existing Sổ ghi log).
- RV-214 early-read fixes: (1) jlost.js loKnowAt: `loPush(c,m,1)` because the next line already logs, so a low piece gets ONE Sổ ghi line, not two. loHolderMove was already fine. (2) jstip.js `BAL.stip.keep.nen` is now a dead key and carries an ITEM-CULL comment saying candles are never issued.
- 3 old test checks moved to the cut rule: monthly-allotment `cold` (cold palace had only the candle line, now expects 0 al lines) and `rankTxt` (expects «lọ», no «nến», no nen line in stipList). allot-season `npcStockBack` now uses the hair-oil grade. Oil stock is keyed by uses left (jil ilStockKey «aldauN.u»), so the test sums every key of that kind. The game was right; the old count read only the bare key (s0 6 → s1 5 under the bare key, +1 under «.u»). The check now prints its numbers.
- Tests on the rebuilt index.html (build_site.sh): item-cull.js PASS (Fold 755x1000 + iPad 1180x820). allot-season.js ALL PASS (41). monthly-allotment.js ALL PASS (43). Both devices, no page errors.
- lost-items.js / item-ledger.js (Fold + iPad): these are NOT a valid gate right now. item-ledger.js crashes the same way on base 98d3566b and on the branch (`Cannot set properties of undefined (setting 'ret')` at item-ledger.js:32). lost-items.js prints only JSON (no PASS/FAIL), the run stops at the new-game dialog («Thân phận kiếp này» / random start card), errs [] on both builds, and the diffs come from random state only. So this was already broken before ITEM-CULL. The jlost gate is covered by item-cull.js (low-srv no frame + piece back; low-riv / high-srv frame).
- kit-std-scan REPORT_ONLY (Fold + iPad): branch FAIL 16 (X06 12, X08 4) vs base 98d3566b FAIL 24 (X06 12, X08 4, X18 8). Every branch finding is already on base (same rules, ladder word changes with random odds), and the branch adds none.
- FAMILY SCAN (no road names a cut item): `grep alnen` in dev/build/*.js matches only jallot.js (guarded by alNenOn). `kind==="nen"` / `alKey("nen"` / `AL_N.nen` also match only jallot.js. There are no hits for «Nến mỡ dê / sáp vàng / sáp trắng» item names outside jallot. j68sd `"nen"` is a talk-stance key (nên), not candles. The story «nến» lines (j68sd objects owner "kho" = palace lighting fixtures, j70sd plot object «cây nến thơm gói giấy đỏ» held in j70 z.ob by name, jdlgsd scene narration, j8 night text, j68f/j68h «vết sáp nến» clue text, jnrask_m «Dò hộp nến», jtds «Nến sáp ong» craft) are fixtures, plot objects or text. None of them is an IT kind or the cut chest item. The live IT scan in item-cull.js shows no candle kind, shop entry, month line or study note.
- Tooling note: the allot tests take the WORKTREE DIR (`node dev/test/allot-season.js . <out>`), not index.html. Chromium needs the proxy for CDN scripts (preload that adds `proxy:{server:HTTPS_PROXY,bypass:'127.0.0.1'}` to chromium.launch).

## ILBACK-FIX (branch review/ilback-fix on item-cull d9c8758b; MAIN 210 order, RV-214 pre-existing a/b/c)
- (a) «Chuộc về» real click «closes the page»: NOT a game bug. Any real tap on the game page, even on the title screen, makes this container's headless Chromium exit (code 0, no crash event). Removing `window.AudioContext` in an init script stops it. A blank page that runs Web Audio on click survives, and `--mute-audio` / `--disable-audio-output` do not help. So the game's audio unlock on the first pointerdown (auUnlock: AudioContext + media routing) trips headless Chromium in this sandbox; devices play audio normally. With audio stubbed, real taps work on Fold + iPad: tap «Chuộc về» → the kit detail row (Tốn Bạc 60 · Được Vòng ngọc Hòa Điền về lại rương) → confirm (.kpk-gob) → the piece is in the chest, Bạc −60, the market case is closed. Repro + recipe: dev/test/ilback-tap.js.
- (b) «đồ cũ của ta»: j84 rewrites narrator «ngươi» to «ta» (owner naming rule, first person for the player; text inside “…” is left alone). The ransom text was narration painted beside the eunuch's portrait, so it read as him saying «của ta». It is now his own quoted words via kSay (same pattern as j8 shop / jveil): «Thái giám Nội vụ phủ khom người bẩm: “Tiểu chủ, nô tài dò được vòng ngọc Hòa Điền, đồ cũ của tiểu chủ, …”» ({Goi}/{xung}/{goi} follow her rank). Family: the other eunuch cards (j8 shop, jveil) already quote; ilconf has no «ngươi».
- (c) «Thôi» had no card: kitCancelIx turns a no-effect option whose label is exactly a close word (KIT_CLOSE_W «Thôi») into the ✕, so its Mất line was never shown. It is renamed «Thôi, không chuộc» (EV-DECLINE-2's label) with «được: giữ lại N lượng bạc · mất: <món> còn ở ngoài cung · kèm: …». The same family fix applies to ilconf: «Thôi, chưa xin» with mất / kèm. jveil's «Thôi» options are true no-op closes and stay as the ✕. All four jil options carry `showOut` (the kit act card: the detail shows Tốn / Được / Mất before the confirm, law 3). Open, waiting on the kit: the decline face reads «Tốn không», which is the same KIT REQUEST already with Foreman B (item price / no-cost Tốn row, EV-DECLINE-2).
- Tests: real taps Fold + iPad both choices (ilback-tap.js): Chuộc về → has:true, Bạc 500→440, box 0; Thôi → piece stays outside, Bạc unchanged. item-cull.js PASS.
- Merge note: EV-DECLINE-2 61b39ca6 rewrites the same PEND.ilback options (law 2 tiers). When it lands, keep its tiers and carry over the quoted eunuch text, showOut and the ilconf «Thôi, chưa xin».
